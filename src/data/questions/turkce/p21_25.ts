import { AnayasaTestPack } from '../../../types/exam';
import { buildTurkcePack, qTurkce } from './helpers';

const T21_PARCA_15_16 =
  'Kültürel miras alanlarının turizme açılması, bölge ekonomisine canlılık kazandırmakla kalmaz, yerel değerlerin görünürlüğünü de artırır. Ancak ziyaretçi sayısındaki kontrolsüz artış, tarihî dokunun fiziksel yıpranmasına ve özgün mahalle yaşamının yerini yalnızca turistlere yönelik tek tip işletmelere bırakmasına yol açabilir. Bu nedenle koruma ile kullanım arasındaki dengeyi gözeten sürdürülebilir bir ziyaretçi yönetimi kurulmadığında, ekonomik kazanç kısa sürede kültürel yoksullaşmaya dönüşür.';

const T21_MANTIK_17_20 =
  'Beş katlı bir öğrenci yurdunun 1’den 5’e kadar numaralandırılmış her katında yalnızca bir öğrenci (Ali, Buse, Can, Dilara, Emir) kalmaktadır. Bu öğrenciler Felsefe, Hukuk, İktisat, Psikoloji ve Sosyoloji bölümlerinden farklı birinde öğrenim görmektedir.\n' +
  'Öğrencilerin kaldıkları katlar ve okudukları bölümlerle ilgili şunlar bilinmektedir:\n' +
  '• Psikoloji okuyan öğrenci 1. katta, İktisat okuyan öğrenci ise 2. katta kalmaktadır.\n' +
  '• Emir, Felsefe okumaktadır ve 4. kattadır.\n' +
  '• Hukuk okuyan öğrenci 5. katta kalmamaktadır.\n' +
  '• Can, Sosyoloji okumaktadır ve Ali’nin kaldığı katın iki kat yukarısındadır.\n' +
  '• Dilara’nın kaldığı kat, Buse’nin kaldığı kattan daha aşağıdadır.';

const T22_PARCA_15_16 =
  'Kurumlara duyulan toplumsal güven, bir günde inşa edilebilecek bir birikim değildir; tutarlı uygulamaların, adil kararların ve şeffaf hesap verebilirliğin uzun yıllar boyunca tekrarlanmasıyla oluşur. Buna karşılık tek bir keyfî işlem ya da çifte standart algısı, yıllarca emekle örülen bu güven bağını hızla aşındırabilir. Güvenin zedelendiği bir toplumda yurttaşlar ile kamu kurumları arasındaki iş birliği zayıflar ve en yararlı politikalar bile kuşkuyla karşılanır.';

const T22_MANTIK_17_20 =
  'Bir adliyede Pazartesi’den Cuma’ya kadar beş iş gününde her gün yalnızca bir duruşma görülecektir. Aile, İcra, İdare, Ticaret ve Tüketici davalarına Ahmet, Berrin, Cihan, Dilek ve Erkan adlı beş hâkimden farklı biri bakacaktır.\n' +
  'Duruşma takvimiyle ilgili şunlar bilinmektedir:\n' +
  '• İdare davasına bakan hâkim Cihan değildir ve bu duruşma Çarşamba günü görülecektir.\n' +
  '• Berrin, Pazartesi günü Aile davasına bakmaktadır.\n' +
  '• Ticaret davası, Tüketici davasından hemen sonraki gün görülecektir.\n' +
  '• Ahmet, İcra davasına bakmaktadır ve duruşması Perşembe günü değildir.\n' +
  '• Ticaret davasına Erkan bakmaktadır.';

const T23_PARCA_15_16 =
  'Tarihsel anlatılarda mutlak bir nesnellik iddiası, tarihçinin kendi çağından, kavram dağarcığından ve sorduğu sorulardan bağımsız bir gözlemci gibi davranabileceği varsayımına dayanır. Oysa her tarihçi geçmişe bugünün birikimiyle yönelir; hangi belgeleri seçeceğine ve hangi bağlantıları öne çıkaracağına bu perspektifle karar verir. Bununla birlikte nesnelliğin mutlak anlamda imkânsız olması, tarihçinin kanıt yükümlülüğünden kurtulduğu anlamına gelmez; tersine, verileri çarpıtmama ve karşıt kanıtları da hesaba katma sorumluluğunu artırır.';

const T23_MANTIK_17_20 =
  'Aslı, Burak, Cemre, Deniz, Fırat ve Gizem adlı altı editör, bir gazetenin Ekonomi, Kültür ve Teknoloji eklerinde görevlendirilmiştir. Her ekte ikişer editör çalışmakta olup her ekteki editörlerden biri Yazı İşleri, diğeri ise Görsel Yönetmen olarak görev yapmaktadır.\n' +
  'Görev dağılımıyla ilgili şunlar bilinmektedir:\n' +
  '• Aslı ve Burak aynı ekte görevlidir; ancak bu ek Teknoloji eki değildir.\n' +
  '• Gizem, Kültür ekinde Görsel Yönetmen olarak görev yapmaktadır.\n' +
  '• Cemre ve Deniz farklı eklerde görevlidir ve ikisi de Ekonomi ekinde değildir.\n' +
  '• Fırat, Ekonomi ekinde görevli değildir.\n' +
  '• Teknoloji ekinde Yazı İşleri görevini üstlenen editör Cemre’dir.';

const T24_PARCA_15_16 =
  'Büyük kentlerin çeperlerinde ve boş kamusal alanlarda yaygınlaşan kent tarımı uygulamaları, yalnızca taze gıdaya erişimi kolaylaştıran küçük ölçekli girişimler olarak görülmemelidir. Bu bahçeler, üretim süreçlerinden kopmuş kent sakinlerine toprağı, mevsim döngülerini ve gıdanın emeğini yeniden hatırlatan toplumsal öğrenme alanları işlevi görür. Farklı yaş ve gelir gruplarından insanların aynı toprakta buluşması, yabancılaşmış şehir hayatında yeni bir komşuluk ve dayanışma kültürü de üretir.';

const T24_MANTIK_17_20 =
  'Bir organik pazarda soldan sağa doğru 1’den 5’e kadar numaralandırılmış beş stantta Bal, Domates, Elma, Peynir ve Zeytin ürünlerinden yalnızca biri satılmaktadır. Bu stantların sahipleri Hasan, İrem, Kemal, Lale ve Murat’tır.\n' +
  'Stant düzeniyle ilgili şunlar bilinmektedir:\n' +
  '• 3. stantta Peynir satılmaktadır ve bu standın sahibi Murat değildir.\n' +
  '• İrem’in standı 1. sıradadır ve burada Zeytin satılmaktadır.\n' +
  '• Bal satılan stant, Elma satılan standın hemen sağındadır (numarası bir büyüktür).\n' +
  '• Lale Domates satmaktadır ve standı Murat’ın standının solundadır.\n' +
  '• Hasan’ın standında Elma satılmaktadır; Kemal’in standının numarası Murat’ın standının numarasından küçüktür.';

const T25_PARCA_15_16 =
  'Dijital arşivcilik, geçmişe ait belgelerin fiziki aşınmaya uğramadan gelecek kuşaklara aktarılması açısından büyük bir imkân sunmaktadır. Ancak her verinin sınırsız biçimde kaydedilip ömür boyu erişilebilir tutulması, bireylerin geçmişteki hatalarından sıyrılıp yeni bir başlangıç yapabilme olanağını daraltabilir. Bu nedenle dijital çağda yalnızca "neyin saklanacağı" değil, bireyin mahremiyeti ve saygınlığı adına "neyin zaman içinde arşivden çıkarılacağı" sorusu da hukuki bir ilke olarak tartışılmaktadır.';

const T25_MANTIK_17_20 =
  'K, L, M, N, P, R ve S adlı yedi aday, bir dil sınavı için 1., 2. ve 3. salonlara yerleştirilmiştir. Her aday yalnızca bir salonda sınava girmektedir.\n' +
  'Yerleştirmeyle ilgili şunlar bilinmektedir:\n' +
  '• 1. salona 3 aday, 2. ve 3. salonlara ise 2’şer aday yerleştirilmiştir.\n' +
  '• K ve L aynı salona yerleştirilmiştir; ancak bu salon 3. salon değildir.\n' +
  '• M ve N farklı salonlara yerleştirilmiştir; ikisi de 1. salona yerleştirilmemiştir.\n' +
  '• P, 2. salona yerleştirilmiştir.\n' +
  '• R, 3. salona yerleştirilmemiştir.';

export const TURKCE_P21_25: AnayasaTestPack[] = [
  // =========================================================================
  // TEST 21
  // =========================================================================
  buildTurkcePack(
    21,
    'Türkçe Karma Deneme · Test 21',
    'Sözcük yapısı, yazım kuralları, sürdürülebilir turizm metni ve öğrenci yurdu katları mantık kurgusu.',
    [
      qTurkce(
        21,
        1,
        'Orta',
        'Kamu hukukunda yetki sınırlarının açıkça çizilmesi, idarenin hareket alanını --- değil; yurttaşların temel haklarını keyfî müdahalelere karşı --- amaçlar.',
        [
          'felce uğratmayı - güvenceye almayı',
          'genişletmeyi - ertelemeyi',
          'hızlandırmayı - gizlemeyi',
          'karmaşıklaştırmayı - daraltmayı',
          'sürdürmeyi - sorgulamayı',
        ],
        0,
        'Yetki sınırlarının belirlenmesinin idareyi "felce uğratmayı" değil, hakları "güvenceye almayı" hedeflemesi karşıtlık bağlacıyla tam uyumludur.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        21,
        2,
        'Orta',
        'Bir düşünce geleneğini canlı tutan şey, geçmişteki metinleri kutsal birer kalıp gibi --- değil; o metinleri bugünün yeni sorularıyla yeniden --- becerisidir.',
        [
          'yinelemek - konuşturabilme',
          'korumak - unutabilme',
          'reddetmek - sınırlayabilme',
          'ezberlemek - gizleyebilme',
          'yaymak - erteleyebilme',
        ],
        0,
        'Kalıp gibi "yinelemek" yerine bugünün sorularıyla "konuşturabilme" ifadesi geleneğin dinamizmini yansıtır.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        21,
        3,
        'İleri',
        'Deneyimli hukukçu, "kanun maddelerini toplumsal hayattan kopararak yalnızca kâğıt üzerindeki harflere bakan bir yorum, adaletin ruhunu terazinin soğuk demirine hapseder" dedi.\nBu cümledeki "adaletin ruhunu terazinin soğuk demirine hapsetmek" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Hukuk normlarını hakkaniyet ve yaşam gerçekliğinden soyutlayıp katı şekilciliğe indirgemek',
          'Yargı kararlarının kamuoyuna yazılı olarak açıklanmasını tamamen yasaklamak',
          'Hukuk eğitiminde uygulamalı dersler yerine kuramsal metinlere öncelik vermek',
          'Farklı mahkemelerin benzer davalarda ortak içtihat oluşturmasını sağlamak',
          'Yasal yaptırımların caydırıcılığını artırmak amacıyla cezaları ağırlaştırmak',
        ],
        0,
        'Yalnızca kâğıt üzerindeki harflere bakmak katı şekilciliği, terazinin soğuk demirine hapsetmek ise hakkaniyet duygusundan yoksun mekanik uygulamayı ifade eder.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        21,
        4,
        'Orta',
        'Bir toplumda farklı görüşlerin özgürce ifade edilebilmesi, yalnızca bireysel bir hak değil, aynı zamanda ortak hataların erken fark edilmesini sağlayan toplumsal bir sigortadır.\nBu cümleden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?',
        [
          'İfade özgürlüğü, bireye tanınan bir hak olmasının yanında toplumun yanlışları vaktinde görmesine de hizmet eder.',
          'Farklı düşüncelerin dile getirildiği toplumlarda hiçbir siyasi veya ekonomik hata yaşanmaz.',
          'Bireysel hakların korunması yalnızca toplumsal yarar sağladığı sürece anlam taşır.',
          'Ortak hataların düzeltilmesi için bütün medya kuruluşlarının tek elde toplanması gerekir.',
          'İfade özgürlüğü yalnızca bilimsel araştırma alanlarıyla sınırlı bir güvencedir.',
        ],
        0,
        'Cümle ifade özgürlüğünün hem bireysel hak hem de hataları erken fark ettiren toplumsal sigorta olduğunu belirtir; ilk seçenek bunu birebir karşılar.',
        'Cümlede Anlam · Kesin Çıkarım'
      ),
      qTurkce(
        21,
        5,
        'Orta',
        '(I) Kıyı ekosistemlerinde bulunan deniz çayırları, yalnızca su altı canlılarına barınak sağlamakla kalmaz. (II) Aynı zamanda atmosferdeki karbonu yoğun biçimde depolayarak iklim düzenlenmesine de önemli katkı sunar. (III) Kök yapıları sayesinde deniz tabanındaki tortuyu tutarak kıyı erozyonunu yavaşlatır. (IV) Böylece hem biyolojik çeşitliliği hem de kıyı güvenliğini destekleyen çok yönlü bir işlev üstlenir. (V) Sonuç olarak kıyı bölgelerinde deniz çayırlarının tamamen temizlenmesi balıkçılık verimini sürekli artırır.\nBu parçadaki numaralanmış cümlelerden hangisi parçanın ana düşüncesine açıkça ters düşmektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler deniz çayırlarının ekosistem, karbon tutma ve kıyı güvenliği açısından vazgeçilmez faydalarını anlatırken V. cümle bunların temizlenmesinin verimi artıracağını ileri sürerek metinle çelişir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        21,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde "de / da"nın yazımıyla ilgili bir yanlışlık vardır?',
        [
          'Hazırlanan yeni raporda önceki yıllara ait istatistiklere de yer verilmişti.',
          'Toplantıda dile getirilen sorunların çoğuda önceki görüşmelerde zaten tartışılmıştı.',
          'O kadar yoğun bir çalışma temposu içindeydi ki hafta sonları da büroya geliyordu.',
          'Bu düzenleme yürürlüğe girdiğinde taşra teşkilatında da önemli değişiklikler olacak.',
          'Kurulun son kararında hem idari hem de mali gerekçeler ayrıntılı biçimde açıklandı.',
        ],
        1,
        '"çoğuda" ifadesindeki "da" bağlaç olduğu için kendinden önceki sözcükten ayrı ("çoğu da") yazılmalıdır.',
        'Yazım Kuralları · Bağlaç Olan da/de'
      ),
      qTurkce(
        21,
        7,
        'Orta',
        'Aşağıdaki cümlelerin hangisinde yapıca birleşik bir ad kullanılmıştır?',
        [
          'Yeni düzenlemelerin anayasa ilkeleriyle uyumlu biçimde hazırlanması gerekir.',
          'Komisyon üyeleri, toplantının ilk oturumunda taslak metni dikkatle inceledi.',
          'Uzmanlar, bölgedeki tarımsal verimliliği artırmak için yeni yöntemler önerdi.',
          'Arşivdeki eski belgeler, tarihçiler tarafından kronolojik sıraya göre düzenlendi.',
          'Yazarın son romanı, sade dili ve güçlü kurgusuyla okurlardan büyük ilgi gördü.',
        ],
        0,
        'İlk cümledeki "anayasa" sözcüğü "ana" ve "yasa" kelimelerinin birleşmesiyle oluşmuş yapıca birleşik bir addır.',
        'Dil Bilgisi · Sözcükte Yapı'
      ),
      qTurkce(
        21,
        8,
        'İleri',
        '(I) Bir müzenin sergi tasarımında aydınlatma, yalnızca eserlerin ziyaretçiler tarafından görülmesini sağlayan teknik bir ayrıntı değildir. (II) Doğru ayarlanmış ışık açıları, heykellerin ve kabartmaların yüzey dokusunu ortaya çıkarırken aşırı ışık hassas kumaş ve kâğıt eserlere zarar verebilir. (III) Bu nedenle koruma uzmanları ile tasarım ekipleri, estetik etki ile eser güvenliği arasında hassas bir denge kurmak zorundadır. (IV) Şehirler arası otoyollardaki dinlenme tesislerinin sayısı yaz aylarındaki trafik yoğunluğuna göre artırılmaktadır. (V) Sonuçta müze aydınlatması, hem sanat yapıtının ömrünü uzatan hem de izleme deneyimini derinleştiren sessiz bir anlatım aracıdır.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        3,
        'Parça müze sergi tasarımında aydınlatmanın estetik ve koruma açısından rolünü anlatmaktadır; IV. cümle şehirler arası otoyollardaki dinlenme tesislerine geçerek akışı bozmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        21,
        9,
        'İleri',
        '(I) Tarım toplumlarından sanayi toplumlarına geçiş, insanın zamanla kurduğu ilişkiyi kökten değiştirmiştir. (II) Fabrika üretimi ve demiryolu tarifeleriyle birlikte zaman, doğanın döngüsünden koparılarak saat ve dakikalara bölünmüş kesin bir ölçü birimine dönüşmüştür. (III) Önceden gün doğumu, hasat mevsimi ve hava koşulları çalışma temposunun doğal belirleyicisiydi. (IV) Bu yeni zaman disiplini, gündelik yaşamı verimlilik ve dakiklik kavramları etrafında yeniden örgütlemiştir. (V) Günümüzde ise dijital iletişim araçları, iş ile dinlenme zamanı arasındaki bu keskin sınırları yeniden bulanıklaştırmaktadır.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'II ve IV', 'IV ve V'],
        1,
        'I. cümlede tarım toplumundan sanayiye geçişin zaman algısını değiştirdiği belirtildikten sonra "Önceden gün doğumu..." diyerek eski dönemi anlatan III. cümle gelmeli, ardından fabrika ve saat düzenine geçişi anlatan II. cümle gelmelidir ki IV. cümledeki "Bu yeni zaman disiplini" ifadesi doğrudan II’ye bağlansın. Dolayısıyla II ve III yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        21,
        10,
        'Orta',
        'İyi bir eleştiri yazısı, yalnızca bir eserin kusurlarını veya erdemlerini sıralayan bir puan cetveli değildir. Eleştirmen, okuru metnin yüzeyindeki olay örgüsünün altına inmeye, dilin kurduğu gizli gerilimleri ve dönemin düşünsel izlerini fark etmeye davet eder. ---. Bu sayede eleştiri, yapıt hakkında son sözü söyleyip tartışmayı kapatan bir hüküm değil, yeni okuma yolları açan üretken bir diyaloğa dönüşür.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Okur bu daveti kabul ettiğinde aynı metne bambaşka sorularla dönme imkânı bulur.',
          'Bu yüzden eleştirmenlerin edebiyat tarihiyle ilgili akademik yayınlardan uzak durması gerekir.',
          'Sonuçta yalnızca olumsuz yönleri sıralayan incelemeler edebiyat dünyasında kalıcı olur.',
          'Buna karşılık yazarın kendi eseri hakkında yaptığı açıklamalar bütün yorumları geçersiz kılar.',
          'Nitekim kısa kitap tanıtım bültenleri derinlikli eleştiri yazılarının yerini tamamen almıştır.',
        ],
        0,
        'Boşluktan önce okurun metnin katmanlarına davet edildiği belirtilmiş, boşluktan sonra "Bu sayede..." ile yeni okuma yollarına bağlanılmıştır; ilk seçenek bu bağlantıyı eksiksiz kurar.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        21,
        11,
        'Orta',
        'Bir kamu projesinin kâğıt üzerindeki maliyeti düşük görünse bile uygulandıktan sonra doğuracağı bakım, onarım ve çevresel iyileştirme giderleri hesaba katılmadığında gerçek maliyet gizlenmiş olur. İlk yatırım aşamasında ucuz ama kalitesiz malzeme seçmek, kısa sürede sürekli yenileme gerektiren bir kaynak israfına dönüşür. Bu nedenle akılcı kamu harcaması, ilk satın alma fiyatını değil projenin tüm yaşam döngüsü maliyetini esas alır.\nBu parçada vurgulanan ana düşünce aşağıdakilerden hangisidir?',
        [
          'Kamu yatırımlarında yalnızca ilk maliyet değil, yapının uzun vadedeki toplam yaşam döngüsü giderleri dikkate alınmalıdır.',
          'Kaliteli malzemelerin ilk yatırım maliyeti düşük olduğundan bütün kamu projeleri kısa sürede kâra geçer.',
          'Bakım ve onarım giderlerinin azaltılması için yeni altyapı projelerinin tamamı ertelenmelidir.',
          'Çevresel etkiler yalnızca özel sektör yatırımlarında maliyet kalemi olarak görülmelidir.',
          'Kamu ihalelerinde tek ölçüt her zaman en düşük başlangıç teklifini seçmek olmalıdır.',
        ],
        0,
        'Son cümlede vurgulandığı gibi akılcı kamu harcaması, ilk fiyatla yetinmeyip bakım, onarım ve çevresel giderleri kapsayan yaşam döngüsü maliyetini esas almalıdır.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        21,
        12,
        'Orta',
        'Toplumsal araştırmalarda anketler geniş kitlelerin eğilimlerini ölçmek için kullanışlı araçlardır; ancak katılımcıların her zaman gerçek düşüncelerini yansıtmayabilir. İnsanlar bazen toplumda hoş karşılanmayan bir görüşü saklayıp beklenen cevabı verme eğilimi taşır. Bu nedenle deneyimli araştırmacılar, anket bulgularını derinlemesine görüşmeler ve saha gözlemleriyle destekleyerek yüzeydeki verinin ötesine geçmeye çalışır.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Anket sonuçlarının katılımcıların toplumsal beklentilere göre yanıt vermesinden etkilenebildiğine',
          'Saha gözlemleri ve görüşmelerin anket verilerini derinleştirmede tamamlayıcı rol oynadığına',
          'Anketlerin geniş grupların genel eğilimlerini ölçmede işe yarar bir yöntem olduğuna',
          'Tek başına anket verilerine dayanmanın zaman zaman eksik sonuçlar doğurabileceğine',
          'Nitel araştırma yöntemlerinin niceliksel anketleri bütünüyle yasaklamayı amaçladığına',
        ],
        4,
        'Parça anketlerin saha gözlemleri ve görüşmelerle desteklenmesi gerektiğini anlatır; anketleri yasaklamaktan söz etmez.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        21,
        13,
        'İleri',
        'Kentsel ulaşım politikalarında trafik sıkışıklığını çözmenin tek yolu olarak sürekli yeni şeritler eklemek ve kavşakları genişletmek sıkça tercih edilen bir yöntemdir. Ne var ki yol kapasitesi arttıkça daha fazla insan özel aracıyla trafiğe çıkmaya yöneldiğinden kısa bir rahatlama döneminin ardından tıkanıklık yeniden geri döner. Yaya önceliğini, bisiklet altyapısını ve dakik toplu taşımayı geri plana iten bu yaklaşım, sorunu çözmek yerine daha büyük ölçekte yeniden üretir.\nBu parçada eleştirilen ulaşım politikası aşağıdakilerden hangisidir?',
        [
          'Alternatif ulaşım türlerini güçlendirmek yerine yalnızca yol kapasitesini büyüterek otomobil trafiğini çözmeye çalışmak',
          'Toplu taşıma hatlarının sefer sıklığını artırarak aktarma sürelerini kısaltmak',
          'Kent merkezlerinde yaya güvenliğini önceleyen düzenlemeler yapmak',
          'Bisiklet yollarını ana ulaşım ağlarıyla bütünleştirerek kullanımı teşvik etmek',
          'Ulaşım planlamasında uzun vadeli nüfus artış tahminlerini dikkate almak',
        ],
        0,
        'Parça yalnızca yeni şerit ve kavşak ekleyerek trafik sorununu çözmeye çalışan ancak yaya, bisiklet ve toplu taşımayı ihmal eden yaklaşımı eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        21,
        14,
        'Orta',
        'Sözcüklerin sözlükteki temel anlamları ile toplum içindeki canlı kullanımları arasında her zaman birebir örtüşme bulunmaz. Aynı kelime farklı bir bölgede, meslek grubunda ya da tarihsel dönemde bambaşka bir duygu yükü kazanabilir. Bu ince ayrımları fark edemeyen bir yazar, kâğıt üzerinde dil bilgisi açısından kusursuz ama hayatın sesinden uzak donuk metinler üretir.\nBu parçadan aşağıdaki yargıların hangisi çıkarılabilir?',
        [
          'Dili canlı ve etkili kullanmak, kuralları bilmenin yanında sözcüklerin toplumsal kullanım inceliklerini de kavramayı gerektirir.',
          'Sözlük anlamlarının dışında kullanılan bütün sözcükler yazım yanlışına yol açar.',
          'Edebî eserlerde meslek gruplarına özgü terimlere yer verilmesi anlaşılırlığı tamamen bozar.',
          'Dil bilgisi kurallarına uymak yazarın özgün bir üslup kurmasını her zaman engeller.',
          'Sözcüklerin tarihsel anlam değişimleri yalnızca eski sözlüklerde incelenebilir.',
        ],
        0,
        'Parça dil bilgisi kusursuzluğunun tek başına yetmediğini; sözcüklerin canlı toplumsal bağlamlarındaki duygu yükünü kavramanın anlatımı diri tuttuğunu vurgular.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        21,
        15,
        'Orta',
        `${T21_PARCA_15_16}\nBu parçada kontrolsüz turizm artışının doğurabileceği olumsuz sonuçlar arasında aşağıdakilerden hangisi belirtilmiştir?`,
        [
          'Tarihî dokunun yıpranması ve yerel yaşamın tek tip turistik işletmelere dönüşmesi',
          'Bölge ekonomisindeki ticari hareketliliğin başlangıçtan itibaren tamamen durması',
          'Yerel yönetimlerin kültürel miras alanlarına yönelik tanıtım bütçelerini sıfırlaması',
          'Ziyaretçilerin tarihî yapılar yerine yalnızca doğal parklara yönelmesi',
          'Mahalle kültürünün yeni açılan kamusal müzeler aracılığıyla güçlenmesi',
        ],
        0,
        'İkinci cümlede kontrolsüz artışın "tarihî dokunun fiziksel yıpranmasına ve özgün mahalle yaşamının yerini yalnızca turistlere yönelik tek tip işletmelere bırakmasına" yol açabileceği açıkça belirtilmiştir.',
        'Bağlı Paragraf · Ayrıntı'
      ),
      qTurkce(
        21,
        16,
        'İleri',
        `${T21_PARCA_15_16}\nBu parçada geçen "ekonomik kazancın kültürel yoksullaşmaya dönüşmesi" sözüyle anlatılmak istenen durum aşağıdakilerden hangisidir?`,
        [
          'Kısa vadeli gelir uğruna mekânı özgün kılan yaşam biçiminin ve tarihsel kimliğin kaybedilmesi',
          'Turizm gelirlerinin yerel esnaf yerine yalnızca ulaşım şirketlerinde toplanması',
          'Tarihî eserlerin restorasyon maliyetlerinin beklenen bilet gelirlerini aşması',
          'Bölge halkının geleneksel el sanatlarını öğrenmek için eğitim programlarına katılması',
          'Ziyaretçi sayısındaki mevsimsel düşüşlerin yerel bütçede açık yaratması',
        ],
        0,
        'Koruma-kullanım dengesi kurulmadığında elde edilen kısa vadeli ticari gelirin, mekânın ruhunu ve kültürel özgünlüğünü yok etmesi anlatılmaktadır.',
        'Bağlı Paragraf · Söz Öbeği'
      ),
      qTurkce(
        21,
        17,
        'Orta',
        `${T21_MANTIK_17_20}\nBu bilgilere göre 1’den 5’e kadar katlarda kalan öğrenciler ve bölümleriyle ilgili aşağıdakilerden hangisi doğrudur?`,
        [
          '3. katta Ali kalmaktadır ve Hukuk okumaktadır.',
          '5. katta Buse kalmaktadır ve Hukuk okumaktadır.',
          '1. katta Dilara kalmaktadır ve Sosyoloji okumaktadır.',
          '2. katta Ali kalmaktadır ve İktisat okumaktadır.',
          '3. katta Can kalmaktadır ve Sosyoloji okumaktadır.',
        ],
        0,
        '1. kat Psikoloji, 2. kat İktisat, 4. kat Emir (Felsefe)dir. Hukuk 5. katta olmadığından 3. kat Hukuk, 5. kat Sosyoloji olur. Sosyoloji okuyan Can 5. kattadır; iki kat aşağısında (3. katta) Ali (Hukuk) kalır. Dilara < Buse gereği 1. kat Dilara (Psikoloji), 2. kat Buse (İktisat) olarak kesinleşir.',
        'Sözel Mantık · Sıralama ve Eşleştirme'
      ),
      qTurkce(
        21,
        18,
        'Orta',
        `${T21_MANTIK_17_20}\nBu bilgilere göre 1. ve 2. katlarda kalan öğrenciler sırasıyla aşağıdakilerden hangileridir?`,
        ['Dilara – Buse', 'Buse – Dilara', 'Dilara – Ali', 'Ali – Buse', 'Buse – Can'],
        0,
        '3. kat Ali, 4. kat Emir, 5. kat Can ile dolduğundan 1 ve 2. katlara Dilara ve Buse kalır; Dilara daha aşağıda olduğundan 1. kat Dilara, 2. kat Buse’dir.',
        'Sözel Mantık · Sıralama'
      ),
      qTurkce(
        21,
        19,
        'İleri',
        `${T21_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'Can, Emir’in hemen üstündeki katta kalmaktadır.',
          'Buse, İktisat bölümünde öğrenim görmektedir.',
          'Ali ile Dilara’nın katları arasında bir kat vardır.',
          'Psikoloji okuyan öğrenci Dilara’dır.',
          'Buse, Hukuk okuyan öğrenciden bir üst katta kalmaktadır.',
        ],
        4,
        'Buse 2. katta (İktisat), Hukuk okuyan Ali ise 3. kattadır; dolayısıyla Buse Ali’den bir üst katta değil, bir alt katta kalmaktadır.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        21,
        20,
        'İleri',
        `${T21_MANTIK_17_20}\nBuna göre 5. katta kalan öğrenci ve okuduğu bölüm aşağıdakilerden hangisidir?`,
        [
          'Can – Sosyoloji',
          'Ali – Hukuk',
          'Emir – Felsefe',
          'Buse – Sosyoloji',
          'Can – Hukuk',
        ],
        0,
        '5. katta Sosyoloji bölümünde okuyan Can kalmaktadır.',
        'Sözel Mantık · Eşleştirme'
      ),
    ]
  ),

  // =========================================================================
  // TEST 22
  // =========================================================================
  buildTurkcePack(
    22,
    'Türkçe Karma Deneme · Test 22',
    'Noktalama işaretleri, çelişen sözcükler anlatım bozukluğu, kurumsal güven metni ve duruşma takvimi mantığı.',
    [
      qTurkce(
        22,
        1,
        'Orta',
        'Bilimsel bir çalışmada verilerin --- biçimde sunulması, yalnızca akademisyenler arası tartışmayı kolaylaştırmaz; aynı zamanda elde edilen bulguların bağımsız ekiplerce --- de mümkün kılar.',
        [
          'şeffaf - doğrulanabilmesini',
          'kapalı - ertelenmesini',
          'dağınık - gizlenmesini',
          'öznel - reddedilmesini',
          'yüzeysel - kopyalanmasını',
        ],
        0,
        'Verilerin "şeffaf" sunulması bilimin temel ölçütü olan bağımsız ekiplerce "doğrulanabilmesini" (tekrarlanabilirliğini) sağlar.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        22,
        2,
        'Orta',
        'Büyük kentlerin tarihî çarşıları, yalnızca ticari değişimin gerçekleştiği --- mekânlar değil; farklı toplumsal kesimlerin birbiriyle temas ettiği canlı birer --- alanıdır.',
        [
          'ekonomik - buluşma',
          'ıssız - ayrışma',
          'kapalı - denetim',
          'yapay - tüketim',
          'geçici - sessizlik',
        ],
        0,
        'Tarihî çarşıların yalnızca "ekonomik" alışveriş yeri değil, aynı zamanda toplumsal bir "buluşma" alanı olması anlamca tam örtüşür.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        22,
        3,
        'İleri',
        'Ekonomist, "enflasyonla mücadelede yalnızca semptomları buzla soğutmak, ateşin kaynağını söndürmeden dereceyi kırmaya benzer" benzetmesini yaptı.\nBu cümledeki "ateşin kaynağını söndürmeden dereceyi kırmak" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Sorunun yapısal nedenlerini çözmek yerine yalnızca görünür göstergelere geçici müdahalede bulunmak',
          'Ekonomik verileri ölçen istatistik kurumlarının yöntemlerini bütünüyle değiştirmek',
          'Fiyat istikrarını sağlamak amacıyla üretim kapasitesini tamamen durdurmak',
          'Para politikası araçlarını maliye politikalarından bağımsız biçimde uygulamak',
          'Toplumsal beklentileri yönetmek için uzun vadeli yapısal reformlar başlatmak',
        ],
        0,
        'Ateşin kaynağını söndürmeden yalnızca dereceyi kırmak, enflasyonun kökenindeki yapısal nedenleri gidermeden sadece görünen fiyat göstergelerine geçici baskı uygulamaktır.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        22,
        4,
        'İleri',
        '(I) Hukuki düzenlemelerin dili gereğinden fazla teknikleştiğinde yurttaşlar kendi hak ve yükümlülüklerini doğrudan anlamakta zorlanır. (II) Bu belirsizlik, bireylerin idari işlemlere karşı hak arama süreçlerini uzatırken uzman desteğine duyulan bağımlılığı da artırır.\nBu iki cümlede ifade edilenlerin anlamca en doğru biçimde birleştirilmiş hâli aşağıdakilerden hangisidir?',
        [
          'Yasal metinlerin aşırı teknik bir dille yazılması yurttaşların hak ve ödevlerini kavramasını güçleştirerek idari başvuru süreçlerini uzatmakta ve uzman desteğine bağımlılığı artırmaktadır.',
          'Yurttaşların hukuki haklarını öğrenmek için uzmanlara başvurması, kanun dilinin sadeleşmesini zorunlu olarak engellemektedir.',
          'İdari işlemlere karşı hak arama süreçlerinin kısalması yalnızca teknik terimlerin kanunlardan tamamen çıkarılmasıyla mümkündür.',
          'Yurttaşlar tarafından kolayca anlaşılan sade hukuk metinleri, idari yargı organlarının iş yükünü sürekli artırmaktadır.',
          'Teknik terimlerden arındırılmış mevzuat düzenlemeleri bireylerin hak arama bilincini zayıflatmaktadır.',
        ],
        0,
        'İlk seçenek aşırı teknik dilin anlaşılırlığı azaltmasını, bunun da hak arama süresini uzatıp uzman bağımlılığını artırmasını eksiksiz birleştirir.',
        'Cümlede Anlam · Cümle Birleştirme'
      ),
      qTurkce(
        22,
        5,
        'Orta',
        '(I) Halk kütüphanelerinde düzenlenen okuma kulüpleri, bireysel bir eylem sanılan okumayı ortak bir kamusal deneyime dönüştürür. (II) Farklı yaş ve mesleklerden katılımcılar aynı kitap üzerine konuşurken kendi göremedikleri ayrıntıları başkalarının gözünden fark eder. (III) Bu diyalog ortamı, yalnızca metni anlama derinliğini değil, farklı görüşleri dinleme ve empati kurma becerisini de besler. (IV) Böylece kütüphane, sessiz okuma salonlarının yanında canlı bir kültürel paylaşım merkezine dönüşür. (V) Bu nedenle okuma kulüpleri, bireylerin birbirinden tamamen yalıtılmasına yol açar.\nBu parçadaki numaralanmış cümlelerden hangisi parçanın anlam akışıyla çelişmektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler okuma kulüplerinin paylaşım, diyalog ve empati yarattığını vurgularken V. cümle bireylerin yalıtılmasına yol açtığını söyleyerek açıkça çelişmektedir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        22,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde noktalı virgül (;) yanlış kullanılmıştır?',
        [
          'Yazar bu eserinde; tarihsel gerçekliği kurguyla ustaca harmanlamıştır.',
          'Toplantıya katılan uzmanlar; hukuk, iktisat ve kamu yönetimi alanlarında bildiriler sundu.',
          'Arşivdeki belgeleri dikkatle inceledi; gerekli notları aldıktan sonra raporunu tamamladı.',
          'Yeni kadrolara şehir plancıları, mimarlar; eski birimlere ise hukukçular ve maliyeciler atandı.',
          'Komisyon ilk oturumda mevzuatı ele aldı; ikinci oturumda ise saha verilerini değerlendirdi.',
        ],
        0,
        'İlk cümlede içinde virgülle ayrılmış eş görevli sözcük grubu bulunmadığından özneden ("Yazar bu eserinde;" ifadesinde üstelik özne "Yazar", "bu eserinde" ise dolaylı tümleçtir) sonra noktalı virgül kullanılması yanlıştır.',
        'Noktalama İşaretleri · Noktalı Virgül'
      ),
      qTurkce(
        22,
        7,
        'Orta',
        'Aşağıdaki cümlelerin hangisinde anlamca çelişen sözcüklerin bir arada kullanılmasından kaynaklanan bir anlatım bozukluğu vardır?',
        [
          'Kurumun mali tabloları incelendiğinde bütçe açığının mutlaka küçüleceği tahmin ediliyor.',
          'Toplantıda sunulan taslak metin üzerinde kurul üyeleri uzun süre tartıştılar.',
          'Bölgedeki altyapı yenileme çalışmaları hava koşulları elverdiği sürece devam edecek.',
          'Araştırmacılar, elde edilen yeni bulguları uluslararası bir dergide yayımlamayı planlıyor.',
          'İlçe merkezindeki tarihî konağın restorasyon projesi gelecek ay ihale edilecek.',
        ],
        0,
        'Kesinlik bildiren "mutlaka" sözcüğü ile olasılık bildiren "tahmin ediliyor" yükleminin aynı yargıda kullanılması anlam çelişmesine ve anlatım bozukluğuna yol açmıştır.',
        'Anlatım Bozukluğu · Çelişen Sözcükler'
      ),
      qTurkce(
        22,
        8,
        'İleri',
        '(I) Bir dildeki deyimlerin korunması, yalnızca sözlük sayfalarında alfabetik kayıt tutulmasıyla sağlanamaz. (II) Yazılı basın ve edebiyat ürünlerinin yanı sıra eğitim ortamlarında da bu söz varlığının aktif biçimde kullanılması gerekir. (III) Şehir merkezlerindeki katlı otoparkların ücret tarifeleri il trafik komisyonunca belirlenmektedir. (IV) Bağlamı içinde yaşayan deyimler, genç kuşakların duygu ve düşünce dünyasını ifade etme gücünü zenginleştirir. (V) Aksi durumda kalıplaşmış ifadeler, anlamı bilinmeyen antika nesnelere dönüşerek kullanımdan düşer.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        2,
        'Parça deyimlerin yaşatılması ve genç kuşaklarca kullanılmasının önemini ele alırken III. cümlede katlı otoparkların ücret tarifelerine geçilerek akış bozulmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        22,
        9,
        'İleri',
        '(I) İyi tasarlanmış bir kamusal park, kentin ortasında yalnızca yeşillik sunan boş bir arazi parçası değildir. (II) Yürüyüş yolları, gölgelik dinlenme alanları, çocuk oyun bölgeleri ve herkesin ücretsiz erişebileceği oturma düzenekleriyle gündelik hayatın eşitlikçi bir buluşma zemini kurar. (III) Bu eşitlikçi zeminde farklı gelir ve yaş gruplarından kentliler, herhangi bir tüketim zorunluluğu olmadan yan yana bulunabilir. (IV) Böylece kamusal mekânlar, toplumsal ayrışmanın yumuşadığı ve kent aidiyetinin güçlendiği bir soluk alma alanına dönüşür. (V) Üstelik ağaç dokusu yaz sıcaklarını kırarak çevredeki mahallelerin fiziksel konforunu da artırır.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'II ve IV', 'IV ve V'],
        4,
        'I–III sıralamasında kamusal buluşma zemini kurulduktan sonra "Üstelik ağaç dokusu..." ile ek katkıyı veren V. cümle gelmeli, "Böylece..." sonuç yargısıyla biten IV. cümle kapanışa yerleşmelidir; dolayısıyla IV ve V yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        22,
        10,
        'Orta',
        '---.\nBu anlayışa göre başarılı bir yönetici, her krizi tek başına göğüsleyen ve bütün soruların cevabını önceden bilen yanılmaz bir figür olmalıdır. Oysa karmaşık sorunların hızla değiştiği günümüz dünyasında hiçbir birey bütün bilgilere tek başına sahip olamaz. Aksine güçlü liderlik, bilmediğini açıkça söyleyebilme ve ekip içindeki farklı uzmanlıkları ortak akıl etrafında buluşturabilme cesaretidir.\nBu parçanın başına anlam akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Geleneksel yönetim kalıplarında liderlik çoğu zaman her şeye hâkim tekil bir otorite olarak hayal edilir',
          'Modern kamu yönetiminde yerel birimlerin mali özerkliği yasalarla güvence altına alınmıştır',
          'Ekonomik kriz dönemlerinde bütçe disiplinini sağlamak için harcama kalemleri gözden geçirilmelidir',
          'Kurumsal iletişim stratejilerinin başarısı büyük ölçüde dijital araçların kullanım sıklığına bağlıdır',
          'Akademik araştırmalarda yöntem çeşitliliği elde edilen bulguların güvenilirliğini artırmaktadır',
        ],
        0,
        '"Bu anlayışa göre başarılı bir yönetici, her krizi tek başına göğüsleyen..." cümlesi, girişte geleneksel liderlik algısından söz eden ilk seçeneğe doğrudan göndermede bulunmaktadır.',
        'Paragraf Tamamlama · Giriş Cümlesi'
      ),
      qTurkce(
        22,
        11,
        'Orta',
        'Bir hikâyenin inandırıcılığı, anlattığı olayların gerçek hayatta birebir yaşanmış olmasından kaynaklanmaz. Okur, fantastik veya simgesel bir dünyada bile karakterlerin tepkileri kendi iç tutarlılığını koruyorsa anlatılanlara inanır. Buna karşılık gündelik hayattan alınmış en sıradan olay bile neden-sonuç bağları kopuk kurgulanmışsa okurda yapaylık hissi uyandırır.\nBu parçada vurgulanan temel düşünce aşağıdakilerden hangisidir?',
        [
          'Kurmaca metinde inandırıcılığı belirleyen şey gerçekliğe birebir benzemesi değil, eserin kendi iç tutarlılığıdır.',
          'Fantastik ögeler içeren eserler hiçbir zaman edebî açıdan inandırıcı kabul edilemez.',
          'Gerçek yaşamdan uyarlanan her öykü okur üzerinde doğal olarak güçlü bir etki bırakır.',
          'Edebiyatta neden-sonuç ilişkileri yalnızca belgesel nitelikli metinlerde önem taşır.',
          'Okur beklentilerini karşılamak için yazarların simgesel anlatımdan tümüyle kaçınması gerekir.',
        ],
        0,
        'Parça kurmaca inandırıcılığının birebir gerçeklikle değil metnin iç tutarlılığı ve neden-sonuç bağıyla kurulduğunu vurgulamaktadır.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        22,
        12,
        'Orta',
        'Mesleki etik kurallar, yalnızca kriz anlarında ya da büyük ihlaller ortaya çıktığında hatırlanan soyut metinler olarak kalmamalıdır. Gündelik iş akışı içinde alınan küçük kararlarda da şeffaflık, çıkar çatışmasından kaçınma ve kamusal sorumluluk ilkeleri gözetilmelidir. Etik kültür ancak düzenli denetimle birleşen içselleştirilmiş bir mesleki alışkanlık hâline geldiğinde kurumu koruyabilir.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Etik ilkelerin olağanüstü durumlar dışında günlük iş süreçlerinde de uygulanması gerektiğine',
          'Etik kültürün yalnızca yazılı kurallarla değil alışkanlık ve denetimle güçlendiğine',
          'Çıkar çatışmalarından kaçınmanın mesleki sorumluluğun bir parçası olduğuna',
          'Kurumsal korumanın içselleştirilmiş etik tutumlarla mümkün olabildiğine',
          'Etik kuralların yalnızca yeni işe başlayan çalışanlar için bağlayıcı olduğuna',
        ],
        4,
        'Parça tüm mesleki iş akışında etik ilkelerin gözetilmesi gerektiğini söyler; yalnızca yeni çalışanları bağladığına dair bir yargı yoktur.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        22,
        13,
        'İleri',
        'Tarih derslerinde ve popüler yayınlarda geçmiş dönemler çoğu zaman yalnızca savaş tarihleri, hanedan değişiklikleri ve antlaşma maddeleri dizisi gibi aktarılmaktadır. Bu kronolojik ezberci yaklaşım, öğrencilerin o çağda yaşayan insanların nasıl geçindiğini, dünyayı nasıl yorumladığını ve günlük sorunlarla nasıl baş ettiğini merak etmesini engeller. Tarihi yalnızca tarih-olay eşleştirmesine indirgemek, geçmişle canlı bir düşünsel bağ kurma fırsatını kaçırmaktır.\nBu parçada eleştirilen yaklaşım aşağıdakilerden hangisidir?',
        [
          'Tarihi toplumsal ve kültürel boyutlarından koparıp kuru bir olay-tarih ezberine dönüştürmek',
          'Tarih öğretiminde birincil arşiv belgelerinden yararlanmaya öncelik vermek',
          'Geçmiş dönemlerin ekonomik yapısını coğrafi koşullarla birlikte ele almak',
          'Öğrencilerin tarihî olaylar arasında neden-sonuç ilişkisi kurmasını teşvik etmek',
          'Antlaşma metinlerini dönemin diplomatik dili çerçevesinde incelemek',
        ],
        0,
        'Metin tarihi yalnızca savaş, hanedan ve antlaşma kronolojisi ezberine indirgeyen, insan yaşamını dışlayan yaklaşımı eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        22,
        14,
        'Orta',
        'Dijital çağda bilgiye erişim hızı arttıkça derinlemesine düşünme ve sabırla araştırma yapma alışkanlığı daha da kıymetli hâle gelmiştir. Birkaç saniyede ulaşılan özet bilgiler çoğu zaman yüzeysel bir tanışıklık sağlasa da karmaşık bir konunun altındaki ince ayrıntıları kavramaya yetmez. Bu yüzden özgün çözüm üretebilen kişiler, herkesin ilk ekranda gördüğü bilgiyle yetinmeyip kaynakların derinliğine inebilenlerdir.\nBu parçadan aşağıdaki yargıların hangisi çıkarılabilir?',
        [
          'Hızlı erişilen özet bilgilerle yetinmeyip derinlikli araştırma yapanlar sorunlara daha özgün çözümler üretebilir.',
          'Dijital ortamdaki kısa özetlerin tamamı bilimsel açıdan yanlış verilerden oluşmaktadır.',
          'Bilgiye ulaşma süresinin kısalması araştırmacıların kaynak kullanma ihtiyacını ortadan kaldırmıştır.',
          'Karmaşık konuların kavranabilmesi için dijital arşivlerin kullanılmaması gerekir.',
          'Yüzeysel bilgi birikimi, derinlemesine araştırmadan her zaman daha pratik sonuçlar verir.',
        ],
        0,
        'Parçada ilk ekrandaki özet bilgiyle yetinmeyip derinlemesine araştırma yapabilenlerin karmaşık ayrıntıları kavrayıp özgün çözüm üretebileceği vurgulanmaktadır.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        22,
        15,
        'Orta',
        `${T22_PARCA_15_16}\nBu parçada kurumsal güvenle ilgili aşağıdakilerden hangisi vurgulanmaktadır?`,
        [
          'Uzun sürede tutarlı ve adil uygulamalarla inşa edildiği hâlde keyfî davranışlarla hızla zedelenebildiği',
          'Yalnızca yazılı kanun maddelerinin sayısını artırarak kısa sürede kurulabildiği',
          'Bir kez oluştuktan sonra tekil hatalardan hiçbir biçimde etkilenmediği',
          'Kamu kurumlarının dış denetimden tamamen muaf tutulmasıyla güçlendiği',
          'Ekonomik göstergeler yükseldiğinde tutarlılık ilkesine gerek kalmadığı',
        ],
        0,
        'İlk iki cümle güvenin uzun yıllar tutarlı, adil ve şeffaf uygulamalarla oluştuğunu; buna karşılık tek bir keyfî işlem veya çifte standartla hızla aşındığını vurgular.',
        'Bağlı Paragraf · Ana Düşünce'
      ),
      qTurkce(
        22,
        16,
        'İleri',
        `${T22_PARCA_15_16}\nBu parçaya göre toplumsal güvenin aşınmasının doğurduğu temel sonuç aşağıdakilerden hangisidir?`,
        [
          'Yurttaşlar ile kurumlar arasındaki iş birliğinin zayıflaması ve yararlı politikaların bile kuşkuyla karşılanması',
          'Kamu kurumlarındaki personel sayısının kendiliğinden azalması',
          'Yargısal kararların yalnızca sözlü biçimde açıklanmaya başlanması',
          'Toplumsal taleplerin tamamının uluslararası mahkemelere taşınması',
          'Ekonomik planlamaların yıllık yerine günlük dönemlerle yapılması',
        ],
        0,
        'Son cümlede güven zedelendiğinde yurttaş-kurum iş birliğinin zayıfladığı ve en yararlı politikaların bile kuşkuyla karşılandığı açıkça belirtilmiştir.',
        'Bağlı Paragraf · Sonuç İlişkisi'
      ),
      qTurkce(
        22,
        17,
        'Orta',
        `${T22_MANTIK_17_20}\nBu bilgilere göre Pazartesi’den Cuma’ya kadar görülecek davaların sırası aşağıdakilerden hangisidir?`,
        [
          'Aile – İcra – İdare – Tüketici – Ticaret',
          'Aile – Tüketici – İdare – İcra – Ticaret',
          'Aile – İcra – Ticaret – İdare – Tüketici',
          'İcra – Aile – İdare – Tüketici – Ticaret',
          'Aile – İdare – İcra – Tüketici – Ticaret',
        ],
        0,
        'Pazartesi Aile, Çarşamba İdare davası vardır. Ticaret davası Tüketici’den hemen sonraki gün olduğuna göre boş kalan günler arasında tek ardışık ikili Perşembe (Tüketici) ve Cuma (Ticaret)’dır. Geriye Salı gününe İcra davası kalır.',
        'Sözel Mantık · Dava Sıralaması'
      ),
      qTurkce(
        22,
        18,
        'Orta',
        `${T22_MANTIK_17_20}\nBu bilgilere göre Çarşamba ve Perşembe günleri duruşmalara bakan hâkimler sırasıyla aşağıdakilerden hangileridir?`,
        [
          'Dilek – Cihan',
          'Cihan – Dilek',
          'Ahmet – Cihan',
          'Dilek – Erkan',
          'Erkan – Dilek',
        ],
        0,
        'Pazartesi Berrin (Aile), Salı Ahmet (İcra) ve Cuma Erkan (Ticaret) görevlidir. Çarşamba günü İdare davasına Cihan bakmadığından Çarşamba Dilek (İdare), Perşembe ise Cihan (Tüketici) duruşmaya bakar.',
        'Sözel Mantık · Eşleştirme'
      ),
      qTurkce(
        22,
        19,
        'İleri',
        `${T22_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'Ahmet’in baktığı dava Salı günü görülmektedir.',
          'Erkan’ın baktığı dava haftanın son günüdür.',
          'Tüketici davasına bakan hâkim Cihan’dır.',
          'İdare davasına bakan hâkim Dilek’tir.',
          'Dilek’in baktığı dava Tüketici davasından sonraki bir gündedir.',
        ],
        4,
        'Dilek Çarşamba günü İdare davasına, Cihan ise Perşembe günü Tüketici davasına bakmaktadır; bu nedenle Dilek’in davası Tüketici davasından sonraki değil önceki gündedir.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        22,
        20,
        'İleri',
        `${T22_MANTIK_17_20}\nBuna göre Berrin ile Erkan’ın duruşmaları arasında kaç gün vardır?`,
        ['Üç gün', 'Bir gün', 'İki gün', 'Dört gün', 'Hiç gün yoktur'],
        0,
        'Berrin Pazartesi, Erkan ise Cuma günü duruşmaya çıkmaktadır; aralarında Salı, Çarşamba ve Perşembe olmak üzere üç gün vardır.',
        'Sözel Mantık · Gün Farkı'
      ),
    ]
  ),

  // =========================================================================
  // TEST 23
  // =========================================================================
  buildTurkcePack(
    23,
    'Türkçe Karma Deneme · Test 23',
    'Sayıların yazımı, ses olayları, tarihsel nesnellik metni ve gazete ekleri mantık soruları.',
    [
      qTurkce(
        23,
        1,
        'Orta',
        'Farklı disiplinlerin kavramlarını ödünç alırken yüzeysel benzetmelerle --- yerine, her kavramın kendi kuramsal bağlamındaki sınırlarını --- aktarmak akademik titizliğin gereğidir.',
        [
          'yetinmek - gözeterek',
          'çatışmak - silerek',
          'övünmek - gizleyerek',
          'oyalanmak - daraltarak',
          'uzlaşmak - bozarak',
        ],
        0,
        'Yüzeysel benzetmelerle "yetinmek" yerine kavramın kendi bağlamındaki sınırlarını "gözeterek" aktarmak akademik ciddiyeti ifade eder.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        23,
        2,
        'Orta',
        'Bir kentin hafızası, yalnızca resmî törenlerde --- büyük anıtlardan ibaret değildir; mahalle çeşmelerinden eski sinema salonlarına kadar gündelik yaşamın --- her ayrıntıda varlığını sürdürür.',
        [
          'anılan - dokunduğu',
          'yıpratılan - gizlediği',
          'ertelenen - dışladığı',
          'kısıtlanan - unuttuğu',
          'kopyalanan - dağıttığı',
        ],
        0,
        'Resmî törenlerde "anılan" büyük anıtlar ile gündelik yaşamın "dokunduğu" sıradan mekânlar karşılaştırılmaktadır.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        23,
        3,
        'İleri',
        'Siyaset bilimci, "yalnızca kendi yankı odasında konuşan aktörler, toplumun geri kalanının sesini duymadıkça kendi fikirlerini evrensel hakikat sanma yanılgısına düşer" dedi.\nBu cümledeki "kendi yankı odasında konuşmak" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Yalnızca benzer düşünen dar bir çevre içinde iletişim kurup farklı görüşlere kapalı kalmak',
          'Kapalı salon toplantılarında ses akustiğini düzenlemeye yönelik teknik önlemler almak',
          'Siyasi konuşmalarda tarihsel alıntılara gereğinden fazla yer vermek',
          'Farklı toplumsal kesimlerin taleplerini aynı programda birleştirmeye çalışmak',
          'Kamuoyu araştırmalarının sonuçlarını basına açıklamaktan kaçınmak',
        ],
        0,
        '"Yankı odası", yalnızca kendi görüşünü tekrarlayan homojen bir çevreyi simgeler; orada konuşmak dış dünyadaki farklı seslere kapalı kalmak demektir.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        23,
        4,
        'Orta',
        'Bir yönetim sisteminde denetim mekanizmalarının zayıflaması, başlangıçta küçük görünen usulsüzlüklerin zamanla olağan bir çalışma biçimine dönüşmesine zemin hazırlar.\nBu cümleden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?',
        [
          'Etkin denetim eksikliği, başlangıçta önemsiz sayılan aksaklıkların kalıcı ve sıradan hâle gelmesine yol açabilir.',
          'Denetim organlarının artırılması kurumlardaki bütün hataları ilk günden ortadan kaldırır.',
          'Küçük usulsüzlükler yalnızca denetim mekanizmalarının çok sert olduğu kurumlarda ortaya çıkar.',
          'Zamanla olağanlaşan kurumsal alışkanlıkların tamamı hukuka aykırı işlemlerden oluşur.',
          'Yönetim sistemlerinin başarısı yalnızca çalışanların kişisel özdenetimine bırakılmalıdır.',
        ],
        0,
        'Cümle zayıf denetimin küçük usulsüzlükleri zamanla olağanlaştırdığını belirtmektedir; ilk seçenek bu nedensellik bağını eksiksiz verir.',
        'Cümlede Anlam · Kesin Çıkarım'
      ),
      qTurkce(
        23,
        5,
        'Orta',
        '(I) Toplumsal eşitsizlikler yalnızca gelir farklılıklarından ibaret değildir. (II) Nitelikli eğitime, temiz çevreye, sağlık hizmetlerine ve kültürel olanaklara erişimdeki dengesizlikler de fırsat eşitsizliğini derinleştirir. (III) Bir bölgede doğan çocuğun temel kamusal hizmetlere ulaşamaması, yetişkinlik dönemindeki yaşam seçeneklerini daha baştan daraltır. (IV) Bu nedenle sosyal politikalar, yalnızca nakdi yardımları değil kamusal hizmet altyapısını güçlendirmeyi de hedeflemelidir. (V) Dolayısıyla kamusal eğitim ve sağlık yatırımlarının kısılması fırsat eşitliğini hızla güçlendirir.\nBu parçadaki numaralanmış cümlelerden hangisi parçanın bütünlüğüyle çelişmektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler kamusal hizmet altyapısının güçlendirilmesinin fırsat eşitliği için şart olduğunu savunurken V. cümle yatırımların kısılmasının eşitliği güçlendireceğini öne sürerek metinle çelişir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        23,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde sayıların yazımıyla ilgili bir yanlışlık vardır?',
        [
          'Belediyenin açtığı yeni kurslara her mahalleden 15’er katılımcı kabul edilecek.',
          'Toplantı salonundaki düzenlemeler dün saat 16.30’da eksiksiz biçimde tamamlandı.',
          'Projenin ikinci aşamasında yirmi beş araştırmacı sahada görevlendirildi.',
          'Kitabın 14. bölümünde kırsal kalkınma politikalarının tarihsel seyri ele alınıyor.',
          'Yüz elli yıllık tarihî yapı, kapsamlı bir onarımın ardından müzeye dönüştürüldü.',
        ],
        0,
        'Üleştirme sayıları rakamla değil yazıyla yazılır ("15’er" yerine "on beşer" biçiminde yazılmalıdır).',
        'Yazım Kuralları · Sayıların Yazımı'
      ),
      qTurkce(
        23,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde hem ünlü düşmesi hem de ünsüz benzeşmesi (sertleşmesi) vardır?',
        [
          'Şehrin eski sokaklarında dolaşırken aklındaki bütün soruları not defterine yazmıştı.',
          'Tarihî belgelerin korunması için modern donanımlı yeni bir arşiv binası inşa edildi.',
          'Araştırma ekibi, topladığı verileri karşılaştırarak kapsamlı bir değerlendirme raporu sundu.',
          'Yazarın yeni eseri, yayımlandığı ilk gün okurlardan ve eleştirmenlerden büyük ilgi görmüştü.',
          'Bu alandaki saha çalışmalarının önümüzdeki aylarda hızlanarak sürmesi bekleniyor.',
        ],
        0,
        'İlk cümlede "Şehrin" (şehir) ve "aklında" (akıl) sözcüklerinde ünlü düşmesi; "yazmıştı" (yazmış-dı > yazmış-tı) sözcüğünde ise ünsüz benzeşmesi vardır.',
        'Dil Bilgisi · Ses Olayları'
      ),
      qTurkce(
        23,
        8,
        'İleri',
        '(I) Sesli kitaplar, yoğun günlük tempo içinde basılı kitaba zaman ayırmakta zorlanan pek çok kişi için edebiyatla bağı canlı tutan bir araca dönüşmüştür. (II) Ulaşım sırasında ya da yürüyüş yaparken nitelikli bir metni dinleyebilmek okurlara yeni bir deneyim alanı açmaktadır. (III) Bununla birlikte yoğun odaklanma ve satır altını çizme gerektiren felsefi metinlerde gözle okumanın yerini tamamen tutmakta zorlanır. (IV) Yine de doğru seslendirme ve özenli ses tasarımıyla hazırlanan yapımlar, işitsel okuma kültürünü yaygınlaştırmaktadır. (V) Kâğıt hamuru üretiminde kullanılan ağaç türlerinin ithalat vergileri son yıllarda yeniden belirlenmektedir.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler sesli kitapların işlevini ve sınırlarını anlatırken V. cümle kâğıt hamuru ithalat vergilerine geçerek akışı bozmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        23,
        9,
        'İleri',
        '(I) Bir toplumu ayakta tutan yazılı yasalar kadar, yazılı olmayan ortak görgü ve saygı kurallarıdır. (II) Nitekim kamusal alanda sıraya girmek, başkasının sözünü kesmemek veya ortak mekânı temiz bırakmak polis zoruyla değil, yerleşik nezaket kültürüyle sürer. (III) Ancak bu yazılı olmayan kurallar aşındığında, gündelik hayattaki en küçük karşılaşmalar bile gerginlik kaynağına dönüşür. (IV) Çünkü yasa maddeleri toplumsal yaşamın yalnızca çerçevesini çizer; o çerçevenin içini dolduran şey günlük davranışlardaki özen ve ölçülülüktür. (V) Sonuçta gerginliğin arttığı ortamlarda her basit uyuşmazlığı mahkeme kapısına taşıyan ağırlaşmış bir hukuk yükü ortaya çıkar.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'II ve IV', 'III ve IV', 'IV ve V'],
        2,
        'I. cümlede yazılı yasalar yanında yazılı olmayan kuralların da toplumu ayakta tuttuğu söylendikten sonra "Çünkü..." diyerek bunun nedenini açıklayan IV. cümle ve "Nitekim..." ile gündelik örnekler veren II. cümle gelmeli, ardından III ("Ancak bu yazılı olmayan kurallar aşındığında...") ve V ("Sonuçta...") sıralanmalıdır. Dolayısıyla II ve IV yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        23,
        10,
        'Orta',
        'Bilimde kesinlik arayışı kadar, yanlışlanmaya açık olmak da temel bir erdemdir. Bir kuram, kendisini çürütebilecek hiçbir gözleme izin vermeyecek biçimde her duruma uyarlanabiliyorsa, aslında hiçbir şeyi açıklamıyor demektir. ---. Dolayısıyla bir bilimsel önermenin gücü, her koşulda haklı çıkmasında değil, hangi somut bulgu karşısında yanlış sayılacağını açıkça gösterebilmesinde yatar.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Çünkü sınanma riskini göze almayan bir iddia, bilgi üretmekten çok sorgulanmaz bir inanca dönüşür.',
          'Bu yüzden deneysel araştırmalarda elde edilen bütün olumsuz verilerin yayımlanmasından kaçınılmalıdır.',
          'Nitekim sosyal bilimlerde kuramsal tartışmaların tamamı matematiksel formüllerle sonuçlandırılır.',
          'Ancak yeni kuramların toplum tarafından kabul edilmesi için mutlaka eski bilimsel terimler korunmalıdır.',
          'Buna karşılık bir hipotezin yanlışlanması o alanda yürütülen bütün geçmiş çalışmaları değersiz kılar.',
        ],
        0,
        'Her duruma uydurulan kuramın açıklayıcılığını yitirdiği belirtildikten sonra "Çünkü..." ile sınanma riskini almayan iddianın inanca dönüştüğünü açıklayan ilk seçenek akışı mükemmel tamamlar.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        23,
        11,
        'Orta',
        'Yerel kalkınma projelerinde dışarıdan getirilen hazır modellerin çoğu zaman beklenen sonucu vermemesinin temel nedeni, yörenin ekolojik ve sosyal dokusunu göz ardı etmeleridir. Aynı tarım tekniği veya kooperatif yapısı bir vadide yüksek başarı sağlarken komşu bölgenin toprak yapısına ya da iş gücü alışkanlıklarına uymayabilir. Kalıcı kalkınma, tepeden inme tek tip şablonlarla değil yerel bilginin katılımıyla kurulur.\nBu parçada savunulan ana düşünce aşağıdakilerden hangisidir?',
        [
          'Kalkınma projeleri tek tip dış modellerle değil, yerel koşullara uyum ve yerel katılım gözetilerek tasarlanmalıdır.',
          'Başarılı bir kooperatif modeli ülkenin bütün bölgelerinde hiçbir değişiklik yapılmadan uygulanabilir.',
          'Yerel halkın geleneksel üretim bilgisi modern kalkınma projelerinin önünde her zaman engel oluşturur.',
          'Dış kaynaklı kalkınma projeleri yalnızca büyük sanayi kentlerinde verimli sonuçlar verir.',
          'Tarımsal verimliliği artırmanın tek yolu geleneksel yöntemleri bütünüyle terk etmektir.',
        ],
        0,
        'Parça hazır tek tip şablonların yerel doku göz ardı edildiği için başarısız olduğunu, kalıcı kalkınmanın yerel bilgi ve katılımla sağlanacağını vurgular.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        23,
        12,
        'Orta',
        'Bir çeviri yalnızca diller arası bir aktarım değil, aynı zamanda iki kültür arasında kurulan zihinsel bir köprüdür. Başka toplumların romanlarını, felsefe metinlerini ve tarih incelemelerini kendi dilimizde okuyabildiğimiz ölçüde kendi düşünce kalıplarımızın sınırlarını da fark ederiz. Çeviri faaliyetinin zayıfladığı kültürler, bir süre sonra yalnızca kendi ürettikleri kavramları tekrar eden kapalı bir döngüye girerler.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Çevirinin farklı kültürler arasında düşünsel etkileşim sağladığına',
          'Başka dillerden yapılan çevirilerin kendi düşünce sınırlarımızı görmemize yardım ettiğine',
          'Çeviri üretiminin azalmasının kültürel içe kapanmaya yol açabileceğine',
          'Felsefe ve tarih gibi alanlardaki çevirilerin düşünsel çeşitliliği beslediğine',
          'Kendi kavramlarını korumak isteyen toplumların çeviri faaliyetini yasaklaması gerektiğine',
        ],
        4,
        'Metin çeviri eksikliğinin kapalı döngü yaratacağını söyler; çeviriyi yasaklamayı savunan son şık parçaya tamamen terstir.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        23,
        13,
        'İleri',
        'Bazı yöneticiler başarıyı yalnızca çalışanların mesai saatleri boyunca masalarının başında kesintisiz görünmesiyle ölçmektedir. Uzun saatler boyunca iş yerinde bulunmayı üretkenlikle eş tutan bu yaklaşım, çalışanları gerçek sonuç üretmekten ziyade meşgul görünmeye iter. Oysa modern çalışma düzeninde asıl değer, geçirilen fiziksel süre değil ortaya konan işin niteliği ve çözüm gücüdür.\nBu parçada eleştirilen yönetim anlayışı aşağıdakilerden hangisidir?',
        [
          'Verimliliği ve iş kalitesini ölçmek yerine yalnızca masada geçirilen fiziksel süreyi esas almak',
          'Çalışanların proje hedeflerini ekip içi toplantılarla belirlemesini istemek',
          'Karmaşık görevler için çalışanlara makul teslim takvimleri tanımlamak',
          'Uzmanlık gerektiren işlerde nitelikli performans ölçütleri oluşturmak',
          'İş yerinde çalışma koşullarını iyileştirmeye yönelik düzenlemeler yapmak',
        ],
        0,
        'Parça mesai süresini üretkenlikle bir tutarak çalışanları meşgul görünmeye iten yönetim anlayışını eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        23,
        14,
        'Orta',
        'Sanat tarihindeki büyük dönüşümler yalnızca yeni boya tekniklerinin veya yapı malzemelerinin icadıyla açıklanamaz. Aynı dönemde kentlerin nasıl büyüdüğü, hangi toplumsal sınıfların destekleyici rol üstlendiği ve insanın evrendeki yerini nasıl algıladığı da sanat dilini doğrudan biçimlendirir. Bir tabloya ya da yapıya bakarken aslında dönemin bütün toplumsal ruhunu okuruz.\nBu parçadan hareketle aşağıdakilerden hangisi söylenebilir?',
        [
          'Sanat eserlerinin biçim ve dili, teknik yenilikler kadar toplumsal ve düşünsel koşullarla da şekillenir.',
          'Yeni yapı malzemeleri keşfedilmediği sürece sanatsal üslupta hiçbir değişiklik yaşanmaz.',
          'Sanat yapıtlarının değerlendirilmesinde toplumsal koşulların incelenmesi estetik değeri gölgeler.',
          'Bir dönemin sanatını anlamak için yalnızca sanatçıların kişisel mektuplarını okumak yeterlidir.',
          'Kentlerin büyümesi her dönemde sanatsal üretimin niteliğini olumsuz yönde etkilemiştir.',
        ],
        0,
        'Metin sanatın yalnızca teknik araçlarla değil kentleşme, toplumsal destekçiler ve dünya görüşüyle birlikte biçimlendiğini ortaya koymaktadır.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        23,
        15,
        'Orta',
        `${T23_PARCA_15_16}\nBu parçada tarihçinin mutlak nesnelliğe ulaşamamasıyla ilgili aşağıdakilerden hangisi vurgulanmaktadır?`,
        [
          'Tarihçinin kendi çağının birikimiyle soru sormasına rağmen kanıtları çarpıtmama sorumluluğunun ortadan kalkmadığı',
          'Arşiv belgelerinin tamamının yanlı olması nedeniyle tarih yazımının kurmaca sayıldığı',
          'Tarih araştırmalarında yalnızca çağdaş olayların incelenmesinin zorunlu olduğu',
          'Belgeler arasında seçim yapmanın bilimsel tarihçiliği tamamen geçersiz kıldığı',
          'Karşıt kanıtların yalnızca edebî eserlerde değerlendirilmesi gerektiği',
        ],
        0,
        'Metin tarihçinin bugünün perspektifiyle yöneldiğini, ancak bunun kanıt yükümlülüğünü kaldırmayıp verileri çarpıtmama ve karşıt kanıtları gözetme sorumluluğunu artırdığını vurgular.',
        'Bağlı Paragraf · Ana Düşünce'
      ),
      qTurkce(
        23,
        16,
        'İleri',
        `${T23_PARCA_15_16}\nBu parçaya göre mutlak nesnellik iddiasının dayandığı temel varsayım aşağıdakilerden hangisidir?`,
        [
          'Tarihçinin kendi döneminden ve kavramlarından bağımsız bir gözlemci gibi davranabileceği düşüncesi',
          'Yazılı belgelerin arkeolojik kalıntılardan her zaman daha eski olduğu kabulü',
          'Toplumsal olayların yalnızca tek bir ekonomik nedenle açıklanabileceği görüşü',
          'Bütün tarihsel kaynakların aynı dili kullandığı varsayımı',
          'Araştırmacıların arşiv çalışmalarına ekip hâlinde katılması gerektiği inancı',
        ],
        0,
        'İlk cümlede mutlak nesnellik iddiasının "tarihçinin kendi çağından, kavram dağarcığından ve sorduğu sorulardan bağımsız bir gözlemci gibi davranabileceği varsayımına" dayandığı belirtilmiştir.',
        'Bağlı Paragraf · Ayrıntı'
      ),
      qTurkce(
        23,
        17,
        'Orta',
        `${T23_MANTIK_17_20}\nBu bilgilere göre Ekonomi, Kültür ve Teknoloji eklerinde görevlendirilen editörler aşağıdakilerin hangisinde doğru eşleştirilmiştir?`,
        [
          'Ekonomi: Aslı, Burak – Kültür: Deniz, Gizem – Teknoloji: Cemre, Fırat',
          'Ekonomi: Aslı, Deniz – Kültür: Burak, Gizem – Teknoloji: Cemre, Fırat',
          'Ekonomi: Aslı, Burak – Kültür: Cemre, Gizem – Teknoloji: Deniz, Fırat',
          'Ekonomi: Fırat, Burak – Kültür: Deniz, Gizem – Teknoloji: Cemre, Aslı',
          'Ekonomi: Aslı, Burak – Kültür: Fırat, Gizem – Teknoloji: Cemre, Deniz',
        ],
        0,
        'Gizem Kültür’de (Görsel Yönetmen) olduğu için Kültür’de 1 yer kalır; aynı ekte olan Aslı ve Burak Teknoloji’de de olmadığından Ekonomi’ye yerleşir (Ekonomi dolar). Cemre ve Deniz Ekonomi’de olmayıp farklı eklerdedir; Cemre Teknoloji’de olduğuna göre Deniz Kültür’dedir. Fırat ise boş kalan son yer olan Teknoloji ekine yerleşir.',
        'Sözel Mantık · Grup Dağıtımı'
      ),
      qTurkce(
        23,
        18,
        'Orta',
        `${T23_MANTIK_17_20}\nBu bilgilere göre Deniz ve Fırat’ın görevleri sırasıyla aşağıdakilerden hangisidir?`,
        [
          'Deniz: Kültür / Yazı İşleri – Fırat: Teknoloji / Görsel Yönetmen',
          'Deniz: Teknoloji / Yazı İşleri – Fırat: Kültür / Görsel Yönetmen',
          'Deniz: Kültür / Görsel Yönetmen – Fırat: Teknoloji / Yazı İşleri',
          'Deniz: Ekonomi / Yazı İşleri – Fırat: Teknoloji / Görsel Yönetmen',
          'Deniz: Kültür / Yazı İşleri – Fırat: Ekonomi / Görsel Yönetmen',
        ],
        0,
        'Kültür’de Gizem Görsel Yönetmen olduğundan Deniz Kültür ekinde Yazı İşleri görevindedir. Teknoloji’de Cemre Yazı İşleri olduğundan Fırat Teknoloji ekinde Görsel Yönetmen görevindedir.',
        'Sözel Mantık · Görev Eşleştirme'
      ),
      qTurkce(
        23,
        19,
        'İleri',
        `${T23_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'Aslı, Ekonomi ekinde görevlidir.',
          'Deniz ile Gizem aynı ekte çalışmaktadır.',
          'Fırat, Teknoloji ekinde Görsel Yönetmendir.',
          'Burak, Ekonomi ekinde Yazı İşleri görevini üstlenmiş olabilir.',
          'Aslı ve Cemre aynı ekte görevlidir.',
        ],
        4,
        'Aslı Ekonomi ekinde, Cemre ise Teknoloji ekinde görevlidir; bu nedenle aynı ekte olmaları kesinlikle yanlıştır.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        23,
        20,
        'İleri',
        `${T23_MANTIK_17_20}\nTüm editörlerin hem hangi ekte hem de hangi görevde çalıştığının kesin olarak belirlenebilmesi için aşağıdakilerden hangisinin bilinmesi yeterlidir?`,
        [
          'Burak’ın Ekonomi ekinde Görsel Yönetmen olarak görevlendirildiğinin',
          'Gizem’in Kültür ekinde Görsel Yönetmen olduğunun',
          'Cemre’nin Teknoloji ekinde Yazı İşleri görevini üstlendiğinin',
          'Fırat’ın Ekonomi ekinde görevli olmadığının',
          'Deniz’in Kültür ekinde Yazı İşleri görevini yürüttüğünün',
        ],
        0,
        'Kültür ve Teknoloji eklerindeki tüm isimler ve görevler zaten kesinleşmiştir; belirsiz kalan yalnızca Ekonomi ekindeki Aslı ve Burak’ın görev dağılımıdır. Burak’ın Görsel Yönetmen olduğu bilinirse Aslı’nın Yazı İşleri olduğu da kesinleşir.',
        'Sözel Mantık · Yeterli Bilgi'
      ),
    ]
  ),

  // =========================================================================
  // TEST 24
  // =========================================================================
  buildTurkcePack(
    24,
    'Türkçe Karma Deneme · Test 24',
    'Sözcük türleri, virgül işlevleri, kent tarımı metni ve organik pazar stantları mantık bulmacası.',
    [
      qTurkce(
        24,
        1,
        'Orta',
        'Kültürel değişim yalnızca hızlı dönüşümlerin yarattığı --- kopuşlarla değil; gündelik alışkanlıkların içine sessizce sızan --- birikimlerle de gerçekleşir.',
        [
          'görünür - yavaş',
          'yapay - gürültülü',
          'beklenmedik - aceleci',
          'geçici - yüzeysel',
          'belirsiz - ani',
        ],
        0,
        'Hızlı dönüşümlerin "görünür" kopuşları ile sessizce sızan "yavaş" birikimler karşıtlık dengesini eksiksiz kurar.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        24,
        2,
        'Orta',
        'İyi hazırlanmış bir ders kitabı, bilgiyi tartışmaya kapalı birer --- gibi sunmak yerine, öğrencinin zihninde yeni sorular --- bir kıvılcım işlevi görür.',
        [
          'dogma - ateşleyen',
          'soru - bastıran',
          'varsayım - unutturan',
          'kurgu - kapatan',
          'örnek - erteleyen',
        ],
        0,
        'Tartışmaya kapalı birer "dogma" gibi sunmak yerine yeni sorular "ateşleyen" bir kıvılcım işlevi görmesi anlam bütünlüğünü sağlar.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        24,
        3,
        'İleri',
        'Tarihçi, "bir toplum geçmişiyle yüzleşmeyi erteledikçe, halının altına süpürdüğü tozların üzerinde yürümeye devam eder" değerlendirmesini yaptı.\nBu cümledeki "halının altına süpürdüğü tozların üzerinde yürümek" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Çözülmemiş sorunları yok sayarak görünürden gizlese de etkilerini yaşamaya devam etmek',
          'Tarihî miras yapılarının düzenli temizlik ve bakımını ihmal etmek',
          'Geçmişteki bütün hataları abartılı biçimde güncel tartışmaların merkezine koymak',
          'Toplumsal uzlaşmayı sağlamak için eski anlaşmazlıkları hukuken affetmek',
          'Kültürel gelenekleri yeni kuşaklara aktarmakta yetersiz kalmak',
        ],
        0,
        'Sorunları halının altına süpürmek geçici olarak gizlemeyi, onların üzerinde yürümeyi sürdürmek ise çözülmemiş problemlerin etkisini yaşamaya devam etmeyi ifade eder.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        24,
        4,
        'İleri',
        '(I) Kırsal bölgelerde dijital altyapının güçlendirilmesi, yalnızca tarımsal üretimin izlenmesini kolaylaştırmaz. (II) Aynı zamanda genç nüfusun büyükşehirlere göç etmeden kendi yöresinde nitelikli eğitim ve uzaktan çalışma imkânlarına erişebilmesini sağlar.\nBu iki cümlede ifade edilenlerin anlamca en doğru biçimde birleştirilmiş hâli aşağıdakilerden hangisidir?',
        [
          'Kırsal alanlardaki dijital altyapı yatırımları, tarımsal üretimin takibini kolaylaştırmanın yanı sıra gençlerin yerlerinden ayrılmadan nitelikli eğitim ve uzaktan çalışma olanaklarına ulaşmasına da imkân tanır.',
          'Genç nüfusun büyükşehirlere göç etmesini engellemek için kırsal bölgelerdeki bütün tarımsal faaliyetlerin dijital ortama aktarılması zorunludur.',
          'Tarımsal üretimin artması yalnızca kırsal kesimde yaşayan gençlerin büyükşehirlerde eğitim görmesine bağlıdır.',
          'Dijital altyapı yatırımları kırsal kesimde uzaktan çalışmayı kolaylaştırsa da tarımsal üretim süreçlerine hiçbir katkı sunmaz.',
          'Büyükşehirlere göçü önlemenin tek yolu kırsal alanlarda geleneksel tarım yöntemlerini tamamen terk etmektir.',
        ],
        0,
        'İlk seçenek dijital altyapının hem tarımsal takibi kolaylaştırmasını hem de gençlerin göç etmeden eğitim ve çalışma imkânlarına erişimini eksiksiz birleştirir.',
        'Cümlede Anlam · Cümle Birleştirme'
      ),
      qTurkce(
        24,
        5,
        'Orta',
        '(I) İyi bir röportaj, yalnızca önceden hazırlanmış soruların sırayla okunmasından oluşmaz. (II) Görüşmeci, karşısındaki kişinin verdiği yanıtlardaki beklenmedik ayrıntıları yakalayarak o anda yeni sorular üretebilmelidir. (III) Bu esnek takip, söyleşiyi mekanik bir soru-cevap dökümünden çıkarıp canlı bir keşif sohbetine dönüştürür. (IV) Böylece okuyucu da konuğun yalnızca bilinen düşüncelerini değil, o an şekillenen içten tepkilerini görme fırsatı bulur. (V) Sonuç olarak röportaj sırasında konuşmacının yanıtlarını hiç dinlemeden sıradaki yazılı soruya geçmek anlatımı derinleştirir.\nBu parçadaki numaralanmış cümlelerden hangisi savunulan düşünceyle çelişmektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler yanıtları dikkatle izleyip yeni sorular üretmenin söyleşiyi derinleştirdiğini anlatırken V. cümle yanıtları dinlemeden yazılı soruya geçmenin derinleştireceğini söyleyerek açıkça çelişmektedir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        24,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde "yalnız" sözcüğü bağlaç görevinde kullanılmıştır?',
        [
          'Rapordaki veriler oldukça ikna edici, yalnız kaynakçadaki tarihleri yeniden denetlemeliyiz.',
          'Bu zorlu görevi yalnız deneyimli uzmanlar eksiksiz biçimde yürütebilir.',
          'Uzun yıllar boyunca dağ köyünde yalnız yaşamayı tercih etmişti.',
          'Yazar, öykülerinde büyük kentlerdeki yalnız insanların iç dünyasını anlatır.',
          'Gürültüden uzak, yalnız bir yaşam sürmek için kıyı kasabasına yerleşti.',
        ],
        0,
        'İlk cümlede "yalnız" sözcüğü iki yargıyı "ama / fakat" anlamıyla bağladığı için bağlaçtır; ikinci cümlede "sadece" anlamıyla edat, üçüncüde zarf, son ikisinde ise sıfat görevindedir.',
        'Dil Bilgisi · Sözcük Türleri'
      ),
      qTurkce(
        24,
        7,
        'Orta',
        'Aşağıdaki cümlelerin hangisinde virgül (,) kaldırıldığında cümlenin anlamı değişir?',
        [
          'Genç, yöneticiye toplantı tutanaklarını dikkatle okumasını önerdi.',
          'Sabah erkenden kalktı, çalışma masasına geçip notlarını düzenledi.',
          'Tarihçiler, sosyologlar ve iktisatçılar aynı panelde söz aldı.',
          'Raporun son bölümünü, beklenmedik aksaklıklara rağmen zamanında bitirdik.',
          'Evet, bu düzenlemenin yerel yönetimlerce benimsenmesi büyük önem taşıyor.',
        ],
        0,
        'İlk cümlede virgül kaldırıldığında "Genç yöneticiye..." bir sıfat tamlamasına dönüşür ve öneriyi yapan özne ("Genç") ortadan kaybolur; dolayısıyla virgül anlam karışıklığını önleme işleviyle kullanılmıştır.',
        'Noktalama İşaretleri · Virgülün İşlevi'
      ),
      qTurkce(
        24,
        8,
        'İleri',
        '(I) Bir toplumda okuryazarlık oranının yüksek olması, otomatik olarak eleştirel okuma kültürünün geliştiği anlamına gelmez. (II) Kişi teknik olarak yazıyı çözebildiği hâlde, okuduğu metindeki gizli varsayımları ve çıkar ilişkilerini sorgulamadan kabul edebilir. (III) Eleştirel okuma ise metni kimin, hangi kanıtlarla ve nasıl bir amaçla ürettiğini sorabilme alışkanlığıdır. (IV) Şehir içi tramvay hatlarının uzatılması, öğrencilerin kampüse ulaşım süresini yarı yarıya azaltmıştır. (V) Bu alışkanlık yerleştiğinde yurttaşlar bilgi tüketicisi olmaktan çıkıp bilinçli birer karar vericiye dönüşür.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        3,
        'Parça teknik okuryazarlık ile eleştirel okuma arasındaki farkı ele alırken IV. cümlede şehir içi tramvay hatlarının uzatılmasına geçilerek akış bozulmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        24,
        9,
        'İleri',
        '(I) Büyük müzik eserleri yalnızca ilk kez bestelendikleri çağın estetik kurallarını yansıtan tarihî belgeler değildir. (II) Çünkü bu eserler, her yeni çağdaki dinleyicinin kulaklarına kendi yaşam deneyimlerine göre taze anlamlar fısıldamaya devam eder. (III) Bir orkestra şefinin veya yorumcunun yüzyıllar önce yazılmış bir partisyona yeni bir soluk getirebilmesi de bu açık yapı sayesinde mümkün olur. (IV) Her ne kadar nota yazımı eserin temel iskeletini sabitlese de yorum farkları aynı yapıtı her konserde yeniden doğurur. (V) Dolayısıyla klasik müzik geleneği, geçmişi olduğu gibi donduran bir tekrar değil, canlı bir yeniden yaratım sürecidir.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'IV ve V', 'II ve IV'],
        2,
        'II. cümlede dinleyicinin yeni anlamlar bulması söylendikten sonra "Her ne kadar nota yazımı... sabitlese de yorum farkları..." diyen IV. cümle gelmeli, ardından "de bu açık yapı sayesinde mümkün olur" diyerek yorum farklarını açıklayan III. cümle sıralanmalıdır. Dolayısıyla III ve IV yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        24,
        10,
        'Orta',
        'Kentsel tasarımda yalnızca yüksek binalar ve geniş caddeler inşa etmek, yaşanabilir bir şehir kurmak için yeterli değildir. Bir mahallenin canlılığını belirleyen şey, evden çıkan bir kişinin yürüyüş mesafesinde bakkala, parka, okula ve duraklara güvenle ulaşıp ulaşamadığıdır. ---. Bu yüzden insan ölçeğini unutan dev projeler yerine, gündelik adımlara göre kurgulanan mahalleler daha sıcak ve güvenli bir yaşam sunar.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Sokakların yaya hareketine açık olduğu bir çevrede hem yerel esnaf canlanır hem de komşuluk ilişkileri güçlenir.',
          'Bu nedenle şehir dışındaki otoyolların genişletilmesi bütün mahalle sorunlarını kendiliğinden çözer.',
          'Sonuçta çok katlı alışveriş merkezleri, geleneksel sokak yaşamını her dönemden daha hareketli kılmıştır.',
          'Buna karşılık parkların yüksek duvarlarla çevrilmesi kent sakinlerinin yürüme alışkanlığını artırmaktadır.',
          'Nitekim mahalle ölçeğindeki okulların kent dışına taşınması öğrencilerin sosyalleşmesini hızlandırır.',
        ],
        0,
        'Boşluktan önce yaya mesafesi ve güvenlikten söz edilmiş, ardından "Bu yüzden insan ölçeğini..." denmiştir; sokakların yaya hareketine açık olmasının yerel esnafı ve komşuluğu güçlendirdiğini anlatan ilk seçenek tam köprü kurar.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        24,
        11,
        'Orta',
        'Bir düşünürün veya yazarın büyüklüğü, söylediği her cümlenin tartışmasız doğru olmasından gelmez. Asıl önem taşıyan nokta, kendisinden sonra gelenlerin düşünmek zorunda kalacağı kadar güçlü ve verimli sorular ortaya atabilmesidir. Büyük metinler, okura rahatlatıcı kesin yanıtlar dağıtan değil, zihindeki uyuşukluğu sarsarak yeni araştırmaların önünü açan metinlerdir.\nBu parçada vurgulanmak istenen temel görüş aşağıdakilerden hangisidir?',
        [
          'Düşünce yapıtlarının kalıcı değeri, hatasız yanıtlar vermekten çok yeni sorgulama ve araştırmaları tetiklemesinde yatar.',
          'Yazarların kendi görüşlerini değiştirme ihtimali okuyucunun esere olan güvenini her zaman yok eder.',
          'Tartışmaya açık sorular barındıran felsefi metinler akademik değerini kısa sürede kaybeder.',
          'Okur kitlesi genellikle soru soran metinler yerine kesin emir kipleriyle yazılmış kitapları tercih eder.',
          'Bilimsel ve edebî metinlerde sorgulamaya yer vermek yazarın bilgi eksikliğini gösterir.',
        ],
        0,
        'Metin büyüklüğün tartışmasız doğrularda değil, yeni sorularla zihni sarsıp araştırmaların önünü açabilmede olduğunu savunur.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        24,
        12,
        'Orta',
        'Su kaynaklarının yönetimi artık yalnızca baraj ve kanal inşa etmekten ibaret bir mühendislik meselesi olmaktan çıkmıştır. Kuraklığın sıklaştığı bir dünyada tarımsal sulama tekniklerinin yenilenmesi, şehir şebekelerindeki kayıp-kaçak oranlarının düşürülmesi ve havza bazlı iş birliği yaşamsal önem taşımaktadır. Su verimliliği sağlanmadıkça yalnızca yeni kaynak arayışlarına yönelmek, dibi delik bir kovayı sürekli doldurmaya çalışmak gibidir.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Su yönetiminin salt inşaat ve mühendislik yaklaşımının ötesinde çok boyutlu bir politika gerektirdiğine',
          'Şehir içi şebekelerdeki su kayıplarının azaltılmasının önemli bir adım olduğuna',
          'Tarımsal sulama yöntemlerinin güncellenmesinin kuraklıkla mücadelede yer tuttuğuna',
          'Verimlilik önlemleri alınmadan sadece yeni su kaynağı aramanın kalıcı çözüm sunmayacağına',
          'Baraj ve kanalların modern su yönetiminde artık hiçbir işlevinin kalmadığına',
        ],
        4,
        'Parça su yönetiminin "yalnızca baraj ve kanal inşa etmekten ibaret olmadığını" belirtir; bunların tamamen işlevsiz kaldığını öne sürmez.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        24,
        13,
        'İleri',
        'Günümüzde pek çok kurum, sorunların temel nedenlerini çözmek yerine kamuoyundaki algıyı düzeltmeye odaklanan kısa vadeli iletişim kampanyalarına yönelmektedir. Hizmet kalitesi iyileştirilmeden, şeffaflık sağlanmadan ve mağduriyetler giderilmeden yapılan parlak açıklamalar, ilk karşılaşmada geçici bir güven yaratsa da sahadaki gerçeklik değişmediği için hızla ters teper. Algı yönetiminin somut icraatın yerine konması, uzun vadede kurumsal itibarı daha derinden sarsar.\nBu parçada eleştirilen tutum aşağıdakilerden hangisidir?',
        [
          'Somut hizmet ve yapısal sorunları düzeltmek yerine yalnızca parlak iletişim kampanyalarıyla algı yönetmeye çalışmak',
          'Kamu kurumlarının yürüttüğü yeni projeleri yurttaşlara düzenli bültenlerle duyurması',
          'Hizmet kalitesini ölçmek amacıyla düzenli memnuniyet anketleri düzenlenmesi',
          'Kurumsal iletişim birimlerinde dil ve anlatım uzmanlarının görevlendirilmesi',
          'Yurttaşlardan gelen şikâyetlerin kayıt altına alınıp sınıflandırılması',
        ],
        0,
        'Metin hizmet kalitesi ve şeffaflık sağlanmadan yalnızca iletişim kampanyalarıyla algı düzeltmeye çalışılmasını eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        24,
        14,
        'Orta',
        'Bir fotoğrafın ya da filmin belgesel değer taşıması, yalnızca gerçek insanların ve gerçek mekânların görüntülenmesine bağlı değildir. Yönetmenin kurgu masasında görüntüleri hangi sırayla yan yana getirdiği, neyi vurgulayıp neyi dışarıda bıraktığı da anlatının anlamını kurar. Bu yüzden izleyici, gördüğü her belgesel görüntüyü çıplak gerçekliğin mutlak kopyası değil, belirli bir bakış açısıyla örülmüş bir yorum olarak okumalıdır.\nBu parçadan aşağıdaki yargıların hangisi çıkarılabilir?',
        [
          'Belgesel yapımlar gerçek görüntülere dayansa da seçme ve kurgulama süreci nedeniyle aynı zamanda bir yorum taşır.',
          'Kurgulanmış filmler hiçbir zaman tarihsel veya toplumsal gerçeklik hakkında bilgi veremez.',
          'Belgesel sinemada gerçek mekânlar yerine mutlaka stüdyo dekorları tercih edilmelidir.',
          'İzleyicilerin belgesel filmleri kurgu romanlarla tamamen aynı yöntemle izlemesi gerekir.',
          'Bir belgeselin nesnel sayılabilmesi için çekimlerin hiç kesilmeden tek planda sunulması şarttır.',
        ],
        0,
        'Parça yönetmenin seçme ve kurgu tercihlerinin anlamı kurduğunu, dolayısıyla izleyicinin belgeseli de bir bakış açısı içeren yorum olarak okuması gerektiğini vurgular.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        24,
        15,
        'Orta',
        `${T24_PARCA_15_16}\nBu parçada kent tarımı uygulamalarının temel işlevlerinden biri olarak aşağıdakilerden hangisi belirtilmiştir?`,
        [
          'Kent sakinlerine toprağı, mevsim döngülerini ve gıda emeğini yeniden hatırlatan toplumsal öğrenme alanı sunmak',
          'Ülkenin bütün tahıl ve sanayi bitkisi ihtiyacını yalnızca şehir içi bahçelerden karşılamak',
          'Tarım arazilerinin tümünü konut ve ticaret alanlarına dönüştürmeyi hızlandırmak',
          'Kırsal kesimde yaşayan çiftçilerin tamamını büyük kent merkezlerine taşımak',
          'Gıda üretim süreçlerini tamamen otomatik kapalı fabrikalara devretmek',
        ],
        0,
        'İkinci cümlede kent bahçelerinin üretimden kopmuş kentlilere toprağı, mevsim döngülerini ve gıdanın emeğini hatırlatan öğrenme alanları işlevi gördüğü açıkça belirtilmiştir.',
        'Bağlı Paragraf · Ana Düşünce'
      ),
      qTurkce(
        24,
        16,
        'İleri',
        `${T24_PARCA_15_16}\nBu parçaya göre kent bahçelerinin yeni bir komşuluk ve dayanışma kültürü üretmesinin nedeni aşağıdakilerden hangisidir?`,
        [
          'Farklı yaş ve gelir gruplarından insanların aynı toprakta ortak bir uğraşta buluşması',
          'Belediyelerin bütün bahçe ürünlerini ücretsiz olarak dağıtması',
          'Şehir merkezlerindeki büyük marketlerin tamamen kapatılması',
          'Komşular arasındaki bütün ticari ilişkilerin yasalarla düzenlenmesi',
          'Kent tarımının yalnızca aynı meslek grubundan kişilere açık tutulması',
        ],
        0,
        'Son cümlede açıkça "Farklı yaş ve gelir gruplarından insanların aynı toprakta buluşması"nın komşuluk ve dayanışma kültürü ürettiği belirtilmiştir.',
        'Bağlı Paragraf · Neden-Sonuç'
      ),
      qTurkce(
        24,
        17,
        'Orta',
        `${T24_MANTIK_17_20}\nBu bilgilere göre 1’den 5’e kadar stantlarda satılan ürünlerin sırası aşağıdakilerden hangisidir?`,
        [
          'Zeytin – Domates – Peynir – Elma – Bal',
          'Zeytin – Elma – Peynir – Domates – Bal',
          'Zeytin – Bal – Peynir – Elma – Domates',
          'Zeytin – Domates – Elma – Bal – Peynir',
          'Domates – Zeytin – Peynir – Elma – Bal',
        ],
        0,
        '1. stant Zeytin (İrem), 3. stant Peynir’dir. Bal, Elma’nın hemen sağında olduğundan boş yerler arasında tek ardışık ikili 4. stant Elma (Hasan) ve 5. stant Bal şeklindedir. Geriye 2. standa Domates (Lale) kalır.',
        'Sözel Mantık · Sıralama'
      ),
      qTurkce(
        24,
        18,
        'Orta',
        `${T24_MANTIK_17_20}\nBu bilgilere göre Kemal ve Murat’ın stant numaraları ile sattıkları ürünler aşağıdakilerden hangisinde doğru verilmiştir?`,
        [
          'Kemal: 3 / Peynir – Murat: 5 / Bal',
          'Kemal: 5 / Bal – Murat: 3 / Peynir',
          'Kemal: 2 / Domates – Murat: 5 / Bal',
          'Kemal: 3 / Peynir – Murat: 4 / Elma',
          'Kemal: 4 / Elma – Murat: 5 / Bal',
        ],
        0,
        '1. stant İrem, 2. stant Lale (Domates) ve 4. stant Hasan (Elma)dır. Kemal ve Murat’a 3 ve 5. stantlar kalır; 3. stant Murat olmadığından ve Kemal < Murat olduğundan Kemal 3. stantta Peynir, Murat 5. stantta Bal satmaktadır.',
        'Sözel Mantık · Eşleştirme'
      ),
      qTurkce(
        24,
        19,
        'İleri',
        `${T24_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          '2. stantta Domates satılmaktadır.',
          'Lale ile Hasan’ın stantları arasında yalnızca bir stant vardır.',
          'Kemal’in standı, Lale’nin standının hemen sağındadır.',
          '4. stantta Elma satılmaktadır.',
          'Murat’ın standı, Hasan’ın standının hemen solundadır.',
        ],
        4,
        'Hasan 4. stantta (Elma), Murat ise 5. stantta (Bal) yer almaktadır; dolayısıyla Murat’ın standı Hasan’ın standının solunda değil hemen sağındadır.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        24,
        20,
        'İleri',
        `${T24_MANTIK_17_20}\nStant numarasına göre 2. ve 4. sırada yer alan kişilerin adları sırasıyla aşağıdakilerden hangisidir?`,
        [
          'Lale – Hasan',
          'Hasan – Lale',
          'Lale – Kemal',
          'Kemal – Hasan',
          'İrem – Hasan',
        ],
        0,
        'Soldan sağa 1: İrem, 2: Lale, 3: Kemal, 4: Hasan, 5: Murat şeklinde dizildiğinden 2. ve 4. sıradaki kişiler Lale ve Hasan’dır.',
        'Sözel Mantık · Konum Belirleme'
      ),
    ]
  ),

  // =========================================================================
  // TEST 25
  // =========================================================================
  buildTurkcePack(
    25,
    'Türkçe Karma Deneme · Test 25',
    'Yazım kuralları, tümleç/nesne eksikliği, dijital arşivcilik metni ve sınav salonları mantık soruları.',
    [
      qTurkce(
        25,
        1,
        'Orta',
        'Tarihî olayları incelerken yalnızca merkezî devlet arşivlerine dayanmak, taşradaki yerel dinamikleri --- neden olur; bu boşluğu doldurmak için bölgesel kaynaklara yönelmek anlatımı ---.',
        [
          'atlamamıza - bütünleştirir',
          'büyütmemize - daraltır',
          'hatırlamamıza - koparır',
          'gizlememize - zayıflatır',
          'sabitlememize - sınırlar',
        ],
        0,
        'Merkezle yetinmenin yerel dinamikleri "atlamamıza" yol açmasına karşılık bölgesel kaynakların anlatımı "bütünleştirmesi" anlamca en uygun tamamlamadır.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        25,
        2,
        'Orta',
        'Nitelikli bir kamu hizmeti, yurttaşların başvurusunu yalnızca biçimsel kurallara göre --- değil; karşılaşılan somut mağduriyeti hakkaniyet çerçevesinde --- da odaklanır.',
        [
          'sıralamaya - gidermeye',
          'ertelemeye - gizlemeye',
          'kısaltmaya - büyütmeye',
          'reddetmeye - unutmaya',
          'sınırlamaya - tekrarlamaya',
        ],
        0,
        'Başvuruyu salt biçimsel olarak "sıralamaya" odaklanmak yerine somut mağduriyeti "gidermeye" yönelmek anlam bütünlüğünü kurar.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        25,
        3,
        'İleri',
        'Felsefeci, "çağın gürültüsüne kulak kesilirken kendi iç sesinin pusulasını kıran insan, her rüzgârda yön değiştiren bir yelkenliye döner" sözüyle modern bireyin açmazına dikkat çekti.\nBu cümledeki "her rüzgârda yön değiştiren bir yelkenliye dönmek" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Kalıcı değer ve ilkelerden yoksun kalıp geçici eğilimlere göre sürekli tutum değiştirmek',
          'Denizcilik ve ulaşım alanındaki teknik gelişmelere hızla uyum sağlamak',
          'Toplumsal tartışmalarda her zaman çoğunluğun savunduğu görüşü desteklemek',
          'Farklı kültürlerin yaşam biçimlerini yakından tanımak için yolculuklar yapmak',
          'Kendi kararlarını alırken yalnızca bilimsel raporlara göre hareket etmek',
        ],
        0,
        'İç pusulasını kaybedip her rüzgârda yön değiştirmek, sabit bir düşünsel/ahlaki ilkeye dayanmayıp dış etkiler ve geçici modalarla savrulmak anlamına gelir.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        25,
        4,
        'Orta',
        'Bir dilin söz varlığı başka dillerden ödünç sözcükler alabilir; ancak dilin kendi yapım ekleri üretkenliğini koruduğu sürece bu etkileşim dilin özgün kimliğini bozmaz.\nBu cümleden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?',
        [
          'Yeni sözcük türetme gücü canlı kalan bir dil, yabancı kelimelerle etkileşime girse bile özgünlüğünü sürdürebilir.',
          'Başka dillerden tek bir sözcük bile alan her dil kısa sürede yapısal özelliklerini tamamen kaybeder.',
          'Dil bilimciler, yapım eklerinin kullanımını azaltarak yabancı terimlerin doğrudan alınmasını önermektedir.',
          'Diller arasındaki kelime alışverişi yalnızca yazılı edebiyatın zayıf olduğu dönemlerde görülür.',
          'Özgün kimliğini koruyan dillerin başka kültürlerle hiçbir tarihsel teması olmamıştır.',
        ],
        0,
        'Cümle ödünç sözcük alınsa bile kendi yapım ekleri üretkenliğini korudukça dilin özgün kimliğinin bozulmayacağını vurgulamaktadır.',
        'Cümlede Anlam · Kesin Çıkarım'
      ),
      qTurkce(
        25,
        5,
        'Orta',
        '(I) Ekonomik kalkınmada sanayi üretiminin yanı sıra bilimsel araştırma ve tasarım kapasitesi de belirleyici bir güçtür. (II) Başka ülkelerde geliştirilmiş teknolojileri yalnızca montajlayarak üretmek, yüksek katma değer yaratmayı sınırlar. (III) Buna karşılık temel bilime ve özgün tasarıma yapılan uzun vadeli yatırımlar, dışa bağımlılığı azaltarak rekabet gücünü artırır. (IV) Nitekim nitelikli insan kaynağına yatırım yapan ekonomiler, küresel dalgalanmalara karşı daha dayanıklı hâle gelir. (V) Bu çerçevede yalnızca temel bilime ayrılan kaynakları kısmak teknolojik bağımsızlığı hızlandırır.\nBu parçadaki numaralanmış cümlelerden hangisi parçanın ana düşüncesine aykırı bir yargı içermektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler temel bilime, tasarıma ve insan kaynağına yatırımın bağımsızlığı ve dayanıklılığı artırdığını savunurken V. cümle kaynakları kısmanın bağımsızlığı hızlandıracağını ileri sürerek parçaya ters düşmektedir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        25,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?',
        [
          'Komisyonun hazırladığı taslak metin orjinal öneriler içermesine rağmen birkaç maddede düzeltme gerektirdi.',
          'Toplantıda dile getirilen her şey tutanak altına alınarak ilgili birimlere iletildi.',
          'Kolektif bir çalışmanın ürünü olan rapor, yıl sonu değerlendirmesinde büyük beğeni topladı.',
          'Yanlış hesaplamaların önüne geçmek için veriler iki ayrı uzman tarafından denetlendi.',
          'Yıllardır süren proje, yerel yönetimlerin de katkısıyla nihayet hayata geçirildi.',
        ],
        0,
        '"orijinal" sözcüğü ilk i’den sonra ikinci "i" ile yazılır ("orjinal" biçimindeki yazım yanlıştır).',
        'Yazım Kuralları · Yabancı Kökenli Sözcükler'
      ),
      qTurkce(
        25,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde öge eksikliğinden kaynaklanan bir anlatım bozukluğu vardır?',
        [
          'Yeni kültür merkezine büyük önem veriyor, haftada en az iki kez ziyaret ediyorduk.',
          'Arşiv görevlisi, eski kayıtları taradıktan sonra gerekli belgeleri dosyaya ekledi.',
          'Komisyon üyeleri, önerilen düzenlemeyi görüşmek üzere sabah saatlerinde toplandı.',
          'Yazarın son romanı, farklı toplumsal kesimlerden okurların ilgisini çekmeyi başardı.',
          'Bölgesel kalkınma planı kapsamında ilçedeki tarihi hamamın onarımı tamamlandı.',
        ],
        0,
        'İlk cümlede "Yeni kültür merkezine" dolaylı tümleci ilk yükleme ("önem veriyor") bağlanmakta, ancak ikinci yüklem ("ziyaret ediyorduk") belirtili nesne ("orayı / kültür merkezini") gerektirdiği hâlde nesne eksik bırakılmıştır.',
        'Anlatım Bozukluğu · Nesne Eksikliği'
      ),
      qTurkce(
        25,
        8,
        'İleri',
        '(I) Bir toplumda gönüllülük kültürünün gelişmesi, yalnızca acil yardım kampanyalarına katılım oranıyla ölçülemez. (II) Mahalle ölçeğindeki eğitim desteklerinden çevre temizliğine kadar düzenli sivil katılım biçimleri de bu kültürün temel göstergeleridir. (III) Kamu binalarındaki enerji tasarrufu için güneş panellerinin çatı eğimi mühendislik hesaplarıyla belirlenir. (IV) Gönüllü çalışmalarda yer alan bireyler, yalnızca başkalarına fayda sağlamakla kalmaz, ortak yaşama sorumluluğunu da içselleştirir. (V) Böylece sivil inisiyatifler, toplumsal dayanışma ağlarını kalıcı biçimde güçlendirir.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        2,
        'Parça gönüllülük ve sivil katılım kültürünü anlatırken III. cümlede kamu binalarındaki güneş panellerinin çatı eğimine geçilerek akış bozulmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        25,
        9,
        'İleri',
        '(I) Ancak bu teknik hızın gölgesinde kalan önemli bir nokta, kararın doğruluğu kadar hangi gerekçeyle alındığının da açık olmasıdır. (II) Modern yönetim sistemleri, büyük veri analizleri sayesinde geçmişe kıyasla çok daha kısa sürede karar üretebilmektedir. (III) Nitekim kamu hizmetlerinde yurttaşlar, yalnızca hızlı değil aynı zamanda anlaşılır ve denetlenebilir yanıtlar bekler. (IV) Çünkü gerekçesi açıklanmayan en hızlı karar bile keyfîlik şüphesini ortadan kaldıramaz. (V) Bu nedenle hız odaklı dijital sistemler, şeffaflık ilkesiyle desteklendiğinde gerçek bir kurumsal iyileşme sağlar.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'II ve IV', 'III ve IV', 'IV ve V'],
        0,
        '"Ancak bu teknik hızın..." bağlacıyla başlayan I. cümle giriş cümlesi olamaz; önce büyük veri ve karar hızını tanıtan II. cümle gelmeli, ardından I. cümle sıralanmalıdır. Dolayısıyla I ve II yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        25,
        10,
        'Orta',
        'Edebiyat uyarlamaları söz konusu olduğunda izleyiciler arasında sıkça görülen bir beklenti, filmin romandaki her sahneyi birebir ekrana taşımasıdır. Oysa sinema ile edebiyat, zamanı ve duyguları aktarmada tamamen farklı araçlara sahip iki ayrı sanat dalıdır. Romanda sayfalarca süren bir iç monoloğu filmde aynen seslendirmeye çalışmak, çoğu zaman sinemanın görsel gücünü zayıflatır. ---.\nBu parçanın sonuna düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Dolayısıyla başarılı bir uyarlama, kaynak metni harfiyen kopyalayan değil, onun ruhunu sinemanın kendi diliyle yeniden kuran çalışmadır.',
          'Bu yüzden edebiyat eserlerinin sinemaya uyarlanması bütün ülkelerde kesin kurallarla yasaklanmalıdır.',
          'Sonuçta uzun romanların yerine yalnızca kısa tiyatro oyunlarının filme çekilmesi daha ekonomik olur.',
          'Buna karşılık sinema yönetmenlerinin çekim öncesinde uyarlanacak kitabı okumamaları özgünlüğü artırır.',
          'Nitekim izleyicilerin tamamı edebiyat uyarlamalarını yalnızca tarihî belgesel olarak değerlendirir.',
        ],
        0,
        'İki sanatın araçlarının farklı olduğu ve birebir aktarımın görsel gücü zayıflattığı belirtildikten sonra, başarılı uyarlamanın metnin ruhunu sinema diliyle kurması gerektiğini söyleyen ilk seçenek parçayı tutarlı biçimde kapatır.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        25,
        11,
        'Orta',
        'Bilimsel bir tartışmada karşı tarafın iddiasını çürütmenin en dürüst yolu, onun savunduğu tezin en güçlü hâlini ele alıp incelemektir. Karşı görüşü bilerek basitleştirip zayıf bir karikatüre dönüştürdükten sonra eleştirmek, tartışmayı kazanmış gibi görünmenizi sağlasa da gerçeğe yaklaşmanıza hiçbir katkı sunmaz. Entelektüel olgunluk, kolay hedefler icat etmekten değil, en zorlu itirazlarla yüzleşmekten geçer.\nBu parçada vurgulanan ana düşünce aşağıdakilerden hangisidir?',
        [
          'Dürüst bir tartışma, karşı görüşü çarpıtıp zayıflatmayı değil, onun en güçlü argümanlarıyla yüzleşmeyi gerektirir.',
          'Tartışmalarda rakibin zayıf noktalarını öne çıkarmak bilimsel ilerlemenin temel yöntemidir.',
          'Farklı görüşlerin basitleştirilerek sunulması toplumun bilimsel konuları anlamasını kolaylaştırır.',
          'Entelektüel olgunluk yalnızca hiçbir karşıt görüşün bulunmadığı toplantılarda gelişebilir.',
          'Bilimsel tartışmalarda amaç hakikate ulaşmak değil, dinleyiciler önünde üstünlük kurmaktır.',
        ],
        0,
        'Parça karşı görüşü karikatürize edip basitleştirerek eleştirmenin kolaycılığını reddedip en güçlü hâliyle yüzleşmeyi savunmaktadır.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        25,
        12,
        'Orta',
        'Şehirlerdeki tarihî çarşılar ve pazar yerleri, modern alışveriş merkezlerinin kapalı ve iklimlendirilmiş yapılarından farklı bir mekânsal deneyim sunar. Sokak dokusuyla iç içe geçmiş bu alanlarda hava durumu, mevsim geçişleri ve mahalle esnafının gündelik selamlaşmaları alışverişin ayrılmaz bir parçasıdır. Böylece ticaret, steril bir tüketim işleminden çıkarak kentin sosyal nabzının attığı canlı bir kamusal deneyime dönüşür.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Tarihî çarşıların kentin sosyal yaşamıyla doğrudan bütünleştiğine',
          'Modern alışveriş merkezlerinin daha kapalı ve kontrollü bir ortam sunduğuna',
          'Geleneksel pazar yerlerinde alışverişin insan ilişkileriyle iç içe gerçekleştiğine',
          'Mevsim ve sokak atmosferinin çarşı deneyiminin bir parçası olduğuna',
          'Tarihî çarşılarda satılan ürünlerin fiyatlarının her zaman daha ucuz olduğuna',
        ],
        4,
        'Parçada ürün fiyatlarının daha ucuz olduğuna dair herhangi bir bilgi veya karşılaştırma yoktur.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        25,
        13,
        'İleri',
        'Akademik değerlendirmelerde araştırmacıların niteliğini yalnızca yayımladıkları makale sayısıyla ölçmek, bilimsel üretimi niceliksel bir yarışa dönüştürmektedir. Sayı baskısı arttıkça aynı verileri küçük değişikliklerle parçalara bölerek birden çok makale çıkarmak yaygınlaşmakta, derinlikli ve uzun soluklu araştırmalar ise geri plana düşmektedir. Oysa bilime kalıcı katkı, her yıl onlarca tekrar metin üretmekle değil, gerçek bir soruna yeni bir açıklık getiren az sayıda sağlam çalışmayla sağlanır.\nBu parçada eleştirilen değerlendirme anlayışı aşağıdakilerden hangisidir?',
        [
          'Bilimsel değeri araştırmanın niteliği ve derinliği yerine yayımlanan çalışma sayısıyla ölçmek',
          'Uzun soluklu araştırmaların finansmanı için çok yıllık bütçe planlaması yapmak',
          'Akademik dergilerde hakemlik süreçlerinin titizlikle yürütülmesini istemek',
          'Farklı üniversitelerden araştırmacıların ortak çalışmalar yürütmesini teşvik etmek',
          'Araştırma verilerinin başka akademisyenlerin incelemesine açık tutulması',
        ],
        0,
        'Parça bilimsel niteliğin yalnızca yayın sayısıyla ölçülmesini ve bunun yol açtığı parçalama-tekrar eğilimini eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        25,
        14,
        'Orta',
        'Bir liderin veya idarecinin kriz zamanlarında soğukkanlı kalabilmesi, duygusuz olduğu anlamına gelmez. Aksine panik anında doğru bilgiyi ayıklayabilmek, ekip üyelerine yön gösterebilmek ve aceleci tepkilerin yol açacağı ek zararları önlemek yüksek bir özdenetim gerektirir. Duygularını bastırmakla değil, duygusal baskı altında muhakeme berraklığını koruyabilmekle kriz yönetilir.\nBu parçadan aşağıdaki yargıların hangisi çıkarılabilir?',
        [
          'Krizlerde soğukkanlı kalabilmek duygusuzluk değil, baskı altında sağlıklı muhakeme gücünü koruyabilmektir.',
          'İdarecilerin kriz dönemlerinde ekip üyelerinden hiçbir bilgi almadan tek başına karar vermesi gerekir.',
          'Panik ortamlarında hızlı verilen ani tepkiler zararların tamamen önlenmesini sağlar.',
          'Yüksek özdenetim yalnızca rutin ve sakin dönemlerde geliştirilebilen bir beceridir.',
          'Kriz yönetimi süreçlerinde doğru bilgi toplamak yerine duygusal kararlar öne çıkarılmalıdır.',
        ],
        0,
        'İlk ve son cümleler soğukkanlılığın duygusuzluk olmadığını, duygusal baskı altında muhakeme berraklığını koruyabilmek olduğunu açıkça ifade etmektedir.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        25,
        15,
        'Orta',
        `${T25_PARCA_15_16}\nBu parçada dijital arşivciliğin oluşturabileceği sakınca olarak aşağıdakilerden hangisi gösterilmiştir?`,
        [
          'Her bilginin süresiz saklanmasının, bireylerin geçmiş hatalarını geride bırakıp yeni bir başlangıç yapma olanağını daraltması',
          'Dijital verilerin fiziki kâğıt belgelere kıyasla çok daha hızlı aşınıp kaybolması',
          'Tarihsel belgelerin gelecek kuşaklar tarafından okunmasının teknik olarak imkânsızlaşması',
          'Arşiv kurumlarının yalnızca görsel materyalleri saklamaya yönelmesi',
          'Elektronik kayıtların kamusal denetime tamamen kapatılması',
        ],
        0,
        'İkinci cümlede verilerin ömür boyu erişilebilir tutulmasının, bireylerin geçmiş hatalarından sıyrılıp yeni bir başlangıç yapma olanağını daraltabileceği açıkça belirtilmiştir.',
        'Bağlı Paragraf · Ana Düşünce'
      ),
      qTurkce(
        25,
        16,
        'İleri',
        `${T25_PARCA_15_16}\nBu parçaya göre dijital çağda hukuki bir ilke olarak tartışılan "neyin arşivden çıkarılacağı" sorusunun temel gerekçesi aşağıdakilerden hangisidir?`,
        [
          'Bireyin mahremiyetini ve saygınlığını koruma gereksinimi',
          'Sunucu ve depolama cihazlarının elektrik maliyetlerini düşürme zorunluluğu',
          'Tarihsel olayların kronolojik sıralamasını sadeleştirme amacı',
          'Kâğıt tabanlı kütüphanelerin ziyaretçi sayısını artırma hedefi',
          'Resmî kurumların belge üretme hızını azaltma politikası',
        ],
        0,
        'Son cümlede açıkça "bireyin mahremiyeti ve saygınlığı adına" ifadesiyle temel gerekçe ortaya konmuştur.',
        'Bağlı Paragraf · Gerekçe'
      ),
      qTurkce(
        25,
        17,
        'Orta',
        `${T25_MANTIK_17_20}\nBu bilgilere göre 1. salonda sınava giren adaylar aşağıdakilerden hangisinde doğru verilmiştir?`,
        ['K, L, R', 'K, L, S', 'K, R, S', 'M, K, L', 'P, K, L'],
        0,
        'P 2. salondadır. M ve N farklı salonlarda olup 1. salonda bulunmadıklarından biri 2. salona (2. salon 2 aday ile dolar), diğeri 3. salona yerleşir. Aynı salonda bulunan K ve L yalnızca 3 adaylık 1. salona yerleşebilir. R 3. salona yerleşmediğinden 1. salona girer (1. salon: K, L, R ile dolar) ve S 3. salona kalır.',
        'Sözel Mantık · Küme Dağıtımı'
      ),
      qTurkce(
        25,
        18,
        'Orta',
        `${T25_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'S, 3. salonda sınava girmektedir.',
          'R ve K aynı salonda sınava girmektedir.',
          'N, 2. salonda sınava giriyor olabilir.',
          'M, 3. salonda sınava giriyor olabilir.',
          'S ve P aynı salonda sınava girmektedir.',
        ],
        4,
        'P kesinlikle 2. salonda (M veya N ile), S ise kesinlikle 3. salonda (N veya M ile) sınava girmektedir; bu nedenle S ve P’nin aynı salonda olması imkânsızdır.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        25,
        19,
        'İleri',
        `${T25_MANTIK_17_20}\nBu bilgilere göre;\nI. M ve P\nII. N ve S\nIII. L ve S\naday çiftlerinden hangileri aynı salonda sınava giriyor olabilir?`,
        ['Yalnız I', 'Yalnız II', 'I ve II', 'II ve III', 'I, II ve III'],
        2,
        'M ve N; 2. salon (P’nin yanı) ve 3. salon (S’nin yanı) arasında yer değiştirebildiğinden M ve P aynı salonda, N ve S de aynı salonda olabilir; ancak L 1. salonda, S 3. salonda olduğundan L ve S aynı salonda olamaz.',
        'Sözel Mantık · Olasılık Analizi'
      ),
      qTurkce(
        25,
        20,
        'İleri',
        `${T25_MANTIK_17_20}\nTüm adayların hangi salonda sınava girdiğinin kesinleşmesi için aşağıdakilerden hangisinin bilinmesi yeterlidir?`,
        [
          'M’nin 2. salona yerleştirildiğinin',
          'K ve L’nin 1. salonda olduğunun',
          'S’nin 3. salonda olduğunun',
          'R’nin 1. salona yerleştirildiğinin',
          'P’nin 2. salonda olduğunun',
        ],
        0,
        'K, L, R (1. salon), P (2. salon) ve S (3. salon) zaten kesindir. M’nin 2. salonda olduğu bilinirse N otomatik olarak 3. salona yerleşir ve tüm dağılım kesinleşir.',
        'Sözel Mantık · Yeterli Bilgi'
      ),
    ]
  ),
];
