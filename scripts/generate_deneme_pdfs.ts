import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import { KITAP_DENEME_PACKS } from '../src/data/questions/genelDenemeler';
import { AnayasaTestPack, Question, SubjectId } from '../src/types/exam';

const FONT_DIR = '/usr/share/fonts/truetype/liberation';
const FONTS = {
  serif: path.join(FONT_DIR, 'LiberationSerif-Regular.ttf'),
  serifBold: path.join(FONT_DIR, 'LiberationSerif-Bold.ttf'),
  serifItalic: path.join(FONT_DIR, 'LiberationSerif-Italic.ttf'),
  sans: path.join(FONT_DIR, 'LiberationSans-Regular.ttf'),
  sansBold: path.join(FONT_DIR, 'LiberationSans-Bold.ttf'),
};

const OUT_DIR = path.resolve(process.cwd(), 'public/assets/denemeler');
const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

const PAGE_W = 595.28; // A4 width pt
const PAGE_H = 841.89; // A4 height pt
const MARGIN_X = 36;
const MARGIN_TOP = 48;
const MARGIN_BOTTOM = 42;
const COL_GAP = 18;
const COL_W = (PAGE_W - MARGIN_X * 2 - COL_GAP) / 2;
const LEFT_COL_X = MARGIN_X;
const RIGHT_COL_X = MARGIN_X + COL_W + COL_GAP;
const CENTER_DIVIDER_X = MARGIN_X + COL_W + COL_GAP / 2;
const CONTENT_BOTTOM_Y = PAGE_H - MARGIN_BOTTOM;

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

function cleanMathForPdf(input: string): string {
  const convertInline = (expr: string): string => {
    let s = expr;
    // Handle nested \frac{a}{b} iteratively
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

    // Simple exponents and subscripts (Liberation fonts have ² ³ ¹ etc., not Unicode ₀-₉)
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
    .replace(/→/g, '->')
    .replace(/≈/g, '=~');
}

function registerFonts(doc: PDFKit.PDFDocument) {
  doc.registerFont('Serif', FONTS.serif);
  doc.registerFont('SerifBold', FONTS.serifBold);
  doc.registerFont('SerifItalic', FONTS.serifItalic);
  doc.registerFont('Sans', FONTS.sans);
  doc.registerFont('SansBold', FONTS.sansBold);
}

interface PageMeta {
  headerLeft: string;
  headerRight: string;
  twoColumn?: boolean;
  skipChrome?: boolean;
}

function createDocument(): {
  doc: PDFKit.PDFDocument;
  pageMeta: Map<number, PageMeta>;
  setCurrentPageMeta: (meta: PageMeta) => void;
  getCurrentPageNumber: () => number;
} {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 0,
    bufferPages: true,
    autoFirstPage: false,
    info: {
      Title: "Mülkiye Akademi · 7'li Akademik Deneme Kitabı",
      Author: 'Mülkiye Akademi',
      Subject: '2027 güncel mevzuat ve açıklanan Kaymakamlık Sınavı Kılavuzuna göre yeni dağılım baz alınarak hazırlanmıştır.',
    },
  });
  registerFonts(doc);

  const pageMeta = new Map<number, PageMeta>();
  let pageCount = 0;

  doc.on('pageAdded', () => {
    pageCount += 1;
  });

  const setCurrentPageMeta = (meta: PageMeta) => {
    if (pageCount > 0) {
      pageMeta.set(pageCount - 1, meta);
    }
  };

  const getCurrentPageNumber = () => pageCount;

  return { doc, pageMeta, setCurrentPageMeta, getCurrentPageNumber };
}

function applyPageChrome(doc: PDFKit.PDFDocument, pageMeta: Map<number, PageMeta>, bookFooterLabel: string) {
  const range = doc.bufferedPageRange();
  for (let i = range.start; i < range.start + range.count; i++) {
    doc.switchToPage(i);
    const meta = pageMeta.get(i);
    if (!meta || meta.skipChrome) continue;

    // Header strip
    doc.save();
    doc
      .font('SansBold')
      .fontSize(8.5)
      .fillColor('#0F2942')
      .text(meta.headerLeft, MARGIN_X, 21, { width: PAGE_W / 2 - MARGIN_X, lineBreak: false });
    doc
      .font('Sans')
      .fontSize(8.5)
      .fillColor('#475569')
      .text(meta.headerRight, PAGE_W / 2, 21, {
        width: PAGE_W / 2 - MARGIN_X,
        align: 'right',
        lineBreak: false,
      });
    doc
      .moveTo(MARGIN_X, 35)
      .lineTo(PAGE_W - MARGIN_X, 35)
      .lineWidth(0.75)
      .strokeColor('#0F2942')
      .stroke();

    if (meta.twoColumn) {
      doc
        .moveTo(CENTER_DIVIDER_X, MARGIN_TOP)
        .lineTo(CENTER_DIVIDER_X, CONTENT_BOTTOM_Y)
        .lineWidth(0.5)
        .strokeColor('#CBD5E1')
        .stroke();
    }

    // Footer strip
    doc
      .moveTo(MARGIN_X, PAGE_H - 30)
      .lineTo(PAGE_W - MARGIN_X, PAGE_H - 30)
      .lineWidth(0.5)
      .strokeColor('#CBD5E1')
      .stroke();
    doc
      .font('Sans')
      .fontSize(8.5)
      .fillColor('#64748B')
      .text(bookFooterLabel, MARGIN_X, PAGE_H - 23, { width: PAGE_W - MARGIN_X * 2 - 75, lineBreak: false });
    doc
      .font('SansBold')
      .fontSize(9)
      .fillColor('#0F2942')
      .text(`Sayfa ${i + 1}`, PAGE_W - MARGIN_X - 75, PAGE_H - 23, {
        width: 75,
        align: 'right',
        lineBreak: false,
      });
    doc.restore();
  }
}

function drawCoverPage(
  doc: PDFKit.PDFDocument,
  setCurrentPageMeta: (m: PageMeta) => void,
  opts: {
    seriesLabel: string;
    mainTitle: string;
    subtitle: string;
    focusSummary: string;
    examCountLabel: string;
    durationLabel: string;
    isBookVolume?: boolean;
  }
) {
  doc.addPage();
  setCurrentPageMeta({
    headerLeft: '',
    headerRight: '',
    skipChrome: true,
  });

  // Outer double academic border
  doc
    .rect(24, 24, PAGE_W - 48, PAGE_H - 48)
    .lineWidth(1.5)
    .strokeColor('#0F2942')
    .stroke();
  doc
    .rect(29, 29, PAGE_W - 58, PAGE_H - 58)
    .lineWidth(0.5)
    .strokeColor('#94A3B8')
    .stroke();

  // Top Navy Header Band
  doc.rect(29, 29, PAGE_W - 58, 134).fill('#0F2942');

  doc
    .font('SansBold')
    .fontSize(10.5)
    .fillColor('#BAE6FD')
    .text('MÜLKİYE AKADEMİ · 2027 KAYMAKAM ADAYLIĞI GİRİŞ SINAVI FORMATI', 45, 50, {
      width: PAGE_W - 90,
      align: 'center',
    });

  doc
    .font('SerifBold')
    .fontSize(23)
    .fillColor('#FFFFFF')
    .text(opts.mainTitle, 45, 76, {
      width: PAGE_W - 90,
      align: 'center',
    });

  doc
    .font('Sans')
    .fontSize(11)
    .fillColor('#E2E8F0')
    .text(opts.subtitle, 45, 120, {
      width: PAGE_W - 90,
      align: 'center',
    });

  // Booklet Metadata Strip (dynamically sized for larger font)
  let y = 176;
  doc.font('Serif').fontSize(10);
  const focusH = doc.heightOfString(opts.focusSummary, { width: PAGE_W - 116, lineGap: 1.4 });
  const metaH = Math.max(58, 29 + focusH + 10);
  doc
    .rect(45, y, PAGE_W - 90, metaH)
    .fillAndStroke('#F8FAFC', '#CBD5E1');
  doc
    .font('SansBold')
    .fontSize(10.5)
    .fillColor('#0F2942')
    .text(opts.seriesLabel, 58, y + 9, { width: PAGE_W - 116 });
  doc
    .font('Serif')
    .fontSize(10)
    .fillColor('#334155')
    .text(opts.focusSummary, 58, y + 27, { width: PAGE_W - 116, lineGap: 1.4 });

  // 2027 Curriculum & Guide Notice Banner
  y += metaH + 10;
  const noticeText =
    '2027 güncel mevzuat ve açıklanan Kaymakamlık Sınavı Kılavuzuna göre yeni dağılım baz alınarak hazırlanmıştır.';
  doc.font('SansBold').fontSize(9.5);
  const noticeH = doc.heightOfString(noticeText, { width: PAGE_W - 116, lineGap: 1.2 });
  const noticeBoxH = Math.max(26, noticeH + 12);
  doc
    .rect(45, y, PAGE_W - 90, noticeBoxH)
    .fillAndStroke('#EFF6FF', '#93C5FD');
  doc
    .font('SansBold')
    .fontSize(9.5)
    .fillColor('#0F2942')
    .text(noticeText, 58, y + 6, { width: PAGE_W - 116, align: 'center', lineGap: 1.2 });

  // Exam Specifications Table (GYGK 38 + ALAN 82 = 120)
  y += noticeBoxH + 16;
  doc
    .font('SansBold')
    .fontSize(11)
    .fillColor('#0F2942')
    .text('SINAV KONU VE SORU DAĞILIMI (ÖSYM STANDART YAPISI)', 45, y);

  y += 18;
  const rows: [string, string, string][] = [
    ['GENEL YETENEK VE GENEL KÜLTÜR (GYGK)', 'Soru Aralığı', 'Soru Sayısı'],
    ['Türkçe ve Sözel Mantık', '1 – 20', '20'],
    ['Atatürk İlkeleri ve İnkılap Tarihi', '21 – 25', '5'],
    ['Türkiye’nin Sosyo-Ekonomik Yapısı', '26 – 33', '8'],
    ['Türkiye’de Demokratikleşme ve İnsan Hakları', '34 – 38', '5'],
    ['ALAN BİLGİSİ TESTİ', 'Soru Aralığı', 'Soru Sayısı'],
    ['Anayasa Hukuku', '39 – 58', '20'],
    ['İdare Hukuku', '59 – 80', '22'],
    ['Türkiye’nin İdari Yapısı', '81 – 96', '16'],
    ['Türkiye’de Mahalli İdareler', '97 – 109', '13'],
    ['İktisat Teorisi ve Türkiye Ekonomisi', '110 – 120', '11'],
    ['TOPLAM SORU / SÜRE', opts.examCountLabel, opts.durationLabel],
  ];

  const col1W = 305;
  const col2W = 110;
  const col3W = PAGE_W - 90 - col1W - col2W;

  for (let r = 0; r < rows.length; r++) {
    const [c1, c2, c3] = rows[r];
    const isHeader = r === 0 || r === 5;
    const isTotal = r === rows.length - 1;
    const rowH = isHeader || isTotal ? 22 : 20;

    if (isHeader) {
      doc.rect(45, y, PAGE_W - 90, rowH).fill('#E2E8F0');
    } else if (isTotal) {
      doc.rect(45, y, PAGE_W - 90, rowH).fill('#0F2942');
    } else if (r % 2 === 0) {
      doc.rect(45, y, PAGE_W - 90, rowH).fill('#F8FAFC');
    }
    doc
      .rect(45, y, PAGE_W - 90, rowH)
      .lineWidth(0.5)
      .strokeColor('#CBD5E1')
      .stroke();

    const textColor = isTotal ? '#FFFFFF' : isHeader ? '#0F2942' : '#1E293B';
    const fontName = isHeader || isTotal ? 'SansBold' : 'Serif';
    const fontSize = isHeader || isTotal ? 9.2 : 9.8;

    doc.font(fontName).fontSize(fontSize).fillColor(textColor).text(c1, 53, y + 5, { width: col1W - 10 });
    doc.font(fontName).fontSize(fontSize).fillColor(textColor).text(c2, 45 + col1W, y + 5, {
      width: col2W,
      align: 'center',
    });
    doc.font(fontName).fontSize(fontSize).fillColor(textColor).text(c3, 45 + col1W + col2W, y + 5, {
      width: col3W - 8,
      align: 'right',
    });
    y += rowH;
  }

  // Candidate Rules Box (dynamically sized for larger font)
  y += 14;
  const rules = [
    '1. Bu kitapçıkta yer alan sorular 38 GYGK ve 82 Alan Bilgisi olmak üzere toplam 120 çoktan seçmeli sorudan oluşmaktadır.',
    '2. Sınav süresi 150 dakikadır. Her soru 5 seçeneklidir (A, B, C, D, E) ve yalnızca bir doğru cevabı vardır.',
    '3. Puanlama yapılırken her 4 yanlış cevap 1 doğru cevabı götürmektedir (Net = Doğru − Yanlış / 4).',
    '4. Sorular 2027 güncel mevzuat ve açıklanan Kaymakamlık Sınavı Kılavuzuna göre yeni dağılım baz alınarak hazırlanmıştır.',
    '5. Kitapçığın sonunda optik cevap anahtarı ile ayrıntılı madde/kaynak dayanaklı çözüm açıklamaları yer almaktadır.',
  ];
  doc.font('Serif').fontSize(9.5);
  const rulesTotalH = rules.reduce(
    (sum, rule) => sum + doc.heightOfString(rule, { width: PAGE_W - 114, lineGap: 1.5 }) + 3.5,
    0
  );
  const rulesBoxH = 29 + rulesTotalH + 6;
  doc
    .rect(45, y, PAGE_W - 90, rulesBoxH)
    .fillAndStroke('#FFFFFF', '#0F2942');
  doc
    .font('SansBold')
    .fontSize(10.2)
    .fillColor('#0F2942')
    .text('ADAYLARIN DİKKATİNE · SINAV KURALLARI', 57, y + 9);

  let ry = y + 27;
  for (const rule of rules) {
    doc.font('Serif').fontSize(9.5).fillColor('#334155').text(rule, 57, ry, { width: PAGE_W - 114, lineGap: 1.5 });
    ry += doc.heightOfString(rule, { width: PAGE_W - 114, lineGap: 1.5 }) + 3.5;
  }

  const rulesBottomY = y + rulesBoxH;

  // Candidate Identity Strip at bottom (for individual exam booklets or book)
  if (!opts.isBookVolume) {
    const idY = Math.max(rulesBottomY + 10, PAGE_H - 122);
    doc.rect(45, idY, PAGE_W - 90, 74).fillAndStroke('#F8FAFC', '#94A3B8');
    doc.font('SansBold').fontSize(9.2).fillColor('#0F2942').text('ADAY BİLGİLERİ VE DEĞERLENDİRME', 57, idY + 9);
    doc
      .font('Serif')
      .fontSize(10)
      .fillColor('#1E293B')
      .text('Adı Soyadı : ............................................................     Tarih : .... / .... / 202...', 57, idY + 29)
      .text('Doğru : .........   Yanlış : .........   Boş : .........   Net : .............   Süre : ......... dk', 57, idY + 49);
  } else {
    const idY = Math.max(rulesBottomY + 12, PAGE_H - 104);
    doc.rect(45, idY, PAGE_W - 90, 56).fillAndStroke('#F0F7FF', '#0F2942');
    doc
      .font('SansBold')
      .fontSize(10.2)
      .fillColor('#0F2942')
      .text('7 ADET TAM DENEME · 840 AKADEMİK SORU · CEVAP ANAHTARLARI VE ÇÖZÜMLER', 57, idY + 11, {
        width: PAGE_W - 114,
        align: 'center',
      });
    doc
      .font('SerifItalic')
      .fontSize(9.8)
      .fillColor('#334155')
      .text('Mülkiye Akademi · Kitaplaştırılmak üzere ÖSYM standart mizanpajına uygun dizilmiştir.', 57, idY + 31, {
        width: PAGE_W - 114,
        align: 'center',
      });
  }
}

function drawSectionBanner(
  doc: PDFKit.PDFDocument,
  x: number,
  y: number,
  width: number,
  title: string,
  subtitle?: string
): number {
  const h = subtitle ? 31 : 21;
  doc.rect(x, y, width, h).fill('#0F2942');
  doc
    .font('SansBold')
    .fontSize(9)
    .fillColor('#FFFFFF')
    .text(title, x + 6, y + 5, { width: width - 12 });
  if (subtitle) {
    doc
      .font('Sans')
      .fontSize(7.8)
      .fillColor('#BAE6FD')
      .text(subtitle, x + 6, y + 17.5, { width: width - 12 });
  }
  return y + h + 7;
}

function renderExamQuestionsTwoColumn(
  doc: PDFKit.PDFDocument,
  setCurrentPageMeta: (m: PageMeta) => void,
  pack: AnayasaTestPack,
  examDisplayName: string
) {
  let col: 0 | 1 = 0;
  let y = MARGIN_TOP;

  const startNewPage = () => {
    doc.addPage();
    setCurrentPageMeta({
      headerLeft: `MÜLKİYE AKADEMİ · ${examDisplayName.toUpperCase()}`,
      headerRight: 'AKADEMİK DENEME KİTAPÇIĞI (120 SORU)',
      twoColumn: true,
    });
    col = 0;
    y = MARGIN_TOP;
  };

  const advanceColumnOrPage = (neededHeight: number) => {
    if (y + neededHeight <= CONTENT_BOTTOM_Y) return;
    if (col === 0) {
      col = 1;
      y = MARGIN_TOP;
      // If a huge block still doesn't fit on a fresh column, it will flow naturally or start cleanly
    } else {
      startNewPage();
    }
  };

  startNewPage();

  let prevCategory: string | null = null;
  let prevSubject: SubjectId | null = null;

  pack.questions.forEach((q, index) => {
    const qNum = index + 1;
    const x = col === 0 ? LEFT_COL_X : RIGHT_COL_X;

    // Group Banner check
    const needCategoryBanner = prevCategory !== q.category;
    const needSubjectBanner = prevSubject !== q.subjectId;
    const bannerEst = (needCategoryBanner ? 38 : 0) + (needSubjectBanner ? 24 : 0);

    // Measure question stem + options precisely
    const stemText = `${qNum}. ${cleanMathForPdf(q.stem)}`;
    doc.font('SerifBold').fontSize(9.7);
    const stemH = doc.heightOfString(stemText, { width: COL_W, lineGap: 1.6 });

    doc.font('Serif').fontSize(9.4);
    const optHeights = q.options.map((opt, idx) => {
      const line = `${LETTERS[idx]}) ${cleanMathForPdf(opt)}`;
      return doc.heightOfString(line, { width: COL_W - 10, lineGap: 1.3 }) + 2.8;
    });
    const totalOptsH = optHeights.reduce((a, b) => a + b, 0);
    const qTotalH = stemH + 4.5 + totalOptsH + 10;

    const maxColH = CONTENT_BOTTOM_Y - MARGIN_TOP;
    const blockNeeded = Math.min(maxColH - 4, bannerEst + qTotalH);

    if (y + blockNeeded > CONTENT_BOTTOM_Y) {
      advanceColumnOrPage(blockNeeded);
    }

    const activeX = col === 0 ? LEFT_COL_X : RIGHT_COL_X;

    if (needCategoryBanner) {
      const catTitle =
        q.category === 'GYGK'
          ? 'GENEL YETENEK VE GENEL KÜLTÜR TESTİ (1–38)'
          : 'ALAN BİLGİSİ TESTİ (39–120)';
      const catSub =
        q.category === 'GYGK'
          ? 'Türkçe (20) · İnkılap Tarihi (5) · Sosyo-Ekonomik Yapı (8) · İnsan Hakları (5)'
          : 'Anayasa (20) · İdare (22) · İdari Yapı (16) · Mahalli İdareler (13) · İktisat (11)';
      y = drawSectionBanner(doc, activeX, y, COL_W, catTitle, catSub);
      prevCategory = q.category;
    }

    if (needSubjectBanner) {
      doc.rect(activeX, y, COL_W, 17).fillAndStroke('#EFF6FF', '#93C5FD');
      doc
        .font('SansBold')
        .fontSize(8.2)
        .fillColor('#0F2942')
        .text(SUBJECT_NAMES[q.subjectId], activeX + 5, y + 4, { width: COL_W - 10 });
      y += 22;
      prevSubject = q.subjectId;
    }

    // Draw Stem
    doc
      .font('SerifBold')
      .fontSize(9.7)
      .fillColor('#0F172A')
      .text(stemText, activeX, y, { width: COL_W, lineGap: 1.6 });
    y += stemH + 4;

    // Draw Options
    for (let i = 0; i < q.options.length; i++) {
      const optStr = `${LETTERS[i]}) ${cleanMathForPdf(q.options[i])}`;
      doc.font('Serif').fontSize(9.4);
      const oh = doc.heightOfString(optStr, { width: COL_W - 10, lineGap: 1.3 });
      if (y + oh > CONTENT_BOTTOM_Y) {
        // Emergency overflow guard for unusually tall stems
        if (col === 0) {
          col = 1;
          y = MARGIN_TOP;
        } else {
          startNewPage();
        }
      }
      const drawX = col === 0 ? LEFT_COL_X : RIGHT_COL_X;
      doc
        .font('Serif')
        .fontSize(9.4)
        .fillColor('#1E293B')
        .text(optStr, drawX + 6, y, { width: COL_W - 10, lineGap: 1.3 });
      y += oh + 2.8;
    }

    y += 8.5;
    // Keep track unused x var clean
    void x;
  });
}

function drawAnswerKeyBlock(
  doc: PDFKit.PDFDocument,
  x: number,
  y: number,
  width: number,
  title: string,
  questions: Question[]
): number {
  doc.rect(x, y, width, 22).fill('#0F2942');
  doc
    .font('SansBold')
    .fontSize(10)
    .fillColor('#FFFFFF')
    .text(title, x + 8, y + 5.5, { width: width - 16 });
  y += 26;

  // 6 columns of 20 items = 120 items
  const cols = 6;
  const rows = 20;
  const cellW = width / cols;
  const rowH = 16;

  for (let r = 0; r < rows; r++) {
    if (r % 2 === 0) {
      doc.rect(x, y + r * rowH, width, rowH).fill('#F8FAFC');
    }
    doc
      .rect(x, y + r * rowH, width, rowH)
      .lineWidth(0.35)
      .strokeColor('#CBD5E1')
      .stroke();

    for (let c = 0; c < cols; c++) {
      const qIdx = c * rows + r;
      if (qIdx >= questions.length) continue;
      const cellX = x + c * cellW;
      if (c > 0) {
        doc
          .moveTo(cellX, y + r * rowH)
          .lineTo(cellX, y + (r + 1) * rowH)
          .lineWidth(0.35)
          .strokeColor('#CBD5E1')
          .stroke();
      }
      const letter = LETTERS[questions[qIdx].correctIndex];
      doc
        .font('Sans')
        .fontSize(8.8)
        .fillColor('#334155')
        .text(`${String(qIdx + 1).padStart(3, ' ')}.`, cellX + 6, y + r * rowH + 3.2, {
          width: 26,
        });
      doc
        .font('SansBold')
        .fontSize(9)
        .fillColor('#0F2942')
        .text(letter, cellX + 32, y + r * rowH + 3, {
          width: cellW - 38,
          align: 'center',
        });
    }
  }

  return y + rows * rowH + 14;
}

function renderAnswerKeyPageForPack(
  doc: PDFKit.PDFDocument,
  setCurrentPageMeta: (m: PageMeta) => void,
  pack: AnayasaTestPack,
  examDisplayName: string
) {
  doc.addPage();
  setCurrentPageMeta({
    headerLeft: `MÜLKİYE AKADEMİ · ${examDisplayName.toUpperCase()}`,
    headerRight: 'CEVAP ANAHTARI',
    twoColumn: false,
  });

  let y = MARGIN_TOP + 4;
  y = drawAnswerKeyBlock(
    doc,
    MARGIN_X,
    y,
    PAGE_W - MARGIN_X * 2,
    `${examDisplayName.toUpperCase()} — 120 SORULUK OPTİK CEVAP ANAHTARI`,
    pack.questions
  );

  // Subject breakdown summary strip below key
  y += 10;
  doc
    .font('SansBold')
    .fontSize(10)
    .fillColor('#0F2942')
    .text('DERS BAZLI SORU NUMARALARI REFERANS TABLOSU', MARGIN_X, y);
  y += 17;

  const ranges: [string, string][] = [
    ['Türkçe ve Sözel Mantık', '1 – 20 (20 Soru)'],
    ['Atatürk İlkeleri ve İnkılap Tarihi', '21 – 25 (5 Soru)'],
    ['Türkiye’nin Sosyo-Ekonomik Yapısı', '26 – 33 (8 Soru)'],
    ['Demokratikleşme ve İnsan Hakları', '34 – 38 (5 Soru)'],
    ['Anayasa Hukuku', '39 – 58 (20 Soru)'],
    ['İdare Hukuku', '59 – 80 (22 Soru)'],
    ['Türkiye’nin İdari Yapısı', '81 – 96 (16 Soru)'],
    ['Türkiye’de Mahalli İdareler', '97 – 109 (13 Soru)'],
    ['İktisat Teorisi ve Türkiye Ekonomisi', '110 – 120 (11 Soru)'],
  ];

  const half = PAGE_W - MARGIN_X * 2;
  for (let i = 0; i < ranges.length; i++) {
    const ry = y + i * 20;
    if (i % 2 === 0) doc.rect(MARGIN_X, ry, half, 20).fill('#F8FAFC');
    doc.rect(MARGIN_X, ry, half, 20).lineWidth(0.35).strokeColor('#CBD5E1').stroke();
    doc.font('SerifBold').fontSize(9.5).fillColor('#1E293B').text(ranges[i][0], MARGIN_X + 8, ry + 5);
    doc
      .font('Sans')
      .fontSize(9.5)
      .fillColor('#0F2942')
      .text(ranges[i][1], MARGIN_X + half - 140, ry + 5, { width: 132, align: 'right' });
  }
}

function renderSolutionsForPack(
  doc: PDFKit.PDFDocument,
  setCurrentPageMeta: (m: PageMeta) => void,
  pack: AnayasaTestPack,
  examDisplayName: string
) {
  let col: 0 | 1 = 0;
  let y = MARGIN_TOP;

  const startNewPage = () => {
    doc.addPage();
    setCurrentPageMeta({
      headerLeft: `MÜLKİYE AKADEMİ · ${examDisplayName.toUpperCase()}`,
      headerRight: 'AYRINTILI ÇÖZÜMLER VE MEVZUAT DAYANAKLARI',
      twoColumn: true,
    });
    col = 0;
    y = MARGIN_TOP;
  };

  startNewPage();
  y = drawSectionBanner(
    doc,
    LEFT_COL_X,
    y,
    COL_W,
    `${examDisplayName.toUpperCase()} — ÇÖZÜM KİTAPÇIĞI`,
    '120 Sorunun Doğru Cevapları, Mevzuat Dayanakları ve Akademik Analizleri'
  );

  let prevSubject: SubjectId | null = null;

  pack.questions.forEach((q, idx) => {
    const qNum = idx + 1;
    const answerLetter = LETTERS[q.correctIndex];
    const headerLine = `Soru ${qNum} · Doğru Cevap: ${answerLetter}`;
    const bodyText = cleanMathForPdf(q.explanation);
    const basisText = q.legalBasis ? `Dayanak: ${cleanMathForPdf(q.legalBasis)}` : '';

    const needSubBanner = prevSubject !== q.subjectId;
    doc.font('SansBold').fontSize(9);
    const h1 = doc.heightOfString(headerLine, { width: COL_W });
    doc.font('Serif').fontSize(9);
    const h2 = doc.heightOfString(bodyText, { width: COL_W, lineGap: 1.3 });
    doc.font('SerifItalic').fontSize(8.3);
    const h3 = doc.heightOfString(basisText, { width: COL_W });

    const totalH = (needSubBanner ? 20 : 0) + h1 + h2 + h3 + 13;
    if (y + totalH > CONTENT_BOTTOM_Y) {
      if (col === 0) {
        col = 1;
        y = MARGIN_TOP;
      } else {
        startNewPage();
      }
    }

    const activeX = col === 0 ? LEFT_COL_X : RIGHT_COL_X;
    if (needSubBanner) {
      doc.rect(activeX, y, COL_W, 16).fillAndStroke('#EFF6FF', '#93C5FD');
      doc
        .font('SansBold')
        .fontSize(8)
        .fillColor('#0F2942')
        .text(SUBJECT_NAMES[q.subjectId], activeX + 5, y + 3.5, { width: COL_W - 10 });
      y += 20;
      prevSubject = q.subjectId;
    }

    doc.font('SansBold').fontSize(9).fillColor('#0F2942').text(headerLine, activeX, y, { width: COL_W });
    y += h1 + 2;
    doc
      .font('Serif')
      .fontSize(9)
      .fillColor('#1E293B')
      .text(bodyText, activeX, y, { width: COL_W, lineGap: 1.3 });
    y += h2 + 2;
    doc
      .font('SerifItalic')
      .fontSize(8.3)
      .fillColor('#475569')
      .text(basisText, activeX, y, { width: COL_W });
    y += h3 + 8;
  });
}

function writePdfToFile(doc: PDFKit.PDFDocument, filePath: string): Promise<number> {
  return new Promise((resolve, reject) => {
    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);
    doc.end();
    stream.on('finish', () => {
      const stats = fs.statSync(filePath);
      resolve(stats.size);
    });
    stream.on('error', reject);
  });
}

async function generateSingleBooklet(pack: AnayasaTestPack, indexOneBased: number): Promise<void> {
  const numStr = String(indexOneBased).padStart(2, '0');
  const displayName = `Kitap Deneme ${numStr}`;
  const outPath = path.join(OUT_DIR, `kaymakamlik-kitap-deneme-${numStr}.pdf`);

  const { doc, pageMeta, setCurrentPageMeta } = createDocument();

  drawCoverPage(doc, setCurrentPageMeta, {
    seriesLabel: `MÜLKİYE AKADEMİ · DENEME ${numStr} / 07`,
    mainTitle: `MÜLKİYE AKADEMİ DENEME ${numStr}`,
    subtitle: '38 Genel Yetenek ve Genel Kültür · 82 Alan Bilgisi · 120 Soru · 150 Dakika',
    focusSummary: pack.focusSummary,
    examCountLabel: '120 Soru',
    durationLabel: '150 Dakika',
    isBookVolume: false,
  });

  renderExamQuestionsTwoColumn(doc, setCurrentPageMeta, pack, displayName);
  renderAnswerKeyPageForPack(doc, setCurrentPageMeta, pack, displayName);
  renderSolutionsForPack(doc, setCurrentPageMeta, pack, displayName);

  applyPageChrome(
    doc,
    pageMeta,
    `Mülkiye Akademi · 2027 Güncel Mevzuat · ${displayName} Kitapçığı`
  );

  const pages = doc.bufferedPageRange().count;
  const bytes = await writePdfToFile(doc, outPath);
  console.log(`Generated ${path.basename(outPath)} -> ${pages} pages, ${(bytes / 1024).toFixed(1)} KB`);
}

async function generateCombinedBookVolume(): Promise<void> {
  const outPath = path.join(OUT_DIR, 'kaymakamlik-7li-akademik-deneme-kitabi.pdf');
  const { doc, pageMeta, setCurrentPageMeta, getCurrentPageNumber } = createDocument();

  drawCoverPage(doc, setCurrentPageMeta, {
    seriesLabel: 'BİRLEŞİK KİTAP BASKISI · 7 ADET ÖSYM PARALELİNDE TAM DENEME (840 SORU)',
    mainTitle: "MÜLKİYE AKADEMİ 7'Lİ DENEME KİTABI",
    subtitle: 'Her Biri 120 Soruluk 7 Özgün Sınav · Optik Cevap Anahtarları · Ayrıntılı Çözümler',
    focusSummary:
      'Mülkiye Akademi tarafından 2027 güncel mevzuat ve açıklanan Kaymakamlık Sınavı Kılavuzuna göre yeni dağılım baz alınarak hazırlanmıştır. (Anayasa, İYUK, DMK, 5442, 5393, 5216, 5302, CBK ve İktisat esaslı tam deneme seti.)',
    examCountLabel: '7 × 120 = 840 Soru',
    durationLabel: '7 × 150 Dk',
    isBookVolume: true,
  });

  // Reserve Page 2 for Table of Contents (filled once page numbers are known)
  doc.addPage();
  const tocPageIndex = getCurrentPageNumber() - 1;
  setCurrentPageMeta({
    headerLeft: "MÜLKİYE AKADEMİ · 7'Lİ AKADEMİK DENEME KİTABI",
    headerRight: 'İÇİNDEKİLER',
    twoColumn: false,
  });

  const tocEntries: { title: string; detail: string; page: number }[] = [];

  for (let i = 0; i < KITAP_DENEME_PACKS.length; i++) {
    const pack = KITAP_DENEME_PACKS[i];
    const numStr = String(i + 1).padStart(2, '0');
    const displayName = `Kitap Deneme ${numStr}`;
    const startPage = getCurrentPageNumber() + 1;
    renderExamQuestionsTwoColumn(doc, setCurrentPageMeta, pack, displayName);
    tocEntries.push({
      title: `${displayName} (120 Soru · 150 Dakika)`,
      detail: pack.focusSummary,
      page: startPage,
    });
  }

  // Combined Answer Keys Section
  const keysStartPage = getCurrentPageNumber() + 1;
  for (let i = 0; i < KITAP_DENEME_PACKS.length; i += 2) {
    doc.addPage();
    setCurrentPageMeta({
      headerLeft: "7'Lİ AKADEMİK DENEME KİTABI",
      headerRight: 'TOPLU CEVAP ANAHTARLARI',
      twoColumn: false,
    });
    let y = MARGIN_TOP + 2;
    const p1 = KITAP_DENEME_PACKS[i];
    y = drawAnswerKeyBlock(
      doc,
      MARGIN_X,
      y,
      PAGE_W - MARGIN_X * 2,
      `KİTAP DENEME ${String(i + 1).padStart(2, '0')} — CEVAP ANAHTARI`,
      p1.questions
    );

    if (i + 1 < KITAP_DENEME_PACKS.length) {
      const p2 = KITAP_DENEME_PACKS[i + 1];
      drawAnswerKeyBlock(
        doc,
        MARGIN_X,
        y + 12,
        PAGE_W - MARGIN_X * 2,
        `KİTAP DENEME ${String(i + 2).padStart(2, '0')} — CEVAP ANAHTARI`,
        p2.questions
      );
    }
  }
  tocEntries.push({
    title: 'Toplu Cevap Anahtarları (Deneme 01 – Deneme 07)',
    detail: '840 sorunun optik düzen cevap anahtarı tabloları',
    page: keysStartPage,
  });

  // Combined Solutions Section
  const solStartPage = getCurrentPageNumber() + 1;
  for (let i = 0; i < KITAP_DENEME_PACKS.length; i++) {
    const pack = KITAP_DENEME_PACKS[i];
    const numStr = String(i + 1).padStart(2, '0');
    renderSolutionsForPack(doc, setCurrentPageMeta, pack, `Kitap Deneme ${numStr}`);
  }
  tocEntries.push({
    title: 'Ayrıntılı Çözümler ve Mevzuat Dayanakları (Deneme 01 – 07)',
    detail: 'Her soru için akademik gerekçe ve madde atıflı çözüm rehberi',
    page: solStartPage,
  });

  // Populate TOC Page now that exact page numbers exist
  doc.switchToPage(tocPageIndex);
  let ty = MARGIN_TOP + 10;
  doc
    .font('SerifBold')
    .fontSize(18.5)
    .fillColor('#0F2942')
    .text('İÇİNDEKİLER', MARGIN_X, ty);
  ty += 28;
  doc
    .font('Serif')
    .fontSize(10.5)
    .fillColor('#475569')
    .text(
      'Bu kitapta Mülkiye Akademi tarafından 2027 güncel mevzuat ve açıklanan Kaymakamlık Sınavı Kılavuzuna göre yeni dağılım baz alınarak hazırlanmış 7 adet 120 soruluk tam deneme, optik cevap anahtarları ve ayrıntılı çözüm açıklamaları yer almaktadır.',
      MARGIN_X,
      ty,
      { width: PAGE_W - MARGIN_X * 2, lineGap: 1.4 }
    );
  ty += 42;

  for (const entry of tocEntries) {
    doc.rect(MARGIN_X, ty, PAGE_W - MARGIN_X * 2, 48).fillAndStroke('#F8FAFC', '#CBD5E1');
    doc
      .font('SansBold')
      .fontSize(11)
      .fillColor('#0F2942')
      .text(entry.title, MARGIN_X + 10, ty + 8, { width: PAGE_W - MARGIN_X * 2 - 80 });
    doc
      .font('SansBold')
      .fontSize(11)
      .fillColor('#0F2942')
      .text(`s. ${entry.page}`, PAGE_W - MARGIN_X - 65, ty + 8, { width: 55, align: 'right' });
    doc
      .font('Serif')
      .fontSize(9.2)
      .fillColor('#475569')
      .text(entry.detail, MARGIN_X + 10, ty + 26, { width: PAGE_W - MARGIN_X * 2 - 20 });
    ty += 55;
  }

  applyPageChrome(
    doc,
    pageMeta,
    "Mülkiye Akademi · 7'li Akademik Deneme Kitabı (840 Soru)"
  );

  const pages = doc.bufferedPageRange().count;
  const bytes = await writePdfToFile(doc, outPath);
  console.log(`Generated ${path.basename(outPath)} -> ${pages} pages, ${(bytes / 1024).toFixed(1)} KB`);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (let i = 0; i < KITAP_DENEME_PACKS.length; i++) {
    await generateSingleBooklet(KITAP_DENEME_PACKS[i], i + 1);
  }
  await generateCombinedBookVolume();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
