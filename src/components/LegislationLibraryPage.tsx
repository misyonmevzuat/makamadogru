import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Play, Search, X } from 'lucide-react';
import { LEGISLATION_PDFS, LegislationPdfItem } from '../data/legislationPdfs';
import {
  ALL_QUESTIONS,
  ANAYASA_KARMA_TEST_PACKS,
  IDARE_LAW_TEST_PACKS_BY_CODE,
  MAHALLI_LAW_TEST_PACKS_BY_CODE,
  ANAYASA_LAW_TEST_PACKS_BY_CODE,
  IDARI_YAPI_LAW_TEST_PACKS_BY_CODE,
  DEMOKRATIKLESME_KARMA_TEST_PACKS,
  DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE,
  EKONOMI_LAW_TEST_PACKS_BY_CODE,
  SOSYO_EKONOMIK_TEST_PACKS,
  INKILAP_TEST_PACKS,
  SUBJECT_QUESTION_COUNTS,
  TURKCE_TEST_PACKS,
} from '../data/questions';
import { SUBJECT_MAP } from '../data/subjects';
import { AnayasaTestPack, ExamConfig, SubjectId } from '../types/exam';
import { getFlashcardsForLaw, getFlashcardsForSubject } from '../utils/subjectFlashcards';
import { FlashcardsSection } from './FlashcardsSection';
import { LawActiveMode, LawCard } from './LawCard';
import { LawSummaryPanel } from './LawSummaryPanel';
import { PdfViewer } from './PdfViewer';
import { AnayasaPackScope, AnayasaTestPacksSection } from './AnayasaTestPacksSection';
import { IlIdaresiTestPacksSection } from './IlIdaresiTestPacksSection';
import { LawTestPacksSection } from './LawTestPacksSection';
import { TestPackSectionContent } from './TestPackSectionContent';

interface LegislationLibraryPageProps {
  initialSubjectFilter?: 'ALL' | SubjectId;
  filterNonce?: number;
  isProLocked?: boolean;
  onOpenProModal?: (hint?: string) => void;
  onStartExam?: (config: ExamConfig) => void;
}

export const LegislationLibraryPage: React.FC<LegislationLibraryPageProps> = ({
  initialSubjectFilter = 'ALL',
  filterNonce = 0,
  isProLocked = false,
  onOpenProModal,
  onStartExam,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [subjectFilter, setSubjectFilter] = useState<'ALL' | SubjectId>(initialSubjectFilter);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPdf, setSelectedPdf] = useState<LegislationPdfItem | null>(null);
  const [rightMode, setRightMode] = useState<LawActiveMode>('both');
  const [cardScope, setCardScope] = useState<'law' | 'subject'>('law');
  const [anayasaScope, setAnayasaScope] = useState<AnayasaPackScope>('karma');
  const [noPdfTab, setNoPdfTab] = useState<'testpacks' | 'cards'>('testpacks');
  const [showDemokratiklesmeKarma, setShowDemokratiklesmeKarma] = useState(false);

  useEffect(() => {
    setSubjectFilter(initialSubjectFilter);
    setSearchQuery('');
    setSelectedPdf(null);
    setRightMode('both');
    setCardScope('law');
    setAnayasaScope('karma');
    setNoPdfTab('testpacks');
    setShowDemokratiklesmeKarma(false);
  }, [initialSubjectFilter, filterNonce]);

  const subjectPdfCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of LEGISLATION_PDFS) {
      counts[p.subjectId] = (counts[p.subjectId] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredPdfs = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return LEGISLATION_PDFS.filter((item) => {
      const matchesSubject = subjectFilter === 'ALL' || item.subjectId === subjectFilter;
      if (!matchesSubject) return false;
      if (!q) return true;
      return (
        item.code.toLocaleLowerCase('tr-TR').includes(q) ||
        item.title.toLocaleLowerCase('tr-TR').includes(q) ||
        SUBJECT_MAP[item.subjectId].name.toLocaleLowerCase('tr-TR').includes(q)
      );
    });
  }, [subjectFilter, searchQuery]);

  const selectedLawCards = useMemo(
    () => (selectedPdf ? getFlashcardsForLaw(selectedPdf) : []),
    [selectedPdf]
  );

  const activeSubjectId: SubjectId =
    subjectFilter !== 'ALL'
      ? subjectFilter
      : selectedPdf
        ? selectedPdf.subjectId
        : 'anayasa';

  const subjectCards = useMemo(
    () => getFlashcardsForSubject(activeSubjectId),
    [activeSubjectId]
  );

  const activeDeckCards =
    cardScope === 'subject' ? subjectCards : selectedLawCards;

  const activeSubjectSpec = SUBJECT_MAP[activeSubjectId];
  const isNoPdfSubject =
    subjectFilter !== 'ALL' && (subjectPdfCounts[subjectFilter] ?? 0) === 0;

  const anayasa2709Pdf = useMemo(
    () => LEGISLATION_PDFS.find((p) => p.code === '2709') ?? null,
    []
  );

  const noPdfPackMeta: {
    packs: AnayasaTestPack[];
    lawCode: string;
    heading: string;
    subheading: string;
    examTitlePrefix: string;
  } | null = useMemo(() => {
    if (subjectFilter === 'sosyo_ekonomik') {
      return {
        packs: SOSYO_EKONOMIK_TEST_PACKS,
        lawCode: 'sosyo_ekonomik',
        heading: 'Türkiye’nin Sosyo-Ekonomik Yapısı · 30 Akademik Test (600 Soru)',
        subheading:
          '2021–2025 Kaymakamlık çıkmış sorularına paralel; TÜİK işgücü/enflasyon/büyüme, kalkınma planları, bütçe, tarım-sanayi, enerji, İBBS-2 bölgeleri ve sosyal güvenlik testleri',
        examTitlePrefix: 'Sosyo-Ekonomi',
      };
    }
    if (subjectFilter === 'inkilap') {
      return {
        packs: INKILAP_TEST_PACKS,
        lawCode: 'inkilap',
        heading: 'Atatürk İlkeleri ve İnkılap Tarihi · 30 Akademik Test (600 Soru)',
        subheading:
          '2021–2025 Kaymakamlık çıkmış sorularına paralel; Osmanlı modernleşmesinden Millî Mücadele, kongreler, cepheler, Lozan, devrimler ve Atatürk dönemi dış politikasına uzanan testler',
        examTitlePrefix: 'İnkılap Tarihi',
      };
    }
    if (subjectFilter === 'turkce') {
      return {
        packs: TURKCE_TEST_PACKS,
        lawCode: 'turkce',
        heading: 'Türkçe · 30 Akademik Test (600 Soru)',
        subheading:
          '2021–2025 Kaymakamlık çıkmış sorularına paralel; sözcük/cümle anlamı, kapsamlı akademik paragraflar, ses bilgisi, yazım, noktalama, cümlenin ögeleri ve anlatım bozuklukları',
        examTitlePrefix: 'Türkçe',
      };
    }
    return null;
  }, [subjectFilter]);

  const handleSelectMode = (
    pdf: LegislationPdfItem,
    mode: LawActiveMode,
    scope?: AnayasaPackScope
  ) => {
    setShowDemokratiklesmeKarma(false);
    setSelectedPdf(pdf);
    setRightMode(mode);
    setCardScope('law');
    if (scope) {
      setAnayasaScope(scope);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCloseStage = () => {
    setSelectedPdf(null);
    setShowDemokratiklesmeKarma(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 pb-10 space-y-4">
      {/* Compact Header (shown on list view or no-PDF subject view) */}
      {(!selectedPdf || isNoPdfSubject) && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#0F2942] dark:text-sky-200">
              {subjectFilter !== 'ALL'
                ? isNoPdfSubject
                  ? `${activeSubjectSpec.name} · 30 Akademik Test ve Soru Kartları`
                  : `${activeSubjectSpec.name} · PDF ve Soru Kartları`
                : 'Mevzuat PDF ve Soru Kartları'}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {isNoPdfSubject
                ? `${activeSubjectSpec.questionCount} çekirdek sınav sorusu · 30 özgün akademik test · Toplam ${(SUBJECT_QUESTION_COUNTS[activeSubjectSpec.id] ?? 0).toLocaleString('tr-TR')} soru ve soru-cevap kartları`
                : subjectFilter !== 'ALL'
                  ? `${filteredPdfs.length} Kanun, KHK ve CBK · Toplam ${(SUBJECT_QUESTION_COUNTS[activeSubjectSpec.id] ?? 0).toLocaleString('tr-TR')} soru ve ${subjectCards.length} soru-cevap kartı`
                  : `${filteredPdfs.length} Kanun, KHK ve CBK · ${ALL_QUESTIONS.length.toLocaleString('tr-TR')} soru ve soru-cevap kartları`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {subjectFilter !== 'ALL' && onStartExam && (
              <button
                type="button"
                onClick={() =>
                  onStartExam({
                    mode: 'subject',
                    subjectId: activeSubjectSpec.id,
                    title: `${activeSubjectSpec.name} (${activeSubjectSpec.questionCount} Soru)`,
                    durationMinutes: activeSubjectSpec.recommendedMinutes,
                    showImmediateFeedback: true,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 rounded-lg transition-colors cursor-pointer shrink-0"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Testi Çöz ({activeSubjectSpec.questionCount})</span>
              </button>
            )}

            {!isNoPdfSubject && (
              <div className="relative w-full sm:w-64">
                <Search
                  className="w-4 h-4 text-slate-400 dark:text-slate-500 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Kanun no veya adı ara..."
                  aria-label="Mevzuat ara"
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Subjects without PDFs (Türkçe, İnkılap, Sosyo-Ekonomik): 30 Academic Test Packs + Question Flashcards */}
      {isNoPdfSubject ? (
        <div className="space-y-4">
          {noPdfPackMeta && (
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs">
              <button
                type="button"
                onClick={() => setNoPdfTab('testpacks')}
                className={`px-3 py-1.5 font-semibold rounded-lg cursor-pointer transition-colors ${
                  noPdfTab === 'testpacks'
                    ? 'bg-[#0F2942] dark:bg-sky-700 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                30 Akademik Test (600 Soru)
              </button>
              <button
                type="button"
                onClick={() => setNoPdfTab('cards')}
                className={`px-3 py-1.5 font-semibold rounded-lg cursor-pointer transition-colors ${
                  noPdfTab === 'cards'
                    ? 'bg-[#0F2942] dark:bg-sky-700 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Soru Kartları ({subjectCards.length})
              </button>
            </div>
          )}

          {noPdfPackMeta && noPdfTab === 'testpacks' ? (
            <TestPackSectionContent
              heading={noPdfPackMeta.heading}
              subheading={noPdfPackMeta.subheading}
              packs={noPdfPackMeta.packs}
              lawCode={noPdfPackMeta.lawCode}
              subjectId={activeSubjectSpec.id}
              examTitlePrefix={noPdfPackMeta.examTitlePrefix}
              isProLocked={isProLocked}
              onOpenProModal={onOpenProModal}
              onStartExam={onStartExam!}
            />
          ) : (
            <FlashcardsSection
              cards={subjectCards}
              heading={`${activeSubjectSpec.name} · ${subjectCards.length} Soru Kartı`}
              subheading="Bu derste ayrı kanun PDF’i yer almaz; dersin tüm soru-cevap kartları aşağıdadır"
            />
          )}
        </div>
      ) : selectedPdf ? (
        /* Focused View without cluttering mode bars */
        <div ref={stageRef} className="max-w-4xl mx-auto space-y-3">
          {(rightMode === 'cards' || rightMode === 'summary') && (
            <div className="flex items-center justify-between gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2">
              <button
                type="button"
                onClick={handleCloseStage}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] dark:text-sky-200 hover:underline underline-offset-4 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{selectedPdf.hasPdf === false ? 'Ekonomi Listesine Dön' : 'Kanunlara Dön'}</span>
              </button>

              <div className="flex items-center gap-1.5">
                {rightMode === 'cards' && (
                  <div className="flex items-center gap-1 p-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs">
                    <button
                      type="button"
                      onClick={() => setCardScope('law')}
                      className={`px-2 py-1 font-semibold rounded-md cursor-pointer transition-colors ${
                        cardScope === 'law'
                          ? 'bg-[#0F2942] dark:bg-sky-700 text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      {selectedPdf.code} ({selectedLawCards.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setCardScope('subject')}
                      className={`px-2 py-1 font-semibold rounded-md cursor-pointer transition-colors ${
                        cardScope === 'subject'
                          ? 'bg-[#0F2942] dark:bg-sky-700 text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      Tümü ({subjectCards.length})
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleCloseStage}
                  aria-label="Açık paneli kapat"
                  title="Kapat"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/60 text-slate-700 dark:text-slate-200 hover:text-rose-700 dark:hover:text-rose-300 border border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-700 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {rightMode === 'both' && (
            <div className="space-y-3">
              {selectedPdf.hasPdf !== false && (
                <PdfViewer
                  pdf={selectedPdf}
                  heightClassName="h-[440px] sm:h-[520px]"
                  onClose={handleCloseStage}
                />
              )}
              <FlashcardsSection
                lockedLawCode={cardScope === 'law' ? selectedPdf.code : undefined}
                cards={activeDeckCards}
                heading={
                  cardScope === 'subject'
                    ? `${activeSubjectSpec.name} · ${subjectCards.length} Soru Kartı`
                    : `${selectedPdf.code} · ${selectedLawCards.length} Soru Kartı`
                }
              />
            </div>
          )}

          {rightMode === 'cards' && (
            <FlashcardsSection
              lockedLawCode={cardScope === 'law' ? selectedPdf.code : undefined}
              cards={activeDeckCards}
              heading={
                cardScope === 'subject'
                  ? `${activeSubjectSpec.name} · ${subjectCards.length} Soru Kartı`
                  : `${selectedPdf.code} · ${selectedLawCards.length} Soru Kartı`
              }
            />
          )}

          {rightMode === 'summary' && (
            <LawSummaryPanel pdf={selectedPdf} onSwitchMode={setRightMode} />
          )}

          {rightMode === 'pdf' &&
            (selectedPdf.hasPdf === false ? (
              <LawSummaryPanel pdf={selectedPdf} onSwitchMode={setRightMode} />
            ) : (
              <PdfViewer
                pdf={selectedPdf}
                heightClassName="h-[540px] sm:h-[680px]"
                onClose={handleCloseStage}
              />
            ))}

          {rightMode === 'testpacks' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2">
                <button
                  type="button"
                  onClick={handleCloseStage}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] dark:text-sky-200 hover:underline underline-offset-4 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Kanunlara Dön</span>
                </button>
                <button
                  type="button"
                  onClick={handleCloseStage}
                  aria-label="Kapat"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/60 text-slate-700 dark:text-slate-200 hover:text-rose-700 dark:hover:text-rose-300 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              {(() => {
                if (selectedPdf?.code === '2709') {
                  return (
                    <AnayasaTestPacksSection
                      initialScope={anayasaScope}
                      isProLocked={isProLocked}
                      onOpenProModal={onOpenProModal}
                      onStartExam={onStartExam!}
                    />
                  );
                }
                if (selectedPdf?.code === '5442') {
                  return (
                    <IlIdaresiTestPacksSection
                      isProLocked={isProLocked}
                      onOpenProModal={onOpenProModal}
                      onStartExam={onStartExam!}
                    />
                  );
                }
                const activePacks = selectedPdf
                  ? (IDARI_YAPI_LAW_TEST_PACKS_BY_CODE[selectedPdf.code] ??
                    IDARE_LAW_TEST_PACKS_BY_CODE[selectedPdf.code] ??
                    MAHALLI_LAW_TEST_PACKS_BY_CODE[selectedPdf.code] ??
                    ANAYASA_LAW_TEST_PACKS_BY_CODE[selectedPdf.code] ??
                    DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE[selectedPdf.code] ??
                    EKONOMI_LAW_TEST_PACKS_BY_CODE[selectedPdf.code])
                  : undefined;
                if (selectedPdf && activePacks) {
                  return (
                    <LawTestPacksSection
                      lawCode={selectedPdf.code}
                      lawTitle={selectedPdf.title}
                      subjectId={selectedPdf.subjectId}
                      packs={activePacks}
                      isProLocked={isProLocked}
                      onOpenProModal={onOpenProModal}
                      onStartExam={onStartExam!}
                    />
                  );
                }
                return (
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-center text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    Bu mevzuat için tanımlı test paketi bulunamadı.
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      ) : showDemokratiklesmeKarma && subjectFilter === 'demokratiklesme' ? (
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="flex items-center justify-between gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2">
            <button
              type="button"
              onClick={handleCloseStage}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] dark:text-sky-200 hover:underline underline-offset-4 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>İnsan Hakları Kanunlarına Dön</span>
            </button>
            <button
              type="button"
              onClick={handleCloseStage}
              aria-label="Kapat"
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/60 text-slate-700 dark:text-slate-200 hover:text-rose-700 dark:hover:text-rose-300 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <TestPackSectionContent
            heading={`İnsan Hakları Karma · ${DEMOKRATIKLESME_KARMA_TEST_PACKS.length} Özgün Test (600 Soru)`}
            subheading="ÖSYM Kaymakamlık çıkmış sorularına paralel; 1982 Anayasası, AİHS/AİHM, BM sözleşmeleri, 6701 TİHEK, 6328 Kamu Denetçiliği, 4982, 3071, 5253 ve 6698 KVKK bütünleşik testler"
            packs={DEMOKRATIKLESME_KARMA_TEST_PACKS}
            lawCode="demokratiklesme-karma"
            subjectId="demokratiklesme"
            examTitlePrefix="İnsan Hakları Karma"
            isProLocked={isProLocked}
            onOpenProModal={onOpenProModal}
            onStartExam={onStartExam!}
          />
        </div>
      ) : (
        /* Law Cards Grid (only shown when no card is opened) */
        <div className="space-y-3">
          {subjectFilter === 'anayasa' && anayasa2709Pdf && (
            <div className="bg-[#F0F7FF] dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F2942] dark:text-sky-300">
                  Kaymakamlık Sınavı Paralelinde · Çapraz Kanun Çıkarımlı
                </p>
                <h2 className="font-display text-base sm:text-lg font-bold text-[#0F2942] dark:text-sky-100">
                  Anayasa Hukuku Karma · {ANAYASA_KARMA_TEST_PACKS.length} Özgün Test (400 Soru)
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  2709 sayılı Anayasa merkezli; 584, 6216, 2820, 2839, 6271, CBK’lar, 5442, 5393, 4483 ve yargı kanunlarıyla bütünleşik testler
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSelectMode(anayasa2709Pdf, 'testpacks', 'karma')}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 rounded-lg transition-colors cursor-pointer shrink-0"
              >
                <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Karma Testleri Aç (20 Test)</span>
              </button>
            </div>
          )}

          {subjectFilter === 'demokratiklesme' && (
            <div className="bg-[#F0F7FF] dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F2942] dark:text-sky-300">
                  Kaymakamlık Sınavı Paralelinde · Ulusal ve Uluslararası İnsan Hakları
                </p>
                <h2 className="font-display text-base sm:text-lg font-bold text-[#0F2942] dark:text-sky-100">
                  İnsan Hakları Karma · {DEMOKRATIKLESME_KARMA_TEST_PACKS.length} Özgün Test (600 Soru)
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  1982 Anayasası, AİHS/AİHM içtihatları, BM sistemleri ile 6701, 6328, 4982, 3071, 5253 ve 6698 sayılı kanunlarda her kanuna özel 20 akademik test ve bütünleşik Karma testler
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShowDemokratiklesmeKarma(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 rounded-lg transition-colors cursor-pointer shrink-0"
              >
                <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Karma Testleri Aç ({DEMOKRATIKLESME_KARMA_TEST_PACKS.length} Test)</span>
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 items-start">
            {filteredPdfs.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-center col-span-full">
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  Aramanızla eşleşen mevzuat PDF dosyası bulunamadı.
                </p>
              </div>
            ) : (
              filteredPdfs.map((item) => (
                <LawCard
                  key={item.id}
                  pdf={item}
                  isSelected={false}
                  onSelectMode={handleSelectMode}
                  onStartExam={onStartExam}
                />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
