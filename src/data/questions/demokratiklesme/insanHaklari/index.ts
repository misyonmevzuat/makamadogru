import { AnayasaTestPack, Question } from '../../../../types/exam';
import { DEMO_PACKS_01_05 } from './p01_05';
import { DEMO_PACKS_06_10 } from './p06_10';
import { DEMO_PACKS_11_15 } from './p11_15';
import { DEMO_PACKS_16_20 } from './p16_20';
import { DEMO_PACKS_21_25 } from './p21_25';
import { DEMO_PACKS_26_30 } from './p26_30';

export const DEMOKRATIKLESME_KARMA_TEST_PACKS: AnayasaTestPack[] = [
  ...DEMO_PACKS_01_05,
  ...DEMO_PACKS_06_10,
  ...DEMO_PACKS_11_15,
  ...DEMO_PACKS_16_20,
  ...DEMO_PACKS_21_25,
  ...DEMO_PACKS_26_30,
];

export const ALL_DEMOKRATIKLESME_KARMA_QUESTIONS: Question[] =
  DEMOKRATIKLESME_KARMA_TEST_PACKS.flatMap((pack) => pack.questions);
