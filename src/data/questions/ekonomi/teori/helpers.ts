import { DifficultyLevel, Question } from '../../../../types/exam';

const HAS_LETTER_REF_RE =
  /\b([A-E]\s*(seçeneğ|şıkk|ve\s+[A-E]|,\s*[A-E])|Diğer\s+[A-E]|A–[B-E]|A\s*,\s*B)/i;
const HAS_ORDERED_ROMAN_RE =
  /^(Yalnız\s+[IVX]+\b|I\s+ve\s+II|II\s+ve\s+III|I\s+ve\s+III|I,\s*II)/i;

export function qEkonomiTeori(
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

  let finalOptions: [string, string, string, string, string] = [...options] as [
    string,
    string,
    string,
    string,
    string,
  ];
  let finalCorrect: 0 | 1 | 2 | 3 | 4 = correctIndex;

  if (
    correctIndex === 0 &&
    !HAS_LETTER_REF_RE.test(explanation) &&
    !options.some((o) => HAS_ORDERED_ROMAN_RE.test(o.trim()))
  ) {
    const targetIdx = ((testNo * 3 + num * 7) % 5) as 0 | 1 | 2 | 3 | 4;
    if (targetIdx !== 0) {
      const tmp = finalOptions[0];
      finalOptions[0] = finalOptions[targetIdx];
      finalOptions[targetIdx] = tmp;
      finalCorrect = targetIdx;
    }
  }

  return {
    id: `ekteori-t${t}-q${n}`,
    subjectId: 'ekonomi',
    category: 'ALAN',
    numberInSubject: num,
    difficulty,
    stem,
    options: finalOptions,
    correctIndex: finalCorrect,
    explanation,
    legalBasis,
  };
}
