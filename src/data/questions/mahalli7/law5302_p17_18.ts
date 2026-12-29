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
) => qMahalliLaw('5302', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_5302_P17_18: AnayasaTestPack[] = [
  {
    id: 'kanun-5302-test-17',
    testNumber: 17,
    title: 'Test 17 · Stratejik Plan, Bütçe Takvimi, Kesin Hesap ve Borçlanma',
    articleRange: 'm. 31, m. 37–54',
    focusSummary:
      'Stratejik plan ve yıllık performans programı süreleri, Eylül-Kasım bütçe takvimi, Mart-Mayıs kesin hesap ve faaliyet raporu takvimi, %100 borç stoku sınırı, %10 üstü iç borçlanmada İçişleri Bakanlığı onayı, tahvil ihracı ile bütçe içi işletme ve şirket kuruluşu.',
    durationMinutes: 25,
    questions: [
      q(
        17,
        1,
        'İleri',
        'Olay: (A) İl Özel İdaresinde yeni bir mali yıl bütçe tasarısı ve geçmiş yılın kesin hesabı hazırlanmaktadır. Mali işler müdürü, belediye bütçe ve kesin hesap takvimiyle il özel idaresi takviminin birebir aynı olduğunu ileri sürerek bütçe tasarısını Ekim ayı başında meclise, kesin hesabı ise Nisan ayı içinde encümene sunmuştur.\n\n5302 sayılı Kanun m.45 ve m.47 ile 5393 sayılı Kanun m.62 ve m.64 karşılaştırıldığında bu takvim hatası aşağıdakilerin hangisinde doğru açıklanmıştır?',
        [
          '5302 sayılı Kanun m.45 uyarınca il özel idaresi bütçe tasarısı Eylül ayı başında encümene, Kasım ayı başında ise il genel meclisine sunulur (belediyede Ekim başında meclise sunulur); m.47 uyarınca kesin hesap ise Mart ayı içinde encümene, Mayıs ayı toplantısında meclise sunulur (belediyede Nisan’da encümene sunulur).',
          'İl özel idarelerinde bütçe Ağustos’ta, kesin hesap Haziran’da sunulur.',
          'Her iki idarede de tüm bütçe ve kesin hesap tarihleri birebir aynıdır.',
          'İl özel idaresi bütçesi yalnızca valinin imzasıyla yürürlüğe girer, meclise sunulmaz.',
          'Kesin hesap yalnızca Aralık ayında il encümenince onaylanır.',
        ],
        0,
        '5302 sayılı Kanun m.45’e göre vali tarafından hazırlanan bütçe tasarısı **Eylül** ayı başında il encümenine sunulur ve **Kasım** ayı başında il genel meclisine verilir (5393’te belediye bütçesi Ekim başında meclise sunulur). m.47’ye göre ise kesin hesap **Mart** ayı içinde encümene sunulur ve **Mayıs** ayı toplantısında meclisçe görüşülerek karara bağlanır (belediyede Nisan’da encümene sunulur).',
        '5302 s. K. m. 45, m. 47; 5393 s. K. m. 62, m. 64'
      ),
      q(
        17,
        2,
        'İleri',
        'Olay: (B) İl Özel İdaresinin kesinleşmiş en son yıl bütçe gelirleri toplamı 200 milyon TL’dir ve Vergi Usul Kanunu uyarınca belirlenen yeniden değerleme oranı %25’tir. İdarenin mevcut borç stoku 150 milyon TL’dir. İl özel idaresi yeni bir kırsal altyapı yatırımı için 35 milyon TL tutarında yeni iç borçlanma yapmak istemektedir.\n\n5302 sayılı Kanun m.51/d-e hükümleri çerçevesinde bu borçlanmanın yapılabilmesi için aranan karar yeter sayısı ve onay mercii nedir?',
        [
          'Yeniden değerlemeli bütçe geliri 250 milyon TL’nin %10’unu aşmadığı için yalnızca encümen kararı yeterlidir.',
          'Artırılmış bütçe geliri 250 milyon TL olup (%100 stok limiti 250 milyon TL’dir; 150+35=185 milyon TL stok limiti içindedir); ancak 35 milyon TL tutarındaki yeni borçlanma 250 milyon TL’nin %10’unu (25 milyon TL’yi) aştığı için il genel meclisi üye tam sayısının salt çoğunluğu kararı ve **İçişleri Bakanlığının onayı** şarttır.',
          'Onay mercii Çevre, Şehircilik ve İklim Değişikliği Bakanlığıdır.',
          'Borç stoku 200 milyon TL’yi geçemez.',
          'İl özel idareleri iç borçlanma yapamaz, yalnızca dış borçlanma yapabilir.',
        ],
        1,
        '5302 sayılı Kanun m.51/d-e uyarınca il özel idaresinin toplam borç stoku en son kesinleşmiş bütçe gelirlerinin VUK yeniden değerleme oranıyla artırılmış tutarını (200 × 1,25 = 250 milyon TL) aşamaz (150+35 = 185 milyon TL sınır içindedir). Ancak yıllık artırılmış gelirin %10’unu (25 milyon TL) aşan iç borçlanmalarda il genel meclisi üye tam sayısının salt çoğunluğu kararı yanında **İçişleri Bakanlığının onayı** gerekir (belediyelerden farklı olarak Bakanlık İçişleri Bakanlığıdır).',
        '5302 s. K. m. 51'
      ),
      q(
        17,
        3,
        'İleri',
        'Olay: Mahalli idareler genel seçimleri 31 Mart tarihinde yapılmış ve (C) İl Özel İdaresinde yeni vali görevi başında iken stratejik plan ve yıllık performans programı hazırlıklarına başlanmıştır.\n\n5302 sayılı Kanun m.31’e göre valinin **stratejik planı** ve **yıllık performans programını** hazırlayıp il genel meclisine sunma zamanlaması ve katılım şartı nedir?',
        [
          'Stratejik plan yalnızca nüfusu 50.000’i aşan illerde seçimden 2 yıl sonra hazırlanır.',
          'Stratejik planı il encümeni hazırlar, valiye sunmadan yürürlüğe koyar.',
          'Vali, mahalli idareler genel seçimlerinden itibaren **altı ay içinde** kalkınma planı ve programları ile varsa bölge planına uygun olarak stratejik planı (üniversiteler, meslek odaları ve ilgili STK’ların görüşlerini alarak) ve ilgili olduğu yıl başından önce de yıllık performans programını hazırlayıp il genel meclisine sunar.',
          'Stratejik plan bütçeden sonra Ocak ayında hazırlanır.',
          'İl özel idarelerinin stratejik plan hazırlama zorunluluğu bulunmamaktadır.',
        ],
        2,
        '5302 sayılı Kanun m.31 uyarınca vali, mahalli idareler genel seçimlerinden itibaren **altı ay içinde** varsa bölge planına ve kalkınma planına uygun stratejik planı (varsa ildeki üniversiteler, meslek odaları ve konuyla ilgili sivil toplum örgütlerinin görüşlerini alarak) ve ilgili olduğu yıl başından önce de yıllık performans programını hazırlayıp il genel meclisine sunar.',
        '5302 s. K. m. 31'
      ),
      q(
        17,
        4,
        'İleri',
        'Olay: (D) İl Özel İdaresi, kendi görev alanındaki kırsal sulama ve jeotermal sera projelerini yürütmek üzere bir sermaye şirketi kurmak ve ayrıca il genelinde bir bütçe içi işletme açmak istemektedir.\n\n5302 sayılı Kanun m.52 ve m.53 uyarınca bu iki kurumun kurulması için gereken izin ve karar mekanizmaları aşağıdakilerden hangisidir?',
        [
          'Her ikisi de yalnızca valinin oluruyla kurulur.',
          'Bütçe içi işletme için Cumhurbaşkanı izni, şirket için yalnızca encümen kararı gerekir.',
          'İl özel idareleri ticari sermaye şirketi kuramaz ve bütçe içi işletme açamaz.',
          'Bütçe içi işletme, **İçişleri Bakanlığının izni** ve il genel meclisinin kararıyla (m.52); sermaye şirketi kurulması ise il genel meclisi kararı üzerine **Cumhurbaşkanının izni** ile gerçekleştirilir (m.53).',
          'Her ikisi için de Danıştayın olumlu görüşü şarttır.',
        ],
        3,
        '5302 sayılı Kanun m.52 uyarınca il özel idaresi, özel gelir ve gideri bulunan hizmetlerini **İçişleri Bakanlığının izniyle** bütçe içi işletme kurarak yürütebilir. m.53’e göre ise kendisine verilen görev ve hizmet alanlarında ilgili mevzuatta belirtilen usullere göre (Cumhurbaşkanının izniyle) şirket kurabilir.',
        '5302 s. K. m. 52, m. 53'
      ),
      q(
        17,
        5,
        'Orta',
        '5302 sayılı Kanun m.39 uyarınca **valinin** bir önceki yıla ait il özel idaresi **faaliyet raporunu** il genel meclisine sunduğu ay aşağıdakilerden hangisidir?',
        [
          'Ocak ayı',
          'Şubat ayı',
          'Nisan ayı',
          'Mayıs ayı',
          'Mart ayı',
        ],
        4,
        '5302 sayılı Kanun m.39 uyarınca vali, stratejik plan ve performans programına göre yürütülen faaliyetleri içeren faaliyet raporunu **Mart ayı toplantısında** il genel meclisine sunar (5393 m.56’daki belediye faaliyet raporunun Nisan ayında sunulmasından ayrılır).',
        '5302 s. K. m. 39'
      ),
      q(
        17,
        6,
        'İleri',
        'Olay: (E) İl Özel İdaresinde vali tarafından hazırlanan faaliyet raporu Mart ayı toplantısında il genel meclisine sunulmuştur. Meclis üyelerinden bazıları raporun sadece il merkezinde okunmasının yeterli olmadığını, şeffaflık gereği başka nerelere gönderilmesi ve duyurulması gerektiğini sormuştur.\n\n5302 sayılı Kanun m.39 uyarınca faaliyet raporuyla ilgili izlenecek sonraki adım nedir?',
        [
          'Faaliyet raporunun bir örneği İçişleri Bakanlığına gönderilir ve ayrıca kamuoyuna da açıklanır.',
          'Faaliyet raporu yalnızca il encümeni arşivinde saklanır, açıklanmaz.',
          'Rapor yalnızca Sayıştaya gönderilir.',
          'Raporu yalnızca ildeki kaymakamlıklar görebilir.',
          'Rapor Resmî Gazete’de tam metin olarak yayımlanır.',
        ],
        0,
        '5302 sayılı Kanun m.39’un son cümlesi uyarınca il genel meclisine sunulan faaliyet raporunun bir örneği **İçişleri Bakanlığına** gönderilir ve **kamuoyuna da açıklanır**.',
        '5302 s. K. m. 39'
      ),
      q(
        17,
        7,
        'İleri',
        'Olay: (F) İl Özel İdaresi, 5302 sayılı Kanun m.51 kapsamında dış finansman kullanarak kırsal içme suyu altyapı projesini finanse etmek ve ayrıca iç piyasadan tahvil ihraç etmek istemektedir.\n\n5302 sayılı Kanun m.51/a ve m.51/c uyarınca **dış borçlanma** ve **tahvil ihracı** konusunda getirilen temel sınırlama nedir?',
        [
          'Dış borçlanma ve tahvil ihracı her türlü cari personel giderinin ödenmesi için yapılabilir.',
          'Dış borçlanma yalnızca il özel idaresinin yatırım programında yer alan projelerin finansmanı amacıyla (4749 sayılı Kanun çerçevesinde); tahvil ihracı da yine yatırım programında yer alan projelerin finansmanı için ilgili mevzuat (SPK) hükümleri uyarınca yapılabilir.',
          'İl özel idarelerinin tahvil ihraç etmesi kanunen kesinlikle yasaktır.',
          'Dış borçlanma yalnızca il genel meclisinin tek taraflı kararıyla Hazine bilgisi dışında yapılır.',
          'Tahvil ihracı için il encümeni kararı yeterlidir.',
        ],
        1,
        '5302 sayılı Kanun m.51/a ve m.51/c gereğince dış borçlanma yalnızca il özel idaresinin yatırım programında yer alan projelerin finansmanı amacıyla 4749 sayılı Kamu Finansmanı ve Borç Yönetiminin Düzenlenmesi Hakkında Kanun çerçevesinde; tahvil ihracı da yine yatırım programında yer alan projelerin finansmanı için sermaye piyasası mevzuatı uyarınca yapılabilir.',
        '5302 s. K. m. 51/a, m. 51/c'
      ),
      q(
        17,
        8,
        'İleri',
        'Olay: (G) İl Özel İdaresi hakkında Sayıştay denetçileri mali denetim yaparken, aynı yıl içinde İçişleri Bakanlığı mülkiye müfettişleri de il özel idaresinin idari karar ve sözleşmelerini incelemeye gelmiştir. Bazı meclis üyeleri "5018 sayılı Kanunla birlikte yalnızca Sayıştay denetiminin kaldığını, İçişleri Bakanlığının idari denetim yapamayacağını" öne sürmüştür.\n\n5302 sayılı Kanun m.40 ve m.41 çerçevesinde bu iddianın hukuki değerlendirmesi nedir?',
        [
          'Meclis üyeleri haklıdır; İçişleri Bakanlığı il özel idaresini hiçbir konuda denetleyemez.',
          'İçişleri Bakanlığı yalnızca valiyi denetler, il özel idaresi kararlarını denetleyemez.',
          'İddia yanlıştır: 5302 m.40 uyarınca mali işlemler dışında kalan diğer idari işlemler, idarenin bütünlüğüne ve kalkınma planı ve stratejilerine uygunluk açısından **İçişleri Bakanlığı** tarafından da denetlenir (Sayıştay dış denetimi ve 5018 iç denetimiyle birlikte).',
          'Sayıştay yalnızca büyükşehirleri denetler, il özel idarelerini denetlemez.',
          'İdari denetim yetkisi yalnızca Hazine ve Maliye Bakanlığına aittir.',
        ],
        2,
        '5302 sayılı Kanun m.40 ve m.41’e göre il özel idarelerinde iç ve dış denetim 5018 sayılı Kanun (Sayıştay dış denetimi ve iç denetim) hükümlerine göre yapılır; ayrıca mali işlemler dışında kalan diğer idari işlemler, hukuka uygunluk, idarenin bütünlüğü ve kalkınma planı-stratejilerine uygunluk açısından **İçişleri Bakanlığı** tarafından da denetlenir.',
        '5302 s. K. m. 40, m. 41'
      ),
      q(
        17,
        9,
        'İleri',
        'Olay: (H) İl Özel İdaresinin kesinleşmiş son yıl bütçe gelirlerinin VUK yeniden değerleme oranıyla artırılan tutarı 100 milyon TL’dir. İdare mevcut 15 milyon TL olan borç stokuna ilave olarak, kendi bütçe gelirlerinin %8’ine karşılık gelen **8 milyon TL** tutarında bir banka kredisi (iç borçlanma) çekmek istemektedir.\n\n5302 sayılı Kanun m.51/e uyarınca bu iç borçlanma için İçişleri Bakanlığının onayı gerekli midir?',
        [
          'Evet, tüm iç borçlanmalarda İçişleri Bakanlığı onayı zorunludur.',
          'Evet, %5’i aşan her iç borçlanmada bakanlık onayı aranır.',
          'Hayır, bu borçlanmayı vali tek başına imzalayabilir.',
          'Hayır; yeni iç borçlanma tutarı artırılmış bütçe gelirlerinin %10’unu (10 milyon TL’yi) aşmadığından İçişleri Bakanlığı onayı aranmaz, yalnızca il genel meclisi kararı yeterlidir.',
          'Hayır, il encümeni kararıyla çekilebilir.',
        ],
        3,
        '5302 sayılı Kanun m.51/e uyarınca il özel idaresi, en son kesinleşmiş bütçe gelirlerinin yeniden değerleme oranıyla artırılan miktarının yılı içinde toplam **%10’unu geçmeyen** iç borçlanmayı **il genel meclisi kararı** ile yapabilir (bakanlık onayı gerekmez); %10’u aşan iç borçlanmalar için ise meclis üye tam sayısının salt çoğunluğu kararı ve İçişleri Bakanlığının onayı gerekir.',
        '5302 s. K. m. 51/e'
      ),
      q(
        17,
        10,
        'İleri',
        'Olay: (I) İl Özel İdaresinde il genel meclisi, bütçe yılı içinde ödeneklerin yetersiz kalması üzerine borçlanma karşılığı gösterilerek değil, yeni bir gelir/tasarruf tertibi gösterilerek bütçede **ek ödenek** verilmesine ve ayrıca **bütçe içi bir tertipten diğerine ödenek aktarılmasına** karar vermiştir.\n\n5302 sayılı Kanun m.44–46 ve 5018 sayılı Kanun uyarınca il özel idaresinin bütçe esaslarıyla ilgili aşağıdakilerden hangisi doğrudur?',
        [
          'Ek ödenek yalnızca encümen kararıyla verilebilir.',
          'Bütçede harcanmayan ödenekler ertesi yıla hiçbir istisna olmadan devreder.',
          'Bütçe içi aktarmaların tamamı Hazine ve Maliye Bakanlığınca yapılır.',
          'Bütçe tasarısı hazırlanırken denk bütçe zorunluluğu yoktur.',
          'İl özel idaresi bütçesi denk bütçe esasına göre hazırlanır; ek ödenek verilmesi il genel meclisinin kararına bağlıdır ve mutlaka karşılık (kaynak) gösterilmek zorundadır.',
        ],
        4,
        '5302 sayılı Kanun m.44–46 ile Mahalli İdareler Bütçe ve Muhasebe Yönetmeliği gereğince bütçe gelir ve gider denkliği (denk bütçe ilkesi) esastır; yıl içinde bütçe dışı harcama yapılamaz ve ek ödenek verilmesi il genel meclisinin kararına ve karşılık gösterilmesine bağlıdır.',
        '5302 s. K. m. 44–46'
      ),
      q(
        17,
        11,
        'Orta',
        '5302 sayılı Kanun m.42’de sayılan **il özel idaresinin gelirleri** arasında aşağıdakilerden hangisi yer alır?',
        [
          'Genel bütçe vergi gelirlerinden 5779 sayılı Kanun uyarınca ayrılan paylar, kanunlarla belirlenen vergi, resim, harç ve katılma payları, taşınır-taşınmaz satış ve kira gelirleri ile bağışlar',
          'Büyükşehir belediye sınırları içindeki tüm emlak vergileri',
          'Merkezi bütçedeki kurumlar vergisinin tamamı',
          'Köy salmaları ve köy imeceleri',
          'Belediyelerin topladığı çevre temizlik vergilerinin tamamı',
        ],
        0,
        '5302 sayılı Kanun m.42’de il özel idaresinin gelirleri olarak kanunlarla gösterilen il özel idaresi vergi, resim, harç ve katılma payları, genel bütçe vergi gelirlerinden ayrılan paylar (5779 s.K.), taşınır-taşınmaz kira, satış ve işletme gelirleri, faiz/ceza ve bağışlar sayılmıştır.',
        '5302 s. K. m. 42; 5779 s. K.'
      ),
      q(
        17,
        12,
        'İleri',
        'Olay: (J) İl Özel İdaresinde il encümeni bütçe tasarısını inceleyip görüşüyle birlikte il genel meclisine sunmuştur. İl genel meclisi Kasım ayı bütçe toplantısında bütçeyi görüşürken, meclis üyelerinden biri bütçe teklifini artıran veya giderleri büyüten değişiklik önergeleri vermek istemiştir.\n\n5302 sayılı Kanun m.45 ve Mahalli İdareler Bütçe ve Muhasebe Yönetmeliği çerçevesinde meclisin bütçe değiştirme yetkisiyle ilgili kural nedir?',
        [
          'İl genel meclisi bütçe denkliğini bozacak şekilde tek taraflı gider artırıcı ve gelir azaltıcı karar alamaz (gider artırıcı değişiklik ancak kaynak gösterilerek denkliği koruyacak biçimde yapılabilir).',
          'Meclis bütçedeki giderleri dilediği kadar artırıp gelirleri sıfırlayabilir.',
          'Meclis bütçe tasarısı üzerinde hiçbir değişiklik yapamaz, yalnızca aynen kabul veya reddeder.',
          'Bütçe değişikliklerini yalnızca kaymakam önerir.',
          'Bütçedeki gelir tahminlerini yalnızca Sayıştay belirler.',
        ],
        0,
        '5302 m.45 ve Mahalli İdareler Bütçe ve Muhasebe Yönetmeliği gereğince il genel meclisi bütçeyi aynen veya değiştirerek kabul edebilir; ancak denk bütçe ilkesi gereğince meclis bütçe denkliğini bozacak biçimde gider artırıcı veya gelir azaltıcı değişiklikler yapamaz.',
        '5302 s. K. m. 45'
      ),
      q(
        17,
        13,
        'İleri',
        'Olay: (K) İl Özel İdaresinin kesinleşmiş bütçe gelirlerinin yeniden değerleme oranıyla artırılmış tutarı 80 milyon TL’dir. İdarenin mevcut borç stoku 78 milyon TL’dir. İl özel idaresi kırsal yol yapımı için 15 milyon TL tutarında yeni bir banka kredisi çekmek istemektedir; ancak bu yeni kredi ile borç stoku 93 milyon TL’ye ulaşmaktadır.\n\n5302 sayılı Kanun m.51/d-e uyarınca bu kredi İçişleri Bakanlığı onayı alınsa dahi hukuken çekilebilir mi?',
        [
          'Evet, İçişleri Bakanlığı onaylarsa stok sınırı aşılabilir.',
          'Hayır; 5302 m.51/d gereğince faiz dâhil borç stokunun toplamı en son kesinleşmiş bütçe gelirlerinin yeniden değerleme oranıyla artırılan miktarını (%100 = 80 milyon TL) aşamayacağından, 93 milyon TL toplam borç stoku yaratan yeni borçlanma İçişleri Bakanlığı onayına rağmen kanuni genel sınırı ihlal eder (kanuni istisna altyapı dış projeleri hariç).',
          'Evet, il özel idarelerinde stok sınırı büyükşehirler gibi 1,5 kattır (120 milyon TL).',
          'Evet, encümen oy birliğiyle karar verirse çekilir.',
          'Hayır, çünkü il özel idareleri bankalardan hiçbir kredi çekemez.',
        ],
        1,
        '5302 sayılı Kanun m.51/d uyarınca il özel idaresinin ve bağlı kuruluşları ile sermayesinin %50’sinden fazlasına sahip olduğu şirketlerin faiz dâhil iç ve dış borç stok toplamı, en son kesinleşmiş bütçe gelirlerinin VUK yeniden değerleme oranıyla artırılan miktarını (**%100**) aşamaz (1,5 kat ayrıcalığı yalnızca büyükşehir belediyelerine özgüdür!).',
        '5302 s. K. m. 51/d'
      ),
      q(
        17,
        14,
        'İleri',
        'Olay: (L) İl Özel İdaresinde vali, 5302 m.51’e aykırı şekilde borçlanma sınırını aşarak borçlanmaya ve harcamaya onay vermiştir. İdarede bu usulsüz borçlanmadan dolayı kamu zararı doğmuştur.\n\n5302 sayılı Kanun m.51’in son hükümleri uyarınca borçlanma sınırına ve mevzuatına aykırı işlem yapan yetkililerin sorumluluğu nedir?',
        [
          'Herhangi bir mali veya cezai sorumluluk doğmaz, borcu Hazine öder.',
          'Yalnızca memurlara uyarma cezası verilir.',
          '5302 m.51 ve 5018 sayılı Kanun hükümleri uyarınca usulsüz borçlanma gerçekleştiren yetkililer (şahsen) doğan kamu zararından ve kanuna aykırı borçlanmadan sorumludur; ayrıca Türk Ceza Kanunu’nun görevi kötüye kullanmaya ilişkin hükümleri ve 5237/5018 yaptırımları gündeme gelir.',
          'Sorumluluk yalnızca il encümeninin seçilmiş üyelerine aittir.',
          'Yalnızca il genel meclisi başkanı yargılanır.',
        ],
        2,
        '5302 sayılı Kanun m.51’in ilgili fıkrası gereğince belirlenen esas ve usullere aykırı olarak borçlanan yetkililer hakkında fiilleri daha ağır bir cezayı gerektiren ayrı bir suç oluşturmadığı takdirde Türk Ceza Kanunu’nun görevi kötüye kullanma hükümleri uygulanır ve 5018 sayılı Kanun uyarınca kamu zararı sorumluluğu doğar.',
        '5302 s. K. m. 51; 5018 s. K.'
      ),
      q(
        17,
        15,
        'İleri',
        'Olay: (M) İl Özel İdaresi, 5302 sayılı Kanun m.52 uyarınca özel gelir ve gideri bulunan bir jeotermal ısıtma veya kaplıca tesisini "bütçe içi işletme" kurarak işletmeye karar vermiş; meclis kararı alınmış fakat İçişleri Bakanlığından izin istenmemiştir.\n\n5302 sayılı Kanun m.52 açısından bu bütçe içi işletmenin kurulması tamamlanmış sayılır mı?',
        [
          'Evet, meclis kararıyla bütçe içi işletme kurulur.',
          'Evet, vali onaylarsa İçişleri Bakanlığı izni gerekmez.',
          'Bütçe içi işletme için Cumhurbaşkanı izni şarttır.',
          'Hayır; 5302 m.52’ye göre bütçe içi işletme kurulabilmesi için il genel meclisi kararı yanında **İçişleri Bakanlığının izni** de zorunludur (şirket kurmada ise Cumhurbaşkanı izni aranır).',
          'Bütçe içi işletme yalnızca büyükşehirlerde kurulabilir.',
        ],
        3,
        '5302 sayılı Kanun m.52 uyarınca il özel idaresi, özel gelir ve gideri bulunan hizmetlerini **İçişleri Bakanlığının izniyle** bütçe içi işletme kurarak yürütebilir (5393 m.71’de belediyelerde bütçe içi işletme için ÇŞİDB izni aranırken, 5302 m.52’de İçişleri Bakanlığı izni aranır!).',
        '5302 s. K. m. 52'
      ),
      q(
        17,
        16,
        'Orta',
        '5302 sayılı Kanun m.47’ye göre il özel idaresi **kesin hesabının** incelenip il genel meclisinde karara bağlanma zamanlamasıyla ilgili aşağıdaki ifadelerden hangisi doğrudur?',
        [
          'Kesin hesap hesap döneminin bitiminden sonra Mart ayı içinde valice encümene sunulur; Mayıs ayı toplantısında da il genel meclisince görüşülerek karara bağlanır.',
          'Kesin hesap Ocak ayında encümene, Şubat ayında meclise sunulur.',
          'Kesin hesap Mayıs’ta encümene, Eylül’de meclise sunulur.',
          'Kesin hesap yalnızca iki yılda bir hazırlanır.',
          'Kesin hesap il genel meclisine hiç getirilmez, doğrudan Sayıştaya gider.',
        ],
        0,
        '5302 sayılı Kanun m.47 uyarınca her yıl bütçesinin kesin hesabı, vali tarafından hesap döneminin bitiminden sonra **Mart** ayı içinde encümene sunulur ve **Mayıs** ayı toplantısında il genel meclisinde görüşülerek karara bağlanır.',
        '5302 s. K. m. 47'
      ),
      q(
        17,
        17,
        'İleri',
        'Olay: (N) İl Özel İdaresinde il genel meclisi, bütçe yılı sona ermeden önce ertesi yıl bütçesini Kasım ayı toplantısında görüşmüş ancak parti grupları arasındaki anlaşmazlık sebebiyle 20 gün içinde bütçeyi kabul edememiştir.\n\n5302 sayılı Kanun m.45 ve m.46 (ve 5018 sayılı Kanun) uyarınca bütçenin süresinde kabul edilememesi hâlinde ne yapılır?',
        [
          'Vali tek başına kesin bir bütçe onaylayıp yıl sonuna kadar değiştirilemez hâle getirir.',
          'İl özel idaresi ertesi yıl hiçbir harcama yapamaz ve kapatılır.',
          'Danıştay il genel meclisini bütçeyi geçiremediği an otomatik olarak fesheder.',
          'Bütçe meclisten geçinceye kadar (veya yeni yıla yetişmemesi hâlinde) 5018 sayılı Kanun ve Mahalli İdareler Bütçe Yönetmeliği çerçevesinde önceki yıl bütçe ödeneklerinin geçici kullanımı veya valinin ilgili usulü işletmesiyle kamu hizmetlerinin kesintisiz devamı sağlanır (ayrıca meclisin görevini ihmal ederek hizmeti sekteye uğratması hâlinde m.22 fesih mekanizması gündeme gelebilir).',
          'Bütçeyi ilçe kaymakamları bir araya gelerek oylar.',
        ],
        3,
        'Bütçenin zamanında kabul edilememesi hâlinde kamu hizmetlerinin sürekliliği ilkesi gereği 5018 ve bütçe mevzuatı uyarınca geçici bütçe/önceki yıl bütçe hükümleri uygulanır; öte yandan meclisin kanunla verilen bütçe yapma görevini kasıtlı biçimde sürüncemede bırakması hâlinde 5302 m.22 uyarınca fesih şartlarının oluşması da değerlendirilebilir.',
        '5302 s. K. m. 22, m. 45; 5018 s. K.'
      ),
      q(
        17,
        18,
        'İleri',
        'Olay: (O) İl Özel İdaresinin sermaye ortağı bulunduğu anonim şirkette şirket sermayesinin %60’ı il özel idaresine aittir. Şirket banka kredisi kullanmak istemektedir.\n\n5302 sayılı Kanun m.51/d açısından il özel idaresinin %50’den fazla pay sahibi olduğu bu şirketin borç stoku, il özel idaresinin borç stok limitine dâhil edilir mi?',
        [
          'Hayır, şirketlerin borçları il özel idaresinin limitinden tamamen bağımsızdır.',
          'Evet; 5302 m.51/d gereğince il özel idaresinin ve bağlı kuruluşları ile sermayesinin %50’sinden fazlasına sahip olduğu şirketlerin faiz dâhil iç ve dış borç stok toplamı hesaplamaya dâhil edilir.',
          'Yalnızca %100 paylı şirketler dâhil edilir.',
          'Şirket borçları yalnızca belediyelerin limitinde sayılır.',
          'Şirketler hiçbir şekilde kredi kullanamaz.',
        ],
        1,
        '5302 sayılı Kanun m.51/d’nin açık metni uyarınca "İl özel idaresi ve bağlı kuruluşları ile bunların sermayesinin yüzde ellisinden fazlasına sahip oldukları şirketlerin, faiz dâhil iç ve dış borç stok tutarı" en son kesinleşmiş bütçe gelirlerinin VUK yeniden değerleme oranıyla artırılan miktarını aşamaz.',
        '5302 s. K. m. 51/d'
      ),
      q(
        17,
        19,
        'İleri',
        '5302 sayılı Kanun m.50 uyarınca il özel idaresinin **borç ve alacaklarının mahsubu ile vergi/harç dışındaki gelirlerinin tahsil usulü** hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İl özel idaresinin kamu alacakları yalnızca özel icra iflas yollarıyla tahsil edilir, 6183 uygulanmaz.',
          'İl özel idarelerinin Hazineye olan borçları hiçbir zaman genel bütçe paylarından kesilemez.',
          'İl özel idaresinin vergi, resim, harç ve katılma payları ile diğer kamu alacaklarının tahsilinde 6183 sayılı Amme Alacaklarının Tahsil Usulü Hakkında Kanun hükümleri uygulanır; ayrıca genel bütçe paylarından kanuni kesinti/mahsup esasları geçerlidir.',
          'Tüm alacaklar il genel meclisi üyelerince elden toplanır.',
          'Köylere verilen hizmet bedelleri için 6183 uygulanamaz.',
        ],
        2,
        '5302 sayılı Kanun m.7 ve m.42–50 (ile 6183 s.K. m.1) uyarınca il özel idarelerinin kamu alacaklarının takip ve tahsilinde 6183 sayılı Kanun uygulanır; ayrıca 5779 sayılı Kanun kapsamında İller Bankası/Hazine borçlarına ilişkin paylardan kesinti/mahsup mekanizması işler.',
        '5302 s. K. m. 7, m. 50; 6183 s. K.'
      ),
      q(
        17,
        20,
        'İleri',
        'Olay: (P) İl Özel İdaresi, ilde yapılacak yeni bir Organize Sanayi Bölgesi veya teknoloji geliştirme bölgesi yatırımına sermaye katkısı veya ortaklık payı koymak istemektedir.\n\n5302 sayılı Kanun m.6, m.10 ve m.53 çerçevesinde il özel idaresinin bu katılımla ilgili karar organı hangisidir?',
        [
          'Genel sekreterin tek başına yazılı oluru',
          'İl encümeninin gizli oylaması',
          'Valinin tek taraflı kararı',
          'İçişleri Bakanının onayı olmadan kaymakamın kararı',
          'İl özel idaresi adına ortaklık/şirket/OSB katılımlarına karar vermek il genel meclisinin görev ve yetkisi alanındadır (şirket kurma ve iştiraklerde ayrıca Cumhurbaşkanının izni aranır).',
        ],
        4,
        '5302 sayılı Kanun m.10/i ve m.53 gereğince bütçe içi işletme ve şirket kurulmasına, bunlara ortak olunmasına karar vermek il genel meclisinin görevidir; şirket kurma ve sermaye ortaklıklarında ayrıca Cumhurbaşkanının izni gerekir.',
        '5302 s. K. m. 10/i, m. 53'
      ),
    ],
  },
  {
    id: 'kanun-5302-test-18',
    testNumber: 18,
    title: 'Test 18 · Cezalar, Hizmet Aksamasında Tedbir, Dış İlişkiler ve Tahsis',
    articleRange: 'm. 55–69',
    focusSummary:
      'Hizmetlerin ciddi aksamasında İçişleri Bakanlığı talebi ve sulh hukuk hâkimi tespiti (m. 57), diğer kamu kurumları ve STK’larla ortak hizmet projeleri, taşınmaz tahsisinde 25 yıl sınırı (m. 64), yurt dışı ilişkilerde İçişleri Bakanlığı izni (m. 66), gönüllü katılım ve acil durum desteği (m. 67).',
    durationMinutes: 25,
    questions: [
      q(
        18,
        1,
        'İleri',
        'Olay: (A) İl Özel İdaresinin belediye sınırları dışında kalan köylerin katı atık toplama ve içme suyu klorlama hizmetlerini uzunca bir süredir tamamen durdurduğu, bu durumun bölge halkının sağlığını ve esenliğini hayati derecede tehdit ettiği tespit edilmiştir.\n\n5302 sayılı Kanun m.57 uyarınca hizmetin diğer kamu kurumlarına yaptırılabilmesi için hangi hukuki süreç izlenir?',
        [
          'Hizmetlerin ciddi biçimde aksatıldığının ve halkın sağlık, huzur ve esenliğini hayati derecede etkilediğinin **İçişleri Bakanlığının talebi üzerine yetkili sulh hukuk hâkimi** tarafından tespit edilmesi hâlinde, İçişleri Bakanı hizmetin yerine getirilmesini valilikten (ve diğer kamu kurumlarından) ister ve giderler il özel idaresinin genel bütçe paylarından kesilir.',
          'Vali tek başına sulh hukuk hâkimine gitmeden hizmeti belediyeye devreder.',
          'İl encümeni hizmetin aksadığını Danıştaya bildirip meclisi doğrudan kapatır.',
          'Halkın sağlığı tehlikede olsa dahi hiçbir merkezi makam il özel idaresi yerine hizmet yaptıramaz.',
          'Tespit yetkisi Sayıştay denetçisine aittir.',
        ],
        0,
        '5302 sayılı Kanun m.57’ye göre il özel idaresi hizmetlerinin ciddi biçimde aksatıldığının ve bunun halkın sağlık, huzur ve esenliğini hayati derecede etkilediğinin **İçişleri Bakanlığının talebi üzerine yetkili sulh hukuk hâkimi** tarafından tespit edilmesi durumunda hizmetin diğer kamu kurum ve kuruluşlarına yaptırılması ve bedelinin İller Bankası/genel bütçe paylarından kesilmesi prosedürü işletilir (5393 m.57’de ÇŞİDB talebi + sulh hukuk hâkimi yer alır!).',
        '5302 s. K. m. 57'
      ),
      q(
        18,
        2,
        'İleri',
        'Olay: (B) İl Özel İdaresi, komşu ülkedeki bir bölgesel yerel yönetim birimi ile tarımsal sulama ve kırsal turizm alanında iş birliği protokolü imzalamak ve uluslararası bir yerel yönetimler birliğine üye olmak istemektedir.\n\n5302 sayılı Kanun m.66’ya göre bu işlem için aranan karar ve izin makamları aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'İl encümeni kararı ve valinin onayı yeterlidir.',
          'İl genel meclisinin kararı ve **İçişleri Bakanlığının izni** gerekir (ayrıca faaliyetlerin Türkiye’nin dış politikasına ve uluslararası anlaşmalara uygun yürütülmesi zorunludur).',
          'Yalnızca Çevre, Şehircilik ve İklim Değişikliği Bakanlığının izni gerekir.',
          'Yalnızca Dışişleri Bakanlığının izniyle valilik doğrudan anlaşma imzalar.',
          'İl özel idareleri yurt dışı teşekküllere üye olamaz.',
        ],
        1,
        '5302 sayılı Kanun m.66 uyarınca il özel idaresi, **il genel meclisinin kararına bağlı olarak** görev alanıyla ilgili uluslararası teşekkül ve organizasyonlara kurucu üye veya üye olabilir ve yurt dışındaki yerel yönetimlerle ortak faaliyet gerçekleştirebilir; ancak bunun için **İçişleri Bakanlığının izninin** alınması ve dış politikaya uygunluk şarttır.',
        '5302 s. K. m. 66'
      ),
      q(
        18,
        3,
        'İleri',
        'Olay: (C) İl Özel İdaresi, mülkiyetinde bulunan boş bir hizmet binasını ildeki Gençlik ve Spor İl Müdürlüğüne sporcu eğitim merkezi olarak kullanılmak üzere bedelsiz tahsis etmek istemektedir.\n\n5302 sayılı Kanun m.64/d uyarınca bu taşınmaz tahsisinin yetkili organı, azami süresi ve amaca aykırılık hâlinde sonucu nedir?',
        [
          'Vali tek başına 50 yıllığına tahsis edebilir.',
          'İl encümeni kararıyla süresiz tahsis edilir.',
          'İl genel meclisinin kararıyla asli görev ve hizmetlerinde kullanılmak üzere **25 yılı geçmemek üzere** tahsis edilebilir; tahsis konusu taşınmaz tahsis amacı dışında kullanılırsa tahsis kaldırılır.',
          'İl özel idaresi taşınmazları diğer kamu kurumlarına tahsis edilemez.',
          'En fazla 5 yıl için ve ancak ihale ile tahsis edilebilir.',
        ],
        2,
        '5302 sayılı Kanun m.64/d gereğince il özel idaresi, kendisine ait taşınmazları asli görev ve hizmetlerinde kullanılmak üzere bedelli veya bedelsiz olarak mahalli idareler ile diğer kamu kurum ve kuruluşlarına **il genel meclisi kararıyla yirmi beş yılı geçmemek üzere** tahsis edebilir; tahsis amacının dışına çıkıldığında tahsis kaldırılır.',
        '5302 s. K. m. 64/d'
      ),
      q(
        18,
        4,
        'İleri',
        'Olay: (D) İl Özel İdaresi, ilde faaliyet gösteren kamu yararına çalışan bir dernek ile kırsal köylerde engelli vatandaşlara yönelik rehabilitasyon projesi ve ayrıca ildeki Esnaf ve Sanatkârlar Odası ile kırsal el sanatları kursu ortak hizmet projesi yürütmek istemektedir. Aynı gün il genel meclisine ildeki sıradan bir hemşehri derneğine doğrudan 500.000 TL nakdi yardım yapılması teklifi de gelmiştir.\n\n5302 sayılı Kanun m.64/c uyarınca bu üç talebin hukuki değerlendirmesi nedir?',
        [
          'Üçüne de doğrudan nakdi yardım yapılabilir.',
          'Hiçbir dernek veya odayla ortak proje yürütülemez.',
          'Yalnızca hemşehri derneğine nakdi yardım yapılabilir.',
          'Kamu yararına çalışan dernekler, Cumhurbaşkanınca vergi muafiyeti tanınmış vakıflar, kamu kurumu niteliğindeki meslek kuruluşları ve 5362 sayılı Kanun kapsamındaki esnaf ve sanatkârlar odaları ile meclis kararı üzerine ortak hizmet projeleri gerçekleştirilebilir; ancak özel derneklere doğrudan nakdi yardım yapılamaz.',
          'Ortak proje yapmak için mutlaka valilik encümen kararı yeterlidir, meclis kararı gerekmez.',
        ],
        3,
        '5302 sayılı Kanun m.64/c uyarınca il özel idaresi; kamu kurumu niteliğindeki meslek kuruluşları, kamu yararına çalışan dernekler, vergi muafiyeti tanınmış vakıflar ve esnaf odaları ile görev alanına giren konularda **il genel meclisi kararı üzerine** ortak hizmet projeleri gerçekleştirebilir; bu kapsama girmeyen derneklere doğrudan nakdi bağış/yardım yapılamaz.',
        '5302 s. K. m. 64/c'
      ),
      q(
        18,
        5,
        'Orta',
        '5302 sayılı Kanun m.67 uyarınca **valinin** il özel idaresi kapsamında acil durum planlaması ve başka illere afet yardımı gönderme yetkisi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İl özel idaresi araçları hiçbir koşulda il sınırları dışına çıkarılamaz.',
          'Acil durum planları hazırlanırken hiçbir kurumdan görüş alınmaz.',
          'Acil durumlarda belediyelere yardım yapılması yasaktır.',
          'Yalnızca il encümeni isterse başka ile yardım gönderilir.',
          'Vali afet ve acil durum planlarını ilgili kurumların görüşlerini alarak hazırlar; ayrıca il sınırları dışında yangın ve doğal afetler meydana gelmesi hâlinde il özel idaresi bu bölgelere gerekli araç, gereç ve personel desteği sağlayabilir.',
        ],
        4,
        '5302 sayılı Kanun m.67 (5393 m.53 ile paralel) uyarınca vali yangın, sanayi kazaları, deprem ve diğer doğal afetler için acil durum planlarını hazırlar ve tatbikatlar yapar; ayrıca il sınırları dışında yangın ve doğal afetler meydana gelmesi hâlinde bu bölgelere gerekli araç, gereç ve personel desteği sağlayabilir.',
        '5302 s. K. m. 67'
      ),
      q(
        18,
        6,
        'İleri',
        'Olay: (E) İl Özel İdaresinde il genel meclisi, çevre köylerdeki gençlerin ve emekli vatandaşların kırsal ağaçlandırma, kütüphane hizmetleri ve engellilere destek projelerine bedelsiz olarak katılabilmeleri için bir "Gönüllü Katılım Programı" başlatmak istemektedir.\n\n5302 sayılı Kanun m.65 uyarınca il özel idaresi hizmetlerine **gönüllü katılım** uygulamasının usul ve esasları ne ile belirlenir?',
        [
          'İl özel idaresi sağlık, eğitim, spor, çevre, sosyal hizmet ve yaşlılara/engellilere yardım hizmetlerinde belde/il sakinlerinin gönüllü katılımına yönelik programlar uygulayabilir; gönüllülerin nitelikleri ve çalıştırılma usulü **İçişleri Bakanlığı tarafından çıkarılacak yönetmelikle** düzenlenir.',
          'Gönüllü katılım programı ancak TBMM kanunuyla her il için ayrı düzenlenir.',
          'İl özel idarelerinde gönüllülerin hizmete katılması yasaktır.',
          'Gönüllü çalıştırma kurallarını yalnızca köy muhtarları belirler.',
          'Gönüllülere zorunlu olarak kadrolu memur maaşı ödenir.',
        ],
        0,
        '5302 sayılı Kanun m.65 gereğince il özel idaresi sağlık, eğitim, spor, çevre, trafik ve sosyal hizmetler ile yaşlı, kadın, çocuk, engelli, yoksul ve düşkünlere yönelik hizmetlerin yapılmasında dayanışma ve katılımı sağlamak amacıyla gönüllü kişilerin katılımına yönelik programlar uygulayabilir; usul ve esaslar İçişleri Bakanlığı yönetmeliği ile düzenlenir.',
        '5302 s. K. m. 65'
      ),
      q(
        18,
        7,
        'İleri',
        'Olay: (F) İl Özel İdaresinin mülkiyetindeki bir iş makinesi ile belediye sınırları dışında bir yol yapım işinde kullanılmak üzere ayrılmış akaryakıt stoku üzerine, idareye mal veren bir tedarikçinin alacağı için icra müdürlüğünce haciz konulmuştur.\n\n5302 sayılı Kanun m.7/son ve 5393 m.15 (ile İİK m.82) çerçevesinde bu haczin hukuki akıbeti nedir?',
        [
          'İl özel idaresinin tüm malları ticari mal sayıldığından haczedilebilir.',
          'İl özel idaresinin kamu hizmetinde fiilen kullanılan malları ile vergi, resim ve harç gelirleri haczedilemez (5302 m.7/5. fıkra / m.7/son güvencesi); bu nedenle kamu hizmetine fiilen tahsisli iş makinesi ve akaryakıt üzerindeki haciz icra mahkemesince kaldırılır.',
          'Yalnızca vali makam aracı haczedilemez, iş makineleri haczedilebilir.',
          'İl özel idaresine karşı hiçbir alacak için dava dahi açılamaz.',
          'Haciz yapılabilmesi için il genel meclisinin izni yeterlidir.',
        ],
        1,
        '5302 sayılı Kanun m.7’nin ilgili fıkrası gereğince il özel idaresinin **kamu hizmetinde fiilen kullanılan malları** ile özel idare tarafından tahsil edilen vergi, resim ve harç gelirleri haczedilemez; yalnızca kamu hizmetine fiilen tahsis edilmemiş malvarlığı hacze konu olabilir.',
        '5302 s. K. m. 7'
      ),
      q(
        18,
        8,
        'İleri',
        'Olay: (G) İl Özel İdaresinde il encümeni, belediye sınırları dışında kalan bir köy yolu kenarında kaçak hafriyat döken bir şirkete 5302 sayılı Kanun ve 5326 sayılı Kabahatler Kanunu uyarınca idari para cezası kesmiştir. Şirket ise bu cezaya karşı sulh ceza hâkimliği yerine doğrudan il genel meclisine itiraz etmiştir.\n\n5302 sayılı Kanun m.55 ve 5326 sayılı Kanun uyarınca bu itiraz mercii doğru mudur?',
        [
          'Evet, encümen cezalarına itiraz mercii il genel meclisidir.',
          'Evet, itiraz mercii genel sekreterdir.',
          'Yanlıştır; 5302 m.55 ve 5326 sayılı Kabahatler Kanunu çerçevesinde il encümeni tarafından verilen idari para cezalarına karşı tebliğ veya tefhimden itibaren 15 gün içinde **sulh ceza hâkimliğine** başvurulabilir (il genel meclisi itiraz mercii değildir).',
          'Encümen cezalarına hiçbir yargı veya idare makamında itiraz edilemez.',
          'İtiraz yalnızca İçişleri Bakanlığına yapılır.',
        ],
        2,
        '5302 sayılı Kanun m.55 uyarınca emir ve yasaklara aykırı davrananlara il encümenince idari para cezası verilir; 5326 sayılı Kabahatler Kanunu m.27 gereğince (özel kanunda başka merci gösterilmedikçe) bu idari yaptırım kararlarına karşı 15 gün içinde **sulh ceza hâkimliğine** itiraz edilebilir.',
        '5302 s. K. m. 55; 5326 s. K. m. 27'
      ),
      q(
        18,
        9,
        'İleri',
        'Olay: (H) İl Özel İdaresi ile aynı ildeki (K) İlçe Belediyesi arasında, ilçeye bağlı köyler ile ilçe merkezi arasındaki bağlantı yolunun ortaklaşa asfaltlanması ve finansmanının %50–%50 paylaşılması kararlaştırılmıştır.\n\n5302 sayılı Kanun m.64/a uyarınca bu iş birliğinin hukuki şartı nedir?',
        [
          'İl encümeni ile belediye encümeni sözlü anlaşma yaparak doğrudan harcama yapabilir.',
          'Yalnızca kaymakamın oluru yeterlidir.',
          'İl özel idaresi belediyelerle hiçbir ortak yapım işi üstlenemez.',
          'İl genel meclisinin kararı üzerine yapılacak anlaşmaya uygun olarak il özel idaresi diğer mahalli idareler ve kamu kurumlarına ait yapım, bakım, onarım ve taşıma işlerini bedelli veya bedelsiz üstlenebilir veya ortak hizmet projeleri gerçekleştirebilir.',
          'Ortak yol projesi için mutlaka Cumhurbaşkanı kararı çıkarılması şarttır.',
        ],
        3,
        '5302 sayılı Kanun m.64/a gereğince il özel idaresi, **il genel meclisinin kararı üzerine yapacağı anlaşmaya uygun olarak** görev ve sorumluluk alanlarına giren konularda mahalli idareler ile diğer kamu kurum ve kuruluşlarına ait yapım, bakım, onarım ve taşıma işlerini bedelli veya bedelsiz üstlenebilir veya ortak hizmet projeleri gerçekleştirebilir.',
        '5302 s. K. m. 64/a'
      ),
      q(
        18,
        10,
        'Orta',
        '5302 sayılı Kanun m.69 uyarınca il özel idaresinin belediye sınırları dışında kalan alanlarda imarlı ve altyapılı arsa üretimi ve konut projeleri yapabilmesiyle ilgili kural aşağıdakilerden hangisidir?',
        [
          'İl özel idaresi düzenli kentleşmeyi sağlamak amacıyla arsa üretemez, yalnızca tarım arazisi satar.',
          'İl özel idaresi yalnızca il merkezindeki belediye sınırları içinde konut üretir.',
          'Arsa üretimi için mutlaka belediye meclislerinin tamamından izin alınır.',
          'Üretilen arsalar yalnızca yabancı şirketlere satılabilir.',
          'İl özel idaresi, belediye sınırları dışında düzenli kentleşmeyi sağlamak, beldenin/köyün konut, sanayi ve ticaret alanı ihtiyacını karşılamak amacıyla imarlı ve altyapılı arsalar üretmek, konut, toplu konut yapmak, satmak, kiralamak ve bu amaçlarla arazi satın almak, kamulaştırma yapmak yetkisine sahiptir (meclis kararı ile).',
        ],
        4,
        '5302 sayılı Kanun m.69 (5393 m.69’un il özel idaresi karşılığı) uyarınca il özel idaresi belediye sınırları dışında düzenli yerleşimi sağlamak, konut, sanayi ve ticaret alanı ihtiyacını karşılamak amacıyla belediye sınırları dışında imarlı ve altyapılı arsalar üretmek, konut/toplu konut yapmak, satmak, kiralamak ve bu amaçla kamulaştırma yapmak yetkilerine sahiptir (5302 m.69/ilgili düzenleme çerçevesinde).',
        '5302 s. K. m. 69'
      ),
      q(
        18,
        11,
        'İleri',
        'Olay: (I) İl Özel İdaresi, mülkiyetindeki bir hizmet arsasını ildeki devlet hastanesine ek acil servis binası yapılmak üzere il genel meclisi kararıyla 20 yıllığına bedelsiz tahsis etmiştir. Ancak hastane yönetimi arsanın bir kısmını ticari bir özel otopark şirketine kiraya vermiştir.\n\n5302 sayılı Kanun m.64/d uyarınca bu durumda il özel idaresi hangi yetkiyi kullanabilir?',
        [
          'Tahsis amacı dışında kullanılması hâlinde il özel idaresi tahsisi kaldırarak taşınmazı geri alabilir.',
          'Tahsis süresi 20 yıl olduğu için süre dolmadan kesinlikle geri alınamaz.',
          'Arsa otomatik olarak özel otopark şirketinin mülkiyetine geçer.',
          'İl özel idaresi yalnızca Sayıştay onaylarsa tahsisi iptal edebilir.',
          'Hastane yönetimi arsayı üçüncü kişilere satabilir.',
        ],
        0,
        '5302 sayılı Kanun m.64/d gereğince diğer kamu kurumlarına asli görev ve hizmetlerinde kullanılmak üzere yapılan taşınmaz tahsislerinde, taşınmaz tahsis amacı dışında kullanılırsa veya amacın ortadan kalkması hâlinde **tahsis il özel idaresince kaldırılır**.',
        '5302 s. K. m. 64/d'
      ),
      q(
        18,
        12,
        'İleri',
        'Olay: (J) İl Özel İdaresi sınırları içinde bulunan bir devlet üniversitesinin il özel idaresiyle ortak bir tarımsal AR-GE merkezi kurması ve yine il özel idaresinin kamu kurumlarının taşınmazlarını 5302 m.64 kapsamında devralması gündeme gelmiştir.\n\n5302 sayılı Kanun m.64/e’ye göre merkezi idareye ait olup asli görevlerde kullanılmak üzere il özel idaresine devredilen taşınmazların devir ve geri alma şartları nasıldır?',
        [
          'Bu taşınmazlar devredildikten sonra il özel idaresi tarafından hemen serbestçe üçüncü kişilere satılabilir.',
          'Merkezi idareye ait kamu kurum ve kuruluşlarının elindeki taşınmazların il özel idaresine asli görevlerde kullanılmak üzere bedelsiz/bedelli devri ilgili mevzuat ve tahsis koşullarına tabidir; tahsis veya devir amacı dışına çıkılması hâlinde ilgili idarece geri alınması gündeme gelir.',
          'Merkezi idare taşınmazları hiçbir zaman il özel idaresine tahsis edilemez.',
          'Devir işlemi için mutlaka yerel referandum yapılır.',
          'Taşınmaz devri yalnızca genel sekreterin yazısıyla kesinleşir.',
        ],
        1,
        '5302 sayılı Kanun m.64/e ile kamu kurumları arasında taşınmaz devri ve tahsisinin ancak kanuni görevlerin yerine getirilmesi amacıyla yapılabileceği, amaca aykırı kullanım veya ihtiyaç kalmaması hâlinde geri alınma mekanizmalarının işleyeceği düzenlenmiştir.',
        '5302 s. K. m. 64/e'
      ),
      q(
        18,
        13,
        'İleri',
        'Olay: (K) İl Özel İdaresinde il encümeni, 5302 sayılı Kanun m.55’e dayanarak belediye sınırları dışındaki bir taş ocağı işletmesine çevre emir ve yasaklarına aykırı davrandığı gerekçesiyle idari para cezası kesmiş; ayrıca şirketin işyerini de süresiz kapatmıştır.\n\n5302 sayılı Kanun m.7, m.26/e ve m.55 ile 5326 sayılı Kabahatler Kanunu açısından değerlendirme nedir?',
        [
          'İl encümeni hem para cezası keser hem ruhsatsız veya izin şartlarına aykırı işyerini ruhsat/denetim mevzuatı uyarınca mühürleyebilir/faaliyetten men edebilir; ancak 1608/5326 sayılı Kanunlardaki yaptırım usulleri ve savunma/tebligat kurallarına uyulması zorunludur.',
          'Encümen yalnızca uyarı yazısı yazabilir, para cezası kesemez.',
          'Taş ocaklarına yalnızca belediye encümeni ceza keser.',
          'Belediye sınırları dışında hiçbir idari para cezası uygulanmaz.',
          'Ceza verme yetkisi il genel meclisine aittir.',
        ],
        0,
        '5302 m.7/c, m.26/e ve m.55 uyarınca belediye sınırları dışındaki GSM ve işyerlerini denetlemek, ruhsatlandırmak ve kanunlarda öngörülen idari cezaları vermek il özel idaresinin (ceza verme organı olarak il encümeninin) görevidir; yaptırımlar 1608/5326 sayılı Kanunlar çerçevesinde uygulanır.',
        '5302 s. K. m. 7/c, m. 26/e, m. 55'
      ),
      q(
        18,
        14,
        'Orta',
        '5302 sayılı Kanun m.58 uyarınca il özel idaresine ait **yazışmalarda** kullanılacak tebligat ve yazışma yetkisi hakkında temel kural nedir?',
        [
          'Tüm yazışmalar doğrudan il genel meclisi başkanınca imzalanır.',
          'İl özel idaresi kamu kurumlarıyla yazışmalarında yalnızca kaymakamlık aracılığını kullanabilir.',
          'İl özel idaresi, doğrudan ilgili bakanlıklar, valilikler, belediyeler ve diğer kamu kurum ve kuruluşlarıyla kendi tüzel kişiliği adına (vali veya yetki verdiği görevliler eliyle) yazışma yapabilir.',
          'Yazışmaların tamamı İçişleri Bakanlığının ön onayından geçer.',
          'İl özel idaresi belediyelerle doğrudan yazışamaz.',
        ],
        2,
        '5302 sayılı Kanun m.58 (5393 m.78 paraleli) uyarınca il özel idaresi, kamu kurum ve kuruluşlarıyla doğrudan yazışma yapabilir; tüzel kişiliğin temsilcisi olan vali veya yetki verdiği yöneticiler aracılığıyla işlemler yürütülür.',
        '5302 s. K. m. 58'
      ),
      q(
        18,
        15,
        'İleri',
        'Olay: (L) İl Özel İdaresinde il sınırları içindeki bir büyük deprem sonrasında, komşu (M) İlindeki köylerde su ve yol şebekesi tamamen çökmüştür. (L) İli Valisi kendi il özel idaresine ait 5 iş makinesi ve 10 teknik personeli (M) İline geçici yardım olarak göndermeye karar vermiştir.\n\n5302 sayılı Kanun m.67’ye göre (L) İli Valisinin bu kararı hukuka uygun mudur?',
        [
          'Hayır, il özel idaresi araçları başka bir ilin sınırlarına giremez.',
          'Hayır, yardım için iki il genel meclisinin ortak oylaması gerekir.',
          'Hayır, yalnızca büyükşehir belediyeleri başka illere yardım gönderebilir.',
          'Evet; 5302 m.67’nin son fıkrası gereğince il özel idaresi, il sınırları dışında yangın ve doğal afetler meydana gelmesi hâlinde bu bölgelere gerekli araç, gereç ve personel desteği sağlayabilir.',
          'Evet, ancak yardım edilen ilden önce bedel tahsil edilmelidir.',
        ],
        3,
        '5302 sayılı Kanun m.67’nin son fıkrasında açıkça "İl özel idaresi, il sınırları dışında yangın ve doğal afetler meydana gelmesi hâlinde, bu bölgelere gerekli araç, gereç ve personel desteği sağlayabilir" hükmü yer almaktadır.',
        '5302 s. K. m. 67'
      ),
      q(
        18,
        16,
        'İleri',
        'Olay: (N) İl Özel İdaresi, m.64 kapsamında bir kamu yararına çalışan dernek ile ortak proje yürütmeye karar vermiş; ancak aynı kararla bu derneğin doğrudan olağan personel maaşlarını ve elektrik-kira giderlerini karşılamak üzere karşılıksız nakit aktarmıştır.\n\n5302 sayılı Kanun m.64/c ve kamu maliyesi ilkeleri açısından bu işlemin hukuki durumu nedir?',
        [
          'Kamu yararına çalışan dernek olduğu için tüm maaş ve kira giderleri doğrudan nakit ödenebilir.',
          'Vali onaylarsa nakit aktarım hukuka uygun olur.',
          'Encümen kararıyla her derneğe maaş desteği verilebilir.',
          'Ortak hizmet projeleri kapsamında derneklere sadece kredi verilir.',
          '5302 m.64/c yalnızca görev ve sorumluluk alanlarına giren konularda meclis kararı üzerine **ortak hizmet projesi** yürütülmesine izin verir; derneğin genel işletme giderleri için doğrudan nakdi yardım/maaş ödemesi yapılması kanuni sınırların dışındadır ve kamu zararı doğurur.',
        ],
        4,
        '5302 sayılı Kanun m.64/c uyarınca kamu yararına çalışan derneklerle ancak görev alanına giren konularda meclis kararı üzerine **ortak hizmet projesi** gerçekleştirilebilir; projesiz ve doğrudan işletme/maaş gideri karşılığı nakit aktarımı mevzuata aykırıdır.',
        '5302 s. K. m. 64/c'
      ),
      q(
        18,
        17,
        'İleri',
        'Olay: (O) İlinde büyükşehir belediyesi bulunmamaktadır. İlin kırsal bir bölgesinde yapılan kadastro ve imar çalışması sırasında, il özel idaresinin **kamulaştırma işlemlerinde** ve kanuni görevleri için aldığı taşınmazların tapu tescil harçları konusunda maliye birimiyle uyuşmazlık yaşanmıştır.\n\n5302 sayılı Kanun m.7/son ve ilgili mali muafiyet hükümleri uyarınca durum nedir?',
        [
          'İl özel idaresinin kamu hizmetine yönelik kamulaştırma ve ilgili taşınmaz işlemlerinde kanunla tanınan damga vergisi ve harç muafiyeti/istisnaları geçerlidir.',
          'İl özel idareleri tapu ve damga harçlarını özel şirketlerden iki kat fazla öder.',
          'Yalnızca belediyeler vergi-harç muafiyetine sahiptir, il özel idaresi değildir.',
          'İl özel idaresi hiçbir taşınmaz iktisap edemez.',
          'Muafiyet yalnızca il genel meclisi üyelerinin şahsi taşınmazları içindir.',
        ],
        0,
        '5302 sayılı Kanun m.7 ve 492/488 sayılı Harçlar ve Damga Vergisi Kanunları çerçevesinde il özel idaresinin kamu hizmetlerine ilişkin işlemleri ile kamulaştırma ve taşınmaz tahsis/devirlerinde kanuni harç ve damga vergisi muafiyetleri uygulanır.',
        '5302 s. K. m. 7'
      ),
      q(
        18,
        18,
        'İleri',
        'Olay: (P) İl Özel İdaresinde il genel meclisi üyelerinden biri, belediye sınırları dışında kalan bir köydeki tarım ve hayvancılık kooperatifine il özel idaresi bütçesinden hibe verilmesi yerine, kırsal kalkınmayı desteklemek amacıyla doğrudan üreticilere damızlık hayvan veya tarım ekipmanı desteği projesi hazırlanmasını önermiştir.\n\n5302 sayılı Kanun m.6/a ve m.64 çerçevesinde il özel idaresinin tarım ve hayvancılığı destekleme yetkisi hakkında hangisi doğrudur?',
        [
          'İl özel idaresi yalnızca yol ve su yapar, tarımla hiç ilgilenemez.',
          '5302 m.6/a gereğince tarım, toprağın korunması ve erozyonun önlenmesi il özel idaresinin il sınırları içindeki temel görevleri arasında yer aldığından, mevzuat ve bütçe ilkeleri dâhilinde tarımsal kalkınma ve üretimi destekleyici projeler yürütülebilir.',
          'Tarım desteği vermek yalnızca belediyelerin görevidir.',
          'İl özel idaresi tarım projesi için AB izni almalıdır.',
          'Bu görev yalnızca il encümeninin şahsi yetkisindedir.',
        ],
        1,
        '5302 sayılı Kanun m.6/a’da "tarım, sanayi ve ticaret" ile "toprağın korunması, erozyonun önlenmesi" açıkça il özel idaresinin tüm il sınırları içindeki görevleri arasında sayılmıştır; bu kapsamda kırsal tarım ve hayvancılık projeleri yürütülebilir.',
        '5302 s. K. m. 6/a'
      ),
      q(
        18,
        19,
        'İleri',
        'Olay: (R) İl Özel İdaresinde il genel meclisi, il özel idaresinin belediye sınırları dışında yürüttüğü bir hizmette kullanılmak üzere devlet ormanından geçecek bir köy yolu güzergâhı için gerekli izinleri almaya çalışmaktadır.\n\n5302 sayılı Kanun m.6/b ve m.7 çerçevesinde il özel idaresinin orman köylerini destekleme ve kırsal yol yapım görevi nasıl değerlendirilir?',
        [
          'Orman köylerinin desteklenmesi il özel idaresinin görev alanına girmez.',
          'İl özel idaresi orman arazisinde izin almadan doğrudan yol açar.',
          'Orman köylerinin desteklenmesi, ağaçlandırma ve belediye sınırları dışında kırsal yol yapımı 5302 m.6/b kapsamında il özel idaresinin görevidir; ancak devlet ormanı sınırları içindeki geçiş ve tesisler için 6831 sayılı Orman Kanunu gereği ilgili orman idaresinden izin/irtifak alınması gerekir.',
          'Köy yollarını yalnızca belediyeler yapabilir.',
          'Orman köylerine yalnızca kaymakamlık sosyal yardımlaşma vakfı hizmet götürür.',
        ],
        2,
        '5302 sayılı Kanun m.6/b uyarınca belediye sınırları dışında yol yapımı ve **orman köylerinin desteklenmesi** il özel idaresinin görevidir; bununla birlikte devlet ormanı sayılan alanlarda yapılacak yol ve altyapı geçişlerinde 6831 sayılı Orman Kanunu’nun izin usulleri saklıdır.',
        '5302 s. K. m. 6/b; 6831 s. K.'
      ),
      q(
        18,
        20,
        'İleri',
        '5302 sayılı Kanun m.57 kapsamında hizmetlerin ciddi biçimde aksaması nedeniyle yetkili sulh hukuk hâkimi tespiti üzerine başka bir kamu kurumuna yaptırılan hizmetin maliyeti nihayetinde hangi kaynaktan karşılanır?',
        [
          'İl özel idaresinin genel bütçe vergi gelirlerinden ayrılan payından kesilerek ödenir (yetmediği takdirde il özel idaresi gelirlerinden tahsil edilir).',
          'Valinin şahsi maaşından kesilir.',
          'İl genel meclisi üyelerinden eşit olarak tahsil edilir.',
          'Karşılıksız olarak merkezi Hazinece üstlenilir, il özel idaresine yansıtılmaz.',
          'Köy muhtarlıklarının bütçesinden kesilir.',
        ],
        0,
        '5302 sayılı Kanun m.57 uyarınca hizmetin aksaması hâlinde sulh hukuk hâkimi tespiti üzerine İçişleri Bakanının talebiyle hizmetin diğer kamu kurumlarına veya valilikçe yaptırılması sonucunda oluşan bedel, il özel idaresinin İller Bankası/genel bütçe vergi gelirleri payından kesilerek karşılanır.',
        '5302 s. K. m. 57'
      ),
    ],
  },
];
