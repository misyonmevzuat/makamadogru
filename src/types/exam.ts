export type TestCategory = 'GYGK' | 'ALAN';

export type SubjectId =
  | 'turkce'
  | 'inkilap'
  | 'sosyo_ekonomik'
  | 'demokratiklesme'
  | 'anayasa'
  | 'idare'
  | 'idari_yapi'
  | 'mahalli_idareler'
  | 'ekonomi';

export type DifficultyLevel = 'Temel' | 'Orta' | 'İleri';

export interface CourseLessonSection {
  title: string;
  summary: string;
  keyPoints: string[];
  legislationRef?: string;
}

export interface SubjectSpec {
  id: SubjectId;
  name: string;
  shortName: string;
  category: TestCategory;
  categoryLabel: string;
  questionCount: number;
  weightPercent: number;
  recommendedMinutes: number;
  description: string;
  primaryLaws: string[];
  topics: string[];
  lessons: CourseLessonSection[];
}

export interface Question {
  id: string;
  subjectId: SubjectId;
  category: TestCategory;
  numberInSubject: number;
  stem: string;
  options: [string, string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  explanation: string;
  legalBasis?: string;
  difficulty: DifficultyLevel;
}

export type ExamMode = 'full' | 'gygk' | 'alan' | 'subject' | 'review';
export type ExamStudyStyle = 'learning' | 'exam';

export interface ExamConfig {
  mode: ExamMode;
  title: string;
  subjectId?: SubjectId;
  testPackId?: string;
  examTitlePrefix?: string;
  durationMinutes: number;
  showImmediateFeedback: boolean;
  studyStyle?: ExamStudyStyle;
}

export interface AnayasaTestPack {
  id: string;
  testNumber: number;
  title: string;
  articleRange: string;
  focusSummary: string;
  durationMinutes: number;
  questions: Question[];
}

export interface SubjectScoreBreakdown {
  subjectId: SubjectId;
  subjectName: string;
  category: TestCategory;
  total: number;
  correct: number;
  wrong: number;
  blank: number;
  net: number;
}

export interface ExamSessionResult {
  id: string;
  dateIso: string;
  mode: ExamMode;
  title: string;
  durationSeconds: number;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  netScore: number;
  gygkNet: number;
  alanNet: number;
  estimatedScore: number;
  subjectBreakdown: SubjectScoreBreakdown[];
  answers: Record<string, number>;
  flaggedIds: string[];
}
