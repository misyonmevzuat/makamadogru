import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileText,
  Loader2,
  LogOut,
  X,
} from 'lucide-react';
import { AnayasaTestPack } from '../types/exam';
import {
  clearCachedAccessToken,
  getAccessToken,
  requestGoogleAccessToken,
  revokeGoogleAccessToken,
} from '../services/googleAuth';
import {
  createFormattedGoogleDocFromHtml,
  CreatedGoogleDoc,
  DEFAULT_GOOGLE_DOC_TITLE,
  GoogleAuthExpiredError,
  GoogleDriveApiDisabledError,
} from '../services/googleDocsExport';

interface GoogleDocsExportModalProps {
  packs: AnayasaTestPack[];
  onClose: () => void;
}

export const GoogleDocsExportModal: React.FC<GoogleDocsExportModalProps> = ({
  packs,
  onClose,
}) => {
  const [token, setToken] = useState<string | null>(() => getAccessToken());
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [progressLabel, setProgressLabel] = useState('');
  const [progressPercent, setProgressPercent] = useState(0);
  const [docTitle, setDocTitle] = useState(DEFAULT_GOOGLE_DOC_TITLE);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activationUrl, setActivationUrl] = useState<string | null>(null);
  const [createdDoc, setCreatedDoc] = useState<CreatedGoogleDoc | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isUploading) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, isUploading]);

  const handleAuthorize = async () => {
    setIsAuthorizing(true);
    setErrorMsg(null);
    setActivationUrl(null);
    try {
      const accessToken = await requestGoogleAccessToken(false);
      setToken(accessToken);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Google oturum açma penceresi tamamlanamadı. Lütfen açılır pencerelere izin verip tekrar deneyin.'
      );
    } finally {
      setIsAuthorizing(false);
    }
  };

  const handleSignOut = async () => {
    await revokeGoogleAccessToken();
    setToken(null);
    setCreatedDoc(null);
    setErrorMsg(null);
    setActivationUrl(null);
    setProgressLabel('');
    setProgressPercent(0);
  };

  const handleCreateDoc = async () => {
    const activeToken = token || getAccessToken();
    if (!activeToken) {
      setToken(null);
      setErrorMsg('Devam etmek için lütfen Google hesabınızla izin verin.');
      return;
    }

    setIsUploading(true);
    setErrorMsg(null);
    setActivationUrl(null);
    setProgressLabel('Biçimlendirilmiş HTML kitapçık hazırlanıyor…');
    setProgressPercent(15);

    try {
      const doc = await createFormattedGoogleDocFromHtml(
        activeToken,
        packs,
        docTitle,
        (label, percent) => {
          setProgressLabel(label);
          setProgressPercent(percent);
        }
      );
      setCreatedDoc(doc);
    } catch (err) {
      if (err instanceof GoogleAuthExpiredError) {
        clearCachedAccessToken();
        setToken(null);
        setErrorMsg(err.message);
      } else if (err instanceof GoogleDriveApiDisabledError) {
        setErrorMsg(err.message);
        setActivationUrl(err.activationUrl);
      } else {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : 'Google Doküman oluşturulurken bir hata oluştu.'
        );
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleCopyLink = async () => {
    if (!createdDoc?.webViewLink) return;
    try {
      await navigator.clipboard.writeText(createdDoc.webViewLink);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const totalQuestions = packs.reduce((sum, p) => sum + p.questions.length, 0);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={() => {
        if (!isUploading) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="gdocs-export-title"
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-5 py-4 bg-[#0F2942] text-white">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-5 h-5 text-sky-300 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <h2 id="gdocs-export-title" className="text-sm font-bold truncate">
                Google Docs&apos;a Aktar
              </h2>
              <p className="text-[11px] text-sky-200 truncate">
                {packs.length} Tam Deneme · {totalQuestions} Soru · Cevap Anahtarları &amp; Çözümler
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isUploading}
            className="p-1.5 rounded-lg text-sky-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-40"
            aria-label="Kapat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {errorMsg && (
            <div className="rounded-lg border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-3.5 py-2.5 text-xs text-rose-800 dark:text-rose-200 space-y-2">
              <p className="leading-relaxed">{errorMsg}</p>
              {activationUrl && (
                <a
                  href={activationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-rose-900 dark:text-rose-100 underline underline-offset-2 hover:opacity-80"
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span>Google Drive API&apos;yi Etkinleştir</span>
                </a>
              )}
            </div>
          )}

          {createdDoc ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/30 p-4 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1 min-w-0">
                  <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-200">
                    Google Dokümanı oluşturuldu ve içeriği yazıldı
                  </p>
                  <p className="text-xs text-emerald-800 dark:text-emerald-300 break-words">
                    {createdDoc.name}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={createdDoc.webViewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#173B5E] dark:bg-sky-700 dark:hover:bg-sky-600 rounded-xl transition-colors"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>Google Docs&apos;ta Aç</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Kopyalandı</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Bağlantıyı Kopyala</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <button
                  type="button"
                  onClick={() => setCreatedDoc(null)}
                  className="hover:text-[#0F2942] dark:hover:text-sky-300 font-medium cursor-pointer"
                >
                  Yeni belge oluştur
                </button>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1 hover:text-rose-600 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Google bağlantısını kes</span>
                </button>
              </div>
            </div>
          ) : !token ? (
            <div className="space-y-4">
              <div className="rounded-xl bg-sky-50/70 dark:bg-slate-800/70 border border-sky-200 dark:border-slate-700 p-4 space-y-1.5">
                <p className="text-sm font-semibold text-[#0F2942] dark:text-sky-200">
                  Google Dokümanlar hesabınızı bağlayın
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  İzninizle yeni bir Google Dokümanı oluşturulup <strong>Makama Doğru</strong> kapağı, 2027 güncel mevzuat notu, 7 tam deneme ({totalQuestions} soru), cevap anahtarları ve ayrıntılı çözümleri içine doğrudan yazılacaktır.
                </p>
              </div>

              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={handleAuthorize}
                  disabled={isAuthorizing}
                  className="inline-flex items-center gap-3 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-medium text-slate-800 dark:text-slate-100 shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isAuthorizing ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#0F2942] dark:text-sky-300" />
                  ) : (
                    <svg
                      version="1.1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 48 48"
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    >
                      <path
                        fill="#EA4335"
                        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                      />
                      <path
                        fill="#4285F4"
                        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                      />
                      <path
                        fill="#34A853"
                        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                      />
                      <path fill="none" d="M0 0h48v48H0z" />
                    </svg>
                  )}
                  <span>{isAuthorizing ? 'İzin alınıyor…' : 'Sign in with Google'}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300 bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-lg px-3 py-2">
                <span className="inline-flex items-center gap-1.5 font-medium text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  Google hesabı bağlandı
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={isUploading}
                  className="inline-flex items-center gap-1 text-slate-500 hover:text-rose-600 shrink-0 cursor-pointer disabled:opacity-40"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Bağlantıyı kes</span>
                </button>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="gdoc-title-input"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Belge Adı
                </label>
                <input
                  id="gdoc-title-input"
                  type="text"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  disabled={isUploading}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              {isUploading ? (
                <div className="space-y-2 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-3.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-medium text-[#0F2942] dark:text-sky-200 truncate">
                      <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                      <span className="truncate">{progressLabel}</span>
                    </span>
                    <span className="font-mono-tabular font-semibold text-slate-600 dark:text-slate-300 shrink-0">
                      %{progressPercent}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full bg-[#0F2942] dark:bg-sky-500 transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  İçerik önce başlık, tablo, madde işaretleri ve renkli şeritlerle biçimlendirilmiş HTML olarak hazırlanır; ardından Google Drive API ile doğrudan düzenlenebilir bir <strong>Google Dokümanı</strong> olarak kaydedilir.
                </p>
              )}

              <button
                type="button"
                onClick={handleCreateDoc}
                disabled={isUploading}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F2942] hover:bg-[#173B5E] dark:bg-sky-700 dark:hover:bg-sky-600 rounded-xl transition-colors cursor-pointer disabled:opacity-70"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Yazılıyor…</span>
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4" />
                    <span>Google Docs&apos;a Aktar</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
