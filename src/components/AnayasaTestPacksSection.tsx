import React, { useEffect, useState } from 'react';
import { ANAYASA_2709_TEST_PACKS } from '../data/questions/anayasa2709';
import { ANAYASA_KARMA_TEST_PACKS } from '../data/questions/anayasaKarma';
import { ExamConfig } from '../types/exam';
import { TestPackSectionContent } from './TestPackSectionContent';

export type AnayasaPackScope = 'karma' | '2709';

interface AnayasaTestPacksSectionProps {
  initialScope?: AnayasaPackScope;
  isProLocked?: boolean;
  onOpenProModal?: (hint?: string) => void;
  onStartExam: (config: ExamConfig) => void;
}

export const AnayasaTestPacksSection: React.FC<AnayasaTestPacksSectionProps> = ({
  initialScope = 'karma',
  isProLocked = false,
  onOpenProModal,
  onStartExam,
}) => {
  const [scope, setScope] = useState<AnayasaPackScope>(initialScope);

  useEffect(() => {
    setScope(initialScope);
  }, [initialScope]);

  const total2709Questions = ANAYASA_2709_TEST_PACKS.reduce(
    (sum, pack) => sum + pack.questions.length,
    0
  );
  const totalKarmaQuestions = ANAYASA_KARMA_TEST_PACKS.reduce(
    (sum, pack) => sum + pack.questions.length,
    0
  );

  return (
    <div className="space-y-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-2 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setScope('karma')}
          className={`flex-1 min-w-[240px] px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-left sm:text-center ${
            scope === 'karma'
              ? 'bg-[#0F2942] dark:bg-sky-700 text-white shadow-xs'
              : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          Anayasa Hukuku Karma · {ANAYASA_KARMA_TEST_PACKS.length} Kaymakamlık Testi ({totalKarmaQuestions} Soru)
        </button>

        <button
          type="button"
          onClick={() => setScope('2709')}
          className={`flex-1 min-w-[240px] px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-left sm:text-center ${
            scope === '2709'
              ? 'bg-[#0F2942] dark:bg-sky-700 text-white shadow-xs'
              : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          2709 Sayılı Anayasa · {ANAYASA_2709_TEST_PACKS.length} Test ({total2709Questions} Soru)
        </button>
      </div>

      {scope === 'karma' ? (
        <TestPackSectionContent
          key="anayasa-karma"
          heading={`Anayasa Hukuku Karma · ${ANAYASA_KARMA_TEST_PACKS.length} Kaymakamlık Testi (${totalKarmaQuestions} Soru)`}
          subheading="2709 sayılı Anayasa merkezli; 584, 6216, 2820, 2839, 6271, 3 ve 5 sayılı CBK, 5442, 5393, 4483 ve yargı kanunları arasında çıkarımlı akademik testler"
          packs={ANAYASA_KARMA_TEST_PACKS}
          lawCode="anayasa-karma"
          subjectId="anayasa"
          examTitlePrefix="Anayasa Karma"
          isProLocked={isProLocked}
          onOpenProModal={onOpenProModal}
          onStartExam={onStartExam}
        />
      ) : (
        <TestPackSectionContent
          key="anayasa-2709"
          heading={`2709 Sayılı Anayasa · ${ANAYASA_2709_TEST_PACKS.length} Test Paketi (${total2709Questions} Soru)`}
          subheading="Test 01–20 ve Test 30 Kaymakamlık / İleri düzeyde; Temel düzey soru içeren Test 21–29 Kolay Seviye başlığında ayrılmıştır"
          packs={ANAYASA_2709_TEST_PACKS}
          lawCode="2709"
          subjectId="anayasa"
          easySectionNote="Temel düzey soru içeren başlangıç/pekiştirme testleri (Test 21–29)"
          isProLocked={isProLocked}
          onOpenProModal={onOpenProModal}
          onStartExam={onStartExam}
        />
      )}
    </div>
  );
};
