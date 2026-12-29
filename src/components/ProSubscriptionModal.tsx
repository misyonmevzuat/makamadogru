import React, { useEffect, useState } from 'react';
import { CheckCircle2, Crown, ExternalLink, X } from 'lucide-react';
import {
  fetchPlaySubscriptionProduct,
  isAndroidNativeBillingPlatform,
  openPlaySubscriptionManagement,
  PRO_DEFAULT_PRICE_TEXT,
  PRO_DURATION_LABEL,
  purchaseProSubscription,
  type ProStatusSnapshot,
  type StoreProductInfo,
} from '../services/playBilling';

interface ProSubscriptionModalProps {
  status: ProStatusSnapshot;
  reasonHint?: string | null;
  onStatusChange: (next: ProStatusSnapshot) => void;
  onClose: () => void;
}

const PRO_BENEFITS = [
  '20 Özgün Tam Kaymakamlık Denemesi (Deneme 2–20 · 120 Soru)',
  'Tüm kanunlar, iktisat ve GYGK derslerindeki tüm test paketleri (Test 02 ve devamı)',
  'Güncel 2027 mevzuat özetleri, PDF kanun kitaplığı ve soru-cevap kartları',
  'Sınırsız Performans & Net Analizi ve Kişisel Yanlış Soru Defteri',
];

function formatDateTr(iso: string | undefined): string {
  if (!iso) return '—';
  const parsed = Date.parse(iso);
  if (!Number.isFinite(parsed)) return '—';
  return new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(parsed));
}

export const ProSubscriptionModal: React.FC<ProSubscriptionModalProps> = ({
  status,
  reasonHint,
  onStatusChange,
  onClose,
}) => {
  const isAndroidNative = isAndroidNativeBillingPlatform();
  const [storeProduct, setStoreProduct] = useState<StoreProductInfo | null>(null);
  const [loadingProduct, setLoadingProduct] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'info' | 'success';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (!isAndroidNative) return;
    let cancelled = false;
    setLoadingProduct(true);
    fetchPlaySubscriptionProduct()
      .then((res) => {
        if (cancelled) return;
        if (res.product) {
          setStoreProduct(res.product);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingProduct(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isAndroidNative]);

  const displayedPrice = storeProduct?.priceText || PRO_DEFAULT_PRICE_TEXT;

  const handlePurchase = async () => {
    setFeedback(null);
    setSubmitting(true);
    try {
      const result = await purchaseProSubscription();
      if (result.active && result.entitlement) {
        onStatusChange({
          active: true,
          entitlement: result.entitlement,
          serverConfigured: status.serverConfigured,
          checkedAt: new Date().toISOString(),
        });
        setFeedback({
          type: 'success',
          text: 'Makama Doğru Pro aboneliğiniz etkinleştirildi.',
        });
      } else if (result.pending) {
        setFeedback({
          type: 'info',
          text:
            result.error ||
            'Ödeme onayı bekleniyor. Onaylandığında erişiminiz otomatik açılacaktır.',
        });
      } else {
        setFeedback({
          type: 'error',
          text: result.error || 'Satın alma işlemi tamamlanamadı.',
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Makama Doğru Pro"
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs p-4 flex items-center justify-center overflow-y-auto"
    >
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden my-auto">
        <div className="bg-[#0F2942] dark:bg-slate-950 text-white px-5 py-4 flex items-center justify-between gap-3 border-b border-slate-800">
          <div className="flex items-center gap-2 min-w-0">
            <Crown className="w-5 h-5 text-amber-300 shrink-0" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold tracking-tight truncate">
              Makama Doğru Pro
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {reasonHint && !status.active && (
            <p className="rounded-xl border border-amber-200 bg-amber-50 dark:border-amber-900/60 dark:bg-amber-950/30 px-3.5 py-2.5 text-xs text-amber-900 dark:text-amber-200">
              {reasonHint}
            </p>
          )}

          {status.active && status.entitlement ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30 p-4 space-y-2">
              <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pro Aboneliğiniz Aktif</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Bitiş Tarihi:{' '}
                <span className="font-semibold text-slate-900 dark:text-white">
                  {formatDateTr(status.entitlement.expiresAt)}
                </span>
              </p>
              {isAndroidNative && (
                <button
                  type="button"
                  onClick={() => {
                    void openPlaySubscriptionManagement();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300 hover:underline cursor-pointer pt-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Aboneliği Yönet</span>
                </button>
              )}
            </div>
          ) : (
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 dark:border-sky-900/60 dark:bg-sky-950/30 px-4 py-3.5 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#0F2942] dark:text-sky-100">
                  {PRO_DURATION_LABEL}lık Tam Erişim
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  İstediğiniz zaman iptal edilebilir
                </p>
              </div>
              <p className="text-xl font-bold font-mono-tabular text-[#0F2942] dark:text-sky-200 shrink-0">
                {loadingProduct ? '...' : displayedPrice}
              </p>
            </div>
          )}

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Pro ile Sahip Olacaklarınız
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
              {PRO_BENEFITS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {feedback && (
            <div
              className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                feedback.type === 'error'
                  ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200'
                  : feedback.type === 'success'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                    : 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-200'
              }`}
            >
              {feedback.text}
            </div>
          )}

          {!status.active && (
            <button
              type="button"
              disabled={submitting}
              onClick={() => {
                void handlePurchase();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0F2942] hover:bg-[#173B5E] dark:bg-sky-600 dark:hover:bg-sky-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Crown className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {submitting
                  ? 'İşlem Yapılıyor...'
                  : `${displayedPrice} / ${PRO_DURATION_LABEL} — Pro Al`}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
