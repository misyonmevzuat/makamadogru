import { AnayasaTestPack } from '../types/exam';

export type PackDifficultyTier = 'kaymakamlik' | 'kolay';

export interface PackDifficultyStats {
  temel: number;
  orta: number;
  ileri: number;
  total: number;
  avgExplanationLength: number;
  tier: PackDifficultyTier;
  isEasyTier: boolean;
  tierLabel: string;
}

/**
 * Classifies any test pack into either 'kolay' (Kolay Seviye) or 'kaymakamlik' (Kaymakamlık / İleri Düzey).
 *
 * - For 2709 Anayasa: Tests 21–29 are the only packs containing 'Temel' level recall questions (temel > 0),
 *   whereas Tests 01–20 and Test 30 consist exclusively of 'Orta' and 'İleri' level academic questions.
 * - For all other laws: A pack is classified as 'kolay' only when 'Temel' questions outnumber 'İleri'
 *   questions, make up at least 35% of the pack, and have concise introductory justifications (<= 180 chars avg).
 *   Balanced or case-study heavy packs remain in 'kaymakamlik'.
 */
export function getPackDifficultyStats(
  pack: AnayasaTestPack,
  lawCode?: string
): PackDifficultyStats {
  const total = pack.questions.length;
  let temel = 0;
  let orta = 0;
  let ileri = 0;
  let explanationLenSum = 0;

  for (const q of pack.questions) {
    if (q.difficulty === 'Temel') temel += 1;
    else if (q.difficulty === 'Orta') orta += 1;
    else if (q.difficulty === 'İleri') ileri += 1;
    explanationLenSum += q.explanation.length;
  }

  const avgExplanationLength = total > 0 ? Math.round(explanationLenSum / total) : 0;
  const effectiveCode = lawCode ?? (pack.id.startsWith('anayasa-2709-') ? '2709' : '');

  const isEasyTier =
    effectiveCode === '2709'
      ? temel > 0
      : total > 0 && temel > ileri && temel / total >= 0.35 && avgExplanationLength <= 180;

  const tier: PackDifficultyTier = isEasyTier ? 'kolay' : 'kaymakamlik';
  const tierLabel = isEasyTier ? 'Kolay Seviye' : 'Kaymakamlık Düzeyi';

  return {
    temel,
    orta,
    ileri,
    total,
    avgExplanationLength,
    tier,
    isEasyTier,
    tierLabel,
  };
}

export function splitPacksByDifficulty(
  packs: AnayasaTestPack[],
  lawCode?: string
): {
  advancedPacks: AnayasaTestPack[];
  easyPacks: AnayasaTestPack[];
} {
  const advancedPacks: AnayasaTestPack[] = [];
  const easyPacks: AnayasaTestPack[] = [];

  for (const pack of packs) {
    if (getPackDifficultyStats(pack, lawCode).isEasyTier) {
      easyPacks.push(pack);
    } else {
      advancedPacks.push(pack);
    }
  }

  return { advancedPacks, easyPacks };
}
