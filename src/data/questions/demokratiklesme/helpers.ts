import { AnayasaTestPack, DifficultyLevel, Question } from '../../../types/exam';

const HAS_LETTER_REF_RE = /\b[A-E]\)\s|A ve B|B ve C|C ve D|A, B|yalnız A|hem A|yukarıdakilerden/i;
const HAS_ORDERED_ROMAN_RE = /^(Yalnız\s+(I|II|III|IV|V)|I\s+ve\s+II|I,\s*II|II\s+ve\s+III|I,\s*II,\s*III|Hepsi)/i;

export function qDemokratiklesmeLaw(
  lawCode: string,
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
  return {
    id: `d${lawCode}-t${t}-q${n}`,
    subjectId: 'demokratiklesme',
    category: 'GYGK',
    numberInSubject: num,
    difficulty,
    stem,
    options,
    correctIndex,
    explanation,
    legalBasis,
  };
}

export function qHumanRightsLaw(
  lawCode: string,
  testNo: number,
  num: number,
  difficulty: Exclude<DifficultyLevel, 'Temel'>,
  stem: string,
  options: [string, string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3 | 4,
  explanation: string,
  legalBasis: string
): Question {
  const t = String(testNo).padStart(2, '0');
  const n = String(num).padStart(2, '0');

  let finalOptions: [string, string, string, string, string] = [...options];
  let finalCorrect: 0 | 1 | 2 | 3 | 4 = correctIndex;

  const canRotate =
    options.every((opt) => !HAS_LETTER_REF_RE.test(opt)) &&
    !HAS_ORDERED_ROMAN_RE.test(options[0].trim());

  if (canRotate) {
    const codeNum = parseInt(lawCode, 10) || 1;
    const shift = (testNo * 7 + num * 3 + codeNum) % 5;
    if (shift > 0) {
      finalOptions = [
        options[(0 + shift) % 5],
        options[(1 + shift) % 5],
        options[(2 + shift) % 5],
        options[(3 + shift) % 5],
        options[(4 + shift) % 5],
      ];
      finalCorrect = ((correctIndex - shift + 5) % 5) as 0 | 1 | 2 | 3 | 4;
    }
  }

  return {
    id: `d${lawCode}-t${t}-q${n}`,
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

export function buildHumanRightsLawPack(
  lawCode: string,
  testNumber: number,
  title: string,
  articleRange: string,
  focusSummary: string,
  questions: Question[]
): AnayasaTestPack {
  const padded = String(testNumber).padStart(2, '0');
  return {
    id: `kanun-${lawCode}-test-${padded}`,
    testNumber,
    title,
    articleRange,
    focusSummary,
    durationMinutes: 25,
    questions,
  };
}

