import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Flag,
  Loader2,
  Search,
  Send,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { ALL_QUESTIONS } from '../data/questions';
import { SUBJECTS, SUBJECT_MAP } from '../data/subjects';
import { Question, SubjectId } from '../types/exam';
import { sendViaResend } from '../utils/resendClient';
import { AppSection } from './Navbar';

const REPORT_STORAGE_KEY = 'mulkiye_question_reports_v1';

const ERROR_TYPES = [
  'Yanlış Cevap Anahtarı',
  'Mevzuat Değişikliği / Güncellik',
  'Madde Atfı veya Açıklama Hatası',
  'Eksik veya Çelişkili Seçenek',
  'Yazım / İfade Hatası',
] as const;

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export interface QuestionReportRecord {
  id: string;
  questionId?: string;
  subjectName: string;
  questionStemSnippet: string;
  manualReference: string;
  errorType: string;
  suggestedOption: string;
  legalReference: string;
  description: string;
  createdAtIso: string;
}

function loadReports(): QuestionReportRecord[] {
  try {
    const raw = localStorage.getItem(REPORT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveReports(items: QuestionReportRecord[]) {
  try {
    localStorage.setItem(REPORT_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

interface ReportQuestionPageProps {
  prefilledQuestion?: Question | null;
  hasActiveExam?: boolean;
  onBackToExam?: () => void;
  onClearPrefill?: () => void;
  onNavigate?: (section: AppSection) => void;
}

export const ReportQuestionPage: React.FC<ReportQuestionPageProps> = ({
  prefilledQuestion = null,
  hasActiveExam = false,
  onBackToExam,
  onClearPrefill,
  onNavigate,
}) => {
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(prefilledQuestion);
  const [subjectFilter, setSubjectFilter] = useState<'ALL' | SubjectId>(
    prefilledQuestion ? prefilledQuestion.subjectId : 'ALL'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [manualReference, setManualReference] = useState('');
  const [errorType, setErrorType] = useState<string>(ERROR_TYPES[0]);
  const [suggestedOption, setSuggestedOption] = useState<string>('Belirtmek İstemiyorum');
  const [legalReference, setLegalReference] = useState('');
  const [replyTo, setReplyTo] = useState('');
  const [description, setDescription] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [deliveryNotice, setDeliveryNotice] = useState<{ sent: boolean; detail?: string } | null>(
    null
  );
  const [submittedRecord, setSubmittedRecord] = useState<QuestionReportRecord | null>(null);
  const [reports, setReports] = useState<QuestionReportRecord[]>(() => loadReports());
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledQuestion) {
      setSelectedQuestion(prefilledQuestion);
      setSubjectFilter(prefilledQuestion.subjectId);
      setLegalReference(prefilledQuestion.legalBasis ?? '');
      setSubmittedRecord(null);
    }
  }, [prefilledQuestion]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    if (!q) return [];
    const results: Question[] = [];
    for (let i = 0; i < ALL_QUESTIONS.length; i += 1) {
      const item = ALL_QUESTIONS[i];
      if (subjectFilter !== 'ALL' && item.subjectId !== subjectFilter) continue;
      const haystack = `${item.id} ${item.stem} ${item.legalBasis ?? ''}`.toLocaleLowerCase('tr-TR');
      if (haystack.includes(q)) {
        results.push(item);
        if (results.length >= 10) break;
      }
    }
    return results;
  }, [searchQuery, subjectFilter]);

  const handleSelectQuestion = (question: Question) => {
    setSelectedQuestion(question);
    setSubjectFilter(question.subjectId);
    setLegalReference(question.legalBasis ?? '');
    setSearchQuery('');
  };

  const handleClearSelectedQuestion = () => {
    setSelectedQuestion(null);
    setLegalReference('');
    onClearPrefill?.();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending || !description.trim()) return;
    if (!selectedQuestion && !manualReference.trim()) return;

    setIsSending(true);
    const subjectName = selectedQuestion
      ? SUBJECT_MAP[selectedQuestion.subjectId].name
      : subjectFilter === 'ALL'
        ? 'Genel Mevzuat / Belirtilen Referans'
        : SUBJECT_MAP[subjectFilter].name;

    const snippet = selectedQuestion
      ? selectedQuestion.stem.slice(0, 180) + (selectedQuestion.stem.length > 180 ? '…' : '')
      : '';
    const trimmedManualRef = manualReference.trim();
    const trimmedLegalRef = legalReference.trim();
    const trimmedDescription = description.trim();
    const trimmedReplyTo = replyTo.trim();

    const mailResult = await sendViaResend({
      type: 'report',
      ...(trimmedReplyTo ? { replyTo: trimmedReplyTo } : {}),
      payload: {
        subjectName,
        questionId: selectedQuestion?.id,
        questionStemSnippet: snippet,
        manualReference: trimmedManualRef,
        errorType,
        suggestedOption,
        legalReference: trimmedLegalRef,
        description: trimmedDescription,
      },
    });

    const record: QuestionReportRecord = {
      id: `rpt-${Date.now()}`,
      questionId: selectedQuestion?.id,
      subjectName,
      questionStemSnippet: snippet,
      manualReference: trimmedManualRef,
      errorType,
      suggestedOption,
      legalReference: trimmedLegalRef,
      description: trimmedDescription,
      createdAtIso: new Date().toISOString(),
    };

    const next = [record, ...reports].slice(0, 50);
    setReports(next);
    saveReports(next);
    setDeliveryNotice({
      sent: mailResult.sent,
      detail: mailResult.error,
    });
    setSubmittedRecord(record);
    setIsSending(false);
  };

  const handleNewReport = () => {
    setSubmittedRecord(null);
    setDeliveryNotice(null);
    setDescription('');
    setReplyTo('');
    setSuggestedOption('Belirtmek İstemiyorum');
    if (!prefilledQuestion) {
      setSelectedQuestion(null);
      setManualReference('');
      setLegalReference('');
    }
  };

  const handleDeleteReport = (id: string) => {
    const next = reports.filter((r) => r.id !== id);
    setReports(next);
    saveReports(next);
  };

  const handleClearAllReports = () => {
    setReports([]);
    saveReports([]);
  };

  const handleCopyReport = async (item: QuestionReportRecord) => {
    const summaryLines = [
      `Ders: ${item.subjectName}`,
      item.questionId ? `Soru Kodu: ${item.questionId}` : null,
      item.manualReference ? `Test / Konu Referansı: ${item.manualReference}` : null,
      `Hata Türü: ${item.errorType}`,
      item.suggestedOption !== 'Belirtmek İstemiyorum'
        ? `Önerilen Şık: ${item.suggestedOption}`
        : null,
      item.legalReference ? `Mevzuat Dayanağı: ${item.legalReference}` : null,
      `Açıklama: ${item.description}`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(summaryLines);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 1800);
    } catch {
      // clipboard permission unavailable
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-12 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3.5">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Akademik İçerik Denetimi · {ALL_QUESTIONS.length.toLocaleString('tr-TR')} Soru Havuzu
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] dark:text-sky-200">
            Hatalı Soru Bildir
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Cevap anahtarı, mevzuat güncelliği veya ifade hatası gördüğünüz soruları kayıt altına alın
          </p>
        </div>

        {hasActiveExam && onBackToExam && (
          <button
            type="button"
            onClick={onBackToExam}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0F2942] dark:text-sky-200 bg-[#F0F7FF] dark:bg-slate-800 border border-sky-200 dark:border-slate-700 rounded-lg hover:bg-sky-100/70 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Çözüme Dön</span>
          </button>
        )}
      </div>

      <div className="bg-[#F0F7FF] dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-start gap-2.5">
          <AlertTriangle
            className="w-4 h-4 text-[#0F2942] dark:text-sky-300 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            Bildirimleriniz doğrudan içerik denetim ekibine e-posta ile iletilir ve tarayıcınızdaki düzeltme defterine kaydedilir. Deneme çözerken herhangi bir sorunun üst köşesindeki <strong className="font-semibold">Hatalı Soru Bildir</strong> düğmesiyle de bu ekrana doğrudan aktarabilirsiniz.
          </p>
        </div>
        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('privacy')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] dark:text-sky-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer self-end sm:self-center"
          >
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Gizlilik ve Yasal Uyarı</span>
          </button>
        )}
      </div>

      {submittedRecord ? (
        <div className="bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 rounded-xl p-5 text-center space-y-3">
          <CheckCircle2
            className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-[#0F2942] dark:text-sky-200">
              {deliveryNotice?.sent
                ? 'Soru Hata Bildirimi Gönderildi ve Kaydedildi'
                : 'Soru Hata Bildirimi Yerel Olarak Kaydedildi'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {submittedRecord.subjectName} · {submittedRecord.errorType} kaydı oluşturuldu.{' '}
              {deliveryNotice?.sent
                ? 'Bildirim e-posta ile başarıyla iletildi.'
                : deliveryNotice?.detail || ''}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {hasActiveExam && onBackToExam && (
              <button
                type="button"
                onClick={onBackToExam}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0F2942] dark:text-sky-200 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sınava Geri Dön</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleNewReport}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 rounded-lg transition-colors cursor-pointer"
            >
              Yeni Bildirim Oluştur
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4"
        >
          {/* Step 1: Select or reference the question */}
          <div className="space-y-2.5 pb-3.5 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs sm:text-sm font-bold text-[#0F2942] dark:text-sky-200">
                1. Bildirilecek Soruyu Seçin veya Tanımlayın
              </h2>
              {selectedQuestion && (
                <button
                  type="button"
                  onClick={handleClearSelectedQuestion}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Seçimi Kaldır</span>
                </button>
              )}
            </div>

            {selectedQuestion ? (
              <div className="bg-[#F0F7FF] dark:bg-slate-800/70 border border-sky-200 dark:border-slate-700 rounded-lg p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  <span>
                    {SUBJECT_MAP[selectedQuestion.subjectId].name} · {selectedQuestion.difficulty}
                  </span>
                  <span className="font-mono-tabular text-[#0F2942] dark:text-sky-300 font-semibold">
                    Kod: {selectedQuestion.id} · Doğru Cevap: {OPTION_LETTERS[selectedQuestion.correctIndex]}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line break-words">
                  {selectedQuestion.stem}
                </p>
                {selectedQuestion.legalBasis && (
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Dayanak: {selectedQuestion.legalBasis}
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  <div className="sm:col-span-4 space-y-1">
                    <label
                      htmlFor="report-subject"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Ders Filtresi
                    </label>
                    <select
                      id="report-subject"
                      value={subjectFilter}
                      onChange={(e) => setSubjectFilter(e.target.value as 'ALL' | SubjectId)}
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
                    >
                      <option value="ALL">Tüm Dersler</option>
                      {SUBJECTS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-8 space-y-1">
                    <label
                      htmlFor="report-search"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Soru Havuzunda Ara (Anahtar kelime, Kanun no veya Soru kodu)
                    </label>
                    <div className="relative">
                      <Search
                        className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="report-search"
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Örn. 5442, kaymakam, ihale, anayasa..."
                        className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
                      />
                    </div>
                  </div>
                </div>

                {searchQuery.trim().length > 0 && (
                  <div className="border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-200 dark:divide-slate-700 max-h-56 overflow-y-auto bg-slate-50 dark:bg-slate-800/60">
                    {searchResults.length === 0 ? (
                      <p className="p-3 text-xs text-slate-500 dark:text-slate-400">
                        Eşleşen soru bulunamadı. Aşağıdaki alana test veya kanun adını manuel yazabilirsiniz.
                      </p>
                    ) : (
                      searchResults.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectQuestion(item)}
                          className="w-full text-left p-2.5 hover:bg-sky-50 dark:hover:bg-slate-700/80 transition-colors space-y-0.5 cursor-pointer"
                        >
                          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#0F2942] dark:text-sky-300">
                            <span>{SUBJECT_MAP[item.subjectId].shortName}</span>
                            <span className="font-mono-tabular">{item.id}</span>
                          </div>
                          <p className="text-xs text-slate-700 dark:text-slate-200 line-clamp-2">
                            {item.stem}
                          </p>
                        </button>
                      ))
                    )}
                  </div>
                )}

                <div className="space-y-1">
                  <label
                    htmlFor="report-manual-ref"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Veya Test / Kanun / Soru Referansını Elle Yazın{' '}
                    <span className="font-normal text-slate-500 dark:text-slate-400">
                      (Soru seçilmediyse zorunludur)
                    </span>
                  </label>
                  <input
                    id="report-manual-ref"
                    type="text"
                    required={!selectedQuestion}
                    value={manualReference}
                    onChange={(e) => setManualReference(e.target.value)}
                    placeholder="Örn. 6085 Sayılı Sayıştay Kanunu · Test 4 · Soru 12"
                    className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Error details */}
          <div className="space-y-3">
            <h2 className="text-xs sm:text-sm font-bold text-[#0F2942] dark:text-sky-200">
              2. Hata Detayı ve Düzeltme Önerisi
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label
                  htmlFor="report-error-type"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Hata Kategorisi
                </label>
                <select
                  id="report-error-type"
                  value={errorType}
                  onChange={(e) => setErrorType(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
                >
                  {ERROR_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="report-suggested-option"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Önerilen Doğru Seçenek (İsteğe Bağlı)
                </label>
                <select
                  id="report-suggested-option"
                  value={suggestedOption}
                  onChange={(e) => setSuggestedOption(e.target.value)}
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
                >
                  <option value="Belirtmek İstemiyorum">Belirtmek İstemiyorum</option>
                  {OPTION_LETTERS.map((letter) => (
                    <option key={letter} value={`${letter} Şıkkı`}>
                      {letter} Şıkkı
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label
                  htmlFor="report-legal-ref"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  İlgili Kanun / Madde Dayanağı (İsteğe Bağlı)
                </label>
                <input
                  id="report-legal-ref"
                  type="text"
                  value={legalReference}
                  onChange={(e) => setLegalReference(e.target.value)}
                  placeholder="Örn. 1982 Anayasası m.104, 5393 SK m.23"
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="report-email"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  E-posta Adresiniz (Geri Dönüş İçin - İsteğe Bağlı)
                </label>
                <input
                  id="report-email"
                  type="email"
                  value={replyTo}
                  onChange={(e) => setReplyTo(e.target.value)}
                  placeholder="ornek@eposta.com"
                  className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="report-description"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Hata Açıklaması ve Gerekçe
              </label>
              <textarea
                id="report-description"
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Sorudaki hatayı, güncel mevzuat hükmünü veya önerdiğiniz düzeltmeyi açıklayın..."
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400 resize-y"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Bildirimler e-posta ile iletilir ve tarayıcı defterine kaydedilir.
              </p>
              <button
                type="submit"
                disabled={isSending}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
              >
                {isSending ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{isSending ? 'Gönderiliyor...' : 'Hata Bildirimini Gönder'}</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {reports.length > 0 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
            <div className="flex items-center gap-2">
              <Flag className="w-4 h-4 text-[#0F2942] dark:text-sky-300" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-bold text-[#0F2942] dark:text-sky-200">
                  Kaydedilen Hata Bildirimleri ({reports.length})
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Tarayıcı belleğinizde saklanan düzeltme kayıtları
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClearAllReports}
              className="text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline cursor-pointer"
            >
              Tümünü Temizle
            </button>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {reports.map((item) => (
              <div
                key={item.id}
                className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {item.subjectName} · {item.errorType}
                    {item.questionId ? ` · ${item.questionId}` : ''} ·{' '}
                    <span className="font-mono-tabular">
                      {new Date(item.createdAtIso).toLocaleDateString('tr-TR')}
                    </span>
                  </p>
                  {item.questionStemSnippet && (
                    <p className="text-xs font-medium text-slate-800 dark:text-slate-200 break-words">
                      “{item.questionStemSnippet}”
                    </p>
                  )}
                  {item.manualReference && (
                    <p className="text-xs font-semibold text-[#0F2942] dark:text-sky-300">
                      Referans: {item.manualReference}
                    </p>
                  )}
                  <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line break-words">
                    {item.description}
                  </p>
                  {(item.suggestedOption !== 'Belirtmek İstemiyorum' || item.legalReference) && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {item.suggestedOption !== 'Belirtmek İstemiyorum'
                        ? `Önerilen Cevap: ${item.suggestedOption}`
                        : ''}
                      {item.suggestedOption !== 'Belirtmek İstemiyorum' && item.legalReference
                        ? ' · '
                        : ''}
                      {item.legalReference ? `Dayanak: ${item.legalReference}` : ''}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopyReport(item)}
                    title="Bildirim özetini kopyala"
                    aria-label="Bildirim özetini kopyala"
                    className="p-1.5 text-slate-400 hover:text-[#0F2942] dark:hover:text-sky-300 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteReport(item.id)}
                    title="Bildirimi sil"
                    aria-label="Bildirimi sil"
                    className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
