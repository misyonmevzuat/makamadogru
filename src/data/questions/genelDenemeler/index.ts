import { AnayasaTestPack, Question } from '../../../types/exam';
import { buildDenemePack } from './helpers';
import { DENEME_01_PART1 } from './deneme01_part1';
import { DENEME_01_PART2 } from './deneme01_part2';
import { DENEME_02_PART1 } from './deneme02_part1';
import { DENEME_02_PART2 } from './deneme02_part2';
import { DENEME_03_PART1 } from './deneme03_part1';
import { DENEME_03_PART2 } from './deneme03_part2';
import { DENEME_04_PART1 } from './deneme04_part1';
import { DENEME_04_PART2 } from './deneme04_part2';
import { DENEME_05_PART1 } from './deneme05_part1';
import { DENEME_05_PART2 } from './deneme05_part2';
import { DENEME_06_PART1 } from './deneme06_part1';
import { DENEME_06_PART2 } from './deneme06_part2';
import { DENEME_07_PART1 } from './deneme07_part1';
import { DENEME_07_PART2 } from './deneme07_part2';
import { DENEME_08_PART1 } from './deneme08_part1';
import { DENEME_08_PART2 } from './deneme08_part2';
import { DENEME_09_PART1 } from './deneme09_part1';
import { DENEME_09_PART2 } from './deneme09_part2';
import { DENEME_10_PART1 } from './deneme10_part1';
import { DENEME_10_PART2 } from './deneme10_part2';
import { DENEME_11_PART1 } from './deneme11_part1';
import { DENEME_11_PART2 } from './deneme11_part2';
import { DENEME_12_PART1 } from './deneme12_part1';
import { DENEME_12_PART2 } from './deneme12_part2';
import { DENEME_13_PART1 } from './deneme13_part1';
import { DENEME_13_PART2 } from './deneme13_part2';
import { DENEME_14_PART1 } from './deneme14_part1';
import { DENEME_14_PART2 } from './deneme14_part2';
import { DENEME_15_PART1 } from './deneme15_part1';
import { DENEME_15_PART2 } from './deneme15_part2';
import { DENEME_16_PART1 } from './deneme16_part1';
import { DENEME_16_PART2 } from './deneme16_part2';
import { DENEME_17_PART1 } from './deneme17_part1';
import { DENEME_17_PART2 } from './deneme17_part2';
import { DENEME_18_PART1 } from './deneme18_part1';
import { DENEME_18_PART2 } from './deneme18_part2';
import { DENEME_19_PART1 } from './deneme19_part1';
import { DENEME_19_PART2 } from './deneme19_part2';
import { DENEME_20_PART1 } from './deneme20_part1';
import { DENEME_20_PART2 } from './deneme20_part2';
import { DENEME_21_PART1 } from './deneme21_part1';
import { DENEME_21_PART2 } from './deneme21_part2';
import { DENEME_22_PART1 } from './deneme22_part1';
import { DENEME_22_PART2 } from './deneme22_part2';
import { DENEME_23_PART1 } from './deneme23_part1';
import { DENEME_23_PART2 } from './deneme23_part2';
import { DENEME_24_PART1 } from './deneme24_part1';
import { DENEME_24_PART2 } from './deneme24_part2';
import { DENEME_25_PART1 } from './deneme25_part1';
import { DENEME_25_PART2 } from './deneme25_part2';
import { DENEME_26_PART1 } from './deneme26_part1';
import { DENEME_26_PART2 } from './deneme26_part2';
import { DENEME_27_PART1 } from './deneme27_part1';
import { DENEME_27_PART2 } from './deneme27_part2';

const DENEME_01_QUESTIONS: Question[] = [...DENEME_01_PART1, ...DENEME_01_PART2];
const DENEME_02_QUESTIONS: Question[] = [...DENEME_02_PART1, ...DENEME_02_PART2];
const DENEME_03_QUESTIONS: Question[] = [...DENEME_03_PART1, ...DENEME_03_PART2];
const DENEME_04_QUESTIONS: Question[] = [...DENEME_04_PART1, ...DENEME_04_PART2];
const DENEME_05_QUESTIONS: Question[] = [...DENEME_05_PART1, ...DENEME_05_PART2];
const DENEME_06_QUESTIONS: Question[] = [...DENEME_06_PART1, ...DENEME_06_PART2];
const DENEME_07_QUESTIONS: Question[] = [...DENEME_07_PART1, ...DENEME_07_PART2];
const DENEME_08_QUESTIONS: Question[] = [...DENEME_08_PART1, ...DENEME_08_PART2];
const DENEME_09_QUESTIONS: Question[] = [...DENEME_09_PART1, ...DENEME_09_PART2];
const DENEME_10_QUESTIONS: Question[] = [...DENEME_10_PART1, ...DENEME_10_PART2];
const DENEME_11_QUESTIONS: Question[] = [...DENEME_11_PART1, ...DENEME_11_PART2];
const DENEME_12_QUESTIONS: Question[] = [...DENEME_12_PART1, ...DENEME_12_PART2];
const DENEME_13_QUESTIONS: Question[] = [...DENEME_13_PART1, ...DENEME_13_PART2];
const DENEME_14_QUESTIONS: Question[] = [...DENEME_14_PART1, ...DENEME_14_PART2];
const DENEME_15_QUESTIONS: Question[] = [...DENEME_15_PART1, ...DENEME_15_PART2];
const DENEME_16_QUESTIONS: Question[] = [...DENEME_16_PART1, ...DENEME_16_PART2];
const DENEME_17_QUESTIONS: Question[] = [...DENEME_17_PART1, ...DENEME_17_PART2];
const DENEME_18_QUESTIONS: Question[] = [...DENEME_18_PART1, ...DENEME_18_PART2];
const DENEME_19_QUESTIONS: Question[] = [...DENEME_19_PART1, ...DENEME_19_PART2];
const DENEME_20_QUESTIONS: Question[] = [...DENEME_20_PART1, ...DENEME_20_PART2];
const DENEME_21_QUESTIONS: Question[] = [...DENEME_21_PART1, ...DENEME_21_PART2];
const DENEME_22_QUESTIONS: Question[] = [...DENEME_22_PART1, ...DENEME_22_PART2];
const DENEME_23_QUESTIONS: Question[] = [...DENEME_23_PART1, ...DENEME_23_PART2];
const DENEME_24_QUESTIONS: Question[] = [...DENEME_24_PART1, ...DENEME_24_PART2];
const DENEME_25_QUESTIONS: Question[] = [...DENEME_25_PART1, ...DENEME_25_PART2];
const DENEME_26_QUESTIONS: Question[] = [...DENEME_26_PART1, ...DENEME_26_PART2];
const DENEME_27_QUESTIONS: Question[] = [...DENEME_27_PART1, ...DENEME_27_PART2];

export const KITAP_DENEME_PACKS: AnayasaTestPack[] = [
  buildDenemePack(
    21,
    'Kitap Deneme 01',
    'ÖSYM Kaymakamlık formatı akademik baskı · Kuvvetli çeldiricili tam simülasyon (120 Soru)',
    DENEME_21_QUESTIONS
  ),
  buildDenemePack(
    22,
    'Kitap Deneme 02',
    'Güncel mevzuat, yüksek yargı içtihatları ve analitik iktisat odaklı akademik deneme (120 Soru)',
    DENEME_22_QUESTIONS
  ),
  buildDenemePack(
    23,
    'Kitap Deneme 03',
    'İdari yargı süre rejimi, mülki idare ve Slutsky–Mundell iktisat soruları (120 Soru)',
    DENEME_23_QUESTIONS
  ),
  buildDenemePack(
    24,
    'Kitap Deneme 04',
    'Anayasa m.148–159, 657 DMK/4483 ve 5393/5216 mahalli idareler akademik denemesi (120 Soru)',
    DENEME_24_QUESTIONS
  ),
  buildDenemePack(
    25,
    'Kitap Deneme 05',
    'Sözel mantık, KİK/kamulaştırma, CBK teşkilatı ve para-maliye modelleri denemesi (120 Soru)',
    DENEME_25_QUESTIONS
  ),
  buildDenemePack(
    26,
    'Kitap Deneme 06',
    'Anayasal denetim, 5442 taşra idaresi, büyükşehir maliyesi ve Phillips–Solow analizi (120 Soru)',
    DENEME_26_QUESTIONS
  ),
  buildDenemePack(
    27,
    'Kitap Deneme 07',
    'Kapanış final denemesi · Tüm derslerde ÖSYM paralelinde ileri düzey deneme (120 Soru)',
    DENEME_27_QUESTIONS
  ),
];

export const BASE_GENEL_DENEME_PACKS: AnayasaTestPack[] = [
  buildDenemePack(
    1,
    'Deneme 01',
    'ÖSYM dağılımıyla tam uyumlu 38 GYGK + 82 Alan Bilgisi özgün denemesi (120 Soru)',
    DENEME_01_QUESTIONS
  ),
  buildDenemePack(
    2,
    'Deneme 02',
    '2017–2025 mevzuat değişiklikleri ve makro-mikro analiz odaklı tam deneme (120 Soru)',
    DENEME_02_QUESTIONS
  ),
  buildDenemePack(
    3,
    'Deneme 03',
    'Anayasa, İdare Yargısı ve Mahalli İdareler ağırlıklı özgün simülasyon (120 Soru)',
    DENEME_03_QUESTIONS
  ),
  buildDenemePack(
    4,
    'Deneme 04',
    'Sözel mantık, inkılap, Türkiye sosyo-ekonomik yapısı ve alan karma denemesi (120 Soru)',
    DENEME_04_QUESTIONS
  ),
  buildDenemePack(
    5,
    'Deneme 05',
    'Yürütme, idari teşkilat, ihale-kamulaştırma ve para-maliye politikası odaklı tam deneme (120 Soru)',
    DENEME_05_QUESTIONS
  ),
  buildDenemePack(
    6,
    'Deneme 06',
    'İnsan hakları sözleşmeleri, 657 DMK ve mali mevzuat odaklı özgün deneme (120 Soru)',
    DENEME_06_QUESTIONS
  ),
  buildDenemePack(
    7,
    'Deneme 07',
    '7331 sayılı İYUK reformları, merkez-taşra idaresi ve iktisat teorisi karma denemesi (120 Soru)',
    DENEME_07_QUESTIONS
  ),
  buildDenemePack(
    8,
    'Deneme 08',
    'Büyükşehir-belediye yönetimi, yasama denetimi ve uluslararası iktisat tam denemesi (120 Soru)',
    DENEME_08_QUESTIONS
  ),
  buildDenemePack(
    9,
    'Deneme 09',
    'Yüksek yargı, kamu malları, yerel bütçe ve rekabet-sermaye piyasası karma denemesi (120 Soru)',
    DENEME_09_QUESTIONS
  ),
  buildDenemePack(
    10,
    'Deneme 10',
    'Tüm dersler genel tekrar ve ileri düzey Kaymakamlık final simülasyonu (120 Soru)',
    DENEME_10_QUESTIONS
  ),
  buildDenemePack(
    11,
    'Deneme 11',
    'Anayasa, idari yargılama, yerel yönetim ve sayısal iktisat analiz odaklı özgün deneme (120 Soru)',
    DENEME_11_QUESTIONS
  ),
  buildDenemePack(
    12,
    'Deneme 12',
    'Kamu ihale, mülki idare, sosyo-ekonomi ve para-maliye kuramları tam denemesi (120 Soru)',
    DENEME_12_QUESTIONS
  ),
  buildDenemePack(
    13,
    'Deneme 13',
    'Sözel mantık, inkılap diplomasisi, yürütme yetkileri ve rekabet-bankacılık denemesi (120 Soru)',
    DENEME_13_QUESTIONS
  ),
  buildDenemePack(
    14,
    'Deneme 14',
    'Zamanlar arası iktisat, İYUK süre rejimi ve büyükşehir-il özel idaresi tam denemesi (120 Soru)',
    DENEME_14_QUESTIONS
  ),
  buildDenemePack(
    15,
    'Deneme 15',
    'Uluslararası finans, memur disiplin hukuku ve insan hakları mevzuatı tam denemesi (120 Soru)',
    DENEME_15_QUESTIONS
  ),
  buildDenemePack(
    16,
    'Deneme 16',
    'Kamusal mallar, büyüme teorisi, 5442 taşra idaresi ve belediye meclisi denemesi (120 Soru)',
    DENEME_16_QUESTIONS
  ),
  buildDenemePack(
    17,
    'Deneme 17',
    'Tekel fiyatlaması, toplam faktör verimliliği, AYM denetimi ve 4483 soruşturma denemesi (120 Soru)',
    DENEME_17_QUESTIONS
  ),
  buildDenemePack(
    18,
    'Deneme 18',
    'Çevre ekonomisi, genişletilmiş para çarpanı, yerel maliye ve ihale-kamulaştırma denemesi (120 Soru)',
    DENEME_18_QUESTIONS
  ),
  buildDenemePack(
    19,
    'Deneme 19',
    'Belirsizlik iktisadı, açık ekonomi ikiz açıkları, DDK-MGK ve KHK/CK sınırları denemesi (120 Soru)',
    DENEME_19_QUESTIONS
  ),
  buildDenemePack(
    20,
    'Deneme 20',
    'Vergi yansıması, IS-LM politika bileşimi ve tüm alanlar ileri düzey kapanış denemesi (120 Soru)',
    DENEME_20_QUESTIONS
  ),
];

export const GENEL_DENEME_PACKS: AnayasaTestPack[] = [
  ...BASE_GENEL_DENEME_PACKS,
  ...KITAP_DENEME_PACKS,
];

export const ALL_GENEL_DENEME_QUESTIONS: Question[] = GENEL_DENEME_PACKS.flatMap(
  (pack) => pack.questions
);
