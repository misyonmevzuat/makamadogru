import { AnayasaTestPack, DifficultyLevel, Question } from '../../../../types/exam';

const HAS_LETTER_REF_RE =
  /\b([A-E]\s*(seçeneğ|şıkk|ve\s+[A-E]|,\s*[A-E])|Diğer\s+[A-E]|A–[B-E]|A\s*,\s*B)/i;
const HAS_ORDERED_ROMAN_RE =
  /^((Yalnız\s+[IVX]+\b)|(I|II|III|IV|V)\s+(ve|ile)\s+|(I|II|III|IV|V)\s*,\s*(I|II|III|IV|V)|I$|II$|III$|IV$|V$)/i;

export function qDemo(
  testNo: number,
  num: number,
  difficulty: DifficultyLevel,
  stem: string,
  options: [string, string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3 | 4,
  explanation: string,
  legalBasis: string
): Question {
  const t = String(testNo).padStart(2, '0');
  const n = String(num).padStart(2, '0');

  const finalOptions: [string, string, string, string, string] = [...options] as [
    string,
    string,
    string,
    string,
    string,
  ];
  let finalCorrect: 0 | 1 | 2 | 3 | 4 = correctIndex;

  if (
    !HAS_LETTER_REF_RE.test(explanation) &&
    !options.some((o) => HAS_ORDERED_ROMAN_RE.test(o.trim()))
  ) {
    const targetIdx = ((testNo * 3 + num * 7 + correctIndex) % 5) as 0 | 1 | 2 | 3 | 4;
    if (targetIdx !== finalCorrect) {
      const tmp = finalOptions[finalCorrect];
      finalOptions[finalCorrect] = finalOptions[targetIdx];
      finalOptions[targetIdx] = tmp;
      finalCorrect = targetIdx;
    }
  }

  return {
    id: `demohak-t${t}-q${n}`,
    subjectId: 'demokratiklesme',
    category: 'GYGK',
    numberInSubject: num,
    difficulty,
    stem,
    options: finalOptions,
    correctIndex: finalCorrect,
    explanation,
    legalBasis,
  };
}

export function buildDemoPack(
  testNo: number,
  title: string,
  description: string,
  questions: Question[]
): AnayasaTestPack {
  const t = String(testNo).padStart(2, '0');
  return {
    id: `demokratiklesme-karma-test-${t}`,
    testNumber: testNo,
    title,
    articleRange: 'İnsan Hakları · Karma',
    focusSummary: description,
    durationMinutes: 25,
    questions,
  };
}
