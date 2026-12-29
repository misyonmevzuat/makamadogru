import { LegislationPdfItem } from './legislationPdfs';

export const KITAP_COMBINED_BOOK_PDF: LegislationPdfItem = {
  id: 'deneme-kitap-tam-set',
  code: 'KİTAP SETİ',
  title: "Makama Doğru 7'li Akademik Tam Deneme Kitabı (840 Soru + Çözümler)",
  subjectId: 'anayasa',
  path: '/assets/denemeler/kaymakamlik-7li-akademik-deneme-kitabi.pdf',
  sizeLabel: '1.22 MB · 227 Sayfa',
  kind: 'Kanun',
  hasPdf: true,
};

export function getKitapDenemePdfItem(testNumber: number): LegislationPdfItem {
  const kitapIndex = Math.max(1, testNumber - 20);
  const padded = String(kitapIndex).padStart(2, '0');
  return {
    id: `deneme-kitap-pdf-${padded}`,
    code: `KİTAP DENEME ${padded}`,
    title: `Makama Doğru · Tam Deneme ${padded} (120 Soru + Çözüm)`,
    subjectId: 'anayasa',
    path: `/assets/denemeler/kaymakamlik-kitap-deneme-${padded}.pdf`,
    sizeLabel: '120 Soru · ÖSYM Formatı PDF',
    kind: 'Kanun',
    hasPdf: true,
  };
}
