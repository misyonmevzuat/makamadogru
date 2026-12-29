import React from 'react';
import { IL_IDARESI_5442_TEST_PACKS } from '../data/questions/ilidaresi5442';
import { ExamConfig } from '../types/exam';
import { TestPackSectionContent } from './TestPackSectionContent';

interface IlIdaresiTestPacksSectionProps {
  isProLocked?: boolean;
  onOpenProModal?: (hint?: string) => void;
  onStartExam: (config: ExamConfig) => void;
}

export const IlIdaresiTestPacksSection: React.FC<IlIdaresiTestPacksSectionProps> = ({
  isProLocked = false,
  onOpenProModal,
  onStartExam,
}) => {
  const totalQuestions = IL_IDARESI_5442_TEST_PACKS.reduce(
    (sum, pack) => sum + pack.questions.length,
    0
  );

  return (
    <TestPackSectionContent
      heading={`5442 Sayılı İl İdaresi Kanunu · ${IL_IDARESI_5442_TEST_PACKS.length} Akademik Test Paketi (${totalQuestions} Soru)`}
      subheading={`Kaymakamlık ve mülki idare amirliği sınavları için özel hazırlanan ${IL_IDARESI_5442_TEST_PACKS.length} test (her biri 20 soru, ayrıntılı gerekçe ve madde dayanaklı)`}
      packs={IL_IDARESI_5442_TEST_PACKS}
      lawCode="5442"
      subjectId="idari_yapi"
      isProLocked={isProLocked}
      onOpenProModal={onOpenProModal}
      onStartExam={onStartExam}
    />
  );
};
