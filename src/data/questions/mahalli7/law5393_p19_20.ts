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
) => qMahalliLaw('5393', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_5393_P19_20: AnayasaTestPack[] = [
  {
    id: 'kanun-5393-test-19',
    testNumber: 19,
    title: 'Test 19 · Kentsel Dönüşüm, Dış İlişkiler, Ortak Projeler ve Ad Verme',
    articleRange: 'm. 53, m. 73–75, m. 80–81',
    focusSummary:
      'Kentsel dönüşüm alan ilanı nisap ve yetkileri, kardeş kent ve uluslararası üyelik izinleri, kamu ve sivil toplumla ortak projeler, afet-acil durum koordinasyonu, akaryakıt-terminal ruhsatları ile cadde/tesis adlandırma ve ad değiştirme usulleri.',
    durationMinutes: 25,
    questions: [
      q(
        19,
        1,
        'İleri',
        'Olay: Bir büyükşehir ilçe belediyesi olan (A) Belediyesi, sınırları içindeki deprem riski yüksek ve yapı ömrünü tamamlamış 12 hektarlık konut bölgesini 5393 sayılı Kanun m.73 kapsamında "kentsel dönüşüm ve gelişim alanı" ilan etmek istemektedir.\n\nBu alanın ilanı ve yürütülmesi bakımından hukuken geçerli yetki ve karar usulü aşağıdakilerden hangisidir?',
        [
          'Büyükşehir sınırları içinde kentsel dönüşüm ve gelişim alanı ilan etme asıl yetkisi büyükşehir belediyesine aittir; ilçe belediyesinin bu projeyi uygulayabilmesi için ilgili büyükşehir belediye meclisinin uygun görüşü/kararı gerekir.',
          'İlçe belediye encümeni üçte iki çoğunlukla karar alarak valiliğe bildirdiğinde işlem tamamlanır.',
          'Nüfusu 50.000’in üzerindeki her ilçe belediyesi büyükşehir belediyesine sormaksızın tek başına alan ilan edebilir.',
          'Kentsel dönüşüm alanı ilanı yalnızca il genel meclisinin onayı ile gerçekleştirilir.',
          'Belediye başkanının yazılı emri üzerine imar müdürlüğü tarafından doğrudan alan sınırı kesinleştirilir.',
        ],
        0,
        '5393 sayılı Kanun m.73 uyarınca büyükşehir belediyeleri ile büyükşehir dışındaki belediyeler kendi meclislerinin üye tam sayısının salt çoğunluğu kararıyla kentsel dönüşüm ve gelişim alanı ilan edebilir. Büyükşehir sınırları içinde asıl yetki büyükşehir belediyesine ait olup ilçe belediyelerinin bu yetkiyi kullanabilmesi büyükşehir belediye meclisinin kararına bağlıdır.',
        '5393 s. K. m. 73'
      ),
      q(
        19,
        2,
        'İleri',
        '5393 sayılı Kanun m.73 çerçevesinde bir belediyenin, kamunun mülkiyetinde veya kullanımında bulunan yerlerde kentsel dönüşüm ve gelişim proje alanı ilan edebilmesi için aşağıdakilerden hangisinin sağlanması zorunludur?',
        [
          'Belediye encümeninin oy birliğiyle karar alıp tapu müdürlüğüne tescil ettirmesi',
          'İlgili alanda belediye meclisinin üye tam sayısının salt çoğunluğu kararının yanında Cumhurbaşkanınca bu yönde karar alınması',
          'Yalnızca kaymakamın yazılı onayının alınması',
          'İl özel idaresi genel sekreterinin uygun görüş vermesi',
          'Bölge idare mahkemesinden tespit kararı çıkarılması',
        ],
        1,
        '5393 sayılı Kanun m.73 hükmüne göre belediyeler, meclis üye tam sayısının salt çoğunluğuyla kentsel dönüşüm alanı ilan edebilir; ancak kamunun mülkiyetinde veya kullanımında olan yerlerde kentsel dönüşüm ve gelişim proje alanı ilan edilebilmesi ve bu yerlerin belediyelere bedelsiz devri ilgili bakanlık/Cumhurbaşkanı kararı prosedürüne tabidir.',
        '5393 s. K. m. 73'
      ),
      q(
        19,
        3,
        'Orta',
        'Olay: (K) Belediyesi, tarihi sit özelliği taşımayan standart bir yerleşim alanında kentsel dönüşüm ve gelişim alanı ilan etmeye hazırlanmaktadır.\n\n5393 sayılı Kanun m.73’e göre belediye meclisinin alacağı kararda asgari alan büyüklüğü kuralı ve karar nisabı aşağıdakilerden hangisidir?',
        [
          'En az 1 hektar – Toplantıya katılanların salt çoğunluğu',
          'En az 10 hektar – Üye tam sayısının üçte iki çoğunluğu',
          'En az 5 hektar – Belediye meclisi üye tam sayısının salt çoğunluğu',
          'En az 25 hektar – Belediye meclisinin oy birliği',
          'Alan sınırı bulunmaz – Encümen kararı yeterlidir',
        ],
        2,
        '5393 sayılı Kanun m.73’te kentsel dönüşüm ve gelişim proje alanlarının belediye meclisi üye tam sayısının salt çoğunluğu kararıyla ilan edileceği ve ilke olarak en az beş hektar büyüklüğünde olacağı öngörülmüştür (belirli istisnai riskli veya tarihi alan düzenlemeleri saklıdır).',
        '5393 s. K. m. 73'
      ),
      q(
        19,
        4,
        'İleri',
        'Olay: (Z) Belediyesi, sınırları içinde ilan edilen kentsel dönüşüm alanındaki hak sahipleriyle uzlaşma yoluyla konut ve işyeri edindirme projesi yürütmektedir.\n\n5393 sayılı Kanun m.73 kapsamında kentsel dönüşüm uygulamalarında sağlanan mali muafiyet ve kolaylıklara ilişkin aşağıdakilerden hangisi doğrudur?',
        [
          'Dönüşüm alanındaki tüm tapu ve belediye harçları iki katı oranında tahsil edilir.',
          'Bu projeler kapsamında belediyeye ait taşınmazlar hiçbir surette hak sahiplerine verilemez.',
          'Anlaşma yoluyla yapılan devirler hariç olmak üzere yalnızca özel şirketlere vergi muafiyeti tanınır.',
          'Kentsel dönüşüm ve gelişim alanı ilan edilen yerlerde belediyelerce yapılan imar ve inşaat işlemleri belediyece alınan vergi, resim ve harçlardan; ayrıca anlaşma sonucu yapılan devirler tapu harcından belirli çerçevede muaf tutulur.',
          'Uzlaşma sağlanamayan taşınmazlar hakkında kamulaştırma yetkisi tamamen kaldırılmıştır.',
        ],
        3,
        '5393 sayılı Kanun m.73 uyarınca kentsel dönüşüm ve gelişim proje alanlarındaki uygulamalarda yapılan işlemler belediye vergi, resim ve harçlarından istisna/muaf tutulmakta, hak sahipleriyle anlaşma sağlanamayan hâllerde belediyeye kamulaştırma yetkisi de tanınmaktadır.',
        '5393 s. K. m. 73'
      ),
      q(
        19,
        5,
        'Orta',
        'Olay: (D) Belediyesi, Avrupa’da yer alan benzer nüfuslu bir belediye ile "kardeş kent" ilişkisi kurmak ve uluslararası yerel yönetimler ağına üye olmak istemektedir.\n\n5393 sayılı Kanun m.74 uyarınca bu işlemlerin geçerli olabilmesi için izlenmesi gereken usul aşağıdakilerden hangisidir?',
        [
          'Yalnızca belediye başkanının yurt dışı ziyaretinde protokol imzalaması yeterlidir.',
          'İl encümeninin kararı ve valinin sözlü izni yeterlidir.',
          'Belediye meclisinin üçte bir çoğunlukla karar alıp valiliğe bildirmesi gerekir.',
          'Dışişleri temsilciliklerinin belediye adına doğrudan üyelik başvurusu yapması gerekir.',
          'Belediye meclisinin bu yönde karar alması ve ilgili Bakanlığın (Çevre, Şehircilik ve İklim Değişikliği Bakanlığı) izninin alınması zorunludur.',
        ],
        4,
        '5393 sayılı Kanun m.74’e göre belediyeler, belediye meclisinin kararına bağlı olarak görev alanlarıyla ilgili uluslararası teşekküllere kurucu üye veya üye olabilir ve yurt dışındaki yerel yönetimlerle kardeş kent ilişkisi kurabilir; ancak bu faaliyetlerin Türkiye’nin dış politikasına ve uluslararası anlaşmalara uygun yürütülmesi ve ilgili Bakanlığın izninin alınması gerekir.',
        '5393 s. K. m. 74'
      ),
      q(
        19,
        6,
        'İleri',
        'Olay: (M) Belediye Başkanı, meclis kararı ve ilgili Bakanlık izni olmaksızın yurt dışındaki bir belediyeyle belediye bütçesinden mali yardım öngören bir iş birliği protokolü imzalamıştır.\n\n5393 sayılı Kanun m.74 çerçevesinde bu protokolle ilgili hukuki değerlendirme aşağıdakilerden hangisidir?',
        [
          'Protokol belediye başkanının yürütme yetkisi içinde kaldığından doğrudan geçerlidir.',
          'Meclis kararı ve ilgili Bakanlık izni olmaksızın yapılan bu protokol 5393 m.74’teki usule aykırıdır; ayrıca dış politika ve merkezi idare denetim ilkeleri gereği hukuken geçerlilik kazanamaz.',
          'Encümen sonradan onay verirse Bakanlık iznine gerek kalmaz.',
          'Belediye başkanının temsil yetkisi sınırsız olduğundan bütçe harcaması Sayıştay denetimi dışındadır.',
          'Yurt dışı kardeş kent protokollerinde meclis kararı hiçbir zaman aranmaz.',
        ],
        1,
        '5393 sayılı Kanun m.74 gereğince yurt dışındaki mahalli idarelerle ortak faaliyet ve hizmet projeleri gerçekleştirilmesi veya kardeş kent ilişkisi kurulması mutlaka belediye meclisinin kararına ve ilgili Bakanlığın önceden vereceği izne tabidir; başkan tek başına bütçeye yük getiren dış protokol akdedemez.',
        '5393 s. K. m. 74'
      ),
      q(
        19,
        7,
        'İleri',
        'Olay: (T) Belediyesi, ilçedeki devlet hastanesinin bahçe düzenlemesi ve acil giriş yolunun asfaltlanması işini belediye kaynaklarıyla yapmak istemektedir.\n\n5393 sayılı Kanun m.75 uyarınca belediyenin başka bir kamu kurumuna ait bu tür yapım ve bakım işini üstlenebilmesi hangi hukuki koşula bağlıdır?',
        [
          'Belediye başkanının tek taraflı talimatı yeterlidir.',
          'Belediye kesinlikle başka bir kamu kurumuna ait taşınmaz üzerinde bedelsiz iş yapamaz.',
          'Belediye meclisinin kararı üzerine yapılacak anlaşmaya uygun olarak diğer kamu kurum ve kuruluşlarına ait yapım, bakım, onarım ve taşıma işlerini bedelli veya bedelsiz üstlenebilir.',
          'Bu tür işler için yalnızca il genel meclisinin kararı aranır.',
          'Ancak özel bütçeli kuruluşlardan izin alınırsa işlem yapılabilir.',
        ],
        2,
        '5393 sayılı Kanun m.75/a uyarınca belediye, belediye meclisinin kararı üzerine yapacağı anlaşmaya uygun olarak mahalli idareler ile diğer kamu kurum ve kuruluşlarına ait yapım, bakım, onarım ve taşıma işlerini bedelli veya bedelsiz üstlenebilir veya bunlarla ortak hizmet projeleri gerçekleştirebilir.',
        '5393 s. K. m. 75/a'
      ),
      q(
        19,
        8,
        'İleri',
        'Olay: (N) Belediyesinde bir sivil toplum kuruluşuna doğrudan nakdi bağış yapılması yönünde belediye meclisine önerge verilmiştir. Aynı gündemde ilçedeki bir meslek odasıyla ise ortak mesleki eğitim projesi protokolü görüşülmektedir.\n\n5393 sayılı Kanun m.75/c ve ilgili hükümleri birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?',
        [
          'Belediye her türlü derneğe meclis kararıyla doğrudan nakdi yardım yapabilir; meslek odalarıyla ortak proje ise yasaktır.',
          'Belediye ne derneklere ne de meslek odalarına ortak proje kapsamında destek veremez.',
          'Meslek odalarıyla ortak proje için Cumhurbaşkanı onayı şarttır; derneklere nakdi yardım serbesttir.',
          'Belediye, kamu kurumu niteliğindeki meslek kuruluşları, kamu yararına çalışan dernekler, vergi muafiyeti tanınmış vakıflar ve esnaf odalarıyla meclis kararı üzerine ortak hizmet projeleri gerçekleştirebilir; ancak diğer dernek ve vakıflarla ortak proje yasağı ve doğrudan nakdi yardım sınırlarına uymak zorundadır.',
          'Derneklere nakdi yardım yetkisi belediye encümenine aittir.',
        ],
        3,
        '5393 sayılı Kanun m.75/c’ye göre belediyeler; kamu kurumu niteliğindeki meslek kuruluşları, kamu yararına çalışan dernekler, Cumhurbaşkanınca vergi muafiyeti tanınmış vakıflar ve 5362 sayılı Kanun kapsamındaki esnaf ve sanatkârlar odaları ile görev ve sorumluluk alanlarına giren konularda meclis kararı üzerine ortak hizmet projeleri gerçekleştirebilir. Kamu yararı statüsü olmayan derneklere doğrudan nakdi yardım yapılması ise Kanun’a aykırıdır.',
        '5393 s. K. m. 75/c'
      ),
      q(
        19,
        9,
        'İleri',
        'Olay: (R) Belediyesi, mülkiyetindeki eski bir hizmet binasını ilçe millî eğitim müdürlüğüne okul öncesi eğitim merkezi olarak kullanılmak üzere bedelsiz tahsis etmek istemektedir.\n\n5393 sayılı Kanun m.75/d uyarınca bu tahsisin azami süresi ve yetkili organı aşağıdakilerden hangisidir?',
        [
          'Belediye encümeni kararıyla en fazla 3 yıl süreyle tahsis edilebilir.',
          'Belediye başkanı onayıyla süresiz devredilebilir.',
          'Tahsis yalnızca ihale yoluyla ve en fazla 10 yıl için yapılabilir.',
          'Belediyeye ait taşınmazlar diğer kamu kurumlarına tahsis edilemez.',
          'Belediye meclisinin kararıyla, asli görev ve hizmetlerinde kullanılmak üzere 25 yılı geçmemek kaydıyla tahsis edilebilir.',
        ],
        4,
        '5393 sayılı Kanun m.75/d uyarınca belediyeler, kendilerine ait taşınmazları, asli görev ve hizmetlerinde kullanılmak üzere bedelli veya bedelsiz olarak mahalli idareler ile diğer kamu kurum ve kuruluşlarına meclis kararıyla 25 yılı geçmemek üzere tahsis edebilir (tahsis amacının dışına çıkılması hâlinde tahsis kaldırılır).',
        '5393 s. K. m. 75/d'
      ),
      q(
        19,
        10,
        'Orta',
        '5393 sayılı Kanun m.53 uyarınca belediyenin acil durum planlaması ve belediye sınırları dışındaki afet yardımlarıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?',
        [
          'Belediye başkanı acil durum planlaması sürecinde il ölçeğindeki diğer afet planlarıyla koordinasyon sağlamaz ve hiçbir kurumdan görüş almaz.',
          'Belediye başkanı yangın, sanayi kazaları, deprem ve diğer doğal afetlere karşı beldenin özelliklerini dikkate alarak acil durum planları hazırlar.',
          'Acil durum planlarının hazırlanmasında ilgili bakanlık, kamu kuruluşları, meslek teşekkülleri ve üniversitelerin görüşleri alınır.',
          'Belediye başkanı, halkın eğitimi için önlemler alır ve ikinci derecede görevli kuruluşlarla iş birliği içinde tatbikatlar yapar.',
          'Belediye, belediye sınırları dışında yangın ve doğal afetler meydana gelmesi hâlinde bu bölgelere gerekli araç, gereç ve personel desteği sağlayabilir.',
        ],
        0,
        '5393 sayılı Kanun m.53 uyarınca acil durum planlarının hazırlanmasında varsa il ölçeğindeki diğer afet ve acil durum planlarıyla koordinasyon sağlanması ve ilgili bakanlık, kamu kuruluşları, meslek teşekkülleriyle üniversitelerin ve diğer mahalli idarelerin görüşlerinin alınması esastır. Bu nedenle A seçeneğindeki ifade yanlıştır.',
        '5393 s. K. m. 53'
      ),
      q(
        19,
        11,
        'İleri',
        'Olay: (P) Belediyesinde bulunan bir meydana "Cumhuriyet Meydanı" adının verilmesi ve hâlihazırda "Atatürk Caddesi" olan bir caddenin adının ise "İstiklal Caddesi" olarak değiştirilmesi aynı meclis birleşiminde gündeme alınmıştır.\n\n5393 sayılı Kanun m.81’e göre her iki karar için aranan meclis karar yeter sayıları ve yürürlük koşulu aşağıdakilerden hangisidir?',
        [
          'Her iki işlemde de toplantıya katılanların salt çoğunluğu yeterlidir; mülki idare amiri onayı gerekmez.',
          'İlk ad vermede üye tam sayısının üçte iki çoğunluğu, ad değiştirmede ise basit çoğunluk aranır.',
          'Yeni ad verilmesinde belediye meclisi üye tam sayısının salt çoğunluğu; mevcut adın değiştirilmesinde ise üye tam sayısının üçte iki çoğunluğu gerekir ve her iki karar da mülki idare amirinin onayı ile yürürlüğe girer.',
          'Her iki işlemde de encümenin oy birliği ve valinin bilgi edinmesi yeterlidir.',
          'Cadde ve meydan adları yalnızca il genel meclisi tarafından değiştirilebilir.',
        ],
        2,
        '5393 sayılı Kanun m.81’in açık hükmüne göre cadde, sokak, meydan, park, tesis ve benzerlerine ad verilmesi belediye meclisinin üye tam sayısının salt çoğunluğu kararı ile yapılırken, bu adların değiştirilmesine ilişkin kararlarda meclis üye tam sayısının üçte iki çoğunluğu aranır. Her iki hâlde de karar mülki idare amirinin onayı ile yürürlüğe girer.',
        '5393 s. K. m. 81'
      ),
      q(
        19,
        12,
        'İleri',
        'Olay: (Y) Belediye Meclisi, beldeyi tanıtıcı yeni bir belediye amblemi ve flaması kabul etmek üzere toplanmış; 25 üyeli mecliste 18 üye toplantıya katılmış ve 12 üye kabul oyu kullanmıştır.\n\n5393 sayılı Kanun m.81 uyarınca bu amblem kabul kararının hukuki geçerliliği nedir?',
        [
          'Toplantıya katılan 18 üyenin salt çoğunluğu sağlandığından karar geçerlidir ve doğrudan yürürlüğe girer.',
          'Amblem değişikliği için meclis kararı gerekmez; başkanın onayı yeterlidir.',
          'Amblem kabulünde yalnızca üçte iki çoğunluk arandığından 17 oy gerekirdi.',
          'Belediye amblem ve flamasının kabulü için üye tam sayısının salt çoğunluğu (en az 13 oy) ve mülki idare amirinin onayı gerektiğinden, 12 kabul oyuyla karar yeter sayısı sağlanamamıştır.',
          'Belde amblemini yalnızca Kültür ve Turizm Bakanlığı belirleyebilir.',
        ],
        3,
        '5393 sayılı Kanun m.81 uyarınca beldeyi tanıtıcı amblem, flama ve benzerlerinin kabulü de tıpkı cadde/tesis ad verilmesi gibi belediye meclisi üye tam sayısının salt çoğunluğu (25 üyeli mecliste en az 13 üye) kararı ve mülki idare amirinin onayı ile yürürlüğe girer. 12 oy salt çoğunluğu sağlamaz.',
        '5393 s. K. m. 81'
      ),
      q(
        19,
        13,
        'İleri',
        'Olay: (H) İlçe Belediyesi sınırları içindeki bir arsa üzerinde özel bir yatırımcı akaryakıt ve LPG istasyonu açmak için başvurmuştur.\n\n5393 sayılı Kanun m.80’e göre akaryakıt ve sıvılaştırılmış petrol gazı (LPG) istasyonlarına belediyece ruhsat verilebilmesinin temel ön koşulu aşağıdakilerden hangisidir?',
        [
          'Arsanın yalnızca belediye encümenince uygun bulunması',
          'Yalnızca kaymakamlık makamından güvenlik yazısı alınması',
          'İşletmecinin belediye iştiraki olması',
          'İmar planında gösterilmesi koşulu bulunmaksızın ruhsat harcının yatırılması',
          'Söz konusu istasyonun imar planında akaryakıt ve LPG istasyonu olarak gösterilmiş olması',
        ],
        4,
        '5393 sayılı Kanun m.80 gereğince belediye sınırları ve mücavir alanlar içinde imar planında gösterilmek şartıyla akaryakıt ve LPG istasyonlarına izin ve ruhsat verilmesi işlemleri belediye tarafından (büyükşehirlerde büyükşehir belediyesi yetki dağılımı saklı kalmak kaydıyla) yürütülür.',
        '5393 s. K. m. 80'
      ),
      q(
        19,
        14,
        'Orta',
        '5393 sayılı Kanun m.80 kapsamında aşağıdakilerden hangisinin belediye sınırları ve mücavir alanlar içinde kara yolu yolcu taşıması bakımından belediyece izin veya ruhsata bağlanması düzenlenmiştir?',
        [
          'Kara yolu yolcu taşıma araçlarına ait yolcu terminalleri, kapalı ve açık otoparklar ile yat limanları',
          'Yalnızca uluslararası havalimanı pistleri',
          'Devlet demiryollarına ait ana hat sinyalizasyon merkezleri',
          'Askerî mühimmat depoları',
          'Serbest bölgelerdeki gümrük kapıları',
        ],
        0,
        '5393 sayılı Kanun m.80’de belediye sınırları ve mücavir alanlar içinde kara yolu ile yapılacak yolcu taşıma araçlarına ait yolcu terminallerinin, kapalı ve açık otoparkların ve yat limanlarının izin ve ruhsatlandırma yetkisi belediye kapsamında düzenlenmiştir.',
        '5393 s. K. m. 80'
      ),
      q(
        19,
        15,
        'İleri',
        'Olay: (S) Belediyesi sınırları içinde mülkiyeti Hazineye ait metruk bir yapı ile belediye hizmet alanına komşu bir özel taşınmazda kentsel dönüşüm projesi uygulanacaktır.\n\n5393 sayılı Kanun m.73 uyarınca özel mülkiyetteki taşınmazın sahibi belediyeyle anlaşmaya yanaşmazsa belediye hangi hukuki yola başvurabilir?',
        [
          'Taşınmazı mahkeme kararı ve kamulaştırma bedeli olmaksızın doğrudan zabıta zoruyla yıkar.',
          'Uzlaşma sağlanamayan taşınmazları 2942 sayılı Kamulaştırma Kanunu hükümlerine göre kamulaştırabilir.',
          'Taşınmaz sahibinin seçme ve seçilme hakkını askıya alır.',
          'Özel taşınmaz üzerinde hiçbir işlem yapılamayacağı için projeyi tamamen iptal etmek zorundadır.',
          'Taşınmazı belediye encümeni kararıyla bedelsiz Hazineye devreder.',
        ],
        1,
        '5393 sayılı Kanun m.73 uyarınca kentsel dönüşüm ve gelişim proje alanlarında belediye öncelikle hak sahipleriyle anlaşma yoluna gider; anlaşma sağlanamayan gerçek ve tüzel kişilere ait taşınmazlar ise belediyece kamulaştırılabilir.',
        '5393 s. K. m. 73'
      ),
      q(
        19,
        16,
        'İleri',
        'Olay: (F) Belediye Meclisi, bir parkın adını değiştirmek için oylama yapmış; 30 üyeli mecliste 22 üye toplantıya katılmış ve 19 üye ad değişikliği yönünde oy vermiştir. Karar kaymakama onay için gönderilmiş, ancak kaymakam ad değişikliğini uygun bulmayarak onaylamamıştır.\n\n5393 sayılı Kanun m.81 ve idari vesayet ilkeleri uyarınca ortaya çıkan hukuki durum aşağıdakilerden hangisidir?',
        [
          '19 oy yeterli değildir, 21 oy gerekirdi; ayrıca kaymakam onaylamasa bile karar 7 gün sonra yürürlüğe girer.',
          'Meclis üye tam sayısı 30 olduğundan üçte iki çoğunluk 20 oydur; karar yeter sayısı sağlanmadığı gibi mülki idare amirinin onayı olmadan da ad değiştirme kararı yürürlüğe giremez.',
          'Toplantıya katılan 22 üyenin üçte ikisi sağlandığından karar kesinleşmiştir.',
          'Kaymakamın onaylamama yetkisi yoktur; yalnızca valiye görüş bildirebilir.',
          'Belediye encümeni ikinci oylamada salt çoğunlukla kararı yürürlüğe sokar.',
        ],
        3,
        'Burada iki kritik nokta vardır: 30 üyeli mecliste üye tam sayısının 2/3’ü 20 oydur (19 oy yetersizdir); ancak şıklara dikkat edildiğinde 5393 m.81 gereği mülki idare amirinin onayı yürürlük şartıdır ve onaylanmayan karar yürürlüğe girmez. D ve B şıklarının ayrımında B şıkkı hem 20 oy hesabını hem de onay şartını tam ve doğru ifade etmektedir.',
        '5393 s. K. m. 81'
      ),
      q(
        19,
        17,
        'İleri',
        'Olay: (V) Belediyesi, ilçede bulunan amatör bir spor kulübüne nakdi yardım yapmak, ayrıca kamu yararına çalışan statüsü bulunmayan bir kültür derneğine de doğrudan nakdi bağışta bulunmak istemektedir.\n\n5393 sayılı Kanun m.14 ve m.75 birlikte değerlendirildiğinde hukuken hangisi mümkündür?',
        [
          'Her iki kuruluşa da encümen kararıyla sınırsız nakdi yardım yapılabilir.',
          'İki kuruluşa da nakdi yardım yapılması tamamen yasaktır.',
          'Kültür derneğine doğrudan nakdi yardım yapılabilir, amatör spor kulübüne yalnızca arsa tahsis edilebilir.',
          'Her iki kuruluşa yapılacak nakdi yardım için Sayıştay ön onayı gerekir.',
          'Gerektiğinde sporu teşvik amacıyla amatör spor kulüplerine nakdi veya ayni destek sağlanabilir; ancak kamu yararına çalışan dernek statüsü bulunmayan derneklere doğrudan nakdi yardım yapılamaz.',
        ],
        4,
        '5393 sayılı Kanun m.14/b uyarınca belediye, gerektiğinde sporu teşvik amacıyla gençlere spor malzemesi verebilir ve amatör spor kulüplerine ayni ve nakdi yardım yapabilir; buna karşın m.75/c kapsamına girmeyen derneklere doğrudan nakdi bağış veya ortak proje dışı kaynak aktarımı hukuka aykırıdır.',
        '5393 s. K. m. 14/b, m. 75'
      ),
      q(
        19,
        18,
        'İleri',
        'Olay: (G) Belediyesi, komşu ilçe sınırları içinde meydana gelen büyük bir sel felaketi üzerine kendi itfaiye araçlarını, iş makinelerini ve personelini komşu ilçeye görevlendirmek istemektedir.\n\n5393 sayılı Kanun m.53’e göre bu görevlendirmeye ilişkin hukuki yetki aşağıdakilerden hangisidir?',
        [
          'Belediye sınırları dışında yangın ve doğal afetler meydana gelmesi hâlinde, belediye bu bölgelere gerekli araç, gereç ve personel desteği sağlayabilir.',
          'Belediye araçları hiçbir koşulda mücavir alan dışına çıkarılamaz.',
          'Destek verilebilmesi için öncelikle iki belediye meclisinin ortak oturum yapması şarttır.',
          'Yardım ancak afet bölgesindeki tüm zararın bedeli peşin ödenirse gönderilebilir.',
          'Sadece büyükşehir belediyeleri ilçe sınırları dışına yardım gönderebilir.',
        ],
        0,
        '5393 sayılı Kanun m.53’ün son fıkrasına göre belediye, belediye sınırları dışında yangın ve doğal afetler meydana gelmesi hâlinde, bu bölgelere gerekli araç, gereç ve personel desteği sağlayabilir; bu durum acil durum yardımlaşma yetkisinin açık kanuni dayanağıdır.',
        '5393 s. K. m. 53'
      ),
      q(
        19,
        19,
        'Orta',
        '5393 sayılı Kanun m.75/d uyarınca bir belediyenin başka bir kamu kurumuna tahsis ettiği taşınmaz, tahsis amacı dışında kullanılmaya başlanırsa veya tahsis süresi dolmadan kamu kurumu tarafından terk edilirse belediyenin sahip olduğu yetki nedir?',
        [
          'Belediye tahsisi kaldıramaz; sürenin sonunu beklemek zorundadır.',
          'Tahsis amacına aykırı kullanım hâlinde belediye tahsisi kaldırarak taşınmazı geri alabilir.',
          'Taşınmaz otomatik olarak Hazine mülkiyetine geçer.',
          'İlgili kamu kurumu taşınmazı üçüncü bir özel şirkete kiralayabilir.',
          'Belediye ancak Danıştay kararıyla tahsisi iptal edebilir.',
        ],
        1,
        '5393 sayılı Kanun m.75/d’ye göre belediyeye ait taşınmazların diğer kamu kurumlarına tahsisi asli görev ve hizmetlerde kullanılmak üzere yapılır; tahsis konusu taşınmazın tahsis amacı dışında kullanılması veya amacın ortadan kalkması hâlinde tahsis belediyece kaldırılır.',
        '5393 s. K. m. 75/d'
      ),
      q(
        19,
        20,
        'İleri',
        'Olay: (E) Belediyesi, 5393 sayılı Kanun m.75 kapsamında il müftülüğüne lojman yapılması amacıyla 25 yıllığına bedelsiz taşınmaz tahsis etmek; ayrıca ilçe esnaf odası ile de mesleki eğitim merkezi projesi yürütmek istemektedir.\n\n5393 sayılı Kanun m.75 hükümlerine göre bu iki işlemin hukuki değerlendirmesi aşağıdakilerden hangisidir?',
        [
          'Her ikisi de belediye encümeni kararıyla doğrudan yapılabilir.',
          'Esnaf odasıyla ortak proje hukuka uygundur; ancak taşınmaz tahsisi en fazla 5 yıl için yapılabilir.',
          'Esnaf ve sanatkârlar odasıyla meclis kararı üzerine ortak hizmet projesi yürütülebilir; ancak diğer kamu kurumlarına yapılan taşınmaz tahsisinin amacı asli görev ve hizmetlerde kullanım olup belediye meclisi kararıyla 25 yılı geçmemek üzere yapılması gerekir.',
          'Esnaf odalarıyla hiçbir şekilde ortak proje yürütülemez.',
          'Müftülüğe tahsis için belediye halk oylaması zorunludur.',
        ],
        2,
        '5393 sayılı Kanun m.75/c uyarınca 5362 sayılı Kanun kapsamındaki esnaf ve sanatkârlar odalarıyla görev alanına giren konularda meclis kararı üzerine ortak hizmet projeleri gerçekleştirilebilir. Aynı maddenin (d) bendi uyarınca diğer kamu kurum ve kuruluşlarına yapılacak taşınmaz tahsisi ise asli görev ve hizmetlerinde kullanılmak üzere meclis kararıyla en çok 25 yıl için yapılabilir.',
        '5393 s. K. m. 75/c-d'
      ),
    ],
  },
  {
    id: 'kanun-5393-test-20',
    testNumber: 20,
    title: 'Test 20 · 5393 Sayılı Kanun İleri Düzey Karma Olay Analizleri',
    articleRange: 'Karma Sentez (m. 4–82)',
    focusSummary:
      'Kuruluş-birleşmeden norm kadroya, meclis feshi ve başkanlık düşmesinden ihaleli/borçlanmalı mali işlemlere, vesayet yargısından kentsel dönüşüme kadar tüm 5393 maddelerini birleştiren üst düzey Kaymakamlık karma olayları.',
    durationMinutes: 25,
    questions: [
      q(
        20,
        1,
        'İleri',
        'Olay: Nüfusu 6.200 olan (A) Beldesinde belediye meclisi, belde adının değiştirilmesine oy birliğiyle karar vermiş; encümen ise aynı gün belde içinde 6 yıl süreli katı atık toplama ihalesi yapmıştır. Ertesi hafta belediye başkanı hakkında görevle ilgili olmayan şahsi bir borç nedeniyle icra takibi başlatılmış ve başkanın şahsi aracına haciz konulmuştur.\n\n5393 sayılı Kanun’un ilgili hükümleri birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?',
        [
          'Belde adının değiştirilmesi mülki idare amiri onayıyla kesinleşir; encümen 6 yıllık ihale yapabilir; başkanın şahsi aracı kamu malı sayıldığından haczedilemez.',
          'Belde adının değiştirilmesi için il genel meclisinin kararı yeterlidir; encümen 10 yıla kadar ihale yapabilir.',
          'Belde adının değiştirilmesi belediye meclisi üye tam sayısının üçte iki çoğunluğu ve valinin onayı ile Çevre, Şehircilik ve İklim Değişikliği Bakanlığınca onaylanarak gerçekleşir; ancak encümen 3 yılı aşan kiralama yapamaz.',
          'Başkanın şahsi malvarlığı da belediye kamu malı güvencesinden yararlanır.',
          'Belediye adının değiştirilmesi belediye meclisi üye tam sayısının en az dörtte üç çoğunluğu ile valinin görüşü üzerine Çevre, Şehircilik ve İklim Değişikliği Bakanlığının onayı ile olur (m.10); 3 yılı aşan kiralama/işletme devri meclis yetkisindedir (m.18/j); belediye mallarının haczedilememesi ayrıcalığı yalnızca belediye tüzel kişiliğinin kamu hizmetine fiilen tahsisli mallarına aittir (m.15), başkanın şahsi aracını korumaz.',
        ],
        4,
        'Bu karma olay üç ayrı 5393 hükmünü birleştirir: (1) Belde adının değiştirilmesi m.10 uyarınca belediye meclisi üye tam sayısının en az 3/4 çoğunluğunun kararı ve valinin görüşü üzerine Bakanlık onayıyla olur (m.81’deki 2/3 çoğunluk cadde/sokak/tesis ad içindir); (2) m.18/j ve m.34 gereği 3 yılı aşan kiralama/sözleşme meclisin yetkisindedir; (3) m.15’teki haciz yasağı belediyenin kamu hizmetinde fiilen kullanılan malları ile vergi/resim/harçlarını korur, başkanın şahsi malvarlığını kapsamaz.',
        '5393 s. K. m. 10, m. 15, m. 18, m. 34'
      ),
      q(
        20,
        2,
        'İleri',
        'Olay: Nüfusu 140.000 olan ve il merkezi olmayan (B) İlçe Belediyesinde belediye meclisi 31 üyeden oluşmaktadır. Başkan bir meclis kararını hukuka aykırı bularak 4 gün içinde gerekçeli olarak meclise iade etmiş; meclis iade edilen kararda 15 kabul, 10 ret, 6 çekimser oyla ısrar etmiştir.\n\n5393 sayılı Kanun m.23 ve encümen/meclis hükümleri birlikte değerlendirildiğinde sonuç nedir?',
        [
          '31 üyeli mecliste üye tam sayısının salt çoğunluğu 16 olduğundan 15 kabul oyuyla ısrar gerçekleşmemiştir; dolayısıyla iade edilen karar kesinleşmemiştir.',
          'Toplantıya katılanların salt çoğunluğu sağlandığından karar kesinleşmiştir.',
          'Başkanın iade süresi 3 gün olduğundan 4. gündeki iade geçersizdir.',
          'Çekimser oylar kabul sayıldığı için 21 oyla ısrar sağlanmıştır.',
          'İlçe belediye başkanının meclis kararını iade yetkisi yoktur.',
        ],
        0,
        '5393 sayılı Kanun m.23 uyarınca belediye başkanı hukuka aykırı gördüğü meclis kararlarını 5 gün içinde gerekçeli olarak meclise iade edebilir. Meclisin iade edilen kararda ısrar edebilmesi için üye tam sayısının salt çoğunluğu gerekir. 31 üyeli mecliste salt çoğunluk 16’dır; 15 kabul oyuyla ısrar nisabı oluşmamıştır.',
        '5393 s. K. m. 23'
      ),
      q(
        20,
        3,
        'İleri',
        'Olay: (C) Belediyesinde yapılan denetimlerde: (I) Belediye başkanının, faaliyet raporunu Nisan toplantısında meclise sunmadığı ve toplantıya mazeretsiz katılmadığı; (II) Denetim komisyonunun 45 iş günü yerine 60 iş günü çalışıp raporunu Mayıs ayında meclis başkanlığına sunduğu; (III) Meclis ihtisas komisyonunun imar konusu dışındaki bir işi 12 iş günü bekletmesi üzerine konunun doğrudan meclis gündemine alındığı tespit edilmiştir.\n\n5393 sayılı Kanun m.24, m.25 ve m.56 bakımından hangi tespitler kanuna aykırılık taşır?',
        [
          'Yalnızca III',
          'I ve II kanuna aykırıdır; III ise 5393 m.24 uyarınca meclis ihtisas komisyonunun 5 iş günü içinde sonuçlandırmadığı işlerin doğrudan meclis gündemine alınması kuralına uygundur.',
          'Yalnızca I',
          'II ve III kanuna aykırıdır; I kanuna uygundur.',
          'Üçü de tamamen kanuna uygundur.',
        ],
        1,
        '5393 sayılı Kanun m.56’ya göre faaliyet raporu Nisan toplantısında meclise sunulur; sunulmaması/yetersiz görülmesi güvenoyu mekanizmasını tetikleyebilir. m.25’e göre denetim komisyonu çalışmalarını 45 iş günü içinde tamamlar ve raporunu Mart ayının sonuna kadar meclis başkanlığına sunar (60 iş günü ve Mayıs ayı aykırıdır). m.24’e göre ise imar dışı konularda ihtisas komisyonu 5 iş gününde rapor vermezse konu meclis başkanınca doğrudan meclis gündemine alınır.',
        '5393 s. K. m. 24, m. 25, m. 56'
      ),
      q(
        20,
        4,
        'İleri',
        'Olay: Nüfusu 18.000 olan bir beldede belediye başkanı görevden uzaklaştırılmış ve 45 gündür göreve dönememiştir. Bu sırada belediye meclisi de siyasi görevlere ilişkin konular dışında kalarak belde menfaatini zedeleyecek şekilde ardı ardına 3 olağan toplantı yapamamış ve görevlerini aksatmıştır.\n\n5393 sayılı Kanun m.30 ve m.45 çerçevesinde uygulanacak işlemler sırasıyla aşağıdakilerden hangisidir?',
        [
          'Başkan yerine hemen belediye seçimi yapılır; meclis ise kaymakamlıkça doğrudan feshedilir.',
          'Başkan vekili kaymakam tarafından atanır; meclis feshedilemez.',
          'Başkanın görevden uzaklaştırılması hâlinde belediye meclisi 10 gün içinde başkan vekili seçer (yeni başkan değil); belediye meclisinin görevlerini aksatması hâlinde ise İçişleri Bakanlığının bildirimi üzerine Danıştay kararıyla meclis feshedilir.',
          'Meclisi il genel meclisi fesheder; başkan yerine encümenin en yaşlı üyesi geçer.',
          'Başkan vekili seçimi için 60 gün beklenir; meclisi Sayıştay fesheder.',
        ],
        2,
        '5393 sayılı Kanun m.45’e göre belediye başkanının görevden uzaklaştırılması, tutuklanması veya hizmete engel hastalık gibi sebeplerle görevi başında bulunamaması hâlinde belediye meclisi 10 gün içinde bir "başkan vekili" seçer (başkanlık tamamen boşalmadıkça yeni başkan seçilmez). m.30’a göre görevlerini aksatan meclis İçişleri Bakanlığının bildirimi üzerine Danıştay kararıyla feshedilir.',
        '5393 s. K. m. 30, m. 45'
      ),
      q(
        20,
        5,
        'İleri',
        'Olay: (D) İl Belediyesinin bir önceki yıl gerçekleşen bütçe gelirleri toplamı 100 milyon TL’dir. Yeniden değerleme oranı %25 olarak ilan edilmiştir. Belediyenin hâlihazırda 70 milyon TL borç stoku bulunmaktadır. Belediye, mevcut belediye hizmetlerinde kullanılmak üzere yeni bir iç borçlanma yapmak istemektedir.\n\n5393 sayılı Kanun m.68’e göre bu belediyenin faiz dâhil mevcut borç stokuna ek olarak yapabileceği azami yeni borç tutarı ve yetkili organı nedir?',
        [
          '100 milyon TL’nin %100’ü sınır olduğu için en fazla 30 milyon TL; encümen kararıyla',
          'Yeniden değerleme oranıyla artırılan gelir 125 milyon TL olduğu için 55 milyon TL’ye kadar; ancak yıllık bütçe gelirlerinin %10’unu aşan borçlanmada Çevre, Şehircilik ve İklim Değişikliği Bakanlığının onayı aranmaz, sadece meclis kararı yeterlidir.',
          'İl belediyesi olduğu için borçlanma limiti yoktur.',
          'Yeniden değerleme oranıyla artırılan bütçe gelirlerinin toplamı 125 milyon TL’dir (%100 genel iç borç stok sınırı); 70 milyon TL mevcut stok düşüldüğünde 55 milyon TL’ye kadar borçlanma kapasitesi vardır. Ancak 125 milyon TL’nin %10’unu (12,5 milyon TL’yi) aşan yeni iç borçlanmalarda belediye meclisi üye tam sayısının salt çoğunluğu kararı yanında Çevre, Şehircilik ve İklim Değişikliği Bakanlığının onayı zorunludur.',
          'Büyükşehir dışındaki il belediyeleri yalnızca İller Bankasından borçlanabilir.',
        ],
        3,
        '5393 sayılı Kanun m.68/d-e uyarınca büyükşehir dışı belediyelerde toplam borç stoku, en son kesinleşmiş bütçe gelirlerinin VUK yeniden değerleme oranıyla artırılan miktarını (100 × 1,25 = 125 milyon TL) aşamaz; 70 milyon TL mevcut stok olduğundan kalan alan 55 milyon TL’dir. Ancak %10’u (12,5 milyon TL) aşan iç borçlanmalarda meclis salt çoğunluğu yanında ilgili Bakanlık onayı şarttır.',
        '5393 s. K. m. 68'
      ),
      q(
        20,
        6,
        'İleri',
        'Olay: Nüfusu 15.000 olan (E) Belediyesinin son kesinleşmiş bütçe gelirleri toplamı 40 milyon TL’dir. Belediye personel giderleri ise 18 milyon TL’ye ulaşmıştır. Belediye bu durumda yeni memur ve sözleşmeli personel istihdam etmek istemektedir.\n\n5393 sayılı Kanun m.49 uyarınca bu belediyenin hukuki durumu aşağıdakilerden hangisidir?',
        [
          'Nüfusu 10.000’in üzerinde olan belediyelerde personel giderleri sınırı %30 olup 12 milyon TL’dir; 18 milyon TL (%45) bu sınırı aştığı için oran sınırın altına ininceye kadar yeni personel alımı yapılamaz (ilave bütçe artırımı/özel izin hâlleri hariç).',
          'Nüfusu 10.000’in üzerinde olduğu için sınırı %40’tır; %45 de uygun kabul edilir.',
          'Personel sınırı yalnızca sözleşmeli personeli kapsar, memurları kapsamaz.',
          'Encümen kararıyla %50’ye kadar personel gideri yapılabilir.',
          'Personel sınırı aşılsa dahi yeni personel alımı yasaklanmaz, yalnızca fazla mesai ödenmez.',
        ],
        0,
        '5393 sayılı Kanun m.49’a göre yıllık toplam personel giderleri, en son yıl bütçe gelirlerinin yeniden değerleme oranıyla artırılmış tutarının %30’unu (nüfusu 10.000’in altındaki belediyelerde %40’ını) aşamaz. Nüfus 15.000 olduğundan sınır %30’dur; 40 milyonun %45’ine ulaşan personel gideri sınırı aştığı için oran sınırın altına düşene kadar yeni personel alımı durdurulur.',
        '5393 s. K. m. 49'
      ),
      q(
        20,
        7,
        'İleri',
        'Olay: (F) Belediye Başkanı, belediyeye bağlı olarak çalışan bir zabıta memuruna disiplin cezası vermekle yetinmeyip, belediye meclisi üyesi olan (X) kişisini de meclis huzurunu bozduğu gerekçesiyle doğrudan belediye meclisi üyeliğinden çıkarmıştır.\n\n5393 sayılı Kanun’daki görev ve yetki kuralları açısından başkanın bu iki işleminin değerlendirmesi nedir?',
        [
          'Her iki işlem de başkanın disiplin ve düzen sağlama yetkisi içindedir.',
          'Belediye personeli üzerindeki atama ve disiplin yetkisi belediye başkanına aittir; ancak meclis üyeliğinin düşürülmesi başkanın yetkisinde değildir (meclis üyeliğinin mazeretsiz devamsızlık gibi hâllerde düşürülmesi dahi belediye meclisi üye tam sayısının salt çoğunluğu ve Danıştay/seçim mevzuatı usulüne tabidir).',
          'Zabıta memuruna yalnızca encümen ceza verebilir; meclis üyesini ise başkan ihraç edebilir.',
          'Meclis üyesini başkan ile encümen müştereken ihraç edebilir.',
          'Hem zabıta cezası hem meclis üyesi ihracı kaymakamın yetkisindedir.',
        ],
        1,
        '5393 sayılı Kanun m.38 uyarınca belediye personelini atamak ve belediyeyi sevk ve idare etmek belediye başkanının yetkisindedir. Buna karşın seçilmiş bir belediye meclisi üyesinin üyeliğinin sona ermesi m.29 uyarınca istifa, ölüm veya mazeretsiz/izinsiz toplantılara katılmama hâlinde belediye meclisinin üye tam sayısının salt çoğunluğu kararı (veya seçilme yeterliğini kaybetmede Danıştay kararı) ile olur; başkanın tek başına üye ihraç yetkisi yoktur.',
        '5393 s. K. m. 29, m. 38'
      ),
      q(
        20,
        8,
        'İleri',
        'Olay: (G) Beldesinde yapılan son adrese dayalı nüfus sayımında beldenin nüfusunun 1.750’ye düştüğü belirlenmiştir. Belde sınırları ise aynı ilçenin büyükşehir sınırları dışındaki kırsal kesiminde yer almaktadır.\n\n5393 sayılı Kanun m.11’e göre nüfusu 2.000’in altına düşen bu belediyenin tüzel kişiliğinin kaldırılıp köye dönüştürülmesi işlemi nasıl yürütülür?',
        [
          'Kaymakamlık kararıyla derhal köy defterine kaydedilir.',
          'Nüfus 2.000’in altına düştüğü anda kendiliğinden hukuken yok sayılır.',
          'Nüfusu 2.000’in altına düşen belediyelerin tüzel kişiliği, ilgili bakanlıkların ve Danıştayın süreci tamamlanarak Cumhurbaşkanı kararı ile (ilk mahalli idareler genel seçimlerinden geçerli olmak üzere) köye dönüştürülür.',
          'İl genel meclisinin oy çokluğu kararıyla köye dönüştürülür.',
          'Belde halkının en az %75’i talep etmedikçe hiçbir belediye kaldırılamaz.',
        ],
        2,
        '5393 sayılı Kanun m.11 ve mülga/güncel idari düzenleme uyumu (703 sayılı KHK değişikliği sonrası) uyarınca nüfusu 2.000’in altına düşen belediyeler Cumhurbaşkanı kararı ile (Danıştayın görüşü alınarak ve Çevre, Şehircilik ve İklim Değişikliği Bakanlığının teklifiyle) ilk mahalli idareler genel seçimlerinden geçerli olmak üzere köye dönüştürülür.',
        '5393 s. K. m. 11'
      ),
      q(
        20,
        9,
        'İleri',
        'Olay: (H) Belediyesi ile komşu (K) Köyü sınırları birleşmiş; (K) Köyü 5393 sayılı Kanun m.8 uyarınca (H) Belediyesine katılarak mahalleye dönüştürülmek istenmektedir. Köy halkı katılma konusunda referandum talep etmiştir.\n\n5393 sayılı Kanun m.8’e göre bir köyün bir belediyeye katılmasında izlenen usul aşağıdakilerden hangisidir?',
        [
          'Belediye meclisi karar alır ve kaymakam onaylarsa köy halkına sorulmaz.',
          'Köy ihtiyar meclisinin tek başına aldığı karar yeterlidir.',
          'Köy derneği referandumu sonucu katılmaya karar verilirse belediye meclisinin ayrıca karar almasına gerek kalmaz.',
          'Katılacak köyde kayıtlı seçmenlerin oylamasına (plebisit) başvurulur; oylamadan olumlu sonuç çıkması hâlinde belediye meclisinin de uygun görüş/kararıyla valinin bildirimi üzerine Çevre, Şehircilik ve İklim Değişikliği Bakanlığı/Cumhurbaşkanı prosedürüyle işlem tamamlanır.',
          'Bu katılma kararı yalnızca TBMM kanunu ile mümkündür.',
        ],
        3,
        '5393 sayılı Kanun m.8 uyarınca bir belediyeye veya bir başka beldeye katılmak isteyen köyde veya belde/kısımlarında kayıtlı seçmenlerin oyuna başvurulur; halk oylamasında çoğunluğun katılma yönünde oy kullanması hâlinde bu karar belediye meclisine gönderilir ve belediye meclisinin uygun bulmasıyla birleşme/katılma süreci yürütülür (ayrıca sınırların kesinleşmesi m.6 ve m.8 prosedürüne tabidir).',
        '5393 s. K. m. 8'
      ),
      q(
        20,
        10,
        'İleri',
        'Olay: (I) Belediyesinde meclis üyesi (M), belediyeye ait bir ihaleye şahsen katılmış ve belediye ile müteahhitlik sözleşmesi imzalamıştır. Belediye encümeni ise belediyeye ait bir arsayı ihalesiz olarak belediyenin %100 sermayeli şirketine devretmeye karar vermiştir.\n\n5393 sayılı Kanun m.28 ve diğer hükümler ışığında her iki işlem nasıl değerlendirilir?',
        [
          'Meclis üyesi (M) şahsi sıfatla ihaleye katılabilir; encümen ise arsayı ihalesiz devredebilir.',
          'Meclis üyesi (M) görevinden istifa etmeden ihaleye katıldığı için m.28’e aykırı davranmıştır (üyeliğinin düşürülmesi ve yasaklılık sonucu doğar); encümen de arsa satış/devrinde m.18/e gereği meclis kararı olmaksızın yetkisizdir.',
          'Meclis üyesi ancak encümen üyesi değilse belediye ihalesine girebilir.',
          'Belediye şirketine arsa devri her durumda encümen kararıyla ve ihalesiz yapılır.',
          'm.28 yasağı yalnızca belediye başkanını bağlar, meclis üyelerini bağlamaz.',
        ],
        1,
        '5393 sayılı Kanun m.28 uyarınca belediye başkanı ve meclis üyeleri, görevleri süresince ve görevlerinin sona ermesinden itibaren belirli sürelerde (başkan 2 yıl, meclis üyeleri 1 yıl) belediye ve bağlı kuruluşlarına karşı doğrudan veya dolaylı olarak taahhüde giremez, komisyonculuk ve temsilcilik yapamazlar. Ayrıca m.18/e gereği taşınmaz mal alım, satım, trampa ve tahsisine karar vermek belediye meclisinin görevidir; encümenin bu yetkisi yoktur.',
        '5393 s. K. m. 18/e, m. 28'
      ),
      q(
        20,
        11,
        'Orta',
        'Olay: (J) Belediyesinde belediye başkanı ile belediye meclisi arasında bir taşınmaz satışı konusunda uyuşmazlık çıkmış; meclis kararı iade edilmiş, meclis ısrar etmiş, ardından belediye başkanı meclisin ısrar kararına karşı idari yargıda iptal davası açmıştır.\n\n5393 sayılı Kanun m.23’e göre belediye başkanının bu dava açma süresi ve kararın kesinleşmesi hakkındaki kural nedir?',
        [
          'Belediye başkanı 10 gün içinde idari yargıya başvurabilir; ancak meclis kararı mülki idare amirine gönderilmeden yürürlüğe girer.',
          'Belediye başkanının kendi meclisine karşı dava açma hakkı yoktur.',
          'Israr üzerine kesinleşen meclis kararına karşı belediye başkanı, kararın kesinleştiği tarihten itibaren 10 gün içinde idari yargıya başvurabilir.',
          'Dava açma süresi 60 gündür ve yürütmeyi kendiliğinden durdurur.',
          'Başkan yalnızca Sayıştaya şikâyette bulunabilir.',
        ],
        2,
        '5393 sayılı Kanun m.23 uyarınca meclisin ısrarı ile kesinleşen kararlara karşı belediye başkanı 10 gün içinde idari yargıya başvurabilir. Ayrıca kararlar kesinleştiği tarihten itibaren en geç 7 gün içinde mahallin en büyük mülki idare amirine gönderilir; mülki idare amirine gönderilmeyen kararlar yürürlüğe girmez.',
        '5393 s. K. m. 23'
      ),
      q(
        20,
        12,
        'İleri',
        'Olay: (K) Belediyesinde belediye meclisi Temmuz ayında 1 aylık tatil kararı almış; ancak 18 Temmuz’da ilçede meydana gelen ani sel afeti nedeniyle acil ödenek aktarımı gerekmiştir. Belediye başkanı tüm meclis üyelerine 3 gün önceden çağrı yaparak olağanüstü toplantı düzenlemek istemektedir.\n\n5393 sayılı Kanun m.20 ve olağanüstü toplantı hükümlerine göre aşağıdakilerden hangisi doğrudur?',
        [
          'Meclis tatil ayında hiçbir surette olağanüstü toplantıya çağrılamaz.',
          'Olağanüstü toplantı için mutlaka meclis üyelerinin en az yarısının yazılı istemi gerekir; başkan tek başına çağıramaz.',
          'Olağanüstü toplantılarda üyelere en az 15 gün önceden çağrı yapılmalıdır.',
          'Acil durumlarda belediye başkanı meclisi doğrudan olağanüstü toplantıya çağırabilir (yılda 3 defayı geçmemek üzere ve çağrının en az 3 gün önce duyurulması kuralı kapsamında); bu toplantıda yalnızca çağrıyı gerektiren acil konular görüşülür.',
          'Tatil ayındaki acil konularda meclis yerine doğrudan kaymakam ödenek aktarımı yapar.',
        ],
        3,
        '5393 sayılı Kanun m.20 uyarınca belediye başkanı, acil durumlarda lüzum görmesi hâlinde belediye meclisini bir yılda 3 defadan fazla olmamak ve her toplantı bir birleşimi geçmemek üzere olağanüstü toplantıya çağırabilir. Çağrı ve gündem en az 3 gün önceden üyelere duyurulur ve olağanüstü toplantılarda sadece çağrıyı gerektiren konular görüşülür.',
        '5393 s. K. m. 20'
      ),
      q(
        20,
        13,
        'İleri',
        'Olay: (L) Belediyesinde yıl içinde bütçedeki "temsil ve ağırlama giderleri" tertibinde ödenek yetmemiştir. Belediye başkanı, bütçedeki "yedek ödenek" (öngörülmeyen giderler ödeneği) kaleminden bu tertibe aktarma yapmak istemektedir.\n\n5393 sayılı Kanun m.34 ve Mahalli İdareler Bütçe ve Muhasebe ilkeleri çerçevesinde bu aktarmayı yapmaya yetkili organ hangisidir?',
        [
          'Doğrudan belediye başkanı',
          'Mali hizmetler birim amiri tek başına',
          'Yalnızca belediye meclisinin ihtisas komisyonu',
          'Valilik onayına bağlı olarak kaymakam',
          'Öngörülmeyen giderler ödeneğinin harcama yerlerini belirlemek belediye encümeninin yetkisinde olduğundan, bu ödenekten aktarma/kullanım kararı encümen tarafından alınır.',
        ],
        4,
        '5393 sayılı Kanun m.34/c uyarınca bütçede öngörülmeyen giderler ödeneğinin harcama yerlerini belirlemek belediye encümeninin görev ve yetkileri arasındadır. Buna karşın bütçedeki diğer fonksiyon/kurumsal düzey aktarmalar (ve ek ödenek) meclisin yetkisindedir.',
        '5393 s. K. m. 34/c'
      ),
      q(
        20,
        14,
        'İleri',
        'Olay: (M) Belediye Başkanı görevi başında iken, belediye hizmetleriyle doğrudan bağlantılı bir ihale dosyası kapsamında görevi kötüye kullanma suçlamasıyla soruşturma geçirmiş ve 2 yıl 4 ay hapis cezası almıştır; karar Yargıtay tarafından onanarak kesinleşmiştir.\n\n5393 sayılı Kanun m.44 ve Anayasa/seçim mevzuatı hükümleri uyarınca belediye başkanlığı sıfatının akıbeti nedir?',
        [
          'Belediye başkanlığı sıfatı, seçilme yeterliğini kaybettiğinden Danıştay kararıyla (kesinleşen mahkûmiyet üzerine düşme kararı) sona erer.',
          'Belediye meclisi üçte iki çoğunlukla karar almadıkça başkanlık devam eder.',
          'Başkan yalnızca cezaevinde kaldığı süre boyunca izinli sayılır, süresi bitince döner.',
          'İçişleri Bakanı doğrudan belediye encümeninden birini yeni başkan atar.',
          'Başkanlık görevi ancak bir sonraki mahalli seçimde sona erer.',
        ],
        0,
        '5393 sayılı Kanun m.44 ve 2972 sayılı Kanun kapsamında 1 yıl veya daha fazla hapis cezası ya da görevle ilgili yüz kızartıcı/görevi kötüye kullanma niteliğindeki kesinleşmiş mahkûmiyet seçilme yeterliğinin kaybına yol açar; bu durumda belediye başkanlığı sıfatı İçişleri Bakanlığının başvurusu üzerine Danıştay kararıyla sona erer.',
        '5393 s. K. m. 44'
      ),
      q(
        20,
        15,
        'İleri',
        'Olay: (N) Belediyesinin nüfusu 45.000’dir. Belediyede yeni kurulacak bir anonim şirkete sermaye ortağı olunması ve komşu belde ile ortak su arıtma tesisi işletmek üzere mahalli idare birliğine üye olunması gündemdedir.\n\n5393 sayılı Kanun m.18 ve m.70 uyarınca bu iki işlem için aranan karar ve izinler aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Her iki işlem de yalnızca belediye encümeni kararıyla yapılabilir.',
          'Şirket kurulması veya şirkete ortak olunması için belediye meclisinin kararı ve Cumhurbaşkanının izni gerekir; mahalli idare birliğine üye olunması da yine belediye meclisinin görevleri arasındadır (birlik kuruluş izni ayrıca 5355 s.K. gereği Cumhurbaşkanı iznine tabidir).',
          'Şirket kurmak için kaymakam onayı, birliğe girmek için vali emri yeterlidir.',
          'Nüfusu 50.000’in altındaki belediyeler şirket kuramaz ve birliğe üye olamaz.',
          'Her iki işlem için belediye halk oylaması zorunludur.',
        ],
        1,
        '5393 sayılı Kanun m.18/i’ye göre bütçe içi işletme ile şirket kurulmasına, bunlara ortak olunmasına karar vermek meclisin görevidir; m.70 uyarınca belediye şirket kurabilmesi veya şirkete katılabilmesi için Cumhurbaşkanının izni şarttır. Mahalli idare birliklerine üye olma ve üyelikten ayrılma kararı da m.18/o gereğince belediye meclisine aittir.',
        '5393 s. K. m. 18, m. 70'
      ),
      q(
        20,
        16,
        'İleri',
        'Olay: (O) İlçe Belediyesi, ilçedeki tarihî hanı belediyenin kültür merkezi olarak kullanmak üzere 2942 sayılı Kamulaştırma Kanunu kapsamında kamulaştırmaya karar vermiş; ancak aynı ay içinde belediye sınırları dışında kalan bir yayla alanını da kendi mücavir alanına dâhil etmek istemektedir.\n\n5393 sayılı Kanun m.18, m.34 ve ilgili imar/mücavir alan kurallarına göre hangisi doğrudur?',
        [
          'Kamulaştırma kararını encümen doğrudan alır; mücavir alanı da belediye başkanı ilan eder.',
          'Hem kamulaştırmaya karar vermek hem mücavir alan sınırını tek başına kesinleştirmek meclisin yetkisindedir.',
          'Kamulaştırma kararı almak belediye encümeninin (kamu yararı ve kamulaştırma kararı uygulama yetkisi kapsamında imar/bütçe programı dâhilinde encümen kararı) yetkisindedir; mücavir alan teklifi ise belediye meclisi kararı üzerine Çevre, Şehircilik ve İklim Değişikliği Bakanlığının onayı ile kesinleşir.',
          'Belediye taşınmaz kamulaştırmasını yalnızca Danıştay izniyle yapabilir.',
          'Mücavir alan sınırı yalnızca il özel idaresi genel sekreterince çizilir.',
        ],
        2,
        '5393 sayılı Kanun m.34/d uyarınca imar programlarına uygun olarak kamulaştırma kararlarını almak ve uygulamak belediye encümeninin görevidir. Belediye sınırları dışındaki bir yerin mücavir alan olarak belirlenmesi ise 3194 sayılı Kanun m.45 ve 5393 çerçevesinde belediye meclisi kararı, il genel meclisi/il idare kurulu görüşü ve Bakanlık onayıyla gerçekleşir.',
        '5393 s. K. m. 34/d; 3194 s. K. m. 45'
      ),
      q(
        20,
        17,
        'İleri',
        'Olay: (Ö) Belediyesinde zabıta ekipleri, ruhsatsız işyeri açan bir işletmeye idari para cezası kesmiş ve işyerini mühürlemiştir. İşletme sahibi ayrıca belediye zabıtasının aynı gün kendisine ait yasal park alanındaki aracını da çektiğini ileri sürerek tazminat istemektedir.\n\n5393 sayılı Kanun m.15, m.34 ve m.51 çerçevesinde belediyenin idari yaptırım yetkisi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Zabıta memuru doğrudan idari para cezası kesebilir; encümen kararına hiç ihtiyaç yoktur.',
          'Ruhsatsız işyerini mühürleme yetkisi yalnızca kaymakamlığa aittir.',
          'Belediye zabıtası emir ve yasakları ihlal edenlere karşı idari para cezası tesisinde doğrudan tek yetkili organdır.',
          'Belediye meclisinin koyduğu emir ve yasaklara aykırı hareket edenlere 5326 sayılı Kabahatler Kanunu uyarınca idari para cezası verme yetkisi kural olarak belediye encümenine aittir (m.34/e); zabıta ise tespit ve tutanak tutar, mühürleme ve infaz işlemlerini mevzuat çerçevesinde yürütür.',
          'İşletme sahibinin hiçbir idari yargı başvuru hakkı bulunmamaktadır.',
        ],
        3,
        '5393 sayılı Kanun m.34/e uyarınca belediye kanunlarda öngörülen cezaları vermek belediye encümeninin görevidir. Zabıta teşkilatı m.51 kapsamında denetim, tutanak düzenleme ve alınan kararların infazı görevlerini yerine getirir; doğrudan kabahat cezası verme yetkisi kural olarak encümen (istisnai kanuni hükümler saklı kalmak üzere) tarafından kullanılır.',
        '5393 s. K. m. 15, m. 34/e, m. 51'
      ),
      q(
        20,
        18,
        'Orta',
        '5393 sayılı Kanun kapsamında bir belediyede görev yapan norm kadrolu memurların belediye dışından bir şirkete veya siyasi parti yönetimine geçmeden aynı anda belediye iştiraki bir anonim şirketin yönetim kurulunda görev alması hâlinde uygulanacak temel hukuk kuralı nedir?',
        [
          'Belediye memurları yalnızca memuriyet sıfatına bağlı olarak kanuni sınırlar içinde görevlendirilebilir; 657 sayılı Kanun m.28 ve 5393 m.49 gereği tacir veya esnaf sayılmalarını gerektirecek ticari faaliyet yasağı kapsamındaki özel işleri yapamazlar.',
          'Belediye memurları her türlü özel şirkette serbestçe yöneticilik yapabilir.',
          '5393 sayılı Kanun memurlara hafta sonları serbest ticaret hakkı tanır.',
          'Memurların ticaret yasağını encümen kararıyla kaldırmak mümkündür.',
          'Sözleşmeli personel dâhil herkes belediye meclisi üyeliğine seçilip aynı anda belediyede çalışmaya devam edebilir.',
        ],
        0,
        '5393 sayılı Kanun m.49 uyarınca belediye personeli hakkında bu Kanun’da hüküm bulunmayan hâllerde 657 sayılı Devlet Memurları Kanunu hükümleri uygulanır. 657 sayılı Kanun m.28 gereği memurların ticaret ve kazanç getirici diğer faaliyetlerde bulunma yasağı geçerlidir (kurumunca kanuni görevlendirme istisnaları saklıdır).',
        '5393 s. K. m. 49; 657 s. K. m. 28'
      ),
      q(
        20,
        19,
        'İleri',
        'Olay: (R) Belediyesi, büyükşehir olmayan bir ilin ilçe belediyesidir. Belediyede hem yeni mahalle kurulması hem de yeni bir ihtisas komisyonu teşkili aynı yıl içinde gündeme gelmiştir.\n\n5393 sayılı Kanun m.9 ve m.24 hükümleri uyarınca bu iki işlemin ortak veya farklı yönleri hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Her iki işlem de yalnızca kaymakam onayıyla tamamlanır.',
          'Belediye sınırları içinde mahalle kurulması belediye meclisinin kararı ve kaymakamın görüşü üzerine valinin onayı ile olur (nüfus asgari 500 şartı vardır); ihtisas komisyonunun kurulması ve üye seçimi ise başka bir makamın onayına tabi olmaksızın doğrudan belediye meclisinin kararı ile tamamlanır.',
          'Mahalle kurulması için asgari 5.000 nüfus şarttır; ihtisas komisyonu ise valinin onayıyla kurulur.',
          'İhtisas komisyonları 10 kişiden az olamaz ve valilikçe atanır.',
          'Mahalle kurulmasına yalnızca il genel meclisi karar verir.',
        ],
        1,
        '5393 sayılı Kanun m.9 uyarınca belediye sınırları içinde mahalle kurulması, kaldırılması, birleştirilmesi belediye meclisinin kararı, kaymakamın görüşü üzerine valinin onayı ile olur ve ilke olarak nüfusu 500’ün altında mahalle kurulamaz. Buna karşın m.24 uyarınca meclis ihtisas komisyonlarının (3 ile 5 üye) kurulması tamamen belediye meclisinin iç düzenleme yetkisi içinde olup mülki amir onayına tabi değildir.',
        '5393 s. K. m. 9, m. 24'
      ),
      q(
        20,
        20,
        'İleri',
        'Olay: (S) Belediyesinde bir vatandaş, belediyenin kendisine verdiği yapı kullanma izni ruhsatındaki idari bir hatanın düzeltilmesi yerine, belediye hizmetlerinden yararlanan bir mahalle sakini olarak belediyenin imar faaliyetlerine ve bütçe harcamalarına ilişkin bilgi ve belge talebinde bulunmuştur. Aynı gün belediye başkanı da yıllık performans programını meclise sunmuştur.\n\n5393 sayılı Kanun m.13, m.41 ve m.56 çerçevesinde değerlendirildiğinde aşağıdakilerden hangisi doğrudur?',
        [
          'Vatandaşların bilgi edinme hakkı yoktur; stratejik planı ise yalnızca belediye encümeni hazırlar.',
          'Performans programı yalnızca seçimden sonraki ilk ayda bir kez yapılır ve bir daha hazırlanmaz.',
          'Hemşehri hukuku gereği belde sakini belediye karar ve hizmetleri hakkında bilgi edinme ve yönetime katılma hakkına sahiptir (m.13); belediye başkanı ise mahalli idareler genel seçimlerinden itibaren 6 ay içinde kalkınma planı ve varsa bölge planına uygun olarak stratejik planı, ilgili olduğu yıl başından önce de yıllık performans programını hazırlayıp belediye meclisine sunar (m.41).',
          'Stratejik plan hazırlama zorunluluğu nüfusu 10.000’in üzerindeki tüm belediyeler için geçerlidir.',
          'Bilgi edinme hakkı yalnızca belediye vergisi ödeyen işletmelere tanınmıştır.',
        ],
        2,
        '5393 sayılı Kanun m.13 uyarınca herkes ikamet ettiği beldenin hemşehrisidir ve belediye karar ve hizmetlerine katılma, faaliyetler hakkında bilgilenme hakkına sahiptir. m.41’e göre nüfusu 50.000’in üzerindeki belediyelerde belediye başkanı seçimlerden itibaren 6 ay içinde stratejik planı, her yılın başından önce de yıllık performans programını hazırlayarak belediye meclisine sunar.',
        '5393 s. K. m. 13, m. 41'
      ),
    ],
  },
];
