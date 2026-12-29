import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  Lock,
  RotateCcw,
  SkipForward,
  X,
  XCircle,
} from 'lucide-react';
import {
  BASE_GENEL_DENEME_PACKS,
  DEMOKRATIKLESME_KARMA_TEST_PACKS,
  getNextTestPack,
  getQuestionsForMode,
  isFreePreviewPackId,
  QUESTION_MAP,
} from '../data/questions';
import { EXAM_TOTALS, SUBJECTS, SUBJECT_MAP } from '../data/subjects';
import {
  ExamConfig,
  ExamSessionResult,
  ExamStudyStyle,
  Question,
  SubjectId,
} from '../types/exam';
import {
  collectWrongQuestionIds,
  evaluateExamSession,
  formatDurationClock,
} from '../utils/examScoring';
import { QuestionExplanationBox } from './QuestionExplanationBox';

interface ExamWorkspaceProps {
  activeConfig: ExamConfig | null;
  onStartExam: (config: ExamConfig) => void;
  onExitExam: () => void;
  onCompleteExam: (result: ExamSessionResult) => void;
  onReportQuestion?: (question: Question) => void;
  savedResults: ExamSessionResult[];
  isProLocked?: boolean;
  onOpenProModal?: (hint?: string) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const ExamWorkspace: React.FC<ExamWorkspaceProps> = ({
  activeConfig,
  onStartExam,
  onExitExam,
  onCompleteExam,
  onReportQuestion,
  savedResults,
  isProLocked = false,
  onOpenProModal,
}) => {
  const [selectedStyle, setSelectedStyle] = useState<ExamStudyStyle>('learning');

  // Active session state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const learningStartedAtRef = useRef<number>(Date.now());
  const [completedResult, setCompletedResult] = useState<ExamSessionResult | null>(null);
  const [reviewOnlyWrong, setReviewOnlyWrong] = useState(false);

  const nextPackInfo = useMemo(
    () => (activeConfig?.testPackId ? getNextTestPack(activeConfig.testPackId) : null),
    [activeConfig?.testPackId]
  );

  const nextExamConfig: ExamConfig | null = useMemo(() => {
    if (!activeConfig || !nextPackInfo) return null;
    const { nextPack } = nextPackInfo;
    const prefix = activeConfig.examTitlePrefix ? `${activeConfig.examTitlePrefix} · ` : '';
    return {
      mode: activeConfig.mode,
      subjectId: activeConfig.subjectId,
      testPackId: nextPack.id,
      examTitlePrefix: activeConfig.examTitlePrefix,
      title: `${prefix}${nextPack.title} (${nextPack.questions.length} Soru)`,
      durationMinutes: nextPack.durationMinutes,
      showImmediateFeedback: activeConfig.showImmediateFeedback,
      studyStyle: activeConfig.studyStyle,
    };
  }, [activeConfig, nextPackInfo]);

  const wrongQuestionIds = useMemo(() => {
    const map: Record<string, number> = {};
    Object.values(QUESTION_MAP).forEach((q) => {
      map[q.id] = q.correctIndex;
    });
    return collectWrongQuestionIds(savedResults, map);
  }, [savedResults]);

  const activeQuestions: Question[] = useMemo(() => {
    if (!activeConfig) return [];
    return getQuestionsForMode(
      activeConfig.mode,
      activeConfig.subjectId,
      wrongQuestionIds,
      activeConfig.testPackId
    );
  }, [activeConfig, wrongQuestionIds]);

  const resolvedStudyStyle: ExamStudyStyle | undefined = activeConfig?.studyStyle;
  const isTimedExam = resolvedStudyStyle === 'exam';
  const isLearningMode = resolvedStudyStyle === 'learning';

  // Group question indices by subject for the right-hand Optic Palette
  const groupedIndices = useMemo(() => {
    const groups: { subjectId: SubjectId; name: string; indices: number[] }[] = [];
    activeQuestions.forEach((q, idx) => {
      const last = groups[groups.length - 1];
      if (!last || last.subjectId !== q.subjectId) {
        groups.push({
          subjectId: q.subjectId,
          name: SUBJECT_MAP[q.subjectId].shortName,
          indices: [idx],
        });
      } else {
        last.indices.push(idx);
      }
    });
    return groups;
  }, [activeQuestions]);

  // Reset state whenever a new exam config starts
  useEffect(() => {
    if (!activeConfig) return;
    setCurrentIndex(0);
    setAnswers({});
    setFlaggedIds([]);
    setElapsedSeconds(0);
    learningStartedAtRef.current = Date.now();
    setCompletedResult(null);
    setReviewOnlyWrong(false);
  }, [activeConfig]);

  // Countdown timer ONLY runs in Sınav Modu (studyStyle === 'exam')
  useEffect(() => {
    if (!activeConfig || !isTimedExam || completedResult) return;
    const totalLimitSeconds = activeConfig.durationMinutes * 60;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (next >= totalLimitSeconds) {
          window.clearInterval(interval);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeConfig, isTimedExam, completedResult]);

  const finishExam = () => {
    if (!activeConfig || !resolvedStudyStyle || completedResult) return;
    const finalSeconds = isTimedExam
      ? elapsedSeconds
      : Math.max(1, Math.round((Date.now() - learningStartedAtRef.current) / 1000));
    const result = evaluateExamSession({
      mode: activeConfig.mode,
      title: activeConfig.title,
      questions: activeQuestions,
      answers,
      flaggedIds,
      durationSeconds: finalSeconds,
    });
    setCompletedResult(result);
    onCompleteExam(result);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auto-finish if timer reaches zero in Sınav Modu
  useEffect(() => {
    if (!activeConfig || !isTimedExam || completedResult) return;
    const totalLimitSeconds = activeConfig.durationMinutes * 60;
    if (elapsedSeconds >= totalLimitSeconds && activeQuestions.length > 0) {
      finishExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [elapsedSeconds, activeConfig, isTimedExam, completedResult]);

  // ==================== 1. LAUNCHER VIEW ====================
  if (!activeConfig) {
    const isLauncherLearning = selectedStyle === 'learning';

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 pb-12 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#0F2942] dark:text-sky-200">
              Deneme ve Konu Testleri
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {isLauncherLearning
                ? 'Öğrenme Modu · Sayaç yok, her soruda anında doğru yanıt ve açıklama'
                : 'Sınav Modu · Geri sayım sayacı ile gerçek sınav simülasyonu (4Y = 1D)'}
            </p>
          </div>

          <div
            role="group"
            aria-label="Deneme çözme modu"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg self-start sm:self-auto"
          >
            <button
              type="button"
              onClick={() => setSelectedStyle('learning')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isLauncherLearning
                  ? 'bg-white dark:bg-slate-700 text-[#0F2942] dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Öğrenme Modu</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedStyle('exam')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                !isLauncherLearning
                  ? 'bg-white dark:bg-slate-700 text-[#0F2942] dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sınav Modu</span>
            </button>
          </div>
        </div>

        {/* Main Exam Box */}
        <div className="grid grid-cols-1 gap-2.5">
          <button
            type="button"
            onClick={() =>
              onStartExam({
                mode: 'full',
                title: 'Tam Kaymakamlık Denemesi (120 Soru)',
                durationMinutes: EXAM_TOTALS.FULL_DURATION_MINUTES,
                showImmediateFeedback: isLauncherLearning,
                studyStyle: selectedStyle,
              })
            }
            className="text-left bg-emerald-50/60 dark:bg-emerald-950/35 rounded-xl p-3 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 neon-card-emerald neon-card-emerald-interactive space-y-1 cursor-pointer"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">Tam Deneme</span>
              <span className="font-mono-tabular text-xs font-bold text-emerald-800 dark:text-emerald-300">1×120</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {isLauncherLearning
                ? '38 GYGK + 82 Alan · Süresiz'
                : `38 GYGK + 82 Alan · ${EXAM_TOTALS.FULL_DURATION_MINUTES} Dk`}
            </p>
          </button>
        </div>

        {/* 20 Full Kaymakamlık Mock Exams */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              20 Özgün Tam Kaymakamlık Denemesi (38 GYGK + 82 Alan · 120 Soru)
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {isLauncherLearning ? 'Süresiz Öğrenme Modu' : '150 Dk Gerçek Sınav Simülasyonu'}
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
                      showImmediateFeedback: isLauncherLearning,
                      studyStyle: selectedStyle,
                    });
                  }}
                  className="text-left bg-white dark:bg-slate-900 rounded-xl p-2.5 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/40 neon-card-emerald neon-card-emerald-interactive space-y-1 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="font-semibold text-sm text-slate-900 dark:text-slate-100 inline-flex items-center gap-1">
                      {packLocked && <Lock className="w-3 h-3 text-amber-600 shrink-0" aria-hidden="true" />}
                      <span>{pack.title}</span>
                    </span>
                    <span className="font-mono-tabular text-[11px] font-bold text-emerald-800 dark:text-emerald-300 shrink-0">
                      {idx === 0 && isProLocked ? 'Ücretsiz' : packLocked ? 'Pro' : '120 Soru'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    {latestAttempt
                      ? `Son Net: ${latestAttempt.netScore.toFixed(2)}`
                      : isLauncherLearning
                      ? 'Süresiz · Anında Çözüm'
                      : `${pack.durationMinutes} Dk · 4Y = 1D`}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Wrong Questions Box */}
        {wrongQuestionIds.length > 0 && (
          <button
            type="button"
            onClick={() =>
              onStartExam({
                mode: 'review',
                title: `Yanlış Sorular Tekrarı (${wrongQuestionIds.length} Soru)`,
                durationMinutes: Math.max(10, Math.ceil(wrongQuestionIds.length * 1.5)),
                showImmediateFeedback: isLauncherLearning,
                studyStyle: selectedStyle,
              })
            }
            className="w-full text-left bg-rose-50/50 dark:bg-rose-950/30 rounded-xl p-3 hover:bg-rose-50 dark:hover:bg-rose-950/50 neon-card-rose neon-card-rose-interactive flex items-center justify-between gap-3 cursor-pointer"
          >
            <div>
              <p className="font-semibold text-sm text-slate-900 dark:text-slate-100">Yanlış Sorular Tekrar Testi</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {isLauncherLearning
                  ? 'Hatalı çözülen soruları süresiz ve açıklamalı tekrar et'
                  : 'Hatalı çözülen soruları süreli sınav düzeninde tekrar et'}
              </p>
            </div>
            <span className="font-mono-tabular text-xs font-bold text-rose-800 dark:text-rose-300 shrink-0">
              {wrongQuestionIds.length} Soru →
            </span>
          </button>
        )}

        {/* Subject-by-Subject Compact Boxes */}
        <div className="space-y-2.5">
          <h2 className="text-xs font-semibold text-slate-600 dark:text-slate-400">Ders Bazlı Testler</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {SUBJECTS.map((subj) => (
              <button
                key={subj.id}
                type="button"
                onClick={() =>
                  onStartExam({
                    mode: 'subject',
                    subjectId: subj.id,
                    title: `${subj.name} (${subj.questionCount} Soru)`,
                    durationMinutes: subj.recommendedMinutes,
                    showImmediateFeedback: isLauncherLearning,
                    studyStyle: selectedStyle,
                  })
                }
                className="text-left bg-white dark:bg-slate-900 rounded-xl p-3 hover:bg-sky-50/60 dark:hover:bg-slate-800/80 neon-card-sky neon-card-sky-interactive space-y-1 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">{subj.name}</span>
                  <span className="font-mono-tabular text-xs font-semibold text-[#0F2942] dark:text-sky-300 shrink-0">
                    {subj.questionCount} Soru
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {subj.category === 'GYGK' ? 'GYGK' : 'Alan Bilgisi'} ·{' '}
                  {isLauncherLearning ? 'Süresiz' : `${subj.recommendedMinutes} Dk`}
                </p>
              </button>
            ))}
          </div>
        </div>

      </div>
    );
  }

  // ==================== 1B. MODE SELECTION SCREEN (ÖĞRENME vs SINAV) ====================
  if (!resolvedStudyStyle) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 pb-14 space-y-5">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onExitExam}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F2942] dark:text-sky-200 hover:underline underline-offset-4 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Geri Dön</span>
          </button>

          <span className="font-mono-tabular text-xs font-semibold text-slate-500 dark:text-slate-400">
            {activeQuestions.length} Soru
          </span>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
          <div className="space-y-1 border-b border-slate-200 dark:border-slate-800 pb-4">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Çözüm Modunu Seçin
            </p>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-[#0F2942] dark:text-sky-200">
              {activeConfig.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Süre tutmadan öğrenerek ilerleyebilir veya gerçek sınav sayacıyla kendinizi deneyebilirsiniz.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Öğrenme Modu Card */}
            <button
              type="button"
              onClick={() =>
                onStartExam({
                  ...activeConfig,
                  studyStyle: 'learning',
                  showImmediateFeedback: true,
                })
              }
              className="text-left rounded-xl bg-emerald-50/55 dark:bg-emerald-950/30 hover:bg-emerald-50 dark:hover:bg-emerald-950/55 neon-card-emerald neon-card-emerald-interactive p-5 flex flex-col justify-between gap-4 cursor-pointer group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-emerald-800 dark:text-emerald-300">
                    <BookOpen className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      Öğrenme Modu
                    </span>
                  </div>
                  <span className="font-mono-tabular text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    Süresiz
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Sayaç başlamaz ve süre baskısı yoktur. Her soruyu işaretlediğiniz anda doğru cevabı ve maddesel kanun açıklamasını görebilirsiniz.
                </p>
              </div>

              <div className="pt-2 border-t border-emerald-200/70 dark:border-emerald-900/60 flex items-center justify-between text-xs sm:text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                <span>Öğrenme Modunda Başla</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </button>

            {/* Sınav Modu Card */}
            <button
              type="button"
              onClick={() =>
                onStartExam({
                  ...activeConfig,
                  studyStyle: 'exam',
                  showImmediateFeedback: false,
                })
              }
              className="text-left rounded-xl bg-sky-50/60 dark:bg-sky-950/35 hover:bg-sky-50 dark:hover:bg-sky-950/60 neon-card-sky neon-card-sky-interactive p-5 flex flex-col justify-between gap-4 cursor-pointer group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-[#0F2942] dark:text-sky-300">
                    <Clock className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                      Sınav Modu
                    </span>
                  </div>
                  <span className="font-mono-tabular text-xs font-bold text-[#0F2942] dark:text-sky-300">
                    {activeConfig.durationMinutes} Dk
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Gerçek sınav simülasyonudur. Başladığınızda geri sayım sayacı çalışır; doğru-yanlış ve çözümler testi tamamladığınızda gösterilir.
                </p>
              </div>

              <div className="pt-2 border-t border-sky-200/70 dark:border-sky-900/60 flex items-center justify-between text-xs sm:text-sm font-semibold text-[#0F2942] dark:text-sky-300">
                <span>Sınavı Başlat ({activeConfig.durationMinutes} Dk)</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==================== 2. COMPLETED RESULT & SOLUTION REVIEW ====================
  if (completedResult) {
    const displayedQuestions = reviewOnlyWrong
      ? activeQuestions.filter(
          (q) =>
            completedResult.answers[q.id] !== undefined &&
            completedResult.answers[q.id] !== q.correctIndex
        )
      : activeQuestions;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-12 space-y-5">
        {/* Summary Header */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {isLearningMode ? 'Öğrenme Modu Tamamlandı' : 'Sınav Tamamlandı'} · Süre:{' '}
                {formatDurationClock(completedResult.durationSeconds)}
              </p>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-[#0F2942] dark:text-sky-200">
                {completedResult.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {nextExamConfig && nextPackInfo ? (
                (() => {
                  const isNextLocked =
                    isProLocked && !isFreePreviewPackId(nextExamConfig.testPackId ?? '');
                  return (
                    <button
                      type="button"
                      onClick={() => {
                        if (isNextLocked && onOpenProModal) {
                          onOpenProModal(
                            `${nextPackInfo.nextPack.title} Makama Doğru Pro (899 TL / 6 Ay) üyeliği ile açılır.`
                          );
                          return;
                        }
                        onStartExam(nextExamConfig);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        isNextLocked
                          ? 'bg-slate-700 hover:bg-slate-800'
                          : 'bg-emerald-700 hover:bg-emerald-800'
                      }`}
                    >
                      {isNextLocked ? (
                        <Lock className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <SkipForward className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>
                        {nextPackInfo.nextPack.id.startsWith('kaymakamlik-deneme-')
                          ? `Sıradaki Deneme (${nextPackInfo.nextPack.title})${isNextLocked ? ' · Pro' : ''}`
                          : `Sıradaki Test (Test ${String(nextPackInfo.nextPack.testNumber).padStart(2, '0')})${isNextLocked ? ' · Pro' : ''}`}
                      </span>
                    </button>
                  );
                })()
              ) : (
                !activeConfig.testPackId &&
                activeConfig.mode === 'subject' &&
                activeConfig.subjectId === 'demokratiklesme' &&
                DEMOKRATIKLESME_KARMA_TEST_PACKS[0] && (
                  <button
                    type="button"
                    onClick={() => {
                      const firstPack = DEMOKRATIKLESME_KARMA_TEST_PACKS[0];
                      onStartExam({
                        mode: 'subject',
                        subjectId: 'demokratiklesme',
                        testPackId: firstPack.id,
                        examTitlePrefix: 'İnsan Hakları Karma',
                        title: `İnsan Hakları Karma · ${firstPack.title} (${firstPack.questions.length} Soru)`,
                        durationMinutes: firstPack.durationMinutes,
                        showImmediateFeedback: activeConfig.showImmediateFeedback,
                        studyStyle: activeConfig.studyStyle,
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <SkipForward className="w-4 h-4" aria-hidden="true" />
                    <span>İnsan Hakları Test 01’e Geç (20 Soru)</span>
                  </button>
                )
              )}
              <button
                type="button"
                onClick={() =>
                  onStartExam({
                    ...activeConfig,
                  })
                }
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Tekrar Çöz</span>
              </button>
              <button
                type="button"
                onClick={onExitExam}
                className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Ana Sayfaya Dön
              </button>
            </div>
          </div>

          {/* 4-column Result KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Toplam Net (4Y = 1D)</p>
              <p className="mt-0.5 font-mono-tabular text-2xl sm:text-3xl font-bold text-[#0F2942] dark:text-sky-200">
                {completedResult.netScore.toFixed(2)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {completedResult.totalQuestions} soru üzerinden
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Doğru / Yanlış / Boş</p>
              <p className="mt-0.5 font-mono-tabular text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                {completedResult.correctCount}D · {completedResult.wrongCount}Y ·{' '}
                {completedResult.blankCount}B
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Başarı puanı: %{completedResult.estimatedScore.toFixed(1)}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">GYGK Net</p>
              <p className="mt-0.5 font-mono-tabular text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                {completedResult.gygkNet.toFixed(2)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Genel Yetenek ve Kültür</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Alan Bilgisi Net</p>
              <p className="mt-0.5 font-mono-tabular text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                {completedResult.alanNet.toFixed(2)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Hukuk, İdare ve Ekonomi</p>
            </div>
          </div>
        </div>

        {/* Subject Breakdown Table */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
            <h2 className="font-display text-xl font-bold text-[#0F2942] dark:text-sky-200">
              Ders Bazlı Performans Dağılımı
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <th className="py-3 px-6">Ders</th>
                  <th className="py-3 px-4 text-right">Soru</th>
                  <th className="py-3 px-4 text-right">Doğru</th>
                  <th className="py-3 px-4 text-right">Yanlış</th>
                  <th className="py-3 px-4 text-right">Boş</th>
                  <th className="py-3 px-6 text-right">Net</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                {completedResult.subjectBreakdown.map((row) => (
                  <tr key={row.subjectId} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-3.5 px-6 font-medium text-slate-900 dark:text-slate-100">{row.subjectName}</td>
                    <td className="py-3.5 px-4 text-right font-mono-tabular text-slate-600 dark:text-slate-400">
                      {row.total}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono-tabular text-emerald-700 dark:text-emerald-400 font-semibold">
                      {row.correct}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono-tabular text-rose-700 dark:text-rose-400 font-semibold">
                      {row.wrong}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono-tabular text-slate-500 dark:text-slate-400">
                      {row.blank}
                    </td>
                    <td className="py-3.5 px-6 text-right font-mono-tabular font-bold text-[#0F2942] dark:text-sky-300">
                      {row.net.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Question-by-Question Review */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-display text-2xl font-bold text-[#0F2942] dark:text-sky-200">
              Ayrıntılı Soru Çözüm İncelemesi
            </h2>
            <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg self-start">
              <button
                type="button"
                onClick={() => setReviewOnlyWrong(false)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  !reviewOnlyWrong
                    ? 'bg-white dark:bg-slate-700 text-[#0F2942] dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Tümü ({activeQuestions.length})
              </button>
              <button
                type="button"
                onClick={() => setReviewOnlyWrong(true)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  reviewOnlyWrong
                    ? 'bg-white dark:bg-slate-700 text-[#0F2942] dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Yalnızca Yanlışlar ({completedResult.wrongCount})
              </button>
            </div>
          </div>

          {displayedQuestions.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center text-sm text-slate-600 dark:text-slate-400">
              Bu oturumda yanlış yanıtladığınız soru bulunmamaktadır.
            </div>
          ) : (
            <div className="space-y-3">
              {displayedQuestions.map((q) => {
                const chosen = completedResult.answers[q.id];
                const isCorrect = chosen === q.correctIndex;
                const isBlank = chosen === undefined;
                const subj = SUBJECT_MAP[q.subjectId];
                const globalNum = activeQuestions.findIndex((x) => x.id === q.id) + 1;

                return (
                  <article
                    key={q.id}
                    className="bg-[#F0F7FF] dark:bg-slate-900 neon-card-sky rounded-xl p-4 space-y-2.5 min-w-0 overflow-hidden"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-slate-600 dark:text-slate-400 font-medium min-w-0 break-words">
                        Soru {globalNum} · {subj.name} · {q.difficulty}
                      </span>
                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Doğru Yanıt</span>
                        </span>
                      ) : isBlank ? (
                        <span className="font-semibold text-slate-500 dark:text-slate-400">Boş Bırakıldı</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-semibold text-rose-700 dark:text-rose-400">
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Yanlış Yanıt</span>
                        </span>
                      )}
                    </div>

                    <p className="text-sm sm:text-[15px] font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line leading-relaxed break-words">
                      {q.stem}
                    </p>

                    <div className="space-y-1.5">
                      {q.options.map((opt, idx) => {
                        const isOptionCorrect = idx === q.correctIndex;
                        const isOptionChosen = idx === chosen;
                        let style =
                          'border-sky-200/80 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200';
                        let tag = '';
                        if (isOptionCorrect) {
                          style =
                            'border-emerald-500 dark:border-emerald-700 bg-emerald-100 dark:bg-emerald-950/70 text-emerald-950 dark:text-emerald-200 font-semibold';
                          tag = 'Doğru';
                        } else if (isOptionChosen && !isOptionCorrect) {
                          style =
                            'border-rose-500 dark:border-rose-700 bg-rose-100 dark:bg-rose-950/70 text-rose-950 dark:text-rose-200 font-semibold';
                          tag = 'Yanlış';
                        }

                        return (
                          <div
                            key={idx}
                            className={`px-3 py-2 rounded-lg border text-xs sm:text-sm flex items-start justify-between gap-2.5 min-w-0 ${style}`}
                          >
                            <span className="min-w-0 flex-1 break-words">
                              <strong className="font-mono-tabular mr-1.5">
                                {OPTION_LETTERS[idx]})
                              </strong>
                              {opt}
                            </span>
                            {tag && (
                              <span className="inline-flex items-center gap-1 text-xs font-bold shrink-0">
                                {isOptionCorrect ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                                ) : (
                                  <XCircle className="w-3.5 h-3.5 text-rose-700 dark:text-rose-400" aria-hidden="true" />
                                )}
                                <span>{tag}</span>
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <QuestionExplanationBox question={q} />
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ==================== 3. ACTIVE EXAM WORKSPACE ====================
  const currentQuestion = activeQuestions[currentIndex];
  if (!currentQuestion) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <p className="text-slate-600 dark:text-slate-400">Seçilen mod için soru bulunamadı.</p>
        <button
          type="button"
          onClick={onExitExam}
          className="px-4 py-2 text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg cursor-pointer"
        >
          Geri Dön
        </button>
      </div>
    );
  }

  const remainingSeconds = Math.max(0, activeConfig.durationMinutes * 60 - elapsedSeconds);
  const currentSubject = SUBJECT_MAP[currentQuestion.subjectId];
  const selectedOption = answers[currentQuestion.id];
  const isFlagged = flaggedIds.includes(currentQuestion.id);
  const answeredCount = Object.keys(answers).length;
  const showInstantFeedback = isLearningMode || activeConfig.showImmediateFeedback;
  const showInstantExplanation = showInstantFeedback && selectedOption !== undefined;

  const toggleFlag = () => {
    setFlaggedIds((prev) =>
      prev.includes(currentQuestion.id)
        ? prev.filter((id) => id !== currentQuestion.id)
        : [...prev, currentQuestion.id]
    );
  };

  const selectOption = (optIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optIndex,
    }));
  };

  const clearSelection = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 pb-6 space-y-2.5 sm:space-y-3">
      {/* Top Exam Control Strip */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3 sm:px-4 py-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
          <button
            type="button"
            onClick={onExitExam}
            aria-label="Sınavdan Çık"
            title="Sınavdan Çık"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/60 text-slate-700 dark:text-slate-200 hover:text-rose-700 dark:hover:text-rose-300 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
          <div className="min-w-0 flex-1 space-y-0.5">
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {isLearningMode ? 'Öğrenme Modu' : 'Sınav Modu'} ·{' '}
              Yanıtlanan: <span className="font-mono-tabular font-semibold">{answeredCount}</span> /{' '}
              <span className="font-mono-tabular">{activeQuestions.length}</span>
            </p>
            <h1
              title={activeConfig.title}
              className="font-display text-sm sm:text-base font-bold text-[#0F2942] dark:text-sky-200 truncate"
            >
              {activeConfig.title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {isTimedExam ? (
            <div
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs sm:text-sm font-mono-tabular font-semibold ${
                remainingSeconds < 300
                  ? 'bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-[#0F2942] dark:text-sky-200'
              }`}
            >
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span>{formatDurationClock(remainingSeconds)}</span>
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm font-semibold">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Süresiz</span>
            </div>
          )}

          <button
            type="button"
            onClick={finishExam}
            className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Bitir
          </button>
        </div>
      </div>

      {/* Main Two-Column Exam Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-start">
        {/* Left Question Stage — Pale Blue Card with crisp thin border and outer neon ambient */}
        <div className="lg:col-span-8 min-w-0 bg-[#F0F7FF] dark:bg-slate-900 neon-card-sky rounded-xl p-3.5 sm:p-5 flex flex-col min-h-[calc(100dvh-12.5rem)] sm:min-h-[calc(100dvh-11rem)]">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-sky-200/70 dark:border-slate-800 shrink-0">
            <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 min-w-0 break-words">
              {currentSubject.categoryLabel} · {currentSubject.name} ·{' '}
              <span className="font-mono-tabular font-semibold text-[#0F2942] dark:text-sky-300">
                Soru {currentIndex + 1} / {activeQuestions.length}
              </span>{' '}
              · {currentQuestion.difficulty}
            </p>

            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {onReportQuestion && (
                <button
                  type="button"
                  onClick={() => onReportQuestion(currentQuestion)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-lg border bg-white dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-rose-700 dark:hover:text-rose-300 hover:border-rose-200 dark:hover:border-rose-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Hatalı Soru Bildir</span>
                </button>
              )}

              <button
                type="button"
                onClick={toggleFlag}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isFlagged
                    ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-300'
                    : 'bg-white dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isFlagged ? 'İşaretli' : 'Kontrol İçin İşaretle'}</span>
              </button>
            </div>
          </div>

          <div className="flex-1 py-3 space-y-3 min-w-0">
            <div className="text-[15px] sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line break-words">
              {currentQuestion.stem}
            </div>

          <div className="space-y-1.5" role="radiogroup" aria-label="Soru seçenekleri">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;

              let optionClass =
                'border-sky-200/80 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 hover:border-sky-300 dark:hover:border-sky-700 hover:bg-white dark:hover:bg-slate-800';
              let statusLabel = '';

              if (showInstantExplanation) {
                if (isCorrect) {
                  optionClass =
                    'border-emerald-500 dark:border-emerald-700 bg-emerald-100 dark:bg-emerald-950/70 text-emerald-950 dark:text-emerald-200 font-semibold';
                  statusLabel = 'Doğru';
                } else if (isSelected && !isCorrect) {
                  optionClass =
                    'border-rose-500 dark:border-rose-700 bg-rose-100 dark:bg-rose-950/70 text-rose-950 dark:text-rose-200 font-semibold';
                  statusLabel = 'Yanlış';
                }
              } else if (isSelected) {
                optionClass =
                  'border-[#0F2942] dark:border-sky-400 bg-white dark:bg-slate-800 text-[#0F2942] dark:text-sky-200 font-semibold ring-1 ring-[#0F2942] dark:ring-sky-400';
                statusLabel = 'Seçildi';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => selectOption(idx)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors flex items-start justify-between gap-2.5 min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942] dark:focus-visible:outline-sky-400 ${optionClass}`}
                >
                  <span className="flex items-start gap-2 text-xs sm:text-sm leading-snug min-w-0 flex-1">
                    <span className="font-mono-tabular font-bold shrink-0">
                      {OPTION_LETTERS[idx]})
                    </span>
                    <span className="min-w-0 flex-1 break-words">{opt}</span>
                  </span>
                  {statusLabel && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold shrink-0">
                      {showInstantExplanation && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                      )}
                      {showInstantExplanation && isSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-700 dark:text-rose-400" aria-hidden="true" />
                      )}
                      <span>{statusLabel}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback Panel — Maddesel Açıklama */}
          {showInstantExplanation && <QuestionExplanationBox question={currentQuestion} />}
          </div>

          {/* Bottom Question Navigation */}
          <div className="mt-auto sticky bottom-2 z-20 pt-2.5 pb-1 -mx-2 px-2 sm:-mx-3 sm:px-3 border-t border-sky-200/70 dark:border-slate-800 bg-[#F0F7FF]/95 dark:bg-slate-900/95 backdrop-blur-xs rounded-b-xl flex flex-nowrap items-center justify-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 border border-sky-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              <span>Önceki</span>
            </button>

            {selectedOption !== undefined && (
              <button
                type="button"
                onClick={clearSelection}
                className="px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-sky-200 dark:border-slate-700 rounded-lg hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Seçimi Temizle
              </button>
            )}

            {currentIndex < activeQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((i) => Math.min(activeQuestions.length - 1, i + 1))
                }
                className="inline-flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Sonraki</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={finishExam}
                className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Sonuçları Gör
              </button>
            )}
          </div>
        </div>

        {/* Right Optic / Question Navigator */}
        <aside className="lg:col-span-4 min-w-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 flex flex-col gap-3 lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7.5rem)]">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2.5 shrink-0">
            <h2 className="font-display text-base font-bold text-[#0F2942] dark:text-sky-200">Soru Gezgini</h2>
            <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
              {answeredCount}/{activeQuestions.length} Yanıtlı
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-[11px] text-slate-600 dark:text-slate-400 shrink-0">
            {showInstantFeedback ? (
              <>
                <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Yeşil: Doğru</span>
                <span className="text-rose-700 dark:text-rose-400 font-semibold">Kırmızı: Yanlış</span>
                <span>Sarı: İşaretli</span>
              </>
            ) : (
              <>
                <span>Koyu: Yanıtlandı</span>
                <span>Çerçeveli: Aktif</span>
                <span>Sarı: İşaretli</span>
              </>
            )}
          </div>

          <div className="no-scrollbar flex-1 max-h-[420px] lg:max-h-none overflow-y-auto pr-1 space-y-2.5">
            {groupedIndices.map((group) => (
              <div key={group.subjectId} className="space-y-1.5">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {group.name} ({group.indices.length})
                </p>
                <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-6 gap-1">
                  {group.indices.map((qIdx) => {
                    const q = activeQuestions[qIdx];
                    const isCurrent = qIdx === currentIndex;
                    const userChoice = answers[q.id];
                    const isAnswered = userChoice !== undefined;
                    const isRight = isAnswered && userChoice === q.correctIndex;
                    const qFlagged = flaggedIds.includes(q.id);

                    let btnClass =
                      'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700';
                    if (isAnswered) {
                      if (showInstantFeedback) {
                        btnClass = isRight
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-rose-600 border-rose-600 text-white';
                      } else {
                        btnClass = 'bg-[#0F2942] dark:bg-sky-700 border-[#0F2942] dark:border-sky-700 text-white';
                      }
                    }
                    if (qFlagged && !isAnswered) {
                      btnClass =
                        'bg-amber-50 dark:bg-amber-950/60 border-amber-400 dark:border-amber-700 text-amber-900 dark:text-amber-300';
                    } else if (qFlagged && isAnswered) {
                      btnClass = `${btnClass} ring-1 ring-amber-400`;
                    }

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setCurrentIndex(qIdx)}
                        aria-label={`Soru ${qIdx + 1}`}
                        className={`h-8 rounded-md border text-xs font-mono-tabular font-semibold transition-colors cursor-pointer ${btnClass} ${
                          isCurrent ? 'ring-2 ring-offset-1 dark:ring-offset-slate-900 ring-[#0F2942] dark:ring-sky-400' : ''
                        }`}
                      >
                        {qIdx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onExitExam}
              className="w-full py-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              {isLearningMode ? 'Çalışmadan Kaydetmeden Çık' : 'Sınavdan Kaydetmeden Çık'}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
