import { AnayasaTestPack, Question, SubjectId } from '../types/exam';

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;
const NOTICE_2027 =
  '2027 güncel mevzuat ve açıklanan Kaymakamlık Sınavı Kılavuzuna göre yeni dağılım baz alınarak hazırlanmıştır.';

export const DEFAULT_GOOGLE_DOC_TITLE =
  "Makama Doğru - 7'li Akademik Deneme Kitabı (840 Soru)";

const SUBJECT_NAMES: Record<SubjectId, string> = {
  turkce: 'TÜRKÇE VE SÖZEL MANTIK (1–20)',
  inkilap: 'ATATÜRK İLKELERİ VE İNKILAP TARİHİ (21–25)',
  sosyo_ekonomik: 'TÜRKİYE’NİN SOSYO-EKONOMİK YAPISI (26–33)',
  demokratiklesme: 'TÜRKİYE’DE DEMOKRATİKLEŞME VE İNSAN HAKLARI (34–38)',
  anayasa: 'ANAYASA HUKUKU (39–58)',
  idare: 'İDARE HUKUKU (59–80)',
  idari_yapi: 'TÜRKİYE’NİN İDARİ YAPISI (81–96)',
  mahalli_idareler: 'TÜRKİYE’DE MAHALLİ İDARELER (97–109)',
  ekonomi: 'İKTİSAT TEORİSİ VE TÜRKİYE EKONOMİSİ (110–120)',
};

const SUP_MAP: Record<string, string> = {
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

const UNICODE_SUB_TO_ASCII: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
};

function cleanMathForDoc(input: string): string {
  const convertInline = (expr: string): string => {
    let s = expr;
    for (let pass = 0; pass < 3; pass++) {
      s = s.replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, (_, num, den) => {
        const cleanNum = num.trim();
        const cleanDen = den.trim();
        const wrapNum = /[+\-\s]/.test(cleanNum) ? `(${cleanNum})` : cleanNum;
        const wrapDen = /[+\-\s]/.test(cleanDen) ? `(${cleanDen})` : cleanDen;
        return `${wrapNum}/${wrapDen}`;
      });
    }
    s = s.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)');
    s = s.replace(/\\text\{([^{}]+)\}/g, '$1');
    s = s
      .replace(/\\varepsilon/g, 'ε')
      .replace(/\\alpha/g, 'α')
      .replace(/\\beta/g, 'β')
      .replace(/\\delta/g, 'δ')
      .replace(/\\Delta/g, 'Δ')
      .replace(/\\pi/g, 'π')
      .replace(/\\Pi/g, 'Π')
      .replace(/\\times/g, '×')
      .replace(/\\cdot/g, '·')
      .replace(/\\Rightarrow/g, '=>')
      .replace(/\\to/g, '->')
      .replace(/\\infty/g, '∞')
      .replace(/\\partial/g, '∂')
      .replace(/\\ln/g, 'ln')
      .replace(/\\min/g, 'min')
      .replace(/\\max/g, 'max')
      .replace(/\\%/g, '%');

    s = s.replace(/\^\{([^{}]+)\}/g, (_, p) =>
      p.length === 1 && SUP_MAP[p] ? SUP_MAP[p] : `^(${p})`
    );
    s = s.replace(/\^([0-9])/g, (_, d) => SUP_MAP[d] ?? `^${d}`);
    s = s.replace(/\^\*/g, '*');
    s = s.replace(/_\{([^{}]+)\}/g, (_, sub) => `_${sub}`);
    s = s.replace(/[{}]/g, '');
    return s.replace(/\s+/g, ' ').trim();
  };

  return input
    .replace(/\$([^$]+)\$/g, (_, inner) => convertInline(inner))
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (ch) => UNICODE_SUB_TO_ASCII[ch] ?? ch)
    .replace(/⇒/g, '=>')
    .replace(/→/g, '->');
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Escape text safely while converting line breaks to <br/> so multi-line stems & passages stay readable. */
function formatRichText(text: string): string {
  return escapeHtml(cleanMathForDoc(text)).replace(/\n/g, '<br/>');
}

function renderBannerTable(title: string, subtitle?: string): string {
  return `<table style="width:100%; border-collapse:collapse; margin:12pt 0 6pt 0;">
  <tr>
    <td style="background:#0F2942; border:1pt solid #0F2942; padding:6pt 10pt;">
      <p style="margin:0; font-family:Arial,sans-serif; font-size:10.5pt; font-weight:bold; color:#FFFFFF;">${escapeHtml(title)}</p>
      ${
        subtitle
          ? `<p style="margin:2pt 0 0 0; font-family:Arial,sans-serif; font-size:8.5pt; color:#BAE6FD;">${escapeHtml(subtitle)}</p>`
          : ''
      }
    </td>
  </tr>
</table>`;
}

function renderSubjectBanner(subjectTitle: string): string {
  return `<h3 style="font-family:Arial,sans-serif; font-size:9.5pt; font-weight:bold; color:#0F2942; background:#EFF6FF; border-left:3pt solid #3B82F6; border-top:0.5pt solid #BFDBFE; border-right:0.5pt solid #BFDBFE; border-bottom:0.5pt solid #BFDBFE; padding:4pt 8pt; margin:10pt 0 6pt 0;">${escapeHtml(subjectTitle)}</h3>`;
}

function renderAnswerKeyTableHtml(title: string, questions: Question[]): string {
  const cols = 6;
  const rows = 20;
  let html = `<table style="width:100%; border-collapse:collapse; margin:10pt 0 18pt 0; font-family:Arial,sans-serif; font-size:9pt;">`;
  html += `<tr><th colspan="${cols}" style="background:#0F2942; color:#FFFFFF; text-align:left; padding:7pt 10pt; border:1pt solid #0F2942; font-size:10pt; font-weight:bold;">${escapeHtml(title)}</th></tr>`;
  for (let r = 0; r < rows; r++) {
    const bg = r % 2 === 0 ? '#F8FAFC' : '#FFFFFF';
    html += `<tr>`;
    for (let c = 0; c < cols; c++) {
      const qIdx = c * rows + r;
      if (qIdx < questions.length) {
        const letter = LETTERS[questions[qIdx].correctIndex];
        html += `<td style="background:${bg}; border:0.75pt solid #CBD5E1; padding:4pt 6pt; text-align:center; width:16.66%;"><span style="color:#334155;">${qIdx + 1}.</span> <b style="color:#0F2942;">${letter}</b></td>`;
      } else {
        html += `<td style="background:${bg}; border:0.75pt solid #CBD5E1; padding:4pt 6pt;"></td>`;
      }
    }
    html += `</tr>`;
  }
  html += `</table>`;
  return html;
}

export function buildDenemeBookHtml(packs: AnayasaTestPack[]): string {
  const totalQuestions = packs.reduce((sum, p) => sum + p.questions.length, 0);
  const parts: string[] = [];

  parts.push(`<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8" />
<title>${escapeHtml(DEFAULT_GOOGLE_DOC_TITLE)}</title>
<style>
  body { font-family: Georgia, 'Times New Roman', serif; color: #1E293B; font-size: 10pt; line-height: 1.4; margin: 0; padding: 0; }
  h1 { font-family: Arial, sans-serif; color: #0F2942; font-size: 15pt; font-weight: bold; margin: 12pt 0 6pt 0; border-bottom: 1.5pt solid #0F2942; padding-bottom: 4pt; }
  h2 { font-family: Arial, sans-serif; color: #0F2942; font-size: 11.5pt; font-weight: bold; margin: 12pt 0 4pt 0; }
  h3 { font-family: Arial, sans-serif; color: #0F2942; font-size: 9.5pt; font-weight: bold; margin: 10pt 0 5pt 0; }
  p { margin: 0 0 4pt 0; }
  ul, ol { margin: 4pt 0 6pt 18pt; padding: 0; }
  li { margin: 0 0 3pt 0; }
  table { border-collapse: collapse; width: 100%; }
</style>
</head>
<body style="font-family:Georgia,'Times New Roman',serif; color:#1E293B; font-size:10pt; line-height:1.4;">`);

  // ==================== COVER PAGE ====================
  parts.push(`
<table style="width:100%; border-collapse:collapse; margin-bottom:14pt;">
  <tr>
    <td style="background:#0F2942; color:#FFFFFF; padding:28pt 18pt; text-align:center; border:2pt solid #0F2942;">
      <p style="margin:0 0 8pt 0; font-family:Arial,sans-serif; font-size:9.5pt; font-weight:bold; color:#BAE6FD;">MÜLKİYE AKADEMİ · 2027 KAYMAKAM ADAYLIĞI GİRİŞ SINAVI FORMATI</p>
      <p style="margin:0 0 8pt 0; font-family:Georgia,'Times New Roman',serif; font-size:22pt; font-weight:bold; color:#FFFFFF;">MÜLKİYE AKADEMİ 7'Lİ DENEME KİTABI</p>
      <p style="margin:0; font-family:Arial,sans-serif; font-size:10.5pt; color:#E2E8F0;">Her Biri 120 Soruluk 7 Özgün Sınav · Optik Cevap Anahtarları · Ayrıntılı Çözümler</p>
    </td>
  </tr>
</table>

<table style="width:100%; border-collapse:collapse; margin-bottom:10pt;">
  <tr>
    <td style="background:#F8FAFC; border:1pt solid #CBD5E1; padding:10pt 14pt;">
      <p style="margin:0 0 4pt 0; font-family:Arial,sans-serif; font-size:9.5pt; font-weight:bold; color:#0F2942;">BİRLEŞİK KİTAP BASKISI · ${packs.length} ADET ÖSYM PARALELİNDE TAM DENEME (${totalQuestions} SORU)</p>
      <p style="margin:0; font-size:9.8pt; color:#334155;">Makama Doğru tarafından ${escapeHtml(NOTICE_2027)} (Anayasa, İYUK, DMK, 5442, 5393, 5216, 5302, CBK ve İktisat esaslı tam deneme seti.)</p>
    </td>
  </tr>
</table>

<table style="width:100%; border-collapse:collapse; margin-bottom:14pt;">
  <tr>
    <td style="background:#EFF6FF; border:1pt solid #93C5FD; padding:9pt 12pt; text-align:center;">
      <p style="margin:0; font-family:Arial,sans-serif; font-size:9.5pt; font-weight:bold; color:#0F2942;">${escapeHtml(NOTICE_2027)}</p>
    </td>
  </tr>
</table>

<p style="font-family:Arial,sans-serif; font-size:10pt; font-weight:bold; color:#0F2942; margin:12pt 0 5pt 0;">SINAV KONU VE SORU DAĞILIMI (ÖSYM STANDART YAPISI)</p>
<table style="width:100%; border-collapse:collapse; margin-bottom:14pt; font-size:9.5pt;">
  <tr style="background:#E2E8F0; font-family:Arial,sans-serif; font-weight:bold; color:#0F2942;">
    <th style="text-align:left; border:0.75pt solid #CBD5E1; padding:5pt 8pt; width:60%;">GENEL YETENEK VE GENEL KÜLTÜR (GYGK)</th>
    <th style="text-align:center; border:0.75pt solid #CBD5E1; padding:5pt 8pt; width:22%;">Soru Aralığı</th>
    <th style="text-align:right; border:0.75pt solid #CBD5E1; padding:5pt 8pt; width:18%;">Soru Sayısı</th>
  </tr>
  <tr><td style="border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">Türkçe ve Sözel Mantık</td><td style="text-align:center; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">1 – 20</td><td style="text-align:right; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">20</td></tr>
  <tr style="background:#F8FAFC;"><td style="border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">Atatürk İlkeleri ve İnkılap Tarihi</td><td style="text-align:center; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">21 – 25</td><td style="text-align:right; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">5</td></tr>
  <tr><td style="border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">Türkiye’nin Sosyo-Ekonomik Yapısı</td><td style="text-align:center; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">26 – 33</td><td style="text-align:right; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">8</td></tr>
  <tr style="background:#F8FAFC;"><td style="border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">Türkiye’de Demokratikleşme ve İnsan Hakları</td><td style="text-align:center; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">34 – 38</td><td style="text-align:right; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">5</td></tr>
  <tr style="background:#E2E8F0; font-family:Arial,sans-serif; font-weight:bold; color:#0F2942;">
    <th style="text-align:left; border:0.75pt solid #CBD5E1; padding:5pt 8pt;">ALAN BİLGİSİ TESTİ</th>
    <th style="text-align:center; border:0.75pt solid #CBD5E1; padding:5pt 8pt;">Soru Aralığı</th>
    <th style="text-align:right; border:0.75pt solid #CBD5E1; padding:5pt 8pt;">Soru Sayısı</th>
  </tr>
  <tr><td style="border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">Anayasa Hukuku</td><td style="text-align:center; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">39 – 58</td><td style="text-align:right; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">20</td></tr>
  <tr style="background:#F8FAFC;"><td style="border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">İdare Hukuku</td><td style="text-align:center; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">59 – 80</td><td style="text-align:right; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">22</td></tr>
  <tr><td style="border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">Türkiye’nin İdari Yapısı</td><td style="text-align:center; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">81 – 96</td><td style="text-align:right; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">16</td></tr>
  <tr style="background:#F8FAFC;"><td style="border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">Türkiye’de Mahalli İdareler</td><td style="text-align:center; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">97 – 109</td><td style="text-align:right; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">13</td></tr>
  <tr><td style="border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">İktisat Teorisi ve Türkiye Ekonomisi</td><td style="text-align:center; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">110 – 120</td><td style="text-align:right; border:0.75pt solid #CBD5E1; padding:4.5pt 8pt;">11</td></tr>
  <tr style="background:#0F2942; color:#FFFFFF; font-family:Arial,sans-serif; font-weight:bold;">
    <td style="border:0.75pt solid #0F2942; padding:5.5pt 8pt;">TOPLAM SORU / SÜRE</td>
    <td style="text-align:center; border:0.75pt solid #0F2942; padding:5.5pt 8pt;">${packs.length} × 120 = ${totalQuestions} Soru</td>
    <td style="text-align:right; border:0.75pt solid #0F2942; padding:5.5pt 8pt;">${packs.length} × 150 Dk</td>
  </tr>
</table>

<table style="width:100%; border-collapse:collapse; margin-bottom:14pt;">
  <tr>
    <td style="border:1.25pt solid #0F2942; padding:10pt 14pt; background:#FFFFFF;">
      <p style="margin:0 0 5pt 0; font-family:Arial,sans-serif; font-size:9.5pt; font-weight:bold; color:#0F2942;">ADAYLARIN DİKKATİNE · SINAV KURALLARI</p>
      <ol style="margin:0 0 0 16pt; padding:0; font-size:9.5pt; color:#334155;">
        <li style="margin-bottom:3pt;">Her bir deneme 38 GYGK ve 82 Alan Bilgisi olmak üzere toplam 120 çoktan seçmeli sorudan oluşmaktadır.</li>
        <li style="margin-bottom:3pt;">Sınav süresi 150 dakikadır. Her soru 5 seçeneklidir (A, B, C, D, E) ve yalnızca bir doğru cevabı vardır.</li>
        <li style="margin-bottom:3pt;">Puanlamada her 4 yanlış cevap 1 doğru cevabı götürmektedir (Net = Doğru − Yanlış / 4).</li>
        <li style="margin-bottom:3pt;">Sorular ${escapeHtml(NOTICE_2027)}</li>
        <li style="margin-bottom:0;">Kitabın sonunda toplu optik cevap anahtarları ile ayrıntılı mevzuat dayanaklı çözüm açıklamaları yer almaktadır.</li>
      </ol>
    </td>
  </tr>
</table>

<table style="width:100%; border-collapse:collapse;">
  <tr>
    <td style="background:#F0F7FF; border:1.25pt solid #0F2942; padding:10pt 12pt; text-align:center;">
      <p style="margin:0 0 3pt 0; font-family:Arial,sans-serif; font-size:9.5pt; font-weight:bold; color:#0F2942;">${packs.length} ADET TAM DENEME · ${totalQuestions} AKADEMİK SORU · CEVAP ANAHTARLARI VE ÇÖZÜMLER</p>
      <p style="margin:0; font-size:9.2pt; font-style:italic; color:#334155;">Makama Doğru · Kitaplaştırılmak üzere ÖSYM standart mizanpajına uygun dizilmiştir.</p>
    </td>
  </tr>
</table>
`);

  // ==================== TABLE OF CONTENTS ====================
  parts.push(`<div style="page-break-before:always;"></div>`);
  parts.push(
    `<h1 style="font-family:Arial,sans-serif; color:#0F2942; font-size:16pt; font-weight:bold; margin:8pt 0 6pt 0; border-bottom:1.5pt solid #0F2942; padding-bottom:4pt;">İÇİNDEKİLER</h1>`
  );
  parts.push(
    `<p style="color:#475569; font-size:9.8pt; margin:0 0 12pt 0;">Google Dokümanlar sol menüsündeki Belge Özeti (Outline) üzerinden istediğiniz denemeye, cevap anahtarlarına ve çözümlere tek tıkla geçebilirsiniz.</p>`
  );
  parts.push(`<table style="width:100%; border-collapse:collapse; margin-bottom:10pt;">`);
  packs.forEach((pack, i) => {
    const numStr = String(i + 1).padStart(2, '0');
    parts.push(`<tr><td style="background:#F8FAFC; border:0.75pt solid #CBD5E1; border-left:3.5pt solid #0F2942; padding:7pt 10pt;">
      <p style="margin:0 0 2pt 0; font-family:Arial,sans-serif; font-size:10pt; font-weight:bold; color:#0F2942;">Kitap Deneme ${numStr} (${pack.questions.length} Soru · 150 Dakika)</p>
      <p style="margin:0; font-size:9pt; color:#475569;">${escapeHtml(pack.focusSummary)}</p>
    </td></tr>`);
  });
  parts.push(`<tr><td style="background:#F8FAFC; border:0.75pt solid #CBD5E1; border-left:3.5pt solid #0F2942; padding:7pt 10pt;">
    <p style="margin:0 0 2pt 0; font-family:Arial,sans-serif; font-size:10pt; font-weight:bold; color:#0F2942;">Toplu Cevap Anahtarları (Deneme 01 – Deneme ${String(packs.length).padStart(2, '0')})</p>
    <p style="margin:0; font-size:9pt; color:#475569;">${totalQuestions} sorunun optik düzen cevap anahtarı tabloları</p>
  </td></tr>`);
  parts.push(`<tr><td style="background:#F8FAFC; border:0.75pt solid #CBD5E1; border-left:3.5pt solid #0F2942; padding:7pt 10pt;">
    <p style="margin:0 0 2pt 0; font-family:Arial,sans-serif; font-size:10pt; font-weight:bold; color:#0F2942;">Ayrıntılı Çözümler ve Mevzuat Dayanakları (Deneme 01 – ${String(packs.length).padStart(2, '0')})</p>
    <p style="margin:0; font-size:9pt; color:#475569;">Her soru için akademik gerekçe ve madde atıflı çözüm rehberi</p>
  </td></tr>`);
  parts.push(`</table>`);

  // ==================== 7 EXAMS ====================
  packs.forEach((pack, i) => {
    const numStr = String(i + 1).padStart(2, '0');
    parts.push(`<div style="page-break-before:always;"></div>`);
    parts.push(
      `<h1 style="font-family:Arial,sans-serif; color:#0F2942; font-size:14.5pt; font-weight:bold; margin:6pt 0 8pt 0; border-bottom:1.5pt solid #0F2942; padding-bottom:4pt;">MÜLKİYE AKADEMİ · KİTAP DENEME ${numStr} (${pack.questions.length} SORU)</h1>`
    );

    let prevCategory: string | null = null;
    let prevSubject: SubjectId | null = null;

    pack.questions.forEach((q, qIdx) => {
      if (prevCategory !== q.category) {
        const catTitle =
          q.category === 'GYGK'
            ? 'GENEL YETENEK VE GENEL KÜLTÜR TESTİ (1–38)'
            : 'ALAN BİLGİSİ TESTİ (39–120)';
        const catSub =
          q.category === 'GYGK'
            ? 'Türkçe (20) · İnkılap Tarihi (5) · Sosyo-Ekonomik Yapı (8) · İnsan Hakları (5)'
            : 'Anayasa (20) · İdare (22) · İdari Yapı (16) · Mahalli İdareler (13) · İktisat (11)';
        parts.push(renderBannerTable(catTitle, catSub));
        prevCategory = q.category;
      }

      if (prevSubject !== q.subjectId) {
        parts.push(renderSubjectBanner(SUBJECT_NAMES[q.subjectId]));
        prevSubject = q.subjectId;
      }

      parts.push(
        `<p style="margin:9pt 0 3pt 0; font-family:Georgia,'Times New Roman',serif; font-size:10pt; font-weight:bold; color:#0F172A; line-height:1.38;">${qIdx + 1}. ${formatRichText(q.stem)}</p>`
      );
      q.options.forEach((opt, optIdx) => {
        const isLast = optIdx === q.options.length - 1;
        parts.push(
          `<p style="margin:1.5pt 0 ${isLast ? '7pt' : '1.5pt'} 14pt; font-family:Georgia,'Times New Roman',serif; font-size:9.8pt; color:#1E293B; line-height:1.35;"><b style="color:#0F2942;">${LETTERS[optIdx]})</b> ${formatRichText(opt)}</p>`
        );
      });
    });
  });

  // ==================== COMBINED ANSWER KEYS ====================
  parts.push(`<div style="page-break-before:always;"></div>`);
  parts.push(
    `<h1 style="font-family:Arial,sans-serif; color:#0F2942; font-size:15pt; font-weight:bold; margin:6pt 0 10pt 0; border-bottom:1.5pt solid #0F2942; padding-bottom:4pt;">TOPLU CEVAP ANAHTARLARI (DENEME 01 – ${String(packs.length).padStart(2, '0')})</h1>`
  );
  packs.forEach((pack, i) => {
    if (i > 0 && i % 2 === 0) {
      parts.push(`<div style="page-break-before:always;"></div>`);
    }
    const numStr = String(i + 1).padStart(2, '0');
    parts.push(
      renderAnswerKeyTableHtml(
        `KİTAP DENEME ${numStr} — ${pack.questions.length} SORULUK OPTİK CEVAP ANAHTARI`,
        pack.questions
      )
    );
  });

  // ==================== DETAILED SOLUTIONS ====================
  parts.push(`<div style="page-break-before:always;"></div>`);
  parts.push(
    `<h1 style="font-family:Arial,sans-serif; color:#0F2942; font-size:15pt; font-weight:bold; margin:6pt 0 8pt 0; border-bottom:1.5pt solid #0F2942; padding-bottom:4pt;">AYRINTILI ÇÖZÜMLER VE MEVZUAT DAYANAKLARI</h1>`
  );
  packs.forEach((pack, i) => {
    const numStr = String(i + 1).padStart(2, '0');
    if (i > 0) parts.push(`<div style="page-break-before:always;"></div>`);
    parts.push(
      renderBannerTable(
        `KİTAP DENEME ${numStr} — ÇÖZÜM KİTAPÇIĞI`,
        `${pack.questions.length} Sorunun Doğru Cevapları, Mevzuat Dayanakları ve Akademik Analizleri`
      )
    );

    let prevSubject: SubjectId | null = null;
    pack.questions.forEach((q, qIdx) => {
      if (prevSubject !== q.subjectId) {
        parts.push(renderSubjectBanner(SUBJECT_NAMES[q.subjectId]));
        prevSubject = q.subjectId;
      }
      const letter = LETTERS[q.correctIndex];
      parts.push(
        `<p style="margin:6pt 0 1.5pt 0; font-family:Arial,sans-serif; font-size:9.6pt; font-weight:bold; color:#0F2942;">Soru ${qIdx + 1} · Doğru Cevap: ${letter}</p>`
      );
      parts.push(
        `<p style="margin:0 0 ${q.legalBasis ? '1.5pt' : '5pt'} 0; font-family:Georgia,'Times New Roman',serif; font-size:9.5pt; color:#1E293B; line-height:1.35;">${formatRichText(q.explanation)}</p>`
      );
      if (q.legalBasis) {
        parts.push(
          `<p style="margin:0 0 5pt 0; font-family:Georgia,'Times New Roman',serif; font-size:8.8pt; font-style:italic; color:#475569;"><b>Dayanak:</b> ${formatRichText(q.legalBasis)}</p>`
        );
      }
    });
  });

  parts.push(`</body></html>`);
  return parts.join('\n');
}

export class GoogleAuthExpiredError extends Error {
  constructor() {
    super('Google oturum süresi doldu. Lütfen tekrar izin verip deneyin.');
    this.name = 'GoogleAuthExpiredError';
  }
}

export class GoogleDriveApiDisabledError extends Error {
  activationUrl: string;
  constructor(activationUrl: string) {
    super(
      'Google Drive API bu Google Cloud projesinde henüz etkinleştirilmemiş. Aşağıdaki bağlantıdan Google Drive API’yi etkinleştirip 1 dakika bekledikten sonra tekrar deneyin.'
    );
    this.name = 'GoogleDriveApiDisabledError';
    this.activationUrl = activationUrl;
  }
}

export interface CreatedGoogleDoc {
  id: string;
  name: string;
  webViewLink: string;
}

export async function createFormattedGoogleDocFromHtml(
  accessToken: string,
  packs: AnayasaTestPack[],
  title: string,
  onProgress?: (label: string, percent: number) => void
): Promise<CreatedGoogleDoc> {
  const cleanTitle = title.trim() || DEFAULT_GOOGLE_DOC_TITLE;

  onProgress?.('Biçimlendirilmiş HTML kitapçık hazırlanıyor…', 25);
  const htmlContent = buildDenemeBookHtml(packs);

  const boundary = `mulkiye_gdocs_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  const metadata = JSON.stringify({
    name: cleanTitle,
    mimeType: 'application/vnd.google-apps.document',
  });

  const multipartBody = new Blob(
    [
      `--${boundary}\r\n`,
      `Content-Type: application/json; charset=UTF-8\r\n\r\n`,
      metadata,
      `\r\n--${boundary}\r\n`,
      `Content-Type: text/html; charset=UTF-8\r\n\r\n`,
      htmlContent,
      `\r\n--${boundary}--`,
    ],
    { type: `multipart/related; boundary=${boundary}` }
  );

  onProgress?.("Google Drive'a yüklenip Google Dokümanı'na dönüştürülüyor…", 65);

  const response = await fetch(
    'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': `multipart/related; boundary=${boundary}`,
      },
      body: multipartBody,
    }
  );

  if (response.status === 401) {
    throw new GoogleAuthExpiredError();
  }

  if (!response.ok) {
    const rawText = await response.text().catch(() => '');
    try {
      const parsed = JSON.parse(rawText) as {
        error?: {
          message?: string;
          details?: Array<{ metadata?: { activationUrl?: string }; reason?: string }>;
        };
      };
      const apiMsg = parsed?.error?.message ?? '';
      const activationUrl =
        parsed?.error?.details?.find((d) => d.metadata?.activationUrl)?.metadata
          ?.activationUrl ||
        apiMsg.match(/https:\/\/console\.(?:developers|cloud)\.google\.com[^\s"]+/i)?.[0];

      if (
        response.status === 403 &&
        (activationUrl || /has not been used in project|is disabled/i.test(apiMsg))
      ) {
        throw new GoogleDriveApiDisabledError(
          activationUrl ||
            'https://console.cloud.google.com/apis/library/drive.googleapis.com'
        );
      }

      if (apiMsg) {
        throw new Error(`Google Drive yüklemesi başarısız oldu (${response.status}): ${apiMsg}`);
      }
    } catch (parseErr) {
      if (parseErr instanceof GoogleDriveApiDisabledError) throw parseErr;
      if (parseErr instanceof Error && parseErr.message.startsWith('Google Drive yüklemesi')) {
        throw parseErr;
      }
    }

    throw new Error(
      rawText
        ? `Google Drive yüklemesi başarısız oldu (${response.status}). Lütfen tekrar deneyin.`
        : `Google Drive yüklemesi başarısız oldu (HTTP ${response.status}).`
    );
  }

  const data = (await response.json()) as {
    id: string;
    name?: string;
    webViewLink?: string;
  };

  onProgress?.('Tamamlandı', 100);

  return {
    id: data.id,
    name: data.name || cleanTitle,
    webViewLink: data.webViewLink || `https://docs.google.com/document/d/${data.id}/edit`,
  };
}
