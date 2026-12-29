import { AnayasaTestPack } from '../../../types/exam';
import { KHK_642_P01_04 } from './khk642_p01_04';
import { KHK_642_P05_08 } from './khk642_p05_08';
import { KHK_642_P09_12 } from './khk642_p09_12';
import { KHK_642_P13_16 } from './khk642_p13_16';
import { KHK_642_P17_20 } from './khk642_p17_20';

export const KHK_642_PACKS: AnayasaTestPack[] = [
  ...KHK_642_P01_04,
  ...KHK_642_P05_08,
  ...KHK_642_P09_12,
  ...KHK_642_P13_16,
  ...KHK_642_P17_20,
];
