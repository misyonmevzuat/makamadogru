import { AnayasaTestPack } from '../../../types/exam';
import { KHK_233_P01_02 } from './khk233_p01_02';
import { KHK_233_P03_04 } from './khk233_p03_04';
import { KHK_233_P05_06 } from './khk233_p05_06';
import { KHK_233_P07_08 } from './khk233_p07_08';
import { KHK_233_P09_10 } from './khk233_p09_10';

export const KHK_233_PACKS: AnayasaTestPack[] = [
  ...KHK_233_P01_02,
  ...KHK_233_P03_04,
  ...KHK_233_P05_06,
  ...KHK_233_P07_08,
  ...KHK_233_P09_10,
];
