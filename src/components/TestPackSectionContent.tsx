import React, { useMemo, useState } from 'react';
import { Clock, Lock, Play } from 'lucide-react';
import { AnayasaTestPack, ExamConfig, SubjectId } from '../types/exam';
import { getPackDifficultyStats, PackDifficultyStats, splitPacksByDifficulty } from '../utils/packDifficulty';

type LevelFilter = 'all' | 'kaymakamlik' | 'kolay';

interface TestPackSectionContentProps {
  heading: string;
  subheading: string;
  packs: AnayasaTestPack[];
  lawCode: string;
  subjectId: SubjectId;
  examTitlePrefix?: string;
  easySectionNote?: string;
  isProLocked?: boolean;
  onOpenProModal?: (hint?: string) => void;
  onStartExam: (config: ExamConfig) => void;
}

interface PackCardProps {
  pack: AnayasaTestPack;
  stats: PackDifficultyStats;
  subjectId: SubjectId;
  examTitlePrefix?: string;
  isLocked: boolean;
  isFreePreview: boolean;
  onOpenProModal?: (hint?: string) => void;
  onStartExam: (config: ExamConfig) => void;
}

const PackCard: React.FC<PackCardProps> = ({
  pack,
  stats,
  subjectId,
  examTitlePrefix,
  isLocked,
  isFreePreview,
  onOpenProModal,
  onStartExam,
}) => {
  const isEasy = stats.isEasyTier;

  return (
    <div
      className={`rounded-xl p-4 flex flex-col justify-between gap-3 min-w-0 overflow-hidden ${
        isEasy
          ? 'bg-amber-50/75 dark:bg-amber-950/20 neon-card-amber neon-card-amber-interactive'
          : 'bg-[#F0F7FF] dark:bg-slate-900 neon-card-sky neon-card-sky-interactive'
      }`}
    >
      <div className="space-y-2 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-white font-mono-tabular text-xs font-bold shrink-0 ${
                isEasy
                  ? 'bg-amber-700 dark:bg-amber-600'
                  : 'bg-[#0F2942] dark:bg-sky-700'
              }`}
            >
              Test {String(pack.testNumber).padStart(2, '0')}
            </span>
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold shrink-0 border ${
                isEasy
                  ? 'bg-amber-100 dark:bg-amber-900/70 text-amber-950 dark:text-amber-100 border-amber-300 dark:border-amber-700'
                  : 'bg-white dark:bg-slate-800 text-[#0F2942] dark:text-sky-200 border-sky-200 dark:border-slate-700'
              }`}
            >
              {stats.tierLabel}
            </span>
            {isFreePreview && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-bold shrink-0 bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                Ücretsiz
              </span>
            )}
            {isLocked && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold shrink-0 bg-amber-100 dark:bg-amber-950/70 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                <Lock className="w-3 h-3" aria-hidden="true" />
                <span>Pro</span>
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono-tabular text-slate-600 dark:text-slate-300 min-w-0">
            <span
              className={`px-2 py-0.5 rounded font-semibold break-words max-w-full ${
                isEasy
                  ? 'bg-amber-100/80 dark:bg-amber-950/60 text-amber-950 dark:text-amber-200'
                  : 'bg-sky-100 dark:bg-sky-950/80 text-sky-900 dark:text-sky-200'
              }`}
            >
              {pack.articleRange}
            </span>
            <span className="shrink-0">{pack.questions.length} Soru</span>
          </div>
        </div>

        <div className="min-w-0">
          <h3 className="font-display text-sm sm:text-base font-bold text-[#0F2942] dark:text-sky-100 leading-snug break-words">
            {pack.title}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed break-words">
            {pack.focusSummary}
          </p>
        </div>
      </div>

      <div
        className={`pt-2 border-t flex flex-wrap items-center justify-between gap-2 ${
          isEasy
            ? 'border-amber-200/80 dark:border-amber-900/60'
            : 'border-sky-200/70 dark:border-slate-800'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <Clock
              className={`w-3.5 h-3.5 ${
                isEasy
                  ? 'text-amber-700 dark:text-amber-400'
                  : 'text-sky-700 dark:text-sky-400'
              }`}
              aria-hidden="true"
            />
            <span>{pack.durationMinutes} Dk</span>
          </span>
          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
            ·
          </span>
          <span className="font-mono-tabular text-[11px] text-slate-600 dark:text-slate-300">
            Temel {stats.temel} · Orta {stats.orta} · İleri {stats.ileri}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            if (isLocked && onOpenProModal) {
              onOpenProModal(
                `${pack.title} (Test ${String(pack.testNumber).padStart(2, '0')}) Makama Doğru Pro (899 TL / 6 Ay) üyeliği ile açılır.`
              );
              return;
            }
            onStartExam({
              mode: 'subject',
              subjectId,
              testPackId: pack.id,
              examTitlePrefix,
              title: `${examTitlePrefix ? `${examTitlePrefix} · ` : ''}${pack.title} (${pack.questions.length} Soru)`,
              durationMinutes: pack.durationMinutes,
              showImmediateFeedback: true,
            });
          }}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white rounded-lg transition-colors cursor-pointer ${
            isLocked
              ? 'bg-slate-700 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600'
              : isEasy
                ? 'bg-amber-700 hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500'
                : 'bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600'
          }`}
        >
          {isLocked ? (
            <>
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pro ile Aç</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Testi Çöz</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export const TestPackSectionContent: React.FC<TestPackSectionContentProps> = ({
  heading,
  subheading,
  packs,
  lawCode,
  subjectId,
  examTitlePrefix,
  easySectionNote,
  isProLocked = false,
  onOpenProModal,
  onStartExam,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const firstPackId = packs[0]?.id;

  const { advancedPacks, easyPacks, statsById } = useMemo(() => {
    const map = new Map<string, PackDifficultyStats>();
    for (const p of packs) {
      map.set(p.id, getPackDifficultyStats(p, lawCode));
    }
    const split = splitPacksByDifficulty(packs, lawCode);
    return { ...split, statsById: map };
  }, [packs, lawCode]);

  const matchesSearch = (pack: AnayasaTestPack) => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    if (!q) return true;
    return (
      pack.title.toLocaleLowerCase('tr-TR').includes(q) ||
      pack.articleRange.toLocaleLowerCase('tr-TR').includes(q) ||
      pack.focusSummary.toLocaleLowerCase('tr-TR').includes(q) ||
      String(pack.testNumber).includes(q)
    );
  };

  const filteredAdvanced = advancedPacks.filter(matchesSearch);
  const filteredEasy = easyPacks.filter(matchesSearch);

  const showAdvanced =
    advancedPacks.length > 0 && (levelFilter === 'all' || levelFilter === 'kaymakamlik');
  const showEasy =
    easyPacks.length > 0 && (levelFilter === 'all' || levelFilter === 'kolay');

  const visibleCount =
    (showAdvanced ? filteredAdvanced.length : 0) + (showEasy ? filteredEasy.length : 0);

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#0F2942] dark:text-sky-200">
              {heading}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subheading}</p>
          </div>

          <div className="relative w-full sm:w-72">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Test no, konu veya madde ara..."
              aria-label="Test ara"
              className="w-full px-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          {easyPacks.length > 0 ? (
            <>
              <div className="inline-flex flex-wrap items-center gap-1 p-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs">
                <button
                  type="button"
                  onClick={() => setLevelFilter('all')}
                  className={`px-2.5 py-1 font-semibold rounded-md cursor-pointer transition-colors ${
                    levelFilter === 'all'
                      ? 'bg-[#0F2942] dark:bg-sky-700 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Tümü ({packs.length})
                </button>
                {advancedPacks.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setLevelFilter('kaymakamlik')}
                    className={`px-2.5 py-1 font-semibold rounded-md cursor-pointer transition-colors ${
                      levelFilter === 'kaymakamlik'
                        ? 'bg-[#0F2942] dark:bg-sky-700 text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    Kaymakamlık / İleri ({advancedPacks.length})
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setLevelFilter('kolay')}
                  className={`px-2.5 py-1 font-semibold rounded-md cursor-pointer transition-colors ${
                    levelFilter === 'kolay'
                      ? 'bg-amber-700 dark:bg-amber-600 text-white'
                      : 'text-amber-800 dark:text-amber-300 hover:text-amber-950 dark:hover:text-amber-100'
                  }`}
                >
                  Kolay Seviye ({easyPacks.length})
                </button>
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Kolay seviye testler ayrı bölümde işaretlenmiştir.
              </span>
            </>
          ) : (
            <span className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
              Bu kanundaki {packs.length} testin tamamı Kaymakamlık / Orta–İleri düzeydedir (ayrı kolay seviye test yoktur).
            </span>
          )}
        </div>
      </div>

      {visibleCount === 0 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Aramanızla eşleşen test bulunamadı.
        </div>
      )}

      {showAdvanced && filteredAdvanced.length > 0 && (
        <section className="space-y-3" aria-label="Kaymakamlık ve İleri Seviye Testler">
          {easyPacks.length > 0 && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-sky-50/80 dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-[#0F2942] dark:bg-sky-700 text-white text-[11px] font-bold">
                  Kaymakamlık / İleri
                </span>
                <h3 className="font-display text-sm font-bold text-[#0F2942] dark:text-sky-100">
                  Kaymakamlık Düzeyi Testler ({filteredAdvanced.length} Test)
                </h3>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                Orta ve ileri düzey akademik sorular ağırlıklıdır
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredAdvanced.map((pack) => (
              <PackCard
                key={pack.id}
                pack={pack}
                stats={statsById.get(pack.id)!}
                subjectId={subjectId}
                examTitlePrefix={examTitlePrefix}
                isLocked={isProLocked && pack.id !== firstPackId}
                isFreePreview={isProLocked && pack.id === firstPackId}
                onOpenProModal={onOpenProModal}
                onStartExam={onStartExam}
              />
            ))}
          </div>
        </section>
      )}

      {showEasy && filteredEasy.length > 0 && (
        <section className="space-y-3" aria-label="Kolay Seviye Testler">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800/80 rounded-xl px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-amber-700 dark:bg-amber-600 text-white text-[11px] font-bold">
                Kolay Seviye
              </span>
              <h3 className="font-display text-sm font-bold text-amber-950 dark:text-amber-100">
                Kolay Seviye Testler ({filteredEasy.length} Test)
              </h3>
            </div>
            <p className="text-[11px] text-amber-900/80 dark:text-amber-200/80">
              {easySectionNote ??
                'Temel düzey soru oranı yüksek, pekiştirme amaçlı testler'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredEasy.map((pack) => (
              <PackCard
                key={pack.id}
                pack={pack}
                stats={statsById.get(pack.id)!}
                subjectId={subjectId}
                examTitlePrefix={examTitlePrefix}
                isLocked={isProLocked && pack.id !== firstPackId}
                isFreePreview={isProLocked && pack.id === firstPackId}
                onOpenProModal={onOpenProModal}
                onStartExam={onStartExam}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
