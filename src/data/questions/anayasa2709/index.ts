import { Question, AnayasaTestPack } from '../../../types/exam';
import { PACK_01, PACK_02 } from './pack01_02';
import { PACK_03, PACK_04 } from './pack03_04';
import { PACK_05, PACK_06 } from './pack05_06';
import { PACK_07, PACK_08 } from './pack07_08';
import { PACK_09, PACK_10 } from './pack09_10';
import { PACK_11, PACK_12 } from './pack11_12';
import { PACK_13, PACK_14 } from './pack13_14';
import { PACK_15, PACK_16 } from './pack15_16';
import { PACK_17, PACK_18 } from './pack17_18';
import { PACK_19, PACK_20 } from './pack19_20';
import { PACK_21, PACK_22 } from './pack21_22';
import { PACK_23, PACK_24 } from './pack23_24';
import { PACK_25, PACK_26 } from './pack25_26';
import { PACK_27, PACK_28 } from './pack27_28';
import { PACK_29, PACK_30 } from './pack29_30';

export const ANAYASA_2709_TEST_PACKS: AnayasaTestPack[] = [
  PACK_01,
  PACK_02,
  PACK_03,
  PACK_04,
  PACK_05,
  PACK_06,
  PACK_07,
  PACK_08,
  PACK_09,
  PACK_10,
  PACK_11,
  PACK_12,
  PACK_13,
  PACK_14,
  PACK_15,
  PACK_16,
  PACK_17,
  PACK_18,
  PACK_19,
  PACK_20,
  PACK_21,
  PACK_22,
  PACK_23,
  PACK_24,
  PACK_25,
  PACK_26,
  PACK_27,
  PACK_28,
  PACK_29,
  PACK_30,
];

export const ALL_2709_QUESTIONS: Question[] = ANAYASA_2709_TEST_PACKS.flatMap(
  (pack) => pack.questions
);
