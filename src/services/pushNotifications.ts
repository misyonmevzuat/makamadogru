import { Capacitor } from '@capacitor/core';
import type { NotificationClickEvent, OneSignalPlugin } from 'onesignal-cordova-plugin';

export const ONESIGNAL_APP_ID =
  (import.meta.env.VITE_ONESIGNAL_APP_ID as string | undefined)?.trim() ||
  '273d6e8a-3596-4627-9084-5cac3cda1abe';

export type PushSupportState = 'native' | 'web-unsupported';

export interface PushStatusSnapshot {
  support: PushSupportState;
  initialized: boolean;
  permissionGranted: boolean;
  optedIn: boolean;
  subscriptionId: string | null;
}

let isInitialized = false;
let lastClickListenerRegistered = false;
let cachedSdk: OneSignalPlugin | null = null;
let listeners: Array<(snapshot: PushStatusSnapshot) => void> = [];

let cachedSnapshot: PushStatusSnapshot = {
  support: isNativePushSupported() ? 'native' : 'web-unsupported',
  initialized: false,
  permissionGranted: false,
  optedIn: false,
  subscriptionId: null,
};

function isNativePushSupported(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

function isSafeHttpsUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

async function loadOneSignalSdk(): Promise<OneSignalPlugin | null> {
  if (!isNativePushSupported()) {
    return null;
  }
  if (cachedSdk) {
    return cachedSdk;
  }
  try {
    const mod = (await import('onesignal-cordova-plugin')) as {
      default?: OneSignalPlugin;
    } & Partial<OneSignalPlugin>;
    const candidate = mod.default && typeof mod.default.initialize === 'function'
      ? mod.default
      : typeof mod.initialize === 'function'
        ? (mod as OneSignalPlugin)
        : null;
    cachedSdk = candidate;
    return cachedSdk;
  } catch {
    return null;
  }
}

function emitSnapshot(next: PushStatusSnapshot): void {
  cachedSnapshot = next;
  for (const listener of listeners) {
    listener(next);
  }
}

export function subscribePushStatus(listener: (snapshot: PushStatusSnapshot) => void): () => void {
  listeners.push(listener);
  listener(cachedSnapshot);
  return () => {
    listeners = listeners.filter((item) => item !== listener);
  };
}

export async function refreshPushStatus(): Promise<PushStatusSnapshot> {
  const sdk = await loadOneSignalSdk();
  if (!sdk) {
    const snapshot: PushStatusSnapshot = {
      support: isNativePushSupported() ? 'native' : 'web-unsupported',
      initialized: false,
      permissionGranted: false,
      optedIn: false,
      subscriptionId: null,
    };
    emitSnapshot(snapshot);
    return snapshot;
  }

  try {
    const [permissionGranted, optedIn, subscriptionId] = await Promise.all([
      sdk.Notifications.getPermissionAsync(),
      sdk.User.pushSubscription.getOptedInAsync(),
      sdk.User.pushSubscription.getIdAsync(),
    ]);

    const snapshot: PushStatusSnapshot = {
      support: 'native',
      initialized: isInitialized,
      permissionGranted: Boolean(permissionGranted),
      optedIn: Boolean(optedIn),
      subscriptionId: subscriptionId ?? null,
    };
    emitSnapshot(snapshot);
    return snapshot;
  } catch {
    return cachedSnapshot;
  }
}

function handleNotificationClick(event: NotificationClickEvent): void {
  const targetUrl = event?.result?.url;
  if (typeof targetUrl === 'string' && targetUrl.trim() && isSafeHttpsUrl(targetUrl.trim())) {
    const anchor = document.createElement('a');
    anchor.href = targetUrl.trim();
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  }
}

export async function initializeOneSignal(): Promise<PushStatusSnapshot> {
  const sdk = await loadOneSignalSdk();
  if (!sdk || !ONESIGNAL_APP_ID) {
    return refreshPushStatus();
  }

  if (!isInitialized) {
    try {
      sdk.initialize(ONESIGNAL_APP_ID);
      isInitialized = true;

      if (!lastClickListenerRegistered) {
        sdk.Notifications.addEventListener('click', handleNotificationClick);
        sdk.Notifications.addEventListener('permissionChange', () => {
          void refreshPushStatus();
        });
        sdk.User.pushSubscription.addEventListener('change', () => {
          void refreshPushStatus();
        });
        lastClickListenerRegistered = true;
      }
    } catch {
      isInitialized = false;
    }
  }

  return refreshPushStatus();
}

export async function requestPushPermission(): Promise<PushStatusSnapshot> {
  const sdk = await loadOneSignalSdk();
  if (!sdk) {
    return refreshPushStatus();
  }

  if (!isInitialized) {
    await initializeOneSignal();
  }

  try {
    const granted = await sdk.Notifications.requestPermission(true);
    if (granted) {
      sdk.User.pushSubscription.optIn();
    }
  } catch {
    // ignore native permission prompt cancellation errors
  }

  return refreshPushStatus();
}

export async function setPushOptIn(enabled: boolean): Promise<PushStatusSnapshot> {
  const sdk = await loadOneSignalSdk();
  if (!sdk) {
    return refreshPushStatus();
  }

  if (!isInitialized) {
    await initializeOneSignal();
  }

  try {
    if (enabled) {
      const hasPermission = await sdk.Notifications.getPermissionAsync();
      if (!hasPermission) {
        await sdk.Notifications.requestPermission(true);
      }
      sdk.User.pushSubscription.optIn();
    } else {
      sdk.User.pushSubscription.optOut();
    }
  } catch {
    // ignore native opt-in/out errors
  }

  return refreshPushStatus();
}

export function getPushStatusSnapshot(): PushStatusSnapshot {
  return cachedSnapshot;
}
