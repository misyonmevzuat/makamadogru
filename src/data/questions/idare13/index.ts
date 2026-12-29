import { AnayasaTestPack, Question } from '../../../types/exam';
import { LAW_657_PACKS } from './law657';
import { LAW_4483_PACKS } from './law4483';
import { LAW_3628_PACKS } from './law3628';
import { LAW_5176_PACKS } from './law5176';
import { LAW_4688_PACKS } from './law4688';
import { LAW_7315_PACKS } from './law7315';
import { LAW_2942_PACKS } from './law2942';
import { LAW_2886_PACKS } from './law2886';
import { LAW_4734_PACKS } from './law4734';
import { LAW_4735_PACKS } from './law4735';
import { LAW_1774_PACKS } from './law1774';
import { LAW_2860_PACKS } from './law2860';
import { LAW_5726_PACKS } from './law5726';
import { LAW_5326_PACKS } from './law5326';

export const IDARE_LAW_TEST_PACKS_BY_CODE: Record<string, AnayasaTestPack[]> = {
  '657': LAW_657_PACKS,
  '4483': LAW_4483_PACKS,
  '3628': LAW_3628_PACKS,
  '5176': LAW_5176_PACKS,
  '4688': LAW_4688_PACKS,
  '7315': LAW_7315_PACKS,
  '2942': LAW_2942_PACKS,
  '2886': LAW_2886_PACKS,
  '4734': LAW_4734_PACKS,
  '4735': LAW_4735_PACKS,
  '1774': LAW_1774_PACKS,
  '2860': LAW_2860_PACKS,
  '5726': LAW_5726_PACKS,
  '5326': LAW_5326_PACKS,
};

export const ALL_IDARE13_TEST_PACKS: AnayasaTestPack[] = Object.values(
  IDARE_LAW_TEST_PACKS_BY_CODE
).flat();

export const ALL_IDARE13_QUESTIONS: Question[] = ALL_IDARE13_TEST_PACKS.flatMap(
  (pack) => pack.questions
);
