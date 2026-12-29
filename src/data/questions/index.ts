import { AnayasaTestPack, Question, SubjectId } from '../../types/exam';
import { splitPacksByDifficulty } from '../../utils/packDifficulty';
import { GYGK_QUESTIONS } from './gygk';
import { ANAYASA_IDARE_QUESTIONS } from './anayasa_idare';
import { IDARI_MAHALLI_EKONOMI_QUESTIONS } from './idari_mahalli_ekonomi';
import { ALL_2709_QUESTIONS, ANAYASA_2709_TEST_PACKS } from './anayasa2709';
import { ALL_ANAYASA_KARMA_QUESTIONS, ANAYASA_KARMA_TEST_PACKS } from './anayasaKarma';
import { ALL_5442_QUESTIONS, IL_IDARESI_5442_TEST_PACKS } from './ilidaresi5442';
import {
  ALL_IDARE13_QUESTIONS,
  ALL_IDARE13_TEST_PACKS,
  IDARE_LAW_TEST_PACKS_BY_CODE,
} from './idare13';
import {
  ALL_MAHALLI7_QUESTIONS,
  ALL_MAHALLI7_TEST_PACKS,
  MAHALLI_LAW_TEST_PACKS_BY_CODE,
} from './mahalli7';
import {
  ALL_ANAYASA10_QUESTIONS,
  ALL_ANAYASA10_TEST_PACKS,
  ANAYASA_LAW_TEST_PACKS_BY_CODE,
} from './anayasa10';
import {
  ALL_IDARI_YAPI_QUESTIONS,
  ALL_IDARI_YAPI_TEST_PACKS,
  IDARI_YAPI_LAW_TEST_PACKS_BY_CODE,
} from './idariyapi';
import {
  ALL_DEMOKRATIKLESME_QUESTIONS,
  ALL_DEMOKRATIKLESME_TEST_PACKS,
  DEMOKRATIKLESME_KARMA_TEST_PACKS,
  DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE,
} from './demokratiklesme';
import {
  ALL_EKONOMI_QUESTIONS,
  ALL_EKONOMI_TEST_PACKS,
  EKONOMI_LAW_TEST_PACKS_BY_CODE,
} from './ekonomi';
import {
  ALL_SOSYO_EKONOMIK_QUESTIONS,
  SOSYO_EKONOMIK_TEST_PACKS,
} from './sosyoEkonomik';
import {
  ALL_INKILAP_QUESTIONS,
  INKILAP_TEST_PACKS,
} from './inkilap';
import {
  ALL_TURKCE_QUESTIONS,
  TURKCE_TEST_PACKS,
} from './turkce';
import {
  ALL_GENEL_DENEME_QUESTIONS,
  BASE_GENEL_DENEME_PACKS,
  GENEL_DENEME_PACKS,
  KITAP_DENEME_PACKS,
} from './genelDenemeler';

export {
  ANAYASA_2709_TEST_PACKS,
  ANAYASA_KARMA_TEST_PACKS,
  IL_IDARESI_5442_TEST_PACKS,
  ALL_IDARE13_TEST_PACKS,
  IDARE_LAW_TEST_PACKS_BY_CODE,
  ALL_MAHALLI7_TEST_PACKS,
  MAHALLI_LAW_TEST_PACKS_BY_CODE,
  ALL_ANAYASA10_TEST_PACKS,
  ANAYASA_LAW_TEST_PACKS_BY_CODE,
  ALL_IDARI_YAPI_TEST_PACKS,
  IDARI_YAPI_LAW_TEST_PACKS_BY_CODE,
  ALL_DEMOKRATIKLESME_TEST_PACKS,
  DEMOKRATIKLESME_KARMA_TEST_PACKS,
  DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE,
  ALL_EKONOMI_TEST_PACKS,
  EKONOMI_LAW_TEST_PACKS_BY_CODE,
  SOSYO_EKONOMIK_TEST_PACKS,
  INKILAP_TEST_PACKS,
  TURKCE_TEST_PACKS,
  BASE_GENEL_DENEME_PACKS,
  KITAP_DENEME_PACKS,
  GENEL_DENEME_PACKS,
};

export const CORE_EXAM_QUESTIONS: Question[] = [
  ...GYGK_QUESTIONS,
  ...ANAYASA_IDARE_QUESTIONS,
  ...IDARI_MAHALLI_EKONOMI_QUESTIONS,
];

export const ALL_QUESTIONS: Question[] = [
  ...CORE_EXAM_QUESTIONS,
  ...ALL_2709_QUESTIONS,
  ...ALL_ANAYASA_KARMA_QUESTIONS,
  ...ALL_5442_QUESTIONS,
  ...ALL_IDARE13_QUESTIONS,
  ...ALL_MAHALLI7_QUESTIONS,
  ...ALL_ANAYASA10_QUESTIONS,
  ...ALL_IDARI_YAPI_QUESTIONS,
  ...ALL_DEMOKRATIKLESME_QUESTIONS,
  ...ALL_EKONOMI_QUESTIONS,
  ...ALL_SOSYO_EKONOMIK_QUESTIONS,
  ...ALL_INKILAP_QUESTIONS,
  ...ALL_TURKCE_QUESTIONS,
  ...ALL_GENEL_DENEME_QUESTIONS,
];

export const QUESTION_MAP: Record<string, Question> = ALL_QUESTIONS.reduce(
  (acc, q) => {
    acc[q.id] = q;
    return acc;
  },
  {} as Record<string, Question>
);

export const SUBJECT_QUESTION_COUNTS: Record<SubjectId, number> = ALL_QUESTIONS.reduce(
  (acc, q) => {
    acc[q.subjectId] = (acc[q.subjectId] ?? 0) + 1;
    return acc;
  },
  {
    turkce: 0,
    inkilap: 0,
    sosyo_ekonomik: 0,
    demokratiklesme: 0,
    anayasa: 0,
    idare: 0,
    idari_yapi: 0,
    mahalli_idareler: 0,
    ekonomi: 0,
  } as Record<SubjectId, number>
);

export function getQuestionsForMode(
  mode: 'full' | 'gygk' | 'alan' | 'subject' | 'review',
  subjectId?: SubjectId,
  reviewQuestionIds?: string[],
  testPackId?: string
): Question[] {
  if (testPackId) {
    const packKarma = ANAYASA_KARMA_TEST_PACKS.find((p) => p.id === testPackId);
    if (packKarma) return packKarma.questions;
    const pack2709 = ANAYASA_2709_TEST_PACKS.find((p) => p.id === testPackId);
    if (pack2709) return pack2709.questions;
    const pack5442 = IL_IDARESI_5442_TEST_PACKS.find((p) => p.id === testPackId);
    if (pack5442) return pack5442.questions;
    const packIdare = ALL_IDARE13_TEST_PACKS.find((p) => p.id === testPackId);
    if (packIdare) return packIdare.questions;
    const packMahalli = ALL_MAHALLI7_TEST_PACKS.find((p) => p.id === testPackId);
    if (packMahalli) return packMahalli.questions;
    const packAnayasa10 = ALL_ANAYASA10_TEST_PACKS.find((p) => p.id === testPackId);
    if (packAnayasa10) return packAnayasa10.questions;
    const packIdariYapi = ALL_IDARI_YAPI_TEST_PACKS.find((p) => p.id === testPackId);
    if (packIdariYapi) return packIdariYapi.questions;
    const packDemokratiklesme = ALL_DEMOKRATIKLESME_TEST_PACKS.find((p) => p.id === testPackId);
    if (packDemokratiklesme) return packDemokratiklesme.questions;
    const packEkonomi = ALL_EKONOMI_TEST_PACKS.find((p) => p.id === testPackId);
    if (packEkonomi) return packEkonomi.questions;
    const packSosyo = SOSYO_EKONOMIK_TEST_PACKS.find((p) => p.id === testPackId);
    if (packSosyo) return packSosyo.questions;
    const packInkilap = INKILAP_TEST_PACKS.find((p) => p.id === testPackId);
    if (packInkilap) return packInkilap.questions;
    const packTurkce = TURKCE_TEST_PACKS.find((p) => p.id === testPackId);
    if (packTurkce) return packTurkce.questions;
    const packGenelDeneme = GENEL_DENEME_PACKS.find((p) => p.id === testPackId);
    if (packGenelDeneme) return packGenelDeneme.questions;
  }
  if (mode === 'full') {
    return CORE_EXAM_QUESTIONS;
  }
  if (mode === 'gygk') {
    return CORE_EXAM_QUESTIONS.filter((q) => q.category === 'GYGK');
  }
  if (mode === 'alan') {
    return CORE_EXAM_QUESTIONS.filter((q) => q.category === 'ALAN');
  }
  if (mode === 'subject' && subjectId) {
    return CORE_EXAM_QUESTIONS.filter((q) => q.subjectId === subjectId);
  }
  if (mode === 'review' && reviewQuestionIds) {
    return reviewQuestionIds
      .map((id) => QUESTION_MAP[id])
      .filter((q): q is Question => Boolean(q));
  }
  return CORE_EXAM_QUESTIONS;
}

const TEST_PACK_GROUPS: { lawCode: string; packs: AnayasaTestPack[] }[] = [
  { lawCode: 'anayasa-karma', packs: ANAYASA_KARMA_TEST_PACKS },
  { lawCode: '2709', packs: ANAYASA_2709_TEST_PACKS },
  { lawCode: '5442', packs: IL_IDARESI_5442_TEST_PACKS },
  ...Object.entries(IDARE_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({ lawCode, packs })),
  ...Object.entries(MAHALLI_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({ lawCode, packs })),
  ...Object.entries(ANAYASA_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({ lawCode, packs })),
  ...Object.entries(IDARI_YAPI_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({ lawCode, packs })),
  ...Object.entries(DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({
    lawCode,
    packs,
  })),
  { lawCode: 'demokratiklesme-karma', packs: DEMOKRATIKLESME_KARMA_TEST_PACKS },
  ...Object.entries(EKONOMI_LAW_TEST_PACKS_BY_CODE).map(([lawCode, packs]) => ({ lawCode, packs })),
  { lawCode: 'sosyo_ekonomik', packs: SOSYO_EKONOMIK_TEST_PACKS },
  { lawCode: 'inkilap', packs: INKILAP_TEST_PACKS },
  { lawCode: 'turkce', packs: TURKCE_TEST_PACKS },
  { lawCode: 'genel-deneme', packs: BASE_GENEL_DENEME_PACKS },
];

export function isFreePreviewPackId(testPackId: string): boolean {
  for (const group of TEST_PACK_GROUPS) {
    if (group.packs[0]?.id === testPackId) {
      return true;
    }
  }
  return false;
}

export interface NextTestPackInfo {
  nextPack: AnayasaTestPack;
  currentIndex: number;
  totalInTier: number;
}

export function getNextTestPack(testPackId: string): NextTestPackInfo | null {
  for (const group of TEST_PACK_GROUPS) {
    const rawIdx = group.packs.findIndex((p) => p.id === testPackId);
    if (rawIdx === -1) continue;

    const { advancedPacks, easyPacks } = splitPacksByDifficulty(group.packs, group.lawCode);
    const tierPacks = easyPacks.some((p) => p.id === testPackId) ? easyPacks : advancedPacks;
    const tierIdx = tierPacks.findIndex((p) => p.id === testPackId);

    if (tierIdx !== -1 && tierIdx + 1 < tierPacks.length) {
      return {
        nextPack: tierPacks[tierIdx + 1],
        currentIndex: tierIdx,
        totalInTier: tierPacks.length,
      };
    }
    return null;
  }
  return null;
}
