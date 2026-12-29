import React from 'react';
import { AnayasaTestPack, ExamConfig, SubjectId } from '../types/exam';
import { TestPackSectionContent } from './TestPackSectionContent';

interface LawTestPacksSectionProps {
  lawCode: string;
  lawTitle: string;
  subjectId: SubjectId;
  packs: AnayasaTestPack[];
  isProLocked?: boolean;
  onOpenProModal?: (hint?: string) => void;
  onStartExam: (config: ExamConfig) => void;
}

export const LawTestPacksSection: React.FC<LawTestPacksSectionProps> = ({
  lawCode,
  lawTitle,
  subjectId,
  packs,
  isProLocked = false,
  onOpenProModal,
  onStartExam,
}) => {
  const totalQuestions = packs.reduce((sum, p) => sum + p.questions.length, 0);
  const headingPrefix = lawCode === 'TEORİ' ? lawTitle : `${lawCode} Sayılı ${lawTitle}`;
  const subheading =
    lawCode === 'TEORİ'
      ? `Kaymakamlık sınavı paralelinde iktisat teorisi testleri (${packs.length} test, ayrıntılı gerekçe ve teori dayanaklı)`
      : `Kaymakamlık sınavı hazırlık testleri (${packs.length} test, ayrıntılı gerekçe ve madde dayanaklı)`;

  return (
    <TestPackSectionContent
      heading={`${headingPrefix} · ${packs.length} Test Paketi (${totalQuestions} Soru)`}
      subheading={subheading}
      packs={packs}
      lawCode={lawCode}
      subjectId={subjectId}
      examTitlePrefix={lawCode}
      isProLocked={isProLocked}
      onOpenProModal={onOpenProModal}
      onStartExam={onStartExam}
    />
  );
};
