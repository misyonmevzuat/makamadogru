import { AnayasaTestPack, Question } from '../../../types/exam';
import { KARMA_PACK_01, KARMA_PACK_02, KARMA_PACK_03, KARMA_PACK_04 } from './pack01_04';
import { KARMA_PACK_05, KARMA_PACK_06 } from './pack05_06';
import { KARMA_PACK_07, KARMA_PACK_08 } from './pack07_08';
import { KARMA_PACK_09, KARMA_PACK_10 } from './pack09_10';
import { KARMA_PACK_11, KARMA_PACK_12 } from './pack11_12';
import { KARMA_PACK_13, KARMA_PACK_14 } from './pack13_14';
import { KARMA_PACK_15, KARMA_PACK_16 } from './pack15_16';
import { KARMA_PACK_17, KARMA_PACK_18 } from './pack17_18';
import { KARMA_PACK_19, KARMA_PACK_20 } from './pack19_20';

export const ANAYASA_KARMA_TEST_PACKS: AnayasaTestPack[] = [
  KARMA_PACK_01,
  KARMA_PACK_02,
  KARMA_PACK_03,
  KARMA_PACK_04,
  KARMA_PACK_05,
  KARMA_PACK_06,
  KARMA_PACK_07,
  KARMA_PACK_08,
  KARMA_PACK_09,
  KARMA_PACK_10,
  KARMA_PACK_11,
  KARMA_PACK_12,
  KARMA_PACK_13,
  KARMA_PACK_14,
  KARMA_PACK_15,
  KARMA_PACK_16,
  KARMA_PACK_17,
  KARMA_PACK_18,
  KARMA_PACK_19,
  KARMA_PACK_20,
];

export const ALL_ANAYASA_KARMA_QUESTIONS: Question[] = ANAYASA_KARMA_TEST_PACKS.flatMap(
  (pack) => pack.questions
);
