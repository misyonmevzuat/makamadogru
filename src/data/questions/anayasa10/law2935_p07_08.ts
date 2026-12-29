import { AnayasaTestPack } from '../../../types/exam';
import { qAnayasaLaw } from './helpers';

const q = (
  testNo: number,
  num: number,
  difficulty: 'Temel' | 'Orta' | 'İleri',
  stem: string,
  options: [string, string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3 | 4,
  explanation: string,
  legalBasis: string
) => qAnayasaLaw('2935', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_2935_P07_08: AnayasaTestPack[] = [
  {
    id: 'kan02935-test-07', // id matches format kanun-2935-test-07 or kan02935? Let's use kanun-2935-test-07 to be fully consistent!
    testNumber: 7,
    title: 'Test 07 · Kolluk Yetkileri, Silah Kullanma ve Ceza Hükümleri',
    articleRange: '2935 s. K. m. 23–27',
    focusSummary: 'Kolluk kuvvetlerinin silah kullanma yetkisinin sınırları ve OHAL tedbirlerine muhalefetin cezai yaptırımları.',
    durationMinutes: 25,
    questions: [
      q(7, 1, 'Temel',
        '2935 sayılı Kanun m.23 uyarınca OHAL bölgesinde kolluk kuvvetlerinin silah kullanma yetkisi hangi esaslara tabidir?',
        [
          'İstediği kişiye ateş açabilirler',
          'Polis Vazife ve Salahiyet Kanunu ile Jandarma ve Türk Ceza Kanunu’ndaki meşru müdafaa ve kanuni silah kullanma şartlarına tabidir',
          'Silah kullanımı tamamen yasaktır',
          'Sadece uyarı atışı yapılır, asla vurulmaz',
          'Askerler sivil mahkemelerde yargılanır',
        ],
        1,
        'Kolluk kuvvetleri silah kullanma yetkisini kanunlarda öngörülen meşru şartlar çerçevesinde kullanır.',
        '2935 s. Kanun m.23; PVSK'
      ),
      q(7, 2, 'Orta',
        '2935 sayılı Kanun m.25 uyarınca sokağa çıkma yasağına veya valilik emirlerine mazeretsiz uymayan kişilere verilecek cezalar nasıldır?',
        [
          'Hiçbir cezası yoktur',
          'Hapis cezası ve adli para cezası ile cezalandırılırlar',
          'Sadece para cezası verilir, hapis yoktur',
          'Doğrudan sınır dışı edilirler',
          'Vatandaşlıktan çıkarılırlar',
        ],
        1,
        'OHAL emir ve yasaklarına uymayanlar 2935 m.25 gereğince hapis ve adli para cezasıyla cezalandırılır.',
        '2935 s. Kanun m.25'
      ),
      q(7, 3, 'İleri',
        '2935 sayılı Kanun m.26 uyarınca OHAL döneminde halkı kanuni emirlere karşı gelmeye kışkırtan veya itaatsizliğe özendiren kişilerin cezai durumu nedir?',
        [
          'İfade özgürlüğü kapsamındadır',
          'Ağırlaştırılmış hapis cezaları ile cezalandırılırlar',
          'Sadece kınama cezası verilir',
          'Para cezası ödeyip serbest kalırlar',
          'Belediye seçimlerinden men edilirler',
        ],
        1,
        'Kanuni emirlere karşı itaatsizliğe kışkırtma fiilleri 2935 m.26 uyarınca ağır cezai müeyyidelere tabidir.',
        '2935 s. Kanun m.26'
      ),
      q(7, 4, 'Temel',
        '2935 sayılı Kanun m.27 uyarınca OHAL suçlarında yargılama yapmaya yetkili mahkemeler hangileridir?',
        [
          'Askeri mahkemeler',
          'Genel adliye mahkemeleri (Ağır Ceza ve Asliye Ceza Mahkemeleri)',
          'Yargıtay Ceza Genel Kurulu',
          'Anayasa Mahkemesi',
          'Valilik disiplin kurulu',
        ],
        1,
        'OHAL dönemindeki suçlar genel adliye mahkemelerinde yargılanır.',
        '2935 s. Kanun m.27'
      ),
      q(7, 5, 'Orta',
        '2935 sayılı Kanun m.24 uyarınca güvenlik güçlerinin yakalama ve gözaltı sürelerinde OHAL kanunu ve Ceza Muhakemesi Kanunu (CMK) ilişkisi nasıldır?',
        [
          'CMK hükümleri tamamen uygulanmaz',
          'CMK m.91 ve ilgili OHAL CBK / kanun hükümlerinde öngörülen gözaltı süreleri ve usulleri uygulanır',
          'Gözaltı süresi en çok 1 saattir',
          'Vali dilediği kadar gözaltında tutabilir',
          'Sadece savcı karar verir',
        ],
        1,
        'Yakalama ve gözaltı işlemleri CMK ve ilgili OHAL mevzuatı çerçevesinde yürütülür.',
        '2935 s. Kanun m.24; CMK m.91'
      ),
      q(7, 6, 'İleri',
        '2935 sayılı Kanun m.23 kapsamında kolluk güçlerinin dur ihtarına uymayan araçlara karşı ateş açma yetkisi hangi koşulda hukuka uygundur?',
        [
          'Her dur ihtarına uymayana ateş açılabilir',
          'Ölçülülük ilkesi ve dur ihtarına uymamanın niteliği gereği kaçmanın önlenmesi için son çare olarak kanuni şartlarda açılabilir',
          'Asla ateş açılamaz',
          'Sadece havaya ateş açılır',
          'Araç bombalanır',
        ],
        1,
        'Dur ihtarına uymayan araçlara karşı silah kullanımı ölçülülük ve son çare ilkelerine tabidir.',
        '2935 s. Kanun m.23; PVSK m.16'
      ),
      q(7, 7, 'Temel',
        '2935 sayılı Kanun m.25 uyarınca yayın yasaklarına ve toplatma kararlarına uymayarak basım yapanlar hakkında ne yapılır?',
        [
          'Ödüllendirilir',
          'Matbaalarına ve basılan materyallere el konulur, sorumlular hakkında adli soruşturma açılır',
          'Sadece uyarı verilir',
          'Vergileri indirilir',
          'Serbest bırakılır',
        ],
        1,
        'Yasak yayınlara ve basım kurallarına uymayanlara karşı elkoyma ve adli ceza uygulanır.',
        '2935 s. Kanun m.25'
      ),
      q(7, 8, 'Orta',
        '2935 sayılı Kanun uyarınca OHAL tedbirlerine muhalefet suçlarında teşebbüs veya azmettirme halleri cezalandırılır mı?',
        [
          'Hayır, sadece suçu işleyen cezalandırılır',
          'Evet, suçun azmettiricileri ve teşebbüs edenler de tam veya eksik cezayla cezalandırılır',
          'Sadece azmettirici cezalandırılır',
          'Teşebbüs cezasızdır',
          'Yalnızca yabancılar cezalandırılır',
        ],
        1,
        'Türk Ceza Kanunu genel hükümleri gereği bu suçlarda teşebbüs ve azmettirme de cezalandırılır.',
        '2935 s. Kanun; TCK'
      ),
      q(7, 9, 'Temel',
        '2935 sayılı Kanun m.27 uyarınca açılan davaların duruşmalarının gizli yapılmasına karar verilebilir mi?',
        [
          'Asla gizli yapılamaz',
          'Mahkeme, kamu güvenliği ve genel ahlak gereği duruşmaların gizli yapılmasına karar verebilir',
          'Sadece seyircisiz oynanır',
          'Tüm duruşmalar gizlidir',
          'Basın mensupları her zaman girebilir',
        ],
        1,
        'CMK uyarınca kamu güvenliği nedeniyle duruşmaların gizli yapılmasına karar verilebilir.',
        '2935 s. Kanun m.27; CMK'
      ),
      q(7, 10, 'İleri',
        '2935 sayılı Kanun ve TCK hükümleri çerçevesinde OHAL görevlilerine karşı işlenen suçların (örneğin görevi yaptırmamak için direnme) cezai durumu nedir?',
        [
          'Normal suçlarla aynıdır',
          'OHAL döneminde kamu görevi yürüten personele karşı işlenen suçlar için cezalar artırımlı uygulanır',
          'Suç sayılmaz',
          'Sadece disiplin cezası verilir',
          'Para cezasıyla geçiştirilir',
        ],
        1,
        'OHAL’de görev yapan kamu görevlilerine karşı direnme ve suçlar ağırlaştırılmış cezai müeyyidelere tabidir.',
        '2935 s. Kanun; TCK m.265'
      )
    ]
  },
  {
    id: 'kanun-2935-test-08',
    testNumber: 8,
    title: 'Test 08 · Yargı Denetimi, İdari İşlemler ve Anayasa m.125 İlişkisi',
    articleRange: '2935 s. K. m. 33 & Anayasa m. 125',
    focusSummary: 'OHAL valilik işlemlerine karşı yargı yolu, yürütmenin durdurulması yasağı tartışmaları ve Anayasa m.125.',
    durationMinutes: 25,
    questions: [
      q(8, 1, 'Temel',
        '2935 sayılı Kanun m.33 ve Anayasa m.125 uyarınca OHAL döneminde valilerin veya idarenin bireysel işlem ve kararlarına karşı idari yargı yolu açık mıdır?',
        [
          'Hayır, idari yargı yolu tamamen kapatılmıştır',
          'Evet, idarenin bireysel işlem ve kararlarına karşı idari yargı (İdare Mahkemeleri / Danıştay) yolu açıktır',
          'Sadece Anayasa Mahkemesine gidilir',
          'Yargı yolu sadece askerler için açıktır',
          'Vali kararları kesindir, dava açılamaz',
        ],
        1,
        'Anayasa m.125/2 ve 2935 m.33 uyarınca OHAL işlemlerine karşı idari yargı yolu açıktır.',
        'Anayasa m.125; 2935 s. Kanun m.33'
      ),
      q(8, 2, 'Orta',
        '2935 sayılı Kanun ve Anayasa m.125 uyarınca OHAL döneminde çıkarılan Cumhurbaşkanlığı Kararnamelerine karşı idari yargıda iptal davası açılabilir mi?',
        [
          'Evet, Danıştayda iptal davası açılabilir',
          'Hayır, OHAL CBK’larına karşı ne idari yargıda ne de AYM’de doğrudan iptal davası açılamaz (AYM denetimi m.148 ile yasaklanmıştır)',
          'Sadece Asliye Hukuk Mahkemesi iptal edebilir',
          'Vali iptal edebilir',
          'Avrupa İnsan Hakları Mahkemesi iptal eder',
        ],
        1,
        'OHAL CBK’larına karşı idari yargıda iptal davası açılamaz; Anayasa m.148 gereği AYM denetimi de dışlanmıştır.',
        'Anayasa m.148, 125; 2935 s. K.'
      ),
      q(8, 3, 'İleri',
        '2935 sayılı Kanun m.33 ve Anayasa m.125/6 uyarınca OHAL döneminde idari işlemler hakkında "yürütmenin durdurulması (YD)" kararı verilebilir mi?',
        [
          'Evet, her zaman yürütmenin durdurulması verilebilir',
          'Anayasa m.125/6 hükmü gereğince kanunla OHAL hallerinde yürütmenin durdurulması kararı verilebilmesi sınırlandırılabilir veya yasaklanabilir',
          'Yürütmenin durdurulması zorunludur',
          'Sadece Danıştay başkanı verebilir',
          'Valilik YD kararı verir',
        ],
        1,
        'Anayasa m.125/6 uyarınca OHAL, savaş ve seyahat hürriyeti gibi durumlarda kanunla yürütmenin durdurulması kararı verilmesi sınırlanabilir.',
        'Anayasa m.125; 2935 s. Kanun m.33'
      ),
      q(8, 4, 'Temel',
        '2935 sayılı Kanun uyarınca OHAL valisinin aldığı genel düzenleyici işlemlere (genelgelere) karşı açılan davalarda görevli merci neresidir?',
        [
          'Asliye Ceza Mahkemesi',
          'Danıştay (ilk derece mahkemesi sıfatıyla düzenleyici işlemlere karşı)',
          'Sulh Hukuk Mahkemesi',
          'Tüketici Mahkemesi',
          'İlçe Seçim Kurulu',
        ],
        1,
        'Genel düzenleyici idari işlemler ile OHAL genelgelerine karşı açılacak iptal davaları Danıştay’da görülür.',
        'Danıştay Kanunu; 2935 s. Kanun'
      ),
      q(8, 5, 'Orta',
        '2935 sayılı Kanun uyarınca OHAL döneminde vatandaşların idari mercilere yaptığı başvurulara (şikayet ve dilekçelere) idarenin yanıt verme süresi nasıldır?',
        [
          '10 yıl içinde cevap verilir',
          'Acil durumlar göz önüne alınarak hızlı bir şekilde işlem yapılır; genel idari usul kuralları işletilir',
          'Cevap verme zorunluluğu kalkmıştır',
          'Sadece sözlü cevap verilir',
          'Vali reddederse biter',
        ],
        1,
        'İdare, OHAL döneminde de hukuka bağlılık ve vatandaşın hak arama hürriyeti çerçevesinde başvuruları inceler.',
        'Anayasa m.36, 74; 2935 s. K.'
      ),
      q(8, 6, 'İleri',
        '2935 sayılı Kanun m.33 ve ilgili yargı içtihatları göz önüne alındığında, OHAL sürecinde idarenin takdir yetkisinin sınırı nedir?',
        [
          'Takdir yetkisi sınırsızdır, denetlenemez',
          'Takdir yetkisi mutlak olmayıp kamu yararı ve hizmet gerekleriyle sınırlıdır; hukuka aykırı takdir yetkisi yargı denetimine tabidir',
          'Sadece vali takdir eder',
          'Mahkemeler takdir yetkisine karışamaz',
          'Bakanlar kurulu sınırlama koyamaz',
        ],
        1,
        'İdarenin takdir yetkisi OHAL’de dahi kamu yararı ve ölçülülük ilkeleriyle sınırlıdır.',
        'Anayasa m.125; İdari Yargılama Usulü Kanunu'
      ),
      q(8, 7, 'Temel',
        '2935 sayılı Kanun m.33 kapsamında açılan idari davalarda ispat külfeti kime aittir?',
        [
          'Davacıya ve idareye (idare savunmasını hukuki gerekçeye dayandırmak zorundadır)',
          'Sadece valiliğe',
          'Hakime',
          'Cumhurbaşkanına',
          'Polis memuruna',
        ],
        0,
        'İdari yargıda idare, yaptığı işlemin hukuka uygunluğunu kanıtlamakla yükümlüdür.',
        'İYUK; Anayasa m.125'
      ),
      q(8, 8, 'Orta',
        '2935 sayılı Kanun uyarınca OHAL uygulamaları nedeniyle zarar gören kişilerin tazminat isteme hakkı var mıdır?',
        [
          'Hayır, OHAL’de zarar görenler tazminat isteyemez',
          'Evet, idarenin kusursuz sorumluluğu veya hizmet kusuru nedeniyle doğan zararların tazmini için idari yargıda tam yargı davası açılabilir',
          'Sadece askerler tazminat alır',
          'Tazminatı uluslararası mahkemeler öder',
          'Valilik doğrudan nakit öder',
        ],
        1,
        'Anayasa m.125 gereğince idare kendi eylem ve işlemlerinden doğan zararları ödemekle yükümlüdür (tam yargı davası).',
        'Anayasa m.125; 2935 s. Kanun'
      ),
      q(8, 9, 'Temel',
        '2935 sayılı Kanun uyarınca OHAL valisinin kararlarının hukuki denetiminde "yetki, şekil, sebep, konu ve maksat" unsurlarından hangisi aranır?',
        [
          'Sadece şekil unsuru aranır',
          'İdari işlemlerin tamamında olduğu gibi beş unsurun (yetki, şekil, sebep, konu, maksat) tamamı aranır',
          'Hiçbir unsura bakılmaz',
          'Sadece yetki unsuruna bakılır',
          'Maksat aranmaz',
        ],
        1,
        'OHAL işlemleri de dahil tüm idari işlemler hukuka uygunluk denetiminde 5 unsur yönünden incelenir.',
        'İdari Yargılama Usulü Kanunu; Anayasa'
      ),
      q(8, 10, 'İleri',
        '2935 sayılı Kanun ve Anayasa m.125 hükümleri birlikte değerlendirildiğinde, "idarenin her türlü eylem ve işlemlerine karşı yargı yolu açıktır" kuralının OHAL rejimindeki yansıması nasıldır?',
        [
          'Kural tamamen askıya alınır',
          'Kural geçerliliğini korur; ancak OHAL’in getirdiği zorunluluklar ve kanuni sınırlamalar çerçevesinde yargı denetiminin usulünde bazı istisnalar uygulanabilir',
          'Yargı yolu sadece ceza davalarında açılır',
          'Anayasa Mahkemesi tüm valilik kararlarını iptal eder',
          'İdare mahkemeleri kapatılır',
        ],
        1,
        'Anayasal idari yargı denetimi ilkesi OHAL’de de esastır, ancak kanuni usuli sınırlamalar (YD kısıtlaması vb.) söz konusu olabilir.',
        'Anayasa m.125; 2935 s. Kanun'
      )
    ]
  }
];
