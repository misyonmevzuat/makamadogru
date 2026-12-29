import { AnayasaTestPack, Question } from '../../../types/exam';
import {
  ALL_DEMOKRATIKLESME_KARMA_QUESTIONS,
  DEMOKRATIKLESME_KARMA_TEST_PACKS,
} from './insanHaklari';
import { LAW_3071_PACKS } from './law3071';
import { LAW_4982_PACKS } from './law4982';
import { LAW_5253_PACKS } from './law5253';
import { LAW_6328_PACKS } from './law6328';
import { LAW_6698_PACKS } from './law6698';
import { LAW_6701_PACKS } from './law6701';

export { ALL_DEMOKRATIKLESME_KARMA_QUESTIONS, DEMOKRATIKLESME_KARMA_TEST_PACKS };

export const DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE: Record<string, AnayasaTestPack[]> = {
  '3071': LAW_3071_PACKS,
  '4982': LAW_4982_PACKS,
  '5253': LAW_5253_PACKS,
  '6328': LAW_6328_PACKS,
  '6698': LAW_6698_PACKS,
  '6701': LAW_6701_PACKS,
};

export const ALL_DEMOKRATIKLESME_TEST_PACKS: AnayasaTestPack[] = [
  ...DEMOKRATIKLESME_KARMA_TEST_PACKS,
  ...Object.values(DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE).flat(),
];

export const ALL_DEMOKRATIKLESME_QUESTIONS: Question[] = ALL_DEMOKRATIKLESME_TEST_PACKS.flatMap(
  (pack) => pack.questions
);
