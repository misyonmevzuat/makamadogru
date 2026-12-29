import { AnayasaTestPack } from '../../../types/exam';
import { qMahalliLaw } from './helpers';

const q = (
  testNo: number,
  num: number,
  difficulty: 'Temel' | 'Orta' | 'İleri',
  stem: string,
  options: [string, string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3 | 4,
  explanation: string,
  legalBasis: string
) => qMahalliLaw('442', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_442_P13_14: AnayasaTestPack[] = [
  {
    id: 'kanun-442-test-13',
    testNumber: 13,
    title: 'Test 13 · Köy Derneği, İhtiyar Meclisi ve Doğal Üyelik Rejimi',
    articleRange: 'm. 20–32 & 2972 s. K.',
    focusSummary:
      'Köy derneğinin tanımı ve yetkileri, köy nüfusuna göre ihtiyar meclisi asıl/yedek sayıları (8, 10, 12), köy imamı ve öğretmeninin doğal üyeliği, 6 ay ikamet ve 18 yaş seçilme şartları, siyasi parti adaylığı yasağı, hısımlık engeli ile toplantı-karar nisapları.',
    durationMinutes: 25,
    questions: [
      q(
        13,
        1,
        'İleri',
        'Olay: Nüfusu 1.450 olan (A) Köyünde mahalli idareler seçimleri yapılacaktır. Köyde ayrıca bir köy imamı ve bir köy ilkokulu öğretmeni görev yapmaktadır.\n\n442 sayılı Kanun m.22–23 ve 2972 sayılı Kanun m.30 uyarınca bu köyün ihtiyar meclisi kaç seçilmiş asıl/yedek üyeden ve hangi doğal üyelerden oluşur?',
        [
          'Nüfusu 1.001–2.000 arasında olduğundan seçimle gelen **5 asıl, 5 yedek** (toplam 10) üyeden oluşur; ayrıca köyün imamı ve öğretmeni (başöğretmeni) ihtiyar meclisinin doğal (tabii) üyeleridir.',
          'Seçimle gelen 4 asıl, 4 yedek üyeden oluşur; doğal üye yoktur.',
          'Seçimle gelen 6 asıl, 6 yedek üyeden oluşur; yalnızca öğretmen doğal üyedir.',
          'Yalnızca muhtar ve 3 seçilmiş üyeden oluşur.',
          'Nüfusa bakılmaksızın tüm köylerde 8 asıl üye seçilir.',
        ],
        0,
        '2972 sayılı Kanun m.30 uyarınca köy ihtiyar meclisi üye sayısı son genel nüfus sayımına göre nüfusu 1.000’e kadar olan köylerde 8 (4 asıl, 4 yedek), **1.001–2.000** arasında olanlarda **10 (5 asıl, 5 yedek)**, 2.000’den fazla olanlarda 12 (6 asıl, 6 yedek) kişidir. Ayrıca 442 sayılı Kanun m.23 gereğince köyün **imamı ve öğretmeni** ihtiyar meclisinin her zaman tabii (doğal) üyeleridir.',
        '442 s. K. m. 22–23; 2972 s. K. m. 30'
      ),
      q(
        13,
        2,
        'İleri',
        'Olay: (B) Köyünde, köyün tek öğretmeni ihtiyar meclisinin haftalık olağan toplantısına katılmış ve köyde yapılacak bir yol çalışmasıyla ilgili oylamada oy kullanmak istemiştir. Ancak seçilmiş ihtiyar meclisi üyelerinden biri "öğretmen seçimle gelmediği için oy kullanamaz, yalnızca dinleyici olur" diyerek itiraz etmiştir.\n\n442 sayılı Kanun m.23 uyarınca bu itiraz hukuka uygun mudur?',
        [
          'Evet, doğal üyeler toplantıda oy kullanamaz.',
          'Hayır; 442 m.23 uyarınca köyün imamı ve öğretmeni köy ihtiyar meclisinin **tabii (doğal) üyesidir** ve meclis toplantılarına asıl üye statüsüyle katılıp kararlarda oy kullanma hakkına sahiptir (ancak kendilerini ilgilendiren özel işlerde görüşmeye katılamazlar).',
          'Evet, yalnızca imam oy kullanabilir, öğretmen kullanamaz.',
          'Hayır, öğretmen yalnızca kaymakam yazılı izin verirse oy kullanır.',
          'Evet, doğal üyeler sadece yıllık bütçe oylamasında oy verir.',
        ],
        1,
        '442 sayılı Kanun m.23’te açıkça köyün imamı ile öğretmeni/mualliminin "köy ihtiyar meclisinin her vakit tabii azası" olduğu belirtilmiştir. Tabii üyeler ihtiyar meclisinin tam haklı üyeleri olup toplantılara katılır ve oy kullanırlar.',
        '442 s. K. m. 23'
      ),
      q(
        13,
        3,
        'İleri',
        'Olay: (C) Köyünde yaşayan ve 20 yaşında olan (X), aynı köye seçimlerden 4 ay önce taşınmış ve nüfus ikametgâhını köye aldırmıştır. Ayrıca bir siyasi partinin köy temsilciliği de (X)’i kendi parti amblemi altında muhtar adayı göstermeyi planlamaktadır.\n\n442 sayılı Kanun ve 2972 sayılı Kanun m.31 uyarınca (X)’in adaylığı ile parti amblemi girişiminin hukuki durumu nedir?',
        [
          'Her iki durum da hukuka uygundur; 18 yaşını dolduran herkes ikamet süresi aranmadan parti adayı olabilir.',
          'Yaşı 25’in altında olduğu için aday olamaz ama ikamet süresi yeterlidir.',
          'Her iki girişim de kanuna aykırıdır: 2972 m.31 uyarınca köy muhtarı ve ihtiyar meclisi üyesi seçilebilmek için seçimden önce **en az 6 aydan beri** o köyde oturuyor olmak şarttır (4 ay yetersizdir); ayrıca muhtarlık ve ihtiyar meclisi seçimlerinde **siyasi partiler aday gösteremez** ve parti amblemi kullanılamaz.',
          '6 ay oturma şartı yalnızca ihtiyar meclisi üyeleri içindir, muhtar için aranmaz.',
          'Siyasi partiler yalnızca nüfusu 1.000’in üzerindeki köylerde aday gösterebilir.',
        ],
        2,
        '2972 sayılı Kanun m.31’e göre köy muhtarlığı ve ihtiyar meclisi üyeliği seçimlerinde seçilme yaşı 18 olmakla beraber, **en az 6 aydan beri** o köyde/mahallede oturuyor olmak şarttır; ayrıca 2972 m.30–31 uyarınca muhtarlık ve ihtiyar heyeti/meclisi seçimlerinde **siyasi partiler aday gösteremezler**.',
        '442 s. K. m. 20–21; 2972 s. K. m. 30–31'
      ),
      q(
        13,
        4,
        'İleri',
        'Olay: Nüfusu 820 olan (D) Köyünde yapılan ihtiyar meclisi seçimlerinde baba ile oğlu ve ayrıca iki öz kardeş aynı anda en çok oyu alarak ilk dört asıl üye sırasına girmişlerdir.\n\n442 sayılı Kanun m.28 ve 2972 sayılı Kanun uyarınca bu seçim sonucunun hukuki akıbeti nedir?',
        [
          'Seçmen iradesi üstün olduğundan baba-oğul ve kardeşler aynı mecliste birlikte görev yapar.',
          'Bu durumda tüm köy seçimleri iptal edilip yeniden sandık kurulur.',
          'Baba-oğul birlikte görev yapabilir, sadece kardeşler yasaktır.',
          '442 m.28 uyarınca aynı köy ihtiyar meclisinde baba ile oğul, ana ile evlat ve kardeşler gibi yakın hısımlar birlikte üye olamazlar; en çok oy alan (oylar eşitse yaşça büyük veya kura ile belirlenen) kalır, diğeri yerine sıradaki yedek üye geçirilir.',
          'Yalnızca kaymakamın seçtiği biri asıl kalır.',
        ],
        3,
        '442 sayılı Kanun m.28’in açık hükmü uyarınca aynı ihtiyar meclisinde baba ile oğul, kardeş gibi yakın kan ve kayın hısımları bir arada görev yapamaz; böyle bir durum oluştuğunda oy çokluğu (eşitlikte yaş/kura) esasına göre yalnızca biri mecliste kalır, diğerinin yerine sıradaki üye geçer.',
        '442 s. K. m. 28'
      ),
      q(
        13,
        5,
        'Orta',
        '442 sayılı Köy Kanunu m.20’de tanımlanan **"Köy Derneği"** aşağıdakilerden hangisidir?',
        [
          'Köydeki gençlerin kurduğu spor ve kültür derneği',
          'Köy muhtarı, imam ve öğretmenden oluşan üç kişilik kurul',
          'Köydeki yalnızca erkek arazi sahiplerinin bir araya geldiği meclis',
          'İlçe kaymakamının başkanlık ettiği köy muhtarları toplantısı',
          'Köydeki kadın ve erkek bütün seçmenlerin toplanması ile oluşan en geniş katılımlı köy karar/seçim topluluğu',
        ],
        4,
        '442 sayılı Köy Kanunu m.20’ye göre köy derneği; köyde seçim hakkına sahip kadın ve erkek bütün köy seçmenlerinin toplanmasıyla oluşan topluluktur (doğrudan demokrasi niteliğinde bir yerel meclistir).',
        '442 s. K. m. 20'
      ),
      q(
        13,
        6,
        'İleri',
        'Olay: (E) Köyünde ihtiyar meclisi toplantısında, muhtarın amcasının değil fakat muhtarın öz kardeşi olan (Y)’ye ait bir köy arsası satış bedeli tespit dosyası görüşülecektir. Muhtar kendisinin başkanlık yapmasında sakınca olmadığını savunmuştur.\n\n442 sayılı Kanun m.30–32 çerçevesinde muhtar ve ihtiyar meclisi üyelerinin görüşmelere katılma yasağı nasıldır?',
        [
          'Muhtar ve ihtiyar meclisi üyeleri kendilerini veya kanunda sayılan yakın hısımlarını doğrudan ilgilendiren işlerin görüşüldüğü meclis toplantılarına ve oylamalarına katılamazlar; o konu görüşülürken muhtar veya ilgili üye dışarı çıkar.',
          'Muhtar her toplantıya mutlaka başkanlık eder, hiçbir yasak yoktur.',
          'Yalnızca parayla ilgili olmayan işlerde yasak vardır.',
          'Katılma yasağı yalnızca belediye meclislerinde vardır, köy ihtiyar meclisinde yoktur.',
          'Kardeş hısımlığı engel sayılmaz.',
        ],
        0,
        '442 sayılı Kanun’un ihtiyar meclisi çalışma kuralları (m.30–32) ve idare hukuku tarafsızlık ilkesi gereğince muhtar veya ihtiyar meclisi üyeleri, kendilerini ya da yakın hısımlarını (baba, ana, evlat, kardeş, eş vb.) doğrudan ilgilendiren işlerin görüşme ve karar aşamasına katılamazlar.',
        '442 s. K. m. 28–32'
      ),
      q(
        13,
        7,
        'İleri',
        'Olay: (F) Köyünde seçilen bir ihtiyar meclisi üyesi, muhtara karşı şahsi bir husumet beslediği için arka arkaya 4 hafta ihtiyar meclisinin olağan toplantılarına hiç katılmamış ve görevlerini aksatmıştır.\n\n442 sayılı Kanun m.29–31 ve 41 çerçevesinde bu üye hakkında nasıl işlem yapılır?',
        [
          'Muhtar üyeyi hemen köy bütçesinden para cezasına çarptırıp doğrudan hapse atar.',
          'Mazeretsiz olarak toplantılara katılmayan veya görevini savsaklayan üye hakkında uyarma/idari denetim ve kanunda öngörülen yaptırım süreçleri (kaymakam bildirimi/ilçe idare kurulu kararı ile üyelikten çıkarma ve yerine sıradaki yedek üyenin çağrılması) işletilir.',
          'Üye ömür boyu köy ihtiyar meclisi üyesi kalır.',
          'Yerine doğrudan köy öğretmeni iki oy kullanır.',
          'Köy derneği oylamadan üyeyi çıkarır.',
        ],
        1,
        '442 sayılı Kanun m.31 ve m.41 çerçevesinde görevini yapmayan veya toplantılara mazeretsiz devam etmeyen ihtiyar meclisi üyesinin durumu kaymakam/ilçe idare kurulu (ve mevzuat usulleri) çerçevesinde değerlendirilerek gerektiğinde üyeliğine son verilir ve boşalan asıl üyeliğe sıradaki yedek üye getirilir.',
        '442 s. K. m. 31, m. 41'
      ),
      q(
        13,
        8,
        'İleri',
        'Olay: Nüfusu 2.350 olan (G) Köyünde (henüz belediyeye katılmamış bir köy) ihtiyar meclisi oluşturulacaktır.\n\n2972 sayılı Kanun m.30 uyarınca bu köyde seçilecek asıl ve yedek ihtiyar meclisi üye sayıları kaçtır?',
        [
          '4 asıl, 4 yedek',
          '5 asıl, 5 yedek',
          '6 asıl, 6 yedek (toplam 12 seçilmiş üye + doğal üyeler imam ve öğretmen)',
          '8 asıl, 8 yedek',
          '10 asıl, 10 yedek',
        ],
        2,
        '2972 sayılı Kanun m.30 gereğince nüfusu 2.000’den fazla olan köylerde köy ihtiyar meclisi toplam 12 üyeden (6 asıl, 6 yedek) oluşur; buna ek olarak köy imamı ve öğretmeni doğal üyedir.',
        '442 s. K. m. 22–23; 2972 s. K. m. 30'
      ),
      q(
        13,
        9,
        'Orta',
        '442 sayılı Köy Kanunu m.25 ve m.30 uyarınca köy ihtiyar meclisinin olağan toplanma sıklığı ve toplantı başkanlığı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Yılda yalnızca bir kez kaymakamın çağrısıyla toplanır.',
          'Ayda bir toplanır ve köyün en yaşlı üyesi başkanlık eder.',
          'İhtiyar meclisine köy öğretmeni daimi olarak başkanlık eder.',
          'Köy ihtiyar meclisi haftada en az bir kez (gerektiğinde daha sık) köy muhtarının başkanlığında toplanır ve kararlarını çoğunlukla alır.',
          'Köy ihtiyar meclisi ancak il genel meclisi izin verirse toplanabilir.',
        ],
        3,
        '442 sayılı Kanun m.25–30 hükümlerine göre köy ihtiyar meclisi **köy muhtarının başkanlığında** haftada en az bir defa toplanır (muhtar acil durumlarda da toplayabilir) ve kararlarını çoğunlukla alır.',
        '442 s. K. m. 25, m. 30'
      ),
      q(
        13,
        10,
        'İleri',
        'Olay: (H) Köyünde yapılan seçimde muhtar adayı (K) ile (L) eşit sayıda oy almışlardır. Seçim kurulu sonucu kesinleştirmek üzere işlem yapacaktır.\n\n2972 sayılı Kanun m.32 uyarınca köy muhtarlığı seçimlerinde **oyların eşitliği** hâlinde izlenecek usul aşağıdakilerden hangisidir?',
        [
          'En yaşlı aday otomatik olarak muhtar ilan edilir.',
          'En fazla vergi ödeyen aday muhtar seçilir.',
          'Kaymakam iki adaydan birini atar.',
          'Köy ihtiyar meclisinin doğal üyeleri iki adaydan birini seçer.',
          'Oyların eşitliği hâlinde **kura** çekilir ve kurada çıkan aday muhtar seçilmiş sayılır.',
        ],
        4,
        '2972 sayılı Kanun m.32 uyarınca köy muhtarı ve ihtiyar meclisi üyeliği seçimlerinde en çok oy alan seçilir; oyların eşitliği durumunda ilçe seçim kurulunca **kura** çekilerek kazanan belirlenir.',
        '2972 s. K. m. 32'
      ),
      q(
        13,
        11,
        'İleri',
        'Olay: (I) Köyünde yaşayan (M), köy muhtarlığına aday olmak istemektedir; ancak 19 yaşında ve ilköğretim mezunu olduğunu, ayrıca askerlik hizmetini henüz tecilli bulunduğunu belirtmiştir.\n\n442 sayılı Kanun ve 2972 sayılı Kanun m.31 çerçevesinde (M)’nin muhtar seçilme yeterliği hakkında ne söylenebilir?',
        [
          '2972 m.31 (6771/Anayasa 2017 değişiklikleri ve 2972 uyumu) uyarınca köy muhtarı seçilebilmek için 18 yaşını doldurmuş olmak, en az 6 aydan beri o köyde oturmak, kısıtlı/kamu hizmetinden yasaklı olmamak ve en az ilkokul/okuryazarlık koşulu (442 m.24 ve 2972 m.31 uyarınca **en az okuryazar olmak**) gerekir; askerlikle ilişiği olmamak/tecilli olmak da engel değildir. Dolayısıyla 19 yaşındaki (M) diğer şartları sağlıyorsa aday olabilir.',
          'Muhtar olabilmek için en az 25 yaş ve lise mezuniyeti zorunludur.',
          'Askere gitmemiş veya tecilli olan kişi muhtar seçilemez.',
          'Muhtar olmak için mutlaka 30 yaşını doldurmak gerekir.',
          'İlköğretim mezunu kişi yalnızca ihtiyar meclisi üyesi olabilir, muhtar olamaz.',
        ],
        0,
        '2972 sayılı Kanun m.31 (ve 2017 Anayasa değişikliği sonrası 18 yaş uyumu) uyarınca muhtar ve ihtiyar meclisi üyesi olabilmek için 18 yaşını doldurmuş olmak, seçimden en az 6 ay önce o köyde/mahallede oturuyor olmak, okuryazar olmak ve 2839 sayılı Kanundaki genel seçilme engellerinden (kısıtlılık, 1 yıl+ kasıtlı suç mahkûmiyeti, yüz kızartıcı suçlar) birini taşımamak yeterlidir; askerlik tecili engel değildir.',
        '442 s. K. m. 24; 2972 s. K. m. 31'
      ),
      q(
        13,
        12,
        'İleri',
        'Olay: (J) Köyünde köy ihtiyar meclisi toplantısında alınan bir karar tutanağına muhtarın mührü basılmış, ancak toplantıya katılan ihtiyar meclisi üyelerinin imzası alınmamıştır.\n\n442 sayılı Kanun m.30–32 ve idare hukuku şekil kuralları çerçevesinde bu kararın geçerliliği nedir?',
        [
          'Köy ihtiyar meclisi kararlarının toplantıya katılan muhtar ve üyelerce imzalanarak karar defterine işlenmesi zorunlu şekil şartıdır; yalnızca muhtar mührüyle oluşturulan ve üyelerin iradesini/imzasını taşımayan metin usul ve şekil yönünden hukuka aykırıdır.',
          'Muhtar mührü yeterlidir, üyelerin imzasına gerek yoktur.',
          'Yalnızca köy imamının imzası tüm üyelerin yerine geçer.',
          'Köy kararları yalnızca sözlü alınır, karar defteri tutulmaz.',
          'İmzalar yalnızca yıl sonunda topluca alınır.',
        ],
        0,
        '442 sayılı Kanun m.30–32 uyarınca köy ihtiyar meclisinin kararlarının meclis karar defterine yazılıp toplantıya katılan muhtar ve üyelerce imzalanması (veya mühürlenmesi) gerekir; muhtarın tek taraflı mührüyle üyelerin imzası olmadan meclis kararı oluşmuş sayılmaz.',
        '442 s. K. m. 30–32'
      ),
      q(
        13,
        13,
        'İleri',
        'Olay: (K) Köyünde ihtiyar meclisi, köy tüzel kişiliğine ait bir taşınır makineyi köylülere kiralama konusunda oylama yapmış; muhtar, 4 seçilmiş asıl üye ve 1 doğal üye (imam) toplantıya katılmıştır (öğretmen izinlidir). Oylamada 3 kabul, 3 ret oyu çıkmıştır.\n\n442 sayılı Kanun m.30 uyarınca bu oylamanın sonucu nedir?',
        [
          'Oylar eşit çıkınca karar kesinlikle reddedilir.',
          'Oyların eşit çıkması hâlinde **muhtarın bulunduğu taraf** çoğunluk sayılır ve o yönde karar verilmiş olur.',
          'İmamın oyu iki oy sayılır.',
          'Karar kaymakamın kura çekmesine bırakılır.',
          '6 kişi toplantı yeter sayısını sağlamaz.',
        ],
        1,
        '442 sayılı Kanun m.30 uyarınca ihtiyar meclisi kararlarını çoğunlukla alır; oyların eşitliği hâlinde ise **muhtarın bulunduğu tarafın** oyu üstün tutularak o yönde karar alınmış sayılır.',
        '442 s. K. m. 30'
      ),
      q(
        13,
        14,
        'İleri',
        'Olay: (L) Köyünde köy muhtarlığı seçimi yapılmış, ancak seçilen muhtar görevinin 2. yılında vefat etmiştir. İhtiyar meclisinin en yaşlı üyesi "artık yeni seçim yapmaya gerek yok, kalan 3 yılı ben muhtar olarak tamamlarım" demiştir.\n\n2972 sayılı Kanun m.33 uyarınca köy muhtarlığının boşalması hâlinde izlenecek hukuki usul nedir?',
        [
          'Kalan 3 yılı ihtiyar meclisinin en yaşlı üyesi muhtar olarak tamamlar.',
          'Köy ihtiyar meclisi kendi içinden kalan 3 yıl için gizli oyla yeni muhtar seçer.',
          '2972 m.33 uyarınca muhtarlık boşaldığında (genel mahalli seçimlere belirli bir kısa süre kalmadıkça; ara seçim takvimi içinde) durum seçim kuruluna bildirilir ve yeni muhtar seçimi (genel kural olarak haziran ayının ilk pazar günü yapılan ara seçimle) gerçekleştirilir; seçim yapılıncaya kadar ise göreve vali veya kaymakamın belirleyeceği/ihtiyar meclisinden bir vekil bakar.',
          'Kaymakam köy dışından kalıcı memur muhtar atar.',
          'Köy tüzel kişiliği seçime kadar fesholunur.',
        ],
        2,
        '2972 sayılı Kanun m.33 uyarınca köy muhtarlığının boşalması hâlinde seçim kuruluna bildirilir; boşalmayı takip eden yılın Haziran ayının ilk pazar günü (istisnai süre sınırları içinde değilse) köy derneği tarafından **yeni muhtar seçilir** ve seçime kadar muhtarlığa kaymakam veya valinin görevlendireceği/ihtiyar meclisi üyesi vekâlet eder.',
        '2972 s. K. m. 33'
      ),
      q(
        13,
        15,
        'Orta',
        '442 sayılı Köy Kanunu m.20–21 uyarınca köy derneğinin doğrudan yetkili olduğu işler arasında aşağıdakilerden hangisi yer alır?',
        [
          'Köy bütçesindeki günlük yakıt faturalarını onaylamak',
          'Köylü arasındaki küçük borç uyuşmazlıklarında uzlaştırma yapmak',
          'Köy sınır kâğıdını tek başına değiştirip resmîleştirmek',
          'Köyün isteğine bağlı (ihtiyari) işlerinden birini çoğunluk oyu ve mülki amir rızasıyla mecburi iş hâline getirmek ile köy muhtarı ve ihtiyar meclisi üyelerini seçmek',
          'Köy korucusunu doğrudan görevden almak',
        ],
        3,
        '442 sayılı Kanun m.12 ve m.20–21 uyarınca köy derneği; köy muhtarı ve ihtiyar meclisini seçer (2972 çerçevesinde) ve köyün ihtiyari işlerinden birini çoğunluk kararı (ve kaymakam/vali rızasıyla) mecburi iş hâline getirir. Bütçe ve uzlaştırma görevleri ise ihtiyar meclisine aittir.',
        '442 s. K. m. 12, m. 20–21'
      ),
      q(
        13,
        16,
        'İleri',
        'Olay: (M) Köyünde 4 yıllık görevinin son yılına giren ihtiyar meclisi üyelerinden biri görevinden istifa etmiştir. Köy muhtarı yedek listesinde 3 kişi daha bulunduğu hâlde ara seçim istemiştir.\n\n2972 sayılı Kanun m.33 uyarınca ihtiyar meclisi üyeliğinde boşalma olduğunda ne yapılır?',
        [
          'Tek bir ihtiyar meclisi üyeliği boşaldığında derhal ara seçim yapılır.',
          'Muhtar yerine köy imamına ikinci bir oy hakkı verilir.',
          'Yedek üye çağrılmaz, ihtiyar meclisi eksilen kadroyla devam eder.',
          'Kaymakam boşalan üyeliğe köyden birini atar.',
          'İhtiyar meclisi üyeliklerinde boşalma hâlinde ara seçim yapılmaz; sıra ile yedek üyelerden boşalan kadar üye asıl üyeliğe getirilir (ancak ihtiyar meclisi üye sayısı yedekler de bittikten sonra yarıdan aşağı düşerse seçim yenilenir).',
        ],
        4,
        '2972 sayılı Kanun m.33 uyarınca köy ihtiyar meclisi asıl üyeliklerinden boşalma olduğunda öncelikle yedek üyeler sırasıyla asıl üyeliğe davet edilir; ancak yedek üyeler de çağrıldıktan sonra üye sayısı **yarıdan aşağı düşerse** ihtiyar meclisi için yeni seçim yapılır.',
        '2972 s. K. m. 33'
      ),
      q(
        13,
        17,
        'İleri',
        'Olay: (N) Köyünde köyün ilkokulu taşımalı eğitim kapsamına alındığı için okul binası kapanmış ve köyde kadrolu öğretmen kalmamıştır. Yalnızca köyün camiinde görevli kadrolu bir imam bulunmaktadır.\n\n442 sayılı Kanun m.23 çerçevesinde bu durumda köy ihtiyar meclisinin doğal üyelik yapısı nasıl olur?',
        [
          'Köyün imamı ihtiyar meclisinin doğal üyesi olarak kalmaya devam eder; köyde görevli öğretmen bulunmadığı için öğretmene ait doğal üyelik fiilen boş kalır (dışarıdan başka bir köyün öğretmeni getirilmez).',
          'Öğretmen yoksa ihtiyar meclisi hiç toplanamaz.',
          'Öğretmenin yerine köy bakkalı doğal üye olur.',
          'İmamın da doğal üyeliği otomatik sona erer.',
          'İlçe millî eğitim müdürü toplantılara bizzat katılmak zorundadır.',
        ],
        0,
        '442 sayılı Kanun m.23 gereğince köyün imamı ve öğretmeni varsa ihtiyar meclisinin tabii üyeleridir. Köyde okul/öğretmen yoksa yalnızca mevcut imam tabii üye sıfatını sürdürür; dışarıdan ikame atama yapılmaz ve ihtiyar meclisinin çalışması durmaz.',
        '442 s. K. m. 23'
      ),
      q(
        13,
        18,
        'İleri',
        'Olay: (O) Köyünde yapılan köy ihtiyar meclisi seçimlerinde muhtarlık için adaylık koyan bir kişi, seçmenleri etkilemek amacıyla oy pusulasına kendi fotoğrafını bastırmış ve ilçe seçim kuruluna herhangi bir bildirim veya başvuru yapmaksızın yalnızca köy kahvehanesinde adaylığını ilan etmiştir.\n\n2972 sayılı Kanun m.30–32 çerçevesinde köy muhtarlığı seçim usulü hakkında hangisi doğrudur?',
        [
          'Köy seçimlerinde adaylık başvurusu yapılmaz; seçmenler pusulaya istedikleri köy seçmeninin adını yazar veya adaylar pusulalarını ilçe seçim kurulunun belirlediği kurallar ve oy pusulası şekline uygun olarak seçmene sunar (ancak parti amblemi/ünvanı kullanılamaz ve seçimler ilçe seçim kurulu yönetiminde yapılır).',
          'Köy muhtarlığı seçimleri kaymakamın atamasıyla yapılır, oy pusulası kullanılmaz.',
          'İlçe seçim kurulları köy seçimlerine hiç karışmaz.',
          'Köy seçimlerinde siyasi parti amblemi basılması zorunludur.',
          'Oy pusulalarını yalnızca köy muhtarı basar ve onaylar.',
        ],
        0,
        '2972 sayılı Kanun m.30–32 uyarınca köy muhtarı ve ihtiyar meclisi seçimleri **ilçe seçim kurulunun** yönetim ve denetiminde, birleşik oy pusulası olmadan (adayların hazırladığı/seçmenlerin yazdığı usule uygun beyaz kâğıttan oy pusulalarıyla), siyasi parti adaylığı ve amblemi olmaksızın çoğunluk sistemine göre yapılır.',
        '2972 s. K. m. 30–32'
      ),
      q(
        13,
        19,
        'İleri',
        'Olay: (P) Köyünde köy ihtiyar meclisinin bir toplantısında köy imamı ile ilgili şahsi bir mesken kira uyuşmazlığı veya ihtiyar meclisinin kendi köy imamı hakkındaki bir idari şikâyet yazısı görüşülmektedir.\n\n442 sayılı Kanun m.23 ve m.28–32 uyarınca imamın bu toplantıdaki oylamaya katılma durumu nedir?',
        [
          'İmam doğal üye olduğu için kendi hakkındaki kararda da oy kullanır.',
          'Kendisiyle doğrudan ilgili olan kararın görüşme ve oylamasına doğal üye de olsa katılamaz ve oy kullanamaz.',
          'İmam muhtardan izin alırsa oy kullanabilir.',
          'Yalnızca kaymakam katılamayacağına karar verebilir.',
          'İmam bu kararda çift oy kullanır.',
        ],
        1,
        'Tabii üyeler dâhil olmak üzere ihtiyar meclisi üyeleri kendilerini veya yakın hısımlarını doğrudan ilgilendiren işlerin görüşme ve oylamasına katılamazlar; tarafsızlık ilkesi tüm üyeler için geçerlidir.',
        '442 s. K. m. 23, m. 28–32'
      ),
      q(
        13,
        20,
        'İleri',
        '442 sayılı Köy Kanunu m.20–32 hükümlerinde düzenlenen köy organlarının birbirleriyle ilişkisi hakkında aşağıdaki ifadelerden hangisi **yanlıştır**?',
        [
          'Köy derneği köydeki tüm seçmenlerden oluşur ve muhtar ile ihtiyar meclisini seçer.',
          'Köy ihtiyar meclisi muhtarın başkanlığında haftada en az bir kez toplanır.',
          'Köy ihtiyar meclisi seçilmiş üyelerinin yanında köyün imamı ve öğretmeni de doğal üyedir.',
          'Köy ihtiyar meclisi kararlarında oylar eşit çıkarsa muhtarın bulunduğu taraf çoğunluk sayılır.',
          'Köy ihtiyar meclisi köy derneğinin aldığı tüm kararları kaymakama sormadan tek başına yürürlükten kaldırabilir.',
        ],
        4,
        'Köy derneği (tüm köy seçmenleri) ile kaymakam/vali onayıyla mecburiye dönüşen köy kararları veya kanuni yetkiler ihtiyar meclisince keyfi olarak kaldırılamaz; ayrıca köy kararları üzerindeki vesayet denetimi kaymakam ve valiye aittir. E seçeneği yanlıştır.',
        '442 s. K. m. 12, m. 20–32, m. 40'
      ),
    ],
  },
  {
    id: 'kanun-442-test-14',
    testNumber: 14,
    title: 'Test 14 · Köy Muhtarının Statüsü, Devlet ve Köy İşleri',
    articleRange: 'm. 33–39',
    focusSummary:
      'Muhtarın devletin mümessili ve köyün başı olarak ikili sıfatı, m.35–36’da sayılan devlet işleri (tebligat, askerlik, salgın hastalık, şüpheli kişi bildirimi, kanun duyurusu), m.37’deki köy işleri, muhtarlık ödeneği ve 3659/2108 sayılı Kanun kapsamında özlük/hukuki statü.',
    durationMinutes: 25,
    questions: [
      q(
        14,
        1,
        'İleri',
        'Olay: (A) Köyü muhtarı hakkında iki ayrı işlem tesis edilmiştir: (I) Köyde çıkan bulaşıcı hayvan hastalığını (şap) ilçe tarım müdürlüğüne ve kaymakama derhal bildirmemiştir; (II) İhtiyar meclisi kararı olmadan köy sandığından büyük miktarda inşaat malzemesi satın almıştır.\n\n442 sayılı Köy Kanunu m.33–37 çerçevesinde muhtarın bu iki fiili hangi sıfatı ve görev grubu kapsamında değerlendirilir?',
        [
          '(I) numaralı fiil muhtarın **devlet işleri** kapsamındaki görev ihlalidir (m.36); (II) numaralı fiil ise muhtarın **köy işleri** kapsamındaki bütçe ve ihtiyar meclisiyle çalışma görevine aykırılığıdır (m.37).',
          'Her ikisi de yalnızca köy işidir.',
          'Her ikisi de yalnızca devlet işidir.',
          '(I) köy işi, (II) devlet işidir.',
          'Muhtarın hiçbir bildirim ve bütçe sorumluluğu yoktur.',
        ],
        0,
        '442 sayılı Kanun m.34–37 muhtarın görevlerini ikiye ayırır: (1) Devlet işleri (m.35–36): kanun ve emirleri duyurmak, bulaşıcı insan ve hayvan hastalıklarını derhal hükümete bildirmek, askerlik/nüfus/güvenlik bildirimlerini yapmak vb. (2) Köy işleri (m.37): ihtiyar meclisiyle danışıp karar almak, köy işlerini yürütmek ve bütçeyi usulüne göre harcamak.',
        '442 s. K. m. 34–37'
      ),
      q(
        14,
        2,
        'İleri',
        'Olay: (B) Köyü muhtarı, devletin köydeki temsilcisi sıfatıyla köy sınırları içinde hakkında yakalama kararı bulunan şüpheli kişilerin saklandığını öğrenmiş; ancak "ben kolluk görevlisi değilim, jandarmaya bildirmek zorunda değilim" diyerek hiçbir bildirimde bulunmamıştır.\n\n442 sayılı Kanun m.36 uyarınca muhtarın bu tutumu hukuka uygun mudur?',
        [
          'Evet, muhtarın güvenlik veya şüpheli kişi bildirim görevi yoktur.',
          'Hayır; 442 m.36’nın açık hükmü uyarınca köy içinde şüpheli kimseler veya suçlular görüldüğünde hükümete (jandarma/polise/kaymakamlığa) haber vermek ve köyün dirlik ve düzenini korumak muhtarın devlet işlerinden doğan kanuni görevidir.',
          'Evet, bu görev yalnızca köy bekçisinin görevidir.',
          'Hayır, muhtar şüpheli kişiyi bizzat yakalayıp köy odasında 30 gün hapsetmek zorundadır.',
          'Muhtar yalnızca köy derneği izin verirse jandarmaya haber verir.',
        ],
        1,
        '442 sayılı Kanun m.36 gereğince köyde şüpheli kimseleri veya suç işleyenleri haber alıp en yakın karakola/hükümete bildirmek ve köyün dirlik-düzenliğini korumak muhtarın **devlet işlerinden** doğan açık kanuni görevidir.',
        '442 s. K. m. 36'
      ),
      q(
        14,
        3,
        'İleri',
        'Olay: (C) Köyüne gelen icra müdürlüğü memuru ile mahkeme tebligat görevlisi, köydeki bir borçluya ödeme emri tebliğ etmek ve haciz işlemi yapmak üzere muhtardan kanuni yardım ve tebligat muhatabının ikametgâhının tespitini istemiştir.\n\n442 sayılı Kanun m.36 ve 7201 sayılı Tebligat Kanunu çerçevesinde muhtarın bu konudaki hukuki yükümlülüğü nedir?',
        [
          'Muhtar devlet memuru olmadığı için icra ve tebligat işlerine yardım edemez.',
          'Muhtar ancak ihtiyar meclisi onaylarsa yardım edebilir.',
          '442 m.36 ve 7201 sayılı Tebligat Kanunu m.21 uyarınca muhtar, tebligat ve haciz/vergi tahsili gibi devlet görevlilerinin köydeki resmî işlemlerinde kendilerine yardım etmek ve kanunen muhtara bırakılan tebligat evrakını teslim almak zorundadır.',
          'Muhtar yalnızca kendi akrabalarına yapılan tebligatlarda görev yapar.',
          'Muhtar tebligat için devlet memurundan ayrıca ücret keser.',
        ],
        2,
        '442 sayılı Kanun m.36’nın devlet işleri arasında saydığı görevler arasında mahkeme/icra/vergi tahsilat memurlarına yardım etmek yer alır; ayrıca 7201 sayılı Tebligat Kanunu m.21 gereği muhatap bulunamadığında tebliğ evrakı muhtara imza karşılığı teslim edilir.',
        '442 s. K. m. 36; 7201 s. K. m. 21'
      ),
      q(
        14,
        4,
        'Orta',
        '442 sayılı Köy Kanunu m.33–35 uyarınca köy muhtarının hukuki statüsü hakkında aşağıdakilerden hangisi **doğrudur**?',
        [
          'Muhtar merkezi idare tarafından atanan 657’ye tabi kadrolu bir memurdur.',
          'Muhtar yalnızca köy tüzel kişiliğini temsil eder; hiçbir devlet görevi yoktur.',
          'Muhtar yalnızca devlet işlerinden sorumludur; köy işlerine karışmaz.',
          'Muhtar seçimle işbaşına gelen ikili sıfatlı bir kamu görevlisidir: köy işlerinde köy tüzel kişiliğinin başı ve temsilcisi, devlet işlerinde ise kaymakamın (merkezde valinin) emri altında hükümetin temsilcisidir.',
          'Muhtar il genel meclisinin doğal üyesidir.',
        ],
        3,
        '442 sayılı Kanun m.33–34 gereğince köy muhtarı hem köy tüzel kişiliğinin başı ve temsilcisi (köy işleri) hem de kaymakam/valinin emrinde devletin köydeki temsilcisidir (devlet işleri).',
        '442 s. K. m. 33–34'
      ),
      q(
        14,
        5,
        'İleri',
        'Olay: (D) Köyü muhtarı, ilçe kaymakamlığından gönderilen ve köy halkını ilgilendiren yeni bir tarımsal destekleme ve askerlik yoklaması duyurusunu "köy ihtiyar meclisi bunu onaylamadı" gerekçesiyle halka ilan etmemiştir.\n\n442 sayılı Kanun m.35–36 uyarınca muhtarın bu gerekçesi geçerli midir?',
        [
          'Evet, her duyuru için köy ihtiyar meclisi kararı şarttır.',
          'Evet, askerlik duyurusu köyün ihtiyari işlerindendir.',
          'Evet, kaymakamlık duyurularını köy derneği oylamalıdır.',
          'Hayır, yalnızca vali isterse ilan edilir.',
          'Hayır; hükümet tarafından gönderilen kanunları, kararları ve resmî emirleri köy halkına anlatmak ve duyurmak muhtarın **devlet işlerinden** olup ihtiyar meclisinin onayına tabi değildir; muhtar kaymakamın emrini derhal yerine getirmek zorundadır.',
        ],
        4,
        '442 sayılı Kanun m.34–36 uyarınca muhtar devlet işlerinde köy ihtiyar meclisinin değil **kaymakamın (merkezde valinin)** emri altındadır; kanunları, nizamları ve hükümet emirlerini köylüye duyurmak zorundadır.',
        '442 s. K. m. 34–36'
      ),
      q(
        14,
        6,
        'İleri',
        'Olay: (E) Köyünde görev yapan köy muhtarı hakkında, muhtarlığın resmî mührünü kullanarak gerçeğe aykırı ikametgâh belgesi ve sahte köy senedi düzenlediği iddiasıyla adli soruşturma açılacaktır.\n\n442 sayılı Kanun, 4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun ve TCK açısından muhtarın ceza yargılaması usulü hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Görevleri sebebiyle işledikleri suçlar hakkında 4483 sayılı Kanun uyarınca soruşturma izni (ilçede kaymakam, il merkezinde vali tarafından) prosedürü uygulanır ve muhtar görevle ilgili suçlarda kamu görevlisi sayılır.',
          'Muhtarlar hiçbir suçtan dolayı yargılanamaz.',
          'Muhtarlar yalnızca köy ihtiyar meclisinin izniyle yargılanır.',
          'Muhtarlar hakkında 4483 sayılı Kanun hiç uygulanmaz; doğrudan meclis başkanı izin verir.',
          'Muhtarların sahte belge düzenlemesi yalnızca disiplin cezasına tabidir.',
        ],
        0,
        '4483 sayılı Kanun m.2 ve m.3 uyarınca köy muhtarları görevleri sebebiyle işledikleri suçlardan dolayı 4483 sayılı Kanuna tabidir ve haklarında soruşturma izni vermeye ilçelerde **kaymakam**, il merkezinde **vali** yetkilidir (ancak 3628 sayılı Kanun kapsamındaki rüşvet, zimmet, irtikâp vb. suçlarda doğrudan savcılık soruşturması yapılır).',
        '442 s. K. m. 34; 4483 s. K. m. 2–3'
      ),
      q(
        14,
        7,
        'İleri',
        'Olay: (F) Köyünde muhtar, 2108 sayılı Kanun uyarınca aylık ödenek almakta iken, aynı zamanda köy bütçesinden kendisine ilave yüksek bir "muhtar maaşı" bağlanması için ihtiyar meclisine karar aldırmıştır.\n\n2108 sayılı Muhtar Ödenek ve Sosyal Güvenlik Yasası ile 442 sayılı Kanun çerçevesinde bu durumun hukuki değerlendirmesi nedir?',
        [
          '2108 sayılı Kanun uyarınca köy ve mahalle muhtarlarına devlet bütçesinden kanuni gösterge üzerinden aylık ödenek ve sosyal güvenlik primi desteği sağlanır; bunun dışında kanuni dayanağı olmaksızın köy bütçesinden kendilerine keyfi ek maaş bağlanması mevzuata aykırıdır.',
          'Muhtarlar devletten hiçbir ödenek alamaz, maaşlarını yalnızca salmadan alırlar.',
          'İhtiyar meclisi muhtara istediği kadar maaş bağlayabilir.',
          'Muhtarlık tamamen fahri olup hiçbir ödenek ve sigorta hakkı yoktur.',
          'Muhtar maaşını il genel meclisi belirler.',
        ],
        0,
        '2108 sayılı Kanun uyarınca köy ve mahalle muhtarlarına İçişleri Bakanlığı bütçesinden kanunla belirlenen gösterge rakamı üzerinden aylık **muhtar ödeneği** ödenir ve SGK primleri karşılanır; muhtar ihtiyar meclisi kararıyla köy bütçesinden kendine ayrı maaş bağlayamaz.',
        '442 s. K. m. 33; 2108 s. K.'
      ),
      q(
        14,
        8,
        'Orta',
        '442 sayılı Köy Kanunu m.37’de sayılan muhtarın **köy işleri** arasında aşağıdakilerden hangisi **yer almaz**?',
        [
          'İhtiyar meclisi ile görüşüp danışarak mecburi ve ihtiyari işleri yaptırmak',
          'Köy işleri için harcanacak paraları toplamak ve bütçe dâhilinde harcamak',
          'Köy tüzel kişiliğini mahkemelerde davacı veya davalı olarak temsil etmek',
          'Köy işlerinde harcamalara ilişkin emir vermek ve kayıtları tutmak',
          'Köy sınırları içindeki vatandaşların özel ceza davalarında hâkim sıfatıyla hüküm kurmak',
        ],
        4,
        'Muhtarın yargı yetkisi yoktur; m.37 kapsamında ihtiyar meclisiyle çalışmak, bütçeyi toplamak-harcamak, emir vermek ve köyü yargıda temsil etmek muhtarın köy işleridir. Ceza yargılaması yalnızca bağımsız mahkemelere aittir.',
        '442 s. K. m. 37; Anayasa m. 9'
      ),
      q(
        14,
        9,
        'İleri',
        'Olay: (G) Köyü muhtarı, köy halkından birinin vefatı üzerine defin ruhsatı ve ölüm bildirimi işlemlerini yapmaktan kaçınmıştır.\n\n442 sayılı Kanun m.36 ve nüfus/sağlık mevzuatı uyarınca köyde doğan veya ölenlerin nüfusa ve ilgili mercilere bildirilmesi görevi kime aittir?',
        [
          'Yalnızca köyün imamına',
          'Köy muhtarının devlet işlerinden doğan görevleri arasındadır (ilgili mevzuattaki sürelerde nüfus idaresine ve sağlık birimine bildirmekle yükümlüdür).',
          'Yalnızca il özel idaresine',
          'Yalnızca komşu belediyeye',
          'Muhtarın nüfus veya ölüm bildirimiyle hiçbir ilgisi yoktur.',
        ],
        1,
        '442 sayılı Kanun m.36 ile 5490 sayılı Nüfus Hizmetleri Kanunu ve Umumi Hıfzıssıhha mevzuatı çerçevesinde köyde meydana gelen doğum, ölüm ve salgın hastalık vakalarını yetkili makamlara bildirmek muhtarın devlet işlerinden doğan görevidir.',
        '442 s. K. m. 36; 5490 s. K.'
      ),
      q(
        14,
        10,
        'İleri',
        'Olay: (H) Köyünde muhtar, köyün mecburi işlerinden biri olan okul çeşmesinin onarımı için ihtiyar meclisinin hiç karar almadığı bir kalemden yüksek tutarlı borç senedi imzalayarak köyü borçlandırmıştır.\n\n442 sayılı Kanun m.37 ve m.44 çerçevesinde muhtarın ihtiyar meclisi kararı olmadan köyü ağır borç altına sokmasının hukuki sonucu nedir?',
        [
          'Muhtar tek başına köyü istediği kadar borçlandırabilir.',
          'Köy derneği sonradan onaylamazsa bile borç geçerlidir.',
          'Muhtarın tek başına bütçe ve ihtiyar meclisi kararı olmaksızın köyü borçlandırma yetkisi yoktur; usulsüz işlem kaymakamlık vesayet denetimine ve şahsi sorumluluğa/tazminata konu olur.',
          'Borcu otomatik olarak il özel idaresi öder.',
          'Senedi köy kâtibi imzalamışsa geçerli olur.',
        ],
        2,
        '442 sayılı Kanun m.37 gereğince muhtar köy işlerini **ihtiyar meclisiyle danışarak ve karar alarak** yürütür, köy bütçesi ve m.44 denetimi dışında tek taraflı borçlanma yetkisi yoktur; yetkisiz işlem şahsi mali sorumluluk doğurur.',
        '442 s. K. m. 37, m. 44'
      ),
      q(
        14,
        11,
        'İleri',
        'Olay: (I) Köyü muhtarı 2 aylık bir sağlık raporu alarak tedavi için başka bir şehre gitmiştir. Muhtar giderken kendi oğlu olan (V)’ye muhtarlık mührünü bırakmış ve köy işlerini yürütmesini istemiştir.\n\n442 sayılı Kanun m.33/son ve 2972 sayılı Kanun çerçevesinde muhtarın geçici yokluğunda muhtarlık görevine kim vekâlet eder?',
        [
          'Muhtar mührü istediği yakınına devredebilir.',
          'Köy korucusu otomatik olarak muhtar vekili olur.',
          'Kaymakamlık veya ilçe seçim kurulunca atanan dışarıdan bir kayyum',
          'Muhtar izinli, raporlu veya geçici olarak görev başında bulunmadığı hâllerde, mührü ve görevi köy ihtiyar meclisi üyelerinden birine (veya ilgili mülki amirin uygun göreceği ihtiyar meclisi üyesine) bırakır; ihtiyar meclisi üyesi olmayan oğluna mührü devretmesi hukuka aykırıdır.',
          'Köyün öğretmeni kanunen otomatik muhtar vekili olur.',
        ],
        3,
        '442 sayılı Kanun ve muhtarlık mevzuatı uyarınca muhtar geçici yokluğunda veya izinli olduğunda muhtarlık görevi ve resmî mühür **köy ihtiyar meclisi üyelerinden birine** (kaymakamın bilgisi/görevlendirmesi dâhilinde) teslim edilir; aile bireylerine mühür bırakılamaz.',
        '442 s. K. m. 33'
      ),
      q(
        14,
        12,
        'İleri',
        'Olay: (J) Köyü muhtarı, devlet işlerinden olan bir askerlik yoklama celbini ilgili gence tebliğ etmiş; ayrıca köy sınırları içindeki iki tarla sahibinin arasındaki sınır uyuşmazlığında da kaymakamlığa danışmadan kesin tapu tescil kararı vermiştir.\n\n442 sayılı Kanun m.35–38 uyarınca muhtarın yaptığı bu iki işlemden hangisi yetki gasbı niteliğindedir?',
        [
          'Her iki işlem de muhtarın görevidir.',
          'Askerlik tebligatı yetki dışıdır, tapu kararı muhtarındır.',
          'Her iki işlem de yetki dışıdır.',
          'Muhtarlık yalnızca nüfus cüzdanı basabilir.',
          'Askerlik duyurusu ve tebligat muhtarın devlet işleri arasındadır (m.36); buna karşılık tapu ve mülkiyet uyuşmazlıklarında kesin tapu tescil kararı vermek tamamen **yargı organlarının ve tapu/kadastro idaresinin** yetkisinde olduğundan muhtarın bu işlemi açık yetki gasbıdır ve yok hükmündedir.',
        ],
        4,
        '442 m.36’ya göre askerlik işlemlerinde duyuru ve tebligat yardımı muhtarın görevidir; ancak özel kişiler arasındaki mülkiyet ihtilaflarında kesin tapu kararı verme yetkisi adli yargı ve tapu idaresine aittir, muhtarın böyle bir kararı yok hükmündedir.',
        '442 s. K. m. 36'
      ),
      q(
        14,
        13,
        'Orta',
        '442 sayılı Köy Kanunu m.38 uyarınca muhtarın **köy adına yaptığı hukuki işlemlerde** ve sözleşmelerde muhatap olan üçüncü kişilerin dikkat etmesi gereken temel kural aşağıdakilerden hangisidir?',
        [
          'Köy muhtarının tek başına köyü borçlandıran önemli tasarrufları değil, köy ihtiyar meclisinin kararı ve gerektiğinde mülki amirlik onayına dayalı kararların varlığı esas alınır.',
          'Muhtarın her sözlü vaadi köyü bağlar.',
          'Sözleşmeleri yalnızca köy öğretmeni onaylar.',
          'Köy sözleşmeleri için mutlaka noter ve TBMM onayı gerekir.',
          'Köy tüzel kişiliği hiç sözleşme yapamaz.',
        ],
        0,
        '442 m.37–38 gereğince muhtar yürütme ve temsil organı olarak işlemleri köy ihtiyar meclisinin kararlarına ve kanundaki onay/denetim kurallarına (m.40–44) uygun olarak yapar.',
        '442 s. K. m. 37–38, m. 44'
      ),
      q(
        14,
        14,
        'İleri',
        'Olay: (K) Köyü muhtarı hakkında "köy muhtarlığı ile bağdaşmayan ticari şirket yöneticiliği" yaptığı ve aynı zamanda köyün ihalesine kendi adına teklif verdiği şikâyet edilmiştir.\n\n442 sayılı Kanun ve 2972 sayılı Kanun çerçevesinde muhtarların ihaleye katılma yasağı ve kamu göreviyle bağdaşmazlık durumu hakkında hangisi doğrudur?',
        [
          'Muhtar köy tüzel kişiliğinin yürütme ve ihale/harcama organı başı olduğundan kendi köyünün açtığı ihalelere ve taahhüt işlerine bizzat veya dolaylı olarak giremez (kamu ihale mevzuatı m.11 ve TCK çıkar çatışması/ihaleye fesat ilkeleri); ayrıca muhtarların özel ticari faaliyetleri kural olarak 657 m.28 memur yasağına tabi olmamakla birlikte görevle çıkar çatışması yasaktır.',
          'Muhtarlar tıpkı 657 memurları gibi hiçbir şekilde tarım veya ticaret yapamaz.',
          'Muhtar kendi köyünün her ihalesini doğrudan kendi firmasına verebilir.',
          'Köy muhtarı aynı anda iki ayrı köyde muhtarlık yapabilir.',
          'Muhtarlık görevi sırasında milletvekili olunabilir.',
        ],
        0,
        'Köy muhtarları 657’ye tabi devlet memuru olmadıklarından tarım veya özel işlerini sürdürebilirler (memurlardaki mutlak ticaret yasağı uygulanmaz); ancak 4734 m.11 ve 2886/genel kamu ihale hukuku ile tarafsızlık ilkesi gereği ihale yetkilisi/temsilcisi oldukları kendi köylerinin ihalelerine ve sözleşmelerine yüklenici olarak giremezler.',
        '442 s. K. m. 33, m. 37; 4734 s. K. m. 11'
      ),
      q(
        14,
        15,
        'İleri',
        'Olay: (L) Köyü muhtarı, ilçe kaymakamının yazılı emrine rağmen köydeki kuduz şüpheli başıboş hayvan vakasını ve salgın tehlikesini yetkili sağlık/tarım birimlerine bildirmemiş ve ayrıca köy bütçesinden bir yakınına karşılıksız para ödemiştir.\n\n442 sayılı Kanun m.36 ve m.41 açısından kaymakamın başvurabileceği doğrudan disiplin/görevden alma süreci nedir?',
        [
          'Kaymakam muhtarı doğrudan 6 ay hapse mahkûm eder.',
          'Kaymakam önce muhtarı yazılı ihtar/uyarı ile görevini yapmaya davet eder; muhtar yine yapmaz ve savsaklamaya devam ederse **ilçe idare kurulu** (merkez ilçede il idare kurulu) kararıyla muhtarın görevine son verilmesi/görevden uzaklaştırılması süreci işletilir (ayrıca kamu zararı ve adli süreç de başlatılır).',
          'Kaymakam bu konuda hiçbir şey yapamaz, yalnızca köy derneğinin toplanmasını bekler.',
          'Muhtarı yalnızca il genel meclisi görevden alır.',
          'Muhtarlık seçimi yapılmaksızın kaymakam kendi memurunu kalıcı muhtar atar.',
        ],
        1,
        '442 sayılı Kanun m.41’in açık düzenlemesine göre köy muhtarı köy işlerini ve kanunlarla verilen diğer işleri yapmazsa kaymakam (merkezde vali) ihtar eder; buna rağmen yapmazsa **ilçe idare kurulu** (merkezde il idare kurulu) kararıyla görevden alınır/düşürülür (yargı yolu açıktır).',
        '442 s. K. m. 36, m. 41'
      ),
      q(
        14,
        16,
        'İleri',
        'Olay: (M) Köyü muhtarı, köy halkından bir kişinin köyde yeni bir ev yaparken ruhsat veya köy yerleşik alanı bildirimine uymadan köy yolunu işgal ettiğini görmüştür.\n\n442 sayılı Kanun m.36–37 ve 3194 sayılı Kanun çerçevesinde muhtarın bu durumdaki görevi nedir?',
        [
          'Muhtar yol işgalini görmezden gelir, hiçbir yetkisi yoktur.',
          'Muhtar ihtiyar meclisiyle binayı kendisi dinamitle yıkar.',
          'Muhtar köy içi yol ve orta malı işgallerini önlemekle görevli olup ihtiyar meclisiyle tutanak tutup durumu 3091 sayılı Kanun ve 3194 sayılı İmar Kanunu çerçevesinde mülki idare amirliğine (kaymakamlık/il özel idaresi) bildirmekle yükümlüdür.',
          'Muhtar yol işgal eden kişiye tapu verir.',
          'Yol işgallerine yalnızca belediye zabıtası bakar.',
        ],
        2,
        '442 sayılı Kanun m.13, m.36–37 gereğince köy yollarını korumak ve köy düzenine aykırı inşaat/işgalleri tespit edip yetkili makamlara (kaymakamlık ve il özel idaresine) bildirmek muhtarın temel görevlerindendir.',
        '442 s. K. m. 13, m. 36–37'
      ),
      q(
        14,
        17,
        'İleri',
        'Olay: (N) Köyü muhtarının köy işlerini yürütürken **köy kâtibi** ve **köy korucusu** üzerindeki hiyerarşik konumu tartışılmaktadır.\n\n442 sayılı Kanun m.37 ve m.68–86 uyarınca muhtarın köy görevlileri üzerindeki yetkisi nasıldır?',
        [
          'Köy korucusu ve kâtibi muhtara tamamen bağımsızdır, emir almazlar.',
          'Köy korucusunu yalnızca jandarma komutanı yönetir, muhtar karışamaz.',
          'Köy kâtibini il genel meclisi başkanı yönetir.',
          'Köy muhtarı köy idaresinin başı sıfatıyla köy korucusu ve köy kâtibinin amiri olup bunların görevlerini mevzuata ve ihtiyar meclisi kararlarına uygun yürütmelerini sağlar ve denetler (atama ve görevden alma usullerindeki kaymakamlık onay/denetim yetkileri saklıdır).',
          'Köyde kâtip ve korucu çalıştırılması yasaktır.',
        ],
        3,
        '442 sayılı Kanun m.33, m.37 ve m.68–86 uyarınca köy muhtarı köy hizmetlerinin yürütülmesinde köy personelinin (köy kâtibi ve köy korucusu) idari amiridir; korucunun seçim/onay ve denetiminde ihtiyar meclisi ve kaymakamlık yetkileriyle birlikte çalışır.',
        '442 s. K. m. 37, m. 68–86'
      ),
      q(
        14,
        18,
        'Orta',
        '442 sayılı Köy Kanunu m.35–36’da yer alan muhtarın **devlet işleri** kapsamındaki görevlerinden biri aşağıdakilerden hangisidir?',
        [
          'Köyde hamam ve çamaşırlık yaptırmak',
          'Köy bütçesinden köy meydanına ağaç diktirmek',
          'Köy içindeki özel tarım makinelerini köylülere kiralamak',
          'Köy meclisi kararıyla köy odası inşa etmek',
          'Hükümetçe bildirilen kanun ve nizamları köylüye ilan etmek, askerlik, nüfus, bulaşıcı hastalık ve şüpheli şahıs bildirimlerini yapmak',
        ],
        4,
        'Hamam-çamaşırlık yaptırmak, ağaç dikmek, tarım makinesi kiralamak ve köy odası yapmak köy işleridir (m.13–14, m.37); kanun ve emirleri ilan etmek, askerlik, nüfus, salgın hastalık ve güvenlik bildirimlerini yapmak ise m.35–36 uyarınca muhtarın **devlet işleri** kapsamındadır.',
        '442 s. K. m. 35–36'
      ),
      q(
        14,
        19,
        'İleri',
        'Olay: (O) Köyünde yeni seçilen muhtar, göreve başlamak üzere eski muhtardan köy mührünü, köy karar defterini, gelir-gider defterini ve köy sandığı mevcudunu devralacaktır. Ancak eski muhtar mührü ve defterleri teslim etmeyi reddetmektedir.\n\n442 sayılı Kanun ve idare hukuku çerçevesinde bu durumda başvurulacak işlem nedir?',
        [
          'Yeni muhtar kendi adına yeni bir mühür bastırıp eski defterleri yok sayar.',
          'Durum ilçe kaymakamlığına (merkezde valiliğe) bildirilir; mülki idare amirinin gözetiminde devir-teslim sağlanır ve resmî mühür/defterleri teslimden kaçınan eski muhtar hakkında TCK kapsamında resmî belge/görev tesliminden kaçınma ve görevi kötüye kullanma yönünden adli/idari işlem yapılır.',
          'Köy derneği toplanıp eski muhtara 1 ay hapis cezası verir.',
          'Eski muhtar isterse defterleri hatıra olarak saklayabilir.',
          'Devir teslim işlemi 1 yıl sonra yapılır.',
        ],
        1,
        'Resmî mühür, köy karar defteri ve sandık belgeleri şahsa değil kamu tüzel kişiliğine aittir. Teslim edilmemesi hâlinde kaymakamlık marifetiyle zorunlu devir-teslim sağlanır ve TCK çerçevesinde adli süreç işletilir.',
        '442 s. K. m. 33, m. 37'
      ),
      q(
        14,
        20,
        'İleri',
        'Olay: (P) Köyünde muhtar, 657 sayılı Kanun kapsamındaki bir devlet memuru olmadığı hâlde kendi köyüne ait bir kamu hizmetini yerine getirirken köydeki bir vatandaşa ağır ihmal sonucu zarar vermiştir.\n\nAnayasa m.129/5 ve İdare Hukuku sorumluluk ilkeleri gereğince zarar gören vatandaşın açacağı tazminat davasının muhatabı ve rücu süreci nasıl işler?',
        [
          'Anayasa m.129/5 gereğince muhtarın kamu görevini yürütürken (köy hizmeti sırasında) üçüncü kişilere verdiği zararlardan dolayı doğrudan ilgili idare (köy işi ise köy tüzel kişiliği, devlet işi ise ilgili merkezi idare/İçişleri Bakanlığı) aleyhine tam yargı davası açılır; idare ödediği tazminatı kusurlu muhtara rücu eder.',
          'Vatandaş hiçbir zaman idareye dava açamaz, yalnızca muhtara dava açar.',
          'Muhtarlar kamu hizmeti yürütürken verdikleri zararlardan rücu dâhil tamamen muaftır.',
          'Dava yalnızca köy ihtiyar meclisinin şahıslarına açılır.',
          'Tazminatı il genel meclisi başkanı şahsen öder.',
        ],
        2,
        'Anayasa m.129/5 uyarınca memurlar ve diğer kamu görevlilerinin (muhtar dâhil) yetkilerini kullanırken işledikleri kusurlardan doğan tazminat davaları, ancak idare aleyhine açılabilir (köy işinde köy tüzel kişiliği, devlet işinde devlet idaresi) ve idare kusurlu kamu görevlisine rücu hakkını saklı tutar.',
        'Anayasa m. 129/5; 442 s. K. m. 33–37'
      ),
    ],
  },
];
