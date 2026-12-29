import { AnayasaTestPack } from '../../../types/exam';
import { buildTurkcePack, qTurkce } from './helpers';

const T11_PARCA_15_16 =
  'Kentsel bellek yalnızca anıtsal yapılarda değil, mahalle aralarındaki küçük esnaf dükkânlarının vitrinlerinde, sokak adlarının çağrışımlarında ve gündelik karşılaşma mekânlarında da yaşar. Bir şehrin fiziki dokusu hızla dönüştürüldüğünde, yalnızca taş ve beton değil, o mekânların etrafında örülmüş toplumsal alışkanlıklar da silinir. Bu nedenle kentsel koruma politikaları, tekil yapıları müzeleştiren dar bir yaklaşımdan sıyrılıp mahalle kültürünü ayakta tutan sosyal ağları da gözetmek zorundadır. Aksi hâlde dış cephesi restore edilmiş ancak ruhu ve sakinleri değişmiş yapay dekor kentlerle karşılaşmak kaçınılmaz olur.';

const T11_MANTIK_17_20 =
  'Beş katlı bir apartmanın 1’den 5’e kadar numaralandırılmış her katında yalnızca bir kişi oturmaktadır. Ahmet, Burcu, Cem, Deniz ve Elif adlı bu kişilerin meslekleri avukatlık, doktorluk, eczacılık, mimarlık ve öğretmenliktir.\n' +
  'Kişilerin oturdukları katlar ve meslekleriyle ilgili şunlar bilinmektedir:\n' +
  '• Cem, 3. katta oturmaktadır ve doktor değildir.\n' +
  '• Mimar, 1. katta oturmaktadır.\n' +
  '• Avukat, öğretmenin hemen üstündeki katta oturmaktadır.\n' +
  '• Elif eczacıdır ve Deniz’in iki kat altında oturmaktadır.\n' +
  '• Ahmet mimar değildir; Burcu’nun oturduğu kat, Ahmet’in oturduğu kattan daha aşağıdadır.';

const T12_PARCA_15_16 =
  'Dijital platformların içerik üretimini hızlandırdığı çağımızda okuma alışkanlığı da niceliksel bir bolluk içinde niteliksel bir dönüşüm geçirmektedir. Uzun soluklu metinlerin gerektirdiği sabır ve derinleşme yerine, anlık tepkilere açık kısa özetler tercih edilmektedir. Oysa karmaşık toplumsal sorunları kavrayabilmek, düşünceler arasındaki ince nedensellik bağlarını sabırla takip edebilen bir zihinsel disiplin gerektirir. Bilgiye erişimin kolaylaşması, o bilginin eleştirel süzgeçten geçirilip anlamlı bir bütüne dönüştürüldüğü anlamına gelmez.';

const T12_MANTIK_17_20 =
  'K, L, M, N, P, R ve S adlı yedi şirket, bir belediyenin Altyapı, Kültür ve Çevre komisyonlarına başvuruda bulunmuştur. Her şirket yalnızca bir komisyona başvurmuştur.\n' +
  'Başvurularla ilgili şunlar bilinmektedir:\n' +
  '• Çevre komisyonuna toplam 3 şirket, Altyapı ve Kültür komisyonlarına ise 2’şer şirket başvurmuştur.\n' +
  '• M ve N aynı komisyona başvurmuştur.\n' +
  '• K Altyapı komisyonuna, P ise Kültür komisyonuna başvurmuştur.\n' +
  '• L ve S farklı komisyonlara başvurmuştur ve ikisi de Kültür komisyonuna başvurmamıştır.\n' +
  '• R, P ile aynı komisyona başvurmuştur.';

const T13_PARCA_15_16 =
  'Bilim tarihinde köklü sıçramalar, çoğunlukla mevcut verilerin üzerine yeni gözlemler eklenmesiyle değil, o verilerin yorumlandığı kuramsal çerçevenin bütünüyle sorgulanmasıyla gerçekleşmiştir. Thomas Kuhn’un vurguladığı gibi olağan bilim dönemlerinde araştırmacılar, egemen paradigmanın sunduğu kurallar içinde bulmaca çözer gibi çalışırlar. Ancak yerleşik modelin açıklamakta yetersiz kaldığı aykırılıklar biriktiğinde, eski çerçeve yerini dünyaya yeni bir pencereden bakan alternatif bir paradigmaya bırakır. Bu kırılma yalnızca teknik bir düzeltme değil, bilimsel kavramların anlam dünyasını baştan kuran bir zihniyet değişimidir.';

const T13_MANTIK_17_20 =
  'Lokomotifin hemen arkasından başlayarak 1’den 5’e kadar numaralandırılmış beş vagonlu bir trenin her vagonunda yalnızca bir yolcu bulunmaktadır. Arda, Berk, Canan, Derya ve Emre adlı bu yolcular Ankara, Bursa, Eskişehir, İzmir ve Konya şehirlerine gitmektedir.\n' +
  'Yolcular ve gittikleri şehirlerle ilgili şunlar bilinmektedir:\n' +
  '• 1. vagonda oturan yolcu Bursa’ya gitmektedir ve bu yolcu Arda değildir.\n' +
  '• Emre, 4. vagonda oturmaktadır; ancak Eskişehir’e ve Konya’ya gitmemektedir.\n' +
  '• Ankara’ya giden yolcu, İzmir’e giden yolcunun hemen önündeki (bir küçük numaralı) vagonda oturmaktadır.\n' +
  '• Canan Eskişehir’e gitmektedir; oturdukları vagon numaraları bakımından Canan < Arda < Emre sıralaması geçerlidir.\n' +
  '• Derya Konya’ya gitmektedir ve 2. vagonda değildir.';

const T14_PARCA_15_16 =
  'Hukuk metinlerinin dili, gündelik konuşma dilinin esnekliğinden farklı olarak yoruma açık keyfîliği en aza indirmeyi hedefler. Bununla birlikte mutlak bir anlam kapalılığı yaratmak da hukukun toplumsal hayata uygulanabilirliğini zedeler. Kanun koyucu, hem normun öngörülebilirliğini sağlayacak kadar açık ve net kavramlar seçmeli hem de değişen toplumsal koşullara uyarlanabilecek makul bir değerlendirme alanı bırakmalıdır. Dolayısıyla ideal hukuki üslup, soyut kavramlarla somut olaylar arasında dengeli bir köprü kurabilen ölçülü bir anlatımdır.';

const T14_MANTIK_17_20 =
  'Bir halk kütüphanesine bağışlanan A, B, C, D, E, F ve G adlı yedi kitap; Roman, Tarih ve Şiir raflarına yerleştirilmiştir. Her kitap yalnızca bir rafa konulmuştur.\n' +
  'Kitapların yerleştirilmesiyle ilgili şunlar bilinmektedir:\n' +
  '• Tarih rafına toplam 3 kitap, Roman ve Şiir raflarına ise 2’şer kitap yerleştirilmiştir.\n' +
  '• A ve B aynı rafa konulmuştur, ancak bu raf Tarih rafı değildir.\n' +
  '• C, Şiir rafına konulmuştur.\n' +
  '• D ve E farklı raflara konulmuştur.\n' +
  '• F ve G aynı rafa konulmuştur.';

const T15_PARCA_15_16 =
  'İnsan faaliyetlerinin yerkürenin jeolojik ve ekolojik dengelerini kalıcı biçimde dönüştürdüğü çağımızı tanımlamak için kullanılan "Antroposen" kavramı, doğa ile kültür arasındaki geleneksel ayrımı geçersiz kılmaktadır. Artık iklim krizi, yalnızca atmosferdeki karbon oranlarıyla açıklanan teknik bir doğa olayı değil; üretim biçimleri, tüketim alışkanlıkları ve adalet talepleriyle iç içe geçmiş politik bir meseledir. Bu nedenle çevresel sürdürülebilirlik, doğayı insanın dışındaki pasif bir kaynak deposu olarak gören yaklaşımlar terk edilmedikçe kalıcı bir çözüme kavuşamaz.';

const T15_MANTIK_17_20 =
  'Bir araştırma laboratuvarında Pazartesi’den Cuma’ya kadar beş iş gününde her gün yalnızca bir numune (K, L, M, N, P) incelenecek ve her numune farklı bir sıcaklıkta (10°C, 20°C, 30°C, 40°C, 50°C) test edilecektir.\n' +
  'Test programıyla ilgili şunlar bilinmektedir:\n' +
  '• K numunesi Çarşamba günü ve 30°C sıcaklıkta test edilmektedir.\n' +
  '• N numunesi, M numunesinden hemen önceki gün incelenmektedir; M’nin test sıcaklığı 50°C değildir.\n' +
  '• 10°C’deki test Pazartesi günü yapılmaktadır ve bu test L numunesine ait değildir.\n' +
  '• P numunesi 40°C’de test edilmektedir, incelendiği gün K’nin incelendiği günden sonradır ve L numunesi haftanın son günü incelenmemektedir.\n' +
  '• L numunesinin test sıcaklığı, M numunesinin test sıcaklığından 30°C daha yüksektir.';

export const TURKCE_P11_15: AnayasaTestPack[] = [
  // =========================================================================
  // TEST 11
  // =========================================================================
  buildTurkcePack(
    11,
    'Türkçe Karma Deneme · Test 11',
    'Sözcükte ve cümlede anlam, dil bilgisi, paragraf analizleri ve apartman katları mantık kurgusu.',
    [
      qTurkce(
        11,
        1,
        'Orta',
        'Tarihsel belgeleri yalnızca yazıldıkları dönemin resmî söylemi üzerinden okumak, araştırmacıyı --- bir bakış açısına hapseder; oysa satır aralarındaki suskunluklara kulak vermek, geçmişin çok katmanlı yapısını --- için vazgeçilmez bir yöntemdir.',
        [
          'tek boyutlu - çözümlemek',
          'bütüncül - sadeleştirmek',
          'nesnel - gizlemek',
          'eleştirel - ertelemek',
          'evrensel - sınırlamak',
        ],
        0,
        'İlk boşluk resmî söylemle sınırlı kalmanın darlığını ("tek boyutlu"), ikinci boşluk ise satır aralarını okuyarak geçmişi anlamayı ("çözümlemek") gerektirir.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        11,
        2,
        'Orta',
        'Bir düşünürün görüşlerini kendi çağının toplumsal --- kopararak değerlendirmek, onun metinlerine bugün hiç --- anlamlar yüklenmesine yol açar ve entelektüel tartışmayı tarih dışı bir zemine kaydırır.',
        [
          'bağlamından - amaçlamadığı',
          'desteğinden - gizlemediği',
          'belleğinden - yadırgamadığı',
          'mirasından - savunmadığı',
          'birikiminden - paylaşmadığı',
        ],
        0,
        'Düşünürü çağının "bağlamından" koparmak anakronizme, yani metinlere yazarın "amaçlamadığı" anlamların yüklenmesine neden olur.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        11,
        3,
        'İleri',
        'Edebiyat eleştirmeni, "okurun zihnindeki hazır kalıpları sarsmayan her anlatı, yalnızca var olan yankıyı çoğaltır" sözüyle nitelikli bir eserde bulunması gereken temel özelliği vurgulamıştır.\nBu cümledeki altı çizili sayılabilecek "var olan yankıyı çoğaltmak" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Yerleşik düşünce ve beğenileri sorgulamadan tekrarlamak',
          'Klasik eserlerin üslubunu çağdaş biçimlerle yenilemek',
          'Farklı okur kesimlerinin beklentilerini aynı metinde buluşturmak',
          'Toplumda geniş yankı uyandıran güncel olayları belgelemek',
          'Dil işçiliğini ön plana çıkararak anlatımı zenginleştirmek',
        ],
        0,
        'Hazır kalıpları sarsmayıp "var olan yankıyı çoğaltmak", yeni bir ses getirmeyip mevcut kabulleri yinelemek anlamına gelir.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        11,
        4,
        'İleri',
        '(I) Toplumsal dayanışma ağları, yalnızca ekonomik kriz dönemlerinde devreye giren geçici mekanizmalar değildir. (II) Bu ağlar, gündelik hayatın olağan akışı içinde bireyler arasındaki güven duygusunu besleyerek ortak yaşam kültürünü ayakta tutar.\nBu iki cümlede ifade edilenlerin anlamca doğru bir biçimde birleştirilmiş hâli aşağıdakilerden hangisidir?',
        [
          'Yalnızca ekonomik krizlerde ortaya çıkmayan toplumsal dayanışma ağları, gündelik yaşamın normal akışında da güven duygusunu güçlendirerek ortak yaşam kültürünü sürdürür.',
          'Gündelik hayatta bireyler arasında güven sağlayan toplumsal dayanışma ağları, ancak ekonomik krizler derinleştiğinde geçici bir işlev kazanır.',
          'Ekonomik kriz dönemlerinde zayıflayan güven duygusunu onarmayı amaçlayan toplumsal dayanışma ağları, ortak yaşam kültürünün temelini oluşturur.',
          'Ortak yaşam kültürünü ayakta tutan dayanışma ağları, gündelik yaşamın olağan akışından ziyade kriz zamanlarındaki geçici tepkilere dayanır.',
          'Bireyler arasındaki güveni besleyen ortak yaşam kültürü, toplumsal dayanışma ağlarının ekonomik krizlere karşı geliştirdiği kalıcı bir önlemdir.',
        ],
        0,
        'İlk seçenek hem "yalnızca kriz dönemlerinde geçici olmamak" hem de "olağan akışta güveni besleyip ortak yaşam kültürünü ayakta tutmak" yargılarını eksiksiz ve çarpıtmadan birleştirir.',
        'Cümlede Anlam · Cümle Birleştirme'
      ),
      qTurkce(
        11,
        5,
        'Orta',
        '(I) Sanat tarihçileri, Rönesans resmindeki perspektif kullanımını yalnızca teknik bir çizim başarısı olarak görmez. (II) Bu teknik, insanın dünyaya merkezî bir özne olarak bakışını yansıtan felsefi bir dönüşümün görsel karşılığıdır. (III) Nitekim Orta Çağ tasvirlerindeki hiyerarşik boyutlandırma, yerini göz hizasından kurulan gerçekçi bir mekân algısına bırakmıştır. (IV) Bu dönemde boya pigmentlerinin ticari yollarla Akdeniz limanlarına taşınması da atölye maliyetlerini artırmıştır. (V) Dolayısıyla resim yüzeyindeki geometrik düzen, dönemin rasyonel düşünce anlayışını doğrudan somutlaştırmıştır.\nBu parçadaki numaralanmış cümlelerle ilgili aşağıdakilerden hangisi söylenemez?',
        [
          'I. cümlede sanat tarihçilerinin perspektife yönelik bakış açısı belirtilmiştir.',
          'II. cümlede perspektifin düşünsel arka planına ilişkin bir açıklama yapılmıştır.',
          'III. cümlede önceki dönemle bir karşılaştırmaya yer verilmiştir.',
          'IV. cümlede I. cümlede ortaya konan tezi kanıtlayan bir örnek sunulmuştur.',
          'V. cümlede önceki yargılardan hareketle bir sonuca ulaşılmıştır.',
        ],
        3,
        'IV. cümlede pigment ticaretinin atölye maliyetlerini artırmasından söz edilmektedir; bu durum I. cümledeki perspektifin felsefi/teknik anlamına dair bir kanıt değildir.',
        'Cümle Çözümlemesi · Numaralanmış Cümleler'
      ),
      qTurkce(
        11,
        6,
        'Orta',
        'Aşağıdaki cümlelerin hangisinde virgül (,) yanlış kullanılmıştır?',
        [
          'Raporun son bölümünü tamamladık, ancak verilerin doğruluğunu bir kez daha denetlemeliyiz.',
          'Böyle zorlu bir süreçte sorumluluk alırsanız, ekip içindeki güven ortamını da pekiştirirsiniz.',
          'Tarihçiler, sosyologlar ve hukukçular aynı çalışma grubunda bir araya getirildi.',
          'Sabahın erken saatlerinde yola çıkmış, öğleye doğru ilçe merkezine ulaşmıştı.',
          'Bu düzenleme, yerel yönetimlerin mali özerkliğini güçlendirmeyi hedeflemektedir.',
        ],
        1,
        'Şart ekinden (-sa/-se) sonra virgül konmaz; "alırsanız," ifadesindeki virgül yazım ve noktalama kurallarına göre yanlıştır.',
        'Noktalama İşaretleri · Virgül'
      ),
      qTurkce(
        11,
        7,
        'Orta',
        'Türkçe sondan eklemeli yapısıyla kökten yeni sözcükler üretmeye son derece elverişlidir.\nBu cümleyle ilgili aşağıdakilerden hangisi doğrudur?',
        [
          'Yüklem, ek-fiil almış ad soylu bir sözcüktür.',
          'Yüklem çekimli bir fiildir.',
          'Cümlede belirtili nesne vardır.',
          'Zarf tümleci ikilemeden oluşmuştur.',
          'Cümlede birden fazla özne vardır.',
        ],
        0,
        'Cümlenin yüklemi "elverişlidir" sözcüğüdür ve ek-fiilin geniş zaman ekini (-dir) almış ad soylu bir yüklemdir. "Türkçe" özne, "sondan eklemeli yapısıyla" ve "son derece" zarf tümleci, "kökten yeni sözcükler üretmeye" ise dolaylı tümleçtir.',
        'Dil Bilgisi · Cümlenin Ögeleri'
      ),
      qTurkce(
        11,
        8,
        'İleri',
        '(I) Şehir planlamasında yeşil koridorlar oluşturmak, yalnızca görsel bir estetik kaygısının ürünü değildir. (II) Bu koridorlar yaz aylarında kent ısı adası etkisini azaltarak mikroklimayı dengeler ve yağmur sularının toprağa sızmasını kolaylaştırır. (III) Büyük şehirlerde toplu taşıma ücretlerinin yeniden düzenlenmesi de belediye meclislerinin gündeminde önemli yer tutar. (IV) Ayrıca kesintisiz yaya ve bisiklet yollarıyla bütünleşen yeşil hatlar, kent sakinlerinin fiziksel hareketliliğini artırır. (V) Böylece ekolojik altyapı, doğrudan halk sağlığını ve yaşam kalitesini destekleyen işlevsel bir ağa dönüşür.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        2,
        'Parça yeşil koridorların kentsel ekoloji ve yaşam kalitesindeki işlevlerini anlatmaktadır. III. cümlede toplu taşıma ücretlerine geçilerek konu bütünlüğü bozulmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        11,
        9,
        'İleri',
        '(I) Klasik müzik konserlerinde dinleyicilerin bölümler arasında alkışlamaması, yüzyıllar içinde yerleşmiş bir görgü kuralı olarak bilinir. (II) Oysa Mozart ve Beethoven dönemlerinde izleyiciler, beğendikleri bir pasajın ardından coşkuyla alkışlayıp parçanın tekrar çalınmasını isteyebiliyordu. (III) Bu dönüşümde, eserlerin bütünlüklü bir sanat yapıtı olarak kesintisiz dinlenmesi gerektiği anlayışı belirleyici oldu. (IV) 19. yüzyılın ikinci yarısından itibaren ise konser salonları daha törensel bir sessizlik alanına dönüştü. (V) Günümüzde bazı orkestralar, yeni dinleyicileri çekmek için bu katı sessizlik kuralını bilinçli biçimde esnetmektedir.\nBu parçanın anlam akışındaki bozukluğu gidermek için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'II ve IV', 'IV ve V'],
        2,
        'II. cümlede Mozart dönemindeki alkış geleneği anlatıldıktan sonra tarihsel değişimi veren IV. cümle gelmeli, ardından "Bu dönüşümde..." diyerek nedeni açıklayan III. cümle sıralanmalıdır. Dolayısıyla III ve IV yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        11,
        10,
        'Orta',
        'Büyük kentlerin çeperlerinde ortaya çıkan yeni yerleşim alanları, kâğıt üzerinde düzenli caddeler ve modern siteler olarak görünse de kamusal karşılaşma alanlarından yoksundur. Okul, kütüphane, park ve çarşı gibi ortak yaşam odakları birbirinden koparıldığında, insanlar yalnızca uyudukları ve işe gitmek üzere ayrıldıkları mekânlarda yaşamaya başlar. ---. Bu yüzden kent tasarımında konut sayısını artırmak kadar, komşuluk ve kamusal aidiyet duygusunu besleyecek ortak zeminler kurmak da önem taşır.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Sonuçta fiziksel olarak yan yana yaşayan kalabalıklar, toplumsal bakımdan birbirine yabancı adacıklara dönüşür.',
          'Bu bölgelerde arsa fiyatlarının hızla yükselmesi, altyapı yatırımlarının maliyetini önemli ölçüde azaltmaktadır.',
          'Tarihî kent merkezlerindeki ticari canlılık, her dönemde yeni konut projelerinin temel cazibe kaynağı olmuştur.',
          'Ulaşım ağlarının genişlemesiyle birlikte kırsal nüfus ile kent nüfusu arasındaki gelir farkı tamamen kapanmıştır.',
          'Modern mimari akımlar, geleneksel yapı malzemelerinin yerini hafif çelik konstrüksiyonlara bırakmasını sağlamıştır.',
        ],
        0,
        'Boşluktan önce ortak alanların yokluğu ve insanların birbirinden kopuk yaşaması anlatıldığına göre, ardından bunun sosyal yabancılaşma sonucunu özetleyen ilk seçenek gelmelidir.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        11,
        11,
        'Orta',
        'İyi bir çevirmen, yalnızca iki dilin sözlük karşılıklarını bilen bir aktarıcı değildir; kaynak metnin yazıldığı kültürel iklimi, dönemin inceliklerini ve yazarın ses tonunu da hedef dilde yeniden kurar. Kelimesi kelimesine yapılan sadık görünen çeviriler, çoğu zaman metnin ruhunu ve ritmini dondurduğu için asıl anlamı görünmez kılar. Gerçek sadakat, sözcüklerin dış kabuğuna değil, metnin okurda uyandırdığı etkiye duyulan sadakattir.\nBu parçada çeviriyle ilgili asıl vurgulanmak istenen aşağıdakilerden hangisidir?',
        [
          'Nitelikli çevirinin sözcüğü sözcüğüne aktarım değil, metnin anlam ve etkisini yeniden üretmek olduğu',
          'Kaynak dildeki kültürel ögelerin hedef dile taşınmasının her koşulda imkânsız olduğu',
          'Çevirmenlerin öncelikle kendi ana dillerindeki yazım kurallarını yetkinleştirmesi gerektiği',
          'Edebiyat dışı teknik metinlerde ritim ve üslup kaygısının ikinci planda bırakıldığı',
          'Okur beklentilerinin zamanla değişmesinin eski çevirileri geçersiz hâle getirdiği',
        ],
        0,
        'Parçada "gerçek sadakatin sözcüklerin kabuğuna değil, okurda uyandırdığı etkiye ve metnin ruhuna" olduğu vurgulanmaktadır.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        11,
        12,
        'Orta',
        'Sözlü tarih çalışmaları, resmî arşivlerin kaydetmediği gündelik deneyimleri görünür kılarak tarih yazımını zenginleştirir. Sıradan insanların göç, kıtlık veya toplumsal değişim karşısındaki tanıklıkları, büyük tarihsel olayların insan yaşamına nasıl dokunduğunu anlamamızı sağlar. Ancak bireysel hafıza zamanla seçici davrandığından ve bugünün değerleriyle geçmişi yeniden kurgulayabildiğinden, sözlü anlatıların yazılı belgelerle çapraz kontrolden geçirilmesi şarttır.\nBu parçadan sözlü tarih çalışmalarıyla ilgili aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Resmî belgelerin eksik bıraktığı yaşam deneyimlerini aydınlattığına',
          'Tarihsel süreçlerin bireyler üzerindeki etkisini anlamaya katkı sunduğuna',
          'Belleğin seçici doğası nedeniyle tek başına mutlak kanıt sayılmaması gerektiğine',
          'Yazılı arşiv kaynaklarıyla karşılaştırılarak doğrulanmasının önem taşıdığına',
          'Akademik tarihçilikte yazılı belgelerin yerini tamamen almaya başladığına',
        ],
        4,
        'Parça sözlü tarihin yazılı belgelerle çapraz kontrolden geçirilmesi gerektiğini belirtir; yazılı belgelerin yerini tamamen aldığına dair hiçbir yargı yoktur.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        11,
        13,
        'İleri',
        'Bilimsel popülerleştirme çabaları, karmaşık kuramları geniş kitlelerin anlayabileceği yalın bir dile çevirirken önemli bir riskle karşı karşıya kalır: Aşırı basitleştirme. Uzmanlık gerektiren kavramların bütün koşul ve istisnalarından arındırılarak kesin birer slogan gibi sunulması, okurda her şeyi anladığı yanılsamasını doğurur. Oysa bilimsel düşünce, kolay cevaplardan çok, hangi soruların neden zor olduğunu gösterebilen dürüst bir çerçeveyle gelişir.\nBu parçada aşağıdakilerden hangisi eleştirilmektedir?',
        [
          'Bilimsel kuramların halka anlatılırken inceliklerinden soyutlanıp basmakalıp yargılara indirgenmesi',
          'Akademik dergilerin teknik terimleri gereğinden fazla kullanması',
          'Okurların bilimsel yayınlar yerine kurgu eserlere ilgi göstermesi',
          'Araştırmacıların toplumla iletişim kurmaktan tümüyle kaçınması',
          'Popüler bilim kitaplarının okul müfredatlarında yeterince yer almaması',
        ],
        0,
        'Parçada aşırı basitleştirme sonucu kavramların koşul ve istisnalarından arındırılarak slogana dönüştürülmesi eleştirilmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        11,
        14,
        'Orta',
        'Bir kurumda karar süreçlerinin şeffaf olması, yalnızca dış denetimi kolaylaştıran bürokratik bir zorunluluk değildir. Kararların hangi ölçütlere dayanarak alındığını bilen çalışanlar, yürütülen politikalara daha yüksek bir sahiplenme duygusuyla katılır. Belirsizliğin ve keyfîliğin azaldığı ortamlarda kurumsal enerji, dedikodu ve savunma reflekslerine değil, ortak hedeflerin gerçekleştirilmesine yönelir.\nBu parçadan aşağıdaki yargıların hangisi çıkarılamaz?',
        [
          'Şeffaflık, kurum içi aidiyet ve katılım düzeyini yükseltir.',
          'Açık ölçütlerle alınan kararlar, kurumsal belirsizliği azaltır.',
          'Şeffaf yönetim yalnızca dış denetim amacıyla başvurulan bir yöntem değildir.',
          'Keyfî yönetim algısı, çalışanların enerjisini verimli alanlardan uzaklaştırabilir.',
          'Katılımcı yönetim, dış denetim organlarının görev alanını ortadan kaldırır.',
        ],
        4,
        'Metin şeffaflığın dış denetimi kolaylaştırdığını söyler; dış denetim organlarının görevini ortadan kaldırdığına dair bir çıkarım yapılamaz.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        11,
        15,
        'Orta',
        `${T11_PARCA_15_16}\nBu parçada kentsel koruma politikalarıyla ilgili aşağıdakilerden hangisi vurgulanmaktadır?`,
        [
          'Tekil binaları korumanın yanında mahalledeki toplumsal dokunun da yaşatılması gerektiği',
          'Tarihî binaların tümünün ticari işletmelere dönüştürülmesinin zorunlu olduğu',
          'Fiziki yenileme projelerinin yalnızca büyükşehir belediyelerince yürütülmesi gerektiği',
          'Eski sokak adlarının çağdaş kent kimliğine uygun biçimde değiştirilmesinin şart olduğu',
          'Kentsel dönüşümün yalnızca mühendislik ve maliyet hesaplarına dayanması gerektiği',
        ],
        0,
        'Parçada "tekil yapıları müzeleştiren dar yaklaşımdan sıyrılıp mahalle kültürünü ayakta tutan sosyal ağların da gözetilmesi" gerektiği vurgulanmaktadır.',
        'Bağlı Paragraf · Ana Fikir'
      ),
      qTurkce(
        11,
        16,
        'İleri',
        `${T11_PARCA_15_16}\nBu parçada geçen "yapay dekor kentler" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?`,
        [
          'Tarihî dış görünümü korunduğu hâlde özgün toplumsal yaşamını yitirmiş yerleşimler',
          'Yalnızca sinema ve dizi çekimleri için sıfırdan kurulan geçici yerleşim alanları',
          'Doğal afetlere karşı dayanıksız malzemelerle inşa edilen çok katlı yapılar',
          'Henüz imar planı tamamlanmadığı için altyapısı eksik kalan yeni semtler',
          'Farklı mimari üslupların bilinçli bir estetik kaygı olmadan bir arada kullanıldığı sokaklar',
        ],
        0,
        '"Dış cephesi restore edilmiş ancak ruhu ve sakinleri değişmiş yapay dekor kentler" ifadesi, biçimsel kabuğu korunan fakat sosyal yaşamı yok olmuş yerleşimleri niteler.',
        'Bağlı Paragraf · Söz Öbeği'
      ),
      qTurkce(
        11,
        17,
        'Orta',
        `${T11_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle doğrudur?`,
        [
          'Ahmet 5. katta oturmaktadır ve doktordur.',
          'Deniz 4. katta oturmaktadır ve öğretmendir.',
          'Cem 3. katta oturmaktadır ve avukattır.',
          'Burcu 2. katta oturmaktadır ve mimardır.',
          'Elif 1. katta oturmaktadır ve eczacıdır.',
        ],
        0,
        'Kat 1: Burcu (Mimar), Kat 2: Elif (Eczacı), Kat 3: Cem (Öğretmen), Kat 4: Deniz (Avukat), Kat 5: Ahmet (Doktor). Dolayısıyla Ahmet 5. katta ve doktordur.',
        'Sözel Mantık · Sıralama ve Eşleştirme'
      ),
      qTurkce(
        11,
        18,
        'Orta',
        `${T11_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'Avukat, 4. katta oturmaktadır.',
          'Mimar ile eczacı komşu katlardadır.',
          'Deniz, doktorun bir alt katında oturmaktadır.',
          'Öğretmen, eczacının bir üst katında oturmaktadır.',
          'Cem’in oturduğu kat ile Burcu’nun oturduğu kat arasında iki kat vardır.',
        ],
        4,
        'Cem 3. katta, Burcu 1. kattadır; aralarında yalnızca 2. kat (1 kat) vardır, iki kat değil.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        11,
        19,
        'İleri',
        `${T11_MANTIK_17_20}\nBuna göre 2. ve 4. katta oturan kişilerin adları sırasıyla aşağıdakilerden hangisidir?`,
        ['Elif - Deniz', 'Burcu - Cem', 'Elif - Ahmet', 'Cem - Deniz', 'Burcu - Deniz'],
        0,
        'Elif (eczacı) Deniz’in iki kat altında olduğundan tek olası çift (2. kat Elif, 4. kat Deniz) şeklindedir.',
        'Sözel Mantık · Eşleştirme'
      ),
      qTurkce(
        11,
        20,
        'İleri',
        `${T11_MANTIK_17_20}\nBu bilgilere göre aşağıdaki eşleştirmelerden hangisi doğrudur?`,
        [
          'Cem – Öğretmen – 3. kat',
          'Deniz – Doktor – 4. kat',
          'Ahmet – Avukat – 5. kat',
          'Burcu – Eczacı – 1. kat',
          'Elif – Öğretmen – 2. kat',
        ],
        0,
        'Avukat-öğretmen ikilisi (4 ve 3. katlar) olmak zorundadır çünkü Cem (3. kat) doktor değildir; dolayısıyla Cem öğretmen (3. kat), Deniz avukat (4. kat), Ahmet doktor (5. kat) olur.',
        'Sözel Mantık · Çıkarım'
      ),
    ]
  ),

  // =========================================================================
  // TEST 12
  // =========================================================================
  buildTurkcePack(
    12,
    'Türkçe Karma Deneme · Test 12',
    'Yazım kuralları, anlatım ve söz dizimi, akademik paragraf soruları ve komisyon başvuruları mantık bulmacası.',
    [
      qTurkce(
        12,
        1,
        'Orta',
        'Kamu yönetiminde hesap verebilirlik, yalnızca denetim kurumlarına yıllık rapor --- ibaret görülmemeli; alınan kararların gerekçelerini yurttaşların --- biçimde kamuya açık hâle getirmeyi de kapsamalıdır.',
        [
          'sunmaktan - kavrayabileceği',
          'göndermekten - erteleyeceği',
          'yazmaktan - eleştireceği',
          'saklamaktan - onaylayacağı',
          'istemekten - unutacağı',
        ],
        0,
        'Hesap verebilirliğin yalnızca "rapor sunmaktan" ibaret olmadığı, karar gerekçelerinin yurttaşların "kavrayabileceği" açıklıkta sunulması gerektiği anlamca en uygun tamamlamadır.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        12,
        2,
        'Orta',
        'Sözcüklerin çağrışım gücüne yaslanan şair, gündelik dilin --- ifadelerini alışılmadık bağlamlara taşıyarak onlara beklenmedik bir --- kazandırmayı başarmıştır.',
        [
          'yıpranmış - tazelik',
          'karmaşık - sadelik',
          'özgün - sıradanlık',
          'seçkin - belirsizlik',
          'akıcı - durgunluk',
        ],
        0,
        'Gündelik dilde sık kullanıla kullanıla "yıpranmış" ifadelere yeni bağlamlarda "tazelik" kazandırmak bağlamla tam örtüşür.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        12,
        3,
        'İleri',
        'Sempozyumdaki açılış konuşmasında "kurumlar hafızasını kaybettiğinde aynı hataları yeni isimlerle icat etmekten kurtulamaz" ifadesini kullandı.\nBu cümledeki "aynı hataları yeni isimlerle icat etmek" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Geçmişte başarısız olduğu görülen uygulamaları farklı adlar altında tekrarlamak',
          'Kurumsal yenilenme sürecinde eski çalışanların deneyimini değerlendirmek',
          'Yenilikçi projeleri geleneksel yönetim anlayışıyla uzlaştırmaya çalışmak',
          'Hata yapma riskini azaltmak için yeni denetim kurulları oluşturmak',
          'Farklı kurumların başarılı yöntemlerini kendi yapısına uyarlamak',
        ],
        0,
        'Kurumsal hafıza kaybı nedeniyle "aynı hataları yeni isimlerle icat etmek", geçmişteki yanlışları yalnızca biçimini/adını değiştirip yeniden yapmak demektir.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        12,
        4,
        'Orta',
        'Ekonomik göstergelerdeki kısa süreli iyileşmeler, yapısal reformlarla desteklenmediği sürece kalıcı bir refah artışı sağlayamaz.\nBu cümleden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?',
        [
          'Sürdürülebilir refah artışı için geçici ekonomik toparlanmaların yapısal düzenlemelerle pekiştirilmesi gerekir.',
          'Yapısal reformlar uygulandığında kısa vadeli ekonomik dalgalanmalar tamamen sona erer.',
          'Ekonomik göstergelerdeki her iyileşme toplumun tüm kesimlerine eşit refah olarak yansır.',
          'Yapısal reformların sonuç vermesi için öncelikle kısa süreli iyileşmelerin durdurulması şarttır.',
          'Refah artışı sağlamak yalnızca parasal göstergelerin yükseltilmesine bağlıdır.',
        ],
        0,
        'Cümle, geçici iyileşmelerin kalıcı refaha dönüşebilmesinin koşulunu yapısal reformlarla desteklenmesine bağlamaktadır; ilk seçenek bu koşul ilişkisini eksiksiz verir.',
        'Cümlede Anlam · Kesin Çıkarım'
      ),
      qTurkce(
        12,
        5,
        'Orta',
        '(I) Anadolu’da geleneksel taş işçiliği, coğrafi koşullarla doğrudan bağlantılı olarak bölgeden bölgeye farklılık gösterir. (II) Örneğin Kapadokya yöresindeki volkanik tüf kayaçlar, yumuşak dokuları sayesinde kolayca oyularak konutlara ve ibadethanelere dönüştürülmüştür. (III) Buna karşılık Güneydoğu Anadolu’nun sıcak ikliminde kullanılan kalker taşları, hem ısı yalıtımı sağlamış hem de zamanla sertleşerek yapılara dayanıklılık kazandırmıştır. (IV) Böylece yerel malzeme, yalnızca estetik bir tercih değil, iklim ve jeolojiyle uyumlu bir mühendislik çözümü olarak öne çıkmıştır. (V) Son yıllarda inşa edilen betonarme yapılar, bu geleneksel uyumu büyük ölçüde sürdürmüştür.\nBu parçadaki numaralanmış cümlelerden hangisi kendisinden önceki yargılarla anlamca çelişmektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümlelerde geleneksel taş işçiliğinin coğrafya, iklim ve jeolojiyle uyumu anlatılırken V. cümlede modern betonarme yapıların "bu uyumu büyük ölçüde sürdürdüğü" söylenerek bağlamla çelişen yapay bir yargı kurulmuştur.',
        'Cümle Çözümlemesi · Anlam İlişkisi'
      ),
      qTurkce(
        12,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?',
        [
          'Toplantıdaki önerilerin birçoğu, komisyon üyelerinin de desteğiyle kabul edildi.',
          'Yayımlanan yönetmelikle beraber birkaç madde üzerinde kapsamlı değişiklik yapıldı.',
          'O kadar titiz hazırlanmıştı ki sunumdaki tek bir veride bile tutarsızlık görülmedi.',
          'Bu konudaki görüşlerimizi 14.30’da başlayacak oturumda ayrıntılarıyla paylaşacağız.',
          'Yeni düzenleme, Türkiye Büyük Millet Meclisi’nde yoğun tartışmaların ardından oylandı.',
        ],
        4,
        'Kurum, kuruluş ve kurul adlarına gelen çekim ekleri kesme işaretiyle ayrılmaz ("Türkiye Büyük Millet Meclisinde" şeklinde yazılmalıdır).',
        'Yazım Kuralları · Kesme İşareti'
      ),
      qTurkce(
        12,
        7,
        'İleri',
        'Araştırma ekibi, arşivdeki dağınık belgeleri yıllar süren sabırlı bir çalışmayla tasnif etti.\nBu cümlenin ögeleri aşağıdakilerin hangisinde sırasıyla doğru verilmiştir?',
        [
          'Özne – Belirtili nesne – Zarf tümleci – Yüklem',
          'Özne – Dolaylı tümleç – Zarf tümleci – Yüklem',
          'Belirtili nesne – Özne – Zarf tümleci – Yüklem',
          'Özne – Belirtisiz nesne – Dolaylı tümleç – Yüklem',
          'Zarf tümleci – Özne – Belirtili nesne – Yüklem',
        ],
        0,
        'Yüklem: "tasnif etti" (birleşik fiil); Kim?: "Araştırma ekibi" (Özne); Neyi?: "arşivdeki dağınık belgeleri" (Belirtili nesne); Nasıl/Ne ile?: "yıllar süren sabırlı bir çalışmayla" (Zarf tümleci).',
        'Dil Bilgisi · Cümlenin Ögeleri'
      ),
      qTurkce(
        12,
        8,
        'İleri',
        '(I) Hukuk devleti ilkesinin somutlaşmasında idari işlemlerin gerekçeli olması yaşamsal bir güvence sunar. (II) Bölge turizmini canlandırmak amacıyla düzenlenen festivaller, yerel el sanatlarının tanıtımına önemli katkılar sağlamaktadır. (III) Gerekçe ilkesi, idarenin keyfî kararlar almasını engelleyerek yetki kullanımını akılcı ölçütlere bağlar. (IV) Aynı zamanda ilgili kişi, hangi hukuki ve fiilî nedenlerle hakkında işlem tesis edildiğini açıkça öğrenebilir. (V) Bu şeffaflık, yargısal denetimin de etkili ve sağlıklı biçimde işlemesini mümkün kılar.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        1,
        'Parça idari işlemlerin gerekçeli olmasının hukuk devletindeki işlevini anlatmaktadır. II. cümlede turizm festivallerinden söz edilerek konu bütünlüğü bozulmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        12,
        9,
        'İleri',
        '(I) Deneme türü, yazarın kesin hükümler dayatmaktan kaçınarak okuru kendi düşünce yolculuğuna davet ettiği özgür bir alandır. (II) Çünkü deneme yazarı, okura kanıtlanmış doğruları ders verir gibi sunmak yerine kendi kuşkularını ve sezgi kırıntılarını paylaşır. (III) Montaigne’den bu yana türün en başarılı örneklerinde bu içten ve sorgulayıcı ses açıkça hissedilir. (IV) Bu davette amaç bir tezi zorla kabul ettirmek değil, bilinen konulara yeni bir bakış açısı kazandırmaktır. (V) Bu nedenle deneme, bilimsel makalenin katı yönteminden çok, sohbet sıcaklığına yakın bir anlatım taşır.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve IV', 'II ve III', 'III ve IV', 'IV ve V'],
        1,
        'I. cümlede "okuru kendi düşünce yolculuğuna davet ettiği" belirtildikten sonra "Bu davette amaç..." ifadesiyle IV. cümle gelmelidir. Ardından Montaigne örneğini veren III. cümle ve "bu içten ve sorgulayıcı ses"in nedenini açıklayan II. cümle ("Çünkü deneme yazarı...") sıralanır. Dolayısıyla II ve IV yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        12,
        10,
        'Orta',
        '---.\nBu soru sorulduğunda çoğu kişi yalnızca yüksek ses, trafik yoğunluğu veya hava kirliliği gibi görünür sorunları sıralar. Oysa kent yaşamını asıl zorlaştıran etmenlerin başında belirsizlik ve zaman kaybı gelir. Toplu taşımanın saatinde gelmemesi, kamusal işlemlerin öngörülemez biçimde uzaması ve gürültünün dinlenme alanlarına sızması, bireyde sürekli bir yorgunluk hissi biriktirir. Bu nedenle kentsel yaşam kalitesini iyileştirmek, büyük gösterişli projelerden önce gündelik hayatın öngörülebilirliğini artırmakla başlar.\nBu parçanın başına anlam akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Büyük şehirlerde yaşam kalitesini düşüren en önemli etken sizce nedir',
          'Kırsal kesimden kentlere yönelik göç dalgaları hangi yıllarda hızlanmıştır',
          'Belediyelerin kültürel etkinliklere ayırdığı bütçe nasıl artırılabilir',
          'Modern mimaride enerji verimliliği sağlayan yöntemler nelerdir',
          'Tarihî kent dokusunun korunmasında uluslararası sözleşmelerin rolü nedir',
        ],
        0,
        'Parçada "Bu soru sorulduğunda çoğu kişi yalnızca yüksek ses, trafik yoğunluğu veya hava kirliliği gibi görünür sorunları sıralar. Oysa kent yaşamını asıl zorlaştıran..." ifadeleri, baştaki sorunun kent yaşamının kalitesini düşüren etkenlerle ilgili olduğunu gösterir.',
        'Paragraf Tamamlama · Giriş Cümlesi'
      ),
      qTurkce(
        12,
        11,
        'Orta',
        'Yönetimde deneyim, karşılaşılan krizleri daha hızlı tanımak bakımından değerli bir birikimdir; ancak değişen koşulları eski reçetelerle çözmeye yöneldiğinde bir körlük kaynağına dönüşebilir. Yeni bir durumun özgün yanlarını fark edebilmek, bildiklerimizden geçici olarak şüphe etmeyi göze almamızı gerektirir. En tehlikeli yanılgı, geçmişte işe yaramış bir yöntemin her zaman geçerli kalacağına inanmaktır.\nBu parçada aşağıdakilerden hangisi vurgulanmaktadır?',
        [
          'Deneyimin değişen gerçeklikler karşısında sorgulanmadığında yenilenmeyi engelleyebileceği',
          'Genç yöneticilerin kurumsal karar süreçlerinden tamamen uzak tutulması gerektiği',
          'Kriz dönemlerinde geleneksel yöntemlerin her zaman yeni fikirlerden daha güvenli olduğu',
          'Kurumsal başarının yalnızca yazılı mevzuata harfiyen uymakla sağlanabileceği',
          'Geçmiş tecrübelerin modern yönetim anlayışında hiçbir değerinin kalmadığı',
        ],
        0,
        'Metin deneyimin kıymetli olmakla birlikte yeni koşullara eski reçetelerle yaklaşılması hâlinde körlüğe dönüşeceğini, dolayısıyla sorgulanması gerektiğini vurgular.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        12,
        12,
        'Orta',
        'Dil, yalnızca düşüncelerimizi aktarmaya yarayan nötr bir araç değil, aynı zamanda dünyayı nasıl algıladığımızı ve sınıflandırdığımızı şekillendiren bir mercektir. Bir toplumun yaşam biçimi için hayati önem taşıyan kavramlar, o dilde çok sayıda ayrıntılı sözcükle karşılanırken önemsenmeyen alanlar tek bir genel ifadeyle geçiştirilir. Dolayısıyla bir dilin söz varlığına bakarak o dili konuşan toplumun doğayla, zamanla ve insan ilişkileriyle kurduğu bağın izlerini sürmek mümkündür.\nBu parçadan aşağıdakilerden hangisi çıkarılamaz?',
        [
          'Dilin söz varlığı, toplumun öncelik verdiği yaşam alanları hakkında ipuçları verir.',
          'Dil, bireyin dış dünyayı anlamlandırma biçimi üzerinde etkilidir.',
          'Toplum için önemli görülen kavramlar dilde daha zengin ayrımlarla ifade edilir.',
          'Dili yalnızca iletişim aracı olarak görmek onun kurucu yönünü eksik bırakır.',
          'Farklı toplumların dilleri zamanla bütün özgün ayrımlarını yitirerek tek tipleşir.',
        ],
        4,
        'Parçada dillerin zamanla tek tipleştiğine dair herhangi bir yargı yoktur.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        12,
        13,
        'İleri',
        'Bazı tarih anlatıları, geçmişteki büyük dönüşümleri yalnızca birkaç olağanüstü liderin kişisel kararlarına bağlayarak dönemin iktisadi koşullarını, kurumsal yapılarını ve sıradan insanların emeğini görünmez kılar. Oysa hiçbir karar boşlukta doğmaz; liderlerin önüne çıkan seçenekler de çoğu zaman uzun yıllar boyunca birikmiş toplumsal dinamiklerin sonucudur. Tarihi yalnızca kahramanlar geçidi gibi okumak, neden-sonuç ilişkilerini tek bir eksene sıkıştırmak anlamına gelir.\nBu parçada eleştirilen tarih yaklaşımı aşağıdakilerden hangisidir?',
        [
          'Tarihsel süreçleri yapısal etkenlerden koparıp yalnızca bireysel aktörlere indirgemek',
          'Arşiv belgelerinin yanında arkeolojik bulgulara da yer vermek',
          'Toplumsal tarih çalışmalarında yerel kaynaklardan yararlanmak',
          'İktisadi verileri siyasal olaylarla birlikte değerlendirmek',
          'Geçmiş dönemleri kendi ahlaki ölçütleri içinde incelemek',
        ],
        0,
        'Yazar, dönüşümleri yalnızca birkaç liderin kararına bağlayıp iktisadi ve toplumsal dinamikleri yok sayan yaklaşımı eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        12,
        14,
        'Orta',
        'Sanatta özgünlük, her türlü gelenekten tümüyle koparak sıfırdan yeni bir dil icat etmek değildir. Tam tersine büyük sanatçılar, kendilerinden önce gelen birikimi derinlemesine özümsemiş, bu mirasın içindeki imkânları ve sınırları tanımış kişilerdir. Geleneği bilmeden ondan farklılaşmaya çalışmak, çoğu zaman zaten denenmiş yolları bilmeden tekrar etmekten öteye geçemez.\nBu parçaya göre sanatta özgünlüğe ulaşmanın koşulu aşağıdakilerden hangisidir?',
        [
          'Önceki sanatsal birikimi iyi tanıyıp özümseyerek onun üzerine yeni bir yorum koymak',
          'Tarihî sanat akımlarının kurallarını hiçbir değişiklik yapmadan sürdürmek',
          'Sanat tarihindeki bütün klasik eserleri eleştirel bakışla reddetmek',
          'Farklı disiplinlerin tekniklerini tamamen dışlayarak tek alana odaklanmak',
          'Toplumun yerleşik estetik zevkine aykırı biçimler üretmekten kaçınmak',
        ],
        0,
        'Parça, geleneği özümsemeden özgünleşmeye çalışmanın tekrara düşeceğini; gerçek özgünlüğün mirası tanıyıp aşmaktan geçtiğini belirtir.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        12,
        15,
        'Orta',
        `${T12_PARCA_15_16}\nBu parçada aşağıdakilerden hangisine değinilmemiştir?`,
        [
          'Dijital ortamın içerik üretimi ve okuma biçimleri üzerinde etkili olduğuna',
          'Derinlikli metinler yerine hızlı tüketilen kısa özetlerin tercih edildiğine',
          'Karmaşık toplumsal meseleleri kavramanın zihinsel sabır gerektirdiğine',
          'Bilgiye ulaşmanın, onu eleştirel biçimde anlamlandırmayla aynı şey olmadığına',
          'Basılı kitap yayıncılığının dijital platformlar yüzünden tamamen sona erdiğine',
        ],
        4,
        'Parçada okuma alışkanlıklarının değiştiği anlatılmakta, basılı kitap yayıncılığının tamamen sona erdiğinden söz edilmemektedir.',
        'Bağlı Paragraf · Değinilmemiştir'
      ),
      qTurkce(
        12,
        16,
        'İleri',
        `${T12_PARCA_15_16}\nBu parçaya göre bilgi bolluğunun gerçek bir anlayışa dönüşebilmesi için aşağıdakilerden hangisi gereklidir?`,
        [
          'Bilginin eleştirel süzgeçten geçirilip nedensellik bağları içinde bütünleştirilmesi',
          'Okunan her metnin yalnızca anahtar kelimeler hâlinde özetlenmesi',
          'Dijital platformlardaki içerik üretim hızının yasalarla sınırlandırılması',
          'Toplumsal sorunlara ilişkin tartışmaların yalnızca uzmanlara bırakılması',
          'Bilimsel metinlerin tamamının kısa görsel sunumlara dönüştürülmesi',
        ],
        0,
        'Son iki cümle, nedensellik bağlarını sabırla izlemeyi ve bilginin eleştirel süzgeçten geçirilip anlamlı bir bütüne dönüştürülmesini vurgular.',
        'Bağlı Paragraf · Çıkarım'
      ),
      qTurkce(
        12,
        17,
        'Orta',
        `${T12_MANTIK_17_20}\nBu bilgilere göre aşağıdaki şirketlerden hangisi kesinlikle Çevre komisyonuna başvurmuştur?`,
        ['M', 'L', 'P', 'R', 'S'],
        0,
        'Kültür komisyonunun 2 kişilik kontenjanı P ve R ile dolar. Altyapı’da K vardır (1 yer kalır). Aynı komisyonda olan M ve N yalnızca Çevre’ye sığar. Dolayısıyla M kesinlikle Çevre komisyonundadır.',
        'Sözel Mantık · Kesin Doğru'
      ),
      qTurkce(
        12,
        18,
        'Orta',
        `${T12_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'L, Kültür komisyonuna başvurmuştur.',
          'S, Altyapı komisyonuna başvurmuştur.',
          'L, Çevre komisyonuna başvurmuştur.',
          'N, Çevre komisyonuna başvurmuştur.',
          'K ve S aynı komisyona başvurmuştur.',
        ],
        0,
        'Hem kuralda L ve S’nin Kültür komisyonuna başvurmadığı belirtilmiştir hem de Kültür komisyonu P ve R ile dolmuştur. Bu nedenle L’nin Kültür komisyonuna başvurması kesinlikle yanlıştır.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        12,
        19,
        'İleri',
        `${T12_MANTIK_17_20}\nBu bilgilere göre;\nI. K ve S\nII. M ve L\nIII. P ve S\nşirket çiftlerinden hangileri aynı komisyona başvurmuş olabilir?`,
        ['Yalnız I', 'Yalnız II', 'I ve II', 'II ve III', 'I, II ve III'],
        2,
        'L ve S’den biri Altyapı’da (K ile), diğeri Çevre’de (M ve N ile) yer alır. Dolayısıyla K ve S aynı komisyonda (Altyapı) veya M ve L aynı komisyonda (Çevre) olabilir; P ve S aynı komisyonda olamaz çünkü Kültür doludur.',
        'Sözel Mantık · Olasılık Analizi'
      ),
      qTurkce(
        12,
        20,
        'İleri',
        `${T12_MANTIK_17_20}\nTüm şirketlerin hangi komisyona başvurduğunun kesin olarak belirlenebilmesi için aşağıdakilerden hangisinin bilinmesi yeterlidir?`,
        [
          'S’nin Altyapı komisyonuna başvurduğunun',
          'R’nin Kültür komisyonuna başvurduğunun',
          'M ve N’nin Çevre komisyonuna başvurduğunun',
          'P’nin Kültür komisyonuna başvurduğunun',
          'L’nin Kültür komisyonuna başvurmadığının',
        ],
        0,
        'Verilen kurallardan Kültür {P, R}, Altyapı {K, L/S} ve Çevre {M, N, S/L} olduğu zaten çıkarılır. S’nin Altyapı’da olduğu bilinirse L otomatik olarak Çevre’ye yerleşir ve belirsizlik tamamen ortadan kalkar.',
        'Sözel Mantık · Yeterli Bilgi'
      ),
    ]
  ),

  // =========================================================================
  // TEST 13
  // =========================================================================
  buildTurkcePack(
    13,
    'Türkçe Karma Deneme · Test 13',
    'Anlam ilişkileri, anlatım bozukluğu, noktalama, bilimsel paradigma metni ve tren vagonları mantık soruları.',
    [
      qTurkce(
        13,
        1,
        'Orta',
        'Felsefi bir metni yalnızca savunduğu sonuçlar bakımından okumak, yazarın o sonuçlara varırken kurduğu akıl yürütme --- göz ardı etmek demektir; oysa bir düşüncenin asıl değeri, vardığı noktadan çok o noktaya uzanan --- sağlamlığında gizlidir.',
        [
          'basamaklarını - kanıtlamanın',
          'amaçlarını - betimlemenin',
          'sınırlarını - özetlemenin',
          'engellerini - varsayımın',
          'koşullarını - sezginin',
        ],
        0,
        'Sonuçlara varırken izlenen "akıl yürütme basamakları" ve o noktaya uzanan "kanıtlamanın sağlamlığı" felsefi argümantasyon bağlamıyla tam uyumludur.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        13,
        2,
        'Orta',
        'Toplumsal olayları incelerken tek bir nedene --- açıklamalardan kaçınmak gerekir; çünkü insan eylemleri çoğu zaman iktisadi çıkarların, kültürel kabullerin ve tarihsel koşulların --- bir etkileşimi sonucu biçimlenir.',
        [
          'yaslanan - karmaşık',
          'karşı çıkan - yüzeysel',
          'ilham veren - sıradan',
          'dönüşen - mekanik',
          'eklenen - tekdüze',
        ],
        0,
        'Tek bir nedene "yaslanan" indirgemeci açıklamalardan kaçınmak, çoklu etmenlerin "karmaşık" etkileşimini görmekle bağlantılıdır.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        13,
        3,
        'İleri',
        'Mimar, "eski mahallelerin sokak dokusunu bozmadan yapılan eklemeler, geçmişin cümlesine düşülmüş saygılı bir dipnot gibidir" diyerek yaklaşımını özetledi.\nBu cümledeki "geçmişin cümlesine düşülmüş saygılı bir dipnot" sözüyle yeni yapıların hangi özelliği vurgulanmaktadır?',
        [
          'Tarihî çevrenin bütünlüğünü bastırmadan ona uyumlu bir katkı sunması',
          'Eski binaların malzemesini birebir kopyalayarak fark edilmez hâle gelmesi',
          'Kentsel tasarımda yalnızca yazılı kaynaklardaki bilgilere dayanması',
          'Modern yapı tekniklerini tarihî alanların tamamen dışında tutması',
          'Mevcut sokak planını değiştirerek yeni ana arterler oluşturması',
        ],
        0,
        'Dipnot, ana metnin yerine geçmez, onu açıklamaya ve tamamlamaya hizmet eder; benzer biçimde yeni eklemeler de tarihî dokuyu bastırmadan uyumlu katkı sağlar.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        13,
        4,
        'İleri',
        '(I) Kamu hizmetlerinin dijitalleştirilmesi, başvuru sürelerini kısaltarak bürokratik işlemleri hızlandırmaktadır. (II) Ancak dijital okuryazarlığı sınırlı olan yurttaşlar için yüz yüze erişim kanalları açık tutulmadığında bu dönüşüm yeni bir dışlanma riski doğurabilir.\nBu iki cümlede ifade edilenlerin anlamca en doğru biçimde birleştirilmiş hâli aşağıdakilerden hangisidir?',
        [
          'Başvuru süreçlerini hızlandıran kamu hizmetlerinin dijitalleştirilmesi, dijital okuryazarlığı yetersiz yurttaşlar için yüz yüze erişim seçenekleri korunmadığı takdirde yeni bir dışlanma tehlikesi yaratabilir.',
          'Dijital okuryazarlığı artırmayı amaçlayan kamu hizmetleri, yüz yüze başvuru kanallarını tamamen kapattığı için işlem sürelerini uzatmaktadır.',
          'Yüz yüze hizmetlerin tamamen kaldırılması koşuluyla hızlanan dijital kamu uygulamaları, tüm yurttaşlar açısından eşit erişim imkânı sağlamaktadır.',
          'Bürokratik işlemleri hızlandıran dijital hizmetler, yalnızca yaşlı nüfusun başvuru yapmasını kolaylaştırmak amacıyla geliştirilmiştir.',
          'Kamu hizmetlerinin dijitalleştirilmesi her ne kadar maliyeti düşürse de yüz yüze hizmetlerin hızına hiçbir zaman ulaşamamaktadır.',
        ],
        0,
        'İlk seçenek hem dijitalleşmenin hız kazandırıcı yönünü hem de yüz yüze kanallar korunmazsa doğacak dışlanma riskini eksiksiz biçimde birleştirir.',
        'Cümlede Anlam · Cümle Birleştirme'
      ),
      qTurkce(
        13,
        5,
        'Orta',
        '(I) Ekonomik belirsizlik dönemlerinde hanehalklarının tüketim eğilimi belirgin biçimde daralır. (II) Gelecek kaygısı arttıkça bireyler, zorunlu olmayan harcamaları erteleyerek tasarrufa yönelir. (III) Bu bireysel korunma refleksi tek tek aileler açısından akılcı görünse de toplulaştığında genel talebin düşmesine yol açar. (IV) Böylece mikro düzeydeki tedbir, makro düzeyde ekonomik yavaşlamayı derinleştiren bir sonuç doğurabilir. (V) Üretim maliyetlerinin düşmesi her sektörde işsizliği doğrudan sıfırlamaktadır.\nBu parçadaki numaralanmış cümlelerden hangisi anlam bütünlüğü içinde ötekilerden farklı bir yargı ortaya koymaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler tasarruf paradoksunu tutarlı biçimde açıklar; V. cümle hem konu dışı kalmakta hem de iktisadi açıdan temelsiz bir genelleme yapmaktadır.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        13,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde noktalı virgül (;) doğru yerde kullanılmıştır?',
        [
          'Yeni düzenleme; şeffaflık, hesap verebilirlik ve katılım ilkelerini esas almaktadır.',
          'Toplantıya valilik temsilcileri; belediye başkanları ve sivil toplum yöneticileri katıldı.',
          'Komisyon ilk bölümde hukuki çerçeveyi inceledi; ikinci bölümde ise uygulama takvimini tartıştı.',
          'Yazarın son romanı; üslup bakımından oldukça akıcı, içerik yönünden ise derindir.',
          'Eğer hava koşulları elverişli olursa; yarın sabah arazi incelemesine çıkacağız.',
        ],
        2,
        'Sıralı cümleleri birbirinden ayırmak için (özellikle cümlelerden biri içinde veya anlam vurgusunda) noktalı virgül kullanılır. Özne veya şart eki sonrasında tek başına noktalı virgül konması ise yanlıştır.',
        'Noktalama İşaretleri · Noktalı Virgül'
      ),
      qTurkce(
        13,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde bir anlatım bozukluğu vardır?',
        [
          'Arşivdeki belgeler tek tek incelendikten sonra dijital ortama aktarıldı.',
          'Komisyon üyeleri raporu dikkatle okuyarak gerekli düzeltmeleri yaptılar.',
          'Bölgedeki altyapı çalışmaları tamamlandıktan sonra halkın hizmetine sunuldu.',
          'Yeni yürürlüğe giren yönetmelik, yerel yönetimlere ek sorumluluklar yüklüyor.',
          'Toplantıda alınan kararların kısa sürede uygulanacağı başkan tarafından açıklandı.',
        ],
        2,
        'İlk yan cümlenin öznesi "Bölgedeki altyapı çalışmaları"dır; ancak "halkın hizmetine sunuldu" yükleminin öznesi bu değil, ortaya çıkan tesis/hizmet ya da nesne eksikliğidir ("çalışmalar tamamlandıktan sonra yeni tesisler / yollar..." ya da etken-edilgen özne uyumsuzluğu).',
        'Anlatım Bozukluğu · Özne Eksikliği'
      ),
      qTurkce(
        13,
        8,
        'İleri',
        '(I) Sözlük hazırlamak, yalnızca kelimelerin mevcut anlamlarını alfabetik bir sıraya dizmekten ibaret mekanik bir iş değildir. (II) Bir sözlük yazarı, kelimenin tarihsel süreç içinde geçirdiği anlam daralmalarını ve genişlemelerini de dikkatle izlemelidir. (III) Dilin canlı dokusunu yakalayabilmek için edebî metinlerden gündelik konuşmalara kadar uzanan geniş bir tarama yapmak gerekir. (IV) Kütüphane binalarının iklimlendirme sistemleri, nadir el yazmalarının nemden korunması açısından büyük önem taşır. (V) Böylece hazırlanan sözlük, yalnızca bir başvuru kitabı değil, toplumun kültürel belleğini yansıtan bir belge niteliği kazanır.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        3,
        'Parça sözlük hazırlamanın niteliklerinden ve yöntemsel derinliğinden söz ederken IV. cümle kütüphane binalarının iklimlendirme sistemlerine geçerek akışı bozmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        13,
        9,
        'İleri',
        '(I) Matbaanın yaygınlaşması, bilginin küçük bir seçkin zümrenin tekelinden çıkıp daha geniş okur kitlelerine ulaşmasını sağlamıştır. (II) Üstelik farklı kentlerde yaşayan bilginler, aynı metnin standartlaşmış kopyalarını okuyarak ortak bir tartışma zemini kurabilmiştir. (III) El yazması döneminde ise her kopyalama sürecinde metne yeni hatalar girebiliyor ve kitap sayısı son derece sınırlı kalıyordu. (IV) Bu standartlaşma sayesinde hataların fark edilip düzeltilmesi hızlanmış, bilimsel birikim süreklilik kazanmıştır. (V) Dolayısıyla baskı teknolojisi yalnızca üretim hızını değil, eleştirel düşüncenin niteliğini de dönüştürmüştür.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'I ve III', 'IV ve V'],
        1,
        'I. cümlede matbaanın okur kitlesini genişletmesi söylendikten sonra "ise" karşılaştırmasıyla el yazması dönemindeki kısıtlılığı anlatan III. cümle gelmeli; ardından matbaanın olumlu farkını ve "standartlaşmış kopyalar"ı tanıtan II. cümle gelmelidir ki IV. cümledeki "Bu standartlaşma sayesinde..." ifadesi havada kalmasın. Bu nedenle II ve III yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        13,
        10,
        'Orta',
        'Klasik roman kahramanlarını bugün hâlâ inandırıcı kılan şey, kusursuz kahramanlıklar sergilemeleri değil, iç çelişkilerle örülü insani kırılganlıklar taşımalarıdır. Okur, hiçbir tereddüt yaşamadan her zaman doğru kararı veren bir karakterle duygusal bağ kurmakta zorlanır. ---. Bu durum, eserin kalıcılığını belirleyen en güçlü etkenlerden biridir.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Oysa tereddütleri, pişmanlıkları ve zaaflarıyla anlatılan bir kahraman, okura kendi iç dünyasından tanıdık bir ayna tutar.',
          'Bu yüzden pek çok yazar, tarihî olayları anlatırken yalnızca belgelere sadık kalmayı tercih eder.',
          'Sonuçta kısa öyküler, uzun romanlara kıyasla karakter gelişimine daha fazla yer açar.',
          'Buna karşılık anlatıcının üçüncü tekil kişi seçilmesi, olay örgüsünün hızını önemli ölçüde düşürür.',
          'Nitekim çeviri eserlerin başarısı büyük ölçüde yayınevinin editöryal tanıtım stratejisine bağlıdır.',
        ],
        0,
        'Boşluktan önce kusursuz kahramanla bağ kurmanın zorluğu belirtilmiştir; "Oysa..." ile kırılgan kahramanın okura ayna tuttuğunu söyleyen ilk seçenek akışı eksiksiz tamamlar.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        13,
        11,
        'Orta',
        'Bir toplumda hukuk kurallarının yalnızca yaptırım korkusuyla uygulanması, kalıcı bir düzen sağlamak için yeterli değildir. Yurttaşlar, uydukları kuralların adil olduğuna ve herkese eşit uygulandığına içtenlikle inanmadıkça yalnızca denetim gördükleri anlarda kurallara uyarlar. Meşruiyet duygusunun yerleşmediği bir düzende her yeni yasak, beraberinde yeni aşma yolları üretir.\nBu parçadan aşağıdaki yargıların hangisi çıkarılabilir?',
        [
          'Hukuk düzeninin sürekliliği, yaptırımlar kadar yurttaşların kuralları adil bulmasına da bağlıdır.',
          'Cezaların ağırlaştırılması, toplumsal kurallara uyumu her koşulda kalıcı hâle getirir.',
          'Denetim mekanizmalarının tamamen kaldırılması, bireysel sorumluluk bilincini artırır.',
          'Yurttaşların hukuk kurallarını benimsemesi için yasaların sık sık değiştirilmesi gerekir.',
          'Yazılı olmayan örf kuralları, modern hukuk sistemlerinden daha bağlayıcıdır.',
        ],
        0,
        'Parça yalnızca korkuya dayalı uyumun yetersiz olduğunu; adalet ve eşitlik inancının (meşruiyetin) kalıcı düzen için şart olduğunu vurgular.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        13,
        12,
        'Orta',
        'Teknolojik araçların gündelik hayatı kolaylaştırması, insan emeğinin değerini azaltmak yerine onun yönünü değiştirmektedir. Tekrarlayan ve mekanik işlemler otomasyona devredildikçe, insan zihninden beklenen katkı da yaratıcılık, etik muhakeme ve karmaşık sorun çözme alanlarına kaymaktadır. Bu dönüşümü doğru okuyamayan eğitim sistemleri, öğrencileri geçmişin mesleki kalıplarına göre hazırlamaya devam ettiği ölçüde işlevsizleşmektedir.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Otomasyonun yaygınlaşması, insandan beklenen niteliklerin yapısını dönüştürmektedir.',
          'Rutin ve mekanik işlerin yerini yaratıcı ve muhakemeye dayalı beceriler almaktadır.',
          'Eğitim programlarının değişen çalışma yaşamının gereklerine uyum sağlaması gerekir.',
          'Eski mesleki kalıplarda ısrar eden eğitim anlayışı güncelliğini yitirmektedir.',
          'Teknolojik gelişmeler, insan emeğine duyulan ihtiyacı her alanda tamamen ortadan kaldırmıştır.',
        ],
        4,
        'Parça insan emeğinin değerinin azalmadığını, yalnızca yön değiştirdiğini belirtmektedir; tamamen ortadan kalktığı yargısı parçaya aykırıdır.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        13,
        13,
        'İleri',
        'Akademik araştırmalarda yalnızca olumlu sonuç veren verileri yayımlayıp hipotezi desteklemeyen bulguları çekmecede bırakmak, bilimsel bilgi birikimini çarpıtır. Bir varsayımın hangi koşullarda işlemediğini bilmek, en az ne zaman işlediğini bilmek kadar değerlidir. Olumsuz sonuçların gizlendiği bir yayın kültüründe aynı çıkmaz sokaklara defalarca girilerek kaynak ve zaman israf edilir.\nBu parçada bilimsel yayıncılıkla ilgili eleştirilen durum aşağıdakilerden hangisidir?',
        [
          'Hipotezi doğrulamayan araştırma bulgularının yayımlanmayıp göz ardı edilmesi',
          'Hakem değerlendirme süreçlerinin gereğinden uzun zaman alması',
          'Farklı disiplinlerin aynı veri tabanlarından yararlanması',
          'Deneysel çalışmaların tekrar edilebilirlik testlerine tabi tutulması',
          'Araştırma özetlerinin yabancı dillerde de yayımlanması',
        ],
        0,
        'Parça yalnızca olumlu sonuçların yayımlanıp hipotezi desteklemeyen bulguların gizlenmesini ve bunun yol açtığı bilgi çarpıtmasını eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        13,
        14,
        'Orta',
        'İyi bir yönetici, her ayrıntıya bizzat müdahale ederek bütün işleri tek başına sırtlanan kişi değildir. Aksine yetki devri yapabilen, çalışma arkadaşlarının güçlü yönlerini görüp onları doğru alanlarda görevlendiren kişi, kurumun kapasitesini büyütür. Bütün kararların tek bir masada biriktiği yapılarda ise iş yükü arttıkça sistem kilitlenir ve kurumsal öğrenme durur.\nBu parçada vurgulanan ana düşünce aşağıdakilerden hangisidir?',
        [
          'Etkili yönetim, karar yetkisini merkezde toplamak yerine ekibin potansiyelini paylaşarak değerlendirmektir.',
          'Yetki devri yapıldığında kurumsal denetim ve sorumluluk bilinci zayıflar.',
          'Yöneticilerin teknik ayrıntıların tamamına hâkim olması kurum içi uyumu ortadan kaldırır.',
          'Büyük kurumlarda çalışan sayısının azaltılması karar alma hızını her zaman yükseltir.',
          'Kurumsal öğrenme yalnızca dış danışmanlık hizmetleriyle sürdürülebilir.',
        ],
        0,
        'Parça merkezîleşmenin sistemi kilitlediğini, iyi yöneticiliğin ise yetki devri ve ekip kapasitesini doğru yönlendirmeyle kurumu büyüttüğünü savunur.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        13,
        15,
        'Orta',
        `${T13_PARCA_15_16}\nBu parçada bilimsel devrimlerin gerçekleşme biçimiyle ilgili aşağıdakilerden hangisi vurgulanmaktadır?`,
        [
          'Mevcut bilgi yığınının artmasından çok, olaylara bakış çerçevesinin kökten değişmesiyle ortaya çıktığı',
          'Yalnızca laboratuvar araçlarının teknik kapasitesi yükseldiğinde kendiliğinden gerçekleştiği',
          'Önceki kuramların bütün kavramlarını hiçbir değişiklik olmadan koruduğu',
          'Olağan bilim dönemlerinde araştırmacıların hiçbir kurala bağlı kalmadığı',
          'Bilimsel kırılmaların toplumsal ve zihinsel etkilerden tamamen bağımsız olduğu',
        ],
        0,
        'İlk cümle ve son cümle, köklü sıçramaların verilerin yorumlandığı kuramsal çerçevenin sorgulanması ve zihniyet değişimiyle gerçekleştiğini vurgular.',
        'Bağlı Paragraf · Ana Düşünce'
      ),
      qTurkce(
        13,
        16,
        'İleri',
        `${T13_PARCA_15_16}\nBu parçada geçen "olağan bilim dönemlerinde bulmaca çözer gibi çalışmak" sözüyle araştırmacıların hangi tutumu anlatılmaktadır?`,
        [
          'Yerleşik kuramsal çerçevenin sınırları dışına çıkmadan mevcut ilkeler içinde sorun çözmeleri',
          'Her yeni deneyde geçmişteki bütün bilimsel yasaları tamamen reddetmeleri',
          'Bilimsel kavramları günlük konuşma dilinin deyimleriyle açıklamaları',
          'Kuramsal tartışmalardan uzak durarak yalnızca popüler yayınlar üretmeleri',
          'Aykırı bulguları gizleyerek mevcut modele yapay destek aramaları',
        ],
        0,
        '"Egemen paradigmanın sunduğu kurallar içinde bulmaca çözer gibi çalışmak", temel çerçeveyi sorgulamadan onun kurallarıyla problem çözmek anlamına gelir.',
        'Bağlı Paragraf · Söz Öbeği'
      ),
      qTurkce(
        13,
        17,
        'Orta',
        `${T13_MANTIK_17_20}\nBu bilgilere göre Berk hangi vagonda oturmakta ve hangi şehre gitmektedir?`,
        [
          '1. vagon – Bursa',
          '2. vagon – Eskişehir',
          '3. vagon – Ankara',
          '5. vagon – Konya',
          '4. vagon – İzmir',
        ],
        0,
        'Emre 4. vagondadır ve Canan < Arda < Emre sıralaması nedeniyle Canan ve Arda 1, 2 veya 3. vagonda olmalıdır. 1. vagon Bursa olup Arda değildir; Canan Eskişehir’e gittiğinden 1. vagonda olamaz. O hâlde Canan 2 (Eskişehir), Arda 3. vagondadır. 1. vagondaki kişi Bursa’ya giden Berk’tir.',
        'Sözel Mantık · Sıralama'
      ),
      qTurkce(
        13,
        18,
        'Orta',
        `${T13_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle doğrudur?`,
        [
          'Arda 3. vagonda oturmaktadır ve Ankara’ya gitmektedir.',
          'Derya 3. vagonda oturmaktadır ve Konya’ya gitmektedir.',
          'Emre 4. vagonda oturmaktadır ve Ankara’ya gitmektedir.',
          'Canan 1. vagonda oturmaktadır ve Eskişehir’e gitmektedir.',
          'Berk 5. vagonda oturmaktadır ve İzmir’e gitmektedir.',
        ],
        0,
        'Dizilim şöyledir: 1: Berk (Bursa), 2: Canan (Eskişehir), 3: Arda (Ankara), 4: Emre (İzmir), 5: Derya (Konya). Dolayısıyla Arda 3. vagonda ve Ankara’ya gitmektedir.',
        'Sözel Mantık · Kesin Doğru'
      ),
      qTurkce(
        13,
        19,
        'İleri',
        `${T13_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi yanlıştır?`,
        [
          'Ankara’ya giden yolcu 3. vagondadır.',
          'İzmir’e giden yolcu Emre’dir.',
          '5. vagondaki yolcu Konya’ya gitmektedir.',
          'Canan, Arda’nın hemen önündeki vagondadır.',
          'Berk ile Derya’nın vagonları arasında iki vagon vardır.',
        ],
        4,
        'Berk 1. vagonda, Derya 5. vagondadır; aralarında 2, 3 ve 4. vagonlar olmak üzere üç vagon vardır, iki vagon değil.',
        'Sözel Mantık · Yanlış Yargı'
      ),
      qTurkce(
        13,
        20,
        'İleri',
        `${T13_MANTIK_17_20}\nBuna göre 4. ve 5. vagonlarda oturan yolcuların gittikleri şehirler sırasıyla aşağıdakilerden hangisidir?`,
        [
          'İzmir – Konya',
          'Ankara – İzmir',
          'Konya – Eskişehir',
          'Bursa – Konya',
          'Eskişehir – İzmir',
        ],
        0,
        'Ankara’ya giden yolcu İzmir’e gidenin hemen önündedir; tek boş ardışık ikili 3 ve 4. vagonlar olduğundan 3: Ankara, 4: İzmir (Emre) ve 5: Konya (Derya) olur.',
        'Sözel Mantık · Eşleştirme'
      ),
    ]
  ),

  // =========================================================================
  // TEST 14
  // =========================================================================
  buildTurkcePack(
    14,
    'Türkçe Karma Deneme · Test 14',
    'Yazım ve dil bilgisi ayrıntıları, eleştirel paragraflar, hukuk dili metni ve kütüphane rafları mantık kurgusu.',
    [
      qTurkce(
        14,
        1,
        'Orta',
        'Yasal düzenlemelerin toplumda karşılık bulması, yalnızca metnin hukuk tekniği bakımından kusursuz --- değil; uygulayıcıların bu metni anayasal ilkeler ışığında ne ölçüde --- de bağlıdır.',
        [
          'hazırlanmasına - yorumlayabildiğine',
          'ertelenmesine - gizleyebildiğine',
          'kısaltılmasına - reddedebildiğine',
          'karmaşıklaşmasına - unutabildiğine',
          'dağıtılmasına - değiştirebildiğine',
        ],
        0,
        'Metnin teknik olarak kusursuz "hazırlanmasına" ek olarak uygulayıcıların onu anayasal ilkeler doğrultusunda "yorumlayabildiğine" vurgu yapılmaktadır.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        14,
        2,
        'Orta',
        'Kültürel mirasın korunması, geçmişe duyulan --- bir hayranlıkla değil; tarihî dokuyu bugünün yaşamıyla --- akılcı bir planlamayla sürdürülebilir.',
        [
          'romantik - bütünleştiren',
          'soğukkanlı - koparan',
          'eleştirel - gizleyen',
          'nesnel - erteleyen',
          'mesafeli - sınırlayan',
        ],
        0,
        'Salt duygusal ("romantik") bir hayranlık yerine mirası bugünün yaşamıyla "bütünleştiren" planlama vurgusu karşıtlık yapısıyla tam uyumludur.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        14,
        3,
        'İleri',
        'Deneyimli diplomat, "uluslararası müzakerelerde masadan erken kalkan taraf, kendi tezinin sessizliğini başkalarının kalemine teslim etmiş olur" değerlendirmesinde bulundu.\nBu cümledeki "kendi tezinin sessizliğini başkalarının kalemine teslim etmek" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Süreçten çekilerek nihai metnin kendi görüşü olmadan şekillenmesine yol açmak',
          'Görüşmelerde yazılı belgeler yerine sözlü uzlaşmaları tercih etmek',
          'Karşı tarafın önerilerini koşulsuz biçimde destekleyerek hızlı sonuç almak',
          'Anlaşma metinlerinin çevirisinde farklı uzmanlardan yardım istemek',
          'Müzakere takvimini uzatarak kamuoyunun tepkisini yumuşatmak',
        ],
        0,
        'Masadan erken kalkmak, kendi tezini savunma fırsatından vazgeçip nihai karar veya metnin diğer taraflarca yazılmasına razı olmak anlamına gelir.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        14,
        4,
        'Orta',
        'Yerel yönetimlerin gelir kaynakları merkezî aktarımlara ne kadar bağımlı hâle gelirse, yerel ölçekte özgün hizmet politikaları geliştirme kapasiteleri de o ölçüde daralır.\nBu cümleden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?',
        [
          'Yerel yönetimlerin özgün politika üretebilme gücü ile mali bağımsızlık düzeyleri arasında doğrudan bir ilişki vardır.',
          'Merkezî yönetimden alınan payların artması, bütün yerel hizmetlerin kalitesini otomatik olarak yükseltir.',
          'Öz gelirleri yüksek olan belediyelerin merkezî idareyle hiçbir hukuki bağı kalmaz.',
          'Özgün hizmet politikaları yalnızca büyükşehir statüsündeki belediyelerce geliştirilebilir.',
          'Mali bağımlılık arttığında yerel yönetimlerin yasal denetim yükümlülükleri sona erer.',
        ],
        0,
        'Cümle mali bağımlılık arttıkça özgün politika kapasitesinin daraldığını, yani mali özerklik ile politika geliştirme gücü arasında doğru orantılı bir ilişki bulunduğunu ifade etmektedir.',
        'Cümlede Anlam · Kesin Çıkarım'
      ),
      qTurkce(
        14,
        5,
        'Orta',
        '(I) Ekonomide güven unsuru, sayısal verilerle ölçülemese de yatırım kararlarının en belirleyici etkenlerinden biridir. (II) Kuralların sık ve öngörülemez biçimde değiştiği ortamlarda girişimciler, uzun vadeli projeleri askıya alma eğilimi gösterir. (III) Çünkü sermaye, kâr beklentisi kadar hukuki istikrar ve belirlilik de arar. (IV) Nitekim kurumsal öngörülebilirliğin yüksek olduğu dönemlerde doğrudan yatırımların hızlandığı gözlenir. (V) Bu çerçevede yalnızca vergi oranlarını düşürmek, kurumsal güvenin yerini tek başına doldurabilir.\nBu parçadaki numaralanmış cümlelerden hangisi parçanın ana düşüncesine ters düşmektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler kurumsal güven ve hukuki istikrarın vazgeçilmez olduğunu savunurken V. cümle "vergi indiriminin güvenin yerini tek başına doldurabileceğini" söyleyerek ters düşmektedir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        14,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde birleşik sözcüklerin yazımıyla ilgili bir yanlışlık yapılmıştır?',
        [
          'Kurulun aldığı kararı, mevzuata aykırı gördüğü için onaylamayıp reddetti.',
          'Yıllardır süren bu belirsizliğin ardından herkes biraz olsun rahat nefes aldı.',
          'Başvuru süresi dolduktan sonra gelen evrakları ne yazık ki kabul edemedik.',
          'Toplantıda dile getirilen öneriyi uzun uzun düşündükten sonra nihayet kabuletti.',
          'Komisyon üyeleri, sunulan raporun bütün ayrıntılarını dikkatle gözden geçirdiler.',
        ],
        3,
        'Ünlü düşmesi veya ünsüz türemesi olmayan "kabul etmek" birleşik fiili ayrı yazılmalıdır ("kabul etti" biçiminde yazılmalıdır).',
        'Yazım Kuralları · Birleşik Fiiller'
      ),
      qTurkce(
        14,
        7,
        'Orta',
        'Aşağıdaki cümlelerin hangisinde fiilimsi (eylemsi) türlerinin tamamına (isim-fiil, sıfat-fiil ve zarf-fiil) yer verilmiştir?',
        [
          'Arşivden çıkarılan belgeleri özenle inceleyerek kapsamlı bir rapor hazırlamaya başladı.',
          'Sabah erkenden yola çıkan heyet, öğle saatlerinde ilçe kaymakamlığına ulaştı.',
          'Yeni yönetmelik yürürlüğe girdiğinde bütün birimlerin işleyişi yeniden düzenlenecek.',
          'Araştırmacılar, elde ettikleri verileri karşılaştırmak için uzun süre çalıştılar.',
          'Sorunları kaynağında çözmek isteyen idare, saha ziyaretlerini artırma kararı aldı.',
        ],
        0,
        '"çıkarılan" (-an sıfat-fiil), "inceleyerek" (-erek zarf-fiil) ve "hazırlamaya" (-ma isim-fiil) olmak üzere üç fiilimsi türü de yalnızca ilk cümlede bir aradadır.',
        'Dil Bilgisi · Fiilimsiler'
      ),
      qTurkce(
        14,
        8,
        'İleri',
        '(I) Şehirlerin kimliğini oluşturan yapılar yalnızca saraylar, camiler veya büyük anıtlar değildir. (II) İklim değişikliği nedeniyle kıyı kentlerindeki deniz suyu seviyesinin yükselmesi, tarımsal verimliliği de etkilemektedir. (III) Yüzyıllar boyunca kullanılan çeşmeler, hanlar, köprüler ve sivil konut örnekleri de bir kentin hafızasını taşır. (IV) Bu yapılar, geçmişte yaşamış sıradan insanların gündelik alışkanlıklarını ve estetik anlayışını bugüne aktarır. (V) Dolayısıyla koruma çalışmaları, yalnızca gösterişli anıtları değil, sivil mimari dokuyu da kapsamalıdır.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        1,
        'Parça anıtsal yapıların yanı sıra sivil mimari eserlerin de kent belleğindeki önemini anlatmaktadır. II. cümlede deniz seviyesinin yükselmesi ve tarımsal verimlilikten söz edilerek akış bozulmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        14,
        9,
        'İleri',
        '(I) Bilimsel bir makalenin giriş bölümü, okuyucuya araştırmanın yalnızca konusunu değil, yanıtlamayı hedeflediği temel soruyu da açıkça göstermelidir. (II) Yazar bu amaçla öncelikle mevcut literatürdeki boşluğu veya çözülmemiş çelişkiyi kısaca ortaya koyar. (III) Girişten sonra gelen yöntem ve bulgu bölümleri ise ileri sürülen iddianın kanıtlanma sürecini ayrıntılandırır. (IV) Ardından kendi çalışmasının bu boşluğu hangi yöntemle dolduracağını belirtir. (V) Bu yöntem ve bulgu tutarlılığı sağlandığında çalışmanın akademik güvenilirliği de güçlenir.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'III ve V', 'IV ve V'],
        2,
        'II. cümlede "öncelikle mevcut literatürdeki boşluğu..." dendikten sonra "Ardından kendi çalışmasının bu boşluğu hangi yöntemle dolduracağını belirtir" diyen IV. cümle gelmelidir. Ardından girişten sonraki yöntem ve bulgu bölümlerini anlatan III. cümle ve "Bu yöntem ve bulgu tutarlılığı..." diyen V. cümle gelmelidir. Dolayısıyla III ve IV yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        14,
        10,
        'Orta',
        'Sözlü iletişimde ses tonu, vurgu ve yüz ifadesi, söylenen sözcüklerin anlamını büyük ölçüde belirler. Aynı cümle, alaycı bir tonla söylendiğinde bambaşka, içten bir tavırla söylendiğinde bambaşka bir etki yaratır. Yazılı iletişimde ise bu yardımcı unsurların hiçbiri yoktur. ---. Bu yüzden yazılı metinlerde yanlış anlaşılmaları önlemek için sözcük seçimine ve cümle kurgusuna iki kat özen göstermek gerekir.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Yazar, söylemek istediği her şeyi yalnızca kâğıttaki kelimeler ve noktalama işaretleriyle taşımak zorundadır.',
          'Buna karşılık sesli kitaplar, okurların klasik eserlere olan ilgisini son yıllarda hızla azaltmıştır.',
          'Dolayısıyla konuşma dilinin kuralları, her dönemde resmî yazışma dilinden daha katı kalmıştır.',
          'Bu nedenle sözlü gelenek ürünleri, yazılı edebiyattan her zaman daha uzun ömürlü kabul edilir.',
          'Ancak uzun cümleler kurmak, okurun metni anlama hızını her koşulda artıran bir tekniktir.',
        ],
        0,
        'Yazılı iletişimde ses tonu ve mimik bulunmadığı belirtildikten sonra, yazarın tüm anlamı yalnızca kelimelerle ve noktalamayla aktarmak zorunda olduğunu belirten ilk seçenek akışı tamamlar.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        14,
        11,
        'Orta',
        'Ekonomik kalkınmayı yalnızca millî gelir artışıyla ölçmek, toplumun gerçek refah düzeyini anlamakta yetersiz kalır. Toplam üretimin arttığı bir ülkede eğitim hizmetlerine erişim eşitsizse, temiz çevre koşulları bozuluyorsa ve gelir dağılımı dar bir kesimde yoğunlaşıyorsa o büyüme geniş kitlelerin yaşam kalitesini yükseltmez. Gerçek kalkınma, sayısal büyüklüklerin insan hayatındaki somut karşılığıyla ölçülür.\nBu parçada savunulan temel görüş aşağıdakilerden hangisidir?',
        [
          'Kalkınmanın gerçek ölçütü yalnızca ekonomik büyüme rakamları değil, yaşam kalitesi ve adil paylaşımdır.',
          'Millî gelirdeki artışlar, kısa bir süre içinde bütün toplumsal eşitsizlikleri kendiliğinden giderir.',
          'Çevre koruma politikaları, gelişmekte olan ülkelerin üretim hızını zorunlu olarak düşürür.',
          'Eğitim yatırımlarının karşılığı yalnızca uzun vadeli sanayi istatistiklerinde görülebilir.',
          'Gelir dağılımı politikaları ekonomik büyümenin önüne geçtiğinde üretim tamamen durur.',
        ],
        0,
        'Parça kalkınmanın yalnızca millî gelirle ölçülemeyeceğini; eğitim, çevre ve adil gelir paylaşımının yaşam kalitesindeki somut karşılığının esas olduğunu savunur.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        14,
        12,
        'Orta',
        'Bilgi kirliliğinin yoğun olduğu dönemlerde eleştirel okuma becerisi, bireyin zihinsel bağışıklık sistemi gibi işler. Karşılaşılan her iddiayı kaynağını sorgulamadan paylaşmak, yanlış bilginin yayılma hızını katlayarak toplumsal güveni aşındırır. Oysa haberi kimin ürettiğini, hangi kanıtlara dayandığını ve başka bağımsız kaynaklarca doğrulanıp doğrulanmadığını kontrol etmek, sorumlu yurttaşlığın temel gereğidir.\nBu parçadan aşağıdakilerden hangisi çıkarılamaz?',
        [
          'Kaynağı araştırılmadan paylaşılan iddialar bilgi kirliliğini büyütür.',
          'Eleştirel okuma, bireyi yanıltıcı içeriklere karşı koruyucu bir işlev görür.',
          'Bir bilginin doğruluğu için farklı ve bağımsız kaynakların denetimi önemlidir.',
          'Bilgi kirliliği yalnızca bireyi değil, toplumsal güven ortamını da zedeler.',
          'Doğrulanmamış bilgilerin yayılmasını önlemek için bütün dijital ağlar kapatılmalıdır.',
        ],
        4,
        'Parça sorumlu yurttaşın kaynak kontrolü yapması gerektiğini belirtir; dijital ağların kapatılması gerektiğine dair hiçbir öneri içermez.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        14,
        13,
        'İleri',
        'Sanat eleştirmenleri arasında zaman zaman görülen bir tutum, kendi estetik zevkine uymayan her yeniliği "yozlaşma" etiketiyle mahkûm etmektir. Oysa sanat tarihi, ilk ortaya çıktığında yadırganmış ve sert tepkilerle karşılaşmış, ancak yıllar sonra başyapıt sayılmış eserlerle doludur. Eleştirmenin görevi yeni bir dili alışkanlıklarına uymadığı için kestirip atmak değil, o dilin iç tutarlılığını ve ne söylemek istediğini anlamaya çalışmaktır.\nBu parçada eleştirmenlerin karşı çıkılan tutumu aşağıdakilerden hangisidir?',
        [
          'Alışılmış beğenilere uymayan yeni sanat anlayışlarını anlamaya çalışmadan reddetmeleri',
          'Klasik eserlerin tarihsel bağlamını genç okurlara yeterince açıklamamaları',
          'Sanat yapıtlarını teknik açıdan değerlendirirken ayrıntılı analizler yapmaları',
          'Farklı sanat dalları arasında karşılaştırmalı incelemeler yayımlamaları',
          'Okur görüşlerine eleştiri yazılarında doğrudan yer vermemeleri',
        ],
        0,
        'Metin, eleştirmenlerin kendi zevklerine uymayan yenilikleri "yozlaşma" diyerek kestirip atmalarını eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        14,
        14,
        'Orta',
        'Toplumsal belleğin yalnızca yazılı tarih kitaplarıyla korunduğunu düşünmek eksiktir. Bir kentin eski sokak adları, halk türküleri, atasözleri ve mevsimlik şenlikleri de geçmiş kuşakların yaşama biçimini bugüne taşıyan sessiz tanıklardır. Bu kültürel izler kaybolduğunda, tarihin insan yüzünü ve gündelik dokusunu kavramak güçleşir.\nBu parçadan hareketle aşağıdakilerden hangisi söylenebilir?',
        [
          'Yazılı belgeler dışındaki kültürel ögeler de toplumsal belleğin aktarımında önemli rol oynar.',
          'Atasözleri ve türküler tarihî olayların kronolojisini kesin olarak belirlemekte yeterlidir.',
          'Modern kentlerde geleneksel şenliklerin yaşatılması ekonomik kalkınmayı engeller.',
          'Yazılı tarih kitapları, gündelik yaşamın bütün ayrıntılarını eksiksiz biçimde kapsar.',
          'Sokak adlarının sık sık değiştirilmesi kültürel sürekliliği güçlendiren bir uygulamadır.',
        ],
        0,
        'Parçada sokak adları, türküler, atasözleri ve şenlikler gibi yazılı olmayan kültürel ögelerin toplumsal belleği taşıdığı ifade edilmektedir.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        14,
        15,
        'Orta',
        `${T14_PARCA_15_16}\nBu parçada hukuk diliyle ilgili aşağıdakilerden hangisi vurgulanmaktadır?`,
        [
          'Hem hukuki belirliliği sağlayacak kadar açık hem de yeni durumlara uyarlanabilecek kadar dengeli olması gerektiği',
          'Gündelik konuşma dilinin tüm yerel deyimlerini doğrudan kanun maddelerine taşıması gerektiği',
          'Her somut olayı tek tek sayarak yorum imkanını bütünüyle ortadan kaldırması gerektiği',
          'Yalnızca hukuk fakültesi mezunlarının anlayabileceği ağdalı bir üslupla kaleme alınması gerektiği',
          'Toplumsal koşullar değiştikçe bütün hukuki kavramların anlamlarının tamamen silindiği',
        ],
        0,
        'Metin ideal hukuki üslubun bir yandan öngörülebilirlik ve açıklık sağlaması, diğer yandan değişen koşullara uyarlanabilecek makul bir değerlendirme alanı bırakması gerektiğini vurgular.',
        'Bağlı Paragraf · Ana Düşünce'
      ),
      qTurkce(
        14,
        16,
        'İleri',
        `${T14_PARCA_15_16}\nBu parçada mutlak bir anlam kapalılığının yol açacağı olumsuzluk olarak aşağıdakilerden hangisi belirtilmiştir?`,
        [
          'Hukuk normlarının değişen toplumsal hayata uygulanabilirliğinin zedelenmesi',
          'Kanun metinlerinin gereğinden fazla kısalıp özet hâline gelmesi',
          'Yargı organlarının yazılı mevzuata duyduğu ihtiyacın tamamen ortadan kalkması',
          'Kanun koyucuların farklı hukuk sistemlerinden yararlanamaması',
          'Toplumsal kuralların kısa sürede geleneklere dönüşmesi',
        ],
        0,
        'İkinci cümlede açıkça "mutlak bir anlam kapalılığı yaratmak da hukukun toplumsal hayata uygulanabilirliğini zedeler" ifadesi yer almaktadır.',
        'Bağlı Paragraf · Ayrıntı'
      ),
      qTurkce(
        14,
        17,
        'Orta',
        `${T14_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle doğrudur?`,
        [
          'A ve B kitapları Roman rafındadır.',
          'F ve G kitapları Şiir rafındadır.',
          'D ve E kitapları Tarih rafındadır.',
          'C ve F kitapları aynı raftadır.',
          'E ve G kitapları Roman rafındadır.',
        ],
        0,
        'C Şiir rafında olduğu için Şiir rafında yalnızca 1 boş yer kalmıştır. Aynı rafta bulunan ve Tarih’te olmayan A ve B yalnızca Roman rafına yerleşebilir (Roman = {A, B}). Dolayısıyla A ve B kesinlikle Roman rafındadır.',
        'Sözel Mantık · Kesin Doğru'
      ),
      qTurkce(
        14,
        18,
        'Orta',
        `${T14_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'F, Tarih rafına konulmuştur.',
          'G, Tarih rafına konulmuştur.',
          'E, Roman rafına konulmuştur.',
          'C, Şiir rafına konulmuştur.',
          'B, Roman rafına konulmuştur.',
        ],
        2,
        'Roman rafı A ve B ile tamamen dolmuştur (2/2). Bu nedenle E’nin Roman rafında olması imkânsızdır.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        14,
        19,
        'İleri',
        `${T14_MANTIK_17_20}\nBu bilgilere göre Tarih rafına konulan kitaplar aşağıdakilerden hangisinde doğru verilmiştir?`,
        [
          'F, G ve D veya E’den biri',
          'A, F ve G',
          'C, D ve E',
          'F, D ve E',
          'B, G ve D veya E’den biri',
        ],
        0,
        'Roman {A, B} ile doludur. D ve E farklı raflarda olduğuna göre biri Şiir’e (C’nin yanına, Şiir = 2), diğeri Tarih’e gider. Aynı rafta olan F ve G ise 2 boş yeri kalan Tarih rafına yerleşir. Böylece Tarih = {F, G, D/E} olur.',
        'Sözel Mantık · Küme Dağıtımı'
      ),
      qTurkce(
        14,
        20,
        'İleri',
        `${T14_MANTIK_17_20}\nAşağıdaki bilgilerden hangisinin verilmesi durumunda hangi kitabın hangi rafta olduğu tümüyle kesinleşir?`,
        [
          'D’nin Şiir rafına konulduğunun',
          'A’nın Roman rafına konulduğunun',
          'F’nin Tarih rafına konulduğunun',
          'G’nin F ile aynı rafta olduğunun',
          'B’nin Tarih rafında olmadığının',
        ],
        0,
        'Roman {A, B}, Şiir {C, D/E} ve Tarih {F, G, E/D} zaten bilinmektedir. D’nin Şiir rafında olduğu verilirse E otomatik olarak Tarih rafına yerleşir ve tüm kitapların yeri kesinleşir.',
        'Sözel Mantık · Yeterli Koşul'
      ),
    ]
  ),

  // =========================================================================
  // TEST 15
  // =========================================================================
  buildTurkcePack(
    15,
    'Türkçe Karma Deneme · Test 15',
    'Ses bilgisi, sözcük yapısı, yazım-noktalama, Antroposen metni ve laboratuvar numuneleri mantık soruları.',
    [
      qTurkce(
        15,
        1,
        'Orta',
        'Bir kuramın açıklayıcılık gücü, yalnızca kendi iç tutarlılığına değil; farklı araştırma alanlarından gelen yeni gözlemlerle ne kadar --- bildiğine ve sınamalar karşısında ne ölçüde --- bağlıdır.',
        [
          'bütünleşe - direnebildiğine',
          'çatışa - gizlendiğine',
          'uzlaşa - dağıldığına',
          'yabancılaşa - sustuğuna',
          'bölüne - eridiğine',
        ],
        0,
        'Bilimsel kuramların diğer alanlardan gelen gözlemlerle "bütünleşebilmesi" ve sınamalar karşısında "direnebilmesi" anlam bütünlüğünü sağlar.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        15,
        2,
        'Orta',
        'Tarihî roman yazarı, bir yandan dönemin belge ve gerçeklerine --- kalmak zorundadır, öte yandan kurgunun gerektirdiği canlı atmosferi kurmak için hayal gücünün --- alanlarında gezinmelidir.',
        [
          'sadık - özgür',
          'kayıtsız - dar',
          'mesafeli - katı',
          'karşıt - sınırlı',
          'bağımlı - kapalı',
        ],
        0,
        'Tarihî romanda tarihçiliğe "sadık" kalmak ile kurguda hayal gücünün "özgün/özgür" alanlarında gezinmek arasındaki denge ifade edilmiştir.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        15,
        3,
        'İleri',
        'Toplantıda "her yeni sorunu yalnızca yönetmelik maddesi ekleyerek çözmeye çalışmak, tıkanan trafiğe yeni levha dikmekten farklı değildir" görüşünü dile getirdi.\nBu cümledeki "tıkanan trafiğe yeni levha dikmek" benzetmesiyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Sorunun temel nedenine inmeden biçimsel ve yüzeysel önlemlerle yetinmek',
          'Ulaşım altyapısını iyileştirmek için yerel yönetimlere ek bütçe ayırmak',
          'Mevcut kuralların toplum tarafından anlaşılmasını kolaylaştırmak',
          'Yönetmeliklerin hazırlanmasında saha uzmanlarının görüşüne başvurmak',
          'Trafik yoğunluğunu azaltmak amacıyla toplu taşımayı yaygınlaştırmak',
        ],
        0,
        'Tıkanan trafiği açmak yerine yalnızca levha eklemek, köklü çözüm üretmeden şekilsel düzenlemeler yapmak anlamına gelir.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        15,
        4,
        'İleri',
        '(I) Doğa koruma projeleri, bölge halkının geçim kaynaklarıyla çatıştığında yerel destek görmekte zorlanır. (II) Buna karşılık yerel toplulukların gelir modellerini ekolojik korumayla uyumlu hâle getiren yaklaşımlar uzun vadede başarıya ulaşır.\nBu iki cümlede ifade edilenlerin anlamca en doğru biçimde birleştirilmiş hâli aşağıdakilerden hangisidir?',
        [
          'Yöre halkının geçim kaynaklarıyla çeliştiğinde benimsenmesi güçleşen doğa koruma projeleri, yerel toplulukların ekonomik çıkarlarını ekolojik hedeflerle buluşturan modeller sayesinde kalıcı başarı sağlar.',
          'Doğa koruma projelerinin tamamı, bölge halkının ekonomik faaliyetlerini tamamen durdurduğu için kısa sürede başarısız olmaktadır.',
          'Yerel toplulukların geçim kaynakları çeşitlendirildiğinde, ekolojik koruma projelerine duyulan yasal ihtiyaç ortadan kalkar.',
          'Uzun vadeli doğa koruma çalışmaları yalnızca yerel halkın gönüllü bağışlarıyla sürdürülebilir hâle gelir.',
          'Ekolojik hedefleri gözeten projeler, bölge halkının geleneksel üretim biçimlerini terk etmesini zorunlu kılar.',
        ],
        0,
        'İlk seçenek hem çatışma hâlinde desteğin azalmasını hem de geçim ile korumayı buluşturan modellerin kalıcı başarısını eksiksiz birleştirir.',
        'Cümlede Anlam · Cümle Birleştirme'
      ),
      qTurkce(
        15,
        5,
        'Orta',
        '(I) Sanat eseri, üretildiği çağın toplumsal koşullarından izler taşısa da yalnızca o çağın belgesi olarak okunamaz. (II) Çünkü gerçek bir yapıt, kendi döneminin sınırlarını aşarak farklı yüzyıllardaki okurlarla da yeni anlam bağları kurabilir. (III) Bu çok katmanlı yapı, eserin her yeniden okunuşta taze yorumlara açılmasını sağlar. (IV) Böylece zaman geçtikçe değerini yitiren güncel polemik metinlerinden belirgin biçimde ayrılır. (V) Nitekim sanat yapıtlarının tamamı yalnızca kendi çağının dar siyasi tartışmalarını yansıtır.\nBu parçadaki numaralanmış cümlelerle ilgili aşağıdakilerden hangisi doğrudur?',
        [
          'V. cümle, I ve II. cümlelerde savunulan düşünceyle çelişmektedir.',
          'II. cümle, I. cümlede anlatılan durumun olumsuz sonucunu belirtmektedir.',
          'III. cümle, kendisinden önceki yargıya karşıt bir örnek sunmaktadır.',
          'IV. cümlede sanat eserinin yalnızca günceli yakalaması gerektiği savunulmaktadır.',
          'I. cümlede eserin toplumsal koşullardan tamamen bağımsız olduğu iddia edilmektedir.',
        ],
        0,
        'I ve II. cümleler sanat yapıtının kendi çağını aştığını savunurken V. cümle "yalnızca kendi çağının dar siyasi tartışmalarını yansıtır" diyerek bu yargıyla açıkça çelişir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        15,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde ses olaylarından "ünsüz yumuşaması", "ünlü düşmesi" ve "ünsüz benzeşmesi"nin tamamı örneklendirilmiştir?',
        [
          'Şehrin tarihî dokusunu korumak için yaptığımız çalışma, vaktinden önce sonuçlandı.',
          'Yazarın son kitabında kullandığı yalın dil, genç okurların da dikkatini hemen çekmişti.',
          'Eski belgelerin izini sürerken arşiv kayıtlarındaki önemli detaylara ulaştık.',
          'Soğuk havanın etkisiyle kırsal yollarda ulaşım sabah saatlerinde bir süre aksadı.',
          'Kurulun onayından geçen yeni proje, gelecek ay itibarıyla bütün ilçelerde uygulanacak.',
        ],
        0,
        '"Şehrin" (şehir) ve "vaktinden" (vakit) sözcüklerinde ünlü düşmesi; "yaptığımız" sözcüğünde ise hem ünsüz benzeşmesi (yap-dık > yap-tık) hem de ünsüz yumuşaması (k > ğ) vardır.',
        'Dil Bilgisi · Ses Olayları'
      ),
      qTurkce(
        15,
        7,
        'Orta',
        'Aşağıdaki cümlelerin hangisinde altı çizili veya vurgulanmış sayılabilecek durumlardan biri olarak yazım yanlışı vardır?',
        [
          'Bu yılki sempozyuma yurt dışından da çok sayıda akademisyen katıldı.',
          'Sunum sırasında arka arkaya yöneltilen soruların tamamını içtenlikle yanıtladı.',
          'Yönetmelik değişikliğiyle birlikte pekçok maddede yeni düzenlemeler yapıldı.',
          'Toplantı salonundaki düzenlemeler dün akşam itibarıyla eksiksiz tamamlandı.',
          'Kurum içi iletişimi güçlendirmek amacıyla haftalık bülten yayımlanmaya başlandı.',
        ],
        2,
        '"pek çok" sözcüğü ayrı yazılır; "pekçok" biçiminde bitişik yazılması yazım yanlışıdır.',
        'Yazım Kuralları · Ayrı Yazılan Sözcükler'
      ),
      qTurkce(
        15,
        8,
        'İleri',
        '(I) İyi bir belgesel, yalnızca kamera karşısına geçen uzmanların peş peşe bilgi aktardığı bir ders kaydı değildir. (II) İzleyiciyi konunun içine çekebilmek için görsel ritim, sessizlik anları ve insan hikâyeleri arasında dengeli bir kurgu kurar. (III) Arşiv görüntülerinin bugünün mekânlarıyla yan yana getirilmesi de zamanın bıraktığı izleri görünür kılar. (IV) Böylece seyirci, kuru veriler yığınıyla değil, duygusal ve düşünsel açıdan derinleşen bir anlatıyla karşılaşır. (V) Belgesel gösterimleri genellikle hafta sonları düzenlendiğinden salonların aydınlatma giderleri belediyelerce karşılanır.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler nitelikli bir belgeselin anlatım ve kurgu özelliklerini ele alırken V. cümle gösterim günleri ve belediyenin aydınlatma giderlerine geçerek akışı bozmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        15,
        9,
        'İleri',
        '(I) Toplumsal değişim süreçlerinde yeni kuşaklar çoğu zaman kendilerinden önceki değer yargılarını sorgulayarak farklı yaşam biçimleri geliştirir. (II) Bu sorgulama ilk aşamada kuşaklar arası gerilim gibi algılansa da toplumun kendini yenileme kapasitesinin bir göstergesidir. (III) Bu sağlıklı diyalog kurulamadığında ve hiçbir eleştiriye izin verilmediğinde ise değişim baskılanır, toplumsal kırılmalar daha sert yaşanır. (IV) Eski kuşakların tecrübesiyle gençlerin yenilik arayışı karşılıklı dinlemeye dayandığında süreklilik ile değişim dengelenebilir. (V) Dolayısıyla önemli olan kuşak farklarını çatışma sebebi saymak değil, onları ortak bir öğrenme alanına dönüştürmektir.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'IV ve V', 'III ve V'],
        2,
        'II. cümleden sonra "Eski kuşakların tecrübesiyle gençlerin yenilik arayışı karşılıklı dinlemeye dayandığında..." diyen IV. cümle gelmeli, ardından "Bu sağlıklı diyalog kurulamadığında..." diyerek karşıt durumu anlatan III. cümle sıralanmalıdır. Dolayısıyla III ve IV yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        15,
        10,
        'Orta',
        'Felsefede doğru soru sormak, çoğu zaman hazır bir cevap bulmaktan daha zordur. Çünkü yanlış veya yüzeysel kurulmuş bir soru, araştırmacıyı daha başlangıçta kısır bir tartışmanın içine hapseder. İyi formüle edilmiş bir soru ise ---. Bu nedenle büyük filozoflar, yalnızca verdikleri yanıtlarla değil, düşünce tarihinin ufkunu açan sorularıyla da hatırlanır.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'görünüşte ilgisiz duran olgular arasındaki gizli bağlantıları fark etmemizi sağlayan yeni bir yol açar',
          'herkesin üzerinde mutabık kaldığı kesin kuralları tartışmaya kapatmayı amaçlar',
          'karmaşık kavramları tek bir sözlük tanımına indirgeyerek zihinsel çabayı azaltır',
          'deneysel bilimlerin verilerini felsefi düşüncenin tamamen dışında bırakır',
          'geleneksel inançların hiçbir değişikliğe uğramadan korunmasını güvence altına alır',
        ],
        0,
        'Yanlış sorunun araştırmacıyı kısır tartışmaya hapsetmesine karşılık, iyi sorunun yeni bağlantıları görünür kılan ufuk açıcı bir yol sunduğu anlatılmalıdır.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        15,
        11,
        'Orta',
        'Bir kurumda yenilikçi fikirlerin doğabilmesi için çalışanların hata yapmaktan korkmadığı bir güven ortamına ihtiyaç vardır. Deneme cesaretinin cezalandırıldığı yapılarda kimse yeni bir öneri getirmez; herkes yalnızca mevcut prosedürü aksatmadan günü kurtarmaya çalışır. Bu durum kısa vadede düzen ve disiplin görüntüsü verse de uzun vadede kurumu değişen dünyaya uyum sağlayamayan hantal bir yapıya dönüştürür.\nBu parçadan aşağıdaki yargıların hangisi çıkarılabilir?',
        [
          'Hata yapma korkusunun egemen olduğu kurumlarda yaratıcılık körelir ve uyum gücü zayıflar.',
          'Kurumsal disiplinin sürdürülebilmesi için yeni önerilerin tamamı kesin kurallarla yasaklanmalıdır.',
          'Çalışanlara güven duyulması kurallara uyma alışkanlığını tamamen ortadan kaldırır.',
          'Prosedürlere bağlı kalmak kurumların her dönemde hızla yenilenmesini sağlar.',
          'Kısa vadeli düzen arayışları uzun vadede her zaman yüksek verimlilik getirir.',
        ],
        0,
        'Parçada hata korkusunun çalışanları yalnızca mevcut prosedürle yetinmeye ittiği ve kurumu uzun vadede hantal hâle getirdiği anlatılmaktadır.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        15,
        12,
        'Orta',
        'Müze kavramı son yarım yüzyılda yalnızca geçmişten kalan nesnelerin cam vitrinler arkasında sergilendiği sessiz bir depo olmaktan çıkmıştır. Çağdaş müzecilik; ziyaretçiyi pasif bir seyirci olarak değil, atölyeler, dijital canlandırmalar ve tartışma alanları aracılığıyla öğrenme sürecinin aktif bir ortağı olarak görür. Böylece müze, geçmişi donduran bir mekân değil, geçmişle bugün arasında canlı bir diyalog kuran kamusal bir öğrenme merkezine dönüşür.\nBu parçadan çağdaş müzecilikle ilgili aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Ziyaretçiyi edilgen izleyicilikten çıkarıp etkin katılıma yönelttiğine',
          'Eğitsel atölyeler ve etkileşimli araçlarla öğrenme alanları oluşturduğuna',
          'Klasik sergileme anlayışının sınırlarını aşan kamusal bir işlev kazandığına',
          'Geçmiş ile şimdiki zaman arasında bağ kurmayı amaçladığına',
          'Tarihî eserlerin korunması görevini tamamen dijital arşivlere devrettiğine',
        ],
        4,
        'Parçada eser koruma görevinin tamamen dijital arşivlere devredildiğine dair hiçbir yargı yer almamaktadır.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        15,
        13,
        'İleri',
        'Sivil toplum örgütlerinin başarısı yalnızca düzenledikleri kampanyaların görsel çarpıcılığıyla veya sosyal medyadaki erişim sayılarıyla ölçülemez. Asıl belirleyici olan, savunulan toplumsal soruna yönelik kalıcı bir politika değişikliği üretebilmek ve ilgili kesimlerin sorun çözme kapasitesini güçlendirmektir. Görünürlüğü amaç hâline getirip etki analizini ihmal eden çalışmalar, kısa süreli bir dikkat dalgası yaratsa da toplumsal gerçeklikte kalıcı bir iz bırakmaz.\nBu parçada eleştirilen yaklaşım aşağıdakilerden hangisidir?',
        [
          'Sivil toplum çalışmalarında somut ve kalıcı etki yerine geçici görünürlüğün ölçüt alınması',
          'Kampanya duyurularında güncel iletişim araçlarının kullanılması',
          'Yerel sorunların çözümü için kamu kurumlarıyla iş birliği yapılması',
          'Gönüllü katılımcılara yönelik eğitim programlarının düzenlenmesi',
          'Politika önerilerinin saha araştırmalarına dayandırılması',
        ],
        0,
        'Parça kalıcı politika değişikliği ve gerçek etki yerine yalnızca görsel çarpıcılık ile sosyal medya görünürlüğünü öne çıkaran anlayışı eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        15,
        14,
        'Orta',
        'Okuma hızını sürekli artırmaya odaklanan yüzeysel yaklaşımlar, metinle kurulan düşünsel etkileşimi zayıflatır. Oysa nitelikli bir metin, okurun bazen duraksamasını, bir cümleyi geri dönüp tekrar okumasını ve kendi deneyimleriyle karşılaştırmasını ister. Bir kitabın sayfalarını ne kadar çabuk çevirdiğimiz değil, o kitabın zihnimizde kaç yeni soru bıraktığı önemlidir.\nBu parçada vurgulanmak istenen temel düşünce aşağıdakilerden hangisidir?',
        [
          'Okumanın değeri hızında değil, metin üzerinde düşünmeye ve sorgulamaya açtığı derinlikte yatar.',
          'Zor anlaşılan kitaplar her zaman edebi değeri düşük eserler arasında yer alır.',
          'Bir metni ikinci kez okumak okurun anlama becerisini olumsuz etkiler.',
          'Hızlı okuma teknikleri yalnızca bilimsel araştırmalarda kullanılmalıdır.',
          'Edebiyat eserlerinin okurda soru uyandırmaması anlatımın başarısını gösterir.',
        ],
        0,
        'Son cümlede vurgulandığı üzere önemli olan okuma hızı değil, metnin okurda uyandırdığı düşünce ve yeni sorulardır.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        15,
        15,
        'Orta',
        `${T15_PARCA_15_16}\nBu parçada "Antroposen" kavramının temel işlevi aşağıdakilerden hangisidir?`,
        [
          'İnsanın yerküre üzerindeki kalıcı etkisini vurgulayarak doğa ile kültür arasındaki keskin ayrımı geçersiz kılmak',
          'Jeolojik dönemlerin yalnızca yanardağ patlamalarıyla şekillendiğini kanıtlamak',
          'İklim krizinin toplumsal ve ekonomik boyutlarını teknik analizlerin dışında bırakmak',
          'Doğal kaynakların insan ihtiyaçları için sınırsızca kullanılabileceğini göstermek',
          'Sanayi öncesi toplumların çevre üzerinde hiçbir etkisinin bulunmadığını savunmak',
        ],
        0,
        'İlk cümlede Antroposen kavramının doğa ile kültür arasındaki geleneksel ayrımı geçersiz kılarak insanın kalıcı ekolojik etkisini tanımladığı açıkça belirtilmiştir.',
        'Bağlı Paragraf · Kavram Analizi'
      ),
      qTurkce(
        15,
        16,
        'İleri',
        `${T15_PARCA_15_16}\nBu parçaya göre çevresel sürdürülebilirliğin sağlanamamasının temel nedeni aşağıdakilerden hangisidir?`,
        [
          'Doğayı insanın dışındaki edilgen bir kaynak deposu sayan anlayışın terk edilmemesi',
          'Atmosferdeki karbon oranlarını ölçen teknik cihazların yetersiz kalması',
          'Uluslararası iklim toplantılarının farklı ülkelerde düzenlenmesi',
          'Ekoloji kavramının felsefi metinlerde gereğinden fazla kullanılması',
          'Tüketim alışkanlıklarının toplumdan topluma farklılık göstermesi',
        ],
        0,
        'Son cümlede "doğayı insanın dışındaki pasif bir kaynak deposu olarak gören yaklaşımlar terk edilmedikçe kalıcı bir çözüme kavuşamaz" denmektedir.',
        'Bağlı Paragraf · Neden-Sonuç'
      ),
      qTurkce(
        15,
        17,
        'Orta',
        `${T15_MANTIK_17_20}\nBu bilgilere göre Pazartesi günü incelenen numune ve test sıcaklığı aşağıdakilerden hangisidir?`,
        ['N – 10°C', 'M – 20°C', 'K – 30°C', 'L – 50°C', 'P – 40°C'],
        0,
        'K 30°C, P 40°C’dedir. L − M = 30°C farkı yalnızca L = 50°C ve M = 20°C ile sağlanır. Geriye N = 10°C kalır. Pazartesi günü 10°C’de test yapıldığından Pazartesi incelenen numune N (10°C)’dir.',
        'Sözel Mantık · Eşleştirme'
      ),
      qTurkce(
        15,
        18,
        'Orta',
        `${T15_MANTIK_17_20}\nBu bilgilere göre L numunesi hangi gün ve kaç derecede test edilmektedir?`,
        [
          'Perşembe – 50°C',
          'Salı – 50°C',
          'Cuma – 40°C',
          'Pazartesi – 10°C',
          'Perşembe – 20°C',
        ],
        0,
        'Pazartesi N (10°C), Salı M (20°C), Çarşamba K (30°C) şeklindedir. K’den sonraki günler Perşembe ve Cuma’dır. L haftanın son günü incelenmediğinden Perşembe günü L (50°C), Cuma günü P (40°C) test edilir.',
        'Sözel Mantık · Sıralama'
      ),
      qTurkce(
        15,
        19,
        'İleri',
        `${T15_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi yanlıştır?`,
        [
          'Salı günü M numunesi 20°C’de incelenmektedir.',
          'P numunesi haftanın son günü test edilmektedir.',
          'L’nin test sıcaklığı P’nin test sıcaklığından yüksektir.',
          'N ile K numunelerinin incelendiği günler arasında yalnızca bir gün vardır.',
          'M numunesi Çarşamba günü test edilmektedir.',
        ],
        4,
        'Çarşamba günü K numunesi test edilmektedir; M numunesi ise N’nin hemen ardından Salı günü incelenir.',
        'Sözel Mantık · Yanlış Yargı'
      ),
      qTurkce(
        15,
        20,
        'İleri',
        `${T15_MANTIK_17_20}\nTest sıcaklığı en düşükten en yükseğe doğru sıralandığında baştan üçüncü ve beşinci sırada yer alan numuneler aşağıdakilerden hangileridir?`,
        ['K ve L', 'M ve P', 'N ve K', 'K ve P', 'M ve L'],
        0,
        'Sıcaklık sırası en düşükten en yükseğe: 10°C (N), 20°C (M), 30°C (K), 40°C (P), 50°C (L) biçimindedir. Baştan üçüncü K, beşinci L’dir.',
        'Sözel Mantık · Sıcaklık Sıralaması'
      ),
    ]
  ),
];
