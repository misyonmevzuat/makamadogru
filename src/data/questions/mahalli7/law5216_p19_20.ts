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

export const LAW_5216_P19_20: AnayasaTestPack[] = [
  {
    id: 'kanun-5216-test-19',
    testNumber: 19,
    title: 'Test 19 · Bağlı Kuruluşlar (2560 İlişkisi), Koordinasyon ve Hizmet Bütünlüğü',
    articleRange: 'm. 3, m. 22–28 & 2560 s. K.',
    focusSummary:
      'Su ve Kanalizasyon İdarelerinin ayrı tüzel kişiliği ve bütçesi, Genel Kurulun Mayıs-Kasım toplantıları, Yönetim Kurulu ve Genel Müdür atama usulü, büyükşehir içi hizmet paylaşım uyuşmazlıkları ve haciz/denetim kuralları.',
    durationMinutes: 25,
    questions: [
      q(
        19,
        1,
        'İleri',
        'Olay: (A) Büyükşehir Belediyesine bağlı Su ve Kanalizasyon İdaresi (Sİ) tarafından yılın bütçesi ile su ve atıksu tarifeleri hazırlanmış; ayrıca bir önceki yılın kesin hesabı ile bilançosu görüşülmek üzere Genel Kurula sunulacaktır.\n\n2560 sayılı Kanun m.4–6 ve 5216 sayılı Kanun bağlantısı uyarınca Su ve Kanalizasyon İdaresinin Genel Kurulu kimden oluşur ve hangi aylarda olağan özel gündemle toplanır?',
        [
          'Büyükşehir belediye meclisi İdarenin Genel Kurulu olarak görev yapar ve her yıl Mayıs ve Kasım aylarında olağan özel gündemle toplanır.',
          'Genel Kurul yalnızca ilçe belediye başkanlarından oluşur ve yılda bir kez Ocak ayında toplanır.',
          'Genel Kurul il valisinin başkanlığında mart ve eylül aylarında toplanır.',
          'Su idarelerinin genel kurulu bulunmaz; kararları doğrudan büyükşehir encümeni alır.',
          'Genel Kurul büyükşehir memurlarından seçilen 20 delegeden oluşur ve aralıkta toplanır.',
        ],
        0,
        '2560 sayılı Kanun m.4–6 uyarınca büyükşehir belediye meclisi aynı zamanda Su ve Kanalizasyon İdaresinin Genel Kuruludur; Mayıs ayında faaliyet raporu, bilanço ve kesin hesabı; Kasım ayında ise gelecek yıl bütçesi ve su-atıksu tarifelerini görüşmek üzere yılda iki kez olağan toplanır.',
        '5216 s. K. m. 12; 2560 s. K. m. 4–6'
      ),
      q(
        19,
        2,
        'İleri',
        'Olay: (B) Büyükşehir Belediyesinde bağlı kuruluş olan Su ve Kanalizasyon İdaresine yeni bir Genel Müdür atanacaktır. Aynı ildeki ilçe belediyelerinden biri bu atamaya itiraz ederek genel müdürün kendi ilçe meclislerinin ortak oyuyla seçilmesi gerektiğini iddia etmiştir.\n\n2560 sayılı Kanun m.11 ve 5216 sayılı Kanun m.22 paralelindeki hukuki usul aşağıdakilerden hangisidir?',
        [
          'Su ve Kanalizasyon İdaresi Genel Müdürü, ilçe belediye başkanlarının salt çoğunluğuyla seçilir.',
          'Genel Müdür, büyükşehir belediye başkanının teklifi üzerine ilgili Bakan (Çevre, Şehircilik ve İklim Değişikliği Bakanı) tarafından atanır.',
          'Genel Müdür doğrudan büyükşehir encümenince seçilir.',
          'Genel Müdür il valisi tarafından atanır.',
          'Genel Müdür büyükşehir meclisinin gizli oylamasıyla 1 yıl için seçilir.',
        ],
        1,
        '2560 sayılı Kanun m.11 (ve KHK 703/5216 m.22 ile uyumlu bakanlık atama düzeni) çerçevesinde Su ve Kanalizasyon İdaresi Genel Müdürü, büyükşehir belediye başkanının teklifi üzerine Çevre, Şehircilik ve İklim Değişikliği Bakanı tarafından atanır.',
        '5216 s. K. m. 22; 2560 s. K. m. 11'
      ),
      q(
        19,
        3,
        'İleri',
        'Olay: (C) Büyükşehir Belediyesinde bir ilçe belediyesinin kendi sınırları içinde işlettiği yağmur suyu ızgaralarının ve atıksu kolektörlerinin büyükşehir su idaresine devredilip devredilemeyeceği tartışılmaktadır.\n\n5216 sayılı Kanun m.7 ve 2560 sayılı Kanun m.2 uyarınca büyükşehir il sınırları içinde içme suyu temini, atıksu ve kanalizasyon şebekesi kurma ve işletme görev ve yetkisi kime aittir?',
        [
          'Tamamen her ilçe belediyesinin kendi iç birimlerine',
          'Köylere Hizmet Götürme Birliklerine',
          'Büyükşehir belediyesinin bağlı kuruluşu olan Su ve Kanalizasyon İdaresine (veya büyükşehir koordinasyonundaki ilgili kuruluşa)',
          'Yalnızca Devlet Su İşleri Genel Müdürlüğüne',
          'Kaymakamlık bünyesindeki ilçe özel idarelerine',
        ],
        2,
        '5216 sayılı Kanun m.7/r ve 2560 sayılı Kanun m.2 uyarınca su ve kanalizasyon hizmetlerini yürütmek, bunun için baraj ve diğer tesisleri kurmak, kurdurmak ve işletmek büyükşehir belediyesinin (bağlı Su ve Kanalizasyon İdaresi eliyle) görev ve yetkisi içindedir.',
        '5216 s. K. m. 7/r; 2560 s. K. m. 2'
      ),
      q(
        19,
        4,
        'İleri',
        'Olay: (D) Büyükşehir Belediyesinde il sınırları içinde kalan ve önceden köy statüsünde olan bir mahallede su şebekesi arızası meydana gelmiştir. Su idaresi yönetimi, "bu mahallenin şehir merkezine 65 km uzaklıkta olduğu ve nüfusunun 300 kişi kaldığı" gerekçesiyle su şebekesi bakımını ilçe belediyesine yönlendirmiştir.\n\n5216 sayılı Kanun m.5, m.7 ve 2560 sayılı Kanun çerçevesinde su idaresinin bu tutumu hukuka uygun mudur?',
        [
          'Evet, şehir merkezinden 30 km uzaktaki mahallelere ilçe belediyesi bakar.',
          'Evet, kırsal mahallelere su götürmek YİKOB’un görevidir.',
          'Evet, nüfusu 500’ün altındaki mahallelere su şebekesi zorunluluğu yoktur.',
          'Hayır, büyükşehir belediyesi ve bağlı su-kanalizasyon idaresinin yetki ve hizmet alanı tüm il mülki sınırını kapsadığından, uzaklık veya düşük nüfus gerekçesiyle görev ilçe belediyesine devredilemez.',
          'Evet, büyükşehir başkanı isterse bu görevi muhtarlığa devredebilir.',
        ],
        3,
        '5216 sayılı Kanun m.5 gereği büyükşehir belediyesinin sınırı il mülki sınırıdır; 6360 sayılı Kanunla da büyükşehir su ve kanalizasyon idarelerinin hizmet alanı il mülki sınırına genişletilmiştir. Bağlı kuruluş görevini uzaklık gerekçesiyle ilçe belediyesine bırakamaz.',
        '5216 s. K. m. 5, m. 7; 6360 s. K.'
      ),
      q(
        19,
        5,
        'Orta',
        '2560 sayılı Kanun kapsamında büyükşehir belediyesine bağlı Su ve Kanalizasyon İdaresinin (İSKİ/ASKİ modeli) Yönetim Kurulu hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Yönetim Kurulu yalnızca ilçe kaymakamlarından oluşur.',
          'Yönetim Kurulu başkanlığı büyükşehir belediye meclisi muhalefet liderindedir.',
          'Genel Müdür Yönetim Kurulunun doğal üyesi değildir; dışarıdan katılır.',
          'Yönetim Kurulu yalnızca büyükşehir encümeni üyelerinden ibarettir.',
          'Yönetim Kurulu büyükşehir belediye başkanının başkanlığında (başkanın katılamadığı toplantılarda genel müdürün veya görevlendirdiği kişinin başkanlığında), genel müdürün doğal üye olduğu bir yürütme ve karar organıdır.',
        ],
        4,
        '2560 sayılı Kanun m.7 uyarınca Yönetim Kurulu, büyükşehir belediye başkanının başkanlığında genel müdürün doğal üye olarak yer aldığı 6 kişilik bir yürütme/karar organıdır; büyükşehir belediye başkanı katılmadığında genel müdür yönetim kuruluna başkanlık eder.',
        '2560 s. K. m. 7'
      ),
      q(
        19,
        6,
        'İleri',
        'Olay: (E) Büyükşehir Belediyesi ile ilçe belediyesi olan (F) Belediyesi arasında, büyükşehir belediye meclisi kararıyla büyükşehir sorumluluğuna alınan bir park alanının temizlik ve bakımının kim tarafından yapılacağı konusunda ihtilaf çıkmıştır.\n\n5216 sayılı Kanun m.27 uyarınca büyükşehir ile ilçe belediyeleri arasındaki hizmet ilişkileri ve yönlendirme konusunda geçerli olan kural nedir?',
        [
          'Büyükşehir belediyesi ile ilçe belediyeleri arasındaki görev paylaşımında kanunun çizdiği çerçeve içinde kalmak kaydıyla, hizmetlerin uyum ve koordinasyon içinde yürütülmesini sağlamak üzere büyükşehir belediye meclisi yönlendirici ve düzenleyici kararlar alabilir.',
          'Büyükşehir başkanı ilçe belediye meclisini feshedip parkı alır.',
          'İhtilaf çıkınca valilik parkın mülkiyetini Hazineye devreder.',
          'Parkların bakımını her zaman kaymakamlık yürütür.',
          'İlçe belediyesi büyükşehir belediyesinin aldığı koordinasyon kararlarını hiçbir yargı kararına gerek duymadan yok sayabilir.',
        ],
        0,
        '5216 sayılı Kanun m.27 gereğince büyükşehir belediyesi ile ilçe belediyeleri arasında hizmetlerin uyumlu ve bütünlük içinde yürütülmesini sağlamak için büyükşehir belediye meclisi yönlendirici ve düzenleyici kararlar alma yetkisine sahiptir (kanuni yetki alanlarını ihlal etmemek kaydıyla).',
        '5216 s. K. m. 27'
      ),
      q(
        19,
        7,
        'İleri',
        'Olay: (G) Büyükşehir Belediyesinde büyükşehir belediye başkanı, bir büyükşehir caddesi ile buna bağlanan bir ilçe ara sokağının bakım maliyetlerini dengelemek için "ilçe belediyesinin yapması gereken mahalle içi sokak asfaltlamasını" büyükşehir belediyesinin bütçesinden yaptırmak istemektedir.\n\n5216 sayılı Kanun m.7 ve m.27 uyarınca büyükşehir belediyesi ilçe belediyesinin görev alanındaki bir yol yapım veya bakım işini üstlenebilir mi?',
        [
          'Hayır, büyükşehir belediyesi hiçbir şekilde ilçe yoluna müdahale edemez.',
          'Evet; 5216 sayılı Kanun m.7/3 ve m.27 ile 5393 m.75 çerçevesinde belediyelerin kendi aralarında yapacakları ortak hizmet protokolü ve meclis kararlarıyla büyükşehir belediyesi ilçe belediyesine ait yapım ve bakım işlerini destekleyebilir veya ortaklaşa üstlenebilir.',
          'Hayır, ancak Sayıştay izin verirse yapabilir.',
          'Evet, ancak yalnızca ilçenin nüfusu 10.000’in altındaysa yapabilir.',
          'Hayır, bunun için TBMM’den özel izin kanunu çıkarılması gerekir.',
        ],
        1,
        '5216 sayılı Kanun m.27 ve m.28 atfıyla uygulanan 5393 m.75 uyarınca büyükşehir belediyesi ile ilçe belediyeleri meclis kararlarına dayalı anlaşmalar ve ortak hizmet projeleri çerçevesinde yapım, bakım, onarım işlerini bedelli veya bedelsiz üstlenebilir, teknik ve mali destek sağlayabilirler.',
        '5216 s. K. m. 27, m. 28; 5393 s. K. m. 75'
      ),
      q(
        19,
        8,
        'İleri',
        'Olay: (H) Büyükşehir Belediyesine bağlı Su ve Kanalizasyon İdaresinin (SKİ) içme suyu arıtma tesisinde kullanılan arıtma pompaları ile tahsil ettiği su bedeli alacakları üzerine, İdareye iş yapan bir yüklenicinin kesinleşmiş alacağı için icra müdürlüğünce haciz konulmuştur.\n\n5216 sayılı Kanun m.28, 5393 m.15 ve 2560 sayılı Kanun m.20 çerçevesinde bu haczin hukuki geçerliliği nedir?',
        [
          'SKİ ayrı tüzel kişi olduğu için tüm malları ve su alacakları serbestçe haczedilebilir.',
          'Yalnızca büyükşehir belediye başkanının makam aracı haczedilebilir, pompalar haczedilir.',
          'Su ve Kanalizasyon İdareleri 2560 ve 5393 m.15 güvenceleri kapsamında kamu hizmeti yürüten bağlı kuruluşlar olduğundan, kamu hizmetinde fiilen kullanılan malları (arıtma pompaları vb.) ile kamu alacağı/proje tahsisli özel gelirleri haczedilemez; yalnızca kamu hizmetine tahsisli olmayan mallar üzerine işlem yapılabilir.',
          'SKİ borçlarından dolayı hiçbir mahkeme icra kararı veremez.',
          'Haciz yapılabilmesi için önce büyükşehir encümeni onay vermelidir.',
        ],
        2,
        '2560 sayılı Kanun kapsamındaki Su ve Kanalizasyon İdarelerinin kamu hizmetinde fiilen kullanılan su arıtma tesisleri, şebekeleri ve kamu alacağı/tahsisli proje gelirleri (5393 m.15 ve 2560 m.20 çerçevesinde) haczedilemez; haciz yalnızca kamu hizmetine fiilen tahsis edilmemiş malvarlığına yöneltilebilir.',
        '5216 s. K. m. 28; 5393 s. K. m. 15; 2560 s. K.'
      ),
      q(
        19,
        9,
        'İleri',
        '2560 sayılı Kanun m.12 uyarınca Su ve Kanalizasyon İdaresinin işlemlerini sürekli olarak denetlemek üzere Genel Kurul tarafından seçilen denetçilerin sayısı ve görev süresi aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          '1 denetçi – 5 yıl süreyle',
          '5 denetçi – 1 yıl süreyle',
          '3 denetçi – 4 yıl süreyle',
          'Genel Kurul tarafından kendi üyeleri veya dışarıdan uzmanlar arasından seçilen 2 denetçi – 2 yıl süreyle (ayrıca Sayıştay dış denetimi saklıdır)',
          'Denetçi seçilmez, yalnızca büyükşehir başkanının özel müfettişleri denetler',
        ],
        3,
        '2560 sayılı Kanun m.12 gereğince Su ve Kanalizasyon İdaresinin işlemlerini denetlemek üzere Genel Kurul (büyükşehir belediye meclisi) tarafından iki yıllık süre için iki denetçi seçilir; bunun yanında Sayıştayın dış denetimi ve merkezi idare denetimi de geçerlidir.',
        '2560 s. K. m. 12'
      ),
      q(
        19,
        10,
        'İleri',
        'Olay: (I) Büyükşehir Belediyesinde büyükşehir belediyesi m.7 uyarınca yeni kurulacak bir toplu taşıma terminalinin (otogar) yer seçimi ve inşaat ruhsatı süreçlerini yürütmektedir. İlçe belediyesi ise "otogar binasının kendi ilçe sınırlarında yapıldığı" gerekçesiyle ruhsat harcı ve işletme yetkisinin kendisine ait olduğunu iddia etmektedir.\n\n5216 sayılı Kanun m.7/l ve m.7/d uyarınca terminal kurma, işletme ve ruhsatlandırma yetkisi kime aittir?',
        [
          'İlçe belediyesine',
          'İl emniyet müdürlüğüne',
          'Ulaştırma Bölge Müdürlüğüne',
          'İlçe kaymakamlığına',
          'Yolcu ve yük terminalleri ile kapalı ve açık otoparklar yapmak, yaptırmak, işletmek, işlettirmek veya ruhsat vermek büyükşehir belediyesinin görevidir (ilçelerin kendi sınırları içinde mahalle ölçekli otopark yetkileri saklıdır).',
        ],
        4,
        '5216 sayılı Kanun m.7/l’de "Yolcu ve yük terminalleri, kapalı ve açık otoparklar yapmak, yaptırmak, işletmek, işlettirmek veya ruhsat vermek" açıkça büyükşehir belediyesinin görev ve yetkisi olarak sayılmıştır.',
        '5216 s. K. m. 7/l'
      ),
      q(
        19,
        11,
        'İleri',
        'Olay: (J) Büyükşehir Belediyesine bağlı Su ve Kanalizasyon İdaresi, il sınırları içindeki eski bir köyde (yeni mahallede) yıllardır kullanılan kaynak suyunun köylülerin sulama hakkını da etkilediği iddiasıyla ihtilaf yaşamıştır. İdare, içme suyu şebekesi kurarken tarımsal sulama suyu ile içme suyunu birbirinden ayırmak zorundadır.\n\n2560 sayılı Kanun m.2 ve 5216 sayılı Kanun birlikte değerlendirildiğinde bağlı su idaresinin asli görevi nedir?',
        [
          'Büyükşehir sınırları içinde içme, kullanma ve endüstri suyu sağlamak; atıksuların toplanması, uzaklaştırılması ve arıtılması ile bu amaçla tesisler kurup işletmek',
          'Yalnızca şehir merkezindeki parkları sulamak',
          'İlçedeki özel tarım sulama kooperatiflerinin tamamını tasfiye etmek',
          'Enerji santrali kurup elektrik dağıtımı yapmak',
          'Yalnızca fatura tahsilatı yapıp altyapıyı ilçe belediyesine bırakmak',
        ],
        0,
        '2560 sayılı Kanun m.2 uyarınca Su ve Kanalizasyon İdarelerinin asli kuruluş amacı, büyükşehir sınırları içinde içme, kullanma ve endüstri suyu temin etmek, dağıtmak ve atıksuların toplanarak arıtılması ile zararsız hâle getirilmesini sağlamaktır.',
        '5216 s. K. m. 7/r; 2560 s. K. m. 2'
      ),
      q(
        19,
        12,
        'Orta',
        '5216 sayılı Kanun m.27 uyarınca büyükşehir belediyesinin **ilçe belediyeleri arasındaki hizmet uyuşmazlıklarında** veya ilçe belediyelerine teknik destek verilmesinde nasıl bir rolü vardır?',
        [
          'Büyükşehir belediyesi ilçe belediyeleri arasındaki koordinasyonu sağlar ve hizmetlerin uyum içinde yürütülmesi için yönlendirici kararlar alabilir.',
          'Büyükşehir belediyesi uyuşmazlık hâlinde ilçe belediyesinin bütçesini iptal eder.',
          'Büyükşehir belediyesi bu konularda hiçbir yetkiye sahip değildir.',
          'Uyuşmazlıkların tamamını ilçe kaymakamı çözer.',
          'Büyükşehir başkanı ilçe meclis üyelerini görevden alır.',
        ],
        0,
        '5216 sayılı Kanun m.27 gereğince büyükşehir belediyesi, büyükşehir kapsamındaki belediyeler arasında hizmetlerin uyum ve bütünlük içinde yürütülmesi için koordinasyon sağlar ve yönlendirici-düzenleyici kararlar alabilir.',
        '5216 s. K. m. 27'
      ),
      q(
        19,
        13,
        'İleri',
        'Olay: (K) Büyükşehir Belediyesi, büyükşehir belediyesinin bağlı kuruluşu olan Ulaşım/EGO benzeri bir toplu taşıma idaresinin bütçe ve kesin hesabını görüşecektir.\n\n5216 sayılı Kanun m.25 ve bağlı kuruluş bütçe kuralları çerçevesinde bağlı kuruluşların bütçe onay mercii neresidir?',
        [
          'Bağlı kuruluşların kendi yönetim kurulları tek başına onaylar.',
          'Bağlı kuruluşların bütçe ve kesin hesapları büyükşehir belediye meclisi tarafından görüşülerek karara bağlanır.',
          'Bağlı kuruluş bütçeleri yalnızca ilçe belediye meclislerinde onaylanır.',
          'Bağlı kuruluş bütçelerini Hazine ve Maliye Bakanlığı onaylar.',
          'Bağlı kuruluşların bütçesi valilik onayıyla yürürlüğe girer.',
        ],
        1,
        '5216 sayılı Kanun ve bağlı kuruluş mevzuatı uyarınca büyükşehir belediyesine bağlı kuruluşların (Su ve Kanalizasyon İdaresi, EGO/İETT vb.) bütçe, kesin hesap ve tarife kararları büyükşehir belediye meclisi tarafından görüşülerek kabul edilir.',
        '5216 s. K. m. 12, m. 25'
      ),
      q(
        19,
        14,
        'İleri',
        'Olay: (L) Büyükşehir Belediyesinde büyükşehir belediye meclisi, bağlı kuruluş olan Su ve Kanalizasyon İdaresinin su fiyat tarifesinde konutlara maliyetinin altında sosyal tarife uygulanmasına karar vermiş; ancak Genel Müdür bu tarifeyi yönetim kurulu kararıyla uygulamayacağını bildirmiştir.\n\n2560 sayılı Kanun m.6 ve m.23 çerçevesinde Genel Müdür veya Yönetim Kurulunun Genel Kurul (Büyükşehir Meclisi) kararına karşı konumu nedir?',
        [
          'Genel Müdür meclis kararını tek başına iptal edebilir.',
          'Yönetim kurulu her zaman genel kurul kararını değiştirebilir.',
          'Genel Kurul İdarenin en üst karar organı olup su tarifelerini belirleme yetkisi Genel Kurula aittir; yürütme organı olan Yönetim Kurulu ve Genel Müdür Genel Kurulun kesinleşen tarife kararını uygulamakla yükümlüdür (hukuka aykırılık iddiası yargıya taşınabilir).',
          'Tarifeleri yalnızca kaymakam belirleyebilir.',
          'Tarife kararları Cumhurbaşkanı imzasıyla kesinleşir.',
        ],
        2,
        '2560 sayılı Kanun m.6 ve m.23 uyarınca su satış ve atıksu tarifelerini belirleme yetkisi Genel Kurula (büyükşehir belediye meclisine) aittir; Genel Müdür ve Yönetim Kurulu yürütme organı sıfatıyla Genel Kurul kararlarını uygulamakla görevlidir.',
        '2560 s. K. m. 6, m. 23'
      ),
      q(
        19,
        15,
        'İleri',
        'Olay: (M) Büyükşehir Belediyesi sınırları içindeki iki komşu büyükşehir ilçesi olan (X) ve (Y) İlçelerinin sınırında bulunan bir derenin taşkın ıslahı ve dere yatağı çevresindeki park düzenlemesinin hangi belediyece yapılacağı hususunda tereddüt doğmuştur.\n\n5216 sayılı Kanun m.7/i, m.7/m ve m.27 uyarınca büyükşehir içindeki birden fazla ilçeyi ilgilendiren ve büyükşehir ölçeğindeki hizmetlerin yürütülmesi nasıl çözülür?',
        [
          'Her iki ilçe de hizmeti reddederse iş valiliğe kalır.',
          'Büyükşehir kapsamındaki belediyeler arasında hizmetlerin bütünlük ve uyum içinde yürütülmesi amacıyla büyükşehir belediyesi koordinasyon ve müdahale yetkisine sahip olduğu gibi, dere ıslahında Devlet Su İşleri ile koordinasyon hâlinde büyükşehir ölçekli altyapı ve yeşil alan görevlerini büyükşehir belediyesi üstlenebilir.',
          'Dere ıslahını her ilçede mahalle muhtarlıkları yapar.',
          'İlçe sınırındaki dere üzerinde hiç kimse çalışma yapamaz.',
          'Bu görev yalnızca Ticaret Bakanlığına aittir.',
        ],
        1,
        '5216 sayılı Kanun m.7/m, m.7/r ve m.27 gereğince birden çok ilçeyi kapsayan, büyükşehir ölçeğindeki altyapı, yeşil alan/bölge parkı ve taşkın koruma koordinasyonu büyükşehir belediyesi (ve su/kanalizasyon idaresi ile DSİ koordinasyonu) tarafından yürütülür.',
        '5216 s. K. m. 7, m. 27'
      ),
      q(
        19,
        16,
        'İleri',
        '5216 sayılı Kanun m.7’de büyükşehir belediyesinin **sağlık merkezleri, hastaneler, gezici sağlık üniteleri** ve yetişkinler-gençler-engelliler-kadınlar-çocuklar için sosyal tesisler kurma ve işletme yetkisi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Büyükşehir belediyeleri sağlık ve sosyal hizmet tesisi kuramaz.',
          'Sosyal tesisleri yalnızca ilçe belediyeleri kurar, büyükşehir kuramaz.',
          'Büyükşehir belediyeleri yalnızca yaşlı bakım evi kurabilir, sağlık tesisi açamaz.',
          'Büyükşehir belediyeleri görev alanı çerçevesinde sağlık merkezleri, hastaneler, gezici sağlık üniteleri ile her türlü sosyal ve kültürel hizmetleri, engelli, kadın, gençlik ve yaşlı hizmet merkezlerini kurabilir ve işletebilir.',
          'Bu tesislerin tümü yalnızca özel şirketlerce kurulabilir.',
        ],
        3,
        '5216 sayılı Kanun m.7/v uyarınca sağlık merkezleri, hastaneler, gezici sağlık üniteleri ile yetişkinler, yaşlılar, engelliler, kadınlar, gençler ve çocuklara yönelik her türlü sosyal ve kültürel hizmetleri yürütmek, geliştirmek ve bu amaçla sosyal tesisler kurmak büyükşehir belediyesinin (ve ilçe belediyelerinin) görevleri arasında sayılmıştır.',
        '5216 s. K. m. 7/v'
      ),
      q(
        19,
        17,
        'Orta',
        'Olay: (N) Büyükşehir Belediyesinde büyükşehir belediye başkanının teklifiyle bağlı kuruluş olan Su ve Kanalizasyon İdaresinin Yönetim Kurulunun kararlarından birinin büyükşehir meclisine sunulup sunulmayacağı tartışılmaktadır.\n\n2560 sayılı Kanun’a göre aşağıdakilerden hangisi Yönetim Kurulunca doğrudan kesinleştirilemeyip Genel Kurul (Büyükşehir Belediye Meclisi) onayına sunulması gereken işlemlerdendir?',
        [
          'Su ve Kanalizasyon İdaresinin bütçesi, kesin hesabı, kadro cetvelleri ve su/atıksu ücret tarifeleri',
          'Günlük arıza onarım ekip listesi',
          'Kurum araçlarının akaryakıt alım fişleri',
          'Personelin yıllık izin çizelgesi',
          'Haftalık sayaç okuma güzergâh planı',
        ],
        0,
        '2560 sayılı Kanun m.6 uyarınca Su ve Kanalizasyon İdaresinin bütçesini, kesin hesabını, kadro düzenlemelerini, yıllık iş programlarını ve su satış-atıksu tarifelerini inceleyip karara bağlamak Genel Kurulun (büyükşehir belediye meclisinin) görevidir.',
        '2560 s. K. m. 6'
      ),
      q(
        19,
        18,
        'İleri',
        'Olay: (O) Büyükşehir Belediyesinde il sınırları içindeki büyük bir afet (deprem) sırasında büyükşehir belediyesi ilçe belediyelerinin araç ve ekiplerini acil yardım kapsamında koordine etmek istemektedir.\n\n5216 sayılı Kanun m.7/u ve m.27 uyarınca büyükşehir belediyesinin afet ve acil yardım koordinasyon yetkisi nedir?',
        [
          'İlçe belediyeleri afet sırasında kendi başına bağımsız hareket eder, büyükşehirle koordinasyon kurmaz.',
          'Büyükşehir düzeyinde afet planlaması yapmak, itfaiye ve acil yardım hizmetlerini yürütmek büyükşehir belediyesinin görevidir; büyükşehir belediyesi m.27 uyarınca ilçe belediyeleri arasında koordinasyonu sağlar (AFAD ve valilik afet yönetim planlarıyla entegre biçimde).',
          'Afetlerde büyükşehir belediyesinin hiçbir görevi yoktur.',
          'Büyükşehir yalnızca il merkezindeki itfaiyeyi yönetir.',
          'İlçe belediye başkanları afet sırasında büyükşehir encümenini feshedebilir.',
        ],
        1,
        '5216 sayılı Kanun m.7/u uyarınca büyükşehir düzeyinde afet planlaması, itfaiye ve acil yardım hizmetleri büyükşehir belediyesinin görevidir; ayrıca m.27 ve 5393 m.53 gereği ilçe belediyeleri ve merkezi afet birimleriyle (AFAD/Valilik) koordinasyon sağlanır.',
        '5216 s. K. m. 7/u, m. 27; 5393 s. K. m. 53'
      ),
      q(
        19,
        19,
        'İleri',
        'Olay: (P) Büyükşehir Belediyesinde büyükşehir belediye meclisi, bağlı kuruluş olan Su ve Kanalizasyon İdaresinin kendi özel bütçesiyle kurduğu su arıtma tesisinin mülkiyetini tek taraflı bir meclis kararıyla ve bedelsiz olarak büyükşehir belediyesinin özel şirketine devretmiştir.\n\n5216 sayılı Kanun m.3, m.26 ve 2560 sayılı Kanun açısından bu işlemin hukuki geçerliliği nedir?',
        [
          'Su ve Kanalizasyon İdaresi ayrı kamu tüzel kişiliğine ve malvarlığına sahip bağlı kuruluş olduğundan, kamu hizmetine tahsisli su arıtma tesisinin büyükşehir şirketine tek taraflı devri hem kamu malı rejimine hem 2560/5216 sayılı Kanun hükümlerine aykırıdır.',
          'Büyükşehir meclisi bağlı kuruluşun tüm tesislerini şirketlere bedelsiz verebilir.',
          'İşlem encümen onaylarsa hukuken sağlamdır.',
          'Bağlı kuruluşların ayrı mülkiyet hakkı yoktur.',
          'Su tesisleri her yıl şirketlere ihalesiz devredilebilir.',
        ],
        0,
        'Su ve Kanalizasyon İdareleri ayrı kamu tüzel kişisi olup malvarlıkları ve kamu hizmetine tahsisli tesisleri kendi tüzel kişilikleri adına kayıtlıdır. Ayrıca su ve kanalizasyon gibi tekel niteliğindeki asli altyapı tesislerinin amacı dışında belediye şirketine devri 2560 ve 5216 sayılı Kanunlarla bağdaşmaz.',
        '5216 s. K. m. 3, m. 26; 2560 s. K.'
      ),
      q(
        19,
        20,
        'İleri',
        '5216 sayılı Kanun m.7 ve m.28 birlikte değerlendirildiğinde büyükşehir belediyesi sınırları içinde **büyükşehir belediyesi ile bağlı kuruluşların** yurt dışı kardeş kent ilişkileri ve uluslararası teşekküllere üyeliğinde tabi oldukları esas aşağıdakilerden hangisidir?',
        [
          'Büyükşehir belediyeleri yurt dışı kardeş kent kuramaz.',
          'Yalnızca ilçe belediyeleri yurt dışı ilişkisi kurabilir.',
          'Büyükşehir belediyesi doğrudan Dışişleri Bakanına danışmadan antlaşma imzalar.',
          '5216 m.28 atfıyla 5393 m.74 hükümleri uygulanır: büyükşehir belediye meclisinin kararı ve ilgili Bakanlığın (Çevre, Şehircilik ve İklim Değişikliği Bakanlığı) izniyle Türkiye’nin dış politikasına ve uluslararası anlaşmalara uygun olarak yurt dışı ilişkiler ve kardeş kent protokolleri kurulabilir.',
          'Bu yetki büyükşehir encümenine aittir.',
        ],
        3,
        '5216 sayılı Kanun’da yurt dışı ilişkiler ayrıca düzenlenmediğinden m.28 yollamasıyla 5393 sayılı Kanun m.74 uygulanır: belediye meclisi kararı ve ilgili Bakanlığın izniyle kardeş kent ilişkisi ve uluslararası üyelik mümkündür.',
        '5216 s. K. m. 28; 5393 s. K. m. 74'
      ),
    ],
  },
  {
    id: 'kanun-5216-test-20',
    testNumber: 20,
    title: 'Test 20 · 5216 Sayılı Kanun İleri Düzey Karma Olay Analizleri',
    articleRange: 'Karma Sentez (m. 1–29 & Ek m. 3)',
    focusSummary:
      '750.000 nüfus şartı, nazım-uygulama plan süreleri, 11 üyeli encümen, 7 gün iade, 5-9 kişilik komisyonlar, genel sekreter atama, danışman kotaları, büfe-otopark şirket devri, 1,5 kat borç sınırı ve kırsal mahalle muafiyetlerini birleştiren tam kapsamlı Kaymakamlık karma olayları.',
    durationMinutes: 25,
    questions: [
      q(
        20,
        1,
        'İleri',
        'Olay: Nüfusu 2.300.000 olan (A) Büyükşehir Belediyesinde: (I) Büyükşehir Belediye Başkanı encümen toplantısına katılamamış ve toplantıya genel sekreter yerine meclisten seçilen en kıdemli üye başkanlık etmiştir; (II) Başkan, 8 yeni başkan danışmanı görevlendirmiştir; (III) Belediyenin genel sekreteri ise belediye encümeni kararıyla atanmıştır.\n\n5216 sayılı Kanun m.16, m.20 ve m.22 hükümleri karşısında bu üç işlemden hangileri Kanun’a uygundur?',
        [
          'I ve III hukuka aykırıdır; yalnızca II (nüfusu 2 milyonu aşan büyükşehirde 8 danışman görevlendirilmesi) 5216 m.20’deki azami 10 danışman sınırının içinde kaldığı için Kanun’a uygundur.',
          'Üçü de tamamen Kanun’a uygundur.',
          'Yalnızca I uygundur; II ve III aykırıdır.',
          'Yalnızca III uygundur; I ve II aykırıdır.',
          'Üçü de Kanun’a aykırıdır.',
        ],
        0,
        '(I) 5216 m.16 gereği büyükşehir encümenine başkanın yokluğunda **genel sekreter** başkanlık eder; meclis üyesi başkanlık edemez (aykırı). (II) m.20 gereği nüfusu 2 milyonu aşan büyükşehirlerde en fazla **10 danışman** görevlendirilebilir; 8 danışman hukuka uygundur. (III) m.22 gereği genel sekreter encümen kararıyla değil, başkanın teklifi üzerine ilgili Bakan tarafından atanır (aykırı).',
        '5216 s. K. m. 16, m. 20, m. 22'
      ),
      q(
        20,
        2,
        'İleri',
        'Olay: (B) Büyükşehir Belediyesinde büyükşehir belediye meclisi 1/5.000 nazım imar planını 15 Mart 2024’te onaylamış; ancak ilçe belediyesi Nisan 2025’e kadar (1 yıl geçmesine rağmen) 1/1.000 uygulama imar planını yapmamıştır. Bunun üzerine büyükşehir belediyesi ilçe yerine uygulama imar planını bizzat yapmış ve meclisinde kabul etmiştir. Aynı ay büyükşehir belediye başkanı da başka bir büyükşehir meclisi kararını 6 gün içinde meclise iade etmiştir.\n\n5216 sayılı Kanun m.7/b ve m.14 uyarınca bu işlemler hakkında hangisi doğrudur?',
        [
          'Büyükşehir ancak 2 yıl bekledikten sonra uygulama planını yapabilir; başkanın iade süresi de 5 gündür.',
          'Her iki işlem de Kanun’a uygundur: nazım imar planının yürürlüğe girmesinden itibaren 1 yıl içinde ilçe belediyesince yapılmayan uygulama imar planını büyükşehir belediyesi yapabilir (m.7/b) ve büyükşehir başkanı hukuka aykırı gördüğü meclis kararını 7 gün içinde meclise iade edebilir (m.14).',
          'Büyükşehir hiçbir durumda ilçe uygulama imar planını yapamaz.',
          'İade süresi 3 gün olduğundan başkanın 6. gündeki iadesi geçersizdir.',
          'Uygulama imar planı yetkisi yalnızca Çevre İl Müdürlüğüne aittir.',
        ],
        1,
        '5216 sayılı Kanun m.7/b gereği nazım imar planının yürürlüğe girmesinden itibaren 1 yıl içinde uygulama imar planını yapmayan ilçe belediyesinin yerine büyükşehir belediyesi planı yapmaya yetkilidir. Ayrıca m.14 gereği büyükşehir belediye başkanının meclis kararlarını iade süresi 7 gündür (6. gün süresindedir).',
        '5216 s. K. m. 7/b, m. 14'
      ),
      q(
        20,
        3,
        'İleri',
        'Olay: (C) Büyükşehir Belediyesi sınırları içindeki (D) İlçesinde yaşayan bir yatırımcı 1. sınıf gayrisıhhi müessese niteliğinde bir dökümhane açmak istemektedir. Aynı gün (D) İlçe Belediyesi de kırsal özellik taşıyan (K) Mahallesinin "kırsal mahalle" ilan edilmesini kendi ilçe meclisinde kabul etmiş ve büyükşehire sormaksızın bu mahalledeki konutların emlak vergisini sıfırlamıştır.\n\n5216 sayılı Kanun m.7/d ve Ek m.3 açısından değerlendirme aşağıdakilerden hangisidir?',
        [
          'Dökümhaneye ilçe belediyesi ruhsat verir; kırsal mahalle kararı ise ilçe meclisiyle kesinleşir.',
          'Her iki konuda da yetki yalnızca ilçe kaymakamındadır.',
          '1. sınıf gayrisıhhi müesseselere ruhsat verme yetkisi büyükşehir belediyesine aittir (m.7/d); ayrıca kırsal mahalle tespiti yalnızca ilçe belediye meclisinin kararıyla yürürlüğe girmez, teklifin büyükşehir belediye meclisince en geç 90 gün içinde karara bağlanması zorunludur (Ek m.3).',
          'Dökümhaneye büyükşehir ruhsat verir, ancak kırsal mahalle kararını ilçe encümeni tek başına kesinleştirir.',
          'Kırsal mahallede konutlar emlak vergisinden muaf değildir.',
        ],
        2,
        '5216 m.7/d gereği 1. sınıf GSM ruhsatları büyükşehir belediyesince verilir. Ek m.3 gereği ise ilçe meclisinin kırsal mahalle kararı yalnızca teklif niteliğindedir; büyükşehir belediye meclisi 90 gün içinde kabul kararı almadıkça statü doğmaz ve vergi muafiyeti uygulanamaz.',
        '5216 s. K. m. 7/d, Ek m. 3'
      ),
      q(
        20,
        4,
        'İleri',
        'Olay: (E) Büyükşehir Belediyesinde büyükşehir belediye meclisi 7 üyeli bir "Tarım ve Kırsal Kalkınma İhtisas Komisyonu" kurmuş ve komisyona havale edilen bir destekleme dosyasını komisyon 10 iş günü geçmesine rağmen meclise sunmamıştır. Aynı toplantıda ilçe belediyelerinden gelen bir ilçe bütçesi de görüşülmüştür.\n\n5216 sayılı Kanun m.15 ve m.25 çerçevesinde bu süreçlerle ilgili aşağıdakilerden hangisi yanlıştır?',
        [
          '5216 m.15 uyarınca ihtisas komisyonları 5 ila 9 üyeden kurulabildiğinden 7 üyeli komisyon üye sayısı bakımından Kanun’a uygundur.',
          '10 iş günü içinde raporu sunulmayan komisyon işi, meclis başkanınca doğrudan meclis gündemine alınır.',
          'Büyükşehir belediye meclisi zorunlu komisyonlar dışında da ihtisas komisyonu kurabilir.',
          '5216 m.15’te komisyonların en fazla 5 üyeden oluşabileceği düzenlendiğinden 7 üyeli komisyon kanuna aykırıdır; ayrıca ilçe bütçeleri büyükşehir meclisine hiç gönderilmez.',
          'İlçe belediye bütçeleri büyükşehir belediye meclisinde incelenerek aynen veya değiştirilerek kabul edilir.',
        ],
        3,
        '5393 m.24’teki 3–5 üye sınırı il/ilçe belediyeleri içindir; 5216 m.15’te ise büyükşehir belediye meclisi ihtisas komisyonlarının **en az 5, en fazla 9 kişiden** oluşacağı düzenlenmiştir. Ayrıca 5216 m.25 gereği ilçe bütçeleri büyükşehir meclisince incelenip kabul edilir. Bu nedenle D seçeneği yanlıştır.',
        '5216 s. K. m. 15, m. 25'
      ),
      q(
        20,
        5,
        'İleri',
        'Olay: (F) Büyükşehir Belediyesinde büyükşehir belediyesi tarafından yaptırılan büyük bir kent parkının içindeki çay bahçesi, büyükşehir meclisi kararıyla büyükşehir şirketine ihalesiz devredilmiş; belediye şirketi de bu çay bahçesini 2886 sayılı Devlet İhale Kanunu’na göre ihale yaparak 3 yıllığına üçüncü bir özel şirkete kiralamıştır. Parkın bulunduğu ilçenin belediye zabıtası ise çay bahçesinin çalışma ruhsatını iptal etmeye çalışmıştır.\n\n5216 sayılı Kanun m.7/d ve m.26 açısından bu işlemlerin değerlendirilmesi nedir?',
        [
          'Belediye şirketine ihalesiz devir hukuka aykırıdır.',
          'Şirketin üçüncü kişiye 2886’ya göre ihale yapması gerekmezdi.',
          'Büyükşehir parkındaki işyerine ilçe belediyesi ruhsat verir ve iptal eder.',
          'Çay bahçeleri 5216 m.26 kapsamına hiç girmez.',
          'Büyükşehir belediyesinin meclis kararıyla kendi şirketine ihalesiz işletme devretmesi ve şirketin üçüncü kişiye 2886 sayılı Kanuna uyarak kiralaması m.26’ya tamamen uygundur; ayrıca büyükşehir belediyesince yapılan veya işletilen alanlardaki işyerlerinin ruhsat ve denetimi m.7/d uyarınca büyükşehir belediyesine ait olduğundan ilçe zabıtasının ruhsat iptal girişimi yetkisizdir.',
        ],
        4,
        'Bu olay m.7/d ve m.26’nın ikili testidir: (1) m.26 gereği çay bahçesi büyükşehir meclisi kararıyla belediye şirketine ihalesiz devredilebilir; şirketin üçüncü kişiye devri 2886 sayılı Kanuna tabidir (olayda uyulmuş). (2) m.7/d gereği büyükşehir belediyesinin yaptığı/işlettiği alanlardaki işyerlerinin ruhsatı ve denetimi büyükşehir belediyesine aittir; ilçe zabıtası ruhsat iptal edemez.',
        '5216 s. K. m. 7/d, m. 26'
      ),
      q(
        20,
        6,
        'İleri',
        'Olay: Nüfusu 3.400.000 olan (G) Büyükşehir Belediyesinde genel sekreter yardımcısı sayısı 4’e çıkarılmış, büyükşehir belediye başkanı ayrıca 2 yeni daire başkanlığını başkanlık onayıyla kurmuştur. Öte yandan ilçe belediye başkanı büyükşehir belediye meclisine katılmak yerine meclis üyesi olmayan özel kalem müdürünü oy kullanmaya göndermiştir.\n\n5216 sayılı Kanun m.12 ve m.21’e göre bu üç durumdan hangisi Kanun’a uygundur?',
        [
          'Nüfusu 3 milyonun üzerinde olan büyükşehirlerde en fazla 5 genel sekreter yardımcısı atanabildiğinden 4 yardımcı görevlendirilmesi Kanun’a uygundur; buna karşılık yeni daire başkanlıkları meclis kararı olmadan başkanlık onayıyla kurulamaz ve ilçe belediye başkanı yerine özel kalem müdürü mecliste oy kullanamaz.',
          'Üç işlem de Kanun’a uygundur.',
          'Yalnızca daire başkanlığı kurulması uygundur.',
          'Nüfusu 3 milyonu aşsa da en fazla 3 genel sekreter yardımcısı atanabilir.',
          'Özel kalem müdürü ilçe başkanının yerine mecliste oy kullanabilir.',
        ],
        0,
        '5216 m.21 uyarınca nüfusu 3 milyonu aşan büyükşehirlerde en fazla 5 genel sekreter yardımcısı atanabilir (4 yardımcı uygundur); ancak birimlerin kurulması **büyükşehir belediye meclisinin kararıyla** olur ve meclis üyeliği/doğal üyelik şahsi olduğundan memur olan özel kalem müdürü büyükşehir meclisinde oy kullanamaz.',
        '5216 s. K. m. 12, m. 21'
      ),
      q(
        20,
        7,
        'İleri',
        'Olay: (H) Büyükşehir Belediyesinde UKOME, merkezdeki iki ana caddeyi kapsayan yeni bir minibüs güzergâhı belirlemiş; ancak karar henüz büyükşehir belediye başkanınca onaylanmadan ilgili oda tarafından uygulamaya konulmuştur. Aynı dönemde AYKOME de elektrik şirketinin ortak kazı programına dâhil edilmesine karar vermiştir.\n\n5216 sayılı Kanun m.8 ve m.9 hükümleri açısından hangisi doğrudur?',
        [
          'UKOME kararları alındığı anda büyükşehir başkanı onaylamasa bile yürürlüğe girer.',
          'UKOME kararları ancak büyükşehir belediye başkanının onayı ile yürürlüğe girdiğinden onaysız uygulama hukuka aykırıdır; AYKOME ise kamu ve özel altyapı kuruluşlarının programlarını ortak kazı programı hâlinde koordine etme yetkisine sahiptir.',
          'Elektrik şirketleri özel kuruluş olduğu için AYKOME programına katılamaz.',
          'UKOME kararlarını il valisi onaylar.',
          'Minibüs güzergâhlarını yalnızca ilçe encümeni belirler.',
        ],
        1,
        '5216 m.9 gereği UKOME kararlarının yürürlük şartı **büyükşehir belediye başkanının onayı**dır. m.8 gereği ise AYKOME, büyükşehir içindeki altyapı hizmeti yürüten hem kamu kurumları hem özel kuruluşların yatırım programlarını koordine eder.',
        '5216 s. K. m. 8, m. 9'
      ),
      q(
        20,
        8,
        'İleri',
        'Olay: (I) Büyükşehir Belediyesinde kırsal mahalle statüsü verilen (M) Mahallesinde: (1) Bir vatandaşın kendi oturduğu evi; (2) Aynı mahallede bulunan ve turistik restoran olarak işletilen bir bina; (3) Yeni yapılan bir konut için ödenmesi gereken bina inşaat harcı için belediye mali hizmetler birimi ödeme emri çıkarmıştır.\n\n5216 sayılı Kanun Ek m.3 çerçevesinde bu üç kalem için doğru uygulama sırasıyla nasıldır?',
        [
          'Üçü de tam tahsil edilir.',
          'Üçü de tamamen muaftır.',
          'Oturulan meskenin emlak vergisi ile yeni konutun bina inşaat harcı tamamen muaftır; turistik restoran binasının emlak vergisi ise %50 indirimli olarak uygulanır.',
          'Meskende %50 indirim, restoranda tam vergi, bina inşaat harcında %50 indirim uygulanır.',
          'Yalnızca restoranda tam muafiyet vardır.',
        ],
        2,
        '5216 sayılı Kanun Ek m.3/3 uyarınca kırsal mahallede: mesken amaçlı kullanılan binalar emlak vergisinden **muaf**, ticari/sınai/turistik amaçlı binalar emlak vergisinden **%50 indirimli**, 2464 sayılı Kanun uyarınca alınan bina inşaat harcı ile imar harçları ise tamamen **muaftır**.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        20,
        9,
        'İleri',
        'Olay: (J) Büyükşehir Belediyesi, su faturaları üzerinden bağlı su idaresince tahsil edilen çevre temizlik vergisinin tamamını kendi bütçesinde tutmuştur. Ayrıca 2. sınıf gayrisıhhi müessese olan bir mermer atölyesine de büyükşehir belediye zabıtası tarafından işyeri açma ruhsatı kesilmiştir.\n\n5216 sayılı Kanun m.7/3-c ve m.23/h açısından ilçe belediyesi hangi haklı itirazları ileri sürebilir?',
        [
          'Çevre temizlik vergisinin tamamı büyükşehire aittir; mermer atölyesine de büyükşehir ruhsat verir.',
          'Çevre temizlik vergisinin %50’si ilçenindir; mermer atölyesi 1. sınıf GSM sayılır.',
          'İlçe belediyesinin bu iki konuda da hiçbir yetkisi veya pay hakkı yoktur.',
          'Su idaresince tahsil edilen çevre temizlik vergisinin %80’i ilgili ilçe belediyesine aittir (yalnızca %20’si büyükşehirindir); ayrıca 2. ve 3. sınıf GSM’leri ruhsatlandırma yetkisi ilçe belediyesine aittir.',
          'Çevre temizlik vergisi il özel idaresine ödenir.',
        ],
        3,
        '5216 m.23/h ile 2464 mük. m.44 gereği tahsil edilen çevre temizlik vergisinin %80’i ilçe belediyesinin, %20’si büyükşehir belediyesinindir. Ayrıca 5216 m.7/3-c uyarınca 2. ve 3. sınıf GSM’leri ruhsatlandırma yetkisi ilçe belediyesindedir.',
        '5216 s. K. m. 7/3-c, m. 23/h'
      ),
      q(
        20,
        10,
        'İleri',
        'Olay: (K) İlinde toplam nüfus 780.000’e ulaşmış; il belediye meclisi üye tam sayısının dörtte üç çoğunluğuyla "ilimizin büyükşehir belediyesine dönüştürülmesine" karar verip valilik aracılığıyla Resmi Gazete’ye göndermiştir. Aynı ilde büyükşehir kurulursa il genel meclisinin akıbeti de tartışılmaktadır.\n\n5216 sayılı Kanun m.4–5 ve 6360 sayılı Kanun rejimi birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?',
        [
          'Meclisin 3/4 kararıyla büyükşehir statüsü doğar; il genel meclisi de kırsalda çalışmaya devam eder.',
          'Cumhurbaşkanı onayıyla büyükşehir kurulur; il özel idaresi korunur.',
          'Yalnızca Valilik onayı yeterlidir.',
          '750.000 nüfus şartı değil 1.000.000 şartı vardır.',
          '750.000 nüfusu aşan ilin büyükşehir belediyesine dönüştürülmesi meclis kararıyla değil ancak kanunla mümkündür (m.4); büyükşehir kurulan illerde sınır il mülki sınırı olacağından il özel idaresi ve il genel meclisi de kaldırılır.',
        ],
        4,
        '5216 sayılı Kanun m.4 gereği toplam nüfusu 750.000’den fazla olan iller ancak **kanunla** büyükşehir belediyesine dönüştürülebilir. Ayrıca 5216 m.5 ile 6360 sayılı Kanun sistematiği uyarınca büyükşehir belediyesi kurulan illerde büyükşehir sınırı il mülki sınırı olduğu için il özel idareleri ve organları kaldırılır.',
        '5216 s. K. m. 4, m. 5; 6360 s. K.'
      ),
      q(
        20,
        11,
        'İleri',
        'Olay: (L) Büyükşehir Belediyesinde büyükşehir belediye meclisi, her ayın **ilk haftası** olağan toplanmaya başlamış ve meclis ihtisas komisyonlarına da 4’er üye seçmiştir. Ayrıca bütçe görüşmelerini 24 gün sürdürmüştür.\n\n5216 sayılı Kanun m.13 ve m.15 uyarınca bu uygulamalarda kaç adet açık kanun aykırılığı vardır?',
        [
          'Üç aykırılık birden vardır: büyükşehir meclisi her ayın ikinci haftası toplanır (m.13), bütçe toplantısı en çok 20 gün sürer (m.13) ve ihtisas komisyonları en az 5 en fazla 9 kişiden oluşur (m.15).',
          'Yalnızca bütçe süresi aykırıdır; diğer ikisi 5393’e uygun olduğu için geçerlidir.',
          'Hiçbir aykırılık yoktur; tümü 5393’le aynıdır.',
          'Yalnızca komisyon sayısı aykırıdır; komisyonlar 3 kişiden oluşur.',
          'Büyükşehir meclisi bütçe görüşmesini 45 gün sürdürebilir.',
        ],
        0,
        '5216 sayılı Kanun 5393’ten farklı olarak şu üç kuralı özel düzenlemiştir: (1) Büyükşehir meclisi her ayın **ikinci haftası** toplanır (m.13); (2) Bütçe toplantısı en çok **20 gün** sürer (m.13); (3) İhtisas komisyonları en az **5**, en fazla **9** üyeden oluşur (m.15). Üçü de ihlal edilmiştir.',
        '5216 s. K. m. 13, m. 15'
      ),
      q(
        20,
        12,
        'İleri',
        'Olay: (M) Büyükşehir Belediyesi, ilçelerinden biri olan (N) İlçe Belediyesinin imar uygulamasında ruhsata aykırı bir kat ilavesi olduğunu denetim sırasında tespit edip 15 Mart’ta 3 ay içinde aykırılığı gidermesi için süre vermiş; ilçe belediyesi ise 20 Haziran’a kadar hiçbir işlem yapmamıştır.\n\n5216 sayılı Kanun m.11’e göre büyükşehir belediyesinin bu aşamada yapabileceği işlem ve mali sonuç nedir?',
        [
          'Büyükşehir belediyesi yalnızca Danıştaya ihbarda bulunabilir.',
          'Verilen 3 aylık sürede aykırılık giderilmediğinden büyükşehir belediyesi aykırılığı kendisi gidermeye (yıkım dâhil müdahaleye) yetkilidir ve yaptığı harcamaları ilçe belediyesinden tahsil eder.',
          'Büyükşehir belediyesi ilçe belediye başkanını görevden alır.',
          'Büyükşehir belediyesi yeni bir 6 aylık süre daha vermek zorundadır.',
          'Masrafları ilçe kaymakamlığı öder.',
        ],
        1,
        '5216 sayılı Kanun m.11 uyarınca büyükşehir belediyesinin verdiği en çok 3 aylık süre içinde imar eksiklik ve aykırılıkları ilçe belediyesince giderilmezse büyükşehir belediyesi bunları bizzat gidermeye yetkilidir ve oluşan masrafı ilçe belediyesinden tahsil eder.',
        '5216 s. K. m. 11'
      ),
      q(
        20,
        13,
        'İleri',
        'Olay: (N) Büyükşehir Belediyesinde büyükşehir belediye meclisinin kesinleşen bir kararı 4. günde valiliğe gönderilmiştir. Ancak büyükşehir belediye başkanı aynı gün kararın hukuka aykırı olduğunu düşünerek kararı meclise geri iade etmek istemektedir.\n\n5216 sayılı Kanun m.14 çerçevesinde bu süreçle ilgili hukuki değerlendirme nedir?',
        [
          'Karar bir kez kesinleşip valiliğe gönderildikten sonra yeniden görüşülmek üzere meclise iade edilebilir.',
          'Başkan 15 gün içinde her zaman iade edebilir.',
          'Başkanın iade yetkisi karar kesinleşmeden önce ve kararın alınmasından itibaren 7 gün içinde kullanılır; kesinleşerek valiliğe gönderilmiş olan karara karşı artık iade yolu değil, şartları varsa idari yargı yolu (veya yeni bir meclis kararı) söz konusu olur.',
          'Vali iade etmedikçe başkan hiçbir zaman iade edemez.',
          'Mülki idare amirine gönderilen karar 30 gün sonra yürürlüğe girer.',
        ],
        2,
        '5216 m.14 uyarınca büyükşehir belediye başkanı hukuka aykırı gördüğü kararı **kesinleşmeden önce** 7 gün içinde meclise iade edebilir; iade edilmeyip kesinleşen karar en geç 7 gün içinde valiliğe gönderildiğinde artık kesinleşme aşaması tamamlanmış olur.',
        '5216 s. K. m. 14'
      ),
      q(
        20,
        14,
        'İleri',
        'Olay: (O) Büyükşehir Belediyesinde katı atıkların sokaktan toplanması ihalesini büyükşehir belediyesi yapmış, aktarma istasyonundan düzenli depolama tesisine taşınması ve bertaraf işini ise (P) İlçe Belediyesine bırakmıştır. Ayrıca (O) Büyükşehir Belediyesi il sınırlarındaki ilçe mezbahalarını ve hallerini kapatıp büyükşehir bünyesinde toplamıştır.\n\n5216 sayılı Kanun m.7 bakımından değerlendirme aşağıdakilerden hangisidir?',
        [
          'Her iki işlem de 5216 m.7’ye uygundur.',
          'Katı atık toplama büyükşehirin, mezbaha kurma ilçenin görevidir.',
          'Hem katı atık bertarafı hem haller tamamen ilçe belediyesine aittir.',
          'Katı atıkları kaynakta toplama ve aktarma istasyonuna kadar taşıma işi ilçe belediyesinin, depolama ve bertaraf tesisi ise büyükşehir belediyesinin görevidir (bu paylaşım tersine uygulanmış olup m.7’ye aykırıdır); buna karşılık toptancı halleri ve mezbahalar büyükşehir belediyesinin görev alanında yer alır.',
          'Katı atık bertarafını yalnızca YİKOB yapabilir.',
        ],
        3,
        '5216 m.7/i ve m.7/3-b’ye göre katı atıkların toplanıp aktarma istasyonuna taşınması **ilçe belediyesinin**, bertaraf ve düzenli depolama tesisleri ise **büyükşehir belediyesinin** görevidir. m.7/t uyarınca her çeşit toptancı halleri ve mezbahalar yapmak/işletmek ise büyükşehir belediyesinin görevidir.',
        '5216 s. K. m. 7'
      ),
      q(
        20,
        15,
        'İleri',
        'Olay: (P) Büyükşehir Belediyesine bağlı Su ve Kanalizasyon İdaresinin yıllık bütçesi ile bir ilçe belediyesinin bütçesi aynı Kasım ayı içinde büyükşehir belediye meclisinde görüşülmektedir. İlçe belediyesi memurlarının %40 personel gideri oranına tabi olduğunu iddia ederek büyükşehir onayına sunulmasına itiraz etmiştir.\n\n5216 sayılı Kanun m.22, m.25, m.28 ve 5393 m.49 çerçevesinde hangisi doğrudur?',
        [
          'Bağlı kuruluş bütçesi yalnızca kendi yönetim kurulunca onaylanır.',
          'İlçe belediye bütçeleri Ekim’de kabul edilip Kasım’da büyükşehir meclisine sunulmaz.',
          'İlçe belediyeleri nüfusu ne olursa olsun %40 sınırına tabidir.',
          'Büyükşehir meclisi ilçe bütçesini onaylayamaz.',
          'Hem büyükşehir belediyesi ve bağlı kuruluşunun bütçesi (2560 m.6 & 5216 m.25) hem de ilçe belediyesinin bütçesi büyükşehir belediye meclisinde görüşülüp karara bağlanır; personel gideri sınırı ise yalnızca nüfusu 10.000’in altındaki belediyelerde %40, nüfusu 10.000’in üzerindekilerde %30’dur.',
        ],
        4,
        '5216 m.25 ve 2560 m.6 gereği büyükşehir belediye bütçesi, bağlı kuruluş bütçesi ve ilçe belediye bütçeleri büyükşehir belediye meclisinde görüşülüp karara bağlanır. Personel gideri üst sınırı ise 5393 m.49 uyarınca genel olarak %30, yalnızca nüfusu 10.000’in altındaki belediyelerde %40’tır.',
        '5216 s. K. m. 25, m. 28; 5393 s. K. m. 49; 2560 s. K. m. 6'
      ),
      q(
        20,
        16,
        'Orta',
        '5216 sayılı Kanun’da yer alan organ ve birim yapısıyla ilgili aşağıdaki eşleştirmelerden hangisi **yanlıştır**?',
        [
          'Büyükşehir belediyesinde başkan yardımcılığı kadrosu – 5216 m.21 uyarınca teşkilatta zorunlu ve asli yönetici kadro',
          'Büyükşehir Belediye Encümeni – 11 üyeli (başkan + 5 meclis üyesi + genel sekreter ve mali hizmetler dâhil 5 birim amiri)',
          'Genel Sekreter – Büyükşehir belediye başkanının teklifi üzerine ilgili Bakan tarafından atanan en üst idari görevli',
          'UKOME – Büyükşehir belediye başkanı veya görevlendireceği kişinin başkanlığında toplanan ve kararları başkan onayıyla yürürlüğe giren ulaşım koordinasyon kurulu',
          'Büyükşehir Belediye Meclisi – İlçe belediye başkanları (doğal üye) ile ilçe meclis üyelerinin 1/5’inden oluşan karar organı',
        ],
        0,
        '5216 sayılı Kanun m.21 uyarınca büyükşehir belediyesi teşkilatı genel sekreterlik, daire başkanlıkları ve müdürlüklerden oluşur; büyükşehir belediyelerinde "belediye başkan yardımcılığı" kadrosu bulunmaz. Bu nedenle A seçeneğindeki eşleştirme yanlıştır.',
        '5216 s. K. m. 21'
      ),
      q(
        20,
        17,
        'İleri',
        'Olay: (R) Büyükşehir Belediyesi ile aynı ilin (S) İlçe Belediyesi aynı mahallede bir spor kompleksi ve gençlik merkezi kurmak için protokol hazırlamış; ancak ilçedeki bir muhalefet meclis üyesi "ilçe belediyesinin kendi başına bu tesisi yapabileceğini, büyükşehir belediyesinin gençlik ve spor tesisi yapamayacağını" öne sürmüştür.\n\n5216 sayılı Kanun m.7/m ve m.7/v çerçevesinde bu itirazın hukuki karşılığı nedir?',
        [
          'İtiraz geçersizdir: büyükşehir bütünlüğüne hizmet eden sosyal donatılar, bölge parkları, hayvanat bahçeleri, kütüphane, müze, spor, dinlenme, eğlence ve benzeri yerleri yapmak, yaptırmak, işletmek ve bu amaçla amatör spor kulüplerine yardım etmek 5216 m.7 uyarınca büyükşehir belediyesinin görevleri arasındadır.',
          'İtiraz haklıdır; büyükşehir spor tesisi yapamaz.',
          'Büyükşehir yalnızca stadyum yapar, gençlik merkezi yapamaz.',
          'Spor tesislerini yalnızca Gençlik Spor İl Müdürlüğü yapabilir.',
          'Belediyeler hiçbir amatör spor kulübüne destek veremez.',
        ],
        0,
        '5216 sayılı Kanun m.7/m uyarınca büyükşehirin bütünlüğüne hizmet eden sosyal donatılar, bölge parkları, kütüphane, müze, spor, dinlenme, eğlence ve benzeri yerleri yapmak, yaptırmak, işletmek veya işlettirmek ile amatör spor kulüplerine malzeme ve nakdi yardım sağlamak büyükşehir belediyesinin görevleri arasındadır.',
        '5216 s. K. m. 7/m'
      ),
      q(
        20,
        18,
        'İleri',
        'Olay: (T) Büyükşehir Belediyesinde büyükşehir belediye meclisi, büyükşehir sınırları içindeki iki ilçe belediyesi arasında oluşan bir çöp aktarma istasyonu yer seçimi uyuşmazlığını çözmek için m.27 uyarınca koordinasyon kararı almış; ancak bu kararla ilçe belediyesinin meclisçe seçilmiş encümen üyelerini de görevden almıştır.\n\n5216 sayılı Kanun m.27 çerçevesinde alınan bu kararın hukuki durumu nedir?',
        [
          'Kararın tamamı geçerlidir.',
          'Büyükşehir meclisinin büyükşehir-ilçe hizmet uyumunu sağlamaya yönelik koordinasyon kararı alma yetkisi varsa da, ayrı bir tüzel kişilik olan ilçe belediyesinin seçilmiş encümen üyelerini görevden alma yetkisi hiçbir kanuni dayanağa sahip değildir ve yetki yönünden açıkça hukuka aykırıdır.',
          'Yalnızca büyükşehir başkanı bu üyeleri görevden alabilir.',
          'İlçe encümeni üyeleri büyükşehir memuru sayılır.',
          'Karar valinin imzasıyla geçerli olur.',
        ],
        1,
        '5216 m.27 büyükşehir belediyesine ilçe belediyeleriyle hizmetlerin uyum ve koordinasyonu çerçevesinde yönlendirici karar alma yetkisi verir; ancak ayrı kamu tüzel kişiliğine sahip ilçe belediyesinin seçilmiş organları ve üyeleri üzerinde vesayet veya görevden alma yetkisi tanımaz.',
        '5216 s. K. m. 3, m. 27; Anayasa m. 127'
      ),
      q(
        20,
        19,
        'İleri',
        'Olay: (U) Büyükşehir Belediyesinde kesinleşmiş son yıl bütçe gelirlerinin yeniden değerleme oranıyla artırılmış tutarı 10 milyar TL’dir. Belediyenin faiz dâhil mevcut borç stoku 12 milyar TL’dir. Belediye yeni bir metro hattı için 2 milyar TL tutarında iç borçlanma yapmak istemektedir (yeni borç oranı %10 sınırını aşmaktadır).\n\n5216 sayılı Kanun m.28 ve 5393 m.68 uyarınca bu borçlanma işleminin yapılabilmesi için gereken şartlar aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Toplam borç stoku 10 milyar TL sınırını zaten aştığı için hiçbir şekilde borçlanma yapılamaz.',
          'Büyükşehir meclisinin salt çoğunluğu tek başına yeterlidir; Bakanlık onayı gerekmez.',
          'Büyükşehir belediyesinde borç stok sınırı 1,5 kat (15 milyar TL) olduğundan 12 + 2 = 14 milyar TL stok limiti içinde kalır; ancak yeni borç tutarı yıllık bütçe gelirlerinin %10’unu (1 milyar TL’yi) aştığı için büyükşehir belediye meclisi üye tam sayısının salt çoğunluğu kararı ve Çevre, Şehircilik ve İklim Değişikliği Bakanlığının onayı zorunludur (altyapı yatırım istisnası dışındaysa).',
          'Yalnızca büyükşehir encümeni kararı yeterlidir.',
          'Büyükşehir belediyeleri 2 milyar TL borçlanmak için TBMM izni alır.',
        ],
        2,
        '5393 m.68/d gereği büyükşehir belediyelerinde borç stok sınırı bütçe gelirlerinin (VUK oranıyla artırılmış) 1,5 katıdır (10 × 1,5 = 15 milyar TL). Mevcut 12 milyar + yeni 2 milyar = 14 milyar TL stok limiti içindedir. Ancak 5393 m.68/e gereği %10’u (1 milyar TL) aşan iç borçlanmalarda meclis üye tam sayısının salt çoğunluğu ve ÇŞİDB onayı şarttır (Cumhurbaşkanınca onaylanan/altyapı dış finansman istisnaları hariç).',
        '5216 s. K. m. 28; 5393 s. K. m. 68'
      ),
      q(
        20,
        20,
        'İleri',
        '5216 sayılı Büyükşehir Belediyesi Kanunu’nun genel sistematiği ve 5393 sayılı Belediye Kanunu ile ilişkisi üzerine aşağıdakilerden hangisi **yanlıştır**?',
        [
          '5216 sayılı Kanun büyükşehir ve büyükşehir ilçe belediyeleri hakkında özel kanun niteliğindedir.',
          '5216’da hüküm bulunmayan hâllerde 5393 sayılı Belediye Kanunu hükümleri uygulanır.',
          'Büyükşehir sınırları içinde belde belediyesi ve köy tüzel kişiliği kurulması mümkün değildir.',
          'Büyükşehir belediye başkanı büyükşehir belediye meclisinin başkanıdır, ilçe belediye başkanları da büyükşehir meclisinin doğal üyesidir.',
          'Büyükşehir belediyesi ile ilçe belediyeleri arasında sıkı bir hiyerarşik ast-üst ilişkisi bulunduğu için büyükşehir belediyesi ilçe belediyesinin tüm işlemlerini her zaman yerindelik yönünden iptal edebilir.',
        ],
        4,
        'Büyükşehir belediyesi ile ilçe belediyeleri arasında hiyerarşik ast-üst ilişkisi yoktur; her ikisi de Anayasa m.127 çerçevesinde ayrı kamu tüzel kişiliğine sahip özerk yerel yönetim birimleridir. Büyükşehir belediyesinin ilçe meclisi kararları üzerindeki inceleme yetkisi 5216 m.14 ve m.25’te yalnızca imar ve bütçe konularıyla sınırlı olarak kanunla düzenlenmiştir. Dolayısıyla E seçeneği yanlıştır.',
        'Anayasa m. 127; 5216 s. K. m. 3, m. 14, m. 25, m. 28'
      ),
    ],
  },
];
