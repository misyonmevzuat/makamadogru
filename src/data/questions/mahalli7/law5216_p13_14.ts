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
) => qMahalliLaw('5216', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_5216_P13_14: AnayasaTestPack[] = [
  {
    id: 'kanun-5216-test-13',
    testNumber: 13,
    title: 'Test 13 · UKOME, AYKOME ve Büyükşehir Ulaşım-Altyapı Koordinasyonu',
    articleRange: 'm. 7–9',
    focusSummary:
      'UKOME ve AYKOME’nin kuruluş amacı, üye yapısı ve başkanlığı, ilçe belediyelerinin koordinasyon kurullarına katılımı, UKOME kararlarının yürürlük şartı, izinsiz kazı yaptırımları ile toplu taşıma ve deniz ulaşımı yetkileri.',
    durationMinutes: 25,
    questions: [
      q(
        13,
        1,
        'İleri',
        'Olay: (A) Büyükşehir Belediyesinde kara, deniz ve raylı sistem toplu taşıma hatlarının ücret tarifelerini, durak yerlerini ve yeni minibüs hat güzergâhlarını belirlemek üzere Ulaşım Koordinasyon Merkezi (UKOME) toplanmış ve oy çokluğuyla yeni bir tarife kararı almıştır.\n\n5216 sayılı Kanun m.9 uyarınca alınan bu UKOME kararının hukuken yürürlüğe girebilmesi için aranan son onay şartı nedir?',
        [
          'Kararın büyükşehir belediye başkanının onayı ile yürürlüğe girmesi',
          'Kararın yalnızca ilçe belediye başkanlarınca imzalanması',
          'Kararın Ulaştırma ve Altyapı Bakanlığının onayından geçmesi',
          'Kararın valinin ve il emniyet müdürünün müşterek onayıyla kesinleşmesi',
          'Kararın büyükşehir belediye meclisinin üçte iki çoğunluğuyla onaylanması',
        ],
        0,
        '5216 sayılı Kanun m.9 uyarınca büyükşehir içindeki taşımacılık hizmetlerinin koordinasyon içinde yürütülmesi amacıyla kurulan UKOME kararları, büyükşehir belediye başkanının onayı ile yürürlüğe girer.',
        '5216 s. K. m. 9'
      ),
      q(
        13,
        2,
        'İleri',
        'Olay: (B) Büyükşehir Belediyesinde bir ilçe belediye başkanı, yalnızca kendi ilçesi sınırları içindeki iki caddede trafik sirkülasyonunu değiştiren bir konunun görüşüleceği UKOME toplantısına katılmak istemektedir.\n\n5216 sayılı Kanun m.9 uyarınca büyükşehir ilçe belediye başkanlarının UKOME toplantılarına katılım hakkı nasıl düzenlenmiştir?',
        [
          'Hiçbir ilçe belediye başkanı UKOME toplantılarına katılamaz.',
          'UKOME üyesi olarak yalnızca kendi belediyelerini ilgilendiren konularda toplantılara katılabilirler.',
          'Tüm ilçe belediye başkanları ildeki her ilçenin kararı için daimi oy kullanır.',
          'İlçe belediye başkanları UKOME toplantılarına ancak vali izin verirse gözlemci olarak girer.',
          'İlçe belediye başkanları yerine mutlaka ilçe kaymakamı toplantıya katılır.',
        ],
        1,
        '5216 sayılı Kanun m.9 gereğince büyükşehir ilçe belediye başkanları, UKOME toplantılarına üye sıfatıyla yalnızca kendi belediyelerini ilgilendiren konuların görüşülmesi sırasında katılırlar.',
        '5216 s. K. m. 9'
      ),
      q(
        13,
        3,
        'İleri',
        'Olay: (C) Büyükşehir Belediyesinde elektrik dağıtım şirketi, asfaltı yeni dökülen ana bulvarda kablo arızası dışındaki yeni yatırım çalışması için Altyapı Koordinasyon Merkezinden (AYKOME) kazı ruhsatı almadan kazı başlatmıştır.\n\n5216 sayılı Kanun m.8 çerçevesinde AYKOME’nin görev ve yetkileri bakımından aşağıdakilerden hangisi doğrudur?',
        [
          'Elektrik dağıtım şirketleri özel hukuk tüzel kişisi olduğu için AYKOME kurallarına tabi değildir.',
          'Kazı ruhsatı yalnızca ilçe zabıta amirliğinden alınır.',
          'Büyükşehir içindeki altyapı hizmetlerinin ortak program çerçevesinde yürütülmesi, ortak kazı tarihlerinin tespiti ve kazı ruhsatı ile yol tahrip bedellerinin koordinasyonu AYKOME yetkisi kapsamındadır; izinsiz kazılar yaptırıma ve tazmine tabidir.',
          'AYKOME yalnızca büyükşehir su idaresinin su borularıyla ilgilenir.',
          'Altyapı kazılarında hiçbir kurum veya şirket yol tahrip bedeli ödemez.',
        ],
        2,
        '5216 sayılı Kanun m.8’e göre büyükşehir içindeki altyapı hizmetlerini koordinasyon içinde yürütmek amacıyla AYKOME kurulur; kamu kurumları ile özel kuruluşların taslak programları birleştirilerek kesin program yapılır, kazı ruhsatları ve altyapı katılım/tahrip esasları koordine edilir.',
        '5216 s. K. m. 8'
      ),
      q(
        13,
        4,
        'Orta',
        '5216 sayılı Kanun m.8 ve m.9 uyarınca AYKOME ve UKOME’nin başkanlık yapısı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Her iki merkeze de il valisi başkanlık eder.',
          'UKOME’ye emniyet müdürü, AYKOME’ye çevre şehircilik il müdürü başkanlık eder.',
          'Her iki merkez de kendi üyeleri arasından gizli oyla her yıl yeni bir başkan seçer.',
          'Her iki merkeze de büyükşehir belediye başkanı veya görevlendireceği kişi başkanlık eder.',
          'UKOME’ye en kıdemli ilçe belediye başkanı, AYKOME’ye büyükşehir genel sekreter yardımcısı kanunen zorunlu başkanlık eder.',
        ],
        3,
        '5216 sayılı Kanun m.8 ve m.9 uyarınca hem Altyapı Koordinasyon Merkezi (AYKOME) hem de Ulaşım Koordinasyon Merkezi (UKOME) büyükşehir belediye başkanının veya görevlendireceği kişinin başkanlığında toplanır ve görev yapar.',
        '5216 s. K. m. 8, m. 9'
      ),
      q(
        13,
        5,
        'İleri',
        'Olay: (D) Büyükşehir Belediyesinde ilçe belediye başkanı, ilçe sınırları içinde kalan ana cadde üzerinde kendi ilçe encümeni kararıyla yeni bir taksi durağı yeri tahsis etmiş ve durak açma ruhsatı düzenlemiştir.\n\n5216 sayılı Kanun m.7/f ve m.9 açısından ilçe belediyesinin tesis ettiği bu işlemin hukuki geçerliliği nedir?',
        [
          'Taksi durak yerlerini belirleme ve ruhsatlandırma tümüyle ilçe encümenine aittir.',
          'Durak yeri kaymakamın onayıyla geçerli hâle gelir.',
          'Taksi durakları için yalnızca Şoförler Odasından izin alınır.',
          'İlçe belediye meclisi salt çoğunlukla onaylarsa karar kesinleşir.',
          'Taksi, dolmuş ve toplu taşıma durak ve güzergâhlarının tespiti ile ulaşım koordinasyonuna ilişkin düzenlemeler büyükşehir belediyesi ve UKOME yetki alanına girdiğinden, ilçe encümeninin tek başına aldığı bu karar yetki yönünden hukuka aykırıdır.',
        ],
        4,
        '5216 sayılı Kanun m.7/f, m.7/p ve m.9 hükümleri gereğince toplu taşıma ve ticari yolcu taşımacılığı (taksi, dolmuş, servis vb.) ile ilgili durak, güzergâh ve koordinasyon kararlarını alma yetkisi büyükşehir belediyesi ve UKOME bünyesindedir.',
        '5216 s. K. m. 7, m. 9'
      ),
      q(
        13,
        6,
        'İleri',
        'Olay: (E) Büyükşehir Belediyesinde AYKOME, bir sonraki yılın altyapı yatırım programını hazırlamak için doğalgaz, telekomünikasyon ve su idaresinden program taslaklarını istemiş; telekomünikasyon şirketi ticari sır gerekçesiyle yatırım planını göndermemiştir.\n\n5216 sayılı Kanun m.8 uyarınca AYKOME’nin altyapı programları üzerindeki yetkisi nedir?',
        [
          'Özel telekomünikasyon şirketleri altyapı programı vermek zorunda değildir.',
          'Kamu kurum ve kuruluşları ile özel kuruluşlar, altyapı yatırım program taslaklarını AYKOME’ye bildirmekle yükümlüdür; AYKOME taslak programları birleştirerek kesin altyapı programını hazırlar.',
          'AYKOME yalnızca kamu kurumlarının programlarını görebilir.',
          'Altyapı programını il genel meclisi onaylar.',
          'AYKOME şirketlerin yatırımlarını en fazla 15 gün erteleyebilir.',
        ],
        1,
        '5216 sayılı Kanun m.8 gereğince büyükşehir dâhilindeki altyapı hizmetlerini yürüten tüm kamu kurumları ve özel kuruluşlar, yatırım programı taslaklarını AYKOME’ye sunmak zorundadır; AYKOME bu programları ortak takvimde koordine ederek kesinleştirir.',
        '5216 s. K. m. 8'
      ),
      q(
        13,
        7,
        'İleri',
        '5216 sayılı Kanun m.8 ve m.9’da düzenlenen ortak fon/gelir mantığı ve altyapı koordinasyon esasları çerçevesinde, altyapı kazılarında yol ve zemin tahrip bedellerinin hukuki akıbeti hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Kazı yapan şirketler hiçbir şekilde zemin tahrip bedeli ödemez.',
          'Yol tahrip bedellerinin tamamı merkezi Hazineye aktarılır.',
          'Ortak kazı ve zemin tahrip bedelleri, ilgili belediyenin (ana arterlerde büyükşehir, ara sokaklarda ilçe belediyesi veya ilgili yönetmelik esaslarına göre tahsisli hesabın) yol onarım ve altyapı giderlerinde kullanılmak üzere tahsil edilir.',
          'Tahrip bedelleri yalnızca ilçe kaymakamlığı sosyal yardımlaşma vakfına ödenir.',
          'Altyapı kuruluşları yolları onarmadan terk edebilir.',
        ],
        2,
        '5216 sayılı Kanun m.8 ve Büyükşehir Belediyeleri Koordinasyon Merkezleri Yönetmeliği uyarınca AYKOME’de belirlenen birim fiyatlar üzerinden zemin tahrip ve kazı ruhsat bedelleri ilgili belediyelerce tahsil edilip yolun eski hâline getirilmesi ve altyapı koordinasyonu amacıyla kullanılır.',
        '5216 s. K. m. 8'
      ),
      q(
        13,
        8,
        'İleri',
        'Olay: (F) Büyükşehir Belediyesinde UKOME toplantısında okul servis araçlarının azami yaş sınırı ve çalışma izin belgeleri konusu görüşülmüş; ancak toplantıda Türkiye Şoförler ve Otomobilciler Federasyonu temsilcisinin görüşü alınmaksızın ve toplantı çağrısı yapılmadan karar alınmıştır.\n\n5216 sayılı Kanun m.9 uyarınca bu toplantı kompozisyonuna ilişkin değerlendirme nedir?',
        [
          'Meslek odası veya federasyon temsilcisinin UKOME’de üyeliği yoktur.',
          'Yalnızca taksiciler odası toplantıya davet edilir, federasyon temsilcisi katılmaz.',
          'UKOME’ye yalnızca büyükşehir daire başkanları katılır.',
          '5216 sayılı Kanun m.9 gereğince Türkiye Şoförler ve Otomobilciler Federasyonunun görevlendireceği ilgili oda temsilcisi UKOME’nin kanuni üyeleri arasındadır; usulüne uygun çağrı ve katılım sağlanmadan yapılan toplantı şekil yönünden sakattır.',
          'Federasyon temsilcisinin sadece yılın ilk toplantısına katılması yeterlidir.',
        ],
        3,
        '5216 sayılı Kanun m.9’da UKOME’nin kompozisyonunda büyükşehir belediyesi ve yönetmelikle belirlenen kamu kurumlarının temsilcileri yanında Türkiye Şoförler ve Otomobilciler Federasyonunun görevlendireceği ilgili oda temsilcisinin de yer alacağı açıkça hükme bağlanmıştır.',
        '5216 s. K. m. 9'
      ),
      q(
        13,
        9,
        'İleri',
        'Olay: (G) Büyükşehir Belediyesi sınırları içinde iki kıyı ilçesi arasında deniz yoluyla tarifeli yolcu taşımacılığı yapan yeni bir motor hattı açılmak ve iskele işletmesi kurulmak istenmektedir.\n\n5216 sayılı Kanun m.7/p ve m.9 hükümleri çerçevesinde bu deniz taşımacılığı hizmetine ilişkin yetki kime aittir?',
        [
          'Deniz taşımacılığı belediye görev alanına hiç girmez.',
          'Yetki tamamen ilçe belediyelerinin kendi encümenlerindedir.',
          'Yalnızca Kıyı Emniyeti Genel Müdürlüğü tarife belirler.',
          'Denizde toplu taşıma için il özel idaresi kurulması gerekir.',
          'Büyükşehir sınırları içinde kara, deniz, su ve göl üzerinde her türlü toplu taşıma hizmetlerini yürütmek ve bu amaçla tesis kurmak/işletmek büyükşehir belediyesinin, hat ve taşıma koordinasyonu ise UKOME’nin yetki alanındadır (denizcilik mevzuatından doğan emniyet/liman izinleri saklı kalmak kaydıyla).',
        ],
        4,
        '5216 sayılı Kanun m.7/p ve m.9 gereğince büyükşehir sınırları içinde deniz ve iç sularda toplu taşıma hizmetlerini yürütmek büyükşehir belediyesinin, kara-deniz-su-demiryolu taşımacılığını koordine etmek ise UKOME’nin yetkisi dâhilindedir.',
        '5216 s. K. m. 7/p, m. 9'
      ),
      q(
        13,
        10,
        'Orta',
        '5216 sayılı Kanun m.7 ve m.9 birlikte değerlendirildiğinde aşağıdakilerden hangisi UKOME’nin doğrudan görev ve karar alanına giren konulardan biri değildir?',
        [
          'İlçe belediye bütçelerinin gelir-gider dengesini onaylamak',
          'Toplu taşıma hat ve güzergâhlarını belirlemek',
          'Trafik sinyalizasyon, tek yön ve kavşak düzenlemelerine ilişkin trafik kararları almak',
          'Şehir içi ticari taksi ve servis aracı sayıları ile çalışma esaslarını koordine etmek',
          'Ulaşım master planı çerçevesinde toplu taşıma ücret tarifelerini karara bağlamak',
        ],
        0,
        'İlçe belediye bütçelerini inceleyip onaylama yetkisi UKOME’ye değil, büyükşehir belediye meclisine aittir (m.14, m.25). Diğer seçenekler UKOME’nin ulaşım ve trafik koordinasyonu yetkileri içindedir.',
        '5216 s. K. m. 9, m. 14'
      ),
      q(
        13,
        11,
        'İleri',
        'Olay: (H) Büyükşehir Belediyesinde büyükşehir belediye meclisi, UKOME’nin aldığı bir minibüs güzergâh değişikliğini hukuka aykırı bularak meclis kararıyla doğrudan yürürlükten kaldırmak istemektedir.\n\n5216 sayılı Kanun m.9 uyarınca büyükşehir belediye meclisinin UKOME kararları karşısındaki yetki sınırına ilişkin aşağıdakilerden hangisi doğrudur?',
        [
          'Büyükşehir belediye meclisi UKOME’nin her kararını doğrudan iptal edebilir.',
          'UKOME kanunla kurulmuş özel bir koordinasyon kuruludur ve kararları büyükşehir belediye başkanının onayı ile yürürlüğe girer; büyükşehir belediye meclisi kanunla UKOME’ye verilmiş teknik ulaşım kararlarını doğrudan kaldırıp yerine geçemez (yargısal denetim yolu açıktır).',
          'UKOME kararları meclis komisyonunun onayından geçmedikçe uygulanamaz.',
          'Büyükşehir encümeni UKOME kararlarını veto edebilir.',
          'UKOME kararlarına yalnızca Sayıştay itiraz edebilir.',
        ],
        1,
        '5216 sayılı Kanun m.9’da UKOME’ye kanunla doğrudan görev ve karar yetkisi verilmiş ve kararlarının büyükşehir belediye başkanının onayıyla yürürlüğe gireceği düzenlenmiştir. Bu nedenle UKOME kararları üzerinde büyükşehir meclisinin üst onay veya doğrudan iptal mercii olma yetkisi bulunmaz; hukuka aykırılık iddiası idari yargıda incelenir.',
        '5216 s. K. m. 9'
      ),
      q(
        13,
        12,
        'İleri',
        'Olay: (I) Büyükşehir Belediyesinde şehir içindeki trafik yoğunluğunu azaltmak için yol kenarı park alanları ve büyükşehir ölçeğindeki toplu taşıma aktarma merkezleri düzenlenmektedir.\n\n5216 sayılı Kanun m.7 uyarınca raylı toplu taşıma sistemleri (metro, tramvay vb.) kurma ve işletme yetkisi kime aittir?',
        [
          'İlçe belediyelerinin her biri kendi ilçesi içinde bağımsız metro ağı kurar.',
          'İlçe kaymakamlıkları ortaklığına',
          'Büyükşehir belediyesine (ilgili bakanlık izin ve standartları ile Cumhurbaşkanlığı yatırım süreçleri saklı kalmak üzere)',
          'Mahalle muhtarlıklarına',
          'Yalnızca ticaret odalarına',
        ],
        2,
        '5216 sayılı Kanun m.7/p ve m.7/f uyarınca büyükşehir toplu taşıma hizmetlerini yürütmek ve bu amaçla gerekli tesisleri (raylı sistemler dâhil) kurmak, kurdurmak, işletmek ve işlettirmek büyükşehir belediyesinin görevidir.',
        '5216 s. K. m. 7/f, m. 7/p'
      ),
      q(
        13,
        13,
        'İleri',
        'Olay: (J) Büyükşehir Belediyesinde UKOME, il sınırları içindeki devlet karayolu üzerinde hız sınırı ve kavşak geometrisi değişikliği yapılması yönünde tek taraflı bir karar almıştır; ancak Karayolları Genel Müdürlüğü temsilcisi toplantıda bu değişikliğe karşı çıkmıştır.\n\n5216 sayılı Kanun m.9 ve karayolları mevzuatı çerçevesinde değerlendirme nedir?',
        [
          'UKOME devlet karayolları üzerindeki tüm teknik kararları Karayolları Genel Müdürlüğüne rağmen tek başına uygular.',
          'Devlet karayolları üzerindeki trafik ve yol düzenlemelerinde UKOME içindeki ilgili merkezi idare temsilcilerinin katılımı esastır; ancak Karayolları Genel Müdürlüğünün yapım ve bakım sorumluluğundaki şehir dışı devlet ve il yollarında 2918/6001 sayılı Kanun yetkileriyle uyum zorunludur.',
          'UKOME’de Karayolları Genel Müdürlüğü temsilcisi kesinlikle yer almaz.',
          'Devlet karayollarında hız sınırını ilçe encümeni belirler.',
          'UKOME kararları oy birliği olmadan asla alınamaz.',
        ],
        1,
        '5216 sayılı Kanun m.9’da UKOME’nin büyükşehir içindeki ulaşım koordinasyonunu sağladığı belirtilir; ancak şehir dışı/devlet ve il yollarının yapım, bakım ve trafik teknik yetkilerinde ilgili merkezi idare kuruluşlarının (Karayolları vb.) özel kanuni yetkileri ve UKOME bünyesindeki temsil/koordinasyon mekanizması birlikte işletilir.',
        '5216 s. K. m. 9'
      ),
      q(
        13,
        14,
        'İleri',
        'Olay: (K) Büyükşehir Belediyesinde büyükşehir belediye başkanı, ulaşım koordinasyonu kapsamında UKOME tarafından alınan ve kendi önüne onay için sunulan bir güzergâh kararını uygun bulmayarak imzalamamıştır.\n\n5216 sayılı Kanun m.9 uyarınca başkanın imzalamadığı bu UKOME kararının hukuki durumu nedir?',
        [
          'UKOME kararı 7 gün bekledikten sonra başkan imzalamasa da kendiliğinden yürürlüğe girer.',
          'UKOME kararı ilçe meclislerinin onayıyla yürürlüğe konur.',
          'Başkanın yerine büyükşehir genel sekreteri onaylarsa karar geçerli olur.',
          '5216 sayılı Kanun m.9 gereğince UKOME kararları büyükşehir belediye başkanının onayı ile yürürlüğe girdiğinden, başkanın onaylamadığı karar tek başına yürürlük kazanmaz.',
          'Kararı otomatik olarak vali onaylar.',
        ],
        3,
        '5216 sayılı Kanun m.9’da "Ulaşım Koordinasyon Merkezi kararları, büyükşehir belediye başkanının onayı ile yürürlüğe girer" hükmü yer almaktadır. Onay koşulu tamamlanmadığı sürece karar yürürlük kazanmaz.',
        '5216 s. K. m. 9'
      ),
      q(
        13,
        15,
        'Orta',
        '5216 sayılı Kanun m.8’e göre büyükşehir belediyesindeki altyapı yatırım hesaplarına ve AYKOME koordinasyonuna ilişkin yönetmelik hangi makam veya usulle çıkarılır?',
        [
          'Her ilçe belediye meclisi kendi yönetmeliğini çıkarır.',
          'Cumhurbaşkanı veya ilgili Bakanlık düzenlemesi olmaksızın büyükşehir encümeni karar alır.',
          'Her belediye başkanı genelgeyle kuralları koyar.',
          'Altyapı ve ulaşım koordinasyon merkezleri yalnızca özel şirket tüzüğüyle çalışır.',
          '5216 sayılı Kanun m.8 ve m.9’da öngörülen koordinasyon merkezlerinin çalışma usul ve esasları, İçişleri Bakanlığı (güncel yetki dağılımıyla Çevre, Şehircilik ve İklim Değişikliği Bakanlığı/ilgili Bakanlık koordinasyonu) tarafından çıkarılan yönetmelikle düzenlenir.',
        ],
        4,
        '5216 sayılı Kanun m.8 ve m.9’da koordinasyon merkezlerinin çalışma esas ve usulleri ile bu kurullara katılacak kamu kurum ve kuruluşlarının temsilcilerinin merkezi yönetmelikle belirleneceği öngörülmüştür.',
        '5216 s. K. m. 8, m. 9'
      ),
      q(
        13,
        16,
        'İleri',
        'Olay: (L) Büyükşehir Belediyesinde bir ilçe belediyesi, kendi ilçesindeki ara sokakların aydınlatması ve doğalgaz kazısı sonrası yama onarımı işini AYKOME’nin belirlediği standartlara aykırı şekilde ve koordinasyonsuz biçimde başka bir altyapı şebekesinin üzerine döşeyerek yürütmüştür.\n\n5216 sayılı Kanun m.8 çerçevesinde AYKOME’nin üstlendiği rol nedir?',
        [
          'Altyapı hatlarının çakışmasını önlemek, ortak program oluşturmak ve kazı esaslarını koordine ederek kamu kaynağının israfını engellemek',
          'İlçe belediye başkanını görevden almak',
          'Doğalgaz şirketinin lisansını iptal etmek',
          'Sokak aydınlatma faturalarını vatandaşlardan doğrudan tahsil etmek',
          'İlçe meclisini feshetmek',
        ],
        0,
        'AYKOME’nin temel kuruluş amacı büyükşehir sınırları içindeki su, kanalizasyon, doğalgaz, elektrik ve haberleşme gibi altyapı hizmetlerinin birbiriyle çakışmadan, ortak takvim ve teknik standart içinde yürütülmesini koordine etmektir.',
        '5216 s. K. m. 8'
      ),
      q(
        13,
        17,
        'İleri',
        'Olay: (M) Büyükşehir Belediyesi, trafik sıkışıklığını azaltmak amacıyla ilçe sınırları içindeki ana arterde belediye otobüslerine ayrılmış özel şerit uygulaması ve elektronik denetleme noktaları kurmak istemektedir.\n\n5216 sayılı Kanun m.7/f, m.7/g ve m.9 kapsamında bu düzenleme nasıl yapılır?',
        [
          'İlçe belediye encümeni tek başına karar verir.',
          'Büyükşehir belediyesi ve UKOME koordinasyonunda (ilgili emniyet ve trafik mevzuatı çerçevesinde) karar alınarak büyükşehir belediye başkanının onayı ile uygulanır.',
          'Mahalle muhtarlarının oy çokluğuyla yapılır.',
          'Yalnızca il özel idaresi izniyle kurulur.',
          'Bu konuda belediyelerin hiçbir yetkisi yoktur.',
        ],
        1,
        'Ana arterlerin yönetimi büyükşehir belediyesine, toplu taşıma ve trafik düzenleme kararları ise UKOME’ye (başkan onayı ile) aittir; emniyet ve 2918 sayılı Karayolları Trafik Kanunu koordinasyonuyla uygulanır.',
        '5216 s. K. m. 7, m. 9'
      ),
      q(
        13,
        18,
        'İleri',
        '5216 sayılı Kanun m.9’da UKOME’nin görev alanı anlatılırken sayılan ulaşım türleri arasında aşağıdakilerden hangisi yer alır?',
        [
          'Yalnızca belediye otobüsleri',
          'Yalnızca özel halk otobüsleri ve ticari taksiler',
          'Kara, deniz, su, göl ve demiryolu üzerindeki her türlü taşımacılık hizmetleri',
          'Yalnızca uluslararası sivil havacılık uçuş hatları',
          'Yalnızca yayalara ait kaldırım düzenlemeleri',
        ],
        2,
        '5216 sayılı Kanun m.9’da UKOME’nin büyükşehir içindeki "kara, deniz, su, göl ve demiryolu üzerindeki her türlü taşımacılık hizmetlerinin koordinasyon içinde yürütülmesini" sağlamak amacıyla kurulduğu açıkça ifade edilmiştir.',
        '5216 s. K. m. 9'
      ),
      q(
        13,
        19,
        'İleri',
        'Olay: (N) Büyükşehir Belediyesi sınırları içindeki bir ilçede faaliyet gösteren özel halk otobüsü işletmecileri, kendi aralarında anlaşarak UKOME tarafından belirlenen tarifeyi beklemeden bilet ücretine %40 zam uygulamaya başlamışlardır.\n\n5216 sayılı Kanun m.7 ve m.9 uyarınca bu uygulamanın hukuki sonucu nedir?',
        [
          'Özel işletmeciler serbest piyasa gereği bilet fiyatını kendileri belirleyebilir.',
          'İlçe kaymakamı bu zammı onaylarsa geçerli olur.',
          'Yalnızca tüketici hakem heyeti müdahale edebilir.',
          'Toplu taşıma ücret tarifelerini belirleme yetkisi büyükşehir belediyesi/UKOME tekelinde olduğundan işletmecilerin tek taraflı tarife zammı hukuka aykırıdır ve büyükşehir zabıta/ruhsat yaptırımlarına tabi tutulur.',
          'Ücret tarifeleri yalnızca Ticaret Odasınca ilan edilir.',
        ],
        3,
        '5216 sayılı Kanun m.7/f, m.7/p ve m.9 uyarınca büyükşehir sınırları içinde toplu taşıma hizmetlerinin ücret ve zaman tarifelerini belirlemek büyükşehir belediyesi ve UKOME’nin yetkisindedir; özel işletmeciler tek taraflı tarife artışı yapamaz.',
        '5216 s. K. m. 7, m. 9'
      ),
      q(
        13,
        20,
        'İleri',
        'Olay: (P) Büyükşehir Belediyesinde AYKOME toplantısına yalnızca büyükşehir belediyesi yöneticileri katılmış, merkezi idareye bağlı karayolları, devlet su işleri veya elektrik/doğalgaz şirketlerinin temsilcilerine hiç yer verilmemiştir.\n\n5216 sayılı Kanun m.8 uyarınca AYKOME’nin niteliği göz önüne alındığında bu durum neden Kanun’a aykırıdır?',
        [
          'AYKOME yalnızca muhtarlardan oluşmalıdır.',
          'AYKOME’nin amacı büyükşehir belediyesi ile altyapı hizmeti yürüten tüm kamu kurum ve kuruluşları ile özel kuruluşların koordinasyonunu sağlamak olduğundan, yönetmelikte belirtilen ilgili kurum ve kuruluş temsilcilerinin katılımı kanuni zorunluluktur.',
          'AYKOME’de yalnızca ilçe belediye başkanları bulunabilir.',
          'Altyapı koordinasyonu yalnızca meclis ihtisas komisyonlarınca yapılır.',
          'AYKOME yalnızca afet dönemlerinde toplanan geçici bir kuruldur.',
        ],
        1,
        '5216 sayılı Kanun m.8’de AYKOME’nin büyükşehir belediye başkanının (veya görevlendireceği kişinin) başkanlığında yönetmelikle belirlenecek kamu kurum ve kuruluşları ile özel kuruluşların temsilcilerinden oluşacağı hükme bağlanmıştır. Katılımın dışlanması koordinasyon kurulunun kanuni yapısına aykırıdır.',
        '5216 s. K. m. 8'
      ),
    ],
  },
  {
    id: 'kanun-5216-test-14',
    testNumber: 14,
    title: 'Test 14 · Büyükşehir Meclisi, 1/5 Temsil, Komisyonlar ve Karar İadesi',
    articleRange: 'm. 12–15',
    focusSummary:
      'Büyükşehir belediye meclisinin 1/5 üyelik yapısı ve doğal üyeler, her ayın ikinci haftası toplantı kuralı, bütçe 20 gün / diğer 5 gün sınırı, 7 günlük başkan iade süresi, ilçe meclis kararlarının 3 aylık incelenmesi ve 5–9 kişilik ihtisas komisyonları.',
    durationMinutes: 25,
    questions: [
      q(
        14,
        1,
        'İleri',
        'Olay: (A) Büyükşehir Belediyesine bağlı 4 ilçe bulunmaktadır. Bu ilçelerin belediye meclisi üye tam sayıları sırasıyla 45, 37, 25 ve 15’tir. Ayrıca büyükşehir belediye başkanı da meclise başkanlık etmektedir.\n\n5216 sayılı Kanun m.12 ve 2972 sayılı Kanun hükümleri birlikte değerlendirildiğinde büyükşehir belediye meclisinin oluşum ilkeleri hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Büyükşehir belediye meclisi doğrudan halk tarafından ayrı bir oy pusulasıyla seçilir.',
          'İlçe belediye başkanları büyükşehir belediye meclisinin doğal üyesidir; diğer üyeler ise her ilçe belediye meclisi üyelerinin beşte biri oranında aktarılan üyelerden oluşur ve büyükşehir belediye başkanı meclisin başkanıdır.',
          'İlçe belediye başkanları büyükşehir meclisine yalnızca izleyici olarak katılır, oy kullanamaz.',
          'Yalnızca merkez ilçe meclis üyelerinin yarısı büyükşehir meclisine gider.',
          'Büyükşehir belediye başkanı meclis toplantılarına başkanlık edemez; meclis kendi içinden başkan seçer.',
        ],
        1,
        '5216 sayılı Kanun m.12 uyarınca büyükşehir belediye meclisi, büyükşehir belediyesinin karar organıdır ve ilgili kanunda (2972 s.K.) gösterilen esas ve usullere göre seçilen üyelerden oluşur. Büyükşehir belediye başkanı büyükşehir belediye meclisinin başkanı olup, büyükşehir içindeki diğer (ilçe) belediyelerin başkanları büyükşehir belediye meclisinin doğal üyesidir.',
        '5216 s. K. m. 12'
      ),
      q(
        14,
        2,
        'İleri',
        'Olay: (B) Büyükşehir Belediye Meclisi ile aynı ildeki (C) İlçe Belediye Meclisinin olağan aylık toplantı haftaları ve karar iade süreleri karşılaştırılmaktadır.\n\n5216 sayılı Kanun m.13 ve m.14 ile 5393 sayılı Kanun m.20 ve m.23 arasındaki en önemli süre farkları aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Her iki meclis de her ayın ilk haftası toplanır; başkanların iade süresi ise her ikisinde de 5 gündür.',
          'Büyükşehir meclisi her ayın üçüncü haftası toplanır; iade süresi 10 gündür.',
          'Büyükşehir belediye meclisi her ayın ikinci haftası toplanır ve büyükşehir başkanının karar iade süresi 7 gündür; ilçe belediye meclisi ise her ayın ilk haftası toplanır ve ilçe başkanının iade süresi 5 gündür.',
          'İlçe meclisi ikinci haftada toplanır; büyükşehir meclisi ise üç ayda bir toplanır.',
          'Büyükşehir belediye başkanı meclis kararlarını hiçbir zaman iade edemez.',
        ],
        2,
        'Kaymakamlık sınavlarının klasik karşılaştırma sorularındandır: 5393 m.20 ve m.23 gereği ilçe/belde/il belediye meclisleri her ayın **ilk haftası** toplanır ve başkanın iade süresi **5 gündür**. Buna karşın 5216 m.13 ve m.14 uyarınca büyükşehir belediye meclisi her ayın **ikinci haftası** toplanır ve büyükşehir başkanının iade süresi **7 gündür**.',
        '5216 s. K. m. 13, m. 14; 5393 s. K. m. 20, m. 23'
      ),
      q(
        14,
        3,
        'Orta',
        '5216 sayılı Kanun m.13 uyarınca büyükşehir belediye meclisinin olağan toplantı süreleri (bütçe görüşmesi ve diğer toplantılar) azami kaçar gün sürebilir?',
        [
          'Bütçe görüşmesi en çok 10 gün, diğer toplantılar en çok 3 gün',
          'Bütçe görüşmesi en çok 30 gün, diğer toplantılar en çok 10 gün',
          'Her iki tür toplantı da en çok 7 gün',
          'Bütçe görüşmesi en çok 20 gün, diğer toplantılar en çok 5 gün',
          'Bütçe görüşmesi en çok 45 gün, diğer toplantılar en çok 15 gün',
        ],
        3,
        '5216 sayılı Kanun m.13 gereğince büyükşehir belediye meclisi, her ayın ikinci haftası önceden belirlediği günde mutat toplantı yerinde toplanır; bütçe görüşmesine rastlayan toplantı süresi en çok yirmi gün, diğer toplantıların süresi en çok beş gündür.',
        '5216 s. K. m. 13'
      ),
      q(
        14,
        4,
        'İleri',
        'Olay: (D) Büyükşehir Belediye Meclisi 10 Mayıs’ta bir karar almıştır. Büyükşehir Belediye Başkanı kararı hukuka aykırı bularak 16 Mayıs’ta (6. günde) gerekçeli olarak meclise iade etmiştir. Meclis bir sonraki toplantıda 70 üyeli mecliste 38 üyenin katılımıyla yapılan oylamada 34 kabul oyuyla kararda ısrar etmiştir.\n\n5216 sayılı Kanun m.14’e göre bu sürecin hukuki sonucu nedir?',
        [
          'İade süresi 5 gün olduğundan başkanın 6. gündeki iadesi süresizdir.',
          'Toplantıya katılanların salt çoğunluğu (20 oy) aşıldığı için karar kesinleşmiştir.',
          'Meclis başkanı veto ederse meclisin ısrar hakkı yoktur.',
          '70 üyeli mecliste üye tam sayısının salt çoğunluğu 36 olduğundan 34 oyla ısrar gerçekleşmemiştir; ancak iade 7 gün içinde yapıldığından iade işlemi süresindedir ve karar kesinleşmemiştir.',
          'Israr oylaması için üye tam sayısının üçte ikisi yani 47 oy gerekirdi.',
        ],
        3,
        '5216 sayılı Kanun m.14 uyarınca büyükşehir belediye başkanı 7 gün içinde kararı gerekçeli olarak iade edebilir (6. gün iade süresindedir). İade edilen kararda ısrar için meclis **üye tam sayısının salt çoğunluğu** gerekir. 70 üyeli mecliste salt çoğunluk 36’dır; 34 kabul oyuyla ısrar gerçekleşmemiştir. (Seçeneklerde B şıkkı "toplantıya katılanlar" diyerek yanıltmaktadır; ancak D şıkkı tüm sayıları doğru verir.)',
        '5216 s. K. m. 14'
      ),
      q(
        14,
        5,
        'İleri',
        'Olay: (E) Büyükşehir Belediye Meclisinde çevre ve sağlık ihtisas komisyonu kurulacaktır. Mecliste yapılan görüşmede komisyonun kaç üyeden oluşacağı ve büyükşehir ihtisas komisyonlarının asgari-azami üye sınırları tartışılmıştır.\n\n5216 sayılı Kanun m.15 uyarınca büyükşehir belediye meclisi ihtisas komisyonlarının üye sayısı sınırları aşağıdakilerden hangisidir?',
        [
          'En az 3, en fazla 5 üye',
          'En az 5, en fazla 9 üye',
          'Sabit 7 üye',
          'En az 2, en fazla 4 üye',
          'En az 7, en fazla 15 üye',
        ],
        1,
        '5393 sayılı Kanun m.24’te il/ilçe belediye meclisi ihtisas komisyonları 3 ila 5 üyeden oluşurken, 5216 sayılı Kanun m.15’te büyükşehir belediye meclisi ihtisas komisyonlarının kendi üyeleri arasından seçilecek **en az beş, en fazla dokuz** kişiden oluşacağı özel olarak düzenlenmiştir.',
        '5216 s. K. m. 15'
      ),
      q(
        14,
        6,
        'İleri',
        '5216 sayılı Kanun m.15’e göre büyükşehir belediye meclislerinde kurulması **zorunlu** olan ihtisas komisyonları arasında aşağıdakilerden hangisi yer almaz?',
        [
          'İmar ve bayındırlık komisyonu',
          'Çevre ve sağlık komisyonu',
          'Plan ve bütçe komisyonu',
          'Ulaşım komisyonu',
          'Tarım, hayvancılık ve kırsal kalkınma komisyonu',
        ],
        4,
        '5216 sayılı Kanun m.15 uyarınca büyükşehir belediye meclisinde imar ve bayındırlık, çevre ve sağlık, plan ve bütçe, eğitim-kültür-gençlik ve spor ile ulaşım komisyonlarının kurulması zorunludur. Tarım ve kırsal kalkınma komisyonu ise ihtiyari olarak kurulabilir, zorunlu değildir.',
        '5216 s. K. m. 15'
      ),
      q(
        14,
        7,
        'İleri',
        'Olay: (F) Büyükşehir Belediye Meclisinde, ihtisas komisyonuna havale edilen bir imar planı değişikliği teklifi hakkında komisyon 10 iş günü geçmesine rağmen raporunu meclise sunmamıştır.\n\n5216 sayılı Kanun m.15 uyarınca bu sürenin sonunda izlenecek usul nedir?',
        [
          'Konu otomatik olarak reddedilmiş sayılır.',
          'Komisyon üyelerinin üyelikleri meclis başkanınca düşürülür.',
          'Sürenin sonunda rapor meclise sunulmadığı takdirde konu meclis başkanı tarafından doğrudan meclis gündemine alınır.',
          'Raporun tamamlanması için valilikten 30 gün ek süre istenir.',
          'Konu büyükşehir encümenine devredilir.',
        ],
        2,
        '5216 sayılı Kanun m.15 uyarınca ihtisas komisyonları kendilerine havale edilen işlerle ilgili raporlarını on iş günü içinde meclise sunarlar; bu sürenin sonunda rapor meclise sunulmadığı takdirde konu meclis başkanı tarafından doğrudan meclis gündemine alınır.',
        '5216 s. K. m. 15'
      ),
      q(
        14,
        8,
        'İleri',
        'Olay: (G) Büyükşehir Belediyesinde büyükşehir ilçe belediye meclislerinin aldığı imar kararları büyükşehir belediyesine gönderilmiştir. Büyükşehir belediye meclisi, bu imar kararlarını incelemek için ilk günden itibaren işlem sırasına almıştır.\n\n5216 sayılı Kanun m.14 uyarınca ilçe belediye meclislerinin imara ilişkin kararları büyükşehir belediye meclisinde en geç kaç ay içinde görüşülüp karara bağlanır?',
        [
          'En geç 3 ay içinde görüşülerek aynen veya değiştirilerek kabul edilir (veya iade/reddedilir).',
          'En geç 15 gün içinde görüşülür.',
          'En geç 1 yıl içinde görüşülür.',
          'İlçe imar kararları büyükşehir belediye meclisine hiç gönderilmez.',
          'Sadece encümence 7 gün içinde karara bağlanır.',
        ],
        0,
        '5216 sayılı Kanun m.14’ün 3. fıkrası uyarınca büyükşehir kapsamındaki ilçe belediye meclisleri tarafından alınan imara ilişkin kararlar, kararın gelişinden itibaren **üç ay** içinde büyükşehir belediye meclisi tarafından nazım imar planına uygunluğu yönünden incelenerek aynen veya değiştirilerek kabul edildikten sonra büyükşehir belediye başkanına gönderilir.',
        '5216 s. K. m. 14'
      ),
      q(
        14,
        9,
        'İleri',
        'Olay: (H) İlçe Belediye Meclisinin aldığı imar dışındaki (örneğin bir parkın temizlik aracının kiralanmasına ilişkin) olağan bir karar, büyükşehir belediye başkanı tarafından "uygun görülmediği" gerekçesiyle iptal edilmiştir.\n\n5216 sayılı Kanun m.14 uyarınca bu işlemin hukuki geçerliliği hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Büyükşehir belediye başkanı ilçe meclislerinin her kararını istediği zaman iptal edebilir.',
          'Büyükşehir belediye meclisine gönderilmesi gereken ilçe belediye meclisi kararları yalnızca bütçe ve imar kararlarıdır; imar ve bütçe dışındaki ilçe meclis kararları büyükşehir belediyesinin onayına veya iptaline tabi değildir.',
          'İlçe meclislerinin tüm kararları büyükşehir meclisinin onayından geçmelidir.',
          'Büyükşehir başkanı iade etmeden önce kaymakamın imzasını alırsa iptal geçerlidir.',
          'Temizlik aracı kiralama kararı ancak UKOME’ce iptal edilebilir.',
        ],
        1,
        '5216 sayılı Kanun m.14 uyarınca büyükşehir kapsamındaki ilçe belediye meclislerinin **bütçe ve imara ilişkin kararları** büyükşehir belediyesine gönderilir. Bunlar dışındaki ilçe belediye meclisi kararları 5393 sayılı Kanun çerçevesinde kendi içinde kesinleşir ve mülki idare amirine gönderilir; büyükşehir başkanı veya meclisi bunları denetleyip iptal edemez.',
        '5216 s. K. m. 14'
      ),
      q(
        14,
        10,
        'Orta',
        '5216 sayılı Kanun m.14’e göre büyükşehir belediye meclisinde kesinleşen kararların yürürlüğe girebilmesi için en geç kaç gün içinde mahallin en büyük mülki idare amirine (valiye) gönderilmesi gerekir?',
        [
          'En geç 3 gün içinde',
          'En geç 5 gün içinde',
          'En geç 7 gün içinde',
          'En geç 15 gün içinde',
          'En geç 30 gün içinde',
        ],
        2,
        '5216 sayılı Kanun m.14 uyarınca büyükşehir belediye meclisinin kesinleşen kararları en geç 7 gün içinde mahallin en büyük mülki idare amirine gönderilir; mülki idare amirine gönderilmeyen kararlar yürürlüğe girmez.',
        '5216 s. K. m. 14'
      ),
      q(
        14,
        11,
        'İleri',
        'Olay: (I) Büyükşehir Belediye Meclisinin aldığı bir karar üzerine meclis üyelerinin tamamının ortak kararıyla iade hakkını kullanan büyükşehir belediye başkanı, meclisin salt çoğunlukla ısrarı üzerine karar kesinleştikten sonra idari yargıda iptal davası açmıştır.\n\n5216 sayılı Kanun m.14’e göre büyükşehir belediye başkanının bu davayı açma süresi ve karar kesinleşmeden önce kullanabileceği yetki nedir?',
        [
          'Karar kesinleştikten sonra 60 gün içinde dava açabilir.',
          'Başkan meclis kararlarına karşı asla dava açamaz.',
          'Israr üzerine kesinleşen meclis kararlarına karşı büyükşehir belediye başkanı, kararın kesinleştiği tarihten itibaren 10 gün içinde idari yargıya başvurabilir.',
          'Başkan yalnızca Danıştay İdari Dava Daireleri Kuruluna başvurabilir.',
          'Dava açıldığı anda karar kanun gereği otomatik olarak iptal edilir.',
        ],
        2,
        '5216 sayılı Kanun m.14 gereğince büyükşehir belediye başkanı, meclisin ısrarı üzerine kesinleşen kararlara karşı **on gün** içinde idari yargıya başvurabilir (5393 m.23 ile paralel).',
        '5216 s. K. m. 14'
      ),
      q(
        14,
        12,
        'İleri',
        'Olay: (J) Büyükşehir Belediye Meclisinde ilçe belediyelerinden gelen bir ilçe belediyesi bütçesi görüşülürken büyükşehir belediye meclisi, ilçe belediyesinin gider tertiplerini tamamen silmiş ve ilçe meclisinin yetkisindeki bazı harcamaları kendi bütçesine almıştır.\n\n5216 sayılı Kanun m.14 ve m.25 çerçevesinde büyükşehir belediye meclisinin ilçe bütçeleri üzerindeki inceleme ve değiştirme yetkisinin sınırları nedir?',
        [
          'Büyükşehir meclisi ilçe bütçelerini yalnızca kanuna uygunluk ve büyükşehir bütünlüğü içinde inceleyip değiştirebilir; ancak ilçe belediyesinin kanuni görevlerini yerine getirmesini imkânsız kılacak veya ilçe gelirlerini doğrudan kendi bütçesine aktaracak şekilde bütçe özerkliğini ortadan kaldıramaz.',
          'Büyükşehir meclisi ilçe bütçesinin tamamını kendi bütçesine katabilir.',
          'Büyükşehir meclisinin ilçe bütçelerinde hiçbir değişiklik yapma yetkisi yoktur.',
          'İlçe bütçeleri yalnızca valilikçe değiştirilebilir.',
          'İlçe bütçeleri meclis yerine büyükşehir encümenince kabul edilir.',
        ],
        0,
        '5216 sayılı Kanun m.14 ve m.25 uyarınca ilçe belediye bütçeleri büyükşehir belediye meclisine sunulur ve büyükşehir belediye meclisi bu bütçeleri aynen veya değiştirerek kabul eder; ancak Anayasa m.127’deki idari ve mali özerklik ile ilçe belediyesinin kanuni görevlerini yürütme zorunluluğu gereği değişiklik yetkisi sınırsız ve keyfi değildir.',
        '5216 s. K. m. 14, m. 25'
      ),
      q(
        14,
        13,
        'İleri',
        'Olay: (K) Büyükşehir Belediyesinde büyükşehir belediye başkanı ile ilçe belediye başkanları arasındaki toplantıda, bir ilçe belediye başkanının büyükşehir belediye meclisinde kendisini temsilen bir belediye başkan yardımcısını oy kullanmak üzere gönderdiği görülmüştür.\n\n5216 sayılı Kanun m.12 ve 5393 sayılı Kanun meclis kuralları uyarınca ilçe belediye başkanının bu vekâlet uygulaması geçerli midir?',
        [
          'Evet, ilçe belediye başkanı istediği memuru büyükşehir meclisine oy kullanmaya gönderebilir.',
          'Evet, yalnızca izinli olduğu aylarda encümen üyesini oy için gönderebilir.',
          'Hayır, büyükşehir belediye meclis üyeliği şahsen kullanılan seçilmiş/doğal üyelik sıfatına dayandığından ilçe belediye başkanının yerine atamayla başkan yardımcısı göndererek oy kullandırılması hukuken geçersizdir (ancak başkanlık görevine kanuni başkan vekili bakıyorsa farklıdır).',
          'Evet, vali onaylarsa başkan yardımcısı meclis üyesi yerine oy kullanabilir.',
          'Evet, 1/5 temsil kuralı memurları da kapsar.',
        ],
        2,
        '5216 sayılı Kanun m.12 gereği büyükşehir belediye meclisi seçilmiş üyelerden ve doğal üye olan ilçe belediye başkanlarından oluşur. Meclis üyeliği ve oy hakkı şahsa bağlıdır; seçilmiş bir üye ya da ilçe belediye başkanı kendi yerine memur statüsündeki başkan yardımcısını vekil tayin edip oy kullandıramaz.',
        '5216 s. K. m. 12'
      ),
      q(
        14,
        14,
        'İleri',
        '5216 sayılı Kanun m.15 uyarınca büyükşehir belediye meclisi ihtisas komisyonlarının çalışma esasları arasında yer alan **kamu kurumları, sivil toplum ve uzman görüşü** katılımı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Komisyon toplantılarına dışarıdan hiçbir kurum temsilcisi veya muhtar katılamaz.',
          'Komisyonlar yalnızca büyükşehir genel sekreterinin yazılı raporunu okuyabilir.',
          'Mahalle muhtarları ve ildeki kamu kuruluşlarının yöneticileri ile meslek kuruluşları, üniversiteler ve sendika temsilcileri oy hakkı olmaksızın komisyon toplantılarına katılıp görüş bildirebilir.',
          'Üniversite ve meslek odası temsilcileri ihtisas komisyonlarında oy kullanma hakkına sahiptir.',
          'Sivil toplum kuruluşları yalnızca yıllık bütçe toplantılarına oy hakkıyla katılır.',
        ],
        2,
        '5216 sayılı Kanun m.15 (ve 5393 m.24 paraleli) gereğince mahalle muhtarları ve ildeki kamu kuruluşlarının amirleri ile ildeki kamu kurumu niteliğindeki meslek kuruluşları, üniversiteler, sendikalar ve gündemdeki konularla ilgili sivil toplum örgütlerinin temsilcileri, oy hakkı olmaksızın kendi görev ve faaliyet alanlarına giren konuların görüşüldüğü ihtisas komisyonu toplantılarına katılabilir ve görüş bildirebilir.',
        '5216 s. K. m. 15'
      ),
      q(
        14,
        15,
        'İleri',
        'Olay: (L) Büyükşehir Belediyesinde ilçe belediye meclisi bir uygulama imar planı kararı almış ve karar 10 Ocak tarihinde büyükşehir belediyesine ulaşmıştır. Büyükşehir belediye meclisi bu kararı incelemiş; ancak 25 Nisan tarihine kadar (3,5 ay geçmesine rağmen) hiçbir karar almamıştır.\n\n5216 sayılı Kanun m.14 uyarınca 3 aylık inceleme süresinin hukuki niteliği nedir?',
        [
          '3 ay içinde görüşülmeyen karar kendiliğinden kesinleşmiş sayılır.',
          '5216 sayılı Kanun m.14’te büyükşehir meclisinin ilçe imar kararlarını 3 ay içinde görüşeceği öngörülmüş olmakla birlikte, sürenin geçmesi kararın zımnen kabul edildiği anlamına gelmez; büyükşehir meclisinin açık onay/değişiklik veya ret kararı alması gerekir ve idarenin hareketsiz kalması hâlinde yargı yolu gündeme gelir.',
          '3 ay dolunca karar kaymakam tarafından onaylanır.',
          'Süre geçerse karar il genel meclisine gönderilir.',
          'İlçe encümeni kararı doğrudan yürürlüğe sokar.',
        ],
        1,
        '5216 sayılı Kanun m.14’te ilçe imar kararlarının 3 ay içinde görüşüleceği emredici biçimde belirtilmiştir; Danıştay içtihatlarında bu 3 aylık sürenin düzenleyici süre niteliğinde olduğu, sürenin geçmesiyle zımni kabul doğmayacağı, büyükşehir meclisinin görüşerek karar vermesi gerektiği kabul edilmektedir.',
        '5216 s. K. m. 14'
      ),
      q(
        14,
        16,
        'Orta',
        '5216 sayılı Kanun m.13 uyarınca büyükşehir belediye meclisinin toplanma yeri, olağan dışı acil toplantıları ve tatil süresi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Büyükşehir meclisi yılda en az 3 ay tatil yapar.',
          'Büyükşehir meclisi her ayın ilk haftası toplanır ve tatil yapamaz.',
          'Olağanüstü toplantı çağrısı yalnızca valilikçe yapılabilir.',
          'Büyükşehir belediye meclisi de 5393 m.20 çerçevesinde yılda 1 ay tatil kararı alabilir; ancak tatil dâhil acil durumlarda büyükşehir belediye başkanı meclisi yılda 3 defayı geçmemek üzere olağanüstü toplantıya çağırabilir.',
          'Bütçe ayı olan aralıkta meclis hiçbir şekilde toplanamaz.',
        ],
        3,
        '5216 m.13’te yer alan "her ayın ikinci haftası" kuralı dışında meclisin yılda 1 ay tatil kararı ve olağanüstü toplantı usulünde 5216 m.28 atfıyla 5393 m.20 hükümleri uygulanır (yılda en çok 3 defa olağanüstü toplantı çağrısı, en az 3 gün önce duyuru).',
        '5216 s. K. m. 13, m. 28; 5393 s. K. m. 20'
      ),
      q(
        14,
        17,
        'İleri',
        'Olay: (M) Büyükşehir Belediyesi sınırları içinde yeni seçilen bir ilçe belediye meclisi 31 üyeden oluşmaktadır. Bu 31 üyeden kaçı büyükşehir belediye meclisine (ilçe belediye başkanı hariç) 1/5 oranı çerçevesinde aktarılacaktır?',
        [
          '31 üyeli meclisin beşte biri olan 6 asıl üye (+ ilçe belediye başkanı doğal üye)',
          'Yalnızca 3 üye',
          '15 üye',
          '10 üye',
          'Sadece ilçe belediye başkanı gider, meclis üyesi gitmez.',
        ],
        0,
        '2972 sayılı Kanun m.6 ve 5216 m.12 uyarınca büyükşehir belediye meclisine her ilçeden seçilen belediye meclisi üye tam sayısının beşte biri (31’in beşte biri = 6 asıl üye) ile ilçe belediye başkanı doğal üye olarak katılır.',
        '5216 s. K. m. 12; 2972 s. K. m. 6'
      ),
      q(
        14,
        18,
        'İleri',
        'Olay: (N) Büyükşehir Belediye Meclisinde bir ihtisas komisyonu kurulurken meclis çoğunluğunu elinde bulunduran parti grubu, mecliste grubu/temsili bulunan diğer siyasi partilerin komisyonlara üye vermesini tamamen engelleyip komisyonun tüm üyelerini kendi partisinden seçmiştir.\n\n5216 sayılı Kanun m.15 ve 5393 m.24 uyarınca bu seçim işleminin hukuki sonucu nedir?',
        [
          'Meclis çoğunluğu her komisyonu tamamen kendi partisinden oluşturabilir.',
          'İhtisas komisyonları, her siyasi parti grubunun ve bağımsız üyelerin meclisteki üye sayısının meclis üye tam sayısına oranlanması suretiyle oluşturulur; diğer parti gruplarını dışlayan bu seçim oranı kuralına aykırı olduğu için iptale tabidir.',
          'Komisyon üyelerini partiler değil büyükşehir encümeni atar.',
          'Yalnızca plan ve bütçe komisyonunda muhalefete yer verilir.',
          'Bağımsız üyeler hiçbir komisyonda görev alamaz.',
        ],
        1,
        '5216 sayılı Kanun m.15 ve tamamlayıcı 5393 m.24 hükümlerine göre ihtisas komisyonları, her siyasi parti grubunun ve bağımsız üyelerin meclisteki üye sayısının meclis üye tam sayısına oranlanması suretiyle oluşturulur. Oranlı temsil ilkesini ihlal eden komisyon seçimi hukuka aykırıdır.',
        '5216 s. K. m. 15; 5393 s. K. m. 24'
      ),
      q(
        14,
        19,
        'İleri',
        'Olay: (O) Büyükşehir Belediyesinde büyükşehir belediye başkanı, bir büyükşehir meclisi kararını 7 gün içinde meclise iade etmemiştir. Ancak karar kesinleştikten sonraki 5. günde büyükşehir başkanı bu karar aleyhine idari yargıda iptal davası açmak istemektedir.\n\n5216 sayılı Kanun m.14 uyarınca başkanın iade mekanizmasını işletmeden doğrudan meclis kararına dava açması hakkında ne söylenebilir?',
        [
          'Başkan 7 gün içinde iade etmediği karar kesinleşmiş sayılsa da, 5216 m.14’te başkanın yargı yoluna başvurabilmesi kural olarak "meclisin ısrarı üzerine kesinleşen kararlara" bağlandığından, iade yolunu işletmeden doğrudan dava açması usul yönünden tartışmalı/ön şart eksikliği doğurur.',
          'Başkan hiç iade etmeden de doğrudan Anayasa Mahkemesine başvurur.',
          'İade edilmeyen kararlar 7 gün sonra kendiliğinden hükümsüz kalır.',
          'Karar kesinleştikten sonra 1 yıl içinde her zaman dava açılabilir.',
          'Vali iade etmedikçe başkan dava açamaz.',
        ],
        0,
        '5216 sayılı Kanun m.14 sistematiğinde büyükşehir belediye başkanı hukuka aykırı gördüğü kararı 7 gün içinde gerekçeli olarak meclise iade eder; meclisin salt çoğunlukla ısrarı üzerine kesinleşen kararlara karşı başkan 10 gün içinde idari yargıya başvurabilir. İade mekanizması meclise kendi hatasını düzeltme imkânı tanıyan kanuni ön aşamadır.',
        '5216 s. K. m. 14'
      ),
      q(
        14,
        20,
        'İleri',
        '5216 sayılı Kanun m.15’te büyükşehir belediye meclisi ihtisas komisyonlarının raporlarının yayımlanması ve açıklığı hakkında getirilen temel hüküm aşağıdakilerden hangisidir?',
        [
          'Komisyon raporları gizlidir ve meclis üyeleri dışında kimseye açıklanmaz.',
          'Yalnızca imar komisyonu raporları gizli tutulur.',
          'Raporlar yalnızca valilik arşivinde saklanır.',
          'Komisyon raporları alenidir, çeşitli yollarla halka duyurulur ve isteyenlere büyükşehir belediye meclisi tarafından belirlenecek maliyet bedeli karşılığında verilir.',
          'Raporlar yalnızca büyükşehir resmi şirketlerine gönderilir.',
        ],
        3,
        '5216 sayılı Kanun m.15’in son fıkrası gereğince ihtisas komisyonu raporları alenidir; çeşitli yollarla halka duyurulur ve isteyenlere büyükşehir belediye meclisi tarafından belirlenecek maliyet bedeli karşılığında verilir.',
        '5216 s. K. m. 15'
      ),
    ],
  },
];
