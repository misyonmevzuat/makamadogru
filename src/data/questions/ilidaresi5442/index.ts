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

export const IL_IDARESI_5442_TEST_PACKS: AnayasaTestPack[] = [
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
];

export const ALL_5442_QUESTIONS: Question[] = IL_IDARESI_5442_TEST_PACKS.flatMap(
  (pack) => pack.questions
);
