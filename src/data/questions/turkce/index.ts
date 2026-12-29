import { AnayasaTestPack, Question } from '../../../types/exam';
import { TURKCE_PACKS_01_05 } from './p01_05';
import { TURKCE_PACKS_06_10 } from './p06_10';
import { TURKCE_P11_15 } from './p11_15';
import { TURKCE_P16_20 } from './p16_20';
import { TURKCE_P21_25 } from './p21_25';
import { TURKCE_P26_30 } from './p26_30';

export const TURKCE_TEST_PACKS: AnayasaTestPack[] = [
  ...TURKCE_PACKS_01_05,
  ...TURKCE_PACKS_06_10,
  ...TURKCE_P11_15,
  ...TURKCE_P16_20,
  ...TURKCE_P21_25,
  ...TURKCE_P26_30,
];

export const ALL_TURKCE_QUESTIONS: Question[] = TURKCE_TEST_PACKS.flatMap(
  (pack) => pack.questions
);
