import { AnayasaTestPack } from '../../../types/exam';
import { q2709 } from './helpers';

export const PACK_21: AnayasaTestPack = {
  id: 'anayasa-2709-test-21',
  testNumber: 21,
  title: 'Test 21 · Yasama Dokunulmazlığı, Sorumluluğu ve TBMM Çalışma Düzeni',
  articleRange: '2709 s. Anayasa m. 81–96',
  focusSummary: 'Milletvekili Andı, Yasama Sorumluluğu (Mutlak ve Süresiz Bağışıklık), Yasama Dokunulmazlığı (Kaldırılması ve Meclis Kararının İptali), Parti Kapatma Sonuçları, TBMM İçtüzüğü, Toplantı ve Karar Yeter Sayıları.',
  durationMinutes: 25,
  questions: [
    q2709(21, 1, 'Temel',
      '1982 Anayasası m.81 uyarınca milletvekilleri TBMM kürsüsünde görevlerine başlarken hangi metni okuyarak andiçerler?',
      [
        'Cumhurbaşkanlığı Kararnamesi ile belirlenen sadakat metnini',
        'Anayasa’da şekli metni aynen yer alan Asli Andç içme metnini',
        'TBMM İçtüzüğü’nde yer alan Meclis Başkanlığı ant metnini',
        'Danıştay Kanunu’nda öngörülen hukuka bağlılık metnini',
        'Siyasi Partiler Kanunu’nda yazılı parti programına sadakat metnini'
      ],
      1,
      'Anayasa m.81 gereğince milletvekilleri, TBMM’de görevlerine başlarken Anayasa’da kelimesi kelimesine metni yer alan Asli Andı (Devletin varlığı ve bağımsızlığı, vatanın ve milletin bölünmez bütünlüğü vb.) okuyarak andiçerler.',
      '2709 s. Anayasa m. 81'
    ),
    q2709(21, 2, 'Orta',
      '1982 Anayasası m.83 kapsamında "Yasama Sorumluluğu" (Mutlak ve Süresiz Bağışıklık) ile ilgili aşağıdakilerden hangisi doğrudur?',
      [
        'Milletvekillerinin Meclisteki oy, düşünce ve açıklamalarından ve bunları Meclis dışında tekrarlamalarından dolayı sorumsuzluğu kapsar',
        'Milletvekillerinin Meclis çalışmalarındaki oy, düşünce ve açıklamalarından ve bunları Meclis dışında tekrarlamalarından dolayı süresiz ve kaldırılamaz bir hukuki/cezai bağışıklık sağlar',
        'Milletvekillerinin görev süresi boyunca işledikleri tüm kabahatleri kapsar ancak ağır cezalı suçları kapsamaz',
        'Meclis üye tam sayısının salt çoğunluğunun kararı ile kaldırılabilecek nitelikte geçici bir dokunulmazlık türüdür',
        'Yalnızca bütçe görüşmelerinde ifade edilen eleştirileri korur, kanun tekliflerindeki beyanları kapsamaz'
      ],
      1,
      'Anayasa m.83/1’e göre milletvekilleri, Meclis çalışmalarındaki oy, düşünce ve açıklamalarından, bunları Mecliste tekrarlamaktan veya meclis dışına yaymaktan sorumlu tutulamazlar; bu mutlak ve süresiz bir sorumsuzluktur (kaldırılamaz).',
      '2709 s. Anayasa m. 83/1'
    ),
    q2709(21, 3, 'Orta',
      '1982 Anayasası m.83/2’ye göre yasama dokunulmazlığı (geçici sorumsuzluk/dokunulmazlık) ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?',
      [
        'Seçimden önce veya sonra suç işlediği öne sürülen bir milletvekili, Meclis kararı olmadıkça tutulamaz, sorguya çekilemez, tutuklanamaz ve yargılanamaz',
        'Ağır cezası gerektiren suçüstü hali ve seçimden önce soruşturulmasına başlanılmış olmak kaydıyla Anayasa m.14’teki durumlar yasama dokunulmazlığının istisnasıdır',
        'Yasama dokunulmazlığı milletvekilinin şahsi dokunulmazlığı olmayıp meclisin şahsiyetini ve yasama faaliyetinin sürekliliğini korumayı amaçlar',
        'Yasama dokunulmazlığı TBMM kararıyla kaldırıldığı takdirde, milletvekilinin milletvekilliği sıfatı da kendiliğinden düşer',
        'Türkiye Cumhuriyeti Anayasası’nın başlangıcındaki temel ilkelere aykırı eylemler dokunulmazlık kapsamı dışındadır'
      ],
      3,
      'Yasama dokunulmazlığının TBMM kararıyla kaldırılması milletvekilinin sıfatını düşürmez; sadece o milletvekilinin yargılanmasına izin verilmiş olur. Milletvekilliğinin düşmesi m.84’te sayılan hallerde söz konusudur.',
      '2709 s. Anayasa m. 83, 84'
    ),
    q2709(21, 4, 'İleri',
      '1982 Anayasası m.85 uyarınca yasama dokunulmazlığının kaldırılmasına veya üyeliğin düşmesine dair TBMM kararlarına karşı Anayasa Mahkemesine iptal başvurusu hangi şartlarda ve süre içinde yapılabilir?',
      [
        'Herhangi bir vatandaş kararın Resmî Gazete’de yayımından itibaren 60 gün içinde başvurabilir',
        'Meclis kararının alındığı tarihten itibaren 7 gün içinde, ilgili milletvekili veya bir diğer milletvekili, karar tarihinden başlayarak 7 gün içinde iptal istemiyle Anayasa Mahkemesine başvurabilir',
        'Cumhurbaşkanı kararın Resmî Gazete’de yayımından sonra 10 gün içinde doğrudan iptal davası açabilir',
        'Yargıtay Cumhuriyet Başsavcısı kararın kesinleşmesinden itibaren 30 gün içinde başvurabilir',
        'İptal davası açılamaz; TBMM kararları yargı denetimi dışındadır'
      ],
      1,
      'Anayasa m.85 gereğince dokunulmazlığın kaldırılması veya üyeliğin düşmesi kararına karşı, ilgili milletvekili veya bir diğer milletvekili, karar tarihinden başlayarak yedi (7) gün içinde Anayasa Mahkemesine iptal başvurusunda bulunabilir; AYM 15 gün içinde karar verir.',
      '2709 s. Anayasa m. 85'
    ),
    q2709(21, 5, 'Orta',
      '1982 Anayasası m.84 uyarınca milletvekilliğinin "kendiliğinden düşmesi" hangi durumda gerçekleşir?',
      [
        'Kesin hüküm giyme veya kısıtlanma halinin Meclise bildirilmesi',
        'Meclis çalışmalarına özürsüz veya izinsiz olarak bir ay içinde toplam beş birleşim günü katılmama',
        'Bakan veya Cumhurbaşkanı yardımcısı olarak atanma',
        'Partisinden istifa etme',
        'Milletvekilinin yerel seçimlerde belediye başkanlığına aday olması'
      ],
      2,
      'Anayasa m.106/4 ve m.84 gereğince Cumhurbaşkanı yardımcısı veya bakan olarak atanan milletvekillerinin TBMM üyeliği kendiliğinden sona erer. Kesin hüküm giyme veya kısıtlanmada kararın Genel Kurula bildirilmesiyle üyelik düşer; devamsızlık ve bağdaşmazlıkta ısrarda ise TBMM kararı aranır.',
      '2709 s. Anayasa m. 84, 106'
    ),
    q2709(21, 6, 'İleri',
      '1982 Anayasası m.82’ye göre milletvekillerinin TBMM üyeliği ile bağdaşmayan resmi görev ve hizmetler arasında aşağıdakilerden hangisi yer almaz?',
      [
        'Devlet dairelerinde ve kamu iktisadi teşebbüslerinde memur olarak görev yapmak',
        'Sermayesinin yarısından fazlası devlete ait olan banka ve ortaklıklarda görev almak',
        'Türk Parasının Kıymetini Koruma Hakkında Karar kapsamındaki bankaların yönetim kurullarında ücretsiz danışmanlık yapmak',
        'Merkezi yönetim bütçesinden ödenek alan kamu tüzel kişiliğine haiz meslek kuruluşlarında yönetimde yer almak',
        'Uluslararası kuruluşlarda resmi temsilci statüsü taşımak'
      ],
      2,
      'Anayasa m.82 uyarınca milletvekilleri, devlet daireleri, KİT’ler ve devlet ortaklıklarında görev alamazlar; milletvekilliği ile bağdaşmayan iş ve görevler kanunla düzenlenir ve istisna tanınamaz.',
      '2709 s. Anayasa m. 82'
    ),
    q2709(21, 7, 'Orta',
      '1982 Anayasası m.94 uyarınca TBMM Başkanlık Divanı seçimi ve meclis başkanının siyasi parti ilişkisiyle ilgili aşağıdakilerden hangisi doğrudur?',
      [
        'TBMM Başkanı seçilen kişinin partisiyle ilişiği kesilir ve oy hakkı da tamamen ortadan kalkar',
        'TBMM Başkanı partisi ile ilişiğini kesmez; ancak Başkan veya oturumu yöneten Başkanvekili, oturumlarda oy kullanamaz, müzakerelere katılamaz',
        'TBMM Başkanı sadece oylamalarda iki oy hakkına (başkanlık oyu) sahiptir',
        'Başkanlık Divanı üyeleri iki yasama dönemi için seçilir',
        'Meclis başkanı bakanlar kurulu toplantılarına başkanlık edebilir'
      ],
      1,
      'Anayasa m.94/son fıkrasına göre TBMM Başkanı veya oturumu yöneten Başkanvekili, üyesi bulunduğu siyasi partiden veya parti grubundan ayrılamaz; ancak Meclis tartışmalarına ve oylamalara katılamaz.',
      '2709 s. Anayasa m. 94'
    ),
    q2709(21, 8, 'Temel',
      '1982 Anayasası m.95 uyarınca TBMM’nin çalışmalarını, başkanlık divanının oluşumunu, komisyonları ve disiplin işlerini düzenleyen temel metin aşağıdakilerden hangisidir?',
      [
        'Türkiye Cumhuriyeti Hükümet Yönetmeliği',
        'TBMM İçtüzüğü',
        'Devlet Memurları Kanunu',
        'Milletvekilleri Çalışma Usul Esasları Kararnamesi',
        'Anayasa Mahkemesi İçtüzüğü'
      ],
      1,
      'Anayasa m.95 gereğince TBMM çalışmalarını kendi yaptığı "İçtüzük" hükümlerine göre yürütür; İçtüzük hükümleri Anayasa’ya uygun olmak zorundadır.',
      '2709 s. Anayasa m. 95'
    ),
    q2709(21, 9, 'İleri',
      '1982 Anayasası m.96 uyarınca TBMM’nin toplanma ve karar yeter sayısı (üye tam sayısının en az üçte biri ile toplanma ve katılanların salt çoğunluğu ile karar alma kuralı) bakımından aşağıdakilerden hangisi doğrudur?',
      [
        'Meclis üye tam sayısının en az dörtte biriyle toplanır ve hiçbir karar üye tam sayısının salt çoğunluğundan az olamaz',
        'Meclis, yapacağı seçimler dahil üye tam sayısının en az üçte biriyle (200 milletvekili) toplanır; kararlar katılanların salt çoğunluğuyla alınır ancak bu sayı hiçbir şekilde üye tam sayısının beşte birinden (120) az olamaz',
        'Meclis, üye tam sayısının en az üçte biri (200) ile toplanır; kararlar katılanların salt çoğunluğuyla alınır ancak karar yeter sayısı hiçbir şekilde üye tam sayısının dörtte birinin bir fazlasından (151) az olamaz',
        'Meclis salt çoğunlukla toplanır, oy birliğiyle karar alır',
        'Toplantı yeter sayısı 110, karar yeter sayısı 55’tir'
      ],
      2,
      'Anayasa m.96 uyarınca TBMM, üye tam sayısının en az üçte biri (200) ile toplanır; kararlar katılanların salt çoğunluğuyla alınır, ancak karar yeter sayısı hiçbir şekilde üye tam sayısının dörtte birinin bir fazlasından (600/4 + 1 = 151 milletvekilinden) az olamaz.',
      '2709 s. Anayasa m. 96'
    ),
    q2709(21, 10, 'Orta',
      '1982 Anayasası m.88 gereğince kanun teklif etmeye yetkili olan merci aşağıdakilerden hangisidir?',
      [
        'Cumhurbaşkanı ve milletvekilleri',
        'Yalnızca milletvekilleri',
        'Cumhurbaşkanı, bakanlar ve milletvekilleri',
        'TBMM Başkanı ve milletvekilleri',
        'Milletvekilleri ve bakanlık müsteşarları'
      ],
      1,
      '1982 Anayasası m.88 uyarınca kanun teklif etme yetkisi yalnızca "milletvekillerine" aittir (Cumhurbaşkanının kanun teklif etme yetkisi 2017 Anayasa değişikliğiyle mülga/kaldırılmıştır).',
      '2709 s. Anayasa m. 88'
    ),
    q2709(21, 11, 'İleri',
      '1982 Anayasası m.89 uyarınca Cumhurbaşkanının bir kanunu tekrar görüşülmek üzere TBMM’sine geri göndermesi (veto yetkisi) ve Meclisin bu kanunu aynen kabul etmesi durumunda aranan karar yeter sayısı nedir?',
      [
        'Üye tam sayısının salt çoğunluğu (301)',
        'Üye tam sayısının tamamı (600)',
        'Toplantıya katılanların salt çoğunluğu',
        'Üye tam sayısının beşte üçü (360)',
        'Üye tam sayısının üçte ikisi (400)'
      ],
      0,
      'Anayasa m.89 gereğince Cumhurbaşkanının bir kez daha görüşülmek üzere Meclise iade ettiği kanunu TBMM üye tam sayısının salt çoğunluğu (301 milletvekili) ile aynen kabul ederse Cumhurbaşkanı o kanunu yayımlamak zorundadır.',
      '2709 s. Anayasa m. 89'
    ),
    q2709(21, 12, 'Orta',
      '1982 Anayasası m.91 ve m.93 bağlamında TBMM’nin tatilde veya tatile ara vermesinde doğrudan toplanma usulü (olağanüstü toplantı) kimin çağrısıyla yapılır?',
      [
        'Yalnızca Cumhurbaşkanının kararıyla',
        'TBMM Başkanının doğrudan çağrısıyla veya üyelerin beşte birinin yazılı istemiyle',
        'Anayasa Mahkemesi Başkanının yazılı talebiyle',
        'İçişleri Bakanının önerisi ve Cumhurbaşkanı kararıyla',
        'Siyasi parti gruplarının ortak mutabakatıyla'
      ],
      1,
      'Anayasa m.93 uyarınca TBMM, doğrudan doğruya veya tatilde iken TBMM Başkanınca veya üyelerin beşte birinin yazılı istemiyle olağanüstü toplantıya çağrılır.',
      '2709 s. Anayasa m. 93'
    ),
    q2709(21, 13, 'Orta',
      '1982 Anayasası m.87’ye göre TBMM’nin görev ve yetkileri arasında aşağıdakilerden hangisi yer almaz?',
      [
        'Kanun koymak, değiştirmek ve kaldırmak',
        'Bütçe ve kesinhesap kanun tekliflerini görüşmek ve kabul etmek',
        'Milletlerarası antlaşmaların onaylanmasını uygun bulmak',
        'Devlet sırrı niteliğindeki konularda Cumhurbaşkanlığı kararnamesi çıkarmak',
        'Genel ve özel af ilanına karar vermek (üye tam sayısının beşte üçüyle)'
      ],
      3,
      'Anayasa m.87 uyarınca Cumhurbaşkanlığı kararnamesi çıkarma yetkisi yasama organına (TBMM’ye) değil, yürütme organına (Cumhurbaşkanına) aittir. Diğer seçenekler TBMM’nin asli görevleridir.',
      '2709 s. Anayasa m. 87'
    ),
    q2709(21, 14, 'İleri',
      '1982 Anayasası m.84’e göre milletvekilliğinin düşürülmesi kararlarına karşı (özürsüz devamsızlık veya bağdaşmazlık hallerinde) yargı denetimi nasıl düzenlenmiştir?',
      [
        'Kararın Resmî Gazete’de yayımından itibaren 30 gün içinde Danıştaya iptal davası açılabilir',
        'Herhangi bir denetim yoktur, TBMM kararları kesindir',
        'Kararın alındığı tarihten itibaren 7 gün içinde Anayasa Mahkemesine iptal başvurusu yapılabilir',
        'Yargıtay Ceza Genel Kuruluna itiraz edilebilir',
        'Ancak Cumhurbaşkanınca veto edilebilir'
      ],
      2,
      'Anayasa m.85 uyarınca üyeliğin düşmesi veya dokunulmazlığın kaldırılması kararlarına karşı milletvekili veya bir diğer milletvekili, karar tarihinden itibaren 7 gün içinde Anayasa Mahkemesine iptal başvurusu yapabilir.',
      '2709 s. Anayasa m. 85'
    ),
    q2709(21, 15, 'Orta',
      '1982 Anayasası m.80’e göre Türkiye Büyük Millet Meclisi üyeleri hangi sıfatla hareket ederler?',
      [
        'Yalnızca kendilerini seçen seçim çevresinin ve partililerin temsilcisi sıfatıyla',
        'Bütün milletin temsilcisi sıfatıyla',
        'Meclis grubunun talimatlarına bağlı vekili sıfatıyla',
        'İl genel meclisi ve mahalli idareler birliği temsilcisi sıfatıyla',
        'Sadece oy veren seçmenlerin vekili sıfatıyla'
      ],
      1,
      'Anayasa m.80 uyarınca TBMM üyeleri, seçildikleri bölgeyi veya kendilerini seçenleri değil, "bütün milleti" temsil ederler.',
      '2709 s. Anayasa m. 80'
    ),
    q2709(21, 16, 'Temel',
      '1982 Anayasası m.78 gereğince TBMM seçimlerinin ne sebeple ve ne kadar süreyle geriye bırakılması (ertelenmesi) mümkündür?',
      [
        'Ekonomik kriz veya doğal afet durumunda en çok 1 yıl',
        'Savaş sebebiyle yeni seçimlerin yapılmasına imkân görülmemesi durumunda, TBMM tarafından en çok bir yıl geriye bırakılabilir',
        'Cumhurbaşkanının kararıyla olağanüstü hal ilan edildiğinde 2 yıl',
        'Yüksek Seçim Kurulunun salt çoğunluk kararıyla 6 ay',
        'Hiçbir sebeple ve hiçbir surette seçimler ertelenemez'
      ],
      1,
      'Anayasa m.78 uyarınca savaş sebebiyle yeni seçimlerin yapılmasına imkân görülmemesi halinde, TBMM seçimleri bir yıl geriye bırakabilir; savaş hali devam etmemesi durumunda bu işlem tekrarlanabilir.',
      '2709 s. Anayasa m. 78'
    ),
    q2709(21, 17, 'Orta',
      '1982 Anayasası m.79 uyarınca seçimlerin yargısal yönetimi ve denetimi hangi yüksek kurul tarafından yürütülür?',
      [
        'Danıştay Başkanlığı',
        'Yüksek Seçim Kurulu (YSK)',
        'Anayasa Mahkemesi',
        'Yargıtay Birinci Başkanlık Kurulu',
        'Sayıştay Genel Kurulu'
      ],
      1,
      'Anayasa m.79 gereğince seçimler, yargı organlarının genel yönetim ve denetimi altında yürütülür; bu amaçla Yüksek Seçim Kurulu (YSK) kurulmuştur. YSK kararlarına karşı başka bir merciye başvurulamaz.',
      '2709 s. Anayasa m. 79'
    ),
    q2709(21, 18, 'İleri',
      '1982 Anayasası m.86 gereğince milletvekillerinin ödenek, yolluk ve emeklilik hakları ile ilgili anayasal ilke aşağıdakilerden hangisidir?',
      [
        'Ödenek ve yollukların en yüksek devlet memurunun yıllık brüt tutarını aşamayacağı esası',
        'Ödenek ve yollukların TBMM başkanınca her yıl bütçe kanunundan bağımsız olarak belirlenmesi',
        'Milletvekili maaşlarının asgari ücretin net tutarının on katı olarak sabitlenmesi',
        'Ödeneklerin bakanlar kurulu kararnamesiyle artırılması',
        'Milletvekillerinin emeklilik haklarının 10 yıllık prim şartına bağlanması'
      ],
      0,
      'Anayasa m.86 uyarınca milletvekillerine ödenecek ödenek, yolluk ve emeklilik işlemlerinde en yüksek devlet memurunun (Cumhurbaşkanlığı İdari İşler Başkanı) yıllık brüt tutarı esas alınır; bu miktarı aşamaz.',
      '2709 s. Anayasa m. 86'
    ),
    q2709(21, 19, 'Orta',
      '1982 Anayasası m.77 uyarınca TBMM ve Cumhurbaşkanlığı seçimleri kaç yılda bir aynı günde yapılır?',
      [
        '4 yılda bir',
        '5 yılda bir',
        '6 yılda bir',
        '7 yılda bir',
        '3 yılda bir'
      ],
      1,
      'Anayasa m.77 uyarınca TBMM ve Cumhurbaşkanlığı seçimleri 5 yılda bir aynı günde yapılır.',
      '2709 s. Anayasa m. 77'
    ),
    q2709(21, 20, 'İleri',
      '1982 Anayasası m.84/4 hükmüne göre milletvekilliğinin "kesin hüküm giyme veya kısıtlanma" nedeniyle düşmesi hangi usule tabidir?',
      [
        'Mahkeme kararının Meclis Başkanlığına bildirilmesi üzerine TBMM Genel Kurulunda okunmasıyla kesinleşir ve düşer',
        'Doğrudan Yargıtay kararıyla kendiliğinden düşer',
        'Anayasa Mahkemesi kararı olmadan düşürülemez',
        'Cumhurbaşkanı onayı ile yürürlüğe girer',
        'Seçim bölgesindeki seçmenlerin referandum kararıyla düşer'
      ],
      0,
      'Anayasa m.84/4 gereğince milletvekilinin kesin hüküm giymesi veya kısıtlanması halinde, bu durumun Meclis Başkanlığına bildirilmesi üzerine Genel Kurulda okunmasıyla milletvekilliği düşer.',
      '2709 s. Anayasa m. 84/4'
    ),
  ],
};

export const PACK_22: AnayasaTestPack = {
  id: 'anayasa-2709-test-22',
  testNumber: 22,
  title: 'Test 22 · Yürütme Yetkisi, Cumhurbaşkanlığı Kararnameleri ve Normlar Hiyerarşisi',
  articleRange: '2709 s. Anayasa m. 104, 116, 119, 123–128',
  focusSummary: 'Cumhurbaşkanının Yürütme Yetkisi ve Görevleri, Olağan ve Olağanüstü Hal Cumhurbaşkanlığı Kararnameleri (OHAL CBK), Kanunlar ile CBK’ler Arasındaki İlişki, İdarenin Kuruluş Esasları.',
  durationMinutes: 25,
  questions: [
    q2709(22, 1, 'Temel',
      '1982 Anayasası m.104 uyarınca "Yürütme yetkisi ve görevi" kime aittir?',
      [
        'TBMM Başkanlığına',
        'Cumhurbaşkanına',
        'Kabine ve Başbakana',
        'Danıştay Başkanlar Kuruluna',
        'Milli Güvenlik Kuruluna'
      ],
      1,
      '2017 Anayasa değişikliği ile yürütme yetkisi ve görevi doğrudan Cumhurbaşkanına verilmiştir (Başbakanlık makamı kaldırılmıştır).',
      '2709 s. Anayasa m. 104'
    ),
    q2709(22, 2, 'İleri',
      '1982 Anayasası m.104 gereğince Cumhurbaşkanının çıkardığı Olağan Cumhurbaşkanlığı Kararnameleri (CBK) ile kanunlar arasındaki normlar hiyerarşisi ve konu sınırlaması bakımından aşağıdakilerden hangisi yanlıştır?',
      [
        'Anayasa’nın ikinci kısmının birinci ve ikinci bölümlerinde yer alan temel haklar, kişi hakları ve ödevleri ile siyasi haklar ve ödevler kararnameyle düzenlenemez',
        'Kanunda açıkça düzenlenen konularda kararname çıkarılamaz',
        'Kanunlarda açıkça yetki verilmesi şartıyla, olağan CBK ile her türlü ekonomik ve sosyal hak sınırlaması getirilebilir',
        'Anayasa’da münhasıran kanunla düzenlenmesi öngörülen konular kararname ile düzenlenemez',
        'Kanun ile kararname arasında bir çelişki olması halinde kanun hükümleri uygulanır (Kanun üstünlüğü ilkesi)'
      ],
      2,
      'Anayasa m.104 gereğince olağan CBK’ler ile temel haklar, kişi hakları/ödevleri ve siyasi haklar düzenlenemez; ayrıca kanunda açıkça düzenlenen konularda kararname çıkarılamaz. Kanuni yetkiyle dahi temel hakların sınırlandırılması CBK ile yapılamaz.',
      '2709 s. Anayasa m. 104'
    ),
    q2709(22, 3, 'İleri',
      '1982 Anayasası m.119 uyarınca ilan edilen Olağanüstü Hal (OHAL) döneminde çıkarılan OHAL Cumhurbaşkanlığı Kararnameleri hakkında aşağıdakilerden hangisi doğrudur?',
      [
        'Anayasa m.15’teki savaş hali dahil çekirdek haklara dokunabilir',
        'OHAL ilanını gerektiren sebeplerin ortadan kalkmasına yönelik tedbirler getirilebilir ve bu kararnameler Resmî Gazete’de yayımlanır, aynı gün TBMM onayına sunulur',
        'TBMM onayına sunulmayan OHAL kararnameleri yürürlükten kalkmaz, Cumhurbaşkanınca uzatılabilir',
        'Anayasa Mahkemesi OHAL kararnamelerinin anayasaya uygunluğunu her şartta denetleyebilir',
        'OHAL kararnameleri kanun hükmündedir ve kanunları her konuda değiştirebilir'
      ],
      1,
      'Anayasa m.119 uyarınca OHAL döneminde çıkarılan CBK’ler olağanüstü halin gerekli kıldığı konularda düzenleme yapar, Resmî Gazete’de yayımlanır ve aynı gün TBMM onayına sunulur; m.148/1 uyarınca bunların şekil ve esas bakımından Anayasaya aykırılığı iddiasıyla Anayasa Mahkemesinde dava açılamaz.',
      '2709 s. Anayasa m. 119, 148'
    ),
    q2709(22, 4, 'Orta',
      '1982 Anayasası m.116 uyarınca Cumhurbaşkanının "Seçimlerin Yenilenmesine" karar vermesi durumunda hangi hukuki sonuç doğar?',
      [
        'Sadece Cumhurbaşkanının görev süresi sıfırlanır, milletvekilleri görevine devam eder',
        'Hem Cumhurbaşkanlığı hem de TBMM genel seçimleri birlikte yenilenir',
        'Seçim kararı alındıktan sonra mevcut meclis üyelerinin dokunulmazlıkları kalkar',
        'Yalnızca yeni parlamento seçilir, Cumhurbaşkanı görevine devam eder',
        'Seçim kararı Anayasa Mahkemesinin onayından sonra kesinleşir'
      ],
      1,
      'Anayasa m.116 uyarınca Cumhurbaşkanının seçimlerin yenilenmesine karar vermesi halinde, TBMM genel seçimi ile Cumhurbaşkanlığı seçimi birlikte yapılır.',
      '2709 s. Anayasa m. 116'
    ),
    q2709(22, 5, 'Orta',
      '1982 Anayasası m.106 uyarınca Cumhurbaşkanı yardımcıları ve bakanların atanması, cezai sorumluluğu ve meclis ilişkisi bakımından aşağıdakilerden hangisi yanlıştır?',
      [
        'Cumhurbaşkanı yardımcıları ve bakanlar Cumhurbaşkanınca atanır ve görevden alınır',
        'Milletvekili seçilme yeterliliğine sahip olanlar arasından atanabilirler ve atandıklarında milletvekillikleri düşer',
        'TBMM üyeleri arasından bakan atanması durumunda milletvekillikleri devam eder',
        'TBMM’de andiçerek göreve başlarlar',
        'Meclis tarafından haklarında meclis soruşturması açılabilir'
      ],
      2,
      'Anayasa m.106 uyarınca Türkiye Büyük Millet Meclisi üyeleri arasından bir bakan atanması durumunda, o kişinin milletvekilliği sıfatı sona erer (düşer).',
      '2709 s. Anayasa m. 106'
    ),
    q2709(22, 6, 'İleri',
      '1982 Anayasası m.105 uyarınca Cumhurbaşkanı hakkında bir suç iddiasıyla "Meclis Soruşturması" açılması süreci hangi çoğunluklarla gerçekleşir?',
      [
        'Üye tam sayısının salt çoğunluğu ile önerge verilir, beşte üçü ile soruşturma açılır, üçte ikisi ile Yüce Divana sevk edilir',
        'Üye tam sayısının salt çoğunluğu ile önerge verilir, üçte ikisi ile karar alınır',
        'Üye tam sayısının üçte biri ile önerge, salt çoğunlukla soruşturma açılır',
        'Yalnızca TBMM Başkanının onayı ve Anayasa Mahkemesi izniyle soruşturma başlatılabilir',
        'Üye tam sayısının beşte dördü gereklidir'
      ],
      0,
      'Anayasa m.105 gereğince Cumhurbaşkanı hakkında üye tam sayısının salt çoğunluğunun (301) vereceği önergeyle soruşturma istenebilir; meclis üye tam sayısının beşte üçünün (360) gizli oyuyla soruşturma açılmasına karar verilebilir; üye tam sayısının üçte ikisinin (400) gizli oyuyla Yüce Divana sevk kararı alınır.',
      '2709 s. Anayasa m. 105'
    ),
    q2709(22, 7, 'Temel',
      '1982 Anayasası m.123 uyarınca "İdarenin Kuruluşu ve Merkezden Yönetim / Yerinden Yönetim" ilkesi hangi esasa dayanır?',
      [
        'İdare, kuruluş ve görevleriyle bir bütündür ve kanunla düzenlenir',
        'İdare yalnızca valilerin kararlarıyla kurulur ve merkezi teşkilata bağlıdır',
        'Mahalli idareler kanunsuz olarak kendi aralarında şirket kurabilirler',
        'Kamu tüzel kişiliği ancak cumhurbaşkanlığı kararnamesiyle oluşturulabilir',
        'Merkezi idare başkent teşkilatından ibarettir'
      ],
      0,
      'Anayasa m.123 uyarınca idare, kuruluş ve görevleriyle bir bütündür ve kanunla düzenlenir. Kamu tüzel kişiliği ancak kanunla veya kanunun açık verdiği yetkiyle kurulur.',
      '2709 s. Anayasa m. 123'
    ),
    q2709(22, 8, 'Orta',
      '1982 Anayasası m.124 uyarınca Cumhurbaşkanı, bakanlıklar ve kamu tüzel kişileri kendi görev alanlarını ilgilendiren kanunların ve cumhurbaşkanlığı kararnamelerinin uygulanmasını sağlamak üzere ve bunlara aykırı olmamak şartıyla ne çıkarabilirler?',
      [
        'Kanun Hükmünde Kararname',
        'Yönetmelik',
        'Genel Tebliğ Talimatı',
        'Valilik Tebliği',
        'İçtüzük Kararı'
      ],
      1,
      'Anayasa m.124 gereğince Cumhurbaşkanı, bakanlıklar ve kamu tüzel kişileri, kanunların ve CBK’lerin uygulanmasını sağlamak ve bunlara aykırı olmamak şartıyla yönetmelik çıkarabilirler.',
      '2709 s. Anayasa m. 124'
    ),
    q2709(22, 9, 'İleri',
      'Hangi yönetmeliklerin çıkarılmasında Resmî Gazete’de yayımlanma zorunluluğu Anayasa m.124 gereğince öngörülmüştür?',
      [
        'Yalnızca başbakanlık yönetmeliklerinin',
        'Ülke genelini ilgilendiren yönetmeliklerin',
        'Hangi yönetmeliklerin Resmî Gazete’de yayımlanacağı kanunla belirtilir',
        'Yalnızca kamu kurumu niteliğindeki meslek kuruluşlarının yönetmeliklerinin',
        'Sadece mahalli idarelerin çıkardığı yönetmeliklerin'
      ],
      2,
      'Anayasa m.124 son fıkrasına göre hangi yönetmeliklerin Resmî Gazete’de yayımlanacağı kanunla belirtilir.',
      '2709 s. Anayasa m. 124'
    ),
    q2709(22, 10, 'Orta',
      '1982 Anayasası m.128 uyarınca kamu hizmetlerinin memurlar ve diğer kamu görevlileri eliyle yürütülmesi ve bunların atanma, hak ve ödevleri neyle düzenlenir?',
      [
        'Cumhurbaşkanlığı kararnamesiyle',
        'Kanunla',
        'Toplu iş sözleşmesiyle',
        'Bakanlar kurulu yönetmeliğiyle',
        'Devlet Personel Başkanlığı tebliğiyle'
      ],
      1,
      'Anayasa m.128 uyarınca memurların ve diğer kamu görevlilerinin nitelikleri, atanmaları, hak ve ödevleri, aylık ve ödenekleri ile diğer özlük işleri "kanunla" düzenlenir.',
      '2709 s. Anayasa m. 128'
    ),
    q2709(22, 11, 'İleri',
      '1982 Anayasası m.127 kapsamında Mahalli İdareler (İl Özel İdaresi, Belediye ve Köy) ile ilgili aşağıdakilerden hangisi yanlıştır?',
      [
        'Mahalli idarelerin karar organları seçmenler tarafından seçilerek oluşturulur',
        'Mahalli idarelerin seçimleri 5 yılda bir yapılır',
        'Mahalli idarelerin görevleri ile yetkileri ve merkezi idare ile ilişkileri kanunla düzenlenir',
        'Merkezi idare, mahalli idareler üzerinde idari vesayet yetkisine sahiptir',
        'Mahalli idarelerin seçilmiş organlarının organlık sıfatını kaybetmeleri kesin mahkeme kararı olmaksızın İçişleri Bakanının kesin kararıyla kalıcı olarak düşer'
      ],
      4,
      'Anayasa m.127/son fıkrasına göre mahalli idarelerin seçilmiş organlarının organlık sıfatını kaybetmeleri, konusundaki kesin karar ancak yargı merciinin kararıyla olur.',
      '2709 s. Anayasa m. 127'
    ),
    q2709(22, 12, 'Orta',
      '1982 Anayasası m.135 kapsamında "Kamu Kurumu Niteliğindeki Meslek Kuruluşları" ile ilgili aşağıdakilerden hangisi doğrudur?',
      [
        'Bu kuruluşlar siyasi partiler gibi seçim yoluyla kurulur ve her türlü siyasi faaliyette bulunabilirler',
        'Bu kuruluşlar ve üst kuruluşları, kanunla kurulan ve organları kendi üyeleri tarafından kanunda gösterilen usullerle yargı gözetimi altında seçilen kamu tüzel kişileridir',
        'Kuruluşların organ seçimleri idari vesayete tabi olmayıp tamamen bakanlıkça denetlenir',
        'Bu kuruluşların üyeliği isteğe bağlıdır, meslek icrası için zorunlu üyelik kuralı Anayasa’ya aykırıdır',
        'Bu kuruluşlar bütçe kanunuyla doğrudan mali yıl sonu ödenek alırlar'
      ],
      1,
      'Anayasa m.135 uyarınca kamu kurumu niteliğindeki meslek kuruluşları kanunla kurulur, kamu tüzel kişiliğine haizdirler ve organları yargı gözetimi altında üyelerince seçilir. Amaçları dışında siyasi faaliyette bulunamazlar.',
      '2709 s. Anayasa m. 135'
    ),
    q2709(22, 13, 'İleri',
      'Normlar hiyerarşisi teorisi ve 1982 Anayasası m.90/son gereğince usulüne göre yürürlüğe konulmuş Milletlerarası Andlaşmaların Türk hukuku içerisindeki konumu nedir?',
      [
        'Kanunlardan üstündür, kanun hükmündedir ve bunlara karşı Anayasa Mahkemesine iptal davası açılamaz',
        'Usulüne göre yürürlüğe konulmuş milletlerarası andlaşmalar kanun hükmündedir; bunlar hakkında Anayasaya aykırılık iddiası ile Anayasa Mahkemesine başvurulamaz',
        'Temel hak ve özgürlüklere ilişkin milletlerarası andlaşmalar ile kanunların aynı konuda farklı hüküm içermesi nedeniyle çıkabilecek uyuşmazlıklarda milletlerarası andlaşma hükümleri esas alınır',
        'Cumhurbaşkanlığı kararnamesi ile aynı hiyerarşik basamaktadır',
        'Yönetmeliklerle aynı seviyededir'
      ],
      2,
      'Anayasa m.90/son fıkrasına göre usulüne göre yürürlüğe konulmuş milletlerarası andlaşmalar kanun hükmündedir. Ancak temel hak ve özgürlüklere ilişkin milletlerarası andlaşmalarla kanunların aynı konuda farklı hüküm içermesi nedeniyle çıkabilecek uyuşmazlıklarda milletlerarası andlaşma hükümleri esas alınır.',
      '2709 s. Anayasa m. 90/son'
    ),
    q2709(22, 14, 'Orta',
      '1982 Anayasası m.130 kapsamında Yükseköğretim Kurulu (YÖK) ve Üniversiteler ile ilgili aşağıdakilerden hangisi yanlıştır?',
      [
        'Üniversiteler kendi inisiyatifleriyle bilimsel özerkliğe ve kamu tüzel kişiliğine haizdirler',
        'Yükseköğretim kurumları kanunla kurulur',
        'Üniversite rektörleri Cumhurbaşkanınca atanır',
        'YÖK, üniversitelerin özerkliğini tamamen ortadan kaldıran ve doğrudan bakanlığa bağlayan bir merkezi idare birimidir',
        'Üniversitelerde öğretim elemanları görevlerini serbestçe yapabilirler'
      ],
      3,
      'YÖK, üniversitelerin özerkliğini ve kamu tüzel kişiliğini ortadan kaldıran bir birim değil; Anayasa m.130–131 gereğince yükseköğretim sistemini planlamak ve koordine etmek üzere kurulmuş anayasal bir üst kuruldur.',
      '2709 s. Anayasa m. 130, 131'
    ),
    q2709(22, 15, 'Orta',
      '1982 Anayasası m.129 uyarınca memurlar ve diğer kamu görevlilerinin disiplin soruşturmalarında hangi güvence anayasal olarak zorunludur?',
      [
        'Savunma hakkı tanınmadıkça disiplin cezası verilemez',
        'Disiplin cezalarına karşı idari yargı yolu kapatılamaz kuralı',
        'Disiplin soruşturmalarının mutlaka başbakanlıkça yürütülmesi',
        'Savunma hakkı tanınması ve disiplin kararlarına karşı yargı yolunun açık olması',
        'Memuriyetten çıkarma cezalarında Cumhurbaşkanı onayı'
      ],
      0,
      'Anayasa m.129/2 uyarınca memurlar ve diğer kamu görevlilerine savunma hakkı tanınmadıkça disiplin cezası verilemez.',
      '2709 s. Anayasa m. 129'
    ),
    q2709(22, 16, 'İleri',
      '1982 Anayasası m.118 uyarınca Milli Güvenlik Kurulu (MGK) yapısı ve tavsiye kararlarının hukuki niteliği nedir?',
      [
        'MGK kararları hükümet için bağlayıcıdır ve doğrudan kanun hükmü taşır',
        'MGK, Cumhurbaşkanının başkanlığında toplanır; devletin milli güvenlik siyaseti hakkında tavsiye kararları alır ve Cumhurbaşkanınca değerlendirilir',
        'MGK kararları TBMM tarafından onaylanmadıkça yürürlüğe giremez',
        'MGK bir yüksek mahkeme statüsündedir ve askeri kararları onaylar',
        'MGK başbakan ve genelkurmay başkanından oluşur'
      ],
      1,
      'Anayasa m.118 uyarınca Millî Güvenlik Kurulu, devletin millî güvenlik siyasetinin tayini, tespiti ve uygulanması ile ilgili alacağı kararları tavsiye niteliğinde Cumhurbaşkanlığına sunar.',
      '2709 s. Anayasa m. 118'
    ),
    q2709(22, 17, 'Orta',
      '1982 Anayasası m.126 gereğince Türkiye, merkezî idare kuruluşu bakımından coğrafi durumuna, ekonomik şartlarına ve kamu hizmetlerinin gereklerine göre neye ayrılır?',
      [
        'Bölgelere, ilçelere ve köylere',
        'İllere, iller diğer kademelere (ilçeler, bucaklar)',
        'Valiliklere ve kaymakamlıklara',
        'Bölge valiliklerine ve metropoliten alanlara',
        'Mahalli birliklere ve illere'
      ],
      1,
      'Anayasa m.126 gereğince Türkiye, merkezi idare kuruluşu bakımından, illere; iller de diğer kademeli bölümlere ayrılır.',
      '2709 s. Anayasa m. 126'
    ),
    q2709(22, 18, 'İleri',
      '1982 Anayasası m.125 uyarınca idarenin her türlü eylem ve işlemlerine karşı yargı yolunun açık olduğu ilkesinin anayasal istisnaları arasında aşağıdakilerden hangisi yer alır?',
      [
        'Yüksek Askerî Şûranın terfi işlemleri ile kadrosuzluk nedeniyle emekliye ayırma kararları',
        'Valilerin çıkardığı il genel yönetmelikleri',
        'Belediye encümeninin verdiği idari para cezaları',
        'Disiplin soruşturmaları sonucu verilen uyarma cezaları',
        'Tapu ve kadastro genel müdürlüğü tescil işlemleri'
      ],
      0,
      'Anayasa m.125 uyarınca idarenin her türlü eylem ve işlemine karşı yargı yolu açıktır; ancak Yüksek Askerî Şûranın terfi işlemleri ile kadrosuzluk nedeniyle emekliye ayırma kararları yargı denetimi dışındadır (2017 değişikliği ile Cumhurbaşkanının tek başına yaptığı işlemler istisnası ise yürürlükten kaldırılmıştır).',
      '2709 s. Anayasa m. 125'
    ),
    q2709(22, 19, 'Orta',
      '1982 Anayasası m.104 gereğince Cumhurbaşkanının uluslararası andlaşmaları onaylaması ve yayımlaması hangi hukuki usulle gerçekleşir?',
      [
        'Cumhurbaşkanı kararnamesi ile',
        'Milletlerarası andlaşmaların onaylanması TBMM tarafından uygun bulunmasından sonra Cumhurbaşkanınca onaylanıp yayımlanır',
        'Bakanlar kurulu kararıyla',
        'Dışişleri bakanlığı tebliğiyle',
        'Danıştay görüşü alındıktan sonra resen'
      ],
      1,
      'Anayasa m.104 ve m.90 uyarınca milletlerarası andlaşmaların onaylanması TBMM’nin uygun bulma kanunu çıkarmasına bağlıdır; ardından Cumhurbaşkanı onaylar ve yayımlar.',
      '2709 s. Anayasa m. 104, 90'
    ),
    q2709(22, 20, 'İleri',
      '1982 Anayasası m.117 gereğince Başkomutanlık kime aittir ve Millî Savunmanın TBMM’ye karşı sorumluluğu kim tarafından temsil edilir?',
      [
        'Genelkurmay Başkanına',
        'Milli Savunma Bakanına',
        'Başkomutanlık Türkiye Büyük Millet Meclisinin manevi varlığından ayrılamaz; Cumhurbaşkanlığı tarafından temsil edilir. Milli Savunma Bakanı, Başkomutanlık görevlerinin yerine getirilmesinde TBMM’ye karşı sorumludur',
        'Milli Güvenlik Kurulu Genel Sekreterine',
        'Kuvvet komutanlıklarına müştereken'
      ],
      2,
      'Anayasa m.117 uyarınca Başkomutanlık Türkiye Büyük Millet Meclisinin manevi varlığından ayrılamaz ve Cumhurbaşkanı tarafından temsil edilir.',
      '2709 s. Anayasa m. 117'
    ),
  ],
};
