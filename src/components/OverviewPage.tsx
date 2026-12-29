import React, { useMemo } from 'react';
import {
  BarChart3,
  BookOpen,
  Building2,
  Compass,
  Landmark,
  Lock,
  MapPin,
  RotateCcw,
  Scale,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { getPdfsBySubject } from '../data/legislationPdfs';
import {
  BASE_GENEL_DENEME_PACKS,
  QUESTION_MAP,
  SUBJECT_QUESTION_COUNTS,
} from '../data/questions';
import { SUBJECTS } from '../data/subjects';
import { ExamConfig, ExamSessionResult, SubjectId } from '../types/exam';
import { collectWrongQuestionIds } from '../utils/examScoring';
import { getFlashcardsForSubject } from '../utils/subjectFlashcards';

interface OverviewPageProps {
  onStartExam: (config: ExamConfig) => void;
  onOpenSubjectResources: (subjectId: 'ALL' | SubjectId) => void;
  onNavigateAnalytics: () => void;
  savedResults: ExamSessionResult[];
  isProLocked?: boolean;
  isProActive?: boolean;
  onOpenProModal?: (hint?: string) => void;
}

const SUBJECT_ICONS: Record<SubjectId, React.ComponentType<{ className?: string }>> = {
  turkce: BookOpen,
  inkilap: Landmark,
  sosyo_ekonomik: Users,
  demokratiklesme: ShieldCheck,
  anayasa: Scale,
  idare: Compass,
  idari_yapi: Building2,
  mahalli_idareler: MapPin,
  ekonomi: TrendingUp,
};

interface SubjectTheme {
  card: string;
  divider: string;
  icon: string;
  accent: string;
  link: string;
}

const SUBJECT_THEMES: Record<SubjectId, SubjectTheme> = {
  anayasa: {
    card: 'bg-indigo-50/55 border-indigo-200/75 hover:bg-indigo-50/90 hover:border-indigo-300/80 dark:bg-indigo-950/25 dark:border-indigo-900/55 dark:hover:bg-indigo-950/40 dark:hover:border-indigo-800/70',
    divider: 'border-indigo-200/50 dark:border-indigo-900/45',
    icon: 'text-indigo-600/85 dark:text-indigo-300/90',
    accent: 'text-indigo-800/85 dark:text-indigo-300',
    link: 'text-indigo-700/90 hover:text-indigo-900 dark:text-indigo-300 dark:hover:text-indigo-200',
  },
  idare: {
    card: 'bg-blue-50/55 border-blue-200/75 hover:bg-blue-50/90 hover:border-blue-300/80 dark:bg-blue-950/25 dark:border-blue-900/55 dark:hover:bg-blue-950/40 dark:hover:border-blue-800/70',
    divider: 'border-blue-200/50 dark:border-blue-900/45',
    icon: 'text-blue-600/85 dark:text-blue-300/90',
    accent: 'text-blue-800/85 dark:text-blue-300',
    link: 'text-blue-700/90 hover:text-blue-900 dark:text-blue-300 dark:hover:text-blue-200',
  },
  idari_yapi: {
    card: 'bg-violet-50/55 border-violet-200/75 hover:bg-violet-50/90 hover:border-violet-300/80 dark:bg-violet-950/25 dark:border-violet-900/55 dark:hover:bg-violet-950/40 dark:hover:border-violet-800/70',
    divider: 'border-violet-200/50 dark:border-violet-900/45',
    icon: 'text-violet-600/85 dark:text-violet-300/90',
    accent: 'text-violet-800/85 dark:text-violet-300',
    link: 'text-violet-700/90 hover:text-violet-900 dark:text-violet-300 dark:hover:text-violet-200',
  },
  mahalli_idareler: {
    card: 'bg-rose-50/50 border-rose-200/75 hover:bg-rose-50/85 hover:border-rose-300/80 dark:bg-rose-950/25 dark:border-rose-900/55 dark:hover:bg-rose-950/40 dark:hover:border-rose-800/70',
    divider: 'border-rose-200/50 dark:border-rose-900/45',
    icon: 'text-rose-600/80 dark:text-rose-300/90',
    accent: 'text-rose-800/85 dark:text-rose-300',
    link: 'text-rose-700/90 hover:text-rose-900 dark:text-rose-300 dark:hover:text-rose-200',
  },
  ekonomi: {
    card: 'bg-emerald-50/50 border-emerald-200/75 hover:bg-emerald-50/85 hover:border-emerald-300/80 dark:bg-emerald-950/25 dark:border-emerald-900/55 dark:hover:bg-emerald-950/40 dark:hover:border-emerald-800/70',
    divider: 'border-emerald-200/50 dark:border-emerald-900/45',
    icon: 'text-emerald-600/85 dark:text-emerald-300/90',
    accent: 'text-emerald-800/85 dark:text-emerald-300',
    link: 'text-emerald-700/90 hover:text-emerald-900 dark:text-emerald-300 dark:hover:text-emerald-200',
  },
  turkce: {
    card: 'bg-cyan-50/55 border-cyan-200/75 hover:bg-cyan-50/90 hover:border-cyan-300/80 dark:bg-cyan-950/25 dark:border-cyan-900/55 dark:hover:bg-cyan-950/40 dark:hover:border-cyan-800/70',
    divider: 'border-cyan-200/50 dark:border-cyan-900/45',
    icon: 'text-cyan-700/80 dark:text-cyan-300/90',
    accent: 'text-cyan-800/85 dark:text-cyan-300',
    link: 'text-cyan-700/90 hover:text-cyan-900 dark:text-cyan-300 dark:hover:text-cyan-200',
  },
  inkilap: {
    card: 'bg-amber-50/55 border-amber-200/75 hover:bg-amber-50/90 hover:border-amber-300/80 dark:bg-amber-950/20 dark:border-amber-900/55 dark:hover:bg-amber-950/35 dark:hover:border-amber-800/70',
    divider: 'border-amber-200/50 dark:border-amber-900/45',
    icon: 'text-amber-700/80 dark:text-amber-300/90',
    accent: 'text-amber-800/85 dark:text-amber-300',
    link: 'text-amber-700/90 hover:text-amber-900 dark:text-amber-300 dark:hover:text-amber-200',
  },
  sosyo_ekonomik: {
    card: 'bg-teal-50/50 border-teal-200/75 hover:bg-teal-50/85 hover:border-teal-300/80 dark:bg-teal-950/25 dark:border-teal-900/55 dark:hover:bg-teal-950/40 dark:hover:border-teal-800/70',
    divider: 'border-teal-200/50 dark:border-teal-900/45',
    icon: 'text-teal-700/80 dark:text-teal-300/90',
    accent: 'text-teal-800/85 dark:text-teal-300',
    link: 'text-teal-700/90 hover:text-teal-900 dark:text-teal-300 dark:hover:text-teal-200',
  },
  demokratiklesme: {
    card: 'bg-fuchsia-50/45 border-fuchsia-200/75 hover:bg-fuchsia-50/80 hover:border-fuchsia-300/80 dark:bg-fuchsia-950/20 dark:border-fuchsia-900/55 dark:hover:bg-fuchsia-950/35 dark:hover:border-fuchsia-800/70',
    divider: 'border-fuchsia-200/50 dark:border-fuchsia-900/45',
    icon: 'text-fuchsia-700/80 dark:text-fuchsia-300/90',
    accent: 'text-fuchsia-800/85 dark:text-fuchsia-300',
    link: 'text-fuchsia-700/90 hover:text-fuchsia-900 dark:text-fuchsia-300 dark:hover:text-fuchsia-200',
  },
};

export const OverviewPage: React.FC<OverviewPageProps> = ({
  onStartExam,
  onOpenSubjectResources,
  onNavigateAnalytics,
  savedResults,
  isProLocked = false,
  isProActive = false,
  onOpenProModal,
}) => {

  const wrongQuestionIds = useMemo(() => {
    const map: Record<string, number> = {};
    Object.values(QUESTION_MAP).forEach((q) => {
      map[q.id] = q.correctIndex;
    });
    return collectWrongQuestionIds(savedResults, map);
  }, [savedResults]);

  const gygkSubjects = useMemo(() => SUBJECTS.filter((s) => s.category === 'GYGK'), []);
  const alanSubjects = useMemo(() => SUBJECTS.filter((s) => s.category === 'ALAN'), []);

  const renderSubjectBox = (subject: (typeof SUBJECTS)[number]) => {
    const Icon = SUBJECT_ICONS[subject.id];
    const theme = SUBJECT_THEMES[subject.id];
    const pdfCount = getPdfsBySubject(subject.id).length;
    const cardCount = getFlashcardsForSubject(subject.id).length;
    const totalQuestions = SUBJECT_QUESTION_COUNTS[subject.id] ?? 0;
    const hasThirtyPackBank =
      subject.id === 'turkce' ||
      subject.id === 'inkilap' ||
      subject.id === 'sosyo_ekonomik' ||
      subject.id === 'demokratiklesme';

    return (
      <div
        key={subject.id}
        className={`border rounded-xl p-3 transition-colors flex flex-col justify-between gap-2 ${theme.card}`}
      >
        <button
          type="button"
          onClick={() => onOpenSubjectResources(subject.id)}
          className="text-left space-y-1 cursor-pointer group"
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <Icon className={`w-4 h-4 shrink-0 ${theme.icon}`} aria-hidden="true" />
            <span className="font-semibold text-sm text-slate-800 dark:text-slate-100 group-hover:text-slate-950 dark:group-hover:text-white truncate">
              {subject.name}
            </span>
          </div>
          <p className="text-xs text-slate-600/90 dark:text-slate-400">
            {pdfCount > 0 ? `${pdfCount} PDF · ` : ''}
            {hasThirtyPackBank ? '30 Test · ' : ''}
            {cardCount} Soru Kartı ·{' '}
            <span className={`font-mono-tabular font-semibold ${theme.accent}`}>
              {totalQuestions.toLocaleString('tr-TR')} Soru
            </span>
          </p>
        </button>

        <div className={`pt-1.5 border-t flex items-center justify-between gap-2 text-xs ${theme.divider}`}>
          <button
            type="button"
            onClick={() => onOpenSubjectResources(subject.id)}
            className={`font-medium cursor-pointer whitespace-nowrap transition-colors ${theme.link}`}
          >
            {pdfCount > 0
              ? hasThirtyPackBank
                ? 'PDF ve 30 Test →'
                : 'PDF ve Soru Kartı →'
              : '30 Test ve Soru Kartı →'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 pb-12 space-y-5">
      {/* Centered Header Region */}
      <div className="text-center flex flex-col items-center justify-center border-b border-slate-200 dark:border-slate-800 pb-3.5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] dark:text-sky-200 text-balance">
          Kaymakamlık Sınavı Hazırlık Portalı
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          38 Genel Yetenek ve Genel Kültür · 82 Alan Bilgisi · 120 Soru
        </p>
      </div>

      {/* Section 1: Alan Bilgisi (82 Soru) */}
      <section className="space-y-2.5">
        <h2 className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          Alan Bilgisi Dersleri · 82 Soru
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {alanSubjects.map(renderSubjectBox)}
        </div>
      </section>

      {/* Section 2: Genel Yetenek ve Genel Kültür (38 Soru) */}
      <section className="space-y-2.5">
        <h2 className="text-xs font-semibold text-slate-600 dark:text-slate-400">
          Genel Yetenek ve Genel Kültür · 38 Soru
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {gygkSubjects.map(renderSubjectBox)}
        </div>
      </section>

      {/* Section 3: Deneme Sınavları ve Analiz */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            20 Tam Kaymakamlık Denemesi · 120 Soru · 150 Dk
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Öğrenme Modu veya Gerçek Sınav Modu · Sıralı Geçiş
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {BASE_GENEL_DENEME_PACKS.map((pack, idx) => {
            const latestAttempt = savedResults.find(
              (r) => r.mode === 'full' && r.title.includes(pack.title)
            );
            const packLocked = isProLocked && idx > 0;
            return (
              <button
                key={pack.id}
                type="button"
                onClick={() => {
                  if (packLocked && onOpenProModal) {
                    onOpenProModal(
                      `${pack.title} ve tüm 20 tam deneme Makama Doğru Pro (899 TL / 6 Ay) kapsamındadır.`
                    );
                    return;
                  }
                  onStartExam({
                    mode: 'full',
                    testPackId: pack.id,
                    examTitlePrefix: 'Genel Kaymakamlık Denemesi',
                    title: `Genel Kaymakamlık Denemesi · ${pack.title} (${pack.questions.length} Soru)`,
                    durationMinutes: pack.durationMinutes,
                    showImmediateFeedback: true,
                  });
                }}
                className="text-left bg-emerald-50/55 dark:bg-emerald-950/30 rounded-xl p-2.5 hover:bg-emerald-50 dark:hover:bg-emerald-950/55 neon-card-emerald neon-card-emerald-interactive space-y-1 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="font-semibold text-sm text-slate-900 dark:text-slate-100 inline-flex items-center gap-1">
                    {packLocked && <Lock className="w-3 h-3 text-amber-600 shrink-0" aria-hidden="true" />}
                    <span>{pack.title}</span>
                  </span>
                  <span className="font-mono-tabular text-[11px] font-bold text-emerald-800 dark:text-emerald-300 shrink-0">
                    {idx === 0 && isProLocked ? 'Ücretsiz' : isProActive ? 'Pro' : '120 Soru'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 truncate">
                  {latestAttempt
                    ? `Son Net: ${latestAttempt.netScore.toFixed(2)}`
                    : `${pack.durationMinutes} Dk · GYGK + Alan`}
                </p>
              </button>
            );
          })}
        </div>

        <h3 className="text-xs font-semibold text-slate-600 dark:text-slate-400 pt-1">
          Tekrar ve Analiz
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              if (wrongQuestionIds.length > 0) {
                onStartExam({
                  mode: 'review',
                  title: `Yanlış Sorular Tekrarı (${wrongQuestionIds.length} Soru)`,
                  durationMinutes: Math.max(10, Math.ceil(wrongQuestionIds.length * 1.5)),
                  showImmediateFeedback: true,
                });
              } else {
                onNavigateAnalytics();
              }
            }}
            className="text-left bg-rose-50/50 dark:bg-rose-950/30 rounded-xl p-3 hover:bg-rose-50 dark:hover:bg-rose-950/50 neon-card-rose neon-card-rose-interactive space-y-1 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" aria-hidden="true" />
                <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                  Yanlış Soru Tekrarı
                </span>
              </div>
              <span className="font-mono-tabular text-xs font-bold text-rose-800 dark:text-rose-300 shrink-0">
                {wrongQuestionIds.length} Soru
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {wrongQuestionIds.length > 0
                ? 'Hatalı yanıtlanan soruları çöz'
                : 'Henüz hatalı soru kaydı yok'}
            </p>
          </button>

          <button
            type="button"
            onClick={onNavigateAnalytics}
            className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50/60 dark:hover:bg-slate-800/70 transition-colors space-y-1 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#0F2942] dark:text-sky-300 shrink-0" aria-hidden="true" />
                <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                  Performans ve Net Analizi
                </span>
              </div>
              <span className="font-mono-tabular text-xs font-semibold text-slate-600 dark:text-slate-300 shrink-0">
                {savedResults.length} Kayıt
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">Ders başarı yüzdeleri ve yanlış defteri</p>
          </button>
        </div>
      </section>
    </div>
  );
};
