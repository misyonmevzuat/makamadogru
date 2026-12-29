import { AnayasaTestPack } from '../../../types/exam';
import { LAW_584_PACKS } from './law584';
import { LAW_6216_PACKS } from './law6216';
import { LAW_3376_PACKS } from './law3376';
import { LAW_2839_PACKS } from './law2839';
import { LAW_2820_PACKS } from './law2820';
import { LAW_6271_PACKS } from './law6271';
import { LAW_7062_PACKS } from './law7062';
import { LAW_2935_PACKS } from './law2935';
import { LAW_5901_PACKS } from './law5901';
import { LAW_2893_PACKS } from './law2893';

export const ANAYASA_LAW_TEST_PACKS_BY_CODE: Record<string, AnayasaTestPack[]> = {
  '584': LAW_584_PACKS,
  '6216': LAW_6216_PACKS,
  '3376': LAW_3376_PACKS,
  '2839': LAW_2839_PACKS,
  '2820': LAW_2820_PACKS,
  '6271': LAW_6271_PACKS,
  '7062': LAW_7062_PACKS,
  '2935': LAW_2935_PACKS,
  '5901': LAW_5901_PACKS,
  '2893': LAW_2893_PACKS,
};

export const ALL_ANAYASA10_TEST_PACKS: AnayasaTestPack[] = [
  ...LAW_584_PACKS,
  ...LAW_6216_PACKS,
  ...LAW_3376_PACKS,
  ...LAW_2839_PACKS,
  ...LAW_2820_PACKS,
  ...LAW_6271_PACKS,
  ...LAW_7062_PACKS,
  ...LAW_2935_PACKS,
  ...LAW_5901_PACKS,
  ...LAW_2893_PACKS,
];

export const ALL_ANAYASA10_QUESTIONS = ALL_ANAYASA10_TEST_PACKS.flatMap(pack => pack.questions);
