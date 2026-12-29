import { AnayasaTestPack, Question } from '../../../types/exam';
import { LAW_442_PACKS } from './law442';
import { LAW_2972_PACKS } from './law2972';
import { LAW_3194_PACKS } from './law3194';
import { LAW_5216_PACKS } from './law5216';
import { LAW_5302_PACKS } from './law5302';
import { LAW_5355_PACKS } from './law5355';
import { LAW_5393_PACKS } from './law5393';
import { LAW_5779_PACKS } from './law5779';
import { LAW_6306_PACKS } from './law6306';
import { LAW_6360_PACKS } from './law6360';

export const MAHALLI_LAW_TEST_PACKS_BY_CODE: Record<string, AnayasaTestPack[]> = {
  '5393': LAW_5393_PACKS,
  '5216': LAW_5216_PACKS,
  '5302': LAW_5302_PACKS,
  '442': LAW_442_PACKS,
  '5355': LAW_5355_PACKS,
  '2972': LAW_2972_PACKS,
  '6360': LAW_6360_PACKS,
  '6306': LAW_6306_PACKS,
  '5779': LAW_5779_PACKS,
  '3194': LAW_3194_PACKS,
};

export const ALL_MAHALLI7_TEST_PACKS: AnayasaTestPack[] = Object.values(
  MAHALLI_LAW_TEST_PACKS_BY_CODE
).flat();

export const ALL_MAHALLI7_QUESTIONS: Question[] = ALL_MAHALLI7_TEST_PACKS.flatMap(
  (pack) => pack.questions
);
