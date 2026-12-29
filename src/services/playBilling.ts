import { Capacitor } from '@capacitor/core';
import {
  NativePurchases,
  PURCHASE_TYPE,
  type Product,
  type Transaction,
} from '@capgo/native-purchases';

export const PLAY_PACKAGE_NAME = 'com.mulkiyeakademi.kaymakamlik';
export const PRO_SUBSCRIPTION_ID = 'mulkiye_pro_subscription';
export const PRO_BASE_PLAN_ID = 'pro-6-aylik';
export const PRO_OFFER_ID = 'kaymakamlik-2027-erken-kayit';
export const PRO_DISPLAY_NAME = 'Makama Doğru Pro — 6 Aylık Tam Erişim';
export const PRO_DEFAULT_PRICE_TEXT = '899,00 TL';
export const PRO_DURATION_LABEL = '6 Ay';

const ENTITLEMENT_TOKEN_STORAGE_KEY = 'mulkiye_pro_entitlement_token_v1';

export interface ServerEntitlementInfo {
  productId: string;
  basePlanId: string;
  offerId: string;
  planName: string;
  packageName: string;
  orderId: string | null;
  tokenHash: string;
  subscriptionState: string;
  autoRenewing: boolean;
  acknowledged: boolean;
  expiresAt: string;
  issuedAt: string;
  recheckAfter: string;
}

export interface BillingServerConfig {
  configured: boolean;
  packageName: string;
  productId: string;
  basePlanId: string;
  offerId: string;
  displayName: string;
  priceText: string;
  durationLabel: string;
}

export interface ProStatusSnapshot {
  active: boolean;
  entitlement: ServerEntitlementInfo | null;
  serverConfigured: boolean | null;
  checkedAt: string;
  error?: string;
}

export interface StoreProductInfo {
  title: string;
  description: string;
  priceText: string;
  currencyCode: string;
  offerToken?: string;
  offerId?: string | null;
  basePlanId: string;
}

export function isAndroidNativeBillingPlatform(): boolean {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
}

export function shouldEnforceProPaywall(): boolean {
  return (
    isAndroidNativeBillingPlatform() ||
    import.meta.env.VITE_ENFORCE_WEB_PAYWALL === 'true'
  );
}

function getApiUrl(path: string): string {
  const configuredOrigin = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.trim();
  if (configuredOrigin) {
    return `${configuredOrigin.replace(/\/+$/, '')}${path}`;
  }
  return path;
}

export function getStoredEntitlementToken(): string | null {
  try {
    const val = localStorage.getItem(ENTITLEMENT_TOKEN_STORAGE_KEY);
    return val && val.includes('.') ? val : null;
  } catch {
    return null;
  }
}

function saveEntitlementToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(ENTITLEMENT_TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(ENTITLEMENT_TOKEN_STORAGE_KEY);
    }
  } catch {
    // ignore storage quota errors
  }
}

export async function fetchBillingServerConfig(): Promise<BillingServerConfig | null> {
  try {
    const resp = await fetch(getApiUrl('/api/billing/config'), {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!resp.ok) return null;
    const data = (await resp.json()) as Partial<BillingServerConfig> & { ok?: boolean };
    if (!data.ok) return null;
    return {
      configured: Boolean(data.configured),
      packageName: data.packageName || PLAY_PACKAGE_NAME,
      productId: data.productId || PRO_SUBSCRIPTION_ID,
      basePlanId: data.basePlanId || PRO_BASE_PLAN_ID,
      offerId: data.offerId || PRO_OFFER_ID,
      displayName: data.displayName || PRO_DISPLAY_NAME,
      priceText: data.priceText || PRO_DEFAULT_PRICE_TEXT,
      durationLabel: data.durationLabel || PRO_DURATION_LABEL,
    };
  } catch {
    return null;
  }
}

async function verifyPurchaseTokenOnServer(
  purchaseToken: string,
  productId = PRO_SUBSCRIPTION_ID
): Promise<{
  ok: boolean;
  active: boolean;
  entitlement: ServerEntitlementInfo | null;
  error?: string;
}> {
  const resp = await fetch(getApiUrl('/api/billing/verify'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      purchaseToken,
      productId,
      basePlanId: PRO_BASE_PLAN_ID,
    }),
  });

  const payload = (await resp.json().catch(() => null)) as {
    ok?: boolean;
    active?: boolean;
    entitlement?: ServerEntitlementInfo | null;
    entitlementToken?: string | null;
    error?: string | null;
  } | null;

  if (!resp.ok || !payload) {
    return {
      ok: false,
      active: false,
      entitlement: null,
      error: payload?.error || `Sunucu doğrulama hatası (${resp.status}).`,
    };
  }

  if (payload.active && payload.entitlementToken) {
    saveEntitlementToken(payload.entitlementToken);
  } else if (!payload.active) {
    saveEntitlementToken(null);
  }

  return {
    ok: Boolean(payload.ok),
    active: Boolean(payload.active),
    entitlement: payload.entitlement ?? null,
    error: payload.error ?? undefined,
  };
}

function selectPreferredOffer(products: Product[]): Product | null {
  if (!products.length) return null;
  const campaignMatch = products.find(
    (p) => p.identifier === PRO_BASE_PLAN_ID && p.offerId === PRO_OFFER_ID
  );
  if (campaignMatch) return campaignMatch;

  const basePlanMatch = products.find((p) => p.identifier === PRO_BASE_PLAN_ID);
  return basePlanMatch ?? products[0];
}

export async function fetchPlaySubscriptionProduct(): Promise<{
  supported: boolean;
  product: StoreProductInfo | null;
  error?: string;
}> {
  if (!isAndroidNativeBillingPlatform()) {
    return {
      supported: false,
      product: null,
    };
  }

  try {
    const { isBillingSupported } = await NativePurchases.isBillingSupported();
    if (!isBillingSupported) {
      return {
        supported: false,
        product: null,
        error: 'Bu cihazda Google Play Faturalandırma desteklenmiyor veya Play Store oturumu kapalı.',
      };
    }

    const { products } = await NativePurchases.getProducts({
      productIdentifiers: [PRO_SUBSCRIPTION_ID],
      productType: PURCHASE_TYPE.SUBS,
    });

    const chosen = selectPreferredOffer(products);
    if (!chosen) {
      return {
        supported: true,
        product: null,
        error: `Google Play Console üzerinde "${PRO_SUBSCRIPTION_ID}" (${PRO_BASE_PLAN_ID}) ürünü henüz yayınlanmamış.`,
      };
    }

    return {
      supported: true,
      product: {
        title: chosen.title || PRO_DISPLAY_NAME,
        description: chosen.description || '6 Aylık Makama Doğru Pro Tam Erişim',
        priceText: chosen.priceString || PRO_DEFAULT_PRICE_TEXT,
        currencyCode: chosen.currencyCode || 'TRY',
        offerToken: chosen.offerToken,
        offerId: chosen.offerId ?? null,
        basePlanId: chosen.identifier || PRO_BASE_PLAN_ID,
      },
    };
  } catch (err) {
    return {
      supported: false,
      product: null,
      error:
        err instanceof Error
          ? err.message
          : 'Google Play ürün bilgileri alınırken bir hata oluştu.',
    };
  }
}

export async function refreshProStatus(): Promise<ProStatusSnapshot> {
  const checkedAt = new Date().toISOString();
  const config = await fetchBillingServerConfig();
  const serverConfigured = config ? config.configured : null;

  const token = getStoredEntitlementToken();
  if (token) {
    try {
      const resp = await fetch(getApiUrl('/api/billing/status'), {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });
      const data = (await resp.json().catch(() => null)) as {
        ok?: boolean;
        active?: boolean;
        entitlement?: ServerEntitlementInfo | null;
        error?: string;
        reason?: string;
      } | null;

      if (resp.ok && data?.active && data.entitlement) {
        return {
          active: true,
          entitlement: data.entitlement,
          serverConfigured,
          checkedAt,
        };
      }
      if (resp.status === 401 || (resp.ok && data && !data.active)) {
        saveEntitlementToken(null);
      }
    } catch {
      // Fall through to native purchase query if on Android
    }
  }

  if (isAndroidNativeBillingPlatform() && config?.configured) {
    try {
      const { purchases } = await NativePurchases.getPurchases({
        productType: PURCHASE_TYPE.SUBS,
      });
      const activeSub = findLatestPurchasedProTransaction(purchases);
      if (activeSub?.purchaseToken) {
        const verified = await verifyPurchaseTokenOnServer(
          activeSub.purchaseToken,
          activeSub.productIdentifier
        );
        return {
          active: verified.active,
          entitlement: verified.entitlement,
          serverConfigured,
          checkedAt,
          error: verified.error,
        };
      }
    } catch {
      // Silent fallback on background refresh
    }
  }

  return {
    active: false,
    entitlement: null,
    serverConfigured,
    checkedAt,
  };
}

function findLatestPurchasedProTransaction(purchases: Transaction[]): Transaction | null {
  const matching = purchases.filter(
    (p) =>
      p.productIdentifier === PRO_SUBSCRIPTION_ID &&
      p.purchaseState === '1' &&
      Boolean(p.purchaseToken)
  );
  if (!matching.length) return null;
  return matching.sort(
    (a, b) => Date.parse(b.purchaseDate || '') - Date.parse(a.purchaseDate || '')
  )[0];
}

export async function purchaseProSubscription(): Promise<{
  ok: boolean;
  active: boolean;
  pending?: boolean;
  entitlement: ServerEntitlementInfo | null;
  error?: string;
}> {
  if (!isAndroidNativeBillingPlatform()) {
    return {
      ok: false,
      active: false,
      entitlement: null,
      error:
        'Google Play ödeme ekranı yalnızca Android uygulamasında (Capacitor APK / AAB) açılabilir.',
    };
  }

  try {
    const productLookup = await fetchPlaySubscriptionProduct();
    if (!productLookup.supported) {
      return {
        ok: false,
        active: false,
        entitlement: null,
        error: productLookup.error || 'Google Play Faturalandırma kullanılamıyor.',
      };
    }

    const transaction = await NativePurchases.purchaseProduct({
      productIdentifier: PRO_SUBSCRIPTION_ID,
      planIdentifier: PRO_BASE_PLAN_ID,
      ...(productLookup.product?.offerToken
        ? { offerToken: productLookup.product.offerToken }
        : {}),
      productType: PURCHASE_TYPE.SUBS,
      quantity: 1,
      autoAcknowledgePurchases: false,
    });

    if (transaction.purchaseState === '0') {
      return {
        ok: true,
        active: false,
        pending: true,
        entitlement: null,
        error:
          'Ödeme onayı Google Play tarafından bekleniyor. İşlem onaylandığında aboneliğiniz otomatik olarak etkinleşecektir.',
      };
    }

    if (transaction.purchaseState !== '1' || !transaction.purchaseToken) {
      return {
        ok: false,
        active: false,
        entitlement: null,
        error: 'Google Play satın alma jetonu alınamadı.',
      };
    }

    const verified = await verifyPurchaseTokenOnServer(
      transaction.purchaseToken,
      transaction.productIdentifier || PRO_SUBSCRIPTION_ID
    );

    if (verified.active && !verified.entitlement?.acknowledged && !transaction.isAcknowledged) {
      try {
        await NativePurchases.acknowledgePurchase({
          purchaseToken: transaction.purchaseToken,
        });
      } catch {
        // Server already attempts acknowledgment; ignore client fallback error
      }
    }

    return {
      ok: verified.ok,
      active: verified.active,
      entitlement: verified.entitlement,
      error: verified.error,
    };
  } catch (err) {
    const code =
      err && typeof err === 'object' && 'code' in err
        ? String((err as { code?: unknown }).code ?? '')
        : '';
    if (code === 'USER_CANCELED') {
      return {
        ok: false,
        active: false,
        entitlement: null,
        error: 'Satın alma işlemi kullanıcı tarafından iptal edildi.',
      };
    }
    return {
      ok: false,
      active: false,
      entitlement: null,
      error:
        err instanceof Error
          ? err.message
          : 'Google Play satın alma işlemi tamamlanamadı.',
    };
  }
}

export async function restoreProSubscription(): Promise<{
  ok: boolean;
  active: boolean;
  entitlement: ServerEntitlementInfo | null;
  error?: string;
}> {
  if (!isAndroidNativeBillingPlatform()) {
    const status = await refreshProStatus();
    if (status.active) {
      return {
        ok: true,
        active: true,
        entitlement: status.entitlement,
      };
    }
    return {
      ok: false,
      active: false,
      entitlement: null,
      error:
        'Satın alma geri yükleme işlemi Google Play hesabıyla Android cihazda yapılır.',
    };
  }

  try {
    await NativePurchases.restorePurchases();
    const { purchases } = await NativePurchases.getPurchases({
      productType: PURCHASE_TYPE.SUBS,
    });
    const latest = findLatestPurchasedProTransaction(purchases);
    if (!latest || !latest.purchaseToken) {
      saveEntitlementToken(null);
      return {
        ok: true,
        active: false,
        entitlement: null,
        error: 'Bu Google Play hesabında aktif Makama Doğru Pro aboneliği bulunamadı.',
      };
    }

    const verified = await verifyPurchaseTokenOnServer(
      latest.purchaseToken,
      latest.productIdentifier
    );
    return {
      ok: verified.ok,
      active: verified.active,
      entitlement: verified.entitlement,
      error: verified.error,
    };
  } catch (err) {
    return {
      ok: false,
      active: false,
      entitlement: null,
      error:
        err instanceof Error
          ? err.message
          : 'Abonelik geri yükleme sırasında hata oluştu.',
    };
  }
}

export async function openPlaySubscriptionManagement(): Promise<void> {
  if (isAndroidNativeBillingPlatform()) {
    await NativePurchases.manageSubscriptions();
  }
}
