import crypto from 'node:crypto';
import process from 'node:process';

export const PLAY_PACKAGE_NAME_DEFAULT = 'com.mulkiyeakademi.kaymakamlik';
export const PRO_SUBSCRIPTION_PRODUCT_ID = 'mulkiye_pro_subscription';
export const PRO_BASE_PLAN_ID = 'pro-6-aylik';
export const PRO_OFFER_ID = 'kaymakamlik-2027-erken-kayit';
export const PRO_DISPLAY_NAME = 'Makama Doğru Pro — 6 Aylık Tam Erişim';
export const PRO_FALLBACK_PRICE_TEXT = '899,00 TL';
export const PRO_DURATION_LABEL = '6 Ay';

const ANDROID_PUBLISHER_SCOPE = 'https://www.googleapis.com/auth/androidpublisher';
const PURCHASE_TOKEN_RE = /^[A-Za-z0-9._:-]{16,512}$/;

export type PlaySubscriptionState =
  | 'SUBSCRIPTION_STATE_UNSPECIFIED'
  | 'SUBSCRIPTION_STATE_PENDING'
  | 'SUBSCRIPTION_STATE_ACTIVE'
  | 'SUBSCRIPTION_STATE_PAUSED'
  | 'SUBSCRIPTION_STATE_IN_GRACE_PERIOD'
  | 'SUBSCRIPTION_STATE_ON_HOLD'
  | 'SUBSCRIPTION_STATE_CANCELED'
  | 'SUBSCRIPTION_STATE_EXPIRED'
  | 'SUBSCRIPTION_STATE_PENDING_PURCHASE_CANCELED';

export interface ServerEntitlementPayload {
  productId: string;
  basePlanId: string;
  offerId: string;
  planName: string;
  packageName: string;
  orderId: string | null;
  tokenHash: string;
  subscriptionState: PlaySubscriptionState;
  autoRenewing: boolean;
  acknowledged: boolean;
  expiresAt: string;
  issuedAt: string;
  recheckAfter: string;
}

export interface VerifySubscriptionResult {
  ok: boolean;
  active: boolean;
  statusCode: number;
  error?: string;
  entitlement?: ServerEntitlementPayload;
  entitlementToken?: string;
}

interface ServiceAccountCredentials {
  client_email: string;
  private_key: string;
  token_uri?: string;
}

interface CachedAccessToken {
  accessToken: string;
  expiresAtMs: number;
}

// Ephemeral fallback ensures server never relies on a hardcoded weak secret when env is absent.
const runtimeFallbackSecret = crypto.randomBytes(32).toString('hex');
function getSigningSecret(): string {
  const fromEnv = process.env.BILLING_SIGNING_SECRET?.trim();
  return fromEnv && fromEnv.length >= 16 ? fromEnv : runtimeFallbackSecret;
}

export function getConfiguredPackageName(): string {
  return process.env.GOOGLE_PLAY_PACKAGE_NAME?.trim() || PLAY_PACKAGE_NAME_DEFAULT;
}

export function isPlayPublisherConfigured(): boolean {
  return parseServiceAccountCredentials() !== null;
}

export function safeEqualStrings(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value, 'utf8').digest('hex');
}

function base64UrlEncode(input: Buffer | string): string {
  const buf = typeof input === 'string' ? Buffer.from(input, 'utf8') : input;
  return buf.toString('base64url');
}

function base64UrlDecode(input: string): string {
  return Buffer.from(input, 'base64url').toString('utf8');
}

function parseServiceAccountCredentials(): ServiceAccountCredentials | null {
  const raw = process.env.GOOGLE_PLAY_SERVICE_ACCOUNT_JSON?.trim();
  if (!raw) return null;

  const candidates = [raw];
  if (!raw.startsWith('{')) {
    try {
      candidates.push(Buffer.from(raw, 'base64').toString('utf8'));
    } catch {
      // ignore invalid base64
    }
  }

  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate) as Record<string, unknown>;
      const clientEmail =
        typeof parsed.client_email === 'string' ? parsed.client_email.trim() : '';
      const privateKeyRaw =
        typeof parsed.private_key === 'string' ? parsed.private_key : '';
      const privateKey = privateKeyRaw.replaceAll('\\n', '\n').trim();
      const tokenUri =
        typeof parsed.token_uri === 'string' && parsed.token_uri.startsWith('https://')
          ? parsed.token_uri
          : 'https://oauth2.googleapis.com/token';

      if (clientEmail && privateKey.includes('PRIVATE KEY')) {
        return {
          client_email: clientEmail,
          private_key: privateKey,
          token_uri: tokenUri,
        };
      }
    } catch {
      // try next candidate
    }
  }

  return null;
}

let cachedToken: CachedAccessToken | null = null;

async function getGooglePlayAccessToken(): Promise<string> {
  if (cachedToken && cachedToken.expiresAtMs > Date.now() + 60_000) {
    return cachedToken.accessToken;
  }

  const creds = parseServiceAccountCredentials();
  if (!creds) {
    throw new Error('GOOGLE_PLAY_SERVICE_ACCOUNT_JSON eksik veya geçersiz.');
  }

  const nowSeconds = Math.floor(Date.now() / 1000);
  const header = base64UrlEncode(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const tokenUri = creds.token_uri || 'https://oauth2.googleapis.com/token';
  const claimSet = base64UrlEncode(
    JSON.stringify({
      iss: creds.client_email,
      scope: ANDROID_PUBLISHER_SCOPE,
      aud: tokenUri,
      iat: nowSeconds,
      exp: nowSeconds + 3600,
    })
  );

  const unsignedJwt = `${header}.${claimSet}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsignedJwt);
  signer.end();
  const signature = signer.sign(creds.private_key).toString('base64url');
  const assertion = `${unsignedJwt}.${signature}`;

  const body = new URLSearchParams({
    grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    assertion,
  });

  const resp = await fetch(tokenUri, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });

  if (!resp.ok) {
    throw new Error(`Google OAuth token alınamadı (${resp.status}).`);
  }

  const data = (await resp.json()) as {
    access_token?: string;
    expires_in?: number;
  };
  if (!data.access_token) {
    throw new Error('Google OAuth yanıtında access_token bulunamadı.');
  }

  const ttlMs = Math.max(60, Number(data.expires_in ?? 3600)) * 1000;
  cachedToken = {
    accessToken: data.access_token,
    expiresAtMs: Date.now() + ttlMs,
  };
  return cachedToken.accessToken;
}

const revokedTokenHashes = new Set<string>();
const verifiedEntitlementsByHash = new Map<string, ServerEntitlementPayload>();

export function signEntitlementToken(payload: ServerEntitlementPayload): string {
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${sig}`;
}

export function verifyEntitlementToken(token: string): {
  valid: boolean;
  active: boolean;
  entitlement?: ServerEntitlementPayload;
  reason?: string;
} {
  if (!token || typeof token !== 'string') {
    return { valid: false, active: false, reason: 'Token eksik.' };
  }
  const parts = token.trim().split('.');
  if (parts.length !== 2) {
    return { valid: false, active: false, reason: 'Token biçimi geçersiz.' };
  }

  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) {
    return { valid: false, active: false, reason: 'Token eksik.' };
  }

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encodedPayload)
    .digest('base64url');

  if (!safeEqualStrings(providedSig, expectedSig)) {
    return { valid: false, active: false, reason: 'Token imzası doğrulanamadı.' };
  }

  try {
    const payload = JSON.parse(base64UrlDecode(encodedPayload)) as ServerEntitlementPayload;
    if (
      !payload ||
      payload.productId !== PRO_SUBSCRIPTION_PRODUCT_ID ||
      typeof payload.tokenHash !== 'string' ||
      typeof payload.expiresAt !== 'string'
    ) {
      return { valid: false, active: false, reason: 'Token içeriği geçersiz.' };
    }

    if (revokedTokenHashes.has(payload.tokenHash)) {
      return {
        valid: true,
        active: false,
        entitlement: payload,
        reason: 'Abonelik iptal veya iade edildi.',
      };
    }

    const expiryMs = Date.parse(payload.expiresAt);
    if (!Number.isFinite(expiryMs) || expiryMs <= Date.now()) {
      return {
        valid: true,
        active: false,
        entitlement: payload,
        reason: 'Abonelik süresi doldu.',
      };
    }

    const cached = verifiedEntitlementsByHash.get(payload.tokenHash);
    if (cached) {
      const cachedExpiryMs = Date.parse(cached.expiresAt);
      const cachedActive =
        !revokedTokenHashes.has(payload.tokenHash) &&
        Number.isFinite(cachedExpiryMs) &&
        cachedExpiryMs > Date.now() &&
        isEntitledState(cached.subscriptionState, cached.expiresAt);
      return {
        valid: true,
        active: cachedActive,
        entitlement: cached,
      };
    }

    const active = isEntitledState(payload.subscriptionState, payload.expiresAt);
    return {
      valid: true,
      active,
      entitlement: payload,
    };
  } catch {
    return { valid: false, active: false, reason: 'Token çözümlenemedi.' };
  }
}

interface PlayLineItemV2 {
  productId?: string;
  expiryTime?: string;
  autoRenewingPlan?: { autoRenewEnabled?: boolean };
  offerDetails?: { basePlanId?: string; offerId?: string };
}

interface PlaySubscriptionPurchaseV2 {
  kind?: string;
  subscriptionState?: PlaySubscriptionState;
  latestOrderId?: string;
  acknowledgementState?:
    | 'ACKNOWLEDGEMENT_STATE_UNSPECIFIED'
    | 'ACKNOWLEDGEMENT_STATE_PENDING'
    | 'ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED';
  lineItems?: PlayLineItemV2[];
}

function isEntitledState(state: PlaySubscriptionState | undefined, expiryTime?: string): boolean {
  if (!expiryTime) return false;
  const expiryMs = Date.parse(expiryTime);
  if (!Number.isFinite(expiryMs) || expiryMs <= Date.now()) {
    return false;
  }
  return (
    state === 'SUBSCRIPTION_STATE_ACTIVE' ||
    state === 'SUBSCRIPTION_STATE_IN_GRACE_PERIOD' ||
    state === 'SUBSCRIPTION_STATE_CANCELED'
  );
}

export function validatePurchaseVerifyInput(input: {
  purchaseToken?: unknown;
  productId?: unknown;
  basePlanId?: unknown;
}): { ok: true; purchaseToken: string; productId: string; basePlanId: string } | { ok: false; error: string } {
  const purchaseToken =
    typeof input.purchaseToken === 'string' ? input.purchaseToken.trim() : '';
  const productId =
    typeof input.productId === 'string' ? input.productId.trim() : PRO_SUBSCRIPTION_PRODUCT_ID;
  const basePlanId =
    typeof input.basePlanId === 'string' && input.basePlanId.trim()
      ? input.basePlanId.trim()
      : PRO_BASE_PLAN_ID;

  if (!PURCHASE_TOKEN_RE.test(purchaseToken)) {
    return { ok: false, error: 'Geçersiz Google Play satın alma jetonu.' };
  }
  if (productId !== PRO_SUBSCRIPTION_PRODUCT_ID) {
    return { ok: false, error: 'Tanımsız abonelik ürün kimliği.' };
  }
  if (basePlanId !== PRO_BASE_PLAN_ID) {
    return { ok: false, error: 'Geçersiz abonelik temel plan kimliği.' };
  }

  return { ok: true, purchaseToken, productId, basePlanId };
}

export async function verifyAndAcknowledgeSubscription(params: {
  purchaseToken: string;
  productId: string;
  basePlanId?: string;
}): Promise<VerifySubscriptionResult> {
  const validated = validatePurchaseVerifyInput(params);
  if (!validated.ok) {
    return { ok: false, active: false, statusCode: 400, error: validated.error };
  }

  if (!isPlayPublisherConfigured()) {
    return {
      ok: false,
      active: false,
      statusCode: 503,
      error:
        'Sunucuda GOOGLE_PLAY_SERVICE_ACCOUNT_JSON tanımlı olmadığı için Google Play doğrulaması yapılamadı.',
    };
  }

  const packageName = getConfiguredPackageName();
  const tokenHash = sha256Hex(validated.purchaseToken);

  try {
    const accessToken = await getGooglePlayAccessToken();
    const encodedPkg = encodeURIComponent(packageName);
    const encodedToken = encodeURIComponent(validated.purchaseToken);

    const statusUrl = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${encodedPkg}/purchases/subscriptionsv2/tokens/${encodedToken}`;
    const statusResp = await fetch(statusUrl, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: 'application/json',
      },
    });

    if (statusResp.status === 404 || statusResp.status === 410) {
      revokedTokenHashes.add(tokenHash);
      return {
        ok: false,
        active: false,
        statusCode: 404,
        error: 'Google Play üzerinde aktif bir abonelik kaydı bulunamadı.',
      };
    }

    if (!statusResp.ok) {
      return {
        ok: false,
        active: false,
        statusCode: 502,
        error: `Google Play Developer API doğrulama hatası (${statusResp.status}).`,
      };
    }

    const purchaseData = (await statusResp.json()) as PlaySubscriptionPurchaseV2;
    const lineItems = Array.isArray(purchaseData.lineItems) ? purchaseData.lineItems : [];
    const matchingItem =
      lineItems.find((item) => item.productId === validated.productId) ?? lineItems[0];

    if (!matchingItem || matchingItem.productId !== PRO_SUBSCRIPTION_PRODUCT_ID) {
      revokedTokenHashes.add(tokenHash);
      return {
        ok: false,
        active: false,
        statusCode: 403,
        error: 'Satın alma kaydı beklenen Makama Doğru Pro ürünüyle eşleşmiyor.',
      };
    }

    const subState: PlaySubscriptionState =
      purchaseData.subscriptionState ?? 'SUBSCRIPTION_STATE_UNSPECIFIED';
    const expiryTime = matchingItem.expiryTime ?? new Date(0).toISOString();
    const active = isEntitledState(subState, expiryTime);
    let acknowledged =
      purchaseData.acknowledgementState === 'ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED';

    // Google Play requires server/app acknowledgment within 3 days to prevent automatic refund.
    if (
      active &&
      purchaseData.acknowledgementState === 'ACKNOWLEDGEMENT_STATE_PENDING'
    ) {
      const encodedProduct = encodeURIComponent(validated.productId);
      const ackUrl = `https://androidpublisher.googleapis.com/androidpublisher/v3/applications/${encodedPkg}/purchases/subscriptions/${encodedProduct}/tokens/${encodedToken}:acknowledge`;
      const ackResp = await fetch(ackUrl, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          developerPayload: JSON.stringify({
            productId: validated.productId,
            basePlanId: matchingItem.offerDetails?.basePlanId || validated.basePlanId,
            verifiedAt: new Date().toISOString(),
          }),
        }),
      });
      if (ackResp.ok || ackResp.status === 204) {
        acknowledged = true;
      }
    }

    if (active) {
      revokedTokenHashes.delete(tokenHash);
    } else {
      revokedTokenHashes.add(tokenHash);
    }

    const now = new Date();
    const recheckAfter = new Date(now.getTime() + 12 * 60 * 60 * 1000);
    const entitlement: ServerEntitlementPayload = {
      productId: validated.productId,
      basePlanId: matchingItem.offerDetails?.basePlanId || PRO_BASE_PLAN_ID,
      offerId: matchingItem.offerDetails?.offerId || PRO_OFFER_ID,
      planName: PRO_DISPLAY_NAME,
      packageName,
      orderId: purchaseData.latestOrderId ?? null,
      tokenHash,
      subscriptionState: subState,
      autoRenewing: Boolean(matchingItem.autoRenewingPlan?.autoRenewEnabled),
      acknowledged,
      expiresAt: expiryTime,
      issuedAt: now.toISOString(),
      recheckAfter: recheckAfter.toISOString(),
    };

    verifiedEntitlementsByHash.set(tokenHash, entitlement);
    const entitlementToken = active ? signEntitlementToken(entitlement) : undefined;

    return {
      ok: true,
      active,
      statusCode: 200,
      entitlement,
      entitlementToken,
      ...(active ? {} : { error: 'Abonelik şu anda aktif değil veya süresi dolmuş.' }),
    };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Google Play doğrulaması sırasında hata oluştu.';
    return {
      ok: false,
      active: false,
      statusCode: 502,
      error: message,
    };
  }
}

interface RtdnDecodedMessage {
  version?: string;
  packageName?: string;
  eventTimeMillis?: string;
  subscriptionNotification?: {
    version?: string;
    notificationType?: number;
    purchaseToken?: string;
    subscriptionId?: string;
  };
  testNotification?: {
    version?: string;
  };
}

// Notification types where Play immediately invalidates or suspends entitlement
const REVOCATION_NOTIFICATION_TYPES = new Set([5, 10, 12, 13]);

export async function processRtdnNotification(pubsubBody: unknown): Promise<{
  ok: boolean;
  statusCode: number;
  message: string;
}> {
  if (!pubsubBody || typeof pubsubBody !== 'object' || Array.isArray(pubsubBody)) {
    return { ok: false, statusCode: 400, message: 'Geçersiz Pub/Sub bildirimi.' };
  }

  const envelope = pubsubBody as { message?: { data?: unknown } };
  const rawData =
    envelope.message && typeof envelope.message.data === 'string'
      ? envelope.message.data.trim()
      : '';

  if (!rawData) {
    return { ok: false, statusCode: 400, message: 'Pub/Sub message.data eksik.' };
  }

  let decoded: RtdnDecodedMessage;
  try {
    decoded = JSON.parse(Buffer.from(rawData, 'base64').toString('utf8')) as RtdnDecodedMessage;
  } catch {
    return { ok: false, statusCode: 400, message: 'Pub/Sub base64 JSON çözümlenemedi.' };
  }

  if (decoded.testNotification) {
    return { ok: true, statusCode: 200, message: 'RTDN test bildirimi alındı.' };
  }

  const expectedPackage = getConfiguredPackageName();
  if (decoded.packageName && decoded.packageName !== expectedPackage) {
    return { ok: false, statusCode: 400, message: 'Paket adı uyuşmuyor.' };
  }

  const subNotif = decoded.subscriptionNotification;
  if (!subNotif || !subNotif.purchaseToken || !subNotif.subscriptionId) {
    return { ok: true, statusCode: 200, message: 'İşlenecek abonelik bildirimi yok.' };
  }

  const tokenHash = sha256Hex(subNotif.purchaseToken);
  if (
    typeof subNotif.notificationType === 'number' &&
    REVOCATION_NOTIFICATION_TYPES.has(subNotif.notificationType)
  ) {
    revokedTokenHashes.add(tokenHash);
  }

  if (
    subNotif.subscriptionId === PRO_SUBSCRIPTION_PRODUCT_ID &&
    isPlayPublisherConfigured()
  ) {
    await verifyAndAcknowledgeSubscription({
      purchaseToken: subNotif.purchaseToken,
      productId: subNotif.subscriptionId,
    });
  }

  return { ok: true, statusCode: 200, message: 'RTDN bildirimi işlendi.' };
}
