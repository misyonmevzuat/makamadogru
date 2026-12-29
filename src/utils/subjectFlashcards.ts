import { StudyFlashcard } from '../data/anayasaFlashcards';
import { getDedicatedFlashcardsByLawCode } from '../data/flashcards';
import { getLawSummary } from '../data/lawSummaries';
import { getPdfsBySubject, LegislationPdfItem } from '../data/legislationPdfs';
import { ALL_QUESTIONS } from '../data/questions';
import { SUBJECT_MAP } from '../data/subjects';
import { Question, SubjectId } from '../types/exam';

function questionToFlashcard(q: Question, lawCode?: string, lawTitle?: string): StudyFlashcard {
  const subject = SUBJECT_MAP[q.subjectId];
  const points = q.explanation
    .split(/(?:;\s+|\.\s+)/)
    .map((s) => s.trim().replace(/\.$/, ''))
    .filter((s) => s.length > 0);

  return {
    id: `qcard-${q.id}`,
    lawCode: lawCode ?? subject.shortName,
    lawTitle: lawTitle ?? subject.name,
    articleRef: q.legalBasis ?? `${subject.shortName} · Soru ${q.numberInSubject}`,
    question: q.stem,
    answer: q.options[q.correctIndex],
    explanationPoints: points.length > 0 ? points : [q.explanation],
  };
}

export function getFlashcardsForSubject(subjectId: SubjectId): StudyFlashcard[] {
  const subjectPdfs = getPdfsBySubject(subjectId);
  const dedicatedForSubject = subjectPdfs.flatMap((pdf) =>
    getDedicatedFlashcardsByLawCode(pdf.code)
  );
  const subjectQuestions = ALL_QUESTIONS.filter((q) => q.subjectId === subjectId).map((q) =>
    questionToFlashcard(q)
  );

  const combined = [...dedicatedForSubject, ...subjectQuestions];
  const seen = new Set<string>();
  return combined.filter((card) => {
    if (seen.has(card.id)) return false;
    seen.add(card.id);
    return true;
  });
}

export function getFlashcardsForLaw(pdf: LegislationPdfItem): StudyFlashcard[] {
  const dedicated = getDedicatedFlashcardsByLawCode(pdf.code);
  if (dedicated.length > 0) return dedicated;

  const normalizedCode = pdf.code.replace(/\s*CBK$/i, '').replace(/\s*KHK$/i, '').trim();
  const subjectQuestions = ALL_QUESTIONS.filter((q) => q.subjectId === pdf.subjectId);

  const matchingQuestions = subjectQuestions.filter((q) => {
    const haystack = `${q.legalBasis ?? ''} ${q.stem} ${q.explanation}`.toLocaleLowerCase('tr-TR');
    return (
      haystack.includes(pdf.code.toLocaleLowerCase('tr-TR')) ||
      haystack.includes(normalizedCode.toLocaleLowerCase('tr-TR')) ||
      pdf.title
        .toLocaleLowerCase('tr-TR')
        .split(/\s+/)
        .filter((w) => w.length >= 5)
        .some((w) => haystack.includes(w))
    );
  });

  const qCards = matchingQuestions.map((q) => questionToFlashcard(q, pdf.code, pdf.title));

  const detail = getLawSummary(pdf);
  const summaryCards: StudyFlashcard[] = detail.criticalPoints.map((pt, idx) => ({
    id: `lawcard-${pdf.id}-${idx + 1}`,
    lawCode: pdf.code,
    lawTitle: pdf.title,
    articleRef:
      pdf.code === 'TEORİ'
        ? `İktisat Alanı · Kritik Başlık ${idx + 1}`
        : `${pdf.code} · Kritik Madde ${idx + 1}`,
    question:
      pdf.code === 'TEORİ'
        ? `${pdf.title} kapsamında sınavda öne çıkan ${idx + 1}. temel kural nedir?`
        : `${pdf.code} sayılı ${pdf.title} kapsamında sınavda öne çıkan ${idx + 1}. temel kural nedir?`,
    answer: pt,
    explanationPoints: detail.detailedPoints.slice(0, 3),
  }));

  return [...qCards, ...summaryCards];
}
