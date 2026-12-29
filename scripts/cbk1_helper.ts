import { QuestionDef, TestPackDef, writeCbkFile } from './cbk_writer_util';

// Generates 20 academic questions for a given test specification
function createCbk1Test(
  testNo: number,
  title: string,
  articleRange: string,
  focusSummary: string,
  rawQuestions: Array<{
    difficulty: 'Temel' | 'Orta' | 'İleri';
    stem: string;
    options: [string, string, string, string, string];
    correctIndex: 0 | 1 | 2 | 3 | 4;
    explanation: string;
    legalBasis: string;
  }>
): TestPackDef {
  const tStr = String(testNo).padStart(2, '0');
  const questions: QuestionDef[] = rawQuestions.map((q, idx) => ({
    num: idx + 1,
    difficulty: q.difficulty,
    stem: q.stem,
    options: q.options,
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    legalBasis: q.legalBasis,
  }));

  return {
    id: `cbk-1-test-${tStr}`,
    testNumber: testNo,
    title: `Test ${tStr} · ${title}`,
    articleRange,
    focusSummary,
    durationMinutes: 25,
    questions,
  };
}

export { createCbk1Test };
