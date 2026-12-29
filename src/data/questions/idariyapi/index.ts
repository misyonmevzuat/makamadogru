import { AnayasaTestPack, Question } from '../../../types/exam';
import { LAW_2575_PACKS } from './law2575';
import { LAW_2803_PACKS } from './law2803';
import { LAW_2559_PACKS } from './law2559';
import { LAW_6085_PACKS } from './law6085';
import { KHK_233_PACKS } from './khk233';
import { KHK_642_PACKS } from './khk642';
import { CBK_1_PACKS } from './cbk1';
import { CBK_2_PACKS } from './cbk2';
import { CBK_3_PACKS } from './cbk3';
import { CBK_4_PACKS } from './cbk4';
import { CBK_5_PACKS } from './cbk5';
import { CBK_6_PACKS } from './cbk6';
import { CBK_7_PACKS } from './cbk7';
import { CBK_8_PACKS } from './cbk8';
import { CBK_9_PACKS } from './cbk9';
import { CBK_10_PACKS } from './cbk10';
import { CBK_11_PACKS } from './cbk11';
import { CBK_12_PACKS } from './cbk12';
import { CBK_13_PACKS } from './cbk13';
import { CBK_14_PACKS } from './cbk14';
import { CBK_23_PACKS } from './cbk23';
import { CBK_38_PACKS } from './cbk38';
import { CBK_47_PACKS } from './cbk47';
import { CBK_49_PACKS } from './cbk49';
import { CBK_62_PACKS } from './cbk62';
import { CBK_68_PACKS } from './cbk68';

export {
  LAW_2575_PACKS,
  LAW_2803_PACKS,
  LAW_2559_PACKS,
  LAW_6085_PACKS,
  KHK_233_PACKS,
  KHK_642_PACKS,
  CBK_1_PACKS,
  CBK_2_PACKS,
  CBK_3_PACKS,
  CBK_4_PACKS,
  CBK_5_PACKS,
  CBK_6_PACKS,
  CBK_7_PACKS,
  CBK_8_PACKS,
  CBK_9_PACKS,
  CBK_10_PACKS,
  CBK_11_PACKS,
  CBK_12_PACKS,
  CBK_13_PACKS,
  CBK_14_PACKS,
  CBK_23_PACKS,
  CBK_38_PACKS,
  CBK_47_PACKS,
  CBK_49_PACKS,
  CBK_62_PACKS,
  CBK_68_PACKS,
};

export const IDARI_YAPI_LAW_TEST_PACKS_BY_CODE: Record<string, AnayasaTestPack[]> = {
  '2575': LAW_2575_PACKS,
  '2803': LAW_2803_PACKS,
  '2559': LAW_2559_PACKS,
  '6085': LAW_6085_PACKS,
  '233': KHK_233_PACKS,
  '233 KHK': KHK_233_PACKS,
  '642': KHK_642_PACKS,
  '642 KHK': KHK_642_PACKS,
  '1': CBK_1_PACKS,
  '1 CBK': CBK_1_PACKS,
  '2': CBK_2_PACKS,
  '2 CBK': CBK_2_PACKS,
  '3': CBK_3_PACKS,
  '3 CBK': CBK_3_PACKS,
  '4': CBK_4_PACKS,
  '4 CBK': CBK_4_PACKS,
  '5': CBK_5_PACKS,
  '5 CBK': CBK_5_PACKS,
  '6': CBK_6_PACKS,
  '6 CBK': CBK_6_PACKS,
  '7': CBK_7_PACKS,
  '7 CBK': CBK_7_PACKS,
  '8': CBK_8_PACKS,
  '8 CBK': CBK_8_PACKS,
  '9': CBK_9_PACKS,
  '9 CBK': CBK_9_PACKS,
  '10': CBK_10_PACKS,
  '10 CBK': CBK_10_PACKS,
  '11': CBK_11_PACKS,
  '11 CBK': CBK_11_PACKS,
  '12': CBK_12_PACKS,
  '12 CBK': CBK_12_PACKS,
  '13': CBK_13_PACKS,
  '13 CBK': CBK_13_PACKS,
  '14': CBK_14_PACKS,
  '14 CBK': CBK_14_PACKS,
  '23': CBK_23_PACKS,
  '23 CBK': CBK_23_PACKS,
  '38': CBK_38_PACKS,
  '38 CBK': CBK_38_PACKS,
  '47': CBK_47_PACKS,
  '47 CBK': CBK_47_PACKS,
  '49': CBK_49_PACKS,
  '49 CBK': CBK_49_PACKS,
  '62': CBK_62_PACKS,
  '62 CBK': CBK_62_PACKS,
  '68': CBK_68_PACKS,
  '68 CBK': CBK_68_PACKS,
};

export const ALL_IDARI_YAPI_TEST_PACKS: AnayasaTestPack[] = [
  ...LAW_2575_PACKS,
  ...LAW_2803_PACKS,
  ...LAW_2559_PACKS,
  ...LAW_6085_PACKS,
  ...KHK_233_PACKS,
  ...KHK_642_PACKS,
  ...CBK_1_PACKS,
  ...CBK_2_PACKS,
  ...CBK_3_PACKS,
  ...CBK_4_PACKS,
  ...CBK_5_PACKS,
  ...CBK_6_PACKS,
  ...CBK_7_PACKS,
  ...CBK_8_PACKS,
  ...CBK_9_PACKS,
  ...CBK_10_PACKS,
  ...CBK_11_PACKS,
  ...CBK_12_PACKS,
  ...CBK_13_PACKS,
  ...CBK_14_PACKS,
  ...CBK_23_PACKS,
  ...CBK_38_PACKS,
  ...CBK_47_PACKS,
  ...CBK_49_PACKS,
  ...CBK_62_PACKS,
  ...CBK_68_PACKS,
];

export const ALL_IDARI_YAPI_QUESTIONS: Question[] = ALL_IDARI_YAPI_TEST_PACKS.flatMap(
  (pack) => pack.questions
);
