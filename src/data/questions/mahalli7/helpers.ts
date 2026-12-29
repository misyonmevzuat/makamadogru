import { DifficultyLevel, Question } from '../../../types/exam';

export function qMahalliLaw(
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
    id: `m${lawCode}-t${t}-q${n}`,
    subjectId: 'mahalli_idareler',
    category: 'ALAN',
    numberInSubject: num,
    difficulty,
    stem,
    options,
    correctIndex,
    explanation,
    legalBasis,
  };
}
