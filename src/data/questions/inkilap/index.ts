import { AnayasaTestPack, Question } from '../../../types/exam';
import { INKILAP_PACKS_01_05 } from './p01_05';
import { INKILAP_PACKS_06_10 } from './p06_10';
import { INKILAP_PACKS_11_15 } from './p11_15';
import { INKILAP_PACKS_16_20 } from './p16_20';
import { INKILAP_PACKS_21_25 } from './p21_25';
import { INKILAP_PACKS_26_30 } from './p26_30';

export const INKILAP_TEST_PACKS: AnayasaTestPack[] = [
  ...INKILAP_PACKS_01_05,
  ...INKILAP_PACKS_06_10,
  ...INKILAP_PACKS_11_15,
  ...INKILAP_PACKS_16_20,
  ...INKILAP_PACKS_21_25,
  ...INKILAP_PACKS_26_30,
];

export const ALL_INKILAP_QUESTIONS: Question[] = INKILAP_TEST_PACKS.flatMap(
  (pack) => pack.questions
);
