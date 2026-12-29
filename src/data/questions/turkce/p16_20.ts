import { AnayasaTestPack } from '../../../types/exam';
import { buildTurkcePack, qTurkce } from './helpers';

const T16_PARCA_15_16 =
  'Modern bilimde artan uzmanlaşma, araştırmacıların kendi dar alanlarında son derece derin teknik bilgilere ulaşmasını sağlamıştır. Ancak bu derinleşme, disiplinler arasındaki ortak dili zayıflattığında bütünü görme becerisi aşınır. İklim krizi, kentsel yoksulluk veya dijital etik gibi çağdaş sorunlar tek bir bilim dalının sınırları içine sığmaz. Bu nedenle farklı uzmanlık alanlarının birbirinin kavram dünyasını tanıyabildiği disiplinlerarası köprüler kurmak, bugünün dünyasını anlamanın ön koşulu hâline gelmiştir.';

const T16_MANTIK_17_20 =
  'Bir spor merkezinde Pazartesi, Çarşamba ve Cuma günlerinin her birinde Sabah ve Akşam olmak üzere ikişer ders yapılacaktır. Boks, Jimnastik, Kürek, Pilates, Yüzme ve Zumba derslerinin her biri haftada yalnızca bir kez verilecektir.\n' +
  'Ders programıyla ilgili şunlar bilinmektedir:\n' +
  '• Boks dersi Pazartesi günü, Zumba dersi ise Cuma günü yapılmaktadır.\n' +
  '• Pilates ve Kürek dersleri aynı gün yapılmaktadır.\n' +
  '• Yüzme ve Jimnastik dersleri farklı günlerin sabah seanslarında yapılmaktadır.\n' +
  '• Cuma gününün sabah seansında Jimnastik dersi yapılmaktadır.\n' +
  '• Pilates dersi akşam seansında yapılmamaktadır.';

const T17_PARCA_15_16 =
  'Atasözleri ve deyimler, bir toplumun yüzyıllar boyunca biriktirdiği yaşam deneyiminin en yoğun anlatım kalıplarıdır. İlk bakışta yalnızca öğüt veya benzetme gibi görünen bu sözler, aslında toplumun doğayla, emekle, adaletle ve insan ilişkileriyle kurduğu bağın kodlarını taşır. Sözlü kültürün yazılı kültür karşısında gerilediği dönemlerde bile bu kalıpların canlı kalması, günlük yaşamın somut durumlarına hızla uygulanabilmelerinden kaynaklanır. Dolayısıyla bir dilin deyim varlığını incelemek, o toplumun zihniyet tarihine açılan bir pencereden bakmak gibidir.';

const T17_MANTIK_17_20 =
  'Bir müzenin girişten itibaren 1’den 5’e kadar numaralandırılmış beş sergi salonunun her birinde Cam İşleri, Çini, Hat, Minyatür ve Sikke koleksiyonlarından yalnızca biri sergilenmektedir.\n' +
  'Salonların düzeniyle ilgili şunlar bilinmektedir:\n' +
  '• Sikke koleksiyonu 3. salondadır.\n' +
  '• Hat koleksiyonunun bulunduğu salon numarası, Çini koleksiyonunun bulunduğu salon numarasından küçüktür.\n' +
  '• Cam İşleri koleksiyonu, Minyatür koleksiyonundan hemen sonraki (bir büyük numaralı) salonda sergilenmektedir.\n' +
  '• 1. salonda Hat koleksiyonu sergilenmemektedir.\n' +
  '• Çini koleksiyonu 3. salondan sonraki salonlardan birinde sergilenmektedir.';

const T18_PARCA_15_16 =
  'Algoritmik karar alma sistemleri, kamu yönetiminden finans sektörüne kadar pek çok alanda insan hatasını azaltacağı ve işlemleri hızlandıracağı iddiasıyla yaygınlaşmaktadır. Oysa bu sistemlerin ürettiği sonuçlar, beslendikleri geçmiş verilerin içindeki görünmez önyargıları da devralabilir. Eğer karar sürecinin hangi ölçütlere dayandığı açıklanamıyor ve bireyler bu kararlara itiraz etme imkânı bulamıyorsa, teknik verimlilik adına hukuki hesap verebilirlikten ödün verilmiş olur. Yapay sistemlerin denetlenebilir kalması, çağdaş idare hukukunun en öncelikli sorunlarından biridir.';

const T18_MANTIK_17_20 =
  'K, L, M, N, P, R ve S adlı yedi koli; 1., 2. ve 3. sevkiyat araçlarına yüklenmiştir. Her koli yalnızca bir araca yüklenmiştir.\n' +
  'Yüklemeyle ilgili şunlar bilinmektedir:\n' +
  '• 1. araca 1, 2. araca 2, 3. araca ise 4 koli yüklenmiştir.\n' +
  '• K ve L aynı araca yüklenmiştir.\n' +
  '• M, 2. araca yüklenmiştir.\n' +
  '• N ve P farklı araçlara yüklenmiştir; ikisi de 1. araca yüklenmemiştir.\n' +
  '• R, 3. araca yüklenmemiştir.';

const T19_PARCA_15_16 =
  'İç göç yalnızca nüfusun bir coğrafyadan başka bir coğrafyaya fiziksel olarak yer değiştirmesi değildir; aynı zamanda alışkanlıkların, üretim ilişkilerinin ve komşuluk biçimlerinin yeniden müzakere edildiği karmaşık bir uyum sürecidir. Göç alan kentler, yeni gelenlerin yalnızca barınma ve iş taleplerini karşılamakla kalmayıp onları kentsel yurttaşlığın eşit özneleri hâline getirebildiği ölçüde toplumsal barışı güçlendirir. Aksi takdirde mekânsal ayrışma derinleşir ve aynı şehirde birbirine temas etmeden yaşayan paralel dünyalar ortaya çıkar.';

const T19_MANTIK_17_20 =
  'Bir şirkette çalışan üç kadın (Ayşe, Ceren, Ece) ile üç erkek (Bora, Doğan, Fatih); Finans, Hukuk ve İletişim departmanlarına atanacaktır. Her departmana bir kadın ve bir erkek atanmış olup her departmandaki iki kişiden biri Birim Sorumlusu, diğeri ise Uzman olarak görevlendirilmiştir.\n' +
  'Atamalarla ilgili şunlar bilinmektedir:\n' +
  '• Ayşe, Hukuk departmanında değildir ve Fatih ile aynı departmanda görev yapmaktadır.\n' +
  '• Ceren, Finans departmanında Birim Sorumlusu olarak atanmıştır.\n' +
  '• Doğan, İletişim departmanında değildir ve Ece ile aynı departmanda görev yapmamaktadır.\n' +
  '• İletişim departmanının Birim Sorumlusu erkek, Hukuk departmanının Birim Sorumlusu ise kadındır.';

const T20_PARCA_15_16 =
  'Otomasyonun üretim süreçlerindeki payı arttıkça, insan yaratıcılığının değerini yalnızca hız ve maliyet ölçütleriyle tanımlamak giderek daha yanıltıcı hâle gelmektedir. Bir yapay zekâ aracı saniyeler içinde yüzlerce taslak üretebilse de o taslaklardan hangisinin insani bir deneyime, etik bir soruya veya tarihsel bir bağlama dokunduğuna karar veren yine bilinçli özne olarak insandır. Bu yüzden gelecekte asıl fark, daha hızlı içerik üretenlerde değil, neyin neden söylenmeye değer olduğunu kavrayabilen eleştirel zihinlerde ortaya çıkacaktır.';

const T20_MANTIK_17_20 =
  'Kaan, Mert, Okan, Selim ve Tarık adlı beş atlet, katıldıkları bir koşuyu 1’den 5’e kadar farklı sıralarda bitirmişlerdir. Atletlerin formaları beyaz, kırmızı, mavi, sarı ve yeşil renklerdedir.\n' +
  'Yarış sonuçlarıyla ilgili şunlar bilinmektedir:\n' +
  '• Yarışı 1. sırada bitiren atlet mavi formalıdır ve adı Okan değildir.\n' +
  '• Kaan yarışı Tarık’tan hemen sonraki sırada bitirmiştir ve Kaan’ın forması kırmızıdır.\n' +
  '• Yeşil formalı atlet yarışı 4. sırada bitirmiştir.\n' +
  '• Selim’in forması beyazdır ve yarışı 2. sırada bitirmiştir.\n' +
  '• Tarık’ın forması sarı değildir.';

export const TURKCE_P16_20: AnayasaTestPack[] = [
  // =========================================================================
  // TEST 16
  // =========================================================================
  buildTurkcePack(
    16,
    'Türkçe Karma Deneme · Test 16',
    'Anlam derinliği, noktalama ve sözcük yapısı kuralları, disiplinlerarası bilim metni ve spor programı mantık soruları.',
    [
      qTurkce(
        16,
        1,
        'Orta',
        'Toplumsal kurumların krizlere karşı dirençli olabilmesi, yalnızca yazılı kuralların katılığına değil; bu kuralların beklenmedik durumlar karşısında ne ölçüde --- bildiğine ve çalışanlarca ne kadar --- bağlıdır.',
        [
          'esneye - benimsendiğine',
          'sertleşe - ertelendiğine',
          'gizlene - unutulduğuna',
          'darala - reddedildiğine',
          'dağıla - sorgulandığına',
        ],
        0,
        'Yalnızca katı kuralların yetmediği belirtildiğine göre krizlere direnç için kuralların "esneyebilmesi" ve çalışanlarca "benimsenmesi" anlam bütünlüğünü kurar.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        16,
        2,
        'Orta',
        'Yazarın anıları yalnızca kişisel bir iç döküş olarak okunmamalıdır; bu metinler aynı zamanda bir dönemin kültürel atmosferini ve gündelik gerilimlerini --- son derece kıymetli --- niteliğindedir.',
        [
          'yansıtan - tanıklıklar',
          'örten - kurgular',
          'sınırlayan - tahminler',
          'küçümseyen - özetler',
          'eriten - söylentiler',
        ],
        0,
        'Anıların bir dönemin atmosferini "yansıtan" kıymetli "tanıklıklar" olması bağlamla doğrudan örtüşür.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        16,
        3,
        'İleri',
        'Sosyolog, "büyük kentlerde iletişim kanalları çoğaldıkça insanlar arasındaki görünmez cam duvarlar da kalınlaşıyor" diyerek modern yaşamın çelişkisine dikkat çekti.\nBu cümledeki "görünmez cam duvarların kalınlaşması" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'İnsanların fiziksel ve dijital yakınlığına rağmen duygusal ve toplumsal mesafenin artması',
          'Kent mimarisinde şeffaf ve modern yapı malzemelerinin daha sık kullanılması',
          'İletişim teknolojilerinin maliyetlerinin dar gelirli kesimler için yükselmesi',
          'Resmî kurumların bilgi edinme başvurularını yazılı ortama taşıması',
          'Farklı kuşaklar arasında ortak dil kullanımının tamamen ortadan kalkması',
        ],
        0,
        'Cam duvar bir yandan karşıdakini görmeyi (iletişim kanallarını), diğer yandan temas edememeyi simgeler; kalınlaşması ise fiziksel yakınlığa rağmen toplumsal mesafenin büyümesini ifade eder.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        16,
        4,
        'Orta',
        'Bilgiye ulaşmak için harcanan çaba azaldıkça, o bilginin doğruluğunu sınamaya yönelik eleştirel dikkat de zayıflama eğilimi gösterir.\nBu cümleden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?',
        [
          'Bilgiye erişimin kolaylaşması, bilginin güvenilirliğini denetleme alışkanlığında gevşemeye yol açabilir.',
          'Zor ulaşılan her bilgi kaynağı, bilimsel açıdan kesinlikle doğru veriler içerir.',
          'Eleştirel düşünce yalnızca basılı ansiklopediler üzerinden geliştirilebilir.',
          'Bilgiye hızlı erişim sağlandığında toplumsal tartışmaların tamamı sona erer.',
          'Bilginin doğruluğunu sınamak yalnızca akademik araştırmacıların görevidir.',
        ],
        0,
        'Cümle erişim çabasının azalmasıyla eleştirel denetimin zayıflama eğilimi arasındaki koşutluğu belirtir; ilk seçenek bu yargıyı birebir karşılar.',
        'Cümlede Anlam · Kesin Çıkarım'
      ),
      qTurkce(
        16,
        5,
        'Orta',
        '(I) Tarımsal üretimde tek tip tohum kullanımının yaygınlaşması kısa vadede verim artışı sağlayabilir. (II) Ancak genetik çeşitliliğin daralması, tarlaları yeni bitki hastalıklarına ve ani iklim dalgalanmalarına karşı savunmasız bırakır. (III) Bu nedenle yerel tohumların korunması yalnızca nostaljik bir kültür mirası meselesi değildir. (IV) Tam tersine gıda güvenliğini uzun vadede ayakta tutan stratejik bir zorunluluktur. (V) Nitekim yalnızca yüksek verimli tek bir tohum çeşidine bağlanmak, tarımsal riskleri tamamen ortadan kaldırır.\nBu parçadaki numaralanmış cümlelerden hangisi parçanın ana düşüncesiyle çelişmektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler tek tip tohuma bağlanmanın genetik çeşitliliği azaltıp risk doğurduğunu savunurken V. cümle bunun riskleri ortadan kaldırdığını söyleyerek parçayla çelişmektedir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        16,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde noktalama yanlışı vardır?',
        [
          'Toplantı salonuna girerken dosyalarını masanın üzerine bıraktı ve üyelere selam verdi.',
          'Araştırmacılar arşivdeki belgeleri tek tek inceleyip, dönemin iktisadi koşullarına ilişkin yeni bulgulara ulaştılar.',
          'Bu çalışmada iki temel ölçüt esas alındı: tutarlılık ve doğrulanabilirlik.',
          'Yazarın son denemesi, hem üslup zenginliği hem de düşünsel derinliğiyle öne çıkıyor.',
          'Eğer yarınki oturuma yetişemezsek görüşlerimizi yazılı olarak komisyona iletiriz.',
        ],
        1,
        'Cümlede tek bir zarf-fiil eki ("inceleyip") kullanıldığı için ondan sonra virgül konması noktalama kurallarına göre yanlıştır.',
        'Noktalama İşaretleri · Zarf-Fiilden Sonra Virgül'
      ),
      qTurkce(
        16,
        7,
        'Orta',
        'Aşağıdaki cümlelerin hangisinin yüklemi yapıca birleşik bir fiildir?',
        [
          'Bu karmaşık sorunun çözümüne yönelik kapsamlı raporu iki günde yazıverdi.',
          'Komisyon başkanı, sunulan taslak metni satır satır dikkatle okudu.',
          'Uzmanlar, sahadan toplanan verileri karşılaştırmalı olarak değerlendirdi.',
          'Yönetim kurulu, aldığı yeni kararı çalışanlarla öğleden sonra paylaştı.',
          'Arşiv görevlisi, eski evrakları tarih sırasına göre yeniden düzenledi.',
        ],
        0,
        '"yazıverdi" fiili "yazmak" ve "vermek" eylemlerinin birleşmesiyle oluşmuş tezlik (kurallı birleşik) fiilidir. Diğer seçeneklerdeki yüklemler basit ("okudu") veya türemiş ("değerlendirdi", "paylaştı", "düzenledi") fiillerdir.',
        'Dil Bilgisi · Fiilde Yapı'
      ),
      qTurkce(
        16,
        8,
        'İleri',
        '(I) Bir kentin toplu taşıma ağının başarısı yalnızca araç filosunun yeniliğiyle ölçülemez. (II) Farklı ulaşım türlerinin birbirine kesintisiz biçimde eklemlenebilmesi, yolcuların aktarma sürelerini kısaltan belirleyici unsurdur. (III) Şehir merkezlerindeki açık hava sergileri, yılın her döneminde sanatseverlerin yoğun ilgisini çekmektedir. (IV) Durak bilgilendirmelerinin anlaşılır olması ve erişilebilirlik standartlarının gözetilmesi de kullanımı teşvik eder. (V) Tüm bu unsurlar bir araya geldiğinde bireysel araç bağımlılığı kendiliğinden azalır.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        2,
        'Parça toplu taşıma ağının başarısını belirleyen ulaşım unsurlarını ele alırken III. cümlede şehir merkezlerindeki açık hava sergilerinden söz edilerek akış bozulmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        16,
        9,
        'İleri',
        '(I) Psikoloji araştırmaları, insanların karar verirken yalnızca nesnel olasılık hesaplarına göre hareket etmediğini ortaya koymuştur. (II) Bu durumda kişi, aynı ekonomik değere sahip iki sonuçtan kazanç olarak sunulanı değil, kayıp riskini öne çıkaranı reddetmeye daha eğilimli olur. (III) Özellikle kayıp korkusu, çoğu zaman eşit büyüklükteki bir kazanç beklentisinden daha güçlü bir davranışsal etki yaratır. (IV) Örneğin aynı tıbbi işlemin "yüzde doksan başarı" yerine "yüzde on başarısızlık" biçiminde ifade edilmesi tercihleri belirgin biçimde değiştirebilir. (V) Dolayısıyla bilginin sunulma çerçevesi, karar vericinin rasyonel değerlendirmesini doğrudan yönlendirir.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'II ve IV', 'IV ve V'],
        1,
        'I. cümleden sonra kayıp korkusunun kazanç beklentisinden daha güçlü olduğunu tanıtan III. cümle gelmeli, ardından "Bu durumda..." diyerek davranışı açıklayan II. cümle sıralanmalıdır. Böylece II ve III yer değiştirdiğinde akış düzelir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        16,
        10,
        'Orta',
        'Tarih yazımında yalnızca kazananların ve iktidar merkezlerinin bıraktığı resmî kayıtlara yaslanmak, geçmişin bütününü kavramak için yeterli değildir. Çünkü resmî belgeler çoğunlukla düzenin sürdürülmesini amaçlayan seçici bir dille kaleme alınır. ---. Bu sayede sıradan insanların yaşantıları, yerel direniş biçimleri ve gündelik hayatın sessiz ayrıntıları da görünür hâle gelir.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Bu yüzden tarihçinin şer’iye sicilleri, mektuplar, günlükler ve halk anlatıları gibi ikincil kaynaklara da yönelmesi gerekir.',
          'Dolayısıyla tarihî olayların yalnızca siyasi antlaşmalar üzerinden kronolojik sıralanması en sağlıklı yöntemdir.',
          'Bu nedenle geçmiş yüzyıllara ait hiçbir resmî yazışma günümüz araştırmacıları için güvenilir sayılmaz.',
          'Nitekim arkeolojik kazılar yalnızca tarih öncesi dönemlerin aydınlatılmasında işlevsel kabul edilir.',
          'Ancak farklı dillerde yazılmış belgelerin çevrilmesi tarihî gerçekliğin tarafsızlığını her zaman zedeler.',
        ],
        0,
        'Boşluktan önce resmî kayıtların yetersizliği belirtilmiş, boşluktan sonra "Bu sayede sıradan insanların yaşantıları..." denmiştir; dolayısıyla ikincil/sivil kaynaklara yönelme gereğini vurgulayan ilk seçenek akışı tamamlar.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        16,
        11,
        'Orta',
        'Bir dilde yeni bilimsel kavramlara karşılık üretirken yalnızca sözcüğün ses uyumuna bakmak yetmez; o terimin kavram ailesiyle kurduğu anlamsal bağ da gözetilmelidir. Aksi takdirde kulağa hoş gelen ama tanımladığı olgunun içeriğini yansıtmayan yapay kelimeler ortaya çıkar. Yaşayan bir terim, hem dilin yapı kurallarına yaslanmalı hem de kullanıldığı bilim alanındaki düşünceyi berraklaştırmalıdır.\nBu parçadan aşağıdaki yargıların hangisi çıkarılabilir?',
        [
          'Bilim terimi türetmede biçimsel ses uyumu kadar kavramın anlam alanını karşılama gücü de önemlidir.',
          'Yabancı kökenli bütün bilimsel terimlerin hiçbir karşılık aranmadan olduğu gibi bırakılması gerekir.',
          'Dilin yapı kurallarına uygun türetilen her sözcük, toplum tarafından kısa sürede benimsenir.',
          'Günlük konuşma dilindeki sözcükler hiçbir biçimde bilimsel kavram olarak kullanılamaz.',
          'Terim üretme çalışmaları yalnızca edebiyatçıların sorumluluğunda yürütülmelidir.',
        ],
        0,
        'Parça terim üretiminde ses uyumunun tek başına yetmeyeceğini, anlam bağı ve düşünceyi berraklaştırma işlevinin de gözetilmesi gerektiğini ifade eder.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        16,
        12,
        'Orta',
        'Etkili bir eleştiri kültürüne sahip olmayan toplumlarda fikirler, tartışma yoluyla olgunlaşmak yerine iki uçlu bir onay veya reddetme sarmalına sıkışır. Karşıt görüşe yalnızca hata bulmak amacıyla yaklaşan tartışmacı, karşı tarafın haklı olabileceği noktaları görmezden gelir. Oysa gerçek entelektüel tartışma, bir tarafın ötekini susturduğu bir arena değil, her iki tarafın da kendi kör noktalarını fark ettiği ortak bir arayıştır.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Sağlıklı eleştiri ortamı bulunmadığında düşünceler kutuplaşma eğilimi gösterir.',
          'Önyargılı tartışma biçimi, karşı görüşteki geçerli noktaların görülmesini engeller.',
          'Nitelikli tartışma, katılımcıların kendi eksiklerini görmesine imkân tanır.',
          'Eleştiri kültürü, fikirlerin gelişip derinleşmesine katkı sunar.',
          'Toplumsal kutuplaşmayı önlemenin tek yolu ortak fikir tartışmalarını sınırlandırmaktır.',
        ],
        4,
        'Parça tartışmayı savunur; fikir tartışmalarını sınırlandırmanın tek yol olduğuna dair hiçbir ifade yoktur.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        16,
        13,
        'İleri',
        'Birçok yeni şehir planında "akıllı kent" etiketi, yalnızca sokaklara yerleştirilen sensörlerin ve dijital panoların sayısıyla ölçülen bir vitrin gösterisine dönüştürülmektedir. Oysa yurttaşın karar alma süreçlerine katılımını artırmayan, veri güvenliğini sağlamayan ve dezavantajlı grupların kentsel hizmetlere erişimini kolaylaştırmayan teknolojik yatırımlar, kenti daha yaşanabilir değil yalnızca daha karmaşık kılar. Gerçek akıllı kent, teknolojinin kendisini değil insan onurunu ve kamusal yararı merkeze alır.\nBu parçada eleştirilen yaklaşım aşağıdakilerden hangisidir?',
        [
          'Kentsel gelişimi toplumsal fayda yerine yalnızca dijital donanım sayısıyla ölçmek',
          'Kent yönetiminde çevre dostu ulaşım projelerine öncelik vermek',
          'Veri güvenliği standartlarını uluslararası ölçütlere göre düzenlemek',
          'Yurttaşların belediye kararlarına katılımını kolaylaştıran uygulamalar geliştirmek',
          'Yaşlı ve engelli bireyler için kamusal alanları yeniden düzenlemek',
        ],
        0,
        'Parça akıllı kent kavramının kamusal yarar ve katılımı dışlayıp yalnızca sensör ve dijital pano sayısıyla ölçülen bir vitrine indirgenmesini eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        16,
        14,
        'Orta',
        'İyi kurgulanmış bir öyküde yazar, okuyucuya karakterin bütün duygularını sıfatlarla uzun uzun anlatmaz; bunun yerine o duyguyu doğuran küçük bir davranışı, yarım kalmış bir cümleyi ya da bir bakışı gösterir. Okuyucu, verilen bu somut ipuçlarını kendi zihninde tamamladığında anlatılan sahneye çok daha güçlü biçimde inanır. Anlatıda boşluk bırakmak, eksiklik değil okuyucuya duyulan güvenin bir işaretidir.\nBu parçada savunulan temel görüş aşağıdakilerden hangisidir?',
        [
          'Öyküde duyguları doğrudan açıklamak yerine sezdirmek, okurun metinle kurduğu bağı güçlendirir.',
          'Kısa öykülerde karakterlerin iç dünyasına hiç yer verilmemesi anlatımı güçlendirir.',
          'Okuyucunun hayal gücüne alan bırakılan metinlerde olay örgüsü her zaman kopuk kalır.',
          'Uzun betimlemeler kullanmayan yazarlar edebî derinliğe ulaşmakta zorlanır.',
          'Öykü türünün başarısı yalnızca şaşırtıcı bir son cümleyle belirlenir.',
        ],
        0,
        'Parça duyguları sıfatlarla doğrudan anlatmak yerine somut davranışlarla sezdirmenin ve okura tamamlama alanı bırakmanın inandırıcılığı artırdığını savunur.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        16,
        15,
        'Orta',
        `${T16_PARCA_15_16}\nBu parçada modern bilimdeki aşırı uzmanlaşmanın doğurduğu sorun olarak aşağıdakilerden hangisi gösterilmiştir?`,
        [
          'Disiplinler arası ortak dilin zayıflaması ve bütüncül kavrayışın aşınması',
          'Bilimsel dergilerde yayımlanan makale sayısının hızla düşmesi',
          'Araştırmacıların teknik bilgi düzeylerinin giderek yüzeyselleşmesi',
          'Eğitim kurumlarının temel bilimler alanındaki yatırımlarını durdurması',
          'Toplumsal sorunların laboratuvar deneylerinden tamamen bağımsız incelenmesi',
        ],
        0,
        'İkinci cümlede uzmanlaşma sonucu disiplinler arasındaki ortak dil zayıfladığında bütünü görme becerisinin aşındığı belirtilmiştir.',
        'Bağlı Paragraf · Ana Düşünce'
      ),
      qTurkce(
        16,
        16,
        'İleri',
        `${T16_PARCA_15_16}\nBu parçaya göre iklim krizi veya dijital etik gibi meselelerin disiplinlerarası bir yaklaşım gerektirmesinin nedeni aşağıdakilerden hangisidir?`,
        [
          'Bu sorunların tek bir bilim dalının sınırları içinde açıklanamayacak kadar çok boyutlu olması',
          'Farklı bilim dallarının aynı laboratuvar ekipmanlarını kullanmak zorunda kalması',
          'Çağdaş sorunların yalnızca mühendislik hesaplamalarıyla çözülebilmesi',
          'Uzmanlık alanlarının tarihsel süreç içinde giderek sayıca azalması',
          'Akademik araştırmaların yalnızca devlet kurumlarınca finanse edilmesi',
        ],
        0,
        'Üçüncü cümlede söz konusu çağdaş sorunların tek bir bilim dalının sınırları içine sığmadığı açıkça ifade edilmektedir.',
        'Bağlı Paragraf · Neden-Sonuç'
      ),
      qTurkce(
        16,
        17,
        'Orta',
        `${T16_MANTIK_17_20}\nBu bilgilere göre Çarşamba günü yapılan dersler ve seansları aşağıdakilerden hangisidir?`,
        [
          'Sabah: Pilates – Akşam: Kürek',
          'Sabah: Yüzme – Akşam: Boks',
          'Sabah: Jimnastik – Akşam: Zumba',
          'Sabah: Kürek – Akşam: Pilates',
          'Sabah: Boks – Akşam: Yüzme',
        ],
        0,
        'Cuma sabahı Jimnastik, Cuma akşamı Zumba’dır. Boks Pazartesi günü olduğundan aynı gün yapılan Pilates ve Kürek yalnızca Çarşamba gününe yerleşir. Pilates akşam seansında olmadığına göre Çarşamba sabahı Pilates, akşamı Kürek yapılır.',
        'Sözel Mantık · Gün ve Seans Eşleştirme'
      ),
      qTurkce(
        16,
        18,
        'Orta',
        `${T16_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'Pazartesi günü sabah seansında Yüzme dersi yapılmaktadır.',
          'Pazartesi günü akşam seansında Boks dersi yapılmaktadır.',
          'Cuma günü akşam seansında Zumba dersi yapılmaktadır.',
          'Çarşamba günü akşam seansında Kürek dersi yapılmaktadır.',
          'Pazartesi günü akşam seansında Kürek dersi yapılmaktadır.',
        ],
        4,
        'Kürek dersi Pilates ile aynı gün (Çarşamba) ve akşam seansındadır; Pazartesi günü ise Yüzme (Sabah) ve Boks (Akşam) dersleri yapılır.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        16,
        19,
        'İleri',
        `${T16_MANTIK_17_20}\nBu bilgilere göre Pazartesi ve Cuma günlerinin akşam seanslarında yapılan dersler sırasıyla aşağıdakilerden hangisidir?`,
        [
          'Boks – Zumba',
          'Yüzme – Jimnastik',
          'Kürek – Zumba',
          'Boks – Kürek',
          'Pilates – Boks',
        ],
        0,
        'Pazartesi sabahı Yüzme olduğu için Boks Pazartesi akşamındadır; Cuma sabahı Jimnastik olduğu için Zumba Cuma akşamındadır.',
        'Sözel Mantık · Eşleştirme'
      ),
      qTurkce(
        16,
        20,
        'İleri',
        `${T16_MANTIK_17_20}\nBu bilgilere göre sabah seansında yapılan dersler aşağıdakilerin hangisinde birlikte verilmiştir?`,
        [
          'Yüzme, Pilates, Jimnastik',
          'Boks, Pilates, Zumba',
          'Yüzme, Kürek, Jimnastik',
          'Boks, Kürek, Jimnastik',
          'Yüzme, Pilates, Zumba',
        ],
        0,
        'Pazartesi Sabah = Yüzme, Çarşamba Sabah = Pilates, Cuma Sabah = Jimnastik olmak üzere sabah seansındaki üç ders Yüzme, Pilates ve Jimnastiktir.',
        'Sözel Mantık · Küme Çıkarımı'
      ),
    ]
  ),

  // =========================================================================
  // TEST 17
  // =========================================================================
  buildTurkcePack(
    17,
    'Türkçe Karma Deneme · Test 17',
    'Yazım ve tamlama kuralları, cümle analizleri, atasözleri metni ve müze salonları mantık soruları.',
    [
      qTurkce(
        17,
        1,
        'Orta',
        'Kriz anlarında alınan aceleci kararlar, kısa vadede durumu kontrol altına almış gibi --- de uzun vadede kurumsal hafızada onarılması güç --- bırakabilir.',
        [
          'gösterse - yaralar',
          'düşünse - izlenimler',
          'hazırlasa - beklentiler',
          'saklasa - kazanımlar',
          'büyütse - çözümler',
        ],
        0,
        'Aceleci kararların kısa vadede kontrol sağlamış gibi "gösterse" de uzun vadede onarılması güç "yaralar" bırakması karşıtlık ilişkisiyle tam uyumludur.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        17,
        2,
        'Orta',
        'Sanatçının son dönem eserlerinde biçimsel gösterişten bilinçli olarak ---; buna karşılık her fırça darbesine yoğun bir anlam ve duygu yükü --- gözlenir.',
        [
          'uzaklaştığı - sığdırdığı',
          'yararlandığı - gizlediği',
          'esinlendirdiği - dağıttığı',
          'beslendiği - ertelediği',
          'etkilendiği - kopardığı',
        ],
        0,
        '"buna karşılık" bağlacı ilk bölümde biçimsel gösterişten "uzaklaştığı", ikinci bölümde ise yoğun anlam "sığdırdığı" ifadesini gerektirir.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        17,
        3,
        'İleri',
        'Eleştirmen, genç romancının kitabını "büyük bir orkestra gürültüsü çıkarıp tek bir akılda kalıcı melodi bırakamayan bir konser" sözleriyle değerlendirdi.\nBu benzetmeyle eserin hangi yönü eleştirilmektedir?',
        [
          'Gösterişli anlatım ve kalabalık kurguya rağmen okurda kalıcı bir etki uyandırmaması',
          'Tarihî olayları müzik terminolojisiyle açıklayarak anlatımı güçleştirmesi',
          'Çok kısa bölümlerden oluştuğu için karakter gelişimini yarım bırakması',
          'Olay örgüsünü yalnızca tek bir mekân ve zaman dilimiyle sınırlandırması',
          'Yabancı yazarların üslup özelliklerini doğrudan taklit etmesi',
        ],
        0,
        'Büyük orkestra gürültüsü gösterişli ve kalabalık anlatımı, akılda kalıcı melodi bırakamamak ise kalıcı bir anlam/izlenim üretememeyi ifade eder.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        17,
        4,
        'İleri',
        '(I) Arşiv belgeleri, geçmişte yaşamış toplumların idari ve ekonomik düzenini anlamak için vazgeçilmez birincil kaynaklardır. (II) Ancak bu belgelerin yalnızca resmî düzeni yansıtan doğası nedeniyle sosyolojik çıkarımların edebî metinler ve seyahatnamelerle desteklenmesi gerekir.\nBu iki cümlede ifade edilenlerin anlamca en doğru biçimde birleştirilmiş hâli aşağıdakilerden hangisidir?',
        [
          'Geçmişin idari ve iktisadi yapısını kavramada temel birincil kaynak olan arşiv belgeleri, yalnızca resmî perspektifi yansıttıkları için toplumsal çözümlemelerde edebî metinler ve seyahatnamelerle tamamlanmalıdır.',
          'Edebî metinler ve seyahatnameler, arşiv belgelerinin güvenilirliğini tamamen ortadan kaldırdığı için tek birincil kaynak kabul edilmelidir.',
          'Arşiv belgelerinin yalnızca ekonomik verileri içermesi nedeniyle geçmişin idari düzenini anlamak hiçbir biçimde mümkün değildir.',
          'Resmî düzeni yansıtan seyahatnameler, idari ve ekonomik tarihi incelerken arşiv belgelerinin yerini almaktadır.',
          'Tarih araştırmalarında sosyolojik çıkarım yapabilmek için yalnızca edebî metinlerin kronolojik sıralaması esas alınır.',
        ],
        0,
        'İlk seçenek arşiv belgelerinin birincil önemini, yalnızca resmî düzeni yansıtma sınırını ve seyahatname-edebî metin desteği gereğini eksiksiz birleştirir.',
        'Cümlede Anlam · Cümle Birleştirme'
      ),
      qTurkce(
        17,
        5,
        'Orta',
        '(I) Kentlerin hızla büyümesi, konut ve ulaşım taleplerinin yanı sıra kamusal yeşil alan ihtiyacını da artırır. (II) Ne var ki arsa değerlerinin yükseldiği merkezî bölgelerde yeşil alanlar çoğu zaman ilk gözden çıkarılan unsurlar olur. (III) Park ve koruların yerini yoğun betonlaşmanın alması ise şehir sakinlerinin yalnızca doğayla bağını değil, ortak kamusal yaşam alışkanlıklarını da zedeler. (IV) Böylece estetik ve ekolojik kayıplar doğrudan toplumsal bir yalıtılmışlık duygusuna eşlik eder. (V) Nitekim büyük kentlerde yeşil alanların daralması, mahalle dayanışmasını belirgin biçimde güçlendirmektedir.\nBu parçadaki numaralanmış cümlelerden hangisi anlam akışı bakımından parçadaki diğer yargılarla bağdaşmamaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'III ve IV. cümleler yeşil alan kaybının ortak kamusal yaşamı zedeleyip yalıtılmışlık yarattığını belirtirken V. cümle bunun mahalle dayanışmasını güçlendirdiğini öne sürerek anlamla çelişir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        17,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?',
        [
          'Yayımlanan yeni genelge hakkında TBMM’de komisyon toplantıları düzenlendi.',
          'Projenin ilk aşamasına 15 mayıs 2024 tarihinde resmî törenle başlanacak.',
          'TÜBİTAK’ın desteklediği bu araştırma üç farklı üniversitede eş zamanlı yürütülüyor.',
          'Konferansın açılış konuşması Rektörlük Konferans Salonu’nda yapılacak.',
          'Toplantıdaki önerilerin pek çoğu, ikinci oturumda ayrıntılı biçimde tartışıldı.',
        ],
        1,
        'Belirli bir tarih bildiren ay ve gün adları büyük harfle başlar ("15 Mayıs 2024" biçiminde yazılmalıdır).',
        'Yazım Kuralları · Tarihlerin Yazımı'
      ),
      qTurkce(
        17,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde tamlama yanlışından kaynaklanan bir anlatım bozukluğu vardır?',
        [
          'Yeni düzenleme hem kamu hem de özel sektör çalışanlarının özlük haklarını kapsıyor.',
          'Arşivdeki bütün dosyalar incelendikten sonra yeni raflara düzenli biçimde yerleştirildi.',
          'Sempozyum boyunca sunulan bildiriler, yıl sonunda derlenerek kitap hâline getirilecek.',
          'Heyet üyeleri, ilçe merkezindeki incelemelerini öğle saatlerine doğru tamamladı.',
          'Bölgesel kalkınma projeleri, yerel yönetimlerin teknik kapasitesini güçlendirmeyi hedefliyor.',
        ],
        0,
        '"kamu ve özel sektör çalışanları" ifadesinde "kamu sektörü çalışanları ve özel sektör çalışanları" denmesi gerekirken "kamu" sözcüğü "sektör çalışanları" tamlananına bağlandığı için tamlama yanlışı oluşmuştur.',
        'Anlatım Bozukluğu · Tamlama Yanlışı'
      ),
      qTurkce(
        17,
        8,
        'İleri',
        '(I) Belgesel fotoğrafçılık, gördüğü gerçeği yalnızca teknik açıdan kusursuz bir kareye hapsetmek değildir. (II) Fotoğrafçı, kadrajın içine neyi aldığı kadar neyi dışarıda bıraktığıyla da bir anlam ve tanıklık kurar. (III) Çekim yapılan mekânın tarihsel ve toplumsal arka planını bilmek, o karenin kuru bir görselin ötesine geçmesini sağlar. (IV) Fotoğraf makinelerinde kullanılan optik lenslerin üretim maliyetleri, uluslararası hammadde fiyatlarına bağlı olarak değişmektedir. (V) Bu yüzden güçlü bir belgesel kare, teknik donanımdan önce fotoğrafçının dünyaya bakışındaki duyarlılığın ürünüdür.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        3,
        'Parça belgesel fotoğrafçılığın anlamsal ve düşünsel boyutunu ele alırken IV. cümle lenslerin üretim maliyetlerine ve hammadde fiyatlarına geçerek konu bütünlüğünü bozmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        17,
        9,
        'İleri',
        '(I) Sözlü destanlar, yazının yaygın olmadığı dönemlerde toplumların ortak hafızasını kuşaktan kuşağa aktaran temel taşıyıcılardır. (II) Bu destanlarda olaylar ölçülü ve ezgili bir dille kurgulandığı için anlatıcıların uzun metinleri hafızada tutması kolaylaşırdı. (III) Böylece her dinleyişte pekişen ortak değerler ve kahramanlık anlatıları, toplumsal kimliğin devamlılığını sağlardı. (IV) Günümüzde bu kadim anlatılar yalnızca edebiyat tarihinin değil, antropoloji ve halk biliminin de başlıca inceleme konuları arasındadır. (V) Üstelik müzik aletleri eşliğinde yapılan icralar, anlatının duygusal etkisini daha da artırırdı.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'II ve IV', 'IV ve V'],
        4,
        'II. cümlede ezgili anlatımın ezberi kolaylaştırması söylendikten sonra V. cümledeki "Üstelik müzik aletleri eşliğinde yapılan icralar..." ifadesi gelmeli, ardından "Böylece..." ve son olarak günümüze bağlanan IV. cümle gelmelidir; ya da III ile IV’ün konumu sabit tutulacaksa IV ile V yer değiştirdiğinde "III -> V -> IV" değil, "I -> II -> V -> III -> IV" olur mu? Hayır, yalnız iki cümle değişecekse: IV ve V değiştiğinde I -> II -> III ("Böylece... toplumsal kimliğin devamlılığını sağlardı.") -> V ("Üstelik müzik aletleri eşliğinde yapılan icralar...") -> IV ("Günümüzde bu kadim anlatılar..."). Görüldüğü gibi icra geçmişte kalırken V, III’ün ardından geçmiş zaman icra anlatımını sürdürür ve IV günümüze geçerek kapanışı yapar; yani IV ve V yer değiştirmelidir!',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        17,
        10,
        'Orta',
        'İyi bir harita, yeryüzündeki her taşı, ağacı ve patikayı birebir göstermeye çalışmaz; tam tersine belirli bir amaca göre nelerin öne çıkarılıp nelerin dışarıda bırakılacağını seçer. Eğer bir harita her ayrıntıyı gerçek boyutuyla taşımaya kalksaydı, kullanışlı bir yol gösterici olmaktan çıkıp kâğıt üzerinde yeniden üretilmiş karmaşık bir gerçekliğe dönüşürdü. ---. Bu özellik, bilimsel modellerden edebî anlatılara kadar bütün temsiller için geçerlidir.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Dolayısıyla anlamlı bir temsil oluşturmanın gücü, her şeyi aktarmaktan değil yerinde eleme ve sadeleştirme yapmaktan gelir.',
          'Bu yüzden coğrafi haritaların yalnızca askerî planlama amacıyla hazırlanması bilimsel açıdan daha doğrudur.',
          'Sonuçta sayısal harita teknolojileri, geleneksel kâğıt haritaların bütün eksiklerini tamamen gidermiştir.',
          'Buna karşılık edebî eserlerde ayrıntıların ayıklanması, metnin estetik değerini her zaman azaltır.',
          'Nitekim gerçek boyutlu çizimler yapıldığında yön bulma süresi diğer yöntemlere göre kısalmaktadır.',
        ],
        0,
        'Boşluktan önce ayrıntı seçimi ve sadeleştirmenin haritayı kullanışlı kıldığı anlatılmış, ardından "Bu özellik... bütün temsiller için geçerlidir" denmiştir; ilk seçenek tam köprü kurar.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        17,
        11,
        'Orta',
        'Ekonomik veriler yalnızca geçmişte ne olduğunu gösteren soğuk tablolar değildir; doğru sorularla okunduğunda toplumsal kırılganlıkların nerede biriktiğini de işaret eder. Örneğin genel işsizlik oranının sabit kaldığı bir dönemde genç işsizliğinin hızla artması, ortalama değerlerin ardındaki derinleşen bir yapısal soruna dikkat çeker. Bu nedenle politika yapıcılar, tekil ortalamalara bakarak rahatlamak yerine verilerin alt kırılımlarını dikkatle izlemelidir.\nBu parçada asıl vurgulanmak istenen aşağıdakilerden hangisidir?',
        [
          'Genel ortalamalar yerine alt kırılımlara odaklanmak, gizli kalan toplumsal sorunları görmeyi sağlar.',
          'Ekonomik göstergelerin tamamı yalnızca genç nüfusun istihdam oranına göre hesaplanmalıdır.',
          'İstatistiksel veriler toplumsal politikaların belirlenmesinde güvenilir bir ölçüt olamaz.',
          'İşsizlik oranlarındaki dalgalanmalar her zaman geçici mevsimsel etkilerden kaynaklanır.',
          'Ekonomik analizlerde sayısal verilerin yerini tamamen nitel gözlemler almalıdır.',
        ],
        0,
        'Parça genel ortalamaların altındaki yapısal sorunları görebilmek için verilerin alt kırılımlarının incelenmesi gerektiğini vurgular.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        17,
        12,
        'Orta',
        'Kütüphaneler yalnızca kitapların ödünç alınıp verildiği sessiz depolar değildir; demokratik bir toplumda bilgiye eşit erişimin güvencesi olan kamusal alanlardır. Maddi imkânı ne olursa olsun her yurttaşın aynı kaynaklara, çalışma ortamlarına ve kültürel etkinliklere ulaşabildiği bir kütüphane, toplumsal fırsat eşitliğini somut biçimde destekler. Dijital çağda bilgi kaynaklarının biçimi değişse de nitelikli bilgiyi ücretsiz ve tarafsız biçimde sunan bu kamusal işlev önemini korumaktadır.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Kütüphanelerin toplumsal fırsat eşitliğine somut katkı sunduğuna',
          'Ekonomik durumu farklı bireylerin aynı bilgi kaynaklarına erişebildiğine',
          'Teknolojik dönüşümlere rağmen kütüphanelerin kamusal değerini sürdürdüğüne',
          'Kütüphanelerin kitap saklamanın ötesinde toplumsal bir işlev taşıdığına',
          'Dijital kaynakların yaygınlaşmasıyla basılı kütüphanelerin gereksiz hâle geldiğine',
        ],
        4,
        'Son cümle dijital çağda da kütüphanelerin kamusal işlevinin önemini koruduğunu belirtmektedir; gereksiz hâle geldiği yargısına ulaşılamaz.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        17,
        13,
        'İleri',
        'Günümüz eğitim tartışmalarında sıkça rastlanan bir yanılgı, öğretim sürecini yalnızca sınav başarısını yükseltmeye yönelik teknik bir hazırlık programına indirgemektir. Bu yaklaşımla öğrencilere soru kalıplarını hızlı çözme alışkanlığı kazandırılsa da metin anlama, neden-sonuç ilişkisi kurma ve bağımsız yargıya varma yetileri geri planda kalır. Oysa eğitim, yalnızca kısa vadeli bir eleme sınavını aşma aracı değil, insanın dünyayla bilinçli bir ilişki kurma sürecidir.\nBu parçada eleştirilen eğitim anlayışı aşağıdakilerden hangisidir?',
        [
          'Eğitimi düşünsel gelişimden koparıp yalnızca sınav tekniği odaklı bir hazırlığa daraltmak',
          'Öğrencilerin okuma alışkanlıklarını geliştirmek için farklı metin türlerinden yararlanmak',
          'Ölçme ve değerlendirme yöntemlerini yıl içine yayarak çeşitlendirmek',
          'Neden-sonuç ilişkilerine dayalı tartışma etkinliklerine derslerde yer vermek',
          'Sınav sistemlerinin fırsat eşitliğini güçlendirecek biçimde düzenlenmesini istemek',
        ],
        0,
        'Parça öğretim sürecinin eleştirel düşünce ve kavrama yetilerini ihmal edip yalnızca sınav kalıplarına odaklanmasını eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        17,
        14,
        'Orta',
        'Bir yapının veya kentin tarihî değerini belirleyen tek ölçüt, inşa edildiği dönemin gösterişli süslemeleri değildir. Bazen sade bir ahşap ev veya taş bir köprü, dönemin yapım teknolojisiyle yerel malzemesinin en akılcı uyumunu sergilediği için büyük bir mimari miras sayılır. Koruma bilinci, görkemli olanı yüceltirken mütevazı ama özgün olanı gözden kaçırmamayı gerektirir.\nBu parçadan aşağıdaki yargıların hangisi çıkarılabilir?',
        [
          'Sade yapılar da taşıdıkları yerel uyum ve özgünlük bakımından önemli mimari miras değeri taşıyabilir.',
          'Tarihî köprülerin tamamı ahşap evlere kıyasla daha yüksek mühendislik kalitesine sahiptir.',
          'Süslemesiz binaların koruma altına alınması kentsel estetiği olumsuz yönde etkiler.',
          'Koruma çalışmalarında yalnızca gösterişli anıtsal yapılar öncelik taşımalıdır.',
          'Yerel yapı malzemeleri modern mimari projelerde artık hiçbir işlev görmemektedir.',
        ],
        0,
        'Parça gösterişli süslemeleri olmayan sade yapıların da yerel malzeme ve yapım bilgisi açısından korunmaya değer mimari miras olabileceğini anlatmaktadır.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        17,
        15,
        'Orta',
        `${T17_PARCA_15_16}\nBu parçada atasözleri ve deyimlerin günlük yaşamda canlı kalabilmesi aşağıdakilerden hangisine bağlanmıştır?`,
        [
          'Somut yaşam durumlarına kolay ve hızlı biçimde uygulanabilmelerine',
          'Okullarda zorunlu ezber metinleri olarak okutulmalarına',
          'Yalnızca resmî yazışma dilinde sıkça kullanılmalarına',
          'Farklı dillerden birebir çeviri yoluyla aktarılmalarına',
          'Anlamlarının zaman içinde tamamen belirsizleşmesine',
        ],
        0,
        'Üçüncü cümlede söz konusu kalıpların canlı kalması "günlük yaşamın somut durumlarına hızla uygulanabilmelerinden kaynaklanır" biçiminde açıklanmıştır.',
        'Bağlı Paragraf · Neden-Sonuç'
      ),
      qTurkce(
        17,
        16,
        'İleri',
        `${T17_PARCA_15_16}\nBu parçanın son cümlesinde yer alan "toplumun zihniyet tarihine açılan bir pencere" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?`,
        [
          'Toplumun değer yargılarını, dünya görüşünü ve tarihsel deneyimlerini görmeyi sağlayan bir araç',
          'Eski edebî metinlerin yalnızca dil bilgisi bakımından incelendiği bir yöntem',
          'Sözlü anlatıların yazılı tarihin bütün belgelerini geçersiz kıldığı bir süreç',
          'Kültürel değişimlerin dış etkenlerden bağımsız biçimde gerçekleştiğini kanıtlayan bir ölçüt',
          'Gündelik konuşma dilindeki sözcüklerin alfabetik sıraya dizildiği bir sözlük',
        ],
        0,
        'İkinci ve son cümleler birlikte düşünüldüğünde deyim varlığının toplumun doğa, emek, adalet ve insan ilişkileri konusundaki tarihsel bakışını yansıttığı görülür.',
        'Bağlı Paragraf · Söz Öbeği'
      ),
      qTurkce(
        17,
        17,
        'Orta',
        `${T17_MANTIK_17_20}\nBu bilgilere göre 1’den 5’e kadar salonlarda sergilenen koleksiyonların sırası aşağıdakilerden hangisidir?`,
        [
          'Minyatür – Cam İşleri – Sikke – Hat – Çini',
          'Hat – Çini – Sikke – Minyatür – Cam İşleri',
          'Cam İşleri – Minyatür – Sikke – Hat – Çini',
          'Minyatür – Hat – Sikke – Cam İşleri – Çini',
          'Çini – Minyatür – Sikke – Cam İşleri – Hat',
        ],
        0,
        '3. salon Sikke’dir. Ardışık (Minyatür, Cam İşleri) ikilisi (1, 2) veya (4, 5) olabilir. Eğer (4, 5) olursa Hat ve Çini (1, 2)’ye kalır ve Hat < Çini gereği 1. salon Hat olur; bu da 4. kurala aykırıdır. Dolayısıyla 1: Minyatür, 2: Cam İşleri, 3: Sikke, 4: Hat, 5: Çini sıralaması kesinleşir.',
        'Sözel Mantık · Sıralama'
      ),
      qTurkce(
        17,
        18,
        'Orta',
        `${T17_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          '2. salonda Cam İşleri koleksiyonu sergilenmektedir.',
          '4. salonda Hat koleksiyonu sergilenmektedir.',
          '5. salonda Çini koleksiyonu sergilenmektedir.',
          '1. salonda Minyatür koleksiyonu sergilenmektedir.',
          '2. salonda Çini koleksiyonu sergilenmektedir.',
        ],
        4,
        'Kesin sıralama 1: Minyatür, 2: Cam İşleri, 3: Sikke, 4: Hat, 5: Çini şeklindedir. Dolayısıyla 2. salonda Çini değil Cam İşleri sergilenmektedir.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        17,
        19,
        'İleri',
        `${T17_MANTIK_17_20}\nRehber ziyaretini 1. salondan 5. salona doğru sırayla gerçekleştirdiğinde Sikke koleksiyonunun hemen öncesinde ve hemen sonrasında hangi koleksiyonları görür?`,
        [
          'Önce Cam İşleri – Sonra Hat',
          'Önce Minyatür – Sonra Çini',
          'Önce Hat – Sonra Minyatür',
          'Önce Cam İşleri – Sonra Çini',
          'Önce Çini – Sonra Minyatür',
        ],
        0,
        'Sikke 3. salondadır; 2. salonda Cam İşleri, 4. salonda Hat koleksiyonu yer alır.',
        'Sözel Mantık · Konum İlişkisi'
      ),
      qTurkce(
        17,
        20,
        'İleri',
        `${T17_MANTIK_17_20}\nBu bilgilere göre aşağıdaki koleksiyon çiftlerinden hangileri birbirine komşu salonlarda yer almaktadır?`,
        [
          'Hat ve Çini',
          'Minyatür ve Sikke',
          'Cam İşleri ve Çini',
          'Minyatür ve Hat',
          'Sikke ve Çini',
        ],
        0,
        '4. salonda Hat, 5. salonda Çini bulunduğundan Hat ve Çini birbirine komşu salonlarda sergilenmektedir.',
        'Sözel Mantık · Komşuluk'
      ),
    ]
  ),

  // =========================================================================
  // TEST 18
  // =========================================================================
  buildTurkcePack(
    18,
    'Türkçe Karma Deneme · Test 18',
    'Fiilde çatı, noktalama ayrıntıları, algoritmik sistemler metni ve sevkiyat araçları mantık bulmacası.',
    [
      qTurkce(
        18,
        1,
        'Orta',
        'Bir tartışmada karşıt görüşü anlamaya çalışmadan yalnızca kendi tezini --- yetinen konuşmacı, dinleyiciler üzerinde ikna edici bir etki yaratmaktan --- kalır.',
        [
          'yinelemekle - uzak',
          'sorgulamakla - yakın',
          'zenginleştirmekle - yoksun',
          'gizlemekle - sorumlu',
          'savunmakla - hoşnut',
        ],
        0,
        'Karşıt görüşü anlamadan kendi tezini "yinelemekle" yetinen birinin ikna etmekten "uzak" kalacağı anlamca en tutarlı tamamlamadır.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        18,
        2,
        'Orta',
        'Kamu politikalarının başarısı yalnızca niyetin --- değil, uygulama aşamasında karşılaşılabilecek yan etkilerin önceden --- ve gerekli önlemlerin zamanında alınmasına da bağlıdır.',
        [
          'iyi oluşuna - öngörülmesine',
          'gizlenmesine - ertelenmesine',
          'sadelik taşımasına - küçümsenmesine',
          'katılığına - unutulmasına',
          'darlığına - engellenmesine',
        ],
        0,
        'Niyetin "iyi oluşuna" (iyi niyete) ek olarak yan etkilerin önceden "öngörülmesine" dikkat çekilmektedir.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        18,
        3,
        'İleri',
        'Yönetim kuramcısı, "bir kurumda kurallar arttıkça inisiyatif alanı daralır; nihayetinde kimse hata yapmaz ama kimse yeni bir adım da atamaz" ifadelerini kullandı.\nBu cümlede altı çizili sayılabilecek "kimse hata yapmaz ama kimse yeni bir adım da atamaz" durumuyla aşağıdakilerden hangisi vurgulanmaktadır?',
        [
          'Aşırı kuralcılığın riskleri sıfırlarken yenilikçi ve üretken girişimleri de durdurduğu',
          'Kurumsal disiplinin çalışanların motivasyonunu her koşulda yükselttiği',
          'Yazılı kurallar olmadan kurum içi adaletin sağlanamayacağı',
          'Deneyimli çalışanların yeni projelerde daha az hata yaptığı',
          'Kurumların büyümesiyle birlikte yazılı prosedürlerin kendiliğinden azaldığı',
        ],
        0,
        'Kural sayısının aşırı artmasının bireysel inisiyatifi ve yenilik üretme cesaretini felç etmesi anlatılmaktadır.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        18,
        4,
        'Orta',
        'Tarihî bir olay yalnızca bugünün ahlaki ölçütleriyle yargılandığında, dönemin aktörlerinin hangi kısıtlar içinde karar aldığı anlaşılamaz hâle gelir.\nBu cümleden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?',
        [
          'Geçmişteki olayları kendi tarihsel koşulları ve sınırlılıkları içinde değerlendirmemek, onları doğru kavramayı engeller.',
          'Tarih araştırmalarında ahlaki değerlendirme yapmak her durumda bilimsel nesnelliği tamamen güçlendirir.',
          'Geçmiş dönemlerde yaşayan insanların tamamı aynı toplumsal kısıtlar altında hareket etmiştir.',
          'Bugünün değer yargıları geçmişteki bütün olayları açıklamak için yeterli bir ölçüttür.',
          'Tarihsel belgeler incelenirken yalnızca dönemin ekonomik verileri dikkate alınmalıdır.',
        ],
        0,
        'Cümle anakronik (bugünün ölçütleriyle) yargılamanın dönemin kısıtlarını anlamayı engellediğini ifade etmektedir; ilk seçenek bu yargıyı eksiksiz verir.',
        'Cümlede Anlam · Kesin Çıkarım'
      ),
      qTurkce(
        18,
        5,
        'Orta',
        '(I) Biyolojik çeşitliliğin korunması yalnızca nadir türleri doğal parklarda sergilemekten ibaret değildir. (II) Her tür, içinde yaşadığı ekosistemin besin ağında ve enerji döngüsünde tamamlayıcı bir rol üstlenir. (III) Bir bölgede tek bir polen taşıyıcı türün azalması bile bitkilerin üreme başarısını zincirleme biçimde düşürebilir. (IV) Bu yüzden tür kayıpları, doğanın kendi kendini onarma kapasitesini doğrudan zayıflatır. (V) Dolayısıyla tek bir bitki ya da hayvan türünün yok olması, ekosistemin genel dengesinde hiçbir değişikliğe yol açmaz.\nBu parçadaki numaralanmış cümlelerden hangisi kendisinden önceki cümlelerde savunulan düşünceye karşıt bir yargı taşımaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'II–IV arası cümleler ekosistemdeki zincirleme bağı ve tek bir türün kaybının dahi genel dengeyi bozduğunu anlatırken V. cümle hiçbir değişikliğe yol açmayacağını iddia ederek doğrudan çelişmektedir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        18,
        6,
        'Orta',
        'Aşağıdaki cümlelerin hangisinde yüklem, çatısı bakımından "işteş" (karşılıklı veya birlikte yapma) özelliği taşımaktadır?',
        [
          'Heyet üyeleri, toplantının ardından uzun süre koridorda görüşüp vedalaştılar.',
          'Komisyon, taslak metin üzerindeki çalışmalarını akşam saatlerinde tamamladı.',
          'Arşivdeki bütün dosyalar yeni sisteme göre yeniden sınıflandırıldı.',
          'Başkan, projenin uygulama takvimini katılımcılara ayrıntılı biçimde anlattı.',
          'Yıllardır beklenen düzenleme, nihayet dün öğleden sonra yürürlüğe girdi.',
        ],
        0,
        '"vedalaştılar" eylemi "-ş-" işteşlik ekini almış olup karşılıklı yapılma anlamı taşır (aynı cümledeki "görüşüp" fiilimsisi de işteşlik anlamlıdır).',
        'Dil Bilgisi · Fiilde Çatı'
      ),
      qTurkce(
        18,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde noktalama yanlışı vardır?',
        [
          'Çalışma grubunda üç temel alan ele alındı: hukuk, iktisat, tarih...',
          'Yazar, yeni kitabında hem kent yaşamını hem de taşra yalnızlığını başarıyla işlemiş.',
          'Toplantının açılışında kısa bir konuşma yaptı; ardından raporları üyelere dağıttı.',
          'Prof. Dr. Ahmet Bey’in sunumu, katılımcılar tarafından ilgiyle takip edildi.',
          'Bu konudaki değerlendirmelerimizi yarın saat 10.00’da yapılacak oturumda sunacağız.',
        ],
        0,
        'Cümlede kaç alanın ele alındığı ("üç temel alan") açıkça belirtilmiş ve üçü de sayıldığı ("hukuk, iktisat, tarih") için cümlenin sonuna üç nokta (...) değil nokta (.) konmalıdır.',
        'Noktalama İşaretleri · Üç Nokta'
      ),
      qTurkce(
        18,
        8,
        'İleri',
        '(I) Hukuki metinlerde kullanılan terimlerin tutarlılığı, kanunların uygulanmasında doğabilecek yorum belirsizliklerini azaltır. (II) Aynı kavram için bir maddede farklı, diğer maddede farklı bir sözcük kullanılması uygulayıcıları tereddüde düşürür. (III) Şehir içi bisiklet yollarının aydınlatılması, gece sürüşlerinde kaza riskini önemli ölçüde azaltmaktadır. (IV) Bu yüzden kanun yapım tekniğinde kavram birliği ve tanımların açıklığı temel ilke sayılır. (V) Tutarlı bir kavram örgüsü, yurttaşların hak ve yükümlülüklerini önceden görebilmesini de güvence altına alır.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        2,
        'Parça hukuki metinlerde kavram birliği ve terim tutarlılığını anlatırken III. cümlede bisiklet yollarının aydınlatılmasına geçilerek akış bozulmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        18,
        9,
        'İleri',
        '(I) Yaratıcı düşüncenin ortaya çıkması çoğu zaman yalnızca yoğun çalışma saatlerinin değil, zihnin dinlendiği boşluk anlarının da ürünüdür. (II) Ancak zihin sürekli yeni uyaranlarla, bildirimlerle ve kısa bilgi akışlarıyla meşgul edildiğinde bu içsel demlenme süreci kesintiye uğrar. (III) Çünkü sorun üzerinde bilinçli odaklanmadan sonra verilen kısa bir ara, beynin dağınık çağrışımlar arasında beklenmedik bağlantılar kurmasına imkân tanır. (IV) Özgün fikirlerin yürüyüş sırasında ya da dinlenme anlarında belirmesi de bu sessiz zihinsel işlemin bir sonucudur. (V) Dolayısıyla verimli bir düşünme yaşamı, kesintisiz meşguliyet kadar bilinçli sessizlik aralıklarına da ihtiyaç duyar.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'II ve IV', 'III ve IV', 'IV ve V'],
        2,
        'I. cümleden sonra "Özgün fikirlerin yürüyüş sırasında ya da dinlenme anlarında belirmesi de bu sessiz zihinsel işlemin bir sonucudur" diyen IV. cümle ve ardından bunun nedenini açıklayan III. cümle ("Çünkü sorun üzerinde...") gelmelidir; "Ancak zihin sürekli yeni uyaranlarla..." karşıtlığını getiren II. cümle ise kapanış öncesi dördüncü sıraya yerleşmelidir. Dolayısıyla II ve IV yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        18,
        10,
        'Orta',
        'Bir liderin veya yöneticinin dinleme becerisi, yalnızca toplantılarda söz kesmeden oturmak anlamına gelmez. Etkili dinleme, söylenenlerin ardındaki kaygıyı, dile getirilmeyen çekinceleri ve satır aralarındaki önerileri fark edebilmeyi gerektirir. ---. Böyle ortamlarda çalışanlar yalnızca sorun bildirmekle kalmaz, çözüm önerilerinin de sorumluluğunu paylaşır.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Görüşünün gerçekten dikkate alındığını gören ekip üyeleri, kurumsal kararlara daha içten bir güvenle katılır.',
          'Bu yüzden kalabalık toplantılar yerine yalnızca yazılı talimatlarla yönetim her zaman daha hızlı sonuç verir.',
          'Ancak çalışanların önerilerini dinlemek, yöneticinin karar alma yetkisini tamamen ortadan kaldırır.',
          'Buna karşılık ses tonu yüksek konuşmacıların görüşleri çoğu zaman diğer üyelerce daha ikna edici bulunur.',
          'Nitekim yıllık değerlendirme raporlarının yalnızca sayısal hedeflere göre hazırlanması tarafsızlığı artırır.',
        ],
        0,
        'Dinlemenin yalnızca susmak olmadığını belirten cümlenin ardından "Böyle ortamlarda çalışanlar..." ifadesine bağlanan cümle, dikkate alındığını gören ekip üyelerinin güvenle katılımını anlatan ilk seçenektir.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        18,
        11,
        'Orta',
        'Kültürel etkileşim dönemlerinde toplumlar başka geleneklerden kavram, biçim veya kurum ödünç alabilirler; ancak bu ögeler yeni toplumsal zeminde eski hâlleriyle kalmaz. Her toplum, dışarıdan aldığı unsuru kendi tarihsel deneyimi, dili ve ihtiyaçlarıyla yeniden yoğurarak dönüştürür. Bu nedenle kültürel alışverişi tek yönlü bir taklit süreci gibi okumak, yerel yaratıcılığı ve uyarlama gücünü gözden kaçırmak olur.\nBu parçada vurgulanan ana düşünce aşağıdakilerden hangisidir?',
        [
          'Kültürel etkileşim pasif bir taklit değil, alınan ögelerin yerel birikimle yeniden biçimlendirildiği yaratıcı bir süreçtir.',
          'Dış kültürlerden kavram ve kurum almak toplumların özgün kimliğini kısa sürede tamamen yok eder.',
          'Geleneksel toplumlar başka kültürlerle hiçbir biçimde kalıcı bir etkileşim kuramazlar.',
          'Bir toplumun kültürel gelişimi ancak dış dünyayla bütün ilişkilerini kesmesiyle mümkündür.',
          'Kültürel ödünçlemeler yalnızca teknoloji ve mühendislik alanlarıyla sınırlı kalır.',
        ],
        0,
        'Parça dışarıdan alınan unsurların yerel deneyim ve ihtiyaçlarla yoğrulup dönüştürüldüğünü, dolayısıyla sürecin tek yönlü bir taklit olmadığını vurgular.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        18,
        12,
        'Orta',
        'Doğru karar verebilmek için yalnızca çok sayıda veriye sahip olmak yetmez; hangi verilerin sorunun özüyle doğrudan ilişkili olduğunu ayırt edebilmek gerekir. Gereksiz ayrıntıların yığıldığı bir bilgi ortamında asıl nedensellik bağları gürültünün içinde kaybolur. Dolayısıyla bilgi çağının en kritik zihinsel becerisi, bilgi biriktirmekten ziyade anlamlı olanı önemsiz olandan ayıklamaktır.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Veri fazlalığının tek başına isabetli karar almayı garanti etmediğine',
          'Önemsiz ayrıntıların temel neden-sonuç ilişkilerini görünmez kılabildiğine',
          'İlgili ve anlamlı bilgiyi seçebilmenin günümüzde öncelikli bir beceri olduğuna',
          'Niceliksel veri artışının karar süreçlerinde zaman zaman gürültü yaratabildiğine',
          'Karar alma süreçlerinde yalnızca sezgisel yargılara dayanmanın en sağlıklı yol olduğuna',
        ],
        4,
        'Parça ilgili veriyi ayırt etmeyi ve anlamlı bilgiyi seçmeyi savunur; yalnızca sezgisel yargılara dayanılması gerektiğine dair hiçbir görüş yoktur.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        18,
        13,
        'İleri',
        'Birçok yerel gelişim raporunda başarının ölçütü olarak yalnızca açılan bina sayısına ve harcanan bütçe tutarına yer verilmektedir. Oysa bir kütüphanenin inşa edilmesi, orada okuma kültürünün geliştiği anlamına gelmediği gibi, yeni bir kültür merkezinin açılması da kamusal katılımın sağlandığını kanıtlamaz. Fiziksel çıktıları toplumsal etkinin yerine koyan bu bakış açısı, kaynakların gerçek ihtiyaca ne kadar yanıt verdiğini sorgulamayı erteler.\nBu parçada eleştirilen tutum aşağıdakilerden hangisidir?',
        [
          'Projelerin toplumsal etkisini incelemek yerine yalnızca fiziksel yatırım ve harcama sayılarını başarı saymak',
          'Kültür merkezlerinin inşa maliyetlerini azaltmak için yerel malzemelerden yararlanmak',
          'Yeni kütüphane projelerinde mahalle sakinlerinin ulaşım olanaklarını göz önünde bulundurmak',
          'Bütçe planlamasında eğitim ve kültür yatırımlarına daha yüksek pay ayırmak',
          'Yerel gelişim raporlarını yıllık dönemler hâlinde kamuoyuyla paylaşmak',
        ],
        0,
        'Metin bina sayısı ve bütçe harcaması gibi fiziksel çıktıların, gerçek toplumsal etki ve katılımın ölçütüymüş gibi sunulmasını eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        18,
        14,
        'Orta',
        'Büyük edebiyat eserleri yalnızca yazıldıkları çağın insanına seslendikleri için değil, her dönemde yeni sorularla yeniden okunabildikleri için klasikleşir. On dokuzuncu yüzyılda yazılmış bir romanda bugün hâlâ kendi ikilemlerimizin izini bulabiliyorsak, bunun nedeni insan ruhunun kırılganlıklarının ve iktidar ilişkilerinin temel örüntülerinin değişmeyen yönleridir. Klasik eser, geçmişte kalmış bir müze parçası değil, bugünle konuşmaya devam eden canlı bir muhataptır.\nBu parçadan aşağıdaki yargıların hangisi çıkarılabilir?',
        [
          'Bir eserin klasikleşmesinde farklı dönemlerin okurlarıyla yeni anlam bağları kurabilmesi belirleyicidir.',
          'On dokuzuncu yüzyıldan sonra yazılan eserlerin hiçbiri klasikleşme niteliği kazanamamıştır.',
          'Edebî metinlerin değeri yalnızca tarihsel olayları belgelemedeki başarısıyla ölçülür.',
          'Klasik romanların anlaşılabilmesi için dönemin bütün siyasi belgelerinin okunması zorunludur.',
          'Zaman geçtikçe değişen toplumsal koşullar eski eserleri tamamen anlamsız hâle getirir.',
        ],
        0,
        'İlk ve son cümlelerde klasikleşmenin her dönemde yeni sorularla okunabilmek ve bugünle konuşmayı sürdürmekle ilgili olduğu açıkça vurgulanmaktadır.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        18,
        15,
        'Orta',
        `${T18_PARCA_15_16}\nBu parçada algoritmik karar alma sistemleriyle ilgili temel uyarı aşağıdakilerden hangisidir?`,
        [
          'Geçmiş verilerdeki önyargıları devralabileceği ve açıklanamaz olduğunda hukuki hesap verebilirliği zedeleyebileceği',
          'Finans ve kamu sektöründeki bütün işlemleri insan çalışanlara göre daha yavaş gerçekleştirdiği',
          'Yasal mevzuatın tamamını otomatik olarak yazarak yargı organlarının yerini aldığı',
          'Teknik verimliliği artırırken yalnızca donanım maliyetlerini yükselttiği',
          'Bireylerin dijital başvurularını kâğıt ortama geri çevirdiği',
        ],
        0,
        'İkinci ve üçüncü cümleler sistemlerin geçmiş verilerdeki görünmez önyargıları devralabileceğini ve açıklanabilirlik/itiraz mekanizması yoksa hesap verebilirlikten ödün verileceğini vurgular.',
        'Bağlı Paragraf · Ana Düşünce'
      ),
      qTurkce(
        18,
        16,
        'İleri',
        `${T18_PARCA_15_16}\nBu parçaya göre teknik verimlilik adına hukuki hesap verebilirlikten ödün verilmesine yol açan durum aşağıdakilerden hangisidir?`,
        [
          'Karar ölçütlerinin açıklanamaması ve bireylerin bu kararlara itiraz edememesi',
          'Algoritmaların kamudan önce özel finans kuruluşlarında kullanılması',
          'Kamu kurumlarının dijital arşiv kapasitelerinin yetersiz kalması',
          'İdare hukukunun geleneksel karar alma süreçlerinden tamamen vazgeçmesi',
          'Yazılım geliştiricilerin farklı programlama dillerini tercih etmesi',
        ],
        0,
        'Üçüncü cümlede açıkça "karar sürecinin hangi ölçütlere dayandığı açıklanamıyor ve bireyler bu kararlara itiraz etme imkânı bulamıyorsa..." koşulu verilmiştir.',
        'Bağlı Paragraf · Ayrıntı'
      ),
      qTurkce(
        18,
        17,
        'Orta',
        `${T18_MANTIK_17_20}\nBu bilgilere göre 1. araca yüklenen koli aşağıdakilerden hangisidir?`,
        ['R', 'K', 'M', 'N', 'S'],
        0,
        '2. araçta M bulunduğu için 2. araçta yalnızca 1 boş yer kalır. Aynı araçta bulunan K ve L yalnız 4 kapasiteli 3. araca yüklenebilir. N ve P farklı araçlara yüklenip 1. araca konmadıklarına göre biri 2. araca (2. araç dolar), diğeri 3. araca gider. R ise 3. araçta olmadığından yalnızca 1. araca yüklenebilir.',
        'Sözel Mantık · Kesin Doğru'
      ),
      qTurkce(
        18,
        18,
        'Orta',
        `${T18_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'K ve S aynı araca yüklenmiştir.',
          'R, 1. araca yüklenmiştir.',
          'N ve M aynı araca yüklenmiş olabilir.',
          'L, 3. araca yüklenmiştir.',
          'S, 2. araca yüklenmiştir.',
        ],
        4,
        '2. aracın 2 kolilik kapasitesi M ile (N veya P)’den biri tarafından doldurulur; bu nedenle S’nin 2. araca yüklenmesi mümkün değildir (S kesinlikle 3. araçtadır).',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        18,
        19,
        'İleri',
        `${T18_MANTIK_17_20}\nBu bilgilere göre;\nI. M ve N\nII. K ve S\nIII. P ve R\nkoli çiftlerinden hangileri aynı araca yüklenmiş olabilir?`,
        ['Yalnız I', 'Yalnız II', 'I ve II', 'II ve III', 'I, II ve III'],
        2,
        '1. araçta {R}, 2. araçta {M, N/P}, 3. araçta {K, L, S, P/N} vardır. Dolayısıyla M ve N 2. araçta aynı araçta olabilir; K ve S kesinlikle 3. araçta aynı araçtadır; ancak R tek başına 1. araçta olduğu için P ile aynı araçta olamaz.',
        'Sözel Mantık · Olasılık Analizi'
      ),
      qTurkce(
        18,
        20,
        'İleri',
        `${T18_MANTIK_17_20}\nTüm kolilerin hangi araçlara yüklendiğinin kesin olarak bilinebilmesi için aşağıdakilerden hangisinin bilinmesi yeterlidir?`,
        [
          'P’nin 3. araca yüklendiğinin',
          'R’nin 1. araca yüklendiğinin',
          'K ve L’nin 3. araca yüklendiğinin',
          'M’nin 2. araca yüklendiğinin',
          'S’nin 3. araca yüklendiğinin',
        ],
        0,
        'K, L, S (3. araç), R (1. araç) ve M (2. araç) zaten kesinleşmiştir; belirsiz kalan yalnızca N ile P’nin 2. ve 3. araçlar arasındaki dağılımıdır. P’nin 3. araçta olduğu bilinirse N de kesinlikle 2. araca yerleşir.',
        'Sözel Mantık · Yeterli Koşul'
      ),
    ]
  ),

  // =========================================================================
  // TEST 19
  // =========================================================================
  buildTurkcePack(
    19,
    'Türkçe Karma Deneme · Test 19',
    'Büyük harf yazımı, cümle ögeleri, iç göç ve kentsel uyum metni ve departman atamaları mantık kurgusu.',
    [
      qTurkce(
        19,
        1,
        'Orta',
        'Bir araştırmacı kendi hipotezini doğrulama arzusuna kapıldığında, veriler arasındaki küçük aykırılıkları --- eğilimi gösterebilir; oysa bilimsel dürüstlük tam da bu rahatsız edici ayrıntıların üzerine --- gerektirir.',
        [
          'görmezden gelme - gitmeyi',
          'ön plana çıkarma - düşmeyi',
          'sistemleştirme - kapanmayı',
          'belgeleme - susmayı',
          'büyütme - çekilmeyi',
        ],
        0,
        'Doğrulama arzusunun aykırılıkları "görmezden gelme" eğilimi yaratmasına karşılık bilimsel dürüstlük onların üzerine "gitmeyi" gerektirir.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        19,
        2,
        'Orta',
        'Hukuk sisteminde öngörülebilirlik ilkesi, yurttaşların hangi davranışın ne tür hukuki --- doğuracağını önceden bilerek yaşamlarını --- güvence altına alır.',
        [
          'sonuçlar - planlayabilmesini',
          'belirsizlikler - erteleyebilmesini',
          'tepkiler - gizleyebilmesini',
          'ayrıcalıklar - daraltabilmesini',
          'varsayımlar - unutabilmesini',
        ],
        0,
        'Hukuki belirlilik, yurttaşların davranışlarının doğuracağı "sonuçları" öngörerek yaşamlarını "planlayabilmesini" güvence altına alır.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        19,
        3,
        'İleri',
        'Tarihçi, "geçmişin haritasını yalnızca bugünün pusulasıyla okuyanlar, vardıkları her limanı kendi yaşadıkları kente benzetirler" sözüyle tarih incelemelerindeki yaygın bir yanlışa işaret etmiştir.\nBu cümledeki "vardıkları her limanı kendi yaşadıkları kente benzetmek" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Geçmiş dönemlerin özgün koşullarını görmezden gelip onları bugünün kalıplarıyla yorumlamak',
          'Farklı coğrafyalardaki kent mimarilerini tek bir planlama modeline göre tasarlamak',
          'Tarih araştırmalarında yalnızca deniz ticaretiyle ilgili kaynaklara odaklanmak',
          'Eski uygarlıkların şehir planlarını modern haritacılık teknikleriyle yeniden çizmek',
          'Kendi yaşadığı şehrin tarihini anlatırken tarafsız belgelerden uzaklaşmak',
        ],
        0,
        'Bugünün pusulasıyla okuyup her dönemi kendi yaşadığı kente benzetmek, tarihsel farklılığı yok sayarak geçmişe bugünün ölçütlerini yansıtmak demektir.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        19,
        4,
        'İleri',
        '(I) Ekonomik kriz dönemlerinde kamu yatırımlarının kısılması bütçe açığını kısa vadede küçültebilir. (II) Ancak temel altyapı ve eğitim yatırımlarındaki daralma, orta ve uzun vadede ekonominin büyüme potansiyelini zayıflatır.\nBu iki cümlede ifade edilenlerin anlamca en doğru biçimde birleştirilmiş hâli aşağıdakilerden hangisidir?',
        [
          'Kriz zamanlarında kamu yatırımlarını azaltmak kısa dönemde bütçe açığını daraltabilse de altyapı ve eğitimdeki kesintiler uzun dönemde ekonomik büyüme kapasitesini aşındırır.',
          'Kamu yatırımlarının tamamen durdurulması hem kısa vadede bütçe açığını sıfırlar hem de uzun vadede ekonomik büyümeyi hızlandırır.',
          'Eğitim ve altyapı harcamalarının artırıldığı dönemlerde bütçe açıkları kalıcı biçimde ortadan kalkar.',
          'Ekonomik krizlerden çıkmanın tek yolu kısa vadeli bütçe dengesini uzun vadeli büyüme hedeflerinin üstünde tutmaktır.',
          'Kısa vadeli bütçe açığını küçülten kamu kesintileri, yalnızca sanayi sektöründeki üretimi geçici olarak yavaşlatır.',
        ],
        0,
        'İlk seçenek hem kısa vadeli bütçe etkisini hem de altyapı-eğitim daralmasının orta/uzun vadedeki büyüme kaybını eksiksiz birleştirir.',
        'Cümlede Anlam · Cümle Birleştirme'
      ),
      qTurkce(
        19,
        5,
        'Orta',
        '(I) İyi bir çeviri metin, okurda başka bir dilden aktarılmış yapay bir metin hissi uyandırmamalıdır. (II) Cümle kuruluşları ve deyimler, hedef dilin doğal akışına uygun biçimde yeniden kurgulanmalıdır. (III) Bununla birlikte çevirmenin hedef dili doğallaştırma çabası, kaynak metnin özgün üslubunu silmeye varmamalıdır. (IV) Yazarın kendine özgü ses tonu ve düşünsel inceliği korunabildiğinde çeviri gerçek değerine ulaşır. (V) Sonuç olarak çevirmen, kendi dilinin doğallığını sağlamak uğruna kaynak metnin anlamını istediği gibi değiştirebilir.\nBu parçadaki numaralanmış cümlelerden hangisi parçanın bütünlüğüyle çelişmektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'III ve IV. cümlelerde kaynak metnin özgün üslubunun ve anlam inceliğinin korunması gerektiği vurgulanırken V. cümle çevirmenin anlamı istediği gibi değiştirebileceğini söyleyerek parçayla çelişmektedir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        19,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde büyük harflerin kullanımıyla ilgili bir yazım yanlışı vardır?',
        [
          'Araştırma heyeti, incelemelerine Doğu Anadolu’nun yüksek platolarından başlayıp Karadeniz’in doğusuna ilerledi.',
          'Bölgedeki yağış rejimi incelendiğinde, batı Karadeniz kıyılarının yaz aylarında da nemli kaldığı görülür.',
          'Osmanlı Devleti’nin Tanzimat Dönemi’nde başlattığı hukuk reformları önemli tartışmalara yol açtı.',
          'Anadolu’nun güneyindeki tarihî ticaret yolları yüzyıllar boyunca farklı kültürleri buluşturdu.',
          'Seminerde Kurtuluş Savaşı yıllarında yerel basının üstlendiği rol ayrıntılı biçimde ele alındı.',
        ],
        1,
        'Özel addan önce gelip onunla birlikte bir bölge/bölüm adı oluşturan yön adları büyük harfle başlar ("Batı Karadeniz" şeklinde yazılmalıdır; buna karşılık özel addan sonra gelen "Anadolu’nun güneyi" veya "Karadeniz’in doğusu" küçük yazılır).',
        'Yazım Kuralları · Yön Adları'
      ),
      qTurkce(
        19,
        7,
        'İleri',
        'Tarihî belgelerle desteklenmeyen iddialar, akademik tartışmalarda kalıcı bir etki bırakamaz.\nBu cümlenin ögeleri aşağıdakilerin hangisinde sırasıyla doğru verilmiştir?',
        [
          'Özne – Dolaylı tümleç – Belirtisiz nesne – Yüklem',
          'Özne – Zarf tümleci – Belirtili nesne – Yüklem',
          'Belirtili nesne – Dolaylı tümleç – Özne – Yüklem',
          'Özne – Belirtisiz nesne – Dolaylı tümleç – Yüklem',
          'Dolaylı tümleç – Özne – Belirtisiz nesne – Yüklem',
        ],
        0,
        'Yüklem: "bırakamaz"; Ne bırakamaz?: "Tarihî belgelerle desteklenmeyen iddialar" (Özne); Nerede bırakamaz?: "akademik tartışmalarda" (Dolaylı tümleç); Ne bırakamaz?: "kalıcı bir etki" (Belirtisiz nesne).',
        'Dil Bilgisi · Cümlenin Ögeleri'
      ),
      qTurkce(
        19,
        8,
        'İleri',
        '(I) Kentlerin gece aydınlatma politikaları yalnızca güvenlik ve görünürlük kaygılarıyla sınırlandırılmamalıdır. (II) Aşırı ve yanlış yönlendirilmiş yapay ışık kaynakları, göçmen kuşların yön bulma düzenini bozarak ekosistem üzerinde ciddi bir baskı oluşturur. (III) Ayrıca ışık kirliliği, kent sakinlerinin biyolojik uyku ritmini olumsuz etkileyerek halk sağlığı sorunlarına zemin hazırlar. (IV) Doğru açıyla yerleştirilen ve yalnızca ihtiyaç duyulan alanı aydınlatan armatürler ise hem enerji tasarrufu sağlar hem de ekolojik zararı azaltır. (V) Kıyı kentlerindeki liman işletmelerinin gümrük vergileri her yıl Maliye Bakanlığı tarafından güncellenmektedir.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler kentsel aydınlatma ve ışık kirliliğinin etkilerini ele alırken V. cümle liman işletmelerinin gümrük vergilerine geçerek akışı bozmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        19,
        9,
        'İleri',
        '(I) Sözlü tarih ve anı anlatıları ilk bakışta öznel tanıklıklar olarak görülse de toplumsal tarihin duygusal dokusunu anlamakta eşsiz bir yere sahiptir. (II) Resmî istatistikler bir bölgeden kaç kişinin göç ettiğini sayısal olarak gösterebilir; ancak yola çıkma kararının ardındaki umudu ve endişeyi aktaramaz. (III) Nitekim aynı tarihsel olayı yaşayan iki farklı kişinin anılarındaki çelişkiler bile dönemin algı dünyasını çözmemize yardım eder. (IV) İşte tam da bu insani boyutu görünür kılan şey, yaşayan tanıkların kendi seslerinden derlenen kişisel hikâyelerdir. (V) Dolayısıyla niceliksel veriler ile kişisel anlatılar birbirini dışlayan değil, tarihsel gerçeği iki ayrı açıdan tamamlayan kaynaklardır.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'II ve IV', 'III ve IV', 'IV ve V'],
        3,
        'II. cümlede resmî istatistiklerin umudu ve endişeyi aktaramadığı söylendikten hemen sonra "İşte tam da bu insani boyutu görünür kılan şey..." diyen IV. cümle gelmeli, ardından "Nitekim..." örneğiyle III. cümle sıralanmalıdır. Dolayısıyla III ve IV yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        19,
        10,
        'Orta',
        'Bir toplumda bilime duyulan güvenin zedelenmesi, yalnızca yanlış bilgi yayan kişi veya grupların çabasıyla açıklanamaz. Bazen uzmanların kendi aralarındaki yöntem tartışmalarını halka açık biçimde aktarırken belirsizlik payını yeterince açıklamaması da kafa karışıklığına yol açar. Toplum, kesinlik beklediği bir konuda dün söylenenin bugün revize edildiğini gördüğünde bunu bilimsel ilerlemenin doğal bir parçası saymak yerine çelişki olarak algılayabilir. ---.\nBu parçanın sonuna düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Bu nedenle bilim iletişimi, yalnızca ulaşılan sonuçları değil, bilimsel bilginin nasıl sınanıp güncellendiğini de sabırla anlatmalıdır.',
          'Sonuç olarak uzmanların kendi aralarındaki bilimsel tartışmaları tamamen yasaklaması toplumsal güveni hemen geri kazandırır.',
          'Bu durum, deneysel verilerin halkla paylaşılmasının bilimsel gelişmeyi durdurduğunu açıkça göstermektedir.',
          'Buna karşılık yeni araştırmaların sonuçlarını eski kuramlara hiç dokunmadan gizlemek en doğru bilimsel yöntemdir.',
          'Nitekim bilimsel araştırmalarda hiçbir hipotezin zaman içinde değiştirilmemesi gerektiği herkesçe kabul edilmektedir.',
        ],
        0,
        'Bilimsel revizyonun toplumda çelişki gibi algılanması sorununu ortaya koyan parçayı, bilim iletişiminin yöntemi ve güncellenme sürecini de anlatması gerektiğini belirten ilk seçenek en tutarlı biçimde tamamlar.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        19,
        11,
        'Orta',
        'Kurumsal değişim projelerinin önemli bir bölümü, teknik tasarım eksikliğinden değil, değişimden doğrudan etkilenecek çalışanların sürece dâhil edilmemesinden dolayı başarısız olur. İnsanlar, nedenini anlamadıkları ve söz sahibi olmadıkları bir dönüşümü doğal olarak bir tehdit gibi algılayıp pasif direnç geliştirirler. Oysa çalışanların endişelerinin dinlendiği ve deneyimlerinin tasarıma katıldığı süreçlerde yeni düzen çok daha hızlı kök salar.\nBu parçada vurgulanan ana düşünce aşağıdakilerden hangisidir?',
        [
          'Kurumsal dönüşümlerin kalıcı başarısı, yalnızca teknik planlamaya değil etkilenen çalışanların katılımına da bağlıdır.',
          'Çalışanların yeni düzenlemelere direnç göstermesi her durumda iş ahlakının zayıflığından kaynaklanır.',
          'Yönetim süreçlerinde katılımcı yöntemlerin uygulanması teknik hataları tamamen sıfırlar.',
          'Kurumsal değişim kararları çalışanların haberi olmadan ani biçimde yürürlüğe konmalıdır.',
          'Teknik donanımı güçlü olan kurumların çalışan görüşlerine ihtiyaç duyması beklenmez.',
        ],
        0,
        'Metin kurumsal değişimlerin çalışanların katılımı ve kaygılarının dinlenmesi olmadan başarısız olacağını, katılımla ise kalıcı hâle geldiğini vurgular.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        19,
        12,
        'Orta',
        'Sözlü ve yazılı hukuk kuralları arasında her zaman dinamik bir gerilim vardır. Yazılı kanunlar toplumsal yaşama açıklık ve eşitlik kazandırırken zamanla katılaşıp yeni durumlara ayak uydurmakta zorlanabilir. Bu boşluğu dolduran şey ise yargı içtihatları ile hukukun genel ilkelerine dayalı yorum faaliyetidir. İyi işleyen bir hukuk düzeni, kuralın lafzına körü körüne saplanmadan amacını ve adalet idealini gözeten bir yorum geleneğiyle yaşar.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Yazılı hukuk kurallarının toplumsal gelişmeler karşısında zamanla yetersiz kalabildiğine',
          'Yargısal yorumun ve içtihatların yazılı normlardaki boşlukları gidermeye katkı sunduğuna',
          'Hukuk uygulamasında kuralın sözünden ziyade amacını gözetmenin önem taşıdığına',
          'Kanunların toplumsal yaşamda açıklık ve eşitlik sağlamada önemli bir işlev gördüğüne',
          'Yazılı kanunların varlığının yargısal yorum faaliyetini gereksiz kıldığına',
        ],
        4,
        'Parça yazılı kanunların boşluklarının yorum ve içtihatlarla doldurulduğunu vurgular; yorum faaliyetini gereksiz sayan son yargı çıkarılamaz.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        19,
        13,
        'İleri',
        'Bazı edebiyat incelemeleri, bir romanı yalnızca yazarının biyografisindeki olayların şifreli bir izdüşümü gibi okuyarak metni dar bir dedektiflik çalışmasına indirger. Oysa edebî eser, yazarın kişisel yaşamından malzemeler devşirse bile kendi iç kuralları, dili ve simgesel dünyasıyla yazardan bağımsız yeni bir varlık alanı kurar. Eseri yalnızca yazarının özel hayatına bağlayarak açıklamak, kurmacanın dönüştürücü gücünü ve metnin çok katmanlı anlamını yoksullaştırmaktır.\nBu parçada eleştirilen inceleme yaklaşımı aşağıdakilerden hangisidir?',
        [
          'Edebî yapıtı kendi sanatsal bütünlüğünden koparıp yalnızca yazarının yaşam öyküsüyle açıklamaya çalışmak',
          'Bir romanın dil ve anlatım özelliklerini dönemin edebî akımları içinde değerlendirmek',
          'Metindeki simgesel anlatımların farklı okurlarda uyandırdığı çağrışımları araştırmak',
          'Kurgu eserlerdeki toplumsal temaları tarihsel belgelerle karşılaştırmak',
          'Yazarın birden fazla eserini biçimsel gelişim açısından birlikte incelemek',
        ],
        0,
        'Parçada romanı yalnızca yazarının biyografisinin şifreli karşılığı gibi okuyup kurmacanın bağımsız dünyasını yok sayan yaklaşım eleştirilmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        19,
        14,
        'Orta',
        'Yönetimde şeffaflık ile hız arasında çoğu zaman yapay bir karşıtlık kurulur; oysa belirsizliğin azaltılması uzun vadede kararların uygulanmasını hızlandırır. Paydaşların hangi aşamada ne beklendiğini bilmediği süreçler, kapalı kapılar ardında hızlı görünse bile itirazlar ve yanlış anlamalar nedeniyle sahada kilitlenir. Açık ölçütlerle yürütülen bir süreç, başta daha fazla iletişim emeği istese de uygulama aşamasında güven sayesinde yol alır.\nBu parçadan hareketle aşağıdakilerden hangisi söylenebilir?',
        [
          'Şeffaf ve açık süreçler uygulama aşamasındaki itiraz ve tıkanıklıkları azaltarak uzun vadeli etkinliği artırır.',
          'Kapalı kapılar ardında alınan kararlar her durumda daha az itirazla karşılanır.',
          'İletişim emeğinin artması yönetim süreçlerinin sahadaki başarısını bütünüyle ortadan kaldırır.',
          'Yönetim hızı ile kurumsal şeffaflık birbirini her zaman dışlayan iki zıt kavramdır.',
          'Paydaşların süreç hakkında bilgilendirilmesi kararların hukuki geçerliliğini ortadan kaldırır.',
        ],
        0,
        'Metin şeffaflık ile hız arasındaki karşıtlığın yapay olduğunu, açık ölçütlerin başlangıçta emek istese de uygulamada güven sayesinde hız ve etkinlik sağladığını belirtir.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        19,
        15,
        'Orta',
        `${T19_PARCA_15_16}\nBu parçada göç alan kentlerin toplumsal barışı güçlendirebilmesinin koşulu olarak aşağıdakilerden hangisi belirtilmiştir?`,
        [
          'Barınma ve iş olanaklarının yanı sıra yeni gelenleri kentsel yurttaşlığın eşit özneleri hâline getirebilmek',
          'Nüfus hareketlerini idari yasaklarla tümüyle sınırlandırarak kırsal nüfusu yerinde tutmak',
          'Yeni yerleşimciler için şehir merkezlerinden uzak, izole uydu yerleşimler kurmak',
          'Kentsel hizmetlerin tamamını yalnızca doğuştan o şehirde yaşayanlara özgülemek',
          'Geleneksel mahalle yapılarını kaldırarak tek tip yüksek konut blokları inşa etmek',
        ],
        0,
        'İkinci cümlede göç alan kentlerin yeni gelenleri kentsel yurttaşlığın eşit özneleri hâline getirebildiği ölçüde toplumsal barışı güçlendireceği belirtilmiştir.',
        'Bağlı Paragraf · Ana Düşünce'
      ),
      qTurkce(
        19,
        16,
        'İleri',
        `${T19_PARCA_15_16}\nBu parçada geçen "aynı şehirde birbirine temas etmeden yaşayan paralel dünyalar" sözüyle anlatılmak istenen durum aşağıdakilerden hangisidir?`,
        [
          'Fiziksel olarak aynı kenti paylaşan toplulukların mekânsal ve sosyal açıdan birbirinden kopuk yaşaması',
          'Kentlerin tarihsel merkezleri ile yeni sanayi bölgelerinin farklı belediye sınırlarında kalması',
          'Farklı şehirlerde yaşayan yurttaşların ortak dijital platformlarda bir araya gelmesi',
          'Kentsel altyapı yatırımlarının yalnızca yüksek gelirli semtlere yönlendirilmesi',
          'Toplu taşıma hatlarının şehrin tüm bölgelerine eşit sıklıkla ulaşamaması',
        ],
        0,
        'Son cümlede mekânsal ayrışmanın derinleşmesiyle ortaya çıkan bu durum, aynı şehir içinde birbirinden kopuk, temas etmeyen toplulukların oluşmasını niteler.',
        'Bağlı Paragraf · Söz Öbeği'
      ),
      qTurkce(
        19,
        17,
        'Orta',
        `${T19_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle doğrudur?`,
        [
          'Doğan, Finans departmanında Uzman olarak görevlendirilmiştir.',
          'Bora, İletişim departmanında Birim Sorumlusu olmuştur.',
          'Ayşe, Hukuk departmanında Uzman olarak çalışmaktadır.',
          'Ece, İletişim departmanında Birim Sorumlusu olmuştur.',
          'Fatih, Finans departmanında Uzman olarak görevlendirilmiştir.',
        ],
        0,
        'Ceren Finans’ta Birim Sorumlusudur. Ayşe Hukuk’ta değildir ve Ceren Finans’ta olduğu için Ayşe İletişim’dedir; dolayısıyla Fatih de İletişim’dedir. Geriye Hukuk’a kadın olarak Ece kalır. Doğan İletişim’de ve Ece ile aynı departmanda (Hukuk) olmadığından Finans’a (Uzman) atanır; Bora ise Hukuk’ta Uzman olur.',
        'Sözel Mantık · Atama Tablosu'
      ),
      qTurkce(
        19,
        18,
        'Orta',
        `${T19_MANTIK_17_20}\nBu bilgilere göre Hukuk departmanına atanan çalışanlar ve görevleri aşağıdakilerden hangisinde doğru verilmiştir?`,
        [
          'Ece (Birim Sorumlusu) – Bora (Uzman)',
          'Ayşe (Birim Sorumlusu) – Bora (Uzman)',
          'Ece (Uzman) – Doğan (Birim Sorumlusu)',
          'Ceren (Birim Sorumlusu) – Fatih (Uzman)',
          'Ece (Birim Sorumlusu) – Fatih (Uzman)',
        ],
        0,
        'Hukuk departmanındaki kadın Ece, erkek Bora’dır; 4. kural gereği Hukuk’un Birim Sorumlusu kadın olduğundan Ece Birim Sorumlusu, Bora Uzman’dır.',
        'Sözel Mantık · Eşleştirme'
      ),
      qTurkce(
        19,
        19,
        'İleri',
        `${T19_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'Fatih, İletişim departmanının Birim Sorumlusudur.',
          'Ayşe, İletişim departmanında Uzman olarak görev yapmaktadır.',
          'Ceren ve Doğan aynı departmanda çalışmaktadır.',
          'Bora, Hukuk departmanında görev yapmaktadır.',
          'Ayşe ve Doğan aynı departmanda Uzman olarak görev yapmaktadır.',
        ],
        4,
        'Ayşe İletişim’de Uzman, Doğan ise Finans’ta Uzman’dır; aynı departmanda görev yapmaları mümkün değildir.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        19,
        20,
        'İleri',
        `${T19_MANTIK_17_20}\nBirim Sorumlusu olarak atanan üç çalışan aşağıdakilerin hangisinde birlikte verilmiştir?`,
        [
          'Ceren, Ece, Fatih',
          'Ceren, Ayşe, Bora',
          'Ece, Doğan, Fatih',
          'Ayşe, Bora, Doğan',
          'Ceren, Bora, Fatih',
        ],
        0,
        'Finans’ta Ceren (verili), Hukuk’ta kadın olan Ece ve İletişim’de erkek olan Fatih Birim Sorumlusudur.',
        'Sözel Mantık · Küme Çıkarımı'
      ),
    ]
  ),

  // =========================================================================
  // TEST 20
  // =========================================================================
  buildTurkcePack(
    20,
    'Türkçe Karma Deneme · Test 20',
    'Ses olayları, anlatım bozukluğu, yapay zekâ ve insan yaratıcılığı metni ile koşu yarışı mantık kurgusu.',
    [
      qTurkce(
        20,
        1,
        'Orta',
        'Bilimsel tartışmalarda bir görüşün doğruluğu, onu savunanların sayısının çokluğuyla değil; ileri sürülen kanıtların deney ve akıl yürütme süzgecinden ne kadar sağlam --- ölçülür.',
        [
          'geçebildiğiyle',
          'saklanabildiğiyle',
          'ertelenebildiğiyle',
          'dağılabildiğiyle',
          'kopyalanabildiğiyle',
        ],
        0,
        'Kanıtların "deney ve akıl yürütme süzgecinden" sağlam "geçebildiğiyle" ölçülmesi bilimsel ölçüt bağlamıyla tam örtüşür.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        20,
        2,
        'Orta',
        'Gündelik hayatın koşturmacası içinde çoğu kez önemsiz ayrıntılara --- harcadığımız enerjiyi, hayatımıza gerçekten yön verecek köklü kararları --- ayırmakta zorlanırız.',
        [
          'kapılıp - olgunlaştırmaya',
          'karşı çıkıp - gizlemeye',
          'uzaklaşıp - ertelemeye',
          'değinip - sınırlamaya',
          'inanıp - unutmaya',
        ],
        0,
        'Küçük ayrıntılara "kapılıp" enerji tüketmek ve köklü kararları "olgunlaştırmaya" zaman/enerji ayıramamak anlamca en uyumlu eşleşmedir.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        20,
        3,
        'İleri',
        'Deneyimli editör, "her cümlesi parlatılmış ama ana fikri olmayan bir metin, cilalı bir çerçeve içinde boş bir duvara bakmaya benzer" diyerek genç yazarları uyardı.\nBu benzetmeyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Biçimsel süs ve dil işçiliğinin, düşünsel içerik ve anlam derinliği olmadan metni kurtaramayacağı',
          'Edebî eserlerde uzun betimlemelerin mutlaka kısa diyaloglarla dengelenmesi gerektiği',
          'Okurların görsel sanatlardan çok yazılı anlatılara ilgi göstermesinin doğal olduğu',
          'Basım kalitesi yüksek kitapların her dönemde daha geniş okur kitlesine ulaştığı',
          'Yazarların ilk taslaklarında yazım kurallarına gereğinden fazla dikkat etmemesi gerektiği',
        ],
        0,
        '"Cilalı çerçeve" biçimsel parlaklığı, "boş duvar" ise ana fikir ve içerik yoksunluğunu temsil eder.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        20,
        4,
        'Orta',
        'Bir konuda uzmanlaşmak, yalnızca daha fazla bilgi biriktirmek değil; aynı zamanda bildiklerimizin sınırlarını ve yanılma payını daha net görebilmektir.\nBu cümleden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?',
        [
          'Gerçek uzmanlık, bilgi artışının yanında kendi bilgisinin sınırlarını fark etmeyi de içerir.',
          'Bir alanda bilgi miktarı arttıkça hata yapma olasılığı her zaman tamamen sıfırlanır.',
          'Kendi eksiklerini gören kişilerin yeni bilgiler öğrenmeye ihtiyacı kalmaz.',
          'Uzmanlaşma süreci yalnızca akademik eğitim kurumlarında gerçekleşebilir.',
          'Bilgilerinin sınırını bilmeyen herkes toplumsal karar mekanizmalarından uzak tutulmalıdır.',
        ],
        0,
        'Cümle uzmanlaşmanın iki boyutunu (bilgi birikimi + sınır ve yanılma payı farkındalığı) birlikte tanımlar; ilk seçenek bu yargıyı eksiksiz aktarır.',
        'Cümlede Anlam · Kesin Çıkarım'
      ),
      qTurkce(
        20,
        5,
        'Orta',
        '(I) Şehirlerin su yönetiminde yağmur hasadı uygulamaları giderek daha fazla önem kazanmaktadır. (II) Çatılardan ve sert zeminlerden toplanan yağmur sularının depolanması, hem kurak dönemler için ek kaynak oluşturur hem de ani sağanaklarda altyapı taşkınlarını azaltır. (III) Buna karşılık bütün yüzeyi geçirimsiz asfaltla kaplamak, yağmur suyunun yeraltı su kaynaklarını beslemesini engeller. (IV) Bu yüzden geçirgen kaldırımlar ve yeşil çatı sistemleri çağdaş şehirciliğin temel araçları arasına girmiştir. (V) Sonuç olarak kentlerde yağmur sularını doğrudan kanalizasyona yönlendirip denize dökmek, su kıtlığına karşı en verimli çözümdür.\nBu parçadaki numaralanmış cümlelerden hangisi parçanın savunduğu görüşle çelişmektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler yağmur suyunun yerinde depolanması ve toprağa sızdırılması gerektiğini savunurken V. cümle suyu kanalizasyonla denize dökmenin en verimli çözüm olduğunu ileri sürerek parçayla çelişmektedir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        20,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde hem ünsüz türemesine hem de ünlü daralmasına uğramış sözcükler vardır?',
        [
          'Ortaya çıkan yeni durumu başlangıçta hiç hissetmiyor, ancak veriler geldikçe gerçeği açıkça anlıyor.',
          'Eski belgeleri incelerken gözden kaçan önemli ayrıntıları titiz bir çalışmayla buldu.',
          'Yeni düzenlemenin uygulama esasları gelecek hafta düzenlenecek toplantıda açıklanacak.',
          'Toplantı boyunca dile getirilen öneriler kurul sekreteryası tarafından tek tek not edildi.',
          'Araştırmacılar, saha çalışmasının ikinci aşamasına gerekli izinlerin ardından yarın başlıyor.',
        ],
        0,
        '"hissetmiyor" sözcüğünde yardımcı eylemle birleşirken "s" ünsüzü türemiş ("his+et-" > "hisset-"), ayrıca "-me" olumsuzluk eki "-yor" eki nedeniyle daralmıştır ("hisset-me-yor" > "hissetmiyor"); "anlıyor" sözcüğünde de ünlü daralması ("anla-yor" > "anlıyor") vardır.',
        'Dil Bilgisi · Ses Olayları'
      ),
      qTurkce(
        20,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde mantık ve sıralama hatasından kaynaklanan bir anlatım bozukluğu vardır?',
        [
          'Uzmanlar, bu hatalı uygulamanın kalıcı işlev kayıplarına, hatta uzun süreli hafif baş ağrılarına yol açabileceğini belirtti.',
          'Heyet üyeleri, inceleme raporunu tamamladıktan sonra kaymakamlık makamına sundular.',
          'Eğitim programının ikinci aşamasında uygulamalı saha çalışmalarına ağırlık verilecek.',
          'Toplantıda alınan kararların kısa sürede yürürlüğe konması için ilgili birimlere talimat verildi.',
          'Yazarın son romanı, yayımlandığı ilk haftada okurlardan ve eleştirmenlerden olumlu tepkiler aldı.',
        ],
        0,
        '"hatta" bağlacı daha hafif veya olağan bir durumdan daha ağır/uç bir duruma geçerken kullanılır; "kalıcı işlev kayıplarına, hatta uzun süreli hafif baş ağrılarına" ifadesi büyükten küçüğe ters bir derecelendirme yaptığı için mantık hatası oluşturmaktadır.',
        'Anlatım Bozukluğu · Mantık ve Sıralama Hatası'
      ),
      qTurkce(
        20,
        8,
        'İleri',
        '(I) Bir toplumda okuma kültürünün gelişmesi, yalnızca okuma yazma oranının yükselmesine bağlı değildir. (II) Çocukların erken yaşlardan itibaren nitelikli kitaplarla karşılaşması ve evde okuma alışkanlığına tanık olması belirleyicidir. (III) Ülke genelindeki demiryolu hatlarının elektrikli sisteme dönüştürülmesi, yük taşımacılığındaki yakıt giderlerini düşürmektedir. (IV) Bunun yanında mahalle kütüphanelerinin erişilebilirliği ve okul içi okuma saatlerinin niteliği de merakı besler. (V) Kısacası okuma kültürü, okul ile aile ve kamusal alanların ortak emeğiyle inşa edilir.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        2,
        'Parça okuma kültürünün gelişimini belirleyen ailesel ve kamusal etmenleri anlatmaktadır; III. cümlede demiryolu hatlarının elektrikli sisteme dönüştürülmesine geçilerek akış bozulmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        20,
        9,
        'İleri',
        '(I) Eski uygarlıklara ait yazı sistemlerinin çözülmesi, insanlık tarihinin karanlıkta kalan pek çok dönemini aydınlatmıştır. (II) Ancak çoğu antik yazı, tek bir metin üzerinden değil, aynı içeriğin farklı dillerde yazıldığı karşılaştırmalı yazıtların sabırlı analiziyle çözülebilmiştir. (III) Bu keşifler sayesinde daha önce yalnızca efsanelerden bilinen antlaşmalar, ticaret sözleşmeleri ve gündelik yaşam kayıtları doğrudan okunabilir hâle gelmiştir. (IV) Örneğin Mısır hiyerogliflerinin okunmasında dönüm noktası olan Rosetta Taşı, aynı kararın üç ayrı yazıyla kaydedildiği böyle bir belgeydi. (V) Özetle kadim kültürlerin yalnızca taş duvarlarını değil, kendi seslerini de duyabilmemiz bu şifre çözümlerinin armağanıdır.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'II ve IV', 'III ve IV', 'IV ve V'],
        3,
        'II. cümlede karşılaştırmalı yazıtlardan söz edildikten sonra "böyle bir belgeydi" göndermesiyle Rosetta Taşı örneğini veren IV. cümle gelmeli, ardından "Bu keşifler sayesinde..." diyerek sonucu anlatan III. cümle sıralanmalıdır. Dolayısıyla III ve IV yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        20,
        10,
        'Orta',
        'Felsefi tartışmalarda kavramların sınırlarını baştan netleştirmemek, çoğu zaman uzun ama verimsiz polemiklere yol açar. İki kişi aynı sözcüğü —örneğin "özgürlük" veya "adalet" kavramını— tamamen farklı anlamlarda kullandığında, görünüşte aynı konuyu tartışıyor olsalar da aslında iki ayrı düzlemde konuşurlar. ---. Dolayısıyla verimli bir fikir alışverişinin ilk adımı, hangi kavramla neyin kastedildiği konusunda asgari bir ortak zemin kurmaktır.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Bu durumda taraflardan biri diğerinin iddiasını çürüttüğünü düşünürken aslında kendi tanımladığı bambaşka bir şeye itiraz etmiş olur.',
          'Ancak soyut kavramların sözlük tanımlarını ezberlemek, bilimsel araştırmalardaki bütün deneysel hataları kendiliğinden ortadan kaldırır.',
          'Buna karşılık günlük konuşma dilinde kavramların belirsiz olması toplumsal iletişimi her zaman güçlendirir.',
          'Bu nedenle hukuk metinlerinde yabancı kökenli kavramların yerine mutlaka eski deyimler tercih edilmelidir.',
          'Nitekim farklı dillerde aynı anlama gelen sözcüklerin bulunması çeviri sürecini tamamen imkânsız kılar.',
        ],
        0,
        'İki kişinin aynı sözcüğü farklı anlamlarda kullanıp ayrı düzlemlerde konuşmasının sonucunu anlatan ilk seçenek ("kendi tanımladığı bambaşka bir şeye itiraz etmiş olur") akışı ve sonraki "Dolayısıyla..." cümlesini eksiksiz bağlar.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        20,
        11,
        'Orta',
        'İklim değişikliğiyle mücadelede bireysel tüketim alışkanlıklarını değiştirmek elbette anlamlı bir adımdır; ancak tek başına yeterli değildir. Enerji üretim altyapısı fosil yakıtlara dayalı kaldığı, toplu taşıma ağları geliştirilmediği ve sanayi emisyonları etkin biçimde denetlenmediği sürece bütün sorumluluğu tek tek yurttaşların tercihlerine yüklemek gerçekçi değildir. Kalıcı çözüm, bireysel duyarlılıkla yapısal politika dönüşümlerinin aynı anda yürütülmesini gerektirir.\nBu parçada asıl vurgulanmak istenen aşağıdakilerden hangisidir?',
        [
          'Çevre sorunlarının çözümü için bireysel duyarlılık yanında kapsamlı kamusal ve yapısal düzenlemeler de şarttır.',
          'Bireysel tüketim tercihlerinin çevresel sorunlar üzerinde hiçbir olumlu etkisi yoktur.',
          'Toplu taşıma yatırımları yapılmadan sanayi üretiminin tamamen durdurulması gerekir.',
          'İklim politikalarının başarısı yalnızca uluslararası bildirgelerin imzalanmasına bağlıdır.',
          'Yurttaşların çevre bilinci arttıkça devletlerin denetim görevine olan ihtiyacı sona erer.',
        ],
        0,
        'Parça bireysel çabanın değerli olduğunu ancak altyapı, ulaşım ve sanayi denetimi gibi yapısal dönüşümler olmadan tek başına yetmeyeceğini vurgulamaktadır.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        20,
        12,
        'Orta',
        'Bir araştırmanın bilimsel değeri, kullanılan istatistiksel yöntemlerin karmaşıklığından önce araştırma sorusunun anlamlılığıyla belirlenir. Yanlış tasarlanmış bir anketten veya yanlı seçilmiş bir örneklemden elde edilen veriler üzerinde ne kadar ileri matematiksel modeller çalıştırılırsa çalıştırılsın, sonuç gerçeği yansıtmaz. Metodolojik özen, veriyi toplama anında başlar ve analiz aşamasındaki teknik ustalık bunun yerini tutamaz.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Araştırma sorusunun niteliği, kullanılan teknik araçların karmaşıklığından önce gelir.',
          'Hatalı örneklemden derlenen veriler ileri analiz yöntemleriyle güvenilir kılınamaz.',
          'Bilimsel yönteme uygunluk, daha veri toplama aşamasında gözetilmelidir.',
          'Teknik analiz başarısı, araştırma tasarımındaki temel eksiklikleri örtemez.',
          'İstatistiksel yöntemlerin kullanıldığı hiçbir araştırma bilimsel olarak güvenilir değildir.',
        ],
        4,
        'Parça yanlış veri ve tasarımın istatistikle kurtarılamayacağını söyler; istatistiksel yöntemlerin tümden güvenilmez olduğunu savunmaz.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        20,
        13,
        'İleri',
        'Kamu hizmetlerinde dijitalleşmenin başarı öyküsü anlatılırken çoğu zaman yalnızca çevrim içi platforma taşınan işlem sayısı öne çıkarılır. Oysa eski karmaşık bürokratik adımları olduğu gibi dijital ekrana aktarmak, işlemi basitleştirmek değil yalnızca kâğıt yığınını ekran yığınına dönüştürmektir. Gerçek dijital dönüşüm, mevzuat ve iş akışlarını sadeleştirerek yurttaşın zamandan ve emekten tasarruf etmesini sağlamalıdır.\nBu parçada eleştirilen yaklaşım aşağıdakilerden hangisidir?',
        [
          'Mevcut karmaşık bürokratik süreçleri sadeleştirmeden yalnızca elektronik ortama aktarmayı gerçek dönüşüm saymak',
          'Kamu kurumlarında çevrim içi başvuru seçeneklerinin sayısını kademeli olarak artırmak',
          'Yurttaşların işlem süresini kısaltmak için kurumlar arası veri paylaşımını geliştirmek',
          'Dijital hizmetlerin erişilebilirliğini artırmak amacıyla kullanıcı arayüzlerini sadeleştirmek',
          'Elektronik işlemlerde kişisel verilerin korunmasına yönelik güvenlik önlemleri almak',
        ],
        0,
        'Parça karmaşık bürokratik adımları sadeleştirmeden ekrana taşıyarak "kâğıt yığınını ekran yığınına dönüştüren" yüzeyselliği eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        20,
        14,
        'Orta',
        'Bir dilin geleceğini belirleyen temel etken, yalnızca okul kitaplarında öğretilen kuralların sayısı değildir. Genç kuşakların o dilde düşünmekten, espri yapmaktan, bilim ve sanat üretmekten keyif alıp almadığı asıl belirleyicidir. Kendi ana dilinde çağdaş dünyayı ifade etme imkânı bulamayan toplumlarda dil, yalnızca ev içi duygusal bir hatıraya dönüşme riskiyle karşılaşır.\nBu parçadan hareketle aşağıdakilerden hangisi söylenebilir?',
        [
          'Bir dilin canlılığını koruması, bilimden sanata çağdaş yaşamın her alanında üretken biçimde kullanılmasına bağlıdır.',
          'Dil bilgisi kurallarının okul müfredatından tamamen çıkarılması dilin gelişimini hızlandırır.',
          'Genç kuşakların konuşma dilinde yeni sözcükler türetmesi ana dilin yapısını her zaman bozar.',
          'Bir dilin yalnızca aile içinde konuşulması onun uluslararası bilim dili olması için yeterlidir.',
          'Yazılı edebiyat ürünlerinin azalması konuşma dilinin söz varlığını doğrudan zenginleştirir.',
        ],
        0,
        'Parça dilin yaşamasının yalnızca kurallarla değil, genç kuşakların bilim, sanat ve gündelik düşüncede o dili üretken biçimde kullanabilmesiyle mümkün olduğunu belirtmektedir.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        20,
        15,
        'Orta',
        `${T20_PARCA_15_16}\nBu parçada yapay zekâ araçlarının taslak üretme hızına karşılık insanın ayırt edici rolü olarak aşağıdakilerden hangisi vurgulanmaktadır?`,
        [
          'Üretilen içeriklerden hangisinin insani, etik ve tarihsel bir anlam taşıdığını değerlendirebilmek',
          'Teknik yazılımların algoritmik hızından daha kısa sürede çok sayıda görsel üretmek',
          'Otomasyon sistemlerinin üretim maliyetlerini hesaplayarak bütçe raporu hazırlamak',
          'Tarihî belgelerin tamamını dijital ortama geçirip sınıflandırmak',
          'İçerik üretim süreçlerinde eleştirel bakış açısını tamamen devre dışı bırakmak',
        ],
        0,
        'İkinci cümlede hangi taslağın insani bir deneyime, etik bir soruya veya tarihsel bir bağlama dokunduğuna karar verenin bilinçli özne olarak insan olduğu vurgulanmaktadır.',
        'Bağlı Paragraf · Ana Düşünce'
      ),
      qTurkce(
        20,
        16,
        'İleri',
        `${T20_PARCA_15_16}\nBu parçaya göre gelecekte asıl farkı yaratacak olan nitelik aşağıdakilerden hangisidir?`,
        [
          'Neyin neden söylenmeye değer olduğunu kavrayabilen eleştirel düşünme yetisi',
          'Aynı anda farklı dijital platformlarda en yüksek içerik sayısına ulaşabilme hızı',
          'Otomasyon araçlarının donanım ve enerji tüketimini en aza indirme becerisi',
          'Bireysel yaratıcılığı maliyet ve hız ölçütlerine bütünüyle uyarlama yaklaşımı',
          'Geçmişteki tüm sanat akımlarını hiçbir eleştiri süzgecinden geçirmeden yineleme eğilimi',
        ],
        0,
        'Son cümlede gelecekte asıl farkın daha hızlı üretenlerde değil, neyin neden söylenmeye değer olduğunu kavrayabilen eleştirel zihinlerde ortaya çıkacağı belirtilmiştir.',
        'Bağlı Paragraf · Çıkarım'
      ),
      qTurkce(
        20,
        17,
        'Orta',
        `${T20_MANTIK_17_20}\nBu bilgilere göre yarışı 1., 3. ve 5. sıralarda bitiren atletler sırasıyla aşağıdakilerden hangisidir?`,
        [
          'Mert – Okan – Kaan',
          'Okan – Mert – Kaan',
          'Mert – Tarık – Kaan',
          'Tarık – Okan – Mert',
          'Mert – Okan – Tarık',
        ],
        0,
        '2. sırada Selim (Beyaz), 4. sırada Yeşil formalı atlet vardır. Kaan (Kırmızı), Tarık’tan hemen sonraki sırada olduğuna göre boş kalan tek ardışık ikili 4. ve 5. sıralardır (çünkü 2. sırada Selim vardır, 4. sırada Yeşil forma olduğu için Kırmızı formalı Kaan 4 olamaz). Dolayısıyla 4. sıra Tarık (Yeşil), 5. sıra Kaan (Kırmızı) olur. 1. sıra Okan olmadığından 1. sıra Mert (Mavi), 3. sıra Okan (Sarı) olarak kesinleşir.',
        'Sözel Mantık · Sıralama'
      ),
      qTurkce(
        20,
        18,
        'Orta',
        `${T20_MANTIK_17_20}\nBu bilgilere göre 3. sırada yarışı bitiren atlet ve forma rengi aşağıdakilerden hangisidir?`,
        [
          'Okan – Sarı',
          'Mert – Mavi',
          'Tarık – Yeşil',
          'Okan – Mavi',
          'Kaan – Kırmızı',
        ],
        0,
        '1. sıra Mert (Mavi), 2. sıra Selim (Beyaz), 3. sıra Okan (Sarı), 4. sıra Tarık (Yeşil), 5. sıra Kaan (Kırmızı) şeklindedir.',
        'Sözel Mantık · Eşleştirme'
      ),
      qTurkce(
        20,
        19,
        'İleri',
        `${T20_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'Mavi formalı atlet yarışı 1. sırada bitirmiştir.',
          'Tarık yarışı Selim’den sonraki bir sırada bitirmiştir.',
          'Sarı formalı atlet, Kaan’dan önceki sıralardan birindedir.',
          'Mert ile Kaan’ın sıraları arasında üç atlet vardır.',
          'Okan yarışı Tarık’tan sonraki bir sırada bitirmiştir.',
        ],
        4,
        'Okan 3. sırada, Tarık ise 4. sırada yarışı tamamlamıştır; dolayısıyla Okan Tarık’tan sonraki değil, hemen önceki sıradadır.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        20,
        20,
        'İleri',
        `${T20_MANTIK_17_20}\nYarışı bitiren atletlerin forma renkleri 1. sıradan 5. sıraya doğru aşağıdakilerin hangisinde doğru sıralanmıştır?`,
        [
          'Mavi – Beyaz – Sarı – Yeşil – Kırmızı',
          'Mavi – Beyaz – Yeşil – Sarı – Kırmızı',
          'Sarı – Beyaz – Mavi – Yeşil – Kırmızı',
          'Mavi – Sarı – Beyaz – Yeşil – Kırmızı',
          'Beyaz – Mavi – Sarı – Yeşil – Kırmızı',
        ],
        0,
        '1: Mert (Mavi), 2: Selim (Beyaz), 3: Okan (Sarı), 4: Tarık (Yeşil), 5: Kaan (Kırmızı) sırası 1’den 5’e Mavi – Beyaz – Sarı – Yeşil – Kırmızı olarak dizilir.',
        'Sözel Mantık · Renk Sıralaması'
      ),
    ]
  ),
];
