import { AnayasaTestPack, Question } from '../../../types/exam';
import { EKONOMI_TEORI_TEST_PACKS } from './teori/packs';
import { LAW_5018_PACKS } from './law5018/packs';
import { LAW_4046_PACKS } from './law4046/packs';
import { LAW_4054_PACKS } from './law4054/packs';

export {
  EKONOMI_TEORI_TEST_PACKS,
  LAW_5018_PACKS,
  LAW_4046_PACKS,
  LAW_4054_PACKS,
};

export const ALL_EKONOMI_TEST_PACKS: AnayasaTestPack[] = [
  ...EKONOMI_TEORI_TEST_PACKS,
  ...LAW_5018_PACKS,
  ...LAW_4046_PACKS,
  ...LAW_4054_PACKS,
];

export const EKONOMI_LAW_TEST_PACKS_BY_CODE: Record<string, AnayasaTestPack[]> = {
  'TEORİ': EKONOMI_TEORI_TEST_PACKS,
  '5018': LAW_5018_PACKS,
  '4046': LAW_4046_PACKS,
  '4054': LAW_4054_PACKS,
};

export const ALL_EKONOMI_QUESTIONS: Question[] = ALL_EKONOMI_TEST_PACKS.flatMap(
  (pack) => pack.questions
);
