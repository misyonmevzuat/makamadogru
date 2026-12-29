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

export const LAW_442_P17_18: AnayasaTestPack[] = [
  {
    id: 'kanun-442-test-17',
    testNumber: 17,
    title: 'Test 17 · Köy Korucuları, Güvenlik Korucuları, Köy İmamı ve Kâtibi',
    articleRange: 'm. 68–86 & Ek m. 16–18',
    focusSummary:
      'Köy korucularının seçimi ve kaymakam/vali onayı, güvenlik korucularının (676 KHK değişikliği) görevlendirilme usulü (Vali teklifi – İçişleri Bakanı onayı), yaş ve sağlık şartları, silah kullanma ve disiplin rejimi, köy kâtibi ve köy imamının statüsü.',
    durationMinutes: 25,
    questions: [
      q(
        17,
        1,
        'İleri',
        'Olay: (A) ilçesine bağlı (Z) köyünde hasat döneminde köy mallarının ve köylünün can güvenliğinin korunması amacıyla iki yeni köy korucusu tutulmasına karar verilmiştir. Muhtar ve ihtiyar meclisi adayları belirlemiş, ardından adaylardan birinin görevine başlaması için köy derneğinin oylamasını beklemeden ertesi gün silah teslimi yapmak istemiştir.\n\n442 sayılı Köy Kanunu m. 68–73 uyarınca köy korucusunun seçimi ve göreve başlama usulü aşağıdakilerden hangisidir?',
        [
          'Köy korucuları muhtar ve ihtiyar meclisince tutulur; ilçelerde kaymakamın, il merkezlerinde valinin onayı (buyrultusu) ile göreve başlarlar.',
          'Köy korucuları köy derneğinin gizli oyuyla seçilir ve yalnızca İl Genel Meclisinin onayıyla göreve başlar.',
          'Köy korucuları il jandarma komutanlığınca KPSS puanına göre atanır ve muhtara yalnızca bildirilir.',
          'Köy korucularının göreve başlaması için İçişleri Bakanının teklifi ve Cumhurbaşkanı onayı gerekir.',
          'İhtiyar meclisinin tek taraflı kararı yeterli olup mülki amirden izin veya onay alınmasına gerek yoktur.'
        ],
        0,
        '442 sayılı Köy Kanunu m. 68–73 uyarınca köy korucuları muhtar ve ihtiyar meclisince seçilir (tutulur) ve ilçelerde kaymakamın, il merkezine bağlı köylerde valinin onayı/buyrultusu üzerine göreve başlarlar. Güvenlik korucularının görevlendirilme prosedürü ise m. 74’te farklı düzenlenmiştir.',
        '442 s. Köy K. m. 68–73'
      ),
      q(
        17,
        2,
        'İleri',
        'Olay: Terör ve şiddet olaylarının yoğunlaştığı sınır illerinden birinde bulunan (K) köyü ve çevresi için ek "güvenlik korucusu" görevlendirilmesine ihtiyaç duyulmuştur. İlgili yönetmelik ve kanun çerçevesinde görevlendirme talebi hazırlanmaktadır.\n\n442 sayılı Köy Kanunu’nun 74. maddesinde (676 sayılı KHK / 7070 sayılı Kanun değişikliği sonrası) düzenlenen güvenlik korucusu görevlendirme yetkisi ve usulü hangisinde doğru verilmiştir?',
        [
          'Köy muhtarının teklifi ve ilçe belediye başkanının onayı ile görevlendirilirler.',
          'Kaymakamın teklifi ve jandarma genel komutanının onayı ile görevlendirilirler.',
          'Cumhurbaşkanınca tespit edilecek illerde; valinin teklifi ve İçişleri Bakanının onayı ile yeteri kadar güvenlik korucusu görevlendirilebilir.',
          'İl özel idaresi encümeninin kararı ve Çevre, Şehircilik ve İklim Değişikliği Bakanının onayı ile atanırlar.',
          'Doğrudan köy derneğinin salt çoğunlukla alacağı karar üzerine süresiz memur statüsünde işe başlarlar.'
        ],
        2,
        '442 sayılı Kanun m. 74’ün güncel hâline göre (eski "geçici köy korucusu" ibaresi "güvenlik korucusu" olarak değiştirilmiştir): Cumhurbaşkanınca tespit edilecek illerde; valinin teklifi ve İçişleri Bakanının onayı ile yeteri kadar güvenlik korucusu görevlendirilebilir.',
        '442 s. Köy K. m. 74'
      ),
      q(
        17,
        3,
        'İleri',
        'Olay: (B) köyü ihtiyar meclisi, köy koruculuğuna başvuruda bulunan 63 yaşındaki emekli bir köy sakini ile 20 yaşındaki bir genci aday göstermek istemiştir. Kaymakamlık, 442 sayılı Kanun’daki yaş sınırlarına aykırılık nedeniyle bu talebi incelemeye almıştır.\n\n442 sayılı Köy Kanunu m. 72 uyarınca köy korucusu olabilmek için aranan yaş aralığı aşağıdakilerden hangisidir?',
        [
          '18 yaşını bitirmiş ve 55 yaşını doldurmamış olmak',
          '20 yaşını bitirmiş ve 65 yaşını doldurmamış olmak',
          '21 yaşını bitirmiş ve 50 yaşını doldurmamış olmak',
          '25 yaşını bitirmiş ve 62 yaşını doldurmamış olmak',
          '22 yaşını bitirmiş ve 60 yaşından yukarı olmamak'
        ],
        4,
        '442 sayılı Köy Kanunu m. 72 uyarınca köy korucusu olabilmek için 22 yaşını bitirmiş olmak ve 60 yaşından yukarı olmamak (ayrıca okuryazarlık, sabıka, sağlık ve köy/ilgili şartları) gereklidir. Dolayısıyla 20 ve 63 yaşlarındaki adaylar kanuni yaş sınırına uymamaktadır.',
        '442 s. Köy K. m. 72'
      ),
      q(
        17,
        4,
        'İleri',
        '442 sayılı Köy Kanunu’nda düzenlenen "köy korucusu" (m. 68–73) ile "güvenlik korucusu" (m. 74 ve Ek m. 16) kurumları karşılaştırıldığında aşağıdakilerden hangisi bu iki statü arasındaki temel hukuki farklardan biri değildir?',
        [
          'Köy korucuları muhtar ve ihtiyar meclisince tutulup kaymakam/vali onayıyla görev alırken, güvenlik korucuları belirlenen illerde valinin teklifi ve İçişleri Bakanının onayıyla görevlendirilir.',
          'Her iki görevli de genel idare esaslarına göre görev yapan 657 sayılı Kanun’a tabi daimî ve güvenceli klasik devlet memuru kadrosundadır.',
          'Köy korucusunun ücreti kural olarak köy sandığından (bütçesinden) karşılanırken, güvenlik korucularının ücret ve özlük hakları İçişleri Bakanlığı bütçesinden ödenir.',
          'Köy korucuları her köyde köyün mahalli güvenliği için tutulabilirken, güvenlik korucuları kanunda öngörülen güvenlik/terör şartlarının varlığında Cumhurbaşkanınca tespit edilen illerde görevlendirilir.',
          'Güvenlik korucularının disiplin, görevden çıkarılma ve emeklilik/tazminat hakları ayrıca m. 74 ve Ek m. 16–18 kapsamında özel hükümlere bağlanmıştır.'
        ],
        1,
        'Ne klasik köy korucuları ne de güvenlik korucuları 657 sayılı DMK’ya tabi klasik memur kadrosunda yer alır; statüleri 442 sayılı Köy Kanunu ve ilgili yönetmeliklerle özel olarak düzenlenmiştir. Ücret kaynağı, atama mercii ve bölgesel kapsam yönünden aralarında belirgin farklar bulunur.',
        '442 s. Köy K. m. 68–74, Ek m. 16–18'
      ),
      q(
        17,
        5,
        'İleri',
        'Olay: (M) köyünde görevli güvenlik korucusu (R), görevi başında bulunmadığı bir gün özel bir şahsi tartışma sırasında köy koruculuğundan kaynaklanan görev silahını kullanarak köy meydanında ateş açmıştır.\n\n442 sayılı Kanun ve güvenlik korucularının silah taşıma/kullanma ile disiplin sorumluluğu hükümleri çerçevesinde aşağıdakilerden hangisi doğrudur?',
        [
          'Güvenlik korucuları hiçbir suçtan dolayı adli yargıda yargılanamaz; yalnızca muhtar tarafından uyarılırlar.',
          'Güvenlik korucularına teslim edilen silah şahsi mülkleri sayıldığından görev dışı kullanımda idari yaptırım uygulanmaz.',
          'Güvenlik korucuları yalnızca köy sınırları dışına çıktıklarında ceza sorumluluğuna tabi olurlar.',
          'Görev ve yetki sınırlarını aşarak silahını şahsi amaçla kötüye kullanan güvenlik korucusu hakkında hem TCK kapsamında adli soruşturma hem de yönetmelik uyarınca disiplin/görevine son verme işlemi uygulanır.',
          'Silah ruhsatı ve disiplin cezası yetkisi yalnızca köy derneğinin olağanüstü toplantısına aittir.'
        ],
        3,
        'Güvenlik korucuları görevde oldukları sırada ve görevleri dolayısıyla işledikleri suçlarda kamu görevlisi/özel görev rejimi kapsamında yargılanır; silahlarını görev dışı veya kasten kötüye kullanmaları hâlinde ise genel ceza hükümleri yanında 442 m. 74 ve Güvenlik Korucuları Yönetmeliği uyarınca görevlerine son verilmesine kadar varan disiplin yaptırımları uygulanır.',
        '442 s. Köy K. m. 74–78'
      ),
      q(
        17,
        6,
        'İleri',
        'Olay: (Y) köyünde muhtar, ihtiyar meclisi kararlarını ve köy gelir-gider defterlerini düzenli tutmakta zorlanmaktadır. Bu işleri yürütmek üzere köy bütçesinden ücret ödenerek bir "köy kâtibi" çalıştırılması gündeme gelmiştir.\n\n442 sayılı Köy Kanunu’nun köy kâtibine ilişkin düzenlemesi (m. 83–84) uyarınca aşağıdaki ifadelerden hangisi doğrudur?',
        [
          'Köy kâtibi köy işlerini ve yazılarını görmek üzere ihtiyar meclisince tutulur; köy bütçesinden ücret alır ve köy işlerinin yazı/kayıt düzeninde muhtara yardımcı olur.',
          'Köy kâtibi atanması her köy için kesinlikle yasaktır; yazıları yalnızca ilçeden gönderilen kaymakamlık yazışmacısı tutar.',
          'Köy kâtibi doğrudan Cumhurbaşkanlığı kararnamesi ile atanır ve maaşı Hazine tarafından ödenir.',
          'Köy kâtibi aynı zamanda ihtiyar meclisinin doğal başkanı sıfatıyla muhtarın kararlarını veto edebilir.',
          'Köy kâtibi olabilmek için mutlaka hukuk fakültesi mezunu olmak ve kaymakamlık stajını bitirmek zorunludur.'
        ],
        0,
        '442 sayılı Kanun m. 83–84’te muhtarın yazı işlerini yürütmek veya okuryazar/iş yükü olan köylerde defterleri tutmak üzere ihtiyar meclisince köy bütçesinden ücreti ödenen köy kâtibi çalıştırılması düzenlenmiştir. Köy muhtarı yazı işlerini kendisi yapabileceği gibi şartlar varsa köy kâtibi istihdam edilebilir.',
        '442 s. Köy K. m. 83–84'
      ),
      q(
        17,
        7,
        'İleri',
        'Olay: 442 sayılı Kanun m. 79 ve devamı kapsamında köyde köy imamının statüsü tartışılmaktadır. Günümüzde Diyanet İşleri Başkanlığı teşkilatı tarafından kadrolu imam atanmamış olan uzak bir mezrada/köyde, köylüler kendi imkânlarıyla görev yapacak bir köy imamı belirlemek istemektedir.\n\n442 sayılı Köy Kanunu’nun köy imamına ilişkin klasik düzenlemesi ile güncel idari uygulama birlikte düşünüldüğünde aşağıdakilerden hangisi doğrudur?',
        [
          'Köy imamı hiçbir dönemde ihtiyar meclisinin doğal üyesi olmamıştır.',
          '442 sayılı Kanun’da köy imamı kavramı tamamen büyükşehir belediye başkanının atadığı personele dönüştürülmüştür.',
          'Köy imamı aynı zamanda köyün kaymakama karşı tek mali sorumlusudur.',
          'Köy imamı yalnızca seçim kurulu tarafından beş yılda bir halk oyuyla seçilir.',
          '442 m. 85–86’da köy derneğince seçilip müftünün izni ve mülki amirin buyrultusuyla atanabilen köy imamı, günümüzde kadrolu imam bulunan yerlerde Diyanet mevzuatı çerçevesinde görev yapar ve m. 23 gereği ihtiyar meclisinin doğal üyesidir.'
        ],
        4,
        '442 sayılı Kanun’un tarihi metninde köy imamı köy derneğince seçilip müftülük izni ve kaymakam/vali onayıyla görev alırken, bugün yaygın olarak Diyanet İşleri Başkanlığınca atanan kadrolu imamlar görev yapmaktadır; bununla birlikte 442 m. 23 gereği köy imamı hâlen ihtiyar meclisinin doğal (tabii) üyesidir.',
        '442 s. Köy K. m. 23, 85–86'
      ),
      q(
        17,
        8,
        'Orta',
        '442 sayılı Köy Kanunu m. 77 uyarınca köy korucularının silah kullanma yetkisi ve kolluk göreviyle ilgili olarak aşağıdakilerden hangisi söylenebilir?',
        [
          'Köy korucuları hiçbir şart altında silah taşıyamaz; yalnızca gece bekçiliği yaparlar.',
          'Köy korucuları her türlü adli suçta savcı kararı olmaksızın vatandaşın evinde sınırsız arama ve el koyma yaparlar.',
          'Köy korucuları köyde can, ırz ve mal güvenliğini koruma görevleri sırasında kanunun izin verdiği hallerde ve zorunluluk/meşru savunma sınırları içinde silah kullanabilirler.',
          'Silah kullanma yetkisi yalnızca ilçe merkezindeki belediye zabıta müdürünün sözlü emriyle doğar.',
          'Köy korucularının görev sırasında silah kullanmaları tüm ceza soruşturmalarından mutlak dokunulmazlık sağlar.'
        ],
        2,
        '442 sayılı Kanun m. 76–77 uyarınca köy korucuları görev alanlarında asayiş ve mal güvenliğini sağlamakla yükümlüdürler; silah kullanma yetkileri ise kanunda sayılan meşru müdafaa, saldırıyı defetme ve yakalama/kaçmayı önleme şartlarıyla ve ölçülülük ilkesiyle sınırlıdır.',
        '442 s. Köy K. m. 76–77'
      ),
      q(
        17,
        9,
        'İleri',
        'Olay: (D) ilinde görev yapan ve 55 yaşını doldurmuş bulunan güvenlik korucusu (S), uzun yıllar görev yaptıktan sonra yaş haddi nedeniyle görevden ayrılmıştır. Yakınları, kendisine aylık veya tazminat bağlanıp bağlanmayacağını sormaktadır.\n\n442 sayılı Köy Kanunu’nun Ek 16. maddesi ve takip eden hükümler çerçevesinde güvenlik korucularının emeklilik/aylık ve tazminat hakları hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Güvenlik korucuları ücretsiz gönüllü sayıldıkları için hiçbir yaşta aylık veya tazminat alamazlar.',
          '442 sayılı Kanun Ek m. 16 ve devamı uyarınca en az 15 yıl hizmet süresini veya yaş şartını/maluliyeti sağlayan güvenlik korucularına görevden ayrılmalarında kanuni esaslara göre aylık veya tazminat bağlanır.',
          'Güvenlik korucularının emekli aylığını yalnızca görev yaptıkları köyün muhtarlık sandığı öder.',
          'Yalnızca 40 yıl aralıksız görev yapan güvenlik korucularına tek seferlik bir arsa tahsisi yapılır.',
          'Güvenlik korucuları görevden ayrıldıklarında tüm hakları doğrudan İŞKUR’a devredilir.'
        ],
        1,
        '442 sayılı Köy Kanunu’na eklenen Ek m. 16 ve sonraki düzenlemeler (Ek m. 17, 18 ve ilgili değişiklikler), belirli hizmet yılını (15 yıl vb.) ve yaş/maluliyet koşullarını tamamlayan güvenlik korucularına Sosyal Güvenlik Kurumu aracılığıyla veya kanunda öngörülen usulle aylık ve tazminat bağlanmasını güvence altına almıştır.',
        '442 s. Köy K. Ek m. 16–18'
      ),
      q(
        17,
        10,
        'İleri',
        'Olay: (P) köyünün korucusu (H), köy içindeki bir kahvehanede görev üniforması ve silahıyla oturduğu sırada köylülerden zorla para toplamaya kalkışmış ve jandarma tarafından tutanak tutulmuştur. Kaymakam, korucu (H)’nin görevine son verilmesini istemektedir.\n\n442 sayılı Kanun m. 68–73 çerçevesinde köy korucusunun görevden çıkarılması yetkisi ve usulü hakkında hangisi doğrudur?',
        [
          'Köy korucusunu yalnızca Anayasa Mahkemesi kararıyla görevden almak mümkündür.',
          'Köy korucusunun görevine son verme yetkisi sadece köy derneğinin yıllık bütçe toplantısındadır.',
          'Korucu suç işlese bile 5 yıllık görev süresi bitmeden hiçbir idari makam tarafından görevden alınamaz.',
          'Köy korucusu görevini yapmaz veya suç/disiplinsizlik işlerse muhtar ve ihtiyar meclisinin kararı veya kaymakamın (merkezde valinin) doğrudan/onaylı işlemiyle görevinden çıkarılır.',
          'Görevden çıkarma kararı vermeden önce mutlaka komşu üç köy muhtarının yazılı muvafakati alınmalıdır.'
        ],
        3,
        '442 sayılı Kanun uyarınca köy korucularının göreve alınmasında olduğu gibi görevden çıkarılmasında da mülki idare amirinin (kaymakam/vali) ve köy organlarının gözetim/onay yetkisi bulunur; görevini savsaklayan veya yüz kızartıcı suç işleyen korucu görevden uzaklaştırılır ve çıkarılır.',
        '442 s. Köy K. m. 72–74'
      ),
      q(
        17,
        11,
        'İleri',
        'Olay: 442 sayılı Kanun m. 69 çerçevesinde çok küçük ve dağınık iki komşu köy, aralarındaki tarla ve bağların korunması için tek bir köy korucusunu ortak tutmak istemektedir.\n\n442 sayılı Köy Kanunu’nda komşu köylerin birleşerek ortak korucu veya korucu teşkilatı kurabilmesine ilişkin kural nedir?',
        [
          'Her köy tek başına en az beş korucu tutmak zorunda olduğundan ortak korucu kesinlikle yasaktır.',
          'Ortak korucu ancak iki köy tüzel kişiliği tamamen feshedilip belediyeye bağlanırsa tutulabilir.',
          '442 m. 69 uyarınca küçük veya bitişik köylerin birleşerek ortak korucu tutmaları veya köy korucusu sayısının mahalli ihtiyaca göre belirlenmesi mümkündür.',
          'Ortak korucu tutulabilmesi için Cumhurbaşkanı kararnamesiyle özel bir mahalli idare birliği kurulması zorunludur.',
          'Ortak korucunun maaşı her iki köyün ihtiyar meclisi üyelerinin şahsi malvarlığından eşit kesilir.'
        ],
        2,
        '442 sayılı Köy Kanunu m. 69’da köy korucularının sayısı ve bitişik/yakın köylerin güvenlik ihtiyacına göre düzenlenmesi öngörülmüştür; m. 69 her köyde en az bir korucu bulunması esası yanında çok küçük veya birbirine bitişik köylerin imkân ve güvenlik durumuna göre korucu düzenlemesini içerir.',
        '442 s. Köy K. m. 68–70'
      ),
      q(
        17,
        12,
        'İleri',
        'Olay: (E) ilçesinde bir köy korucusu, görev esnasında jandarma karakol komutanının genel asayişle ilgili verdiği hukuka uygun bir emri "Ben muhtarın adamıyım, jandarmanın talimatını dinlemem" diyerek reddetmiştir.\n\n442 sayılı Köy Kanunu’nun korucuların emir-komuta ve görev ilişkisini düzenleyen hükümleri uyarınca bu tutum neden hukuka aykırıdır?',
        [
          'Köy korucuları hem köy içi görevlerde muhtarın emrinde hem de silahlı genel emniyet ve asayiş konularında jandarma/kolluk makamları ile mülki amirin emir ve denetimi altındadır.',
          'Köy korucuları yalnızca Belediye Zabıta Yönetmeliğine göre belediye başkanından emir alırlar.',
          'Jandarma karakol komutanı korucuya emir veremez; yalnızca köylülerin oy çokluğuyla talimat verilebilir.',
          'Korucu muhtardan yalnızca tarım işlerinde, kaymakamdan ise yalnızca seçim günlerinde emir alabilir.',
          'Güvenlik ve asayiş konusunda tüm yetki köy öğretmenine devredildiğinden jandarma müdahale edemez.'
        ],
        0,
        '442 sayılı Kanun ve korucu mevzuatı gereğince köy korucuları, mahalli köy güvenliğinde muhtarın gözetimi altında olmakla beraber silahlı kolluk/asayiş faaliyetlerinde mülki idare amirinin (kaymakam/vali) ve görevli jandarma komutanlığının emir ve denetimine tabidirler.',
        '442 s. Köy K. m. 71, 74, 76'
      ),
      q(
        17,
        13,
        'İleri',
        'Olay: (T) köyünde görevli güvenlik korucusu (V) hakkında, terör örgütleriyle iltisaklı olmadığı ancak mesai/nöbet saatlerinde sürekli mazeretsiz göreve gelmediği gerekçesiyle disiplin soruşturması başlatılmış ve görevine son verilmiştir. (V), "Beni İçişleri Bakanı onayıyla aldınız, ilçe düzeyinde veya vali kararıyla görevime son verilemez" diyerek dava açmıştır.\n\n442 m. 74 ve Güvenlik Korucuları Yönetmeliği çerçevesinde görevden çıkarma yetkisi ve yargı yolu hakkında hangisi doğrudur?',
        [
          'Güvenlik korucularının görevine son verme işlemi yalnızca TBMM İçişleri Komisyonu kararıyla yapılabilir.',
          'Güvenlik korucuları hiçbir disiplin suçundan görevden çıkarılamaz, sadece ücret kesintisi yapılır.',
          'Görevine son verilen güvenlik korucusu idari yargıda dava açamaz; yalnızca ihtiyar meclisine başvurabilir.',
          'Güvenlik korucusunun görevine son verebilmek için önce köy derneğinde üçte iki oyla güvensizlik kararı alınmalıdır.',
          'Güvenlik korucusunun görevine yönetmelikte sayılan ağır disiplin hallerinde valinin onayı/yetkili makam işlemiyle son verilebilir; bu işlem kesin idari işlem olup idari yargı denetimine tabidir.'
        ],
        4,
        'Güvenlik Korucuları Yönetmeliği uyarınca güvenlik korucularının görevden çıkarılmaları (fesih/ilişik kesme), kanun ve yönetmelikte sayılan şartların oluşması hâlinde Valinin onayı (ve ilgili kurul/teklif usulü) ile tesis edilir. Bu işlem bir idari işlem olduğundan Anayasa m. 125 gereğince idare mahkemesinde iptal davasına konu edilebilir.',
        '442 s. Köy K. m. 74; Anayasa m. 125'
      ),
      q(
        17,
        14,
        'Orta',
        '442 sayılı Köy Kanunu m. 72’ye göre köy korucusu olacak kişilerde aranan şartlar arasında aşağıdakilerden hangisi yer almaz?',
        [
          'Türk vatandaşı olmak',
          '22 yaşını bitirmiş ve 60 yaşından yukarı olmamak',
          'Yüz kızartıcı veya ağır hapis gerektiren suçlardan hüküm giymemiş olmak',
          'En az dört yıllık lisans mezunu ve yabancı dil puanı sahibi olmak',
          'Görevini yapmaya engel bedeni veya akli bir engeli bulunmamak'
        ],
        3,
        '442 sayılı Kanun m. 72 uyarınca köy koruculuğunda dört yıllık yükseköğrenim veya yabancı dil şartı aranmaz; Türk vatandaşı olmak, 22–60 yaş aralığında bulunmak, okuryazar olmak, ağır suçlardan mahkûm olmamak ve göreve elverişli sağlık/ahlaki koşullara sahip olmak şartları öngörülmüştür.',
        '442 s. Köy K. m. 72'
      ),
      q(
        17,
        15,
        'İleri',
        'Olay: (L) köyünde görevli güvenlik korucusu (A), bir operasyon sırasında terör örgütü mensuplarıyla girdiği çatışmada ağır yaralanarak görev yapamayacak derecede malul kalmıştır.\n\n442 sayılı Kanun Ek m. 16 ve 2330 sayılı Nakdi Tazminat ve Aylık Bağlanması Hakkında Kanun çerçevesinde (A)’nın hakları bakımından aşağıdakilerden hangisi doğrudur?',
        [
          'Güvenlik korucuları 2330 sayılı Kanun kapsamı dışında bırakıldığından hiçbir nakdi tazminat ödenmez.',
          'Görev sebebiyle yaralanan veya şehit olan güvenlik korucuları ve hak sahipleri, 2330 sayılı Kanun ve 442 sayılı Kanun Ek m. 16–18 hükümleri uyarınca nakdi tazminat, malullük/şehitlik aylığı ve yakınlarına istihdam gibi haklardan yararlanır.',
          'Tazminatın tamamını yalnızca olayın meydana geldiği köyün muhtarı ve ihtiyar meclisi karşılar.',
          'Sadece köy korucusu unvanını 30 yıl taşıyanlara tedavi yardımı yapılır, diğerlerine ödeme yapılmaz.',
          'Malul kalan güvenlik korucusuna aylık bağlanabilmesi için muhtarlıktan 5 yıllık borçlanma belgesi getirmesi şarttır.'
        ],
        1,
        '442 sayılı Kanun m. 74, Ek m. 16 ve devamı ile 2330 sayılı Kanun hükümleri uyarınca terör veya güvenlik görevi sırasında şehit olan ya da malul kalan güvenlik korucuları ve hak sahipleri devlet güvencesi altında nakdi tazminat, vazife malullüğü/dul-yetim aylığı ve kanunda öngörülen sosyal haklardan yararlanırlar.',
        '442 s. Köy K. m. 74, Ek m. 16; 2330 s. K.'
      ),
      q(
        17,
        16,
        'İleri',
        'Olay: (N) köyü ihtiyar meclisi, köy korucusuna köy sandığından ödenen aylık ücretin yetersiz olduğunu gerekçe göstererek korucuya nakit maaş yerine doğrudan köyün ortak mera arazisinin 20 dönümünün tapusunu devretme kararı almıştır.\n\n442 sayılı Köy Kanunu çerçevesinde bu kararın hukuki geçerliliği nedir?',
        [
          'İhtiyar meclisi korucuya istediği her köy malını tapusuyla verebilir; karar tamamen geçerlidir.',
          'Mera korucuya devredilirse köy derneği feshedilmiş sayılır.',
          'Karar yalnızca korucunun 10 yıl daha görev yapmayı taahhüt etmesi şartıyla tapuda tescil edilir.',
          'Tapu devri geçerli olmasa da korucu o merayı ömür boyu kendi adına kiraya verebilir.',
          'Köyün mera ve orta malları özel mülkiyete konu edilip tapuyla şahıslara devredilemeyeceğinden karar açıkça hukuka aykırıdır ve kaymakamca m. 40 uyarınca bozulmalıdır.'
        ],
        4,
        '442 sayılı Kanun ve 4342 sayılı Mera Kanunu uyarınca mera gibi köy orta malları kamu malı statüsünde olup özel mülkiyete geçirilemez ve ücret karşılığı tapu devrine konu edilemez. Korucunun ücreti köy sandığından (para veya kanuni usulde ayni katkı esaslarıyla) ödenir; böyle bir karar kaymakamca m. 40 uyarınca bozulur.',
        '442 s. Köy K. m. 40, 73; 4342 s. Mera K.'
      ),
      q(
        17,
        17,
        'İleri',
        'Olay: (G) köyünde ihtiyar meclisinin doğal üyesi olarak bilinen köy imamı (İ), bir sağlık raporuna dayalı olarak 3 aylık aylıksız izne ayrılmıştır. Aynı dönemde köy muhtarı, imamın yokluğunda toplanacak ihtiyar meclisi oturumlarının tamamının geçersiz olacağını ileri sürerek meclisi toplamamaktadır.\n\n442 sayılı Kanun m. 23–29 ışığında muhtarın bu iddiası neden yanlıştır?',
        [
          'Köy imamı hiçbir zaman ihtiyar meclisi toplantısına katılamaz, yalnızca oy hakkı olmayan gözlemcidir.',
          'İhtiyar meclisinin toplantı ve karar yeter sayıları seçilmiş ve katılan üyelerin çoğunluğu esasına dayanır; doğal üyelerden birinin izinli veya yok olması ihtiyar meclisinin toplanmasını durdurmaz.',
          'İmam izinliyse yerine doğrudan ilçe kaymakamı köy ihtiyar meclisi toplantılarına katılmak zorundadır.',
          'Köy imamının yokluğunda meclis karar alırsa kararlar ancak İçişleri Bakanının onayıyla geçerli olur.',
          'Köy imamı yalnızca salma bütçesi görüşmelerinde meclis üyesi sayılır, diğer günlerde sıradan köylüdür.'
        ],
        1,
        '442 sayılı Kanun m. 23’e göre köy imamı ve başöğretmen (öğretmen) ihtiyar meclisinin doğal (tabii) üyeleridir. Ancak meclis toplantılarının yapılabilmesi için her bir doğal üyenin mutlak varlığı ön şart değildir; yokluk veya izin halinde ihtiyar meclisi seçilmiş üyelerin ve varsa diğer doğal üyenin katılımıyla kanuni nisap dâhilinde karar alabilir.',
        '442 s. Köy K. m. 23, 29'
      ),
      q(
        17,
        18,
        'İleri',
        'Olay: (F) ilinde görev yapan bir güvenlik korucusu, yerel seçimlerde köy muhtarlığına aday olmak istediğini bildirmiştir. Korucunun aday olmadan önce görevinden ayrılmasının gerekip gerekmediği ve sonuçları sorulmaktadır.\n\n442 sayılı Kanun m. 74 ve 2972 sayılı Mahalli İdareler Seçim Kanunu bağlamında aşağıdakilerden hangisi doğrudur?',
        [
          'Güvenlik korucuları aynı anda hem maaşlı güvenlik koruculuğu hem de seçilmiş belediye başkanlığı görevini yürütebilirler.',
          'Güvenlik korucuları hiçbir yerel veya genel seçimde aday olamazlar; seçilme hakları süresiz askıdadır.',
          'Güvenlik korucusu muhtar seçilmek için yalnızca ilçe kaymakamından sözlü izin alsa yeterlidir; iki görev bir arada devam eder.',
          'Güvenlik korucularının silahlı statü ve kamu görevi ilişkisi gereği seçim mevzuatındaki çekilme/ayrılma ve görevle bağdaşmazlık kurallarına tabi oldukları; muhtar veya belediye organı adayı olmaları hâlinde mevzuatın öngördüğü süre içinde görevlerinden ayrılmaları gerektiği kabul edilir.',
          'Köyde tek güvenlik korucusu varsa kanun gereği otomatik olarak seçimsiz muhtar ilan edilir.'
        ],
        3,
        'Güvenlik korucuları 442 sayılı Kanun m. 74 kapsamında silahlı ve merkezi bütçeden ücret alan özel görev statüsüne sahip olup, seçim mevzuatı (298 ve 2972 sayılı Kanunlar) ile ilgili yönetmelik uyarınca seçimlerde adaylık ve görevle bağdaşmazlık kurallarına tabidirler; iki görevin hukuken çakışması durumunda görevden ayrılma/çekilme prosedürü işler.',
        '442 s. Köy K. m. 74; 2972 s. K.'
      ),
      q(
        17,
        19,
        'İleri',
        'Olay: 442 sayılı Köy Kanunu m. 79 ve devamı kapsamında köy korucusunun görev ihmali sonucunda köylünün bahçesinde meydana gelen hırsızlık olayında korucunun şahsi ve idari sorumluluğu tartışılmaktadır.\n\nKorucunun görevini kasten savsaklaması hâlinde 442 sayılı Kanun m. 78 ve genel idare hukuku çerçevesinde doğacak hukuki sonuç hangisidir?',
        [
          'Görevini savsaklayan veya ihmal eden korucu hakkında idari disiplin yaptırımı (uyarma, para cezası veya görevden çıkarma) ile ihmal/kasıt derecesine göre tazmin ve adli sorumluluk gündeme gelir.',
          'Korucu yalnızca hırsız yakalanırsa sorumlu tutulur, aksi hâlde görev ihmali incelenmez.',
          'Zarar gören köylünün zararını her hâlükârda köy öğretmeni ile imam kendi maaşlarından ortaklaşa öder.',
          'Korucunun görev ihmali suç oluşturmadıkça kaymakamlık hiçbir idari işlem tesis edemez.',
          'Köy korucusunun görev ihmali yalnızca 5 yıl sonraki ilk köy derneği toplantısında oylanır.'
        ],
        0,
        '442 sayılı Kanun m. 78 ve ilgili maddeler uyarınca korucuların görevlerini ihmal etmeleri, kusurları nedeniyle köyün veya köylünün zarara uğraması durumunda hem mülki amir/köy organlarınca görevden çıkarma dâhil idari yaptırımlar uygulanır hem de genel hukuk ilkeleri çerçevesinde cezai ve hukuki sorumluluk doğabilir.',
        '442 s. Köy K. m. 78'
      ),
      q(
        17,
        20,
        'İleri',
        'Olay: Büyükşehir statüsüne kavuşan (X) ilinin daha önce köy statüsünde olan ancak 6360 sayılı Kanun’la ilçe belediyesinin mahallesine dönüşen bir yerleşim biriminde hâlen görev yapan güvenlik korucularının statüsünün nasıl devam edeceği konusunda tereddüt yaşanmıştır.\n\n442 sayılı Kanun ve 6360 sayılı Kanun’un ilgili geçiş düzenlemeleri birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?',
        [
          'Köy mahalleye dönüştüğü gün tüm güvenlik korucularının görevi herhangi bir işleme gerek kalmadan aynı saniyede sona erer.',
          'Güvenlik korucuları doğrudan belediye zabıta memuru kadrosuna geçirilerek belediye başkanına bağlanır.',
          'Mahalleye dönüşen köylerde güvenlik koruculuğu görevi mevzuatın öngördüğü geçiş ve güvenlik gereklilikleri çerçevesinde ilgili bakanlık/valilik düzenlemeleri uyarınca sürdürülebilmiş ve hakları korunmuştur.',
          'Bu korucular artık yalnızca büyükşehir belediye meclisinin toplantı güvenliğinden sorumlu tutulurlar.',
          'Mahalle olan köylerdeki güvenlik korucularının emeklilik ve ücret hakları tamamen ilçe belediyesi bütçesine devredilmiştir.'
        ],
        2,
        '6360 sayılı Kanun’la köylerin tüzel kişiliği kaldırılarak mahalleye dönüştürüldüğü büyükşehir illerinde, güvenlik ihtiyacı devam eden yerlerdeki güvenlik korucularının (eski GKK) görev ve özlük hakları kanuni geçici/ek düzenlemelerle İçişleri Bakanlığı ve Valilik koordinesinde korunarak devam ettirilmiştir.',
        '442 s. Köy K. m. 74, Ek m. 16; 6360 s. K.'
      )
    ]
  },
  {
    id: 'kanun-442-test-18',
    testNumber: 18,
    title: 'Test 18 · Köy Yerleşme Alanları, Arsa Satışı ve 5 Yıllık Yapı Şartı',
    articleRange: 'm. 87 & Ek m. 12–18',
    focusSummary:
      'Köy yerleşme planının hazırlanması ve onayı (Valilik / ÇŞİDB ve mülki makamlar), köy tüzel kişiliği adına hazineden arsa devri, arsaların köyde ikamet eden evsiz/arsa ihtiyacı olan köylülere satışı, 5 yıl içinde bina yapma zorunluluğu, 10 yıllık satış/devir yasağı şerhi ve geri alma usulü.',
    durationMinutes: 25,
    questions: [
      q(
        18,
        1,
        'İleri',
        'Olay: (K) köyünde nüfus artışı ve mevcut konut alanlarının yetersizliği nedeniyle, köyün yerleşik alanına bitişik Hazine arazisi üzerinde yeni bir "köy yerleşme alanı" oluşturulması ve bu parsellerin köyde yaşayan evsiz vatandaşlara satılması planlanmaktadır.\n\n442 sayılı Köy Kanunu’na 3367 sayılı Kanun’la eklenen Ek 12–13. maddeler uyarınca köy yerleşme alanı tespit ve parselasyon işlemlerinin genel çerçevesi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Köy yerleşme alanı muhtarın tek taraflı krokisiyle belirlenir ve hiçbir bakanlık veya valilik iznine tabi değildir.',
          'Köy yerleşme alanı Valilikçe oluşturulacak komisyon marifetiyle tespit edilir; uygun görülen plan valinin onayıyla kesinleşir ve Hazine/köy mülkiyetindeki arsalar köy tüzel kişiliği adına tescil edilerek ihtiyaç sahiplerine satılabilir.',
          'Köy yerleşme alanı yalnızca Tarım ve Orman Bakanı ile Adalet Bakanının ortak imzasıyla açılabilir.',
          'Köyde arsa satışı yalnızca köy dışından gelen büyük şehir yatırımcılarına açık ihale yoluyla yapılır.',
          '3194 sayılı İmar Kanunu köy yerleşme alanlarının tamamını yasakladığından hiçbir köyde arsa tahsisi yapılamaz.'
        ],
        1,
        '442 sayılı Köy Kanunu’na 3367 sayılı Kanun’la eklenen Ek m. 12 ve 13 uyarınca köy yerleşme alanı tespiti Valilikçe oluşturulan komisyon tarafından yapılır; imar/yerleşim planı valinin onayı ile kesinleşir ve köy tüzel kişiliği adına tapuya tescil edilen arsalar köyde ikamet eden ihtiyaç sahiplerine satılır.',
        '442 s. Köy K. Ek m. 12–13'
      ),
      q(
        18,
        2,
        'İleri',
        'Olay: (A) köyünde Ek 13. madde kapsamında oluşturulan köy yerleşme alanından köy sakini (M)’ye 2020 yılında konut yapılmak üzere bir arsa satılmış ve tapuda devri gerçekleştirilmiştir. Ancak aradan 5 yıl geçtiği hâlde (M) bu arsa üzerinde hiçbir konut/bina inşa etmemiştir.\n\n442 sayılı Köy Kanunu’nun Ek 13. maddesi uyarınca (M)’nin 5 yıl içinde bina yapmaması hâlinde uygulanacak hukuki yaptırım aşağıdakilerden hangisidir?',
        [
          'Arsa otomatik olarak 5 yıl daha (M)’nin mülkiyetinde kalır, yalnızca emlak vergisi iki kat alınır.',
          '(M) arsayı istediği başka bir müteahhite dilediği fiyattan serbestçe satabilir.',
          'Köy muhtarı arsayı ihtiyar meclisi kararı olmaksızın bedelsiz olarak kendi üzerine tapular.',
          'Arsa köy ihtiyar meclisinin kararı ile geri alınır ve önceki satış bedeli kendisine iade edilir.',
          'Arsanın mülkiyeti doğrudan büyükşehir belediyesine veya ilçe belediyesine devredilir.'
        ],
        3,
        '442 sayılı Köy Kanunu Ek m. 13’ün açık hükmü uyarınca arsa satın alan kişi tapu tescil tarihinden itibaren en geç 5 yıl içinde bina yapmak zorundadır. Bu süre içinde bina yapılmazsa arsa köy ihtiyar meclisi kararı ile geri alınır ve ödenmiş olan satış bedeli hak sahibine iade edilir.',
        '442 s. Köy K. Ek m. 13'
      ),
      q(
        18,
        3,
        'İleri',
        'Olay: (B) köyünde Ek 13. madde kapsamında arsa satın alan (S), henüz inşaatına başladığı ikinci yılında maddi sıkıntı gerekçesiyle bu arsayı şehirde yaşayan ve köy nüfusuna kayıtlı olmayan bir kişiye satmak istemektedir.\n\n442 sayılı Kanun Ek m. 13’te yer alan mülkiyet devri sınırlaması (tapu şerhi) dikkate alındığında (S)’nin bu satışı yapabilmesi mümkün müdür?',
        [
          'Hayır; Ek m. 13 kapsamında satılan arsalar tapu kütüğüne konulan şerh gereğince belirli süre boyunca (10 yıl) satılamaz, devredilemez, haczedilemez ve rehin edilemez (kanuni istisnalar hariç).',
          'Evet; tapu alıcının üzerine geçtikten 24 saat sonra her türlü ticari satış serbesttir.',
          'Evet; yalnızca köy korucusuna yazılı bilgi vermesi şartıyla şehirdeki yatırımcıya satabilir.',
          'Hayır; satış yasağı yalnızca 1 yıl sürdüğü için ikinci yılda serbestçe satılabilir.',
          'Evet; köy ihtiyar meclisine bedelin %5’ini bağışlarsa tapudaki şerh anında kalkar.'
        ],
        0,
        '442 sayılı Kanun Ek m. 13 uyarınca köy yerleşme alanından satılan arsalar ve bunların üzerine yapılan yapılar, satış tarihinden itibaren 10 yıl süreyle satılamaz, devir ve temlik edilemez, rehnedilemez, haczedilemez ve tapu kütüğüne bu yönde şerh düşülür. Böylece köy yerleşim arsasının spekülatif ticarete konu olması engellenir.',
        '442 s. Köy K. Ek m. 13'
      ),
      q(
        18,
        4,
        'İleri',
        'Olay: (D) köyünde köy yerleşme alanı içinde arsa tahsisi/satışı yapılmadan önce komisyon tarafından hak sahiplerinin belirlenmesine başlanmıştır. Başvuranlar arasında (1) Köyde 10 yıldır ikamet eden evsiz bir çiftçi ailesi, (2) Köyde doğmuş ancak 15 yıldır başka bir ilde ikamet eden bir iş insanı, (3) Köyde zaten üç adet ruhsatlı konutu bulunan bir arazi sahibi yer almaktadır.\n\n442 sayılı Kanun Ek m. 13 ve Köy Yerleşme Alanı Uygulama Yönetmeliği’nin amacına göre hak sahipliği şartları incelendiğinde hangisi doğrudur?',
        [
          'Sıralamada en yüksek parayı teklif eden (2) numaralı iş insanı hiçbir ikamet şartı aranmaksızın önceliklidir.',
          'Üç adet konutu bulunan (3) numaralı kişi en varlıklı olduğu için ilk sıradan arsa alır.',
          'Tüm köy arsaları kura çekilmeksizin muhtarın birinci derece akrabalarına paylaştırılır.',
          'Hak sahibi olabilmek için köy nüfusuna kayıtlı veya köyde sürekli ikamet edenlerden olma şartı aranmaksızın yalnızca 18 yaş yeterlidir.',
          'Köy yerleşme alanından arsa satışında öncelik ve hak sahipliği köy nüfusuna kayıtlı olan veya köyde ikamet eden, evi/arsası bulunmayan ihtiyaç sahibi ailelere tanınır; (1) numaralı çiftçi ailesi temel şartları taşır.'
        ],
        4,
        '442 sayılı Kanun Ek m. 13 ve ilgili yönetmelik gereğince köy yerleşme alanı uygulamasının amacı, köyde yaşayan ancak konut yapacak arsası olmayan köylünün barınma ihtiyacını karşılamaktır. Hak sahipliğinde köyde ikamet/kayıtlı olma ve üzerinde evi veya konut yapımına elverişli arsası bulunmama şartı esas alınır.',
        '442 s. Köy K. Ek m. 13'
      ),
      q(
        18,
        5,
        'İleri',
        'Olay: (V) köyünde Ek 13. maddeye göre arsa satın alan köylü (K), 4. yılın sonunda arsanın üzerine projesine uygun konutunu tamamlamış ve içine taşınmıştır. (K)’nın bankadan tarımsal/konut kredisi çekmek için bu taşınmazı ipotek ettirmek veya 6. yılda satmak istemesi üzerine tapu müdürlüğü Ek m. 13 şerhini ileri sürmüştür.\n\nTapu sicilindeki Ek m. 13 şerhinin hukuki kapsamı ve süresi konusunda aşağıdakilerden hangisi doğrudur?',
        [
          'Arsa üzerine bina yapıldığı anda 10 yıllık satış/devir ve haciz yasağı şerhi kendiliğinden kalkar.',
          'Satış yasağı şerhi yalnızca 5 yıl için konulur; bina bitince tapudan silinir.',
          '10 yıllık takyidat şerhi (satılamama, devir ve temlik edilememe, haczedilememe ve rehnedilememe) tapu tescil tarihinden itibaren 10 yıl boyunca devam eder; ancak miras yoluyla intikal ve ilgili kanuni istisnalar saklıdır.',
          'Şerh süresizdir; 100 yıl geçse dahi ne mirasçılara intikal edebilir ne de satılabilir.',
          'Muhtar izin verirse 10 yıllık süre dolmadan arsa serbestçe üçüncü şahsa satılabilir.'
        ],
        2,
        '442 sayılı Kanun Ek m. 13’e göre köy yerleşme alanındaki bu parseller tescil tarihinden itibaren 10 yıl süreyle başkasına devredilemez, satılamaz, rehnedilemez ve haczedilemez (ancak mirasçıların veya kanunun izin verdiği zorunlu durumlar ile özel istisnalarda öngörülen kurallar uygulanır). Bina yapılması 5 yıllık şartı yerine getirir ancak 10 yıllık takyidatı kendiliğinden ortadan kaldırmaz.',
        '442 s. Köy K. Ek m. 13'
      ),
      q(
        18,
        6,
        'İleri',
        'Olay: (L) köyünde Ek 12. madde uyarınca yeni bir köy yerleşme planı hazırlanırken, plan kapsamına köy halkının asırlardır ortak yararlandığı tescilli mera parseli de komisyonca yanlışlıkla dâhil edilmiştir.\n\n442 sayılı Kanun Ek m. 12 ve 4342 sayılı Mera Kanunu birlikte değerlendirildiğinde bu plan işleminin hukuki durumu nedir?',
        [
          'Köy ihtiyar meclisi istediği zaman merayı plan içine alıp konut arsası olarak parselleyebilir.',
          'Mera, yaylak ve kışlak gibi orta mallarının köy yerleşme alanına dâhil edilebilmesi için öncelikle 4342 sayılı Mera Kanunu’nun öngördüğü "tahsis amacı değişikliği" usulünün yetkili makamlarca tamamlanmış olması gerekir; aksi hâlde işlem hukuka aykırıdır.',
          'Köy yerleşme planı valilikçe onaylandığı anda meranın vasfı hiçbir bakanlık işlemi olmadan otomatik olarak kalkar.',
          'Mera alanları yalnızca köylülerin %10’unun imzasıyla arsaya dönüştürülebilir.',
          'Mera parsellerinin köy yerleşme alanına alınmasına sadece ilçe belediye meclisi karar verebilir.'
        ],
        1,
        '4342 sayılı Mera Kanunu m. 14 gereğince mera, yaylak ve kışlakların tahsis amacı değiştirilmedikçe başka bir amaçla kullanılamaz ve yerleşim alanına çevrilemez. Köy yerleşme alanı tespiti sırasında Hazine arazileri veya tahsis amacı kanuni usulünce değiştirilmiş alanlar kullanılabilir; aksi hâlde mera üzerine parselasyon yapılması hukuka aykırıdır.',
        '442 s. Köy K. Ek m. 12; 4342 s. Mera K. m. 14'
      ),
      q(
        18,
        7,
        'İleri',
        'Olay: (R) köyünde köy yerleşme alanı içinde arsa satın alan (Y), tapuyu devraldıktan 2 yıl sonra vefat etmiştir. Arsa üzerinde henüz bina inşaatına başlanmamıştır. (Y)’nin mirasçıları tapuda miras intikali yaptırıp inşaatı 5 yıllık süre dolmadan kendileri tamamlamak istemektedirler.\n\nEk 13. maddedeki "5 yıl içinde bina yapma" ve "10 yıl devir yasağı" kuralları karşısında mirasçıların hukuki durumu nasıldır?',
        [
          'Hak sahibi öldüğü an arsa otomatik olarak Hazineye döner, mirasçılara hiç geçmez.',
          '10 yıllık devir yasağı miras intikalini de yasakladığından mirasçılar tapuda işlem yapamaz.',
          'Mirasçıların 5 yıllık süreden yararlanabilmeleri için her birinin yeniden arsa bedelini yatırması şarttır.',
          'Arsa muhtarın şahsi mülkiyetine geçer; muhtar isterse mirasçılara yeniden satar.',
          'Miras yoluyla intikal devir/satış yasağının ihlali sayılmaz; mirasçılar murisin kalan süresi içinde binayı inşa ederek şartı yerine getirebilirler.'
        ],
        4,
        '442 sayılı Kanun Ek m. 13’teki yasak, arsanın spekülatif amaçlı hukuki işlemlerle (satış, bağış vb.) üçüncü kişilere devrini önlemeye yöneliktir. Miras yoluyla külli halefiyet kapsamında intikal kanuni bir sonuç olup, murisin sağlığında başlayan 5 yıllık yapı süresi içinde mirasçıların binayı yapması mümkündür.',
        '442 s. Köy K. Ek m. 13; 4721 s. TMK m. 599'
      ),
      q(
        18,
        8,
        'Orta',
        '442 sayılı Köy Kanunu’nun Ek 12–14. maddeleri kapsamında köy yerleşme alanındaki arsaların satışından elde edilen gelirler nereye yatırılır ve hangi amaçla kullanılır?',
        [
          'Köy sandığına (köy bütçesine) gelir kaydedilir ve öncelikle köyün yerleşme, altyapı, yol, su ve benzeri ortak kamu hizmetlerinin giderlerinde kullanılır.',
          'Tamamı doğrudan arsa komisyonu üyelerine huzur hakkı olarak dağıtılır.',
          'Elde edilen paranın tamamı hiçbir kesinti yapılmadan en yakın büyükşehir belediyesine gönderilir.',
          'Gelirler yalnızca köy korucularının bireysel silah alımında kullanılmak üzere jandarma hesabına aktarılır.',
          'Arsa satış bedelleri 10 yıl boyunca Merkez Bankasında bloke edilip hiçbir harcamada kullanılamaz.'
        ],
        0,
        'Ek m. 13–14 çerçevesinde köy yerleşme alanındaki parsellerin satışından elde edilen bedel köy tüzel kişiliğinin bütçesine (köy sandığına) gelir kaydedilir ve köyün imar, yol, su, kanalizasyon ve ortak tesis giderlerinin karşılanmasında kullanılır.',
        '442 s. Köy K. Ek m. 13–14'
      ),
      q(
        18,
        9,
        'İleri',
        'Olay: (C) köyünde köy yerleşik alanı dışında kalan tarla vasıflı bir özel arazide yaşayan vatandaş (E), kendi tarlasının köşesine tarımsal amaçlı bir ahır ve bağ evi yapmak istemektedir. Köy muhtarı ise "Köyde yapı yapacaksan belediye encümeninden ruhsat alacaksın" demiştir.\n\n3194 sayılı İmar Kanunu m. 27 ve 442 sayılı Köy Kanunu çerçevesinde köylerdeki yapılaşma rejimi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Köylerde yapılaşma tamamen serbesttir; hiçbir projeye, fen kuralına veya valilik/özel idare denetimine tabi değildir.',
          'Köylerde yapılan bütün yapılar için mutlaka ilçe belediye encümeninden ruhsat alınması zorunludur.',
          'Belediye ve mücavir alan sınırları dışında kalan köylerde yetkili imar idaresi İl Özel İdaresidir (Valilik); köy yerleşik alanları ve civarında 3194 m. 27 kapsamında yöresel doku ve projelere uygunluk (muhtarlık/valilik izin ve etüt süreci) aranır.',
          'Köy içinde yapılacak her ahır için Çevre, Şehircilik ve İklim Değişikliği Bakanlığından ÇED olumlu belgesi almak gerekir.',
          'Köy yerleşme alanı dışında kalan tüm özel tarlalar otomatik olarak köy tüzel kişiliğine geçer.'
        ],
        2,
        'Belediye ve mücavir alan sınırları dışında (büyükşehir olmayan 51 ildeki köylerde) imar yetkisi İl Özel İdaresine (Valiliğe) aittir. 3194 sayılı Kanun m. 27 uyarınca köy yerleşik alanları ve civarında köy nüfusuna kayıtlı ve köyde sürekli oturanların yapacağı konut/tarım yapılarında ruhsat istisnası bulunsa da proje, fen/sağlık kuralları ve valilik/muhtarlık izni ile denetim şartları uygulanır.',
        '442 s. Köy K. m. 13, Ek m. 12; 3194 s. İmar K. m. 27'
      ),
      q(
        18,
        10,
        'İleri',
        'Olay: (H) köyünde Ek 13. maddeye göre köy yerleşme alanından arsa satın alan (F), 5 yıllık sürenin dolmasına 2 ay kala yalnızca arsaya bir temel kazısı yaptırmış ancak binayı tamamlayamamıştır. 5 yıllık süre dolduğunda köy ihtiyar meclisi "5 yıl içinde bina yapma şartı gerçekleşmedi" diyerek arsayı geri alma kararı almış ve bedelini iade etmeye hazırlanmıştır. (F) ise "Temel attım, inşaat başladı sayılır" diyerek itiraz etmiştir.\n\nEk 13. maddenin amacı ve Danıştay’ın yerleşik yorumu çerçevesinde değerlendirme nasıl yapılmalıdır?',
        [
          'Bir kepçe darbesiyle toprak kazmak dahi süresiz olarak bina yapma şartını karşılar; arsa geri alınamaz.',
          'İhtiyar meclisi arsayı geri alamaz ama (F)’nin ödediği parayı da ceza olarak irat kaydeder.',
          'Arsa geri alma kararı yalnızca kaymakam değil ancak Yargıtay Hukuk Genel Kurulu tarafından verilebilir.',
          'Sürenin sonunda arsa üzerinde oturmaya veya amaca elverişli yapılaşmanın (binanın) gerçekleştirilmemiş olması, yalnızca son anda göstermelik temel/kazı yapılması hâlinde ihtiyar meclisinin geri alma yetkisi gündeme gelir; somut olayda yapının fiili düzeyi ve mücbir sebep durumu idare yargıca denetlenir.',
          'Köy yerleşme alanında 5 yıllık süre yalnızca tarım arazilerinde geçerlidir, konut arsalarında süre yoktur.'
        ],
        3,
        '442 sayılı Kanun Ek m. 13, arsaların amacına uygun olarak konut yapımı için değerlendirilmesini zorunlu tutar. 5 yıl içinde bina yapılmaması hâlinde ihtiyar meclisi kararıyla arsanın geri alınması ve bedelin iadesi esastır. Süre bitiminde göstermelik bir kazı dışında fiilen bina yapılmamışsa (mücbir sebep yoksa) ihtiyar meclisinin geri alma işlemi sebep ve amaç unsurlarıyla uyumlu kabul edilir.',
        '442 s. Köy K. Ek m. 13'
      ),
      q(
        18,
        11,
        'İleri',
        'Olay: 442 sayılı Kanun m. 87 düzenlemesine göre eski dönemden beri köy kanununun uygulanacağı yerler ile büyükşehir yasası sonrası durum incelenmektedir. 6360 sayılı Kanun yürürlüğe girdikten sonra büyükşehir olan 30 ildeki köylerde 442 sayılı Kanun Ek 12–13 kapsamındaki köy yerleşme alanı projelerinin akıbeti sorulmaktadır.\n\n6360 sayılı Kanun ve 442 sayılı Kanun birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?',
        [
          'Büyükşehir olan illerde köyler tüzel kişiliğini koruduğu için köy ihtiyar meclisi yeni köy yerleşme alanı kurmaya devam eder.',
          'Büyükşehirlerdeki tüm eski köy parselleri sahiplerinden geri alınıp devlet ormanına dönüştürülmüştür.',
          'Büyükşehir belediyesi kurulan 30 ilde köy yerleşme alanlarındaki 10 yıllık satış yasağı 100 yıla çıkarılmıştır.',
          'Büyükşehir olan illerde 442 sayılı Kanun’daki köy yerleşme alanı uygulamasını artık yeni kurulan Köy Dernekleri yürütür.',
          '6360 sayılı Kanun’la 30 büyükşehir ilindeki köylerin tüzel kişiliği kaldırılıp mahalleye dönüştürüldüğünden, bu yerlerde önceden Ek 13 kapsamında verilmiş arsaların kalan şerh ve takip işlemleri ilgili devir hükümleri çerçevesinde bağlı ilçe belediyesi/ilgili idarelerce yürütülür.'
        ],
        4,
        '6360 sayılı Kanun ile 30 büyükşehir sınırları içindeki tüm köylerin tüzel kişiliği sona ermiş ve bunlar bağlı oldukları ilçe belediyelerinin mahallesi hâline gelmiştir. Dolayısıyla buralarda 442 sayılı Kanun uyarınca köy tüzel kişiliği eliyle yeni köy yerleşme alanı ihdası yapılamaz; önceki dönemden devreden hak, şerh ve geri alım/takip işlemleri devir hükümlerince belediyeler/ilgili idareler eliyle sonuçlandırılır.',
        '442 s. Köy K. Ek m. 12–13; 6360 s. K. m. 1, Geçici m. 1'
      ),
      q(
        18,
        12,
        'İleri',
        'Olay: (N) köyünde Ek 13. madde uyarınca yapılan arsa satışında köy ihtiyar meclisi, satış bedelini her hak sahibi için keyfi şekilde farklı belirlemiş; köy dışından tanıdığı bir kişiye rayicin onda birine arsa verirken, köyün dar gelirli sakini (Z)’ye rayicin üç katı fiyat çıkarmıştır.\n\nBu işlemdeki hukuki sakatlıklar ve başvuru yolları bakımından aşağıdakilerden hangisi doğrudur?',
        [
          'İhtiyar meclisinin fiyat takdirine karşı köyde hiçbir denetim yoktur.',
          'Eşitlik ilkesine, köy menfaatine ve Ek m. 13 yönetmeliğindeki bedel tespit komisyonu esaslarına açıkça aykırı olduğundan karar hem kaymakamca m. 40 uyarınca bozulabilir hem de idari yargıda iptal davasına konu edilebilir.',
          'Mağdur edilen (Z) yalnızca 5 yıl bekleyip arsayı başkasına satmasını engelleyebilir.',
          'Fiyatı yeniden belirleme yetkisi köy imamının tek başına vereceği fetvaya bağlıdır.',
          'Bu satış özel hukuk sözleşmesi olduğu için mülki amir işlem üzerinde hiçbir inceleme yapamaz.'
        ],
        1,
        '442 sayılı Kanun Ek m. 12–13 ve uygulama yönetmeliğine göre köy yerleşme alanındaki arsaların bedeli oluşturulacak kıymet takdir komisyonu/mevzuat ölçütlerine göre objektif biçimde belirlenir. Eşitlik ilkesine ve hak sahipliği şartlarına aykırı keyfi kararlar kaymakamın vesayet denetimine (m. 40) ve idari yargı denetimine tabidir.',
        '442 s. Köy K. m. 40, Ek m. 12–13; Anayasa m. 10'
      ),
      q(
        18,
        13,
        'İleri',
        'Olay: (S) köyünde Ek 13. maddeye göre hak sahibi olan (U)’ya tahsis edilen arsa üzerinde (U), köy yerleşme planındaki yapılaşma şartlarına tamamen aykırı şekilde 6 katlı betonarme bir apartman inşa etmeye başlamıştır. Köy muhtarı ve valilik/il özel idaresi duruma müdahale etmiştir.\n\n442 sayılı Kanun ve 3194 sayılı İmar Kanunu m. 27/32 çerçevesinde bu aykırı yapılaşmaya uygulanacak yaptırım nedir?',
        [
          'Köyde kat sınırı bulunmadığından 6 katlı yapıya müdahale edilemez.',
          'Yapı tamamlanana kadar beklenir, sonra köy derneği kararıyla belediyeye devredilir.',
          'Yalnızca muhtar sözlü olarak ihtar eder; yapı yıkımı hiçbir durumda uygulanmaz.',
          'Köy yerleşme planı ve fen/imar kurallarına aykırı kaçak yapılaşma İl Özel İdaresi (Valilik) tarafından mühürlenerek durdurulur, 3194 sayılı Kanun m. 32 ve 42 kapsamında idari para cezası ile yıkım prosedürü işletilir.',
          'Apartmanın 3 katı köylülere verilir, kalan 3 katı sahibinde bırakılır.'
        ],
        3,
        'Köylerin plansız ve yüksek katlı betonlaşmasını önlemek için köy yerleşme planları ve 3194 sayılı Kanun’un köy yerleşik alanlarına dair yapı kuralları (kat adedi, çekme mesafesi, proje/fen uygunluğu) geçerlidir. Ruhsatsız veya plan/proje şartlarına aykırı yapılar İl Özel İdaresi tarafından 3194 m. 32 ve 42 uyarınca durdurulur, cezalandırılır ve yıkılır.',
        '442 s. Köy K. Ek m. 12; 3194 s. İmar K. m. 27, 32, 42'
      ),
      q(
        18,
        14,
        'Orta',
        '442 sayılı Köy Kanunu’nun Ek 12. maddesi uyarınca "Köy Yerleşme Planı" hazırlanması sürecinde aşağıdakilerden hangisi köy yerleşme alanının seçiminde ve planlamasında gözetilmesi gereken temel kriterler arasında yer alır?',
        [
          'Köyün gelişme potansiyeli, tarım/mera arazilerinin ve ormanların korunması, afet risklerinden uzak sağlıklı yerleşim alanı oluşturulması ile komisyon incelemesi ve vali onayı',
          'Yalnızca birinci dereceden tarım arazileri ve verimli zeytinliklerin seçilmesi zorunluluğu',
          'Planın mutlaka komşu il belediye meclisinin üçte iki oyuyla kabul edilmesi',
          'Her köye mutlaka en az bir sanayi organize bölgesi ve liman alanı ayrılması',
          'Köy halkından hiç kimsenin görüşü alınmadan yalnızca özel harita şirketinin kesin karar vermesi'
        ],
        0,
        'Köy yerleşme alanı tespit edilirken ormanların, verimli tarım ve mera alanlarının korunması (5403 ve 4342 s. Kanunlar), heyelan/taşkın gibi afet tehlikesi bulunmaması ve Valilikçe kurulan teknik komisyon marifetiyle inceleme yapılarak Valinin onayına sunulması esastır.',
        '442 s. Köy K. Ek m. 12'
      ),
      q(
        18,
        15,
        'İleri',
        'Olay: (P) köyünde 1995 yılında Ek 13. madde uyarınca arsa satın alan (D), 1997 yılında arsaya konutunu yapmış, 2008 yılında ise (13 yıl sonra) bu evi arsasıyla birlikte başka bir kişiye satmak üzere tapu müdürlüğüne başvurmuştur.\n\n442 sayılı Kanun Ek m. 13’teki şerh hükmü karşısında tapu müdürlüğünün işlemi nasıl olmalıdır?',
        [
          'Arsa satışı 50 yıl yasak olduğu için satış talebini reddetmelidir.',
          'Köydeki konutlar hiç satılamaz; yalnızca köy ihtiyar meclisine bağışlanabilir.',
          'Tescilden itibaren 10 yıllık kanuni kısıtlama süresi (1995–2005) dolmuş ve 5 yıllık bina yapma şartı da süresinde yerine getirilmiş olduğundan satış talebi Ek m. 13 şerhi engeline takılmaksızın karşılanmalıdır.',
          'Satış yapılabilmesi için ilçe kaymakamının yeni bir köy yerleşme planı onaylaması gerekir.',
          'Satış bedelinin yarısı tapuda Hazineye ödenmedikçe işlem yapılamaz.'
        ],
        2,
        'Ek m. 13’te yer alan satış, devir, temlik, rehin ve haciz yasağı şerhi 10 yıl süreyle sınırlıdır. Olayda 5 yıl içinde konut yapıldığı gibi 10 yıllık süre de fazlasıyla dolduğundan (13 yıl geçmiş), şerhin kaldırılarak satış işleminin gerçekleştirilmesi hukuka uygundur.',
        '442 s. Köy K. Ek m. 13'
      ),
      q(
        18,
        16,
        'İleri',
        'Olay: (G) köyünde Ek 13. madde kapsamında arsa satın alan ve tapuda 10 yıllık şerhi bulunan (K)’nın, başka bir ticari borcundan dolayı alacaklısı icra müdürlüğü aracılığıyla bu köy arsasının haczini ve cebri satışını talep etmiştir.\n\n442 sayılı Kanun Ek m. 13 hükmünün icra hukuku üzerindeki etkisi dikkate alındığında icra müdürlüğü veya icra mahkemesi nasıl karar vermelidir?',
        [
          '10 yıllık şerh yalnızca gönüllü satışları engeller; ticari borçtan dolayı cebri icra yoluyla satılabilir.',
          'Alacaklı köy muhtarından izin alırsa arsayı doğrudan haczedip satabilir.',
          'Arsa haczedilir ama satış bedeli köylünün borcuna değil köy imamının maaşına yatırılır.',
          'Ek m. 13 uyarınca 10 yıllık süre boyunca bu arsaların ve üzerindeki yapıların haczedilemeyeceği kanunen açıkça hüküm altına alındığından haciz talebi reddedilmeli (veya şikâyet üzerine haciz kaldırılmalıdır).',
          'İcra müdürlüğü önce arsayı Hazineye geçirip sonra Hazine üzerinden alacağı tahsil eder.'
        ],
        3,
        '442 sayılı Köy Kanunu Ek m. 13, köy yerleşme alanından satılan arsalar ve bunların üzerine yapılan binaların 10 yıl süreyle "satılamayacağını, devir ve temlik edilemeyeceğini, rehnedilemeyeceğini ve haczedilemeyeceğini" açıkça düzenler. Kanuni haczedilmezlik kuralı gereğince 10 yıllık süre içinde konulan haciz şikâyet üzerine kaldırılır.',
        '442 s. Köy K. Ek m. 13; 2004 s. İİK m. 82'
      ),
      q(
        18,
        17,
        'İleri',
        'Olay: (M) köyünde köy yerleşme alanı içinde bulunan ve henüz kimseye satılmamış olan bir arsa için köy ihtiyar meclisi, "Bu parseli köylünün ortak fırını ve çocuk parkı olarak ayıralım" kararı almıştır. Bir başka köylü ise bu parselin mutlaka özel kişiye satılması gerektiğini savunmaktadır.\n\n442 sayılı Kanun Ek m. 12–13 ve köy kamu hizmetleri bakımından ihtiyar meclisinin bu kararı nasıl değerlendirilmelidir?',
        [
          'Köy yerleşme planında ortak tesis ve kamu hizmeti ihtiyacına uygun tadilat/tahsis usulüne uyulmak şartıyla köyün ortak yararı ve kamu tesisi için alan ayrılması 442 sayılı Kanun’un genel amacına uygundur.',
          'Köy yerleşme alanındaki her metrekare mutlaka şahıslara konut arsası olarak satılmak zorundadır; ortak tesis yapılamaz.',
          'Çocuk parkı yapma yetkisi yalnızca büyükşehir belediyelerine ait olduğundan köylerde park yapılamaz.',
          'Bu kararın geçerli olması için Anayasa Mahkemesinden ön izin alınması şarttır.',
          'Parsel köy fırını yapılırsa köyün tüzel kişiliği kendiliğinden sona erer.'
        ],
        0,
        'Köy yerleşme planları yalnızca konut parsellerinden ibaret olmayıp yol, yeşil alan, okul, sağlık evi ve köy ortak tesisleri gibi kamu alanlarını da içerir. Onaylı köy yerleşme planı ve plan değişikliği usullerine uygun olmak kaydıyla parselin ortak köy tesisi için değerlendirilmesi kamu yararına uygundur.',
        '442 s. Köy K. Ek m. 12–13'
      ),
      q(
        18,
        18,
        'İleri',
        'Olay: (T) köyünde Ek 13. madde uyarınca arsa satın alan (B), 5 yıllık sürenin dolmasından 1 yıl sonra bina yapmadığı gerekçesiyle ihtiyar meclisince alınan geri alma kararına karşı, "Benim 5 yılım henüz dolmamıştı, tapu tescili değil belediye ruhsat tarihi esas alınmalıydı" şeklinde bir itiraz ileri sürmektedir.\n\n442 sayılı Kanun Ek m. 13’e göre 5 yıllık bina yapma süresinin başlangıç anı aşağıdakilerden hangisidir?',
        [
          'Köy yerleşme planının ilk kez ilçe gazetesinde ilan edildiği tarih',
          'Köy muhtarının göreve seçildiği mahalli idareler genel seçim tarihi',
          'Arsanın hak sahibi adına tapu siciline tescil edildiği tarih (satış/temlik ve tescil işlemi)',
          'Hak sahibinin 18 yaşını doldurduğu nüfus kayıt tarihi',
          'İl genel meclisinin bütçe onay oturumunun yapıldığı tarih'
        ],
        2,
        '442 sayılı Kanun Ek m. 13 uyarınca hak sahibinin arsayı iktisap ederek tapu kütüğünde adına tescil edilmesinden (tapunun devrinden) itibaren 5 yıl içinde bina inşa etmesi zorunludur. Tescil tarihi hukuken mülkiyetin kazanıldığı ve sürenin işlemeye başladığı kesin andır.',
        '442 s. Köy K. Ek m. 13'
      ),
      q(
        18,
        19,
        'Orta',
        '442 sayılı Köy Kanunu’nun Ek 12. maddesine göre köy yerleşme alanının sınırlarını tespit eden komisyonun hazırladığı "Köy Yerleşme Planı" kimin onayı ile kesinleşir?',
        [
          'Köy muhtarının',
          'Köy derneğinin',
          'İlçe belediye başkanının',
          'İl özel idaresi genel sekreterinin',
          'Valinin'
        ],
        4,
        '442 sayılı Kanun Ek m. 12 uyarınca Valilikçe oluşturulan komisyon tarafından tespit edilen sınırlar ve hazırlanan köy yerleşme planı, Valinin onayı ile kesinleşir.',
        '442 s. Köy K. Ek m. 12'
      ),
      q(
        18,
        20,
        'İleri',
        'Olay: (K) köyünde köy yerleşme alanı içinde arsa tahsis edilen (N), 5 yıl içinde binasını yapmadığı için ihtiyar meclisi arsayı geri alma kararı vermiştir. İhtiyar meclisi geri alma kararında (N)’nin 5 yıl önce ödediği satış bedelini kendisine iade etmeyi de reddetmiş ve "Süreyi geçirdiğin için bedel köye ceza olarak kalır" demiştir.\n\n442 sayılı Kanun Ek m. 13 karşısında ihtiyar meclisinin bedeli iade etmeme kararının hukuki sonucu nedir?',
        [
          'Bedel köy sandığına irat kaydedilir; ihtiyar meclisinin işlemi tamamen hukuka uygundur.',
          'Ek m. 13 gereğince bina yapılmaması durumunda arsa ihtiyar meclisi kararıyla geri alınırken satış bedelinin hak sahibine iade edilmesi kanuni zorunluluktur; bedelin alıkonulması kanuna ve mülkiyet hakkına aykırıdır.',
          'Bedelin yalnızca %10’u iade edilir, kalanı köy korucusu maaşına aktarılır.',
          'Bedel iade edilmese de (N) arsayı başka bir köylüye satarak parasını kurtarabilir.',
          'İhtiyar meclisi bedeli iade etmek yerine (N)’ye köy ortak merasından eşdeğer tarla vermek zorundadır.'
        ],
        1,
        '442 sayılı Kanun Ek m. 13, 5 yıl içinde bina yapılmaması hâlinde ihtiyar meclisi kararıyla arsanın geri alınacağını ve satış bedelinin hak sahibine iade edileceğini açıkça hükme bağlamıştır. Bedelin müsaderesi/alıkonulması kanuna aykırı bir mülkiyet ihlali teşkil eder ve idari yargıca iptal edilir.',
        '442 s. Köy K. Ek m. 13; Anayasa m. 35'
      )
    ]
  }
];
