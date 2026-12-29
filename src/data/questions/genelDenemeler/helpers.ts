import {
  AnayasaTestPack,
  DifficultyLevel,
  Question,
  SubjectId,
  TestCategory,
} from '../../../types/exam';

const SUBJECT_CATEGORY: Record<SubjectId, TestCategory> = {
  turkce: 'GYGK',
  inkilap: 'GYGK',
  sosyo_ekonomik: 'GYGK',
  demokratiklesme: 'GYGK',
  anayasa: 'ALAN',
  idare: 'ALAN',
  idari_yapi: 'ALAN',
  mahalli_idareler: 'ALAN',
  ekonomi: 'ALAN',
};

const SUBJECT_INDEX: Record<SubjectId, number> = {
  turkce: 1,
  inkilap: 2,
  sosyo_ekonomik: 3,
  demokratiklesme: 4,
  anayasa: 5,
  idare: 6,
  idari_yapi: 7,
  mahalli_idareler: 8,
  ekonomi: 9,
};

const HAS_LETTER_REF_RE =
  /\b[A-E]\)\s|A ve B|B ve C|C ve D|A, B|yalnız A|hem A|yukarıdakilerden|hiçbiri/i;
const HAS_ORDERED_SEQUENCE_RE =
  /^(Yalnız\s+(I|II|III|IV|V)|I\s*[-–,]?\s*(II|ve)|II\s*[-–,]?\s*(III|ve)|III\s*[-–,]?\s*(IV|ve)|IV\s*[-–,]?\s*(V|ve)|Hepsi|Hiçbiri|\d+(?:\s*[-–]\s*\d+)?$)/i;

export function qDeneme(
  denemeNo: number,
  subjectId: SubjectId,
  num: number,
  difficulty: Exclude<DifficultyLevel, 'Temel'>,
  stem: string,
  options: [string, string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3 | 4,
  explanation: string,
  legalBasis: string
): Question {
  const d = String(denemeNo).padStart(2, '0');
  const n = String(num).padStart(2, '0');

  let finalOptions: [string, string, string, string, string] = [...options];
  let finalCorrect: 0 | 1 | 2 | 3 | 4 = correctIndex;

  const canRotate =
    options.every((opt) => !HAS_LETTER_REF_RE.test(opt)) &&
    !HAS_ORDERED_SEQUENCE_RE.test(options[0].trim()) &&
    !HAS_ORDERED_SEQUENCE_RE.test(options[1].trim());

  if (canRotate) {
    const shift = (denemeNo * 7 + num * 3 + SUBJECT_INDEX[subjectId]) % 5;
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
    id: `gd${d}-${subjectId}-q${n}`,
    subjectId,
    category: SUBJECT_CATEGORY[subjectId],
    numberInSubject: num,
    difficulty,
    stem,
    options: finalOptions,
    correctIndex: finalCorrect,
    explanation,
    legalBasis,
  };
}

export function buildDenemePack(
  denemeNo: number,
  title: string,
  focusSummary: string,
  questions: Question[]
): AnayasaTestPack {
  const padded = String(denemeNo).padStart(2, '0');
  return {
    id: `kaymakamlik-deneme-${padded}`,
    testNumber: denemeNo,
    title,
    articleRange: '120 Soru • 150 Dk',
    focusSummary,
    durationMinutes: 150,
    questions,
  };
}
