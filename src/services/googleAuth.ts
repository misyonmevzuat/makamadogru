import firebaseConfig from '../../firebase-applet-config.json';

export const GOOGLE_CLIENT_ID = firebaseConfig.oAuthClientId;

export const SCOPES = [
  'https://www.googleapis.com/auth/documents',
  'https://www.googleapis.com/auth/drive.file',
];

interface TokenResponse {
  access_token?: string;
  expires_in?: number;
  scope?: string;
  error?: string;
  error_description?: string;
}

interface TokenClient {
  requestAccessToken: (overrideConfig?: { prompt?: string }) => void;
}

interface GisError {
  type?: string;
  message?: string;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        oauth2?: {
          initTokenClient: (config: {
            client_id: string;
            scope: string;
            callback: (response: TokenResponse) => void;
            error_callback?: (error: GisError) => void;
          }) => TokenClient;
          revoke: (token: string, done?: () => void) => void;
        };
      };
    };
  }
}

// Keep OAuth 2.0 access token strictly in memory — never persist in localStorage/sessionStorage.
let cachedAccessToken: string | null = null;
let tokenExpiresAt = 0;

function ensureGisLoaded(timeoutMs = 8000): Promise<void> {
  if (window.google?.accounts?.oauth2) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://accounts.google.com/gsi/client"]'
    );

    const start = Date.now();
    const timer = window.setInterval(() => {
      if (window.google?.accounts?.oauth2) {
        window.clearInterval(timer);
        resolve();
      } else if (Date.now() - start > timeoutMs) {
        window.clearInterval(timer);
        reject(
          new Error(
            'Google Identity Services yüklenemedi. İnternet bağlantınızı kontrol edip tekrar deneyin.'
          )
        );
      }
    }, 100);

    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onerror = () => {
        window.clearInterval(timer);
        reject(new Error('Google Identity Services betiği engellendi veya yüklenemedi.'));
      };
      document.head.appendChild(script);
    }
  });
}

export function getAccessToken(): string | null {
  if (!cachedAccessToken) return null;
  if (Date.now() >= tokenExpiresAt) {
    cachedAccessToken = null;
    tokenExpiresAt = 0;
    return null;
  }
  return cachedAccessToken;
}

export function clearCachedAccessToken(): void {
  cachedAccessToken = null;
  tokenExpiresAt = 0;
}

export async function requestGoogleAccessToken(promptConsent = false): Promise<string> {
  await ensureGisLoaded();
  const oauth2 = window.google?.accounts?.oauth2;
  if (!oauth2) {
    throw new Error('Google OAuth 2.0 istemcisi başlatılamadı.');
  }

  return new Promise((resolve, reject) => {
    const client = oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: SCOPES.join(' '),
      callback: (response: TokenResponse) => {
        if (response.error || !response.access_token) {
          reject(
            new Error(
              response.error_description ||
                'Google yetkilendirmesi tamamlanamadı. Lütfen tekrar deneyin.'
            )
          );
          return;
        }
        const expiresInSec = Number(response.expires_in) || 3500;
        cachedAccessToken = response.access_token;
        // Refresh 60s before actual expiry
        tokenExpiresAt = Date.now() + Math.max(60, expiresInSec - 60) * 1000;
        resolve(cachedAccessToken);
      },
      error_callback: (err: GisError) => {
        if (err.type === 'popup_closed') {
          reject(new Error('Google giriş penceresi kapatıldı.'));
        } else if (err.type === 'popup_failed_to_open') {
          reject(
            new Error(
              'Açılır pencere engellendi. Tarayıcınızda açılır pencerelere izin verip tekrar deneyin.'
            )
          );
        } else {
          reject(new Error(err.message || 'Google yetkilendirme penceresi açılamadı.'));
        }
      },
    });

    client.requestAccessToken({ prompt: promptConsent ? 'consent' : '' });
  });
}

export async function revokeGoogleAccessToken(): Promise<void> {
  const token = cachedAccessToken;
  clearCachedAccessToken();
  if (!token) return;

  try {
    await ensureGisLoaded(2000);
    await new Promise<void>((resolve) => {
      window.google?.accounts?.oauth2?.revoke(token, () => resolve());
    });
  } catch {
    // Token is already cleared locally
  }
}
