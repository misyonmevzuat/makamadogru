import { SUBJECTS } from '../data/subjects';
import {
  ExamMode,
  ExamSessionResult,
  Question,
  SubjectId,
  SubjectScoreBreakdown,
} from '../types/exam';

const STORAGE_RESULTS_KEY = 'mulkiye_akademi_results_v1';
const STORAGE_LESSONS_KEY = 'mulkiye_akademi_completed_lessons_v1';

export function calculateNet(correct: number, wrong: number): number {
  const raw = correct - wrong / 4;
  return Math.round(raw * 100) / 100;
}

export function evaluateExamSession(params: {
  mode: ExamMode;
  title: string;
  questions: Question[];
  answers: Record<string, number>;
  flaggedIds: string[];
  durationSeconds: number;
}): ExamSessionResult {
  const { mode, title, questions, answers, flaggedIds, durationSeconds } = params;

  const subjectBuckets = new Map<
    SubjectId,
    { total: number; correct: number; wrong: number; blank: number }
  >();

  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;
  let gygkCorrect = 0;
  let gygkWrong = 0;
  let alanCorrect = 0;
  let alanWrong = 0;

  for (const q of questions) {
    const bucket = subjectBuckets.get(q.subjectId) ?? {
      total: 0,
      correct: 0,
      wrong: 0,
      blank: 0,
    };
    bucket.total += 1;

    const chosen = answers[q.id];
    if (chosen === undefined) {
      blankCount += 1;
      bucket.blank += 1;
    } else if (chosen === q.correctIndex) {
      correctCount += 1;
      bucket.correct += 1;
      if (q.category === 'GYGK') gygkCorrect += 1;
      else alanCorrect += 1;
    } else {
      wrongCount += 1;
      bucket.wrong += 1;
      if (q.category === 'GYGK') gygkWrong += 1;
      else alanWrong += 1;
    }

    subjectBuckets.set(q.subjectId, bucket);
  }

  const subjectBreakdown: SubjectScoreBreakdown[] = SUBJECTS.filter((s) =>
    subjectBuckets.has(s.id)
  ).map((spec) => {
    const b = subjectBuckets.get(spec.id)!;
    return {
      subjectId: spec.id,
      subjectName: spec.name,
      category: spec.category,
      total: b.total,
      correct: b.correct,
      wrong: b.wrong,
      blank: b.blank,
      net: calculateNet(b.correct, b.wrong),
    };
  });

  const netScore = calculateNet(correctCount, wrongCount);
  const gygkNet = calculateNet(gygkCorrect, gygkWrong);
  const alanNet = calculateNet(alanCorrect, alanWrong);

  const maxScore = Math.max(1, questions.length);
  const estimatedScore = Math.max(
    0,
    Math.min(100, Math.round((netScore / maxScore) * 1000) / 10)
  );

  return {
    id: `exam-${Date.now()}`,
    dateIso: new Date().toISOString(),
    mode,
    title,
    durationSeconds,
    totalQuestions: questions.length,
    correctCount,
    wrongCount,
    blankCount,
    netScore,
    gygkNet,
    alanNet,
    estimatedScore,
    subjectBreakdown,
    answers,
    flaggedIds,
  };
}

export function loadSavedResults(): ExamSessionResult[] {
  try {
    const raw = localStorage.getItem(STORAGE_RESULTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveExamResult(result: ExamSessionResult): ExamSessionResult[] {
  const existing = loadSavedResults();
  const next = [result, ...existing].slice(0, 30);
  try {
    localStorage.setItem(STORAGE_RESULTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors cleanly
  }
  return next;
}

export function clearAllResults(): void {
  try {
    localStorage.removeItem(STORAGE_RESULTS_KEY);
  } catch {
    // Ignore
  }
}

export function loadCompletedLessons(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_LESSONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function toggleCompletedLesson(lessonKey: string): string[] {
  const current = new Set(loadCompletedLessons());
  if (current.has(lessonKey)) {
    current.delete(lessonKey);
  } else {
    current.add(lessonKey);
  }
  const next = Array.from(current);
  try {
    localStorage.setItem(STORAGE_LESSONS_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}

export function collectWrongQuestionIds(
  results: ExamSessionResult[],
  correctIndexById: Record<string, number>
): string[] {
  const latestAnswers = new Map<string, number>();

  // Results are ordered newest-first; iterate oldest-to-newest so newer answers overwrite older ones
  for (let i = results.length - 1; i >= 0; i--) {
    const res = results[i];
    Object.entries(res.answers).forEach(([qId, ans]) => {
      latestAnswers.set(qId, ans);
    });
  }

  return Array.from(latestAnswers.entries())
    .filter(([qId, ans]) => {
      const correctIdx = correctIndexById[qId];
      return correctIdx !== undefined && ans !== correctIdx;
    })
    .map(([qId]) => qId);
}

export function formatDurationClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hours > 0) {
    return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatTurkishDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}
