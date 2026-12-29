import { ANAYASA_FLASHCARDS, StudyFlashcard } from '../anayasaFlashcards';
import { DEMOKRATIKLESME1_FLASHCARDS } from './demokratiklesme1';
import { DEMOKRATIKLESME2_FLASHCARDS } from './demokratiklesme2';
import { DEMOKRATIKLESME_6698_FLASHCARDS } from './demokratiklesme6698';
import { EKONOMI_4046_FLASHCARDS } from './ekonomi4046';
import { EKONOMI_4054_FLASHCARDS } from './ekonomi4054';
import { EKONOMI_5018_FLASHCARDS } from './ekonomi5018';
import { IDARE_2886_FLASHCARDS } from './idare2886';
import { IDARE_2942_FLASHCARDS } from './idare2942';
import { IDARE_4688_FLASHCARDS } from './idare4688';
import { IDARE_4734_FLASHCARDS } from './idare4734';
import { IDARE_5326_FLASHCARDS } from './idare5326';
import { IDARE_657_FLASHCARDS } from './idare657';
import { IDARE_4483_FLASHCARDS, IDARE_4735_FLASHCARDS } from './idareOther1';
import { IDARE_3628_FLASHCARDS, IDARE_5726_FLASHCARDS } from './idareOther2';
import {
  IDARE_1774_FLASHCARDS,
  IDARE_2860_FLASHCARDS,
  IDARE_5176_FLASHCARDS,
  IDARE_7315_FLASHCARDS,
} from './idareOther3';
import { IDARI_YAPI_233_FLASHCARDS } from './idariYapi233';
import { IDARI_YAPI_2559_FLASHCARDS } from './idariYapi2559';
import { IDARI_YAPI_2575_FLASHCARDS } from './idariYapi2575';
import { IDARI_YAPI_2803_FLASHCARDS } from './idariYapi2803';
import { IDARI_YAPI_5442_FLASHCARDS } from './idariYapi5442';
import { IDARI_YAPI_6085_FLASHCARDS } from './idariYapi6085';
import { IDARI_YAPI_642_FLASHCARDS } from './idariYapi642';
import { IDARI_YAPI_CBK1_FLASHCARDS } from './idariYapiCbk1';
import { IDARI_YAPI_CBK2_FLASHCARDS } from './idariYapiCbk2';
import { IDARI_YAPI_CBK4_FLASHCARDS } from './idariYapiCbk4';
import { IDARI_YAPI_CBK_SMALL1_FLASHCARDS } from './idariYapiCbkSmall1';
import { IDARI_YAPI_CBK_SMALL2_FLASHCARDS } from './idariYapiCbkSmall2';
import { IDARI_YAPI_CBK_SMALL3_FLASHCARDS } from './idariYapiCbkSmall3';
import { IDARI_YAPI_CBK_SMALL4_FLASHCARDS } from './idariYapiCbkSmall4';
import { MAHALLI_442_FLASHCARDS } from './mahalli442';
import { MAHALLI_5216_FLASHCARDS } from './mahalli5216';
import { MAHALLI_5302_FLASHCARDS } from './mahalli5302';
import { MAHALLI_5393_FLASHCARDS } from './mahalli5393';
import { MAHALLI_5779_FLASHCARDS } from './mahalli5779';
import { MAHALLI_6306_FLASHCARDS } from './mahalli6306';
import { MAHALLI_6360_FLASHCARDS } from './mahalli6360';
import { MAHALLI_3194_FLASHCARDS } from './mahalli3194';
import { MAHALLI_OTHER_FLASHCARDS } from './mahalliOther';

const RAW_ALL_FLASHCARDS: StudyFlashcard[] = [
  ...ANAYASA_FLASHCARDS,
  ...IDARE_657_FLASHCARDS,
  ...IDARE_4734_FLASHCARDS,
  ...IDARE_2942_FLASHCARDS,
  ...IDARE_2886_FLASHCARDS,
  ...IDARE_4688_FLASHCARDS,
  ...IDARE_4735_FLASHCARDS,
  ...IDARE_4483_FLASHCARDS,
  ...IDARE_3628_FLASHCARDS,
  ...IDARE_5726_FLASHCARDS,
  ...IDARE_1774_FLASHCARDS,
  ...IDARE_2860_FLASHCARDS,
  ...IDARE_5176_FLASHCARDS,
  ...IDARE_7315_FLASHCARDS,
  ...IDARE_5326_FLASHCARDS,
  ...IDARI_YAPI_5442_FLASHCARDS,
  ...IDARI_YAPI_2575_FLASHCARDS,
  ...IDARI_YAPI_6085_FLASHCARDS,
  ...IDARI_YAPI_233_FLASHCARDS,
  ...IDARI_YAPI_2803_FLASHCARDS,
  ...IDARI_YAPI_2559_FLASHCARDS,
  ...IDARI_YAPI_642_FLASHCARDS,
  ...IDARI_YAPI_CBK1_FLASHCARDS,
  ...IDARI_YAPI_CBK2_FLASHCARDS,
  ...IDARI_YAPI_CBK4_FLASHCARDS,
  ...IDARI_YAPI_CBK_SMALL1_FLASHCARDS,
  ...IDARI_YAPI_CBK_SMALL2_FLASHCARDS,
  ...IDARI_YAPI_CBK_SMALL3_FLASHCARDS,
  ...IDARI_YAPI_CBK_SMALL4_FLASHCARDS,
  ...MAHALLI_5393_FLASHCARDS,
  ...MAHALLI_5216_FLASHCARDS,
  ...MAHALLI_5302_FLASHCARDS,
  ...MAHALLI_442_FLASHCARDS,
  ...MAHALLI_6360_FLASHCARDS,
  ...MAHALLI_6306_FLASHCARDS,
  ...MAHALLI_5779_FLASHCARDS,
  ...MAHALLI_3194_FLASHCARDS,
  ...MAHALLI_OTHER_FLASHCARDS,
  ...EKONOMI_5018_FLASHCARDS,
  ...EKONOMI_4046_FLASHCARDS,
  ...EKONOMI_4054_FLASHCARDS,
  ...DEMOKRATIKLESME1_FLASHCARDS,
  ...DEMOKRATIKLESME2_FLASHCARDS,
  ...DEMOKRATIKLESME_6698_FLASHCARDS,
];

const seenCardIds = new Set<string>();
export const ALL_DEDICATED_FLASHCARDS: StudyFlashcard[] = [];
export const FLASHCARDS_BY_LAW_CODE: Record<string, StudyFlashcard[]> = {};

for (const card of RAW_ALL_FLASHCARDS) {
  if (seenCardIds.has(card.id)) continue;
  seenCardIds.add(card.id);
  ALL_DEDICATED_FLASHCARDS.push(card);
  if (!FLASHCARDS_BY_LAW_CODE[card.lawCode]) {
    FLASHCARDS_BY_LAW_CODE[card.lawCode] = [];
  }
  FLASHCARDS_BY_LAW_CODE[card.lawCode].push(card);
}

export function getDedicatedFlashcardsByLawCode(lawCode: string): StudyFlashcard[] {
  return FLASHCARDS_BY_LAW_CODE[lawCode] ?? [];
}
