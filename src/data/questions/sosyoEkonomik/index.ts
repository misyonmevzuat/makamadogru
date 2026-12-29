import { AnayasaTestPack, Question } from '../../../types/exam';
import { SOSYO_PACKS_01_05 } from './p01_05';
import { SOSYO_PACKS_06_10 } from './p06_10';
import { SOSYO_PACKS_11_15 } from './p11_15';
import { SOSYO_PACKS_16_20 } from './p16_20';
import { SOSYO_PACKS_21_25 } from './p21_25';
import { SOSYO_PACKS_26_30 } from './p26_30';

export const SOSYO_EKONOMIK_TEST_PACKS: AnayasaTestPack[] = [
  ...SOSYO_PACKS_01_05,
  ...SOSYO_PACKS_06_10,
  ...SOSYO_PACKS_11_15,
  ...SOSYO_PACKS_16_20,
  ...SOSYO_PACKS_21_25,
  ...SOSYO_PACKS_26_30,
];

export const ALL_SOSYO_EKONOMIK_QUESTIONS: Question[] = SOSYO_EKONOMIK_TEST_PACKS.flatMap(
  (pack) => pack.questions
);
