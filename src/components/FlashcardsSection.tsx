import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
  Shuffle,
} from 'lucide-react';
import {
  ANAYASA_FLASHCARDS,
  ANAYASA_LAWS_META,
  StudyFlashcard,
} from '../data/anayasaFlashcards';

const STORAGE_KEY = 'mulkiye_anayasa_mastered_cards_v1';

function loadMasteredIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface FlashcardsSectionProps {
  lockedLawCode?: string;
  cards?: StudyFlashcard[];
  heading?: string;
  subheading?: string;
}

export const FlashcardsSection: React.FC<FlashcardsSectionProps> = ({
  lockedLawCode,
  cards,
  heading,
  subheading,
}) => {
  const [lawFilter, setLawFilter] = useState<string>(lockedLawCode ?? 'ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const [masteredIds, setMasteredIds] = useState<string[]>(() => loadMasteredIds());
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setLawFilter(lockedLawCode ?? 'ALL');
  }, [lockedLawCode, cards]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(masteredIds));
    } catch {
      // ignore storage quota errors
    }
  }, [masteredIds]);

  const deckSource = cards ?? ANAYASA_FLASHCARDS;

  const lawCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const card of deckSource) {
      counts[card.lawCode] = (counts[card.lawCode] ?? 0) + 1;
    }
    return counts;
  }, [deckSource]);

  const scopedBaseCards = useMemo(() => {
    if (lockedLawCode) {
      return deckSource.filter((c) => c.lawCode === lockedLawCode);
    }
    return deckSource;
  }, [deckSource, lockedLawCode]);

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    const base = scopedBaseCards.filter((card) => {
      if (!lockedLawCode && lawFilter !== 'ALL' && card.lawCode !== lawFilter) return false;
      if (onlyUnmastered && masteredIds.includes(card.id)) return false;
      if (!q) return true;
      return (
        card.lawCode.toLocaleLowerCase('tr-TR').includes(q) ||
        card.lawTitle.toLocaleLowerCase('tr-TR').includes(q) ||
        card.articleRef.toLocaleLowerCase('tr-TR').includes(q) ||
        card.question.toLocaleLowerCase('tr-TR').includes(q) ||
        card.answer.toLocaleLowerCase('tr-TR').includes(q)
      );
    });

    if (shuffleSeed === 0) return base;

    const copy = [...base];
    let seed = shuffleSeed;
    for (let i = copy.length - 1; i > 0; i--) {
      seed = (seed * 9301 + 49297) % 233280;
      const j = seed % (i + 1);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }, [scopedBaseCards, lockedLawCode, lawFilter, searchQuery, onlyUnmastered, masteredIds, shuffleSeed]);

  useEffect(() => {
    setCurrentIdx(0);
    setIsFlipped(false);
  }, [lawFilter, searchQuery, onlyUnmastered, shuffleSeed, lockedLawCode]);

  const safeIdx = filteredCards.length > 0 ? Math.min(currentIdx, filteredCards.length - 1) : 0;
  const currentCard: StudyFlashcard | undefined = filteredCards[safeIdx];

  const goPrev = useCallback(() => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev > 0 ? prev - 1 : filteredCards.length - 1));
  }, [filteredCards.length]);

  const goNext = useCallback(() => {
    if (filteredCards.length === 0) return;
    setIsFlipped(false);
    setCurrentIdx((prev) => (prev < filteredCards.length - 1 ? prev + 1 : 0));
  }, [filteredCards.length]);

  // Keyboard navigation in single flip card view (ignore when typing in input)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  const toggleMastered = (cardId: string, markAsMastered: boolean) => {
    setMasteredIds((prev) => {
      const exists = prev.includes(cardId);
      if (markAsMastered && !exists) return [...prev, cardId];
      if (!markAsMastered && exists) return prev.filter((id) => id !== cardId);
      return prev;
    });
  };

  const scopedMasteredCount = scopedBaseCards.filter((c) => masteredIds.includes(c.id)).length;
  const totalCount = scopedBaseCards.length;
  const lockedLawMeta = lockedLawCode
    ? ANAYASA_LAWS_META.find((l) => l.code === lockedLawCode)
    : undefined;
  const showAnayasaLawFilter = !lockedLawCode && !cards;

  return (
    <div className="space-y-3">
      {/* Top Progress & Shuffle Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 space-y-2.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0F2942] dark:text-sky-200">
              {heading
                ? heading
                : lockedLawMeta
                  ? `${lockedLawMeta.fullTitle} · ${totalCount} Soru-Cevap Kartı`
                  : lockedLawCode
                    ? `${lockedLawCode} · ${totalCount} Soru-Cevap Kartı`
                    : `Anayasa Hukuku · 11 Kanun / ${totalCount} Soru-Cevap Kartı`}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {subheading ??
                'Ön yüzde soru · Arka yüzde doğrudan cevap ve maddesel açıklama'}{' '}
              · Öğrenilen:{' '}
              <span className="font-mono-tabular font-semibold text-emerald-700 dark:text-emerald-400">
                {scopedMasteredCount} / {totalCount}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShuffleSeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
              title="Kartları karıştır"
            >
              <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Karıştır</span>
            </button>

            {shuffleSeed > 0 && (
              <button
                type="button"
                onClick={() => setShuffleSeed(0)}
                className="px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                Sıraya Al
              </button>
            )}
          </div>
        </div>

        {/* Search & Unmastered Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="relative w-full sm:w-72">
            <Search
              className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Madde, kanun veya kavram ara..."
              aria-label="Çalışma kartlarında ara"
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setOnlyUnmastered((v) => !v)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                onlyUnmastered
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {onlyUnmastered
                ? `Öğrenilmemişler (${totalCount - scopedMasteredCount})`
                : 'Sadece Öğrenilmemişler'}
            </button>

            {masteredIds.length > 0 && (
              <button
                type="button"
                onClick={() => setMasteredIds([])}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-rose-700 dark:hover:text-rose-400 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>İlerlemeyi Sıfırla</span>
              </button>
            )}
          </div>
        </div>

        {/* 11 Laws Filter Grid (shown when viewing full Anayasa deck) */}
        {showAnayasaLawFilter && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => setLawFilter('ALL')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                lawFilter === 'ALL'
                  ? 'bg-[#0F2942] dark:bg-sky-700 border-[#0F2942] dark:border-sky-700 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              Tümü ({totalCount})
            </button>

            {ANAYASA_LAWS_META.map((law) => (
              <button
                key={law.code}
                type="button"
                onClick={() => setLawFilter(law.code)}
                title={law.fullTitle}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md border transition-colors cursor-pointer ${
                  lawFilter === law.code
                    ? 'bg-[#0F2942] dark:bg-sky-700 border-[#0F2942] dark:border-sky-700 text-white'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <span className="font-mono-tabular mr-1">{law.code}</span>
                <span>{law.shortTitle}</span>
                <span className="font-mono-tabular ml-1 opacity-75">
                  ({lawCounts[law.code] ?? 0})
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Empty State */}
      {filteredCards.length === 0 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Seçili filtreye uygun çalışma kartı bulunamadı.
          </p>
          <button
            type="button"
            onClick={() => {
              if (!lockedLawCode) setLawFilter('ALL');
              setSearchQuery('');
              setOnlyUnmastered(false);
            }}
            className="text-xs font-semibold text-[#0F2942] dark:text-sky-300 underline underline-offset-4 cursor-pointer"
          >
            Tüm {totalCount} Kartı Göster
          </button>
        </div>
      )}

      {/* Interactive 3D Animated Flip Card */}
      {currentCard && (
        <div className="space-y-2.5">
          <div
            role="button"
            tabIndex={0}
            onClick={() => setIsFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                setIsFlipped((f) => !f);
              }
            }}
            aria-label={
              isFlipped
                ? 'Kartın arka yüzü gösteriliyor. Soruya dönmek için tıklayın.'
                : 'Kartın ön yüzü gösteriliyor. Cevabı görmek için tıklayın.'
            }
            className="flip-card-scene cursor-pointer select-none focus:outline-none"
          >
            <div
              key={currentCard.id}
              className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}
            >
              {/* FRONT FACE (Question) */}
              <div
                aria-hidden={isFlipped}
                className={`flip-card-face rounded-xl p-4 sm:p-5 min-h-[220px] flex flex-col justify-between gap-3 bg-[#F0F7FF] dark:bg-slate-900 neon-card-sky neon-card-sky-interactive ${
                  isFlipped ? 'pointer-events-none' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs min-w-0 flex-1">
                    <span className="font-mono-tabular font-bold text-[#0F2942] dark:text-sky-300 shrink-0">
                      {currentCard.lawCode} s.K.
                    </span>
                    <span className="text-slate-400 dark:text-slate-600">·</span>
                    <span className="font-medium text-slate-700 dark:text-slate-200 min-w-0 break-words">
                      {currentCard.lawTitle}
                    </span>
                    <span className="text-slate-400 dark:text-slate-600">·</span>
                    <span className="font-mono-tabular text-slate-600 dark:text-slate-400 min-w-0 break-words">
                      {currentCard.articleRef}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {masteredIds.includes(currentCard.id) && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Öğrenildi
                      </span>
                    )}
                    <span className="font-mono-tabular text-xs font-semibold text-[#0F2942] dark:text-sky-300">
                      Kart {safeIdx + 1} / {filteredCards.length}
                    </span>
                  </div>
                </div>

                <div className="py-3 space-y-1.5 my-auto min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky-800 dark:text-sky-400">
                    ÖN YÜZ · SORU
                  </p>
                  <p className="font-display text-lg sm:text-xl font-bold text-[#0F2942] dark:text-sky-100 leading-snug break-words">
                    {currentCard.question}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="min-w-0 break-words">Cevabı görmek için kartın üzerine dokunun</span>
                  <span className="font-mono-tabular hidden sm:inline shrink-0">← Önceki · Sonraki →</span>
                </div>
              </div>

              {/* BACK FACE (Answer & Explanation) */}
              <div
                aria-hidden={!isFlipped}
                className={`flip-card-face flip-card-back rounded-xl p-4 sm:p-5 min-h-[220px] flex flex-col justify-between gap-3 bg-white dark:bg-slate-900 neon-card-emerald neon-card-emerald-interactive ${
                  !isFlipped ? 'pointer-events-none' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs min-w-0 flex-1">
                    <span className="font-mono-tabular font-bold text-[#0F2942] dark:text-sky-300 shrink-0">
                      {currentCard.lawCode} s.K.
                    </span>
                    <span className="text-slate-400 dark:text-slate-600">·</span>
                    <span className="font-medium text-slate-700 dark:text-slate-200 min-w-0 break-words">
                      {currentCard.lawTitle}
                    </span>
                    <span className="text-slate-400 dark:text-slate-600">·</span>
                    <span className="font-mono-tabular text-slate-600 dark:text-slate-400 min-w-0 break-words">
                      {currentCard.articleRef}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {masteredIds.includes(currentCard.id) && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        Öğrenildi
                      </span>
                    )}
                    <span className="font-mono-tabular text-xs font-semibold text-[#0F2942] dark:text-sky-300">
                      Kart {safeIdx + 1} / {filteredCards.length}
                    </span>
                  </div>
                </div>

                <div className="py-1 space-y-2.5 min-w-0">
                  <div className="bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-lg p-3 space-y-0.5 min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      ARKA YÜZ · DOĞRU CEVAP
                    </p>
                    <p className="text-sm sm:text-base font-bold text-emerald-950 dark:text-emerald-100 leading-snug break-words">
                      {currentCard.answer}
                    </p>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-lg p-3 space-y-1.5 min-w-0">
                    <p className="text-xs font-semibold text-[#0F2942] dark:text-sky-300">
                      Maddesel Açıklama
                    </p>
                    <ul className="space-y-1">
                      {currentCard.explanationPoints.map((pt, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-snug min-w-0"
                        >
                          <span className="font-mono-tabular text-xs font-semibold text-[#0F2942] dark:text-sky-300 shrink-0">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <span className="min-w-0 flex-1 break-words">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="min-w-0 break-words">Soruya dönmek için kartın üzerine dokunun</span>
                  <span className="font-mono-tabular hidden sm:inline shrink-0">← Önceki · Sonraki →</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Önceki</span>
              </button>

              <button
                type="button"
                onClick={() => setIsFlipped((f) => !f)}
                className="px-4 py-1.5 text-xs font-semibold bg-[#0F2942] dark:bg-sky-700 text-white rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 cursor-pointer"
              >
                {isFlipped ? 'Soruyu Göster' : 'Cevabı Gör'}
              </button>

              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
              >
                <span>Sonraki</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  toggleMastered(currentCard.id, false);
                  goNext();
                }}
                className="px-3 py-1.5 text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300 rounded-lg hover:bg-amber-100 dark:hover:bg-amber-900/50 cursor-pointer"
              >
                Tekrar Et
              </button>
              <button
                type="button"
                onClick={() => {
                  toggleMastered(currentCard.id, true);
                  goNext();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Öğrendim</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
