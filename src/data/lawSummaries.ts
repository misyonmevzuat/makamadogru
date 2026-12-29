import { LAW_SUMMARIES_PART1, LawSummaryDetail } from './lawSummariesPart1';
import { LAW_SUMMARIES_PART2 } from './lawSummariesPart2';
import { LegislationPdfItem } from './legislationPdfs';

export type { LawSummaryDetail };

const ALL_LAW_SUMMARIES: Record<string, LawSummaryDetail> = {
  ...LAW_SUMMARIES_PART1,
  ...LAW_SUMMARIES_PART2,
};

export function getLawSummary(pdf: LegislationPdfItem): LawSummaryDetail {
  const existing = ALL_LAW_SUMMARIES[pdf.id];
  if (existing) return existing;

  return {
    summary: `${pdf.code} sayılı ${pdf.title} kapsamındaki temel hükümleri, görev ve yetkileri düzenler.`,
    criticalPoints: [
      `${pdf.code} sayılı mevzuatın kapsam ve amaç maddeleri sınavlarda öncelikli olarak sorulur.`,
      'İlgili kurumların kuruluş, görev, yetki ve süre hükümlerini PDF metninden kontrol edin.',
      'İdari yaptırım ve itiraz sürelerine özellikle dikkat edin.',
    ],
    detailedPoints: [
      `${pdf.code} — ${pdf.title} metnine PDF Oku butonundan tam metin olarak erişebilirsiniz.`,
    ],
  };
}
