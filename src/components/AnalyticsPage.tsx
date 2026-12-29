import React, { useMemo, useState } from 'react';
import { BarChart3, CheckCircle2, RotateCcw, Trash2, XCircle } from 'lucide-react';
import { QUESTION_MAP } from '../data/questions';
import { EXAM_TOTALS, SUBJECTS, SUBJECT_MAP } from '../data/subjects';
import { ExamConfig, ExamSessionResult, SubjectId } from '../types/exam';
import {
  collectWrongQuestionIds,
  formatDurationClock,
  formatTurkishDate,
} from '../utils/examScoring';
import { QuestionExplanationBox } from './QuestionExplanationBox';

interface AnalyticsPageProps {
  savedResults: ExamSessionResult[];
  onClearHistory: () => void;
  onStartExam: (config: ExamConfig) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const AnalyticsPage: React.FC<AnalyticsPageProps> = ({
  savedResults,
  onClearHistory,
  onStartExam,
}) => {
  const [confirmClear, setConfirmClear] = useState(false);
  const [wrongFilterSubject, setWrongFilterSubject] = useState<'ALL' | SubjectId>('ALL');

  const latestWrongChoiceMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (let i = savedResults.length - 1; i >= 0; i--) {
      const res = savedResults[i];
      Object.entries(res.answers).forEach(([qId, ans]) => {
        map[qId] = ans;
      });
    }
    return map;
  }, [savedResults]);

  const wrongQuestionIds = useMemo(() => {
    const map: Record<string, number> = {};
    Object.values(QUESTION_MAP).forEach((q) => {
      map[q.id] = q.correctIndex;
    });
    return collectWrongQuestionIds(savedResults, map);
  }, [savedResults]);

  const subjectMastery = useMemo(() => {
    const agg = new Map<SubjectId, { total: number; correct: number; wrong: number }>();
    for (const res of savedResults) {
      for (const b of res.subjectBreakdown) {
        const cur = agg.get(b.subjectId) ?? { total: 0, correct: 0, wrong: 0 };
        cur.total += b.total;
        cur.correct += b.correct;
        cur.wrong += b.wrong;
        agg.set(b.subjectId, cur);
      }
    }
    return SUBJECTS.map((s) => {
      const stats = agg.get(s.id) ?? { total: 0, correct: 0, wrong: 0 };
      const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
      return {
        subject: s,
        ...stats,
        accuracy,
      };
    });
  }, [savedResults]);

  const summaryStats = useMemo(() => {
    if (savedResults.length === 0) {
      return {
        totalAttempts: 0,
        bestScore: 0,
        totalAnsweredQuestions: 0,
        overallAccuracy: 0,
      };
    }
    let bestScore = 0;
    let totalQuestions = 0;
    let totalCorrect = 0;
    for (const r of savedResults) {
      if (r.estimatedScore > bestScore) bestScore = r.estimatedScore;
      totalQuestions += r.totalQuestions;
      totalCorrect += r.correctCount;
    }
    const overallAccuracy =
      totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    return {
      totalAttempts: savedResults.length,
      bestScore,
      totalAnsweredQuestions: totalQuestions,
      overallAccuracy,
    };
  }, [savedResults]);

  const filteredWrongQuestions = useMemo(() => {
    return wrongQuestionIds
      .map((id) => QUESTION_MAP[id])
      .filter((q) => Boolean(q))
      .filter((q) => wrongFilterSubject === 'ALL' || q.subjectId === wrongFilterSubject);
  }, [wrongQuestionIds, wrongFilterSubject]);

  // Empty State
  if (savedResults.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center space-y-4">
          <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-[#0F2942] dark:text-sky-300">
            <BarChart3 className="w-5 h-5" aria-hidden="true" />
          </div>
          <h1 className="font-display text-xl font-bold text-[#0F2942] dark:text-sky-200">
            Tamamlanmış Deneme Kaydı Yok
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            İlk testi tamamladığınızda net analizi ve yanlış defteri burada listelenir.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={() =>
                onStartExam({
                  mode: 'full',
                  title: 'Tam Kaymakamlık Denemesi (120 Soru)',
                  durationMinutes: EXAM_TOTALS.FULL_DURATION_MINUTES,
                  showImmediateFeedback: false,
                })
              }
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 transition-colors cursor-pointer"
            >
              120 Soruluk Denemeyi Başlat
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 pb-16 space-y-10">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div className="space-y-1">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Performans Takibi ve Telafi Çalışması
          </p>
          <h1 className="font-display text-3xl font-bold text-[#0F2942] dark:text-sky-200">
            Analiz ve Yanlış Defteri
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Geçmişi Temizle</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClearHistory();
                  setConfirmClear(false);
                }}
                className="px-3 py-2 text-xs font-semibold text-white bg-rose-700 rounded-lg hover:bg-rose-800 cursor-pointer"
              >
                Kayıtları Sil
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-lg cursor-pointer"
              >
                Vazgeç
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 4-column Summary KPIs */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Tamamlanan Oturum</p>
          <p className="mt-0.5 font-mono-tabular text-2xl font-bold text-[#0F2942] dark:text-sky-200">
            {summaryStats.totalAttempts}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">En Yüksek Başarı Puanı</p>
          <p className="mt-0.5 font-mono-tabular text-2xl font-bold text-[#0F2942] dark:text-sky-200">
            %{summaryStats.bestScore.toFixed(1)}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Toplam Çözülen Soru</p>
          <p className="mt-0.5 font-mono-tabular text-2xl font-bold text-[#0F2942] dark:text-sky-200">
            {summaryStats.totalAnsweredQuestions}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Genel Doğruluk Oranı</p>
          <p className="mt-0.5 font-mono-tabular text-2xl font-bold text-[#0F2942] dark:text-sky-200">
            %{summaryStats.overallAccuracy}
          </p>
        </div>
      </div>

      {/* Subject Mastery Grid */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3">
        <div className="space-y-0.5">
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#0F2942] dark:text-sky-200">
            9 Derste Kümülatif Başarı Durumu
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Tüm deneme ve konu testlerindeki toplam doğru oranınız.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {subjectMastery.map((item) => (
            <div key={item.subject.id} className="space-y-1.5 py-1.5 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {item.subject.shortName}
                </span>
                <span className="font-mono-tabular text-xs font-semibold text-[#0F2942] dark:text-sky-300 shrink-0">
                  {item.total > 0 ? `${item.correct}/${item.total} · %${item.accuracy}` : 'Veri yok'}
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0F2942] dark:bg-sky-500 transition-all"
                  style={{ width: `${item.total > 0 ? item.accuracy : 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Session History Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <h2 className="font-display text-xl font-bold text-[#0F2942] dark:text-sky-200">Son Sınav Oturumları</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <th className="py-3 px-6">Oturum</th>
                <th className="py-3 px-4">Tarih</th>
                <th className="py-3 px-4 text-right">Süre</th>
                <th className="py-3 px-4 text-right">D / Y / B</th>
                <th className="py-3 px-6 text-right">Net</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
              {savedResults.map((res) => (
                <tr key={res.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3.5 px-6 font-medium text-slate-900 dark:text-slate-100">{res.title}</td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {formatTurkishDate(res.dateIso)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono-tabular text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    {formatDurationClock(res.durationSeconds)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono-tabular text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {res.correctCount}D · {res.wrongCount}Y · {res.blankCount}B
                  </td>
                  <td className="py-3.5 px-6 text-right font-mono-tabular font-bold text-[#0F2942] dark:text-sky-300 whitespace-nowrap">
                    {res.netScore.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mistake Review Notebook */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-bold text-[#0F2942] dark:text-sky-200">
            Yanlış Defteri ({wrongQuestionIds.length} Soru)
          </h2>

          {wrongQuestionIds.length > 0 && (
            <button
              type="button"
              onClick={() =>
                onStartExam({
                  mode: 'review',
                  title: `Yanlış Sorular Tekrar Testi (${wrongQuestionIds.length} Soru)`,
                  durationMinutes: Math.max(10, Math.ceil(wrongQuestionIds.length * 1.5)),
                  showImmediateFeedback: true,
                })
              }
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Tüm Yanlışları Tekrar Çöz</span>
            </button>
          )}
        </div>

        {wrongQuestionIds.length > 0 && (
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 dark:bg-slate-800 rounded-lg w-fit">
            <button
              type="button"
              onClick={() => setWrongFilterSubject('ALL')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                wrongFilterSubject === 'ALL'
                  ? 'bg-white dark:bg-slate-700 text-[#0F2942] dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Tümü ({wrongQuestionIds.length})
            </button>
            {SUBJECTS.map((s) => {
              const count = wrongQuestionIds.filter(
                (id) => QUESTION_MAP[id]?.subjectId === s.id
              ).length;
              if (count === 0) return null;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setWrongFilterSubject(s.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                    wrongFilterSubject === s.id
                      ? 'bg-white dark:bg-slate-700 text-[#0F2942] dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {s.shortName} ({count})
                </button>
              );
            })}
          </div>
        )}

        {filteredWrongQuestions.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-8 text-center text-sm text-slate-600 dark:text-slate-400">
            Şu anda bekleyen yanlış sorunuz bulunmamaktadır.
          </div>
        ) : (
          <div className="space-y-3">
            {filteredWrongQuestions.map((q) => {
              const subj = SUBJECT_MAP[q.subjectId];
              const latestWrongIdx = latestWrongChoiceMap[q.id];
              return (
                <article
                  key={q.id}
                  className="bg-[#F0F7FF] dark:bg-slate-900 neon-card-sky rounded-xl p-4 space-y-2.5"
                >
                  <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {subj.name} · {q.difficulty}{' '}
                    {q.legalBasis ? `· ${q.legalBasis}` : ''}
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line leading-relaxed">
                    {q.stem}
                  </p>

                  <div className="space-y-1.5">
                    {latestWrongIdx !== undefined && latestWrongIdx !== q.correctIndex && (
                      <div className="bg-rose-100 dark:bg-rose-950/70 border border-rose-500 dark:border-rose-700 rounded-lg px-3 py-2 text-xs sm:text-sm text-rose-950 dark:text-rose-200 font-semibold flex items-center justify-between gap-2">
                        <span>
                          <strong className="font-mono-tabular mr-1.5">
                            {OPTION_LETTERS[latestWrongIdx]})
                          </strong>
                          {q.options[latestWrongIdx]}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-bold shrink-0">
                          <XCircle className="w-3.5 h-3.5 text-rose-700 dark:text-rose-400" aria-hidden="true" />
                          <span>Yanlış</span>
                        </span>
                      </div>
                    )}

                    <div className="bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-500 dark:border-emerald-700 rounded-lg px-3 py-2 text-xs sm:text-sm text-emerald-950 dark:text-emerald-200 font-semibold flex items-center justify-between gap-2">
                      <span>
                        <strong className="font-mono-tabular mr-1.5">
                          {OPTION_LETTERS[q.correctIndex]})
                        </strong>
                        {q.options[q.correctIndex]}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                        <span>Doğru</span>
                      </span>
                    </div>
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
};
