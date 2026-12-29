import { AnayasaTestPack } from '../../../types/exam';
import { buildTurkcePack, qTurkce } from './helpers';

const T1_PARCA_15_16 =
  'Metin: Modern kent mimarisi, yalnızca barınma ve ulaşım gereksinimlerini karşılayan fiziksel bir kabuk değil; bireylerin karşılaşma biçimlerini, kamusal hafızayı ve gündelik ritmi sessizce biçimlendiren bir toplumsal metindir. Ne var ki son yıllarda hızla çoğalan kapalı konut yerleşkeleri, sokağı ortak yaşamın sahnesi olmaktan çıkarıp yalnızca bir geçiş koridoruna indirgemektedir. Böylece kent, farklı toplumsal kesimlerin birbirini tanıdığı bir müzakere alanı olma niteliğini yitirmekte; yerini güvenlik gerekçesiyle örülmüş görünmez duvarlara bırakmaktadır.';

const T1_MANTIK_17_20 =
  'Bilgiler: Bir kütüphanede soldan sağa 1’den 5’e kadar numaralandırılmış beş masada Ayşe, Berk, Can, Derya ve Emre tek başlarına oturmakta ve her biri Tarih, Felsefe, Roman, Sosyoloji ve Ekonomi türlerinden farklı bir kitap okumaktadır.\n• Derya 4. masadadır.\n• Roman okuyan kişi 2. masadadır.\n• Can, Ekonomi okumaktadır ve hem Derya hem de Berk ile yan yana oturmaktadır.\n• Tarih okuyan kişi en uç masalardan birindedir (1 veya 5).\n• Ayşe Felsefe okumaktadır ve 1. masada değildir.';

const T2_PARCA_15_16 =
  'Metin: Bilimsel ilerleme çoğu kez kesintisiz, düz bir çizgi boyunca yeni doğruların eski doğruların üzerine eklenmesiyle açıklanır. Oysa bilim tarihi, köklü kırılmaların ve yerleşik açıklamaların yetersiz kaldığı "bunalım" dönemlerinin ürünüdür. Bir kuram, açıklayamadığı aykırı gözlemler arttıkça sarsılır ve yerini dünyayı bambaşka kavramlarla okuyan yeni bir çerçeveye bırakır. Dolayısıyla bilimde asıl sıçrama, herkesin bildiği yanıtları tekrar etmekten değil, kimsenin sormaya cesaret edemediği soruları ciddiye almaktan doğar.';

const T2_MANTIK_17_20 =
  'Bilgiler: Kemal, Lale, Murat, Nil ve Ozan adlı beş müfettiş, pazartesiden cumaya kadar beş iş günü boyunca her gün yalnızca bir kişi olacak şekilde Akyazı, Bafra, Cide, Datça ve Enez ilçelerini denetleyecektir. Her ilçe yalnızca bir kez denetlenecektir.\n• Nil, çarşamba günü denetim yapacaktır.\n• Lale, Cide ilçesini salı veya perşembe günü denetleyecektir.\n• Murat’ın Akyazı denetiminden hemen sonraki gün Ozan, Bafra’yı denetleyecektir.\n• Datça denetimi, Enez denetiminden sonraki bir günde yapılacaktır.\n• Kemal, cuma günü denetim yapmayacaktır.';

const T3_PARCA_15_16 =
  'Metin: Çeviri yalnızca bir dildeki sözcükleri başka bir dildeki sözlük karşılıklarıyla değiştirme işlemi değildir; iki farklı kültür dünyası arasında ince bir denge kurma sanatıdır. Çevirmen, kaynak metnin yalnızca ne söylediğini değil, o düşünceyi hangi tonda, hangi çağrışım ağı ve sessizlikle söylediğini de duymak zorundadır. Aksi hâlde biçimsel olarak hatasız görünen bir metin bile okurun ruhunda hiçbir yankı uyandırmayan cansız bir kopyaya dönüşür.';

const T3_MANTIK_17_20 =
  'Bilgiler: Ahmet, Burcu, Cenk, Deniz, Ela, Fatih ve Gizem adlı yedi uzman; İmar, Maliye ve Hukuk birimlerinde görev yapmaktadır. İmar biriminde 2, Maliye biriminde 2, Hukuk biriminde ise 3 uzman çalışmaktadır.\n• Ahmet ve Deniz aynı birimdedir; ancak bu birim Hukuk değildir.\n• Burcu Hukuk birimindedir ve Gizem ile aynı birimde çalışmaktadır.\n• Fatih İmar biriminde değildir ve Gizem ile farklı birimlerde görev yapmaktadır.\n• Ela Maliye biriminde çalışmamaktadır.';

const T4_PARCA_15_16 =
  'Metin: Dijital arşivleme, insanlığın kültürel mirasını fiziksel yıpranmadan kurtararak erişilebilirliği artırsa da yeni bir kırılganlık üretmektedir. Kâğıt üzerine basılmış bir belge uygun koşullarda yüzyıllarca okunabilirken, dijital bir dosya yalnızca birkaç on yılda değişen yazılım ve donanım biçimleri yüzünden açılamaz hâle gelebilmektedir. Bu nedenle bugünün dijital belleği, sürekli bakım ve göç (biçim yenileme) yapılmadığı takdirde tarihin en sessiz unutuşuna sürüklenme riski taşımaktadır.';

const T4_MANTIK_17_20 =
  'Bilgiler: Bir sempozyumun 10.00, 13.00 ve 16.00 oturumlarının her birinde tam iki konuşmacı yer alacaktır. Konuşmacılar Pınar, Reha, Selim, Tarık, Uğur ve Yasemin’dir.\n• Tarık 10.00 oturumunda yer almamaktadır.\n• Selim ve Pınar aynı oturumdadır.\n• Uğur, Reha’dan hemen sonraki oturumda konuşacaktır.\n• Yasemin 16.00 oturumunda değildir ve Tarık ile aynı oturumda yer almamaktadır.\n• Reha 13.00 oturumunda konuşmayacaktır.';

const T5_PARCA_15_16 =
  'Metin: Hukuk kurallarının toplumsal meşruiyeti, yalnızca devletin zor kullanma tekeline dayanmasıyla sağlanamaz; yurttaşların o kuralları kendi adalet duygularıyla bağdaşır bulması gerekir. Bir yasa metni şeklen kusursuz biçimde yürürlüğe konulsa bile günlük hayatın gerçeklerinden ve hakkaniyet ölçüsünden koptuğunda toplum içinde sessiz bir dirençle karşılaşır. Gücünü salt yaptırımdan alan bir düzen süreklilik değil, yalnızca geçici bir itaat üretebilir.';

const T5_MANTIK_17_20 =
  'Bilgiler: Alttan üste doğru 1’den 5’e kadar numaralandırılmış beş katlı bir dolabın her rafında Kırmızı, Mavi, Sarı, Yeşil ve Beyaz renkli kutulardan biri bulunmakta; bu kutuların içinde ise Personel, İhale, Denetim, Bütçe ve Arşiv dosyalarından farklı biri yer almaktadır.\n• Beyaz kutu 3. raftadır ve içinde Bütçe dosyası vardır.\n• Sarı kutu, Mavi kutunun hemen üstündeki raftadır.\n• İhale dosyası en alt (1) veya en üst (5) raftaki Yeşil kutudadır.\n• Denetim dosyası Kırmızı kutudadır ve 2. raftadır.\n• Arşiv dosyası Sarı kutuda değildir.';

export const TURKCE_PACKS_01_05: AnayasaTestPack[] = [
  buildTurkcePack(
    1,
    'Türkçe Test 01: Akademik Anlam, Yapı, Paragraf ve Sözel Mantık I',
    'ÖSYM Kaymakamlık formatında sözcük-cümle anlamı, yazım-anlatım, paragraf ve masa sıralama mantığı',
    [
      qTurkce(
        1,
        1,
        'Orta',
        'Toplumsal dönüşümleri yalnızca iktisadi göstergeler üzerinden okumaya çalışmak, insan eylemlerinin kültürel ve ahlaki dokusunu ----; bu tek boyutlu bakış açısı, tarihî olayları anlamada ---- bir yaklaşıma dönüşür.',
        [
          'göz ardı etmek anlamına gelir — indirgemeci',
          'bütüncül biçimde açıklar — kapsayıcı',
          'gereğinden fazla yüceltir — tarafsız',
          'somut verilere dayandırır — nesnel',
          'hukuki zemine oturtur — çoğulcu',
        ],
        0,
        'Bir olguyu tek nedene bağlamak diğer boyutları dışlamak (göz ardı etmek) ve karmaşık gerçeği basite indirmek (indirgemeci) demektir.',
        'Boşluk Doldurma — Kavramsal Uyum'
      ),
      qTurkce(
        1,
        2,
        'İleri',
        'Büyük şehirlerde zamanın hızlanması bireylere daha çok iş üretme ---- sunsa da zihinsel dinginliği ---- için derinlikli düşüncenin filizlenmesini giderek zorlaştırmaktadır.',
        [
          'olanağı — aşındırdığı',
          'zorunluluğu — beslediği',
          'engeli — pekiştirdiği',
          'gerekçesi — çoğalttığı',
          'maliyeti — onardığı',
        ],
        0,
        'İlk kısımda olumlu bir imkân ("olanağı sunsa da"), ikinci kısımda "-sa da" karşıtlığı gereği olumsuz bir etki ("aşındırdığı") yer almalıdır.',
        'Boşluk Doldurma — Karşıtlık İlişkisi'
      ),
      qTurkce(
        1,
        3,
        'Orta',
        '"Kendi döneminin alkışlarına kulak tıkamayı başaramayan yazarlar, geleceğin sessizliğinde yankı bulacak kalıcı metinler kuramazlar." cümlesindeki "döneminin alkışlarına kulak tıkamak" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Güncel beğenilerin ve anlık övgülerin yönlendirmesine kapılmadan bağımsız üretebilmek',
          'Okur kitlesinin dil düzeyinden tamamen kopuk, anlaşılmaz bir üslup seçmek',
          'Edebiyat eleştirmenlerinin tüm teknik uyarılarını küçümsemek',
          'Toplumsal sorunlara tamamen sırt çevirip yalnızca bireysel temalar işlemek',
          'Çağdaş yazarların eserlerini okumayı tümüyle reddetmek',
        ],
        0,
        '"Döneminin alkışları" güncel ve geçici beğeniyi ifade eder; ona kulak tıkamak geçici övgülerin güdümüne girmeden kalıcı değere odaklanmaktır.',
        'Söz Öbeği Anlamı'
      ),
      qTurkce(
        1,
        4,
        'İleri',
        '"Tarihsel bilgi, geçmişte yaşanmış olayların soğuk bir dökümü değil; bugünün sorunlarını anlamlandırmak üzere kurulan eleştirel bir diyalogdur." yargısından kesin olarak çıkarılabilecek sonuç aşağıdakilerden hangisidir?',
        [
          'Geçmişin incelenmesi, günümüzü kavrama çabasıyla etkileşim içinde yürütülür.',
          'Tarih bilimi yalnızca sözlü tanıklıklara dayalı öznel bir disiplindir.',
          'Geçmiş olayların kronolojik sırası çağdaş tarihçiler için önemsizdir.',
          'Tarihsel belgeler bugünün siyasi çıkarlarına göre yeniden yazılmalıdır.',
          'Günümüz sorunlarının çözümü yalnızca eski geleneklerin tekrarında yatar.',
        ],
        0,
        'Cümle tarihin salt olay listesi olmadığını, bugünü anlamak amacıyla geçmişle eleştirel bir bağ ("diyalog") kurduğunu kesin biçimde belirtmektedir.',
        'Cümleden Kesin Çıkarım'
      ),
      qTurkce(
        1,
        5,
        'İleri',
        '(I) Sanat eseri, üretildiği dönemin toplumsal koşullarından tamamen soyutlanarak açıklanamaz. (II) Çünkü sanatçının seçtiği imgeler bile yaşadığı çağın kaygılarından beslenir. (III) Bununla birlikte büyük yapıtlar, doğdukları çevrenin sınırlarını aşarak başka çağların insanına da seslenmeyi başarır. (IV) Böylece eser, hem tarihî bir tanıklığa dönüşür hem de evrensel bir güncellik kazanır. (V) Bu evrensellik, eleştirmenlerin yapıt üzerinde aynı görüşte birleşmesiyle ortaya çıkar.\nNumaralanmış cümlelerle ilgili aşağıdakilerden hangisi yanlıştır?',
        [
          'V. cümlede bir yapıtın kalıcı olmasının tek ölçütü olarak uzman uzlaşısı kanıtlanmıştır.',
          'I. cümlede sanat yapıtını değerlendirmeye ilişkin olumsuz bir yargı dile getirilmiştir.',
          'II. cümlede kendisinden önceki yargının gerekçesi açıklanmıştır.',
          'III. cümlede eserin zamansal ve mekânsal sınırları aşabilme gücü vurgulanmıştır.',
          'IV. cümlede önceki cümlede belirtilen durumun ikili sonucu özetlenmiştir.',
        ],
        0,
        'V. cümlede öznel bir görüş/iddia ileri sürülmüştür; herhangi bir nesnel "kanıtlanma" söz konusu değildir.',
        'Numaralanmış Cümlelerin Çözümlenmesi'
      ),
      qTurkce(
        1,
        6,
        'Orta',
        'Aşağıdaki cümlelerin hangisinde yazım veya noktalama yanlışı yapılmıştır?',
        [
          'Yeni yönetmelik Türkiye Büyük Millet Meclisi’nde yoğun tartışmaların ardından kabul edildi.',
          'Edebiyat eleştirmeni, yapıtın biçimsel kurgusunu oldukça başarılı bulduğunu belirtti.',
          'Son yıllarda yapılan kazılarda Anadolu’nun pek çok yerinde yeni buluntulara rastlandı.',
          'Bu konudaki görüşlerimizi Türk Dil Kurumunun yayımladığı kılavuza göre düzenledik.',
          'Bilim insanları; gözlem, deney ve akıl yürütme yöntemlerini birlikte kullanır.',
        ],
        0,
        'Kurum, kuruluş ve kurul adlarına gelen ekler kesme işaretiyle ayrılmaz; "Türkiye Büyük Millet Meclisinde" biçiminde yazılmalıdır.',
        'Yazım Kuralları — Kurum Adları'
      ),
      qTurkce(
        1,
        7,
        'Orta',
        'Aşağıdaki cümlelerin hangisinde bir anlatım bozukluğu vardır?',
        [
          'Bölgeye gönderilen yardım malzemeleri en kısa sürede ihtiyaç sahiplerine ulaştırılacak ve dağıtımını gönüllüler yapacaktır.',
          'Uzun süren kuraklık nedeniyle tarımsal verimde ciddi bir düşüş gözlendi.',
          'Yazarın son romanı, kurgusundaki sağlamlık ve yalın diliyle okurların ilgisini çekti.',
          'Toplantıda alınan kararların uygulanıp uygulanmayacağı önümüzdeki hafta netleşecek.',
          'Araştırmacılar, elde ettikleri verileri karşılaştırarak ortak bir sonuca ulaştı.',
        ],
        0,
        '"...yardım malzemeleri ... ulaştırılacak ve (onların) dağıtımını gönüllüler yapacaktır" cümlesinde tamlayan eksikliği kaynaklı anlatım bozukluğu vardır.',
        'Anlatım Bozukluğu — Tamlayan Eksikliği'
      ),
      qTurkce(
        1,
        8,
        'Orta',
        '(I) Kitle iletişim araçlarının yaygınlaşmasıyla birlikte bilgiye erişim hızı tarihte görülmemiş ölçüde artmıştır. (II) Bu hızlanma, bireylerin gündelik olaylardan anında haberdar olmasını kolaylaştırmaktadır. (III) Ne var ki içeriğin doğruluğunu denetleyecek zamanın azalması yüzeysel bir okuma alışkanlığı doğurmaktadır. (IV) Basılı gazetelerin kâğıt maliyetleri son on yılda döviz kurlarına bağlı olarak yükselmiştir. (V) Sonuçta birey çok sayıda veriye maruz kalmasına karşın olaylar arasında sağlıklı bağ kurmakta güçlük çekmektedir.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        3,
        'Parça bilginin hızlanmasının okuma ve anlama derinliği üzerindeki etkisini işlerken IV. cümle kâğıt maliyetlerine geçerek akışı bozmaktadır.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        1,
        9,
        'İleri',
        '(I) Hukuk devleti ilkesi, yalnızca yurttaşların değil yöneticilerin de önceden belirlenmiş kurallara bağlı olmasını gerektirir. (II) Ancak yasaların sık ve öngörülemez biçimde değiştirilmesi bu güvenlik duygusunu hızla aşındırır. (III) Böylece birey, hangi eylemin ne tür bir hukuki sonuç doğuracağını önceden kestirebilir. (IV) Bu belirlilik ortamı toplumsal güvenin ve iktisadi istikrarın temel dayanağıdır. (V) Dolayısıyla kural koyucunun istikrarı gözetmesi keyfîliği önlemenin baş koşuludur.\nBu parçadaki anlam bütünlüğünün sağlanması için numaralanmış cümlelerden hangilerinin yer değiştirmesi gerekir?',
        ['I ve II', 'II ve III', 'II ve IV', 'III ve IV', 'IV ve V'],
        2,
        'I. cümleden sonra "Böylece birey..." (III) ve ardından "Bu belirlilik ortamı..." (IV) gelmelidir; II. cümledeki "ancak... bu güvenlik duygusunu aşındırır" yargısı IV’ten sonra, V’ten önce yer almalıdır (II ve IV yer değiştirmelidir).',
        'Paragraf Yapısı — Yer Değiştirme'
      ),
      qTurkce(
        1,
        10,
        'Orta',
        'Klasik iktisat kuramları insanı yalnızca kendi çıkarını en çoklaştıran rasyonel bir hesaplayıcı olarak tasarlamıştır. ----. Oysa davranışsal iktisat çalışmaları, bireylerin karar verirken çoğu kez alışkanlıklardan, duygusal önyargılardan ve toplumsal normlardan etkilendiğini ortaya koymaktadır.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Bu varsayım, karmaşık insan psikolojisini matematiksel modellere sığdırma arzusundan doğmuştur',
          'Bu yüzden tarihteki bütün ekonomik krizler aynı yöntemle kolayca öngörülmüştür',
          'Ancak devlet bütçelerinin düzenlenmesinde yalnızca tarım verileri kullanılmıştır',
          'Buna göre bireylerin tüm tüketim alışkanlıkları çocuklukta sabitlenmektedir',
          'Dolayısıyla klasik kuramlar psikoloji biliminin bütün bulgularını başından beri esas almıştır',
        ],
        0,
        'Boşluktan önce klasik iktisadın rasyonel insan varsayımı, sonrasında ise "Oysa..." ile bunun eleştirisi yer aldığından boşlukta bu varsayımın gerekçesi açıklanmalıdır.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        1,
        11,
        'Orta',
        'Bir düşünce insanını değerli kılan şey, ürettiği yanıtların kesinliğinden ziyade sorduğu soruların açtığı ufuktur. Çünkü her kesin yanıt bir tartışmayı kapatırken, iyi sorulmuş bir soru başka zihinlerin de katılabileceği yeni düşünme patikaları açar. Zamanla bilimsel veriler değişip eski yanıtlar geçerliliğini yitirse bile, o ilk merakın yarattığı entelektüel gerilim canlılığını korur.\nBu parçadan aşağıdakilerden hangisi çıkarılabilir?',
        [
          'Düşünsel üretkenliği besleyen asıl güç, sorgulamayı sürdüren nitelikli sorulardır.',
          'Yanıtları kesinleşmemiş kuramlar bilimsel değer taşımaktan uzaktır.',
          'Eski dönem filozoflarının sorduğu sorular günümüz için anlamını yitirmiştir.',
          'Bilimsel veriler değiştikçe soru sormanın önemi giderek azalmaktadır.',
          'Her soru yalnızca tek ve değişmez bir yanıta ulaşmak için sorulur.',
        ],
        0,
        'Parçada yanıtların zamanla eskiyebildiği, buna karşılık iyi soruların düşünceyi canlı tuttuğu ve yeni yollar açtığı vurgulanmaktadır.',
        'Paragraf Yorumu — Ana Düşünce'
      ),
      qTurkce(
        1,
        12,
        'İleri',
        'Anadil yalnızca düşüncelerimizi dışa vurduğumuz tarafsız bir araç değil, dünyayı algılayış biçimimizi belirleyen görünmez bir mercektir. Bir dilin söz varlığındaki ayrıntılar, o dili konuşan toplumun doğayla, zamanla ve insan ilişkileriyle kurduğu bağın izlerini taşır. Bu nedenle yeni bir dil öğrenmek, aynı nesnelere farklı bir sözlükten bakmaktan öte, varlığı başka bir duyarlılıkla yeniden düzenlemeyi deneyimlemektir.\nBu parçada aşağıdakilerden hangisine değinilmemiştir?',
        [
          'Yabancı dillerin zamanla anadilin söz varlığını tamamen yoksullaştırdığına',
          'Dilin yalnızca bir iletişim aracı olmayıp algıyı şekillendirdiğine',
          'Söz varlığının bir toplumun yaşam ve doğa deneyimini yansıttığına',
          'Yeni bir dil öğrenmenin bakış açısı farklılığı kazandırdığına',
          'Dil ile toplumsal duyarlılık arasında doğrudan bir ilişki bulunduğuna',
        ],
        0,
        'Parçada yabancı dillerin anadili yoksullaştırdığına dair bir ifadeye yer verilmemiştir.',
        'Paragrafta Değinilmeyen Düşünce'
      ),
      qTurkce(
        1,
        13,
        'Orta',
        'İyi bir eleştirmen, incelediği yapıtı kendi kişisel zevklerinin dar kalıbına sığdırmaya kalkışmaz. Önce eserin kendi içinde kurduğu dünyayı ve o dünyanın koyduğu kuralları anlamaya çalışır; ardından yapıtın kendi koyduğu hedeflere ne ölçüde ulaşabildiğini sorgular. Kendi estetik beklentilerini evrensel yasa sanan eleştirmen ise eseri değil, yalnızca kendi önyargılarını anlatmış olur.\nBu parçaya göre yazarın eleştirdiği tutum aşağıdakilerden hangisidir?',
        [
          'Eseri kendi iç tutarlılığı içinde değerlendirmek yerine kişisel beğenileri tek ölçüt saymak',
          'Yapıtın dil ve anlatım özelliklerini ayrıntılı biçimde incelemek',
          'Okurlara aynı türde eserler arasında karşılaştırma yapmayı önermek',
          'Sanatçının önceki eserleriyle son yapıtı arasındaki bağa dikkat çekmek',
          'Eleştiri yazılarında açık ve anlaşılır bir üslup tercih etmek',
        ],
        0,
        'Son cümlede kişisel estetik beklentileri mutlak yasa sanarak yapıtı kendi ölçüleri dışında yargılayan eleştirmen tutumu eleştirilmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        1,
        14,
        'İleri',
        'Sözlü kültürden yazılı kültüre geçiş, bilginin saklanma biçimini değiştirmekle kalmamış, insan düşüncesinin soyutlama kapasitesini de dönüştürmüştür. Sözlü kültürde bilginin unutulmaması için kalıp ifadeler, ritim ve tekrar zorunluyken; yazı, zihni ezber yükünden kurtararak eleştirel çözümlemeye ve uzun soluklu mantıksal çıkarımlara alan açmıştır. Ne var ki yazının sunduğu bu kalıcılık, yüz yüze iletişimin doğaçlama canlılığını ve ortak duygusal atmosferini bir ölçüde geri plana itmiştir.\nBu parçadan aşağıdaki yargılardan hangisine ulaşılamaz?',
        [
          'Yazılı kültürün ortaya çıkmasıyla sözlü anlatım gelenekleri tamamen yok olmuştur.',
          'Sözlü aktarımda bilginin korunması için yineleme ve ritimden yararlanılmıştır.',
          'Yazı, belleğin ezber yükünü hafifletip soyut düşünmeyi kolaylaştırmıştır.',
          'İletişim aracındaki değişim yalnızca biçimsel değil zihinsel sonuçlar da doğurmuştur.',
          'Yazılı kültür kazanımlarının yanında bazı etkileşimsel kayıplara da yol açmıştır.',
        ],
        0,
        'Parçada yüz yüze iletişimin canlılığının "bir ölçüde geri plana itildiği" belirtilmiş, sözlü geleneklerin "tamamen yok olduğu" söylenmemiştir.',
        'Paragraftan Çıkarılamayacak Yargı'
      ),
      qTurkce(
        1,
        15,
        'Orta',
        T1_PARCA_15_16 +
          '\n\nBu parçaya göre kapalı konut yerleşkelerinin yaygınlaşmasının yol açtığı temel olumsuzluk aşağıdakilerden hangisidir?',
        [
          'Kent mekânının farklı kesimleri buluşturan kamusal etkileşim ve tanışma işlevini yitirmesi',
          'Konutların mimari dayanıklılığının eski yapılara kıyasla azalması',
          'Şehir içi ulaşım sürelerinin güvenlik noktaları nedeniyle uzaması',
          'Geleneksel yapı malzemelerinin üretim maliyetlerinin artması',
          'Nüfus artış hızının merkez ilçelerden çevreye doğru düşmesi',
        ],
        0,
        'Metinde kapalı yerleşkelerin sokağı geçiş koridoruna indirgediği ve farklı toplumsal kesimlerin birbirini tanıdığı kamusal müzakere alanını yok ettiği anlatılmaktadır.',
        'Çoklu Paragraf Analizi — Neden-Sonuç'
      ),
      qTurkce(
        1,
        16,
        'İleri',
        T1_PARCA_15_16 +
          '\n\nBu parçada geçen "görünmez duvarlar" sözüyle aşağıdakilerden hangisi vurgulanmaktadır?',
        [
          'Toplumsal kesimler arasındaki iletişim kopukluğu ve mekânsal ayrışma',
          'Modern yapılarda kullanılan şeffaf cam cephe teknolojileri',
          'Kent planlamasında yeşil alanların yeterince ayrılmaması',
          'Mimarlık eğitiminde geleneksel sanatların ihmal edilmesi',
          'Tarihî eserlerin koruma bantlarıyla çevrilmesi',
        ],
        0,
        '"Görünmez duvarlar", güvenlik gerekçesiyle farklı toplumsal kesimlerin karşılaşmasını engelleyen sosyal ve mekânsal ayrışmayı simgelemektedir.',
        'Çoklu Paragraf Analizi — İmgesel İfade'
      ),
      qTurkce(
        1,
        17,
        'Orta',
        T1_MANTIK_17_20 +
          '\n\nBuna göre 1’den 5’e kadar masalarda oturan kişiler ve okudukları kitaplarla ilgili aşağıdakilerden hangisi kesinlikle doğrudur?',
        [
          'Can 3. masada Ekonomi okumaktadır.',
          'Emre 5. masada Tarih okumaktadır.',
          'Berk 1. masada Roman okumaktadır.',
          'Derya 4. masada Felsefe okumaktadır.',
          'Ayşe 3. masada Sosyoloji okumaktadır.',
        ],
        0,
        'Derya 4. masadadır. Can hem Derya(4) hem Berk ile yan yana olduğundan Can 5 olamaz (yalnız 4 ile komşu olur); dolayısıyla Can=3 (Ekonomi) ve Berk=2 (Roman)’dir. Ayşe(Felsefe) 1’de olamayacağından Ayşe=5 (Felsefe), Emre=1 (Tarih) ve Derya=4 (Sosyoloji) olur.',
        'Sözel Mantık — Sıralama ve Eşleştirme'
      ),
      qTurkce(
        1,
        18,
        'İleri',
        T1_MANTIK_17_20 + '\n\nBuna göre 1. masada oturan kişi ve okuduğu kitap aşağıdakilerden hangisidir?',
        [
          'Emre — Tarih',
          'Berk — Roman',
          'Ayşe — Felsefe',
          'Can — Ekonomi',
          'Emre — Sosyoloji',
        ],
        0,
        'Kesin yerleşime göre: 1: Emre (Tarih), 2: Berk (Roman), 3: Can (Ekonomi), 4: Derya (Sosyoloji), 5: Ayşe (Felsefe).',
        'Sözel Mantık — Kesin Çıkarım'
      ),
      qTurkce(
        1,
        19,
        'Orta',
        T1_MANTIK_17_20 + '\n\nBuna göre Derya’nın okuduğu kitap türü aşağıdakilerden hangisidir?',
        ['Sosyoloji', 'Tarih', 'Roman', 'Felsefe', 'Ekonomi'],
        0,
        'Emre Tarih, Berk Roman, Can Ekonomi ve Ayşe Felsefe okuduğuna göre 4. masadaki Derya’ya Sosyoloji kalır.',
        'Sözel Mantık — Kalan Eşleştirme'
      ),
      qTurkce(
        1,
        20,
        'İleri',
        T1_MANTIK_17_20 + '\n\nAşağıdakilerden hangisi yan yana masalarda oturan iki kişiden biri DEĞİLDİR?',
        [
          'Berk ile Ayşe',
          'Emre ile Berk',
          'Berk ile Can',
          'Can ile Derya',
          'Derya ile Ayşe',
        ],
        0,
        'Masalar 1:Emre, 2:Berk, 3:Can, 4:Derya, 5:Ayşe şeklindedir; dolayısıyla Berk(2) ile Ayşe(5) yan yana değildir.',
        'Sözel Mantık — Konum İlişkisi'
      ),
    ]
  ),
  buildTurkcePack(
    2,
    'Türkçe Test 02: Akademik Anlam, Yapı, Paragraf ve Sözel Mantık II',
    'Kaymakamlık ÖSYM paralelinde anlam bütünlüğü, noktalama-dil bilgisi, paragraf ve gün-müfettiş mantığı',
    [
      qTurkce(
        2,
        1,
        'Orta',
        'Yönetim bilimciler, bir kurumun yalnızca yazılı mevzuatla değil, çalışanların paylaştığı ---- değerlerle ayakta durduğunu; yazılı olmayan bu kültürün karar alma süreçlerini derinden ---- vurgulamaktadır.',
        [
          'örtük — yönlendirdiğini',
          'resmî — engellediğini',
          'geçici — dondurduğunu',
          'katı — zayıflattığını',
          'yapay — belirsizleştirdiğini',
        ],
        0,
        'Yazılı mevzuatın karşısında yer alan yazılı olmayan kültür "örtük" değerlerdir ve karar süreçlerini derinden "yönlendirdiği" vurgulanır.',
        'Boşluk Doldurma — Kurum Kültürü'
      ),
      qTurkce(
        2,
        2,
        'İleri',
        'Eleştirel okuma, metnin söylediklerini olduğu gibi ---- değil; satır aralarındaki varsayımları ---- okurun kendi düşünce süzgecinden geçirmesidir.',
        [
          'benimsemek — yoklayarak',
          'reddetmek — gizleyerek',
          'ezberlemek — tekrarlayarak',
          'çarpıtmak — görmezden gelerek',
          'onaylamak — savunarak',
        ],
        0,
        'İlk kısımda edilgen kabullenme ("olduğu gibi benimsemek değil"), ikinci kısımda aktif sorgulama ("varsayımları yoklayarak") anlam bütünlüğü sağlar.',
        'Boşluk Doldurma — Eleştirel Okuma'
      ),
      qTurkce(
        2,
        3,
        'Orta',
        '"Başkalarının açtığı yolda yürüyenler, hiçbir zaman kendi ayak izlerini bırakacakları bir ufka ulaşamazlar." cümlesiyle vurgulanmak istenen temel düşünce aşağıdakilerden hangisidir?',
        [
          'Özgünlük ancak taklidi terk edip yeni ve kişisel bir arayışa cesaret etmekle kazanılır.',
          'Geçmiş birikimlerden yararlanmak yaratıcılığı her zaman tamamen ortadan kaldırır.',
          'Bir alanda başarıya ulaşmanın tek yolu öncülerin yöntemlerini eksiksiz uygulamaktır.',
          'Bireysel çaba olmaksızın toplumsal geleneklerin korunması mümkün değildir.',
          'Ortak çalışmalarda farklı düşüncelerin bir araya gelmesi uyumsuzluk yaratır.',
        ],
        0,
        '"Başkalarının açtığı yol" taklidi, "kendi ayak izleri" ise özgün ve yenilikçi üretimi simgeler.',
        'Cümle Yorumu — Mecazlı Anlam'
      ),
      qTurkce(
        2,
        4,
        'İleri',
        '(I) Toplumsal dayanışma kriz anlarında kendiliğinden güçlenen bir reflekstir. (II) Kurumsal güvenceler yeterince sağlam olmadığında bireyler arasındaki bu dayanışma ağır yükleri hafifletir.\nBu iki cümlede ifade edilenlerin anlamca doğru biçimde birleştirilmiş hâli aşağıdakilerden hangisidir?',
        [
          'Kriz dönemlerinde kendiliğinden kuvvetlenen bir refleks olan toplumsal dayanışma, kurumsal güvencelerin yetersiz kaldığı durumlarda bireylerin taşıdığı ağır yükleri hafifletir.',
          'Kurumsal güvencelerin güçlü olduğu toplumlarda kriz anları hiçbir zaman yaşanmaz.',
          'Bireylerin ağır yükleri yalnızca krizlerden önceki kurumsal planlamalarla ortadan kaldırılır.',
          'Toplumsal dayanışma kurumsal güvencelerin yerini tamamen alarak krizleri önler.',
          'Kriz dönemlerinde kurumsal güvenceler kendiliğinden devreye girdiği için bireysel dayanışmaya gerek kalmaz.',
        ],
        0,
        'Birinci seçenekte hem kriz anında güçlenen refleks tanımı hem de kurumsal eksiklikte yük hafifletme işlevi eksiksiz birleştirilmiştir.',
        'İki Cümleyi Birleştirme'
      ),
      qTurkce(
        2,
        5,
        'Orta',
        '(I) Arkeolojik kazılar yalnızca eski taş yapıları gün yüzüne çıkarmakla kalmaz. (II) Bulunan her günlük kullanım eşyası, o çağın beslenme, ticaret ve inanç alışkanlıklarına dair ipuçları sunar. (III) Bu veriler yazılı tarih belgelerinin boş bıraktığı gündelik yaşam alanlarını doldurur. (IV) Böylece sıradan insanların hikâyesi de hükümdarların tarihinin yanında görünür hâle gelir. (V) Ancak kazı alanlarının turizme açılması her zaman yerel halkın gelir düzeyini yükseltir.\nNumaralanmış cümlelerden hangisi parçanın ana düşünce doğrultusundan sapmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler arkeolojinin gündelik yaşam tarihini aydınlatma işlevini anlatırken V. cümle turizm gelirine geçerek anlam çizgisinden sapmıştır.',
        'Paragrafta Ana Çizgi — Akışı Bozan'
      ),
      qTurkce(
        2,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde kesme işaretinin veya noktalı virgülün kullanımıyla ilgili bir YANLIŞLIK vardır?',
        [
          'Anadolu’nun kültürel dokusunu inceleyen araştırmacı; bu konuda Atatürkçü’lüğün halkçı boyutunu da ele aldı.',
          'Türkçenin söz varlığını korumanın yolu, yeni kavramlara dilin kendi köklerinden karşılık üretmektir.',
          'Şiir, roman ve deneme türlerinde eser veren yazarlar; edebiyatın farklı imkânlarını bir arada denerler.',
          '1924 Anayasası’nın temel ilkeleri sonraki anayasal metinlere de önemli ölçüde kaynaklık etmiştir.',
          'Yeni düzenlemeyle birlikte Bakanlığa bağlı taşra birimlerinin yetki çerçevesi yeniden çizildi.',
        ],
        0,
        'Özel adlara getirilen yapım ekleri (-çü, -lük) ve bunlardan sonra gelen çekim ekleri kesme işaretiyle ayrılmaz: "Atatürkçülüğün" yazılmalıdır.',
        'Yazım Kuralları — Yapım Eki Sonrası Kesme'
      ),
      qTurkce(
        2,
        7,
        'Orta',
        'Aşağıdaki cümlelerin hangisinde öge dizilişine veya fiilimsi kullanımına ilişkin bir anlatım bozukluğu bulunmaktadır?',
        [
          'Yeni açılan kütüphaneye öğrenci ilgisi oldukça yoğundu ve düzenli olarak ziyaret ediyorlardı.',
          'Şehrin tarihi dokusunu korumak için hazırlanan proje, kurul üyelerince oy birliğiyle onaylandı.',
          'Edebiyat dergileri, genç kalemlerin okurla buluşmasında her dönemde önemli bir köprü kurmuştur.',
          'Toplantıda söz alan uzmanlar, iklim değişikliğinin tarımsal üretime etkilerini verilerle açıkladı.',
          'Yazar, çocukluk anılarını süslü anlatımlardan kaçınarak içten bir dille kaleme almış.',
        ],
        0,
        '"...öğrenci ilgisi yoğundu ve (öğrenciler) düzenli olarak (orayı) ziyaret ediyorlardı" cümlesinde özne ve dolaylı tümleç/nesne eksikliği vardır.',
        'Anlatım Bozukluğu — Özne ve Tümleç Eksikliği'
      ),
      qTurkce(
        2,
        8,
        'Orta',
        '(I) Bir kentin kimliği yalnızca anıtsal yapılarından değil, o kentte konuşulan dillerin, şarkıların ve mutfak kültürünün çeşitliliğinden oluşur. (II) Farklı dönemlerde kente yerleşen topluluklar, sokak adlarından bayram geleneklerine kadar pek çok iz bırakır. (III) Modern belediyecilik anlayışında altyapı ihalelerinin dijital ortamda yapılması şeffaflığı artırmaktadır. (IV) Bu katmanlı birikim korunduğunda kent, yaşayan bir açık hava müzesi niteliği kazanır. (V) Aksi hâlde tek tipleşen yapılar geçmişin bütün seslerini bastırır.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        2,
        'Parça kent kimliğinin kültürel katmanlardan beslendiğini anlatırken III. cümlede ihale şeffaflığına değinilerek akış bozulmuştur.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        2,
        9,
        'İleri',
        '(I) Özgün bir üslup geliştirmek, yazarın bir gecede ulaşabileceği zahmetsiz bir ayrıcalık değildir. (II) Ancak bu yoğun okuma sürecinin sonunda başkalarının sesinden sıyrılıp kendi cümle ritmini kurabilir. (III) Aksine yıllar süren sabırlı bir çıraklık, çok yönlü okuma ve yazma disiplini gerektirir. (IV) Yazar önce kendinden önceki büyük ustaların dil işçiliğini derinlemesine özümser. (V) Dolayısıyla kalıcı bir ses, taklitsiz bir yalnızlıktan değil geleneği sindiren emekten doğar.\nBu parçanın anlamlı bir bütün oluşturması için hangi iki cümle yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'II ve IV', 'III ve IV', 'IV ve V'],
        2,
        'I’den sonra "Aksine yıllar süren..." (III) gelir; ardından "Yazar önce..." (IV) ve sonra "Ancak bu yoğun okuma sürecinin sonunda..." (II) gelir; dolayısıyla II ve IV yer değiştirmelidir.',
        'Paragraf Yapısı — Yer Değiştirme'
      ),
      qTurkce(
        2,
        10,
        'Orta',
        '----? Gerçek şu ki yaratıcı bir fikir başlangıçta çoğu zaman eksiktir ve çevrenin eleştirilerine karşı kırılgandır. Bu fikri henüz olgunlaşmadan acımasız bir mükemmellik beklentisiyle yargılamak, onun gelişme şansını baştan yok eder. Bu nedenle iyi çalışma ortamları, hata yapma korkusunu azaltıp denemeyi yüreklendiren alanlardır.\nBu parça aşağıdaki sorulardan hangisine karşılık olarak söylenmiş olabilir?',
        [
          'Yeni düşüncelerin geliştirilmesinde aşırı mükemmeliyetçilik neden zararlı bir tutumdur?',
          'Bilimsel araştırmalarda deney sonuçları neden her zaman aynı kesinliği verir?',
          'Geleneksel çalışma yöntemleri modern teknolojinin gerisinde mi kalmaktadır?',
          'Bir fikrin toplumsal kabul görmesi için reklam bütçesi ne kadar belirleyicidir?',
          'Uzmanlar arası iş bölümü verimliliği neden her kurumda aynı ölçüde artırmaz?',
        ],
        0,
        'Parça başlangıçta eksik ve kırılgan olan yeni fikirlerin erken ve katı mükemmeliyetçilikle yargılanmasının zararlarını açıklamaktadır.',
        'Paragraf–Soru Eşleştirme'
      ),
      qTurkce(
        2,
        11,
        'Orta',
        'Bellek, yaşananları sabit bir kayıt cihazı gibi olduğu yerde saklayan edilgen bir depo değildir. Birey her hatırlama anında geçmiş anıyı bugünün duyguları, kaygıları ve yeni deneyimleri ışığında yeniden kurar. Bu yüzden aynı çocukluk olayını yirmi yaşında başka, elli yaşında bambaşka ayrıntılarla ve anlamlarla hatırlarız.\nBu parçada bellek ile ilgili asıl anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Anıları olduğu gibi korumak yerine bugünün bakış açısına göre sürekli yeniden biçimlendiren dinamik bir süreç olduğu',
          'Yaş ilerledikçe erken çocukluk anılarının bütünüyle silinip yok olduğu',
          'Kayıt cihazlarının insan hafızasından çok daha güvenilir veriler sunduğu',
          'İnsanların geçmişteki olumsuz deneyimleri bilinçli olarak unutmaya çalıştığı',
          'Aynı olaya tanıklık eden kişilerin her zaman aynı ayrıntıları hatırladığı',
        ],
        0,
        'Belleğin edilgen bir depo olmadığı, her hatırlamada bugünün koşullarına göre anıyı yeniden inşa ettiği vurgulanmaktadır.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        2,
        12,
        'İleri',
        'Bir toplumda tartışma kültürünün düzeyi, tarafların ne kadar yüksek sesle konuştuğuyla değil, karşıt görüşü ne kadar dikkatle dinleyebildiğiyle ölçülür. Kendi tezini mutlak doğru ilan edip muhatabını yalnızca susturulması gereken bir rakip olarak gören yaklaşım, görünüşte hararetli bir tartışma yürütse de gerçekte ortak akıl üretimini tıkar. Sağlıklı kamusal tartışma ise haklı çıkma yarışından önce meseleyi birlikte aydınlatma niyetine dayanır.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Ses tonunun yükseldiği her tartışmada taraflar mutlaka ortak bir çözüme ulaşır.',
          'Karşı tarafı anlamaya yönelik dinleme, tartışma niteliğinin temel ölçütlerinden biridir.',
          'Kendi düşüncesini tartışılmaz doğru saymak ortak akıl üretimini engeller.',
          'Görünürde canlı olan tartışmalar her zaman verimli sonuç doğurmayabilir.',
          'Kamusal tartışmanın verimliliği tarafların yapıcı niyetiyle yakından ilgilidir.',
        ],
        0,
        'Metin tam tersine yüksek sesle konuşmanın tartışma kalitesini göstermediğini, karşıt görüşü dinlemenin belirleyici olduğunu söylemektedir.',
        'Paragraftan Ulaşılamayacak Yargı'
      ),
      qTurkce(
        2,
        13,
        'Orta',
        'Teknolojik araçların gündelik hayatı kolaylaştırdığı su götürmez bir gerçektir; ancak her yeni kolaylık fark ettirmeden insanın bir becerisini de devralır. Yön bulma uygulamalarına bütünüyle teslim olan bir zihin zamanla mekânı haritalama yetisini köreltir; otomatik düzeltme yazılımlarına yaslanan el, imla hassasiyetini yitirir. Dolayısıyla araçların sunduğu konfor, bilinçli bir denetim eşlik etmediğinde insan yetkinliğinin sessizce devredilmesine dönüşebilir.\nBu parçada yazarın üzerinde durduğu temel uyarı aşağıdakilerden hangisidir?',
        [
          'Teknolojinin sağladığı kolaylıklara kontrolsüz biçimde yaslanmak doğal insan becerilerini zayıflatabilir.',
          'Gündelik hayatta kullanılan dijital uygulamalar tamamen yasaklanmalıdır.',
          'Yön bulma ve yazım becerileri yalnızca doğuştan gelen yeteneklere bağlıdır.',
          'Teknoloji geliştikçe insanların iş yükü eskiye oranla her alanda artmaktadır.',
          'Matbaa ve kâğıt kullanımı dijital yazılımlardan daha fazla zihinsel tembellik yaratır.',
        ],
        0,
        'Yazar teknolojiyi toptan reddetmemekte, ancak bilinçli denetim olmadan araçlara aşırı bağımlılığın insanın kendi yetilerini körelttiğini uyarmaktadır.',
        'Paragrafta Asıl Uyarı'
      ),
      qTurkce(
        2,
        14,
        'İleri',
        'Romancı gerçekliği fotoğraf makinesi gibi dışarıdan kopyalamaya kalktığında ortaya çıkan metin, ayrıntılarla dolu olsa bile ruhsuz kalır. Sanatçının görevi olanı eksiksiz listelemek değil, dağınık olaylar arasından insanlık durumunu görünür kılan anlamlı örüntüyü çekip çıkarmaktır. Bu seçim süreci, yazarın dünyaya bakışını ve estetik mesafesini ortaya koyan asıl yaratıcı eylemdir.\nBu parçadan aşağıdakilerden hangisi çıkarılabilir?',
        [
          'Edebiyatta gerçeklik, ham olayların birebir aktarımıyla değil sanatçının seçici ve anlamlandırıcı kurgusuyla derinleşir.',
          'Gerçekçi romanlarda ayrıntılı mekân tasvirlerine kesinlikle yer verilmemelidir.',
          'Fotoğraf sanatı edebiyata göre insan psikolojisini yansıtmada daha etkilidir.',
          'Okurlar yalnızca olağanüstü ve hayalî olayları anlatan romanlara ilgi gösterir.',
          'Yazarın kişisel bakış açısı eserin inandırıcılığını her durumda ortadan kaldırır.',
        ],
        0,
        'Metinde gerçekliğin ham kopya değil, yazarın anlamlı örüntüyü seçip öne çıkardığı yaratıcı kurgu yoluyla sanata dönüştüğü anlatılmaktadır.',
        'Edebiyat ve Gerçeklik İlişkisi'
      ),
      qTurkce(
        2,
        15,
        'Orta',
        T2_PARCA_15_16 +
          '\n\nBu parçaya göre bilim tarihinde köklü paradigma değişimlerini tetikleyen temel etken aşağıdakilerden hangisidir?',
        [
          'Mevcut kuramların açıklamakta yetersiz kaldığı aykırı gözlemlerin birikmesi ve yeni soruların ciddiye alınması',
          'Önceki tüm bilimsel verilerin hiçbir inceleme yapılmadan çöpe atılması',
          'Devletlerin üniversitelere ayırdığı bütçelerin yıldan yıla artırılması',
          'Bilim insanlarının her konuda aynı geleneksel yanıtları tekrarlaması',
          'Eski kitapların yeni dillere çevrilme hızının yavaşlaması',
        ],
        0,
        'Metin mevcut kuramın açıklayamadığı aykırı gözlemler arttıkça bunalım doğduğunu ve soruları ciddiye almanın yeni çerçeveyi getirdiğini vurgulamaktadır.',
        'Çoklu Paragraf Analizi — Bilim Tarihi'
      ),
      qTurkce(
        2,
        16,
        'İleri',
        T2_PARCA_15_16 +
          '\n\nBu parçanın anlatımıyla ilgili aşağıdakilerden hangisi söylenemez?',
        [
          'Tarihî şahsiyetlerden doğrudan alıntı yapılarak tanık göstermeye başvurulmuştur.',
          'Yaygın bir bilim anlayışına ("düz bir çizgi boyunca eklenme") karşıt bir görüşle başlanmıştır.',
          '"Bunalım" sözcüğü kavramsal vurgu amacıyla tırnak içinde kullanılmıştır.',
          'Neden–sonuç ve karşıtlık ilişkileriyle düşünce geliştirilmiştir.',
          'Son cümlede parçanın ana fikrini özetleyen değerlendirme yapılmıştır.',
        ],
        0,
        'Parçada herhangi bir bilim insanının veya filozofun adı ve sözü doğrudan alıntılanarak tanık gösterme yapılmamıştır.',
        'Çoklu Paragraf Analizi — Anlatım Teknikleri'
      ),
      qTurkce(
        2,
        17,
        'Orta',
        T2_MANTIK_17_20 +
          '\n\nBuna göre pazartesi gününden cuma gününe kadar yapılan denetim sıralaması aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Pazartesi: Kemal (Enez) — Salı: Lale (Cide) — Çarşamba: Nil (Datça) — Perşembe: Murat (Akyazı) — Cuma: Ozan (Bafra)',
          'Pazartesi: Murat (Akyazı) — Salı: Ozan (Bafra) — Çarşamba: Nil (Enez) — Perşembe: Lale (Cide) — Cuma: Kemal (Datça)',
          'Pazartesi: Lale (Cide) — Salı: Kemal (Datça) — Çarşamba: Nil (Enez) — Perşembe: Murat (Akyazı) — Cuma: Ozan (Bafra)',
          'Pazartesi: Kemal (Datça) — Salı: Lale (Cide) — Çarşamba: Nil (Enez) — Perşembe: Murat (Akyazı) — Cuma: Ozan (Bafra)',
          'Pazartesi: Ozan (Bafra) — Salı: Murat (Akyazı) — Çarşamba: Nil (Datça) — Perşembe: Lale (Cide) — Cuma: Kemal (Enez)',
        ],
        0,
        'Nil çarşamba(3). Ardışık Murat(Akyazı)–Ozan(Bafra) ikilisi yalnız (1–2) veya (4–5) olabilir. Eğer (1–2) olursa Lale(Cide)=4 ve Kemal=5(Cuma) olur ki Kemal Cuma olamaz! Öyleyse 4=Murat(Akyazı), 5=Ozan(Bafra); 2=Lale(Cide); 1=Kemal. Datça Enez’den sonra olduğundan 1=Kemal(Enez), 3=Nil(Datça) bulunur.',
        'Sözel Mantık — Gün ve Müfettiş Sıralaması'
      ),
      qTurkce(
        2,
        18,
        'İleri',
        T2_MANTIK_17_20 + '\n\nBuna göre Nil hangi gün hangi ilçeyi denetleyecektir?',
        [
          'Çarşamba — Datça',
          'Çarşamba — Enez',
          'Salı — Cide',
          'Perşembe — Akyazı',
          'Cuma — Bafra',
        ],
        0,
        'Nil’in günü çarşambadır; Datça denetimi Enez’den sonra olduğundan pazartesi Kemal Enez’i, çarşamba ise Nil Datça’yı denetler.',
        'Sözel Mantık — Doğrudan Bilgi'
      ),
      qTurkce(
        2,
        19,
        'Orta',
        T2_MANTIK_17_20 + '\n\nBuna göre haftanın ilk denetimini yapan kişi ve ilçe aşağıdakilerden hangisidir?',
        [
          'Kemal — Enez',
          'Lale — Cide',
          'Murat — Akyazı',
          'Kemal — Datça',
          'Ozan — Bafra',
        ],
        0,
        'Pazartesi (1. gün) Kemal Enez ilçesini denetler.',
        'Sözel Mantık — Başlangıç Konumu'
      ),
      qTurkce(
        2,
        20,
        'İleri',
        T2_MANTIK_17_20 +
          '\n\nBuna göre denetim takvimiyle ilgili aşağıdaki ifadelerden hangisi YANLIŞTIR?',
        [
          'Cide denetimi Akyazı denetiminden hemen sonraki gün yapılmıştır.',
          'Ozan haftanın son günü Bafra ilçesini denetlemiştir.',
          'Lale ile Murat arasında bir gün arayla Nil denetim yapmıştır.',
          'Kemal, Lale’den bir gün önce denetimini tamamlamıştır.',
          'Enez denetiminden sonraki günlerde hem Cide hem Datça denetimleri yapılmıştır.',
        ],
        0,
        'Cide denetimi salı (2. gün), Akyazı denetimi ise perşembe (4. gün) yapılmıştır; dolayısıyla Cide Akyazı’dan sonra değil öncedir.',
        'Sözel Mantık — Yanlış İfadeyi Bulma'
      ),
    ]
  ),
  buildTurkcePack(
    3,
    'Türkçe Test 03: Akademik Anlam, Yapı, Paragraf ve Sözel Mantık III',
    'ÖSYM Kaymakamlık düzeyinde anlam nüansları, dil bilgisi, paragraf analizi ve birim dağılım mantığı',
    [
      qTurkce(
        3,
        1,
        'Orta',
        'Tarihî bir belgeyi değerlendirirken bugünün değer yargılarını geçmişe olduğu gibi taşımak, dönemin koşullarını ---- neden olarak nesnel yorumu ----.',
        [
          'çarpıtmaya — gölgeler',
          'aydınlatmaya — pekiştirir',
          'belgelemeye — kolaylaştırır',
          'savunmaya — güçlendirir',
          'korumaya — hızlandırır',
        ],
        0,
        'Anakronizm (bugünün yargılarını geçmişe taşıma) dönemin koşullarını "çarpıtmaya" yol açar ve nesnel yorumu "gölgeler".',
        'Boşluk Doldurma — Tarih Yöntemi'
      ),
      qTurkce(
        3,
        2,
        'İleri',
        'İyi bir yönetim sistemi yalnızca kriz anlarında hızlı refleks geliştirmekle ----; aynı zamanda krizlerin oluşmasını önleyecek kurumsal ---- de önceden inşa eder.',
        [
          'yetinmez — mekanizmaları',
          'başlar — engelleri',
          'sınırlanır — alışkanlıkları',
          'sonuçlanır — çatışmaları',
          'bozulur — ilkeleri',
        ],
        0,
        '"...yalnızca X ile yetinmez; aynı zamanda Y’yi de inşa eder" kalıbı anlamca mükemmel uyum kurmaktadır.',
        'Boşluk Doldurma — Paralel Yapı'
      ),
      qTurkce(
        3,
        3,
        'Orta',
        '"Kavramların sınırları bulanıklaştığında tartışmalar da puslu bir havada yol almaya benzer." cümlesindeki altı çizili/vurgulu "puslu bir havada yol almak" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Hedefi ve dayanakları net göremeden, anlam belirsizliği içinde ilerlemek',
          'Karşıt görüşlerin birbirini kısa sürede ikna etmesi',
          'Tartışmanın yalnızca doğa bilimleri alanında yürütülmesi',
          'Herkesin üzerinde anlaştığı kesin tanımlara hızla ulaşmak',
          'Konuşmacıların ses tonunu bilinçli biçimde alçaltması',
        ],
        0,
        'Puslu havada yol almak, görüş mesafesinin kapalı olduğu belirsiz ve yönsüz bir tartışma ortamını ifade eder.',
        'Söz Öbeği Yorumu'
      ),
      qTurkce(
        3,
        4,
        'İleri',
        '"Okur sayısı azaldıkça kitapların niteliği düşmez; ancak eleştirel okur azaldığında nitelikli kitaplar görünmez hâle gelir." cümlesinden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?',
        [
          'Değerli eserlerin fark edilip öne çıkmasında okurların seçici ve sorgulayıcı niteliği belirleyicidir.',
          'Çok satan kitapların tamamı edebî bakımdan yüksek sanat değeri taşır.',
          'Okur sayısı yüksek olan toplumlarda eleştirel okuma kendiliğinden gelişir.',
          'Yayınevleri niceliği azaltırsa kitapların baskı kalitesi otomatik olarak yükselir.',
          'Eleştirel okur kitlesi yalnızca akademik kitapları tercih eder.',
        ],
        0,
        'Cümle nitelikli kitapların görünürlüğünü doğrudan "eleştirel okur" varlığına bağlamaktadır.',
        'Cümleden Kesin Çıkarım'
      ),
      qTurkce(
        3,
        5,
        'Orta',
        '(I) Ekonomik kalkınma kavramı uzun yıllar boyunca yalnızca kişi başına düşen millî gelir artışıyla özdeşleştirilmiştir. (II) Oysa gelir artışı eğitim, sağlık ve gelir dağılımı adaletine yansımadıkça toplumsal refah tam anlamıyla gerçekleşmez. (III) Bu nedenle çağdaş iktisat yazını, nicel büyümenin yanında insani gelişme göstergelerini de merkeze alır. (IV) Yeterli beslenme, temiz suya erişim ve fırsat eşitliği bu göstergelerin başlıcalarındandır. (V) Üstelik sanayi devrimi sonrası kömür üretimi bütün Avrupa’da rekor düzeye çıkmıştır.\nNumaralanmış cümlelerden hangisi parçanın anlam bütünlüğünü bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler büyüme ile insani gelişme ilişkisini anlatırken V. cümle sanayi devrimi kömür üretimine geçerek konudan kopmaktadır.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        3,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde yazım veya noktalama açısından bir hata vardır?',
        [
          'Yönetim kurulu, toplantıda alınan kararları yarınki oturumda görüşüp; oy çokluğu ile onaylayacak.',
          'Kitapta yer alan bütün alıntılar, kaynakça bölümünde alfabetik sıraya göre düzenlenmiş.',
          'Çevre kirliliğini azaltmak amacıyla hazırlanan tasarı, komisyondan geçerek genel kurula sunuldu.',
          'Sanatçı, ilk sergisiyle büyük beğeni toplamış; ikinci sergisinde ise daha deneysel işlere yönelmişti.',
          'Uzmanlara göre su kaynaklarının verimli kullanılması önümüzdeki dönemin en öncelikli sorunudur.',
        ],
        0,
        'Zarf-fiil eki (-ıp) almış tek bir bağlaç görevli sözcükten sonra noktalı virgül veya virgül konmaz ("görüşüp; oy çokluğu" yanlıştır; ayrıca şart/zarf-fiil tekse noktalama gerekmez).',
        'Noktalama Kuralları — Zarf-Fiil Sonrası'
      ),
      qTurkce(
        3,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde çatı uyuşmazlığından kaynaklanan bir anlatım bozukluğu vardır?',
        [
          'Tüm belgeler dikkatle incelendikten sonra raporu kurula sunacaklarını açıkladı.',
          'Yeni kütüphane binası mimari projesi onaylanır onaylanmaz inşaata başlandı.',
          'Yazarın son romanı eleştirmenlerce övülmesine rağmen okurlardan beklediği ilgiyi göremedi.',
          'Kurum içi eğitimler sayesinde çalışanların mesleki donanımı önemli ölçüde gelişti.',
          'Toplantı salonundaki ses sistemi yenilenince konuşmalar çok daha net duyulmaya başlandı.',
        ],
        0,
        '"Tüm belgeler incelendikten (edilgen) sonra raporu sunacaklarını açıkladı (etken)" cümlesinde yan cümle edilgen, temel cümle etken olduğu için çatı uyuşmazlığı vardır ("incelendikten sonra sunulacağını" veya "inceledikten sonra sunacaklarını" olmalıdır).',
        'Anlatım Bozukluğu — Çatı Uyuşmazlığı'
      ),
      qTurkce(
        3,
        8,
        'Orta',
        '(I) Kentlerin hızla büyümesi, yerel yönetimleri yalnızca altyapı yatırımlarıyla değil çevre sorunlarıyla da baş etmeye zorlamaktadır. (II) Artan nüfusla birlikte katı atık yönetimi ve yeşil alan korunması kritik önem kazanmaktadır. (III) Osmanlı döneminde kurulan ilk belediye teşkilatı Altıncı Daire-i Belediye adıyla Beyoğlu’nda açılmıştır. (IV) Bu sorunlara kalıcı çözümler üretmek ise ancak uzun vadeli stratejik planlamayla mümkündür. (V) Günübirlik müdahaleler ise problemleri çözmek yerine yalnızca ileri bir tarihe erteler.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        2,
        'Parçada güncel kent büyümesi ve çevre planlaması ele alınırken III. cümlede tarihî Altıncı Daire-i Belediye bilgisi verilerek akış kesilmiştir.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        3,
        9,
        'İleri',
        '(I) Sözlü sınavlarda adayların yalnızca bilgi birikimi değil, düşünceyi düzenleme ve ifade etme becerisi de ölçülür. (II) Dolayısıyla iyi bildiği bir konuyu dağınık ve tutarsız aktaran bir aday, bilgi düzeyinin gerçek karşılığını yansıtamaz. (III) Ancak bu hazırlık sürecinde ezber kalıplara sığınmak yerine kavramlar arasında neden–sonuç ilişkileri kurmak gerekir. (IV) Bu yüzden sınav öncesinde yalnızca konu okumakla yetinmeyip sesli anlatım alıştırmaları yapmak büyük yarar sağlar. (V) Böylece zihindeki dağınık bilgiler tutarlı bir anlatım çizgisine oturur.\nBu parçada anlam akışını sağlamak için hangi iki cümlenin yeri değiştirilmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'IV ve V', 'I ve IV'],
        2,
        'II. cümleden sonra "Bu yüzden sınav öncesinde... alıştırmaları yapmak" (IV) gelmeli, ardından "Ancak bu hazırlık sürecinde ezber kalıplara..." (III) gelmelidir; bu nedenle III ve IV yer değiştirmelidir.',
        'Paragraf Yapısı — Yer Değiştirme'
      ),
      qTurkce(
        3,
        10,
        'Orta',
        'Her yeni teknolojik buluş, toplumda önce aşırı bir iyimserlik ya da abartılı bir korku dalgası yaratır. Kimi çevreler bu yeniliğin bütün sorunları bir çırpıda çözeceğini savunurken, kimileri eski yaşam biçiminin tamamen yok olacağından endişelenir. ----. Zamanla heyecan yatıştığında teknolojinin gerçek sınırları ve toplumsal faydası daha soğukkanlı biçimde görülmeye başlar.\nBu parçada boş bırakılan yere anlam akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Oysa her iki uç tepki de yeniliğin gerçek toplumsal etkilerini nesnel biçimde görmeyi geciktirir',
          'Bu yüzden eski teknolojilerin tamamı ilk birkaç ay içinde bütünüyle yasaklanır',
          'Buna karşılık toplumların tamamı yeniliklere her zaman aynı anda uyum sağlar',
          'Sonuçta mucitler toplumsal tepkilerden çekinerek araştırmalarına son verir',
          'Nitekim abartılı iyimserlik her zaman bilimsel gerçeklerle birebir örtüşür',
        ],
        0,
        'Boşluktan önceki uç tepkileri ("aşırı iyimserlik" ve "abartılı korku") değerlendirip son cümledeki soğukkanlı bakışa bağlayan en uygun geçiş A’dır.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        3,
        11,
        'Orta',
        'Bir kurumda kuralların kâğıt üzerinde çok ayrıntılı yazılmış olması, uygulamanın da o denli adil işleyeceği anlamına gelmez. Kuralları yorumlayıp hayata geçirecek yöneticiler keyfîlikten uzak ve hesap verebilir bir anlayışa sahip değilse, en kusursuz görünen mevzuat bile etkisizleşir. Öte yandan güçlü bir kamusal sorumluluk kültürü, sınırlı metinlerden bile adil sonuçlar üretebilir.\nBu parçada vurgulanmak istenen temel düşünce aşağıdakilerden hangisidir?',
        [
          'Mevzuatın etkinliği ve adaleti, metinlerin ayrıntısından çok uygulayıcıların sorumluluk ve etik bilincine bağlıdır.',
          'Ayrıntılı yazılmış kanunlar her koşulda idari hataları tamamen ortadan kaldırır.',
          'Kurumsal kültürün gelişmesi için yazılı kuralların tamamı kaldırılmalıdır.',
          'Yöneticilerin karar serbestisi arttıkça adil yönetim imkânsız hâle gelir.',
          'Mevzuat değişikliği yapılmadan hiçbir toplumsal sorun çözülemez.',
        ],
        0,
        'Metin mevzuat metinlerinin tek başına yeterli olmadığını, uygulayıcıların keyfîlikten uzak sorumluluk kültürünün asıl belirleyici olduğunu anlatmaktadır.',
        'Ana Düşünce — İdare Kültürü'
      ),
      qTurkce(
        3,
        12,
        'İleri',
        'Klasik eserler, yazıldıkları dönemin okurlarına söylediklerinden çok daha fazlasını sonraki yüzyılların okurlarına fısıldayabilme gücüne sahiptir. Çünkü her çağ, kendi kaygı ve sorularıyla o eski metne yeniden eğildiğinde, eserin daha önce fark edilmemiş katmanlarını keşfeder. Yani bir yapıtı klasik kılan şey, herkese tek bir değişmez ders vermesi değil; farklı dönemlerin okurlarını yeni anlamlara ortak edebilmesidir.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Klasik metinlerin değeri yalnızca ilk yayımlandıkları dönemdeki satış başarısıyla ölçülür.',
          'Okurların değişen soruları klasik eserlerde yeni anlam boyutları ortaya çıkarır.',
          'Bir yapıtın kalıcılığı farklı çağlarla yeniden anlam ilişkisi kurabilmesine bağlıdır.',
          'Klasik eserler tek ve donmuş bir yorumla sınırlandırılamaz.',
          'Zaman geçtikçe klasik yapıtların içerdiği anlam katmanları yeniden keşfedilir.',
        ],
        0,
        'Parçada klasiklerin satış başarısına ya da ilk dönem ticari ölçütlerine dair hiçbir ifade bulunmamaktadır.',
        'Paragraftan Ulaşılamayacak Yargı'
      ),
      qTurkce(
        3,
        13,
        'Orta',
        'Doğa bilimlerinde bir deneyin aynı koşullar altında tekrarlandığında aynı sonucu vermesi beklenir; oysa insanı konu alan toplum bilimlerinde aynı tepkiyi kesin biçimde yinelemek güçtür. Çünkü insan, geçmiş deneyimlerinden ders çıkaran, beklentilerini güncelleyen ve gözlemlendiğini fark ettiğinde davranışını değiştirebilen bilinçli bir öznedir. Bu durum toplum bilimlerini değersiz kılmaz; tersine inceleme yöntemlerinin daha esnek ve çok katmanlı olmasını zorunlu kılar.\nBu parçaya göre toplum bilimlerinin doğa bilimlerinden ayrılan temel yönü nedir?',
        [
          'İncelediği öznenin bilinçli, öğrenen ve değişken doğası nedeniyle mutlak tekrarlanabilirlikten uzak olması',
          'Toplumsal olaylarda hiçbir neden–sonuç ilişkisi bulunmaması',
          'Doğa bilimlerinin gözlem ve ölçme yöntemlerinden tümüyle yararlanamaması',
          'Bilimsel kuram oluşturma hedefini baştan reddetmesi',
          'Tarihî belgeler dışında hiçbir veri kaynağına başvuramaması',
        ],
        0,
        'İnsanın deneyimle öğrenen ve gözlem altında tepkisini değiştirebilen bilinçli bir özne olması temel fark olarak açıklanmaktadır.',
        'Paragrafta Karşılaştırma'
      ),
      qTurkce(
        3,
        14,
        'İleri',
        'Gündelik dilde "sabır" çoğu kez başa gelene ses çıkarmadan katlanmak anlamında edilgen bir bekleyiş gibi algılanır. Oysa derinlikli bir sabır anlayışı, körü körüne boyun eğmek değil; zorlu süreçlerde hedefe bağlılığı kaybetmeden doğru zaman ve yöntemi gözeterek direnmektir. Başka bir deyişle gerçek sabır, eylemsizlik değil bilinçli ve ölçülü bir sebat iradesidir.\nBu parçada aşağıdakilerden hangisine değinilmemiştir?',
        [
          'Sabrın yalnızca sanatsal üretim süreçlerinde işe yarayan bir erdem olduğuna',
          'Sabır kavramının günlük yaşamda yanlış biçimde pasif bir bekleyiş sanıldığına',
          'Gerçek sabrın hedef ve yöntem bilincini koruyan bir direnme gücü olduğuna',
          'Körü körüne boyun eğmenin sahici sabırla karıştırılmaması gerektiğine',
          'Gerçek sabrın içinde bilinçli bir kararlılık barındırdığına',
        ],
        0,
        'Parçada sabrın yalnızca sanatsal üretime özgü olduğuna dair bir sınırlama yapılmamıştır.',
        'Paragrafta Değinilmeyen Yargı'
      ),
      qTurkce(
        3,
        15,
        'Orta',
        T3_PARCA_15_16 +
          '\n\nBu parçaya göre başarılı bir çevirinin sahip olması gereken temel nitelik aşağıdakilerden hangisidir?',
        [
          'Kaynak metnin yalnızca düz sözcük anlamını değil, tonunu, çağrışımlarını ve kültürel ruhunu da hedef dile aktarabilmesi',
          'Metindeki bütün mecazlı ifadeleri çıkararak sade bir özet oluşturması',
          'Sözlükteki ilk kelime karşılıklarını hiçbir değişiklik yapmadan sıralaması',
          'Yalnızca teknik ve hukuki metinlerle sınırlı kalması',
          'Kaynak metnin dil bilgisi kurallarını hedef dilde birebir taklit etmesi',
        ],
        0,
        'Metin çevirinin kültürler arası denge sanatı olduğunu, metnin tonunu ve çağrışım ağını da aktarması gerektiğini vurgulamaktadır.',
        'Çoklu Paragraf Analizi — Çeviri Sanatı'
      ),
      qTurkce(
        3,
        16,
        'İleri',
        T3_PARCA_15_16 +
          '\n\nBu parçada geçen "cansız bir kopyaya dönüşür" ifadesiyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Dil bilgisi kurallarına uysa bile metnin estetik ve duygusal etkisini yitirmesi',
          'Çevrilen kitabın baskı maliyetinin özgün eserden yüksek olması',
          'Yazarın gerçek adının çeviri kapakta gizlenmesi',
          'Okurların yabancı eserlere olan ilgisinin zamanla tamamen bitmesi',
          'Kaynak metnin sayfa sayısının gereğinden fazla uzaması',
        ],
        0,
        '"Biçimsel olarak hatasız görünen" ama "okurun ruhunda yankı uyandırmayan" ifadesi, duygu ve estetik canlılıktan yoksunluğu anlatır.',
        'Çoklu Paragraf Analizi — Söz Öbeği'
      ),
      qTurkce(
        3,
        17,
        'Orta',
        T3_MANTIK_17_20 +
          '\n\nVerilen bilgilere göre aşağıdaki birim–uzman eşleştirmelerinden hangisi kesinlikle DOĞRUDUR?',
        [
          'Ahmet ve Deniz İmar biriminde çalışmaktadır.',
          'Fatih Hukuk biriminde çalışmaktadır.',
          'Ela Maliye biriminde çalışmaktadır.',
          'Cenk İmar biriminde çalışmaktadır.',
          'Gizem Maliye biriminde çalışmaktadır.',
        ],
        0,
        'Burcu ve Gizem Hukuk birimindedir (2 kişi). Fatih İmar’da değildir ve Gizem’le (Hukuk) aynı birimde olamayacağına göre Fatih Maliye’dedir (Maliye: 1/2 doldu). Ahmet ve Deniz aynı birimde ve Hukuk’ta değillerdir; Maliye’de tek boş yer kaldığından Ahmet ve Deniz kesinlikle İmar’dadır (2/2 doldu). Kalan Cenk ve Ela için Maliye’de 1, Hukuk’ta 1 yer vardır; Ela Maliye’de olmadığından Ela Hukuk’a, Cenk Maliye’ye yerleşir.',
        'Sözel Mantık — Gruplama'
      ),
      qTurkce(
        3,
        18,
        'İleri',
        T3_MANTIK_17_20 + '\n\nBuna göre Maliye biriminde çalışan iki uzman kimlerdir?',
        [
          'Cenk ve Fatih',
          'Ahmet ve Deniz',
          'Burcu ve Gizem',
          'Ela ve Fatih',
          'Cenk ve Ela',
        ],
        0,
        'Kesin dağılım: İmar={Ahmet, Deniz}, Maliye={Cenk, Fatih}, Hukuk={Burcu, Ela, Gizem}.',
        'Sözel Mantık — İkili Eşleştirme'
      ),
      qTurkce(
        3,
        19,
        'Orta',
        T3_MANTIK_17_20 +
          '\n\nBuna göre aşağıdaki kişilerden hangileri aynı birimde çalışmaktadır?',
        [
          'Burcu, Ela ve Gizem',
          'Ahmet, Cenk ve Deniz',
          'Deniz, Fatih ve Ela',
          'Burcu, Fatih ve Cenk',
          'Ahmet, Gizem ve Ela',
        ],
        0,
        'Hukuk biriminin üç üyesi kesinlikle Burcu, Ela ve Gizem’dir.',
        'Sözel Mantık — Üçlü Grup'
      ),
      qTurkce(
        3,
        20,
        'İleri',
        T3_MANTIK_17_20 +
          '\n\nBuna göre aşağıdakilerden hangisi kesinlikle YANLIŞTIR?',
        [
          'Cenk ile Ela aynı birimde çalışmaktadır.',
          'Fatih ile Cenk aynı birimde çalışmaktadır.',
          'Ahmet ile Burcu farklı birimlerde çalışmaktadır.',
          'Deniz ile Fatih farklı birimlerde çalışmaktadır.',
          'Ela ile Gizem aynı birimde çalışmaktadır.',
        ],
        0,
        'Cenk Maliye biriminde, Ela ise Hukuk biriminde çalışmaktadır; dolayısıyla aynı birimde çalışmaları imkânsızdır.',
        'Sözel Mantık — Kesin Yanlışlık'
      ),
    ]
  ),
  buildTurkcePack(
    4,
    'Türkçe Test 04: Akademik Anlam, Yapı, Paragraf ve Sözel Mantık IV',
    'ÖSYM Kaymakamlık düzeyinde soyut anlam ilişkileri, dil bilgisi, paragraf ve oturum eşleştirme mantığı',
    [
      qTurkce(
        4,
        1,
        'Orta',
        'Hukuki bir metnin toplumda karşılık bulabilmesi yalnızca dilinin teknik açıdan kusursuz olmasına değil; yurttaşların adalet beklentisiyle ---- ve uygulanabilirliği ---- düzenlemeler içermesine bağlıdır.',
        [
          'örtüşen — yüksek',
          'çelişen — zayıf',
          'ayrışan — belirsiz',
          'kapanan — karmaşık',
          'uzaklaşan — imkânsız',
        ],
        0,
        'Metnin kabul görmesi için adalet beklentisiyle "örtüşen" ve uygulanabilirliği "yüksek" düzenlemeler içermesi gerekir.',
        'Boşluk Doldurma — Hukuk Dili'
      ),
      qTurkce(
        4,
        2,
        'İleri',
        'Bilgece bir suskunluk çoğu kez gereksiz söz kalabalığının gizlediği ---- ortaya çıkarır; çünkü insan neyi söylemeyeceğini bildiği ölçüde söylediklerinin ---- de artırır.',
        [
          'yüzeyselliği — ağırlığını',
          'derinliği — belirsizliğini',
          'samimiyeti — dağınıklığını',
          'tutarlılığı — geçiciliğini',
          'cesareti — sıradanlığını',
        ],
        0,
        'Gereksiz söz kalabalığının gizlediği şey "yüzeysellik", ölçülü konuşmanın söze kattığı değer ise sözün "ağırlığıdır".',
        'Boşluk Doldurma — Düşünce Yoğunluğu'
      ),
      qTurkce(
        4,
        3,
        'Orta',
        '"Başarının gürültüsüne kapılan kurumlar, kendilerini büyüten sessiz hataları vaktinde işitemezler." cümlesiyle anlatılmak istenen temel yargı aşağıdakilerden hangisidir?',
        [
          'Kazanılan zaferlerin yarattığı aşırı özgüven, ileride krize yol açabilecek küçük aksaklıkların fark edilmesini engeller.',
          'Başarılı kurumlar hiçbir zaman hata yapmadıkları için eleştiriye kapalı davranırlar.',
          'Kurum içi iletişimin başarısı yalnızca çalışan sayısının artırılmasına bağlıdır.',
          'Küçük ölçekli hatalar büyük kurumların mali yapısını hiçbir zaman etkilemez.',
          'Rekabet ortamında sessiz kalan işletmeler kısa sürede pazardan çekilirler.',
        ],
        0,
        '"Başarının gürültüsü" aşırı övünç ve özgüveni, "sessiz hataları işitememek" ise içeride biriken aksaklıkları erken fark edememeyi anlatır.',
        'Cümle Yorumu — Mecaz Çözümleme'
      ),
      qTurkce(
        4,
        4,
        'İleri',
        '"Dilimizde yaşayan her sözcük, geçmiş kuşakların düşünme biçiminden bugüne süzülmüş bir deneyim çekirdeğidir." yargısı aşağıdakilerden hangisini kesin olarak destekler?',
        [
          'Söz varlığı, toplumun tarihsel zihin dünyasının izlerini bugüne taşıyan bir kültür taşıyıcısıdır.',
          'Yabancı dillerden alınan bütün terimler anadilin mantığını bozar.',
          'Yeni icat edilen kavramların tamamı eski sözcüklerden türetilmektedir.',
          'Sözcüklerin anlamı yüzyıllar geçse de hiçbir değişikliğe uğramaz.',
          'Yalnızca yazılı edebiyatta kullanılan kelimeler kültürel değer taşır.',
        ],
        0,
        'Sözcüklerin geçmiş kuşakların düşünme biçiminden süzülüp bugüne ulaşması, dilin kültürel ve tarihsel taşıyıcı niteliğini kesin olarak vurgular.',
        'Cümleden Kesin Çıkarım'
      ),
      qTurkce(
        4,
        5,
        'Orta',
        '(I) Şehir planlamasında yalnızca otomobil trafiğini hızlandırmaya odaklanan çözümler uzun vadede yeni sıkışıklıklar üretir. (II) Çünkü genişletilen her yol, kısa süre içinde daha fazla özel araç kullanımını özendirir. (III) Bunun yerine yaya öncelikli ve toplu taşımaya dayalı modeller kurgulamak kent yaşamını nefes aldırır. (IV) Yeşil ulaşım koridorları hava kalitesini iyileştirirken kamusal sosyalleşmeyi de destekler. (V) Nitekim asfalt kaplama teknikleri son yıllarda kimya mühendisliğinde yeni bir uzmanlık alanı oluşturmuştur.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'Parça sürdürülebilir kentsel ulaşım politikalarını incelerken V. cümle asfalt kimyası mühendisliğine geçerek anlam akışını bozar.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        4,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde "ki"nin veya "de"nin yazımıyla ilgili bir YANLIŞLIK yapılmıştır?',
        [
          'Toplantıdaki önerilerin hiçbiri uygulanmazsa da raporun sonuç bölümünde yer alacakki geleceğe kayıt düşülsün.',
          'Sanki bütün bu hazırlıklar yalnızca tek bir sunum içindi de biz farkına varmamıştık.',
          'Mademki verilen süre dolmak üzere, elimizdeki taslağı hemen gözden geçirmeliyiz.',
          'Evdeki hesapların çarşıya uymadığı durumlarda esnek davranmak gerekir.',
          'Bu konuyu daha önce de ayrıntılı biçimde tartışmış, ortak bir metin oluşturmuştuk.',
        ],
        0,
        '"...yer alacakki" ifadesinde bağlaç olan "ki" fiile bitişik yazılamaz; "yer alacak ki" şeklinde ayrı yazılmalıdır ("sanki, mademki" kalıplaşmış bitişik istisnalardır).',
        'Yazım Kuralları — Bağlaç Olan Ki'
      ),
      qTurkce(
        4,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde ögelerin sıralanışı "Özne – Dolaylı Tümleç – Belirtili Nesne – Yüklem" biçimindedir?',
        [
          'Deneyimli araştırmacı, arşivdeki eski defterlerde unutulmuş pek çok ayrıntıyı ortaya çıkardı.',
          'Uzun süren yolculuğun ardından ekip, kasabanın girişindeki küçük handa dinlendi.',
          'Sözcüklerin çağrışım gücünü ustaca kullanan şair, okuru derin düşüncelere sürükledi.',
          'Yönetmelik değişikliği, taşradaki bütün birimler tarafından kısa sürede benimsendi.',
          'Kütüphane görevlisi, raflardaki kitapları konularına göre yeniden özenle yerleştirdi.',
        ],
        0,
        '"Deneyimli araştırmacı" (Özne) / "arşivdeki eski defterlerde" (Dolaylı Tümleç) / "unutulmuş pek çok ayrıntıyı" (Belirtili Nesne) / "ortaya çıkardı" (Yüklem) biçiminde sıralanmıştır.',
        'Cümlenin Ögeleri'
      ),
      qTurkce(
        4,
        8,
        'Orta',
        '(I) Halk hikâyeleri yalnızca geçmişin masalsı anlatıları değil, toplumun ortak adalet duygusunu taşıyan sözlü belgeleridir. (II) Bu anlatılarda iyiliğin karşılıksız kalmayacağı inancı kuşaktan kuşağa aktarılır. (III) Çoğu kez saz eşliğinde söylenen ezgiler, dinleyicinin hafızasında sözün etkisini pekiştirir. (IV) Matbaanın yaygınlaşmasıyla birlikte Avrupa’da gazete tirajları on dokuzuncu yüzyılda hızla artmıştır. (V) Böylece hikâye anlatıcılığı, toplumun ahlaki değerlerini canlı tutan bir okul görevi görür.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        3,
        'Parça halk hikâyelerinin toplumsal değer taşıyıcılığını anlatırken IV. cümle Avrupa gazete tirajlarına geçmektedir.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        4,
        9,
        'İleri',
        '(I) Bir dildeki deyimler, o toplumun yaşam tecrübesini en yoğun ve özlü biçimde yansıtan kalıplardır. (II) Kısacası bir ulusun mizahını, sabrını ve olaylara bakış açısını anlamak için deyimlerine bakmak yeterlidir. (III) Çünkü sıradan olaylardan süzülen benzetmeler zamanla herkesin ortak diline yerleşir. (IV) Bu yüzden tek bir deyim bile bazen sayfalarca açıklamanın veremeyeceği duyguyu bir anda aktarır. (V) Üstelik bu kalıpların kökenini izlediğimizde eski meslekleri, gelenekleri ve günlük alışkanlıkları da görürüz.\nBu parçada düşüncenin akışını düzeltmek için hangi iki cümle yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'II ve V', 'III ve IV', 'IV ve V'],
        2,
        '"Kısacası..." ile başlayan özet/sonuç cümlesi (II) en sonda yer almalıdır; I -> III -> IV -> V -> II sıralaması için II ve V yer değiştirmelidir.',
        'Paragraf Yapısı — Yer Değiştirme'
      ),
      qTurkce(
        4,
        10,
        'Orta',
        'Sivil toplum kuruluşlarının kamusal alandaki etkisi, yalnızca üye sayılarının çokluğuyla açıklanamaz. Asıl belirleyici olan, bu yapıların toplumsal sorunları ne kadar erken fark ettiği, çözüm önerilerini ne denli veriye dayandırdığı ve karar vericilerle nasıl yapıcı bir diyalog kurduğudur. ----.\nBu parçanın sonuna düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Dolayısıyla nitelikli araştırma ve tutarlı savunuculuk, nicelikten çok daha kalıcı bir kamusal etki doğurur',
          'Bu nedenle üye sayısı belli bir sınırın altındaki derneklerin faaliyetleri tamamen durdurulmalıdır',
          'Öyle ki veriye dayalı raporlar hazırlamak yerine yalnızca basın açıklaması yapmak daha etkilidir',
          'Buna göre kamu kurumları sivil toplumun önerilerini dikkate almadan karar vermelidir',
          'Kısacası toplum yararına çalışan derneklerin tek gelir kaynağı devlet yardımları olmalıdır',
        ],
        0,
        'Parça üye sayısından (nicelikten) ziyade nitelikli gözlem, veri ve diyalogun etkisini anlattığı için A seçeneği metni mantıksal olarak tamamlar.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        4,
        11,
        'Orta',
        'Büyük kentlerin gürültüsü içinde yetişen bireyler için sessizlik, başlangıçta huzur verici değil tedirgin edici bir boşluk gibi algılanabilir. Çünkü sürekli dış uyaranlara alışmış bir zihin, dış sesler sustuğunda kendi iç sesleriyle baş başa kalır. Oysa bu ilk yabancılığa dayanabilen kişi için sessizlik, dağınık düşüncelerin durulduğu verimli bir iç gözlem alanına dönüşür.\nBu parçadan aşağıdakilerden hangisi çıkarılabilir?',
        [
          'Sürekli uyaranlara alışkın bireyler için sessizlik başlangıçta rahatsız edici görünse de zihinsel berraklık sağlayan bir imkândır.',
          'Büyük şehirlerde yaşayan insanlar doğa ortamında kesinlikle uyum sağlayamazlar.',
          'İç gözlem yapabilmek için kalabalık ortamlarda çalışmak en verimli yöntemdir.',
          'Kent gürültüsü bireylerin işitme duyusunun yanında öğrenme kapasitesini de tamamen yok eder.',
          'Sessizlik yalnızca yalnız yaşamayı tercih eden sanatçıların ihtiyaç duyduğu bir durumdur.',
        ],
        0,
        'Parça sessizliğin dış uyarana alışık zihni önce tedirgin ettiğini, ancak ardından düşünceleri durultup iç gözlem alanı açtığını anlatmaktadır.',
        'Paragraf Yorumu'
      ),
      qTurkce(
        4,
        12,
        'İleri',
        'İyi bir liderlik, kriz anında herkes adına tek başına her kararı almak değil; farklı uzmanlıkların sesini duyup ortak bir strateji etrafında ekip bütünlüğünü kurabilmektir. Bütün yetkiyi kendi elinde toplayan yönetici, kısa vadede hızlı görünebilir ancak karar yükünü tek omuzda biriktirdiği için kurumun öğrenme ve kendini yenileme kapasitesini felç eder. Uzun vadede ayakta kalan yapılar, liderin yokluğunda da işleyen kurumsal mekanizmalar kurabilenlerdir.\nBu parçada aşağıdakilerden hangisine değinilmemiştir?',
        [
          'Kriz dönemlerinde liderlerin mutlaka uzun süreli dış danışmanlık hizmeti alması gerektiğine',
          'Yetkilerin tek kişide toplanmasının kurumun yenilenme kapasitesini zayıflattığına',
          'Gerçek liderliğin farklı uzmanlıkları ortak hedefte buluşturabilmek olduğuna',
          'Merkeziyetçi yönetimin ilk anda hız yanılsaması yaratabileceğine',
          'Kurumsal kalıcılığın kişilere bağlı kalmayan işleyişe dayandığına',
        ],
        0,
        'Dış danışmanlık hizmeti alınması gerektiğine parçada hiç değinilmemiştir.',
        'Paragrafta Değinilmeyen Düşünce'
      ),
      qTurkce(
        4,
        13,
        'Orta',
        'Bir müziği ya da resmi değerlendirirken "Bu eser bana hiçbir şey hissettirmedi, demek ki başarısız" demek, sanatla kurulan ilişkiyi öznel bir anlık tepkiye indirgemektir. Bazı yapıtlar ilk karşılaşmada izleyiciye kolayca teslim olmaz; izleyicinin de eserin dilini çözmek için biraz emek ve zaman ayırmasını bekler. Dolayısıyla sanatta ilk izlenimin yetersizliği her zaman yapıtın değil, bazen alımlayıcının hazırlıksızlığının işaretidir.\nBu parçaya göre yazarın eleştirdiği yaklaşım aşağıdakilerden hangisidir?',
        [
          'İlk bakışta anlık bir beğeni uyandırmayan sanat eserlerini çaba göstermeden başarısız ilan etmek',
          'Sanat yapıtlarının tarihsel arka planı hakkında ön okuma yapmak',
          'Farklı sanat disiplinleri arasında estetik benzerlikler aramak',
          'Sanatçıların toplum tarafından kolay anlaşılır eserler üretmesini teşvik etmek',
          'Bir eseri değişik dönemlerde tekrar tekrar inceleyerek yeni yorumlar yapmak',
        ],
        0,
        'İlk karşılaşmada anlık tepkiye dayanarak emek vermeden eseri başarısız sayan aceleci yargı eleştirilmektedir.',
        'Eleştirilen Tutum'
      ),
      qTurkce(
        4,
        14,
        'İleri',
        'Ekonomik verimlilik kavramı, çoğu zaman yalnızca kısa vadede elde edilen kâr oranıyla ölçülür. Oysa doğal kaynakları hızla tüketen, çalışanların sağlığını aşındıran ve toplumsal eşitsizliği derinleştiren bir üretim biçimi, bugünün bilançosunda kârlı görünse bile yarının ağır sosyal ve ekolojik maliyetlerini bugünden biriktirir. Gerçek verimlilik, bugünkü çıktıyı yarının varlık koşullarını tahrip etmeden üretebilmektir.\nBu parçadan aşağıdaki yargılardan hangisine ulaşılamaz?',
        [
          'Kısa vadeli bilanço kârı yüksek olan her işletme uzun vadede çevresel sürdürülebilirliği kendiliğinden sağlar.',
          'Yalnızca anlık kâr odaklı üretim biçimleri gelecek kuşaklar için gizli maliyetler doğurur.',
          'Gerçek verimlilik ölçütü ekolojik ve toplumsal dengeyi de gözetmelidir.',
          'Doğal kaynakların aşırı tüketimi uzun vadeli toplumsal refahla çelişebilir.',
          'Çalışan refahının ihmal edilmesi sürdürülebilir üretim anlayışıyla bağdaşmaz.',
        ],
        0,
        'Parça tam tersine kısa vadeli bilanço kârının gelecekte ağır sosyal ve ekolojik maliyetler biriktirebileceğini belirtmektedir.',
        'Paragraftan Çıkarılamayacak Yargı'
      ),
      qTurkce(
        4,
        15,
        'Orta',
        T4_PARCA_15_16 +
          '\n\nBu parçada dijital arşivlemeyle ilgili olarak vurgulanan temel sorun aşağıdakilerden hangisidir?',
        [
          'Teknolojik yazılım ve donanım biçimlerinin hızla eskimesi nedeniyle dijital belgelerin zamanla okunamaz duruma düşme riski',
          'Kâğıt belgelerin dijital dosyalara göre çok daha hızlı yıpranması',
          'Arşivlere uzaktan erişimin kültürel miras değerini düşürmesi',
          'Dijital depolama aygıtlarının yalnızca tarihî belgeler için kullanılması',
          'Basılı kitapların gelecekte tamamen yasaklanacak olması',
        ],
        0,
        'Metin yazılım ve donanım biçimlerinin birkaç on yılda değişmesi yüzünden dijital dosyaların açılamaz hâle gelmesini temel kırılganlık olarak sunmaktadır.',
        'Çoklu Paragraf Analizi — Dijital Bellek'
      ),
      qTurkce(
        4,
        16,
        'İleri',
        T4_PARCA_15_16 +
          '\n\nBu parçaya göre dijital kültür mirasının "tarihin en sessiz unutuşuna" sürüklenmemesi için ne yapılması gerekmektedir?',
        [
          'Dijital dosyaların sürekli bakımı yapılarak güncel formatlara düzenli olarak aktarılması',
          'Bütün dijital arşivlerin yeniden kâğıda basılarak depolanması',
          'Yalnızca son on yılda üretilen belgelerin arşivlerde tutulması',
          'Eski bilgisayar donanımlarının kullanımının tüm dünyada zorunlu kılınması',
          'Kültürel belgelere çevrim içi erişimin tamamen kısıtlanması',
        ],
        0,
        'Parçada sürekli bakım ve format yenileme (göç) yapılmadığında unutuş riski doğduğu açıkça ifade edilmektedir.',
        'Çoklu Paragraf Analizi — Çözüm Yargısı'
      ),
      qTurkce(
        4,
        17,
        'Orta',
        T4_MANTIK_17_20 +
          '\n\nVerilen bilgilere göre 10.00, 13.00 ve 16.00 oturumlarındaki konuşmacı eşleştirmesi aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          '10.00: Reha, Yasemin — 13.00: Uğur, Tarık — 16.00: Selim, Pınar',
          '10.00: Uğur, Yasemin — 13.00: Reha, Tarık — 16.00: Selim, Pınar',
          '10.00: Reha, Tarık — 13.00: Uğur, Yasemin — 16.00: Selim, Pınar',
          '10.00: Selim, Pınar — 13.00: Reha, Yasemin — 16.00: Uğur, Tarık',
          '10.00: Reha, Pınar — 13.00: Uğur, Tarık — 16.00: Selim, Yasemin',
        ],
        0,
        'Uğur, Reha’dan hemen sonraki oturumdadır ve Reha 13.00’te değildir; Reha 16.00’da olamayacağından (sonrası yok) kesinlikle Reha=10.00, Uğur=13.00’tür. İki kişilik boş yeri olan tek oturum 16.00 olduğundan Selim ve Pınar=16.00’dadır. Kalan Tarık ve Yasemin 10.00 ve 13.00’teki birer boş yere yerleşir; Tarık 10.00’da olmadığı için Tarık=13.00, Yasemin=10.00 olur.',
        'Sözel Mantık — Oturum Eşleştirme'
      ),
      qTurkce(
        4,
        18,
        'İleri',
        T4_MANTIK_17_20 + '\n\nBuna göre 13.00 oturumunda birlikte konuşacak iki kişi kimlerdir?',
        [
          'Tarık ve Uğur',
          'Reha ve Yasemin',
          'Selim ve Pınar',
          'Uğur ve Yasemin',
          'Reha ve Tarık',
        ],
        0,
        '13.00 oturumunun iki konuşmacısı Uğur ve Tarık’tır.',
        'Sözel Mantık — Oturum Çifti'
      ),
      qTurkce(
        4,
        19,
        'Orta',
        T4_MANTIK_17_20 + '\n\nBuna göre Yasemin’in oturumu ve aynı oturumu paylaştığı konuşmacı aşağıdakilerden hangisidir?',
        [
          '10.00 — Reha',
          '13.00 — Uğur',
          '10.00 — Tarık',
          '16.00 — Selim',
          '13.00 — Reha',
        ],
        0,
        'Yasemin 10.00 oturumunda Reha ile birlikte yer almaktadır.',
        'Sözel Mantık — Konuşmacı Konumu'
      ),
      qTurkce(
        4,
        20,
        'İleri',
        T4_MANTIK_17_20 + '\n\nAşağıdaki ifadelerden hangisi verilen bilgilere göre YANLIŞTIR?',
        [
          'Pınar ve Yasemin aynı oturumda konuşmuştur.',
          'Selim ve Pınar günün son oturumunda yer almıştır.',
          'Reha günün ilk oturumunda konuşmuştur.',
          'Tarık, Uğur ile aynı oturumu paylaşmıştır.',
          'Yasemin, Selim’den daha erken bir oturumda konuşmuştur.',
        ],
        0,
        'Pınar 16.00 oturumunda Selim ile, Yasemin ise 10.00 oturumunda Reha ile konuşmaktadır.',
        'Sözel Mantık — Yanlış İfade'
      ),
    ]
  ),
  buildTurkcePack(
    5,
    'Türkçe Test 05: Akademik Anlam, Yapı, Paragraf ve Sözel Mantık V',
    'ÖSYM Kaymakamlık formatında sözcük-cümle anlamı, anlatım bozukluğu, paragraf ve beş katlı dolap mantığı',
    [
      qTurkce(
        5,
        1,
        'Orta',
        'Bir araştırmada yalnızca hipotezi doğrulayan verileri öne çıkarıp aykırı bulguları ----, bilimsel tarafsızlığı zedeler ve varılan sonucun ---- tartışmalı hâle getirir.',
        [
          'görmezden gelmek — güvenilirliğini',
          'yayımlamak — kapsamını',
          'incelemek — tutarlılığını',
          'desteklemek — yöntemini',
          'sıralamak — güncelliğini',
        ],
        0,
        'Aykırı bulguları "görmezden gelmek" bilimsel tarafsızlığı bozarak sonucun "güvenilirliğini" tartışmalı kılar.',
        'Boşluk Doldurma — Bilim Etiği'
      ),
      qTurkce(
        5,
        2,
        'İleri',
        'Kültürel gelenekler bir toplumu geçmişe bağlayan ---- değil; bugünün sorunları karşısında değişen koşullara ---- canlı bir birikim olarak görülmelidir.',
        [
          'prangalar — uyarlanabilen',
          'köprüler — direnen',
          'kaynaklar — kapanan',
          'belgeler — uzaklaşan',
          'miraslar — sırt çeviren',
        ],
        0,
        '"...bağlayan prangalar değil; değişen koşullara uyarlanabilen canlı bir birikim" karşıtlığı cümleyi mantıksal olarak tamamlar.',
        'Boşluk Doldurma — Gelenek Kavramı'
      ),
      qTurkce(
        5,
        3,
        'Orta',
        '"Soyut kavramları günlük hayatın somut örnekleriyle örmeyen kuramlar, kâğıt üzerindeki kusursuz geometriler gibi yaşama değmeden kalırlar." cümlesindeki "yaşama değmeden kalmak" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Kuramsal tutarlılığı olsa da pratik gerçeklikle ve insan deneyimiyle bağ kuramamak',
          'Geometri ve matematik bilimlerinin kurallarını edebiyata uygulamak',
          'Günlük konuşma dilindeki deyimleri tümüyle kuram dışına çıkarmak',
          'Yayımlandıktan kısa süre sonra yeni baskılarla güncellenmek',
          'Toplumsal yaşamın bütün sorunlarına tek başına çözüm üretmek',
        ],
        0,
        '"Yaşama değmeden kalmak", kuramın soyut düzlemde kusursuz görünse bile gerçek hayatla pratik temas kuramamasını ifade eder.',
        'Söz Öbeği Anlamı'
      ),
      qTurkce(
        5,
        4,
        'İleri',
        '(I) Teknolojik hız bilgiye ulaşma süresini kısaltmaktadır. (II) Ancak bilginin zihinde işlenip kalıcı bir kavrayışa dönüşmesi için gereken düşünme süresi kısalmamaktadır.\nBu iki cümlenin anlamca doğru birleştirilmiş biçimi aşağıdakilerden hangisidir?',
        [
          'Teknolojik hız sayesinde bilgiye erişim süresi kısalmasına karşın, o bilginin zihinde sindirilip kalıcı bir kavrayışa dönüşmesi hâlâ aynı oranda düşünme zamanı gerektirir.',
          'Teknoloji geliştikçe insanların bilgiyi kalıcı olarak kavraması için gereken süre de aynı hızla kısalmaktadır.',
          'Bilgiye ulaşma süresi uzadıkça zihinsel kavrayış kendiliğinden daha kalıcı hâle gelmektedir.',
          'Teknolojik hız yalnızca yüzeysel bilgilerin unutulmasını hızlandırmaktadır.',
          'Zihinsel düşünme süresi kısalmadığı için bilgiye ulaşmak eskiye göre daha zorlaşmıştır.',
        ],
        0,
        'Erişim süresinin kısaldığı ancak kavrayış için gereken düşünme süresinin kısalmadığı karşıtlığı A seçeneğinde eksiksiz verilmiştir.',
        'Cümle Birleştirme'
      ),
      qTurkce(
        5,
        5,
        'Orta',
        '(I) Bir deneme yazarı, okura kesin doğruları dikte eden bir yargıç gibi konuşmaz. (II) Tersine kendi zihnindeki soruları, tereddütleri ve keşifleri okurla samimi bir sohbet havasında paylaşır. (III) Bu içten üslup, okuyanı pasif bir dinleyici olmaktan çıkarıp düşünce yolculuğuna ortak eder. (IV) Böylece deneme, bitmiş bir ders notundan çok açık uçlu bir fikir söyleşisine dönüşür. (V) İlk deneme örneklerinin Fransız edebiyatında Montaigne tarafından verildiği bilinmektedir.\nNumaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası deneme türünün üslup ve okur ilişkisi özelliğini anlatırken V. cümle türün tarihçesine geçerek akışı son cümlede bozmuştur.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        5,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?',
        [
          'Hafta sonu düzenlenen sempozyuma pekçok üniversiteden değerli akademisyenler katıldı.',
          'Araştırmacılar, elde ettikleri verileri tek tek sınıflandırarak rapor hâline getirdi.',
          'Yurt dışından gelen heyet, bölgedeki tarihî yapıları yerinde inceledi.',
          'Söz konusu düzenleme, Resmî Gazete’de yayımlanmasının ardından yürürlüğe girdi.',
          'Yazarın her zamanki özenli yaklaşımı bu son çalışmasında da hemen fark ediliyor.',
        ],
        0,
        '"Pek çok" belgisiz sıfatı daima ayrı yazılır ("pekçok" yanlıştır).',
        'Yazım Kuralları — Ayrı Yazılan Sözcükler'
      ),
      qTurkce(
        5,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde sözcüğün yanlış anlamda kullanılmasından kaynaklanan bir anlatım bozukluğu vardır?',
        [
          'Yeni alınan önlemler sayesinde trafik kazalarının tamamen azalması bekleniyor.',
          'Söyleşide yöneltilen soruların her birini büyük bir içtenlikle yanıtladı.',
          'Kış aylarında enerji tüketiminin artması nedeniyle alternatif kaynaklara yönelim hızlandı.',
          'Kütüphanedeki nadir eserler, özel iklimlendirme koşulları altında korunuyor.',
          'Toplantı gündemindeki maddelerin tamamı belirlenen süre içinde karara bağlandı.',
        ],
        0,
        'Azalmak göreli bir düşüştür; "tamamen" sözcüğü bitme/ortadan kalkma bildirir ("tamamen ortadan kalkması" veya "büyük ölçüde azalması" denmelidir; "tamamen azalması" anlamca çelişir).',
        'Anlatım Bozukluğu — Sözcüğün Yanlış Kullanımı'
      ),
      qTurkce(
        5,
        8,
        'Orta',
        '(I) Sanatçıların çocukluk yıllarına dair anıları çoğu kez sonraki yapıtlarının duygusal iklimini belirler. (II) Mekân duygusu, sesler ve ilk kayıplar yetişkinlik döneminde yeni anlatı biçimlerine dönüşür. (III) Türkiye’de çocuk kitapları yayıncılığı son yirmi yılda önemli bir görsel çeşitlilik kazanmıştır. (IV) Bu yüzden bir yazarın ilk dönem öykülerine bakmak onun bütün sanat dünyasının haritasını çözmeye yardımcı olur. (V) Hatta yazarın olgunluk çağında bile bu ilk izlerin yankıları satır aralarında duyulur.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        2,
        'Parça sanatçının çocukluk anılarının kendi yapıtlarına etkisini anlatırken III. cümle çocuk kitapları yayıncılığı sektörüne geçmiştir.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        5,
        9,
        'İleri',
        '(I) Bir toplulukta uzlaşma kültürü, herkesin her konuda aynı düşünmesini zorunlu kılmaz. (II) Bu ortak zemin sayesinde farklı görüşler çatışmaya sürüklenmeden birbirini besleyebilir. (III) Aksine farklı bakış açılarının varlığını kabul edip ortak karar alma kuralları üzerinde anlaşmayı gerektirir. (IV) Önemli olan tartışmanın sonunda tüm tarafların sürece meşruiyet tanımasıdır. (V) Sonuçta çeşitlilik, toplumsal birliği zayıflatan bir tehdit değil zenginleştiren bir kaynağa dönüşür.\nBu parçanın anlam bütünlüğünü sağlamak için hangi cümlelerin yer değiştirmesi gerekir?',
        ['I ve II', 'II ve III', 'II ve IV', 'III ve IV', 'IV ve V'],
        1,
        'I’de "aynı düşünmesini zorunlu kılmaz", III’te "Aksine farklı bakış açılarının varlığını kabul edip ortak karar alma..." ve ardından "Bu ortak zemin sayesinde..." (II) gelmelidir; bu nedenle II ve III yer değiştirmelidir.',
        'Paragraf Yapısı — Yer Değiştirme'
      ),
      qTurkce(
        5,
        10,
        'Orta',
        'Başarılı bir kamu politikası yalnızca masa başında kurulan tutarlı kuramlardan ibaret değildir. Bir düzenleme, sahada yaşayan insanların gündelik alışkanlıklarını, yerel kaynakları ve olası yan etkileri hesaba katmadığında uygulamada beklenmedik tıkanıklıklarla karşılaşır. ----.\nBu parçanın sonuna düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Bu yüzden teori ile saha gerçekliği arasında sürekli işleyen bir geri bildirim bağı kurulmalıdır',
          'Dolayısıyla yerel yönetimlerin saha araştırması yapmasına hiçbir zaman ihtiyaç duyulmaz',
          'Buna göre masa başında hazırlanan her yönetmelik sahada doğrudan aynı sonucu verir',
          'Sonuçta toplumsal alışkanlıklar idari düzenlemelerin dışına tamamen çıkarılmalıdır',
          'Kısacası kamu politikalarında yalnızca geçmiş yılların istatistikleri yeterli olmaktadır',
        ],
        0,
        'Teori ile saha uygulaması arasındaki kopukluğun tıkanıklığa yol açtığını anlatan parça, A seçeneğindeki geri bildirim bağı önerisiyle doğal bir sonuca bağlanır.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        5,
        11,
        'Orta',
        'Bir fotoğraf karesi gerçeğin bütününü değil, yalnızca fotoğrafçının seçtiği açıyı ve dondurduğu anı gösterir. Çerçevenin dışında kalanlar çoğu kez içindekiler kadar belirleyici olsa da izleyici ilk bakışta yalnızca gördüğüne inanma eğilimindedir. Bu nedenle görsel belge okuryazarlığı, karede görünene olduğu kadar çerçevenin dışarda bıraktığına da soru sormayı gerektirir.\nBu parçada vurgulanmak istenen temel düşünce aşağıdakilerden hangisidir?',
        [
          'Görsel belgeler belirli bir seçimi yansıttığından onları yorumlarken gösterilmeyen bağlamı da sorgulamak gerekir.',
          'Fotoğraflar yazılı tarihsel belgelere göre her zaman daha yüksek doğruluk payı taşır.',
          'Sanatsal fotoğrafçılıkta kadraj kurallarına uyulmadığında izleyici ilgisi azalır.',
          'İzleyiciler yalnızca kendi çektikleri fotoğrafların gerçekliğine inanma eğilimindedir.',
          'Görsel medya araçları bilgi aktarımında yazılı metinlerin yerini tamamen almıştır.',
        ],
        0,
        'Parça fotoğrafın seçilmiş bir kesit olduğunu, sağlıklı yorum için çerçevenin dışında bırakılan bağlamın da sorgulanması gerektiğini anlatmaktadır.',
        'Ana Düşünce — Görsel Okuryazarlık'
      ),
      qTurkce(
        5,
        12,
        'İleri',
        'Bir dilde yeni terimlerin tutunabilmesi, yalnızca o sözcüğün dil bilgisi kurallarına uygun türetilmesiyle sağlanamaz. Toplumda iletişim ihtiyacı doğuran canlı bir kullanım alanı yoksa ve sözcük konuşurların dil zevkine seslenemiyorsa, en doğru biçimde önerilen karşılıklar bile sözlük sayfalarında unutulur. Dil, yapay zorlamalardan ziyade yaşayan iletişim pratiği içinde kendi seçimini yapar.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Dil bilimcilerin türettiği her yeni sözcük kurallara uygunsa mutlaka günlük konuşmaya yerleşir.',
          'Yeni sözcüklerin kalıcılığında toplumsal kullanım ihtiyacı belirleyici rol oynar.',
          'Dil estetiğine ve konuşurların zevkine hitap etmeyen kelimelerin yaygınlaşması güçtür.',
          'Dilin doğal kullanım pratiği kelime seçiminde yapay müdahalelerden daha etkilidir.',
          'Sözlüklerde yer alması bir terimin halk arasında canlı biçimde yaşadığı anlamına gelmez.',
        ],
        0,
        'Parça tam tersine kurallara uygun olsa bile kullanım ihtiyacı ve dil zevki yoksa sözcüklerin unutulduğunu söylemektedir.',
        'Paragraftan Ulaşılamayacak Yargı'
      ),
      qTurkce(
        5,
        13,
        'Orta',
        'İnsanın hata yapmaktan duyduğu korku büyüdükçe yeni yollar deneme cesareti aynı oranda küçülür. Hatanın yalnızca cezalandırılacak bir kusur olarak görüldüğü ortamlarda çalışanlar, sorumluluk gerektiren yenilikçi adımlardan kaçınıp bilinen en güvenli rutine sığınır. Oysa gelişim, risk alınan deneylerden çıkarılan derslerin kurumsal hafızaya dönüştürülmesiyle mümkün olur.\nBu parçada eleştirilen yönetim anlayışı aşağıdakilerden hangisidir?',
        [
          'Hataları öğrenme fırsatı yerine mutlak cezalandırma gerekçesi sayarak yenilikçiliği körelten anlayış',
          'Kurumsal hafızayı güçlendirmek için düzenli eğitim programları düzenleyen anlayış',
          'Çalışanlara görev tanımlarını açık biçimde bildiren denetim anlayışı',
          'Riskli projeler öncesinde kapsamlı maliyet analizi yaptıran anlayış',
          'Ekip içi iş bölümünde uzmanlık alanlarını esas alan yaklaşım',
        ],
        0,
        'Hataların yalnızca cezalandırıldığı ve bu yüzden rutin dışına çıkılmayan baskıcı yaklaşım eleştirilmektedir.',
        'Eleştirilen Tutum'
      ),
      qTurkce(
        5,
        14,
        'İleri',
        'Edebiyatın gücü, büyük tarihsel olayların tarih kitaplarındaki özetini tekrarlamasında değil; o olayların sıradan bir insanın iç dünyasında yarattığı sessiz sarsıntıyı duyurabilmesinde yatar. Tarih kitabı bir savaşın başlangıç ve bitiş tarihlerini, cephe sayısını ve kayıp bilançosunu verir; roman ise evinden ayrılan bir askerin cebindeki mektubun ağırlığını okurun avucuna bırakır. Bu yüzden edebiyat tarihin rakibi değil, onun istatistiklerle anlatamadığı insani derinliğidir.\nBu parçadan aşağıdakilerden hangisi çıkarılabilir?',
        [
          'Tarih ve edebiyat birbirini dışlamak yerine aynı geçmişin farklı (nesnel ve insani) boyutlarını görünür kılar.',
          'Roman yazarları tarihî olayları anlatırken kronolojik gerçekliğe uymak zorunda değildir.',
          'Tarih kitapları yalnızca ekonomik verileri incelediği için okurlarda kalıcı etki bırakmaz.',
          'Savaş dönemlerinde yazılan bütün mektuplar zamanla roman türüne dönüştürülmüştür.',
          'Edebiyat eserleri tarih araştırmalarında birincil resmî belge yerine kullanılmalıdır.',
        ],
        0,
        'Parça tarihin olgusal çerçeveyi, edebiyatın ise onun insani ve duygusal derinliğini vererek birbirini tamamladığını anlatmaktadır.',
        'Tarih ve Edebiyat İlişkisi'
      ),
      qTurkce(
        5,
        15,
        'Orta',
        T5_PARCA_15_16 +
          '\n\nBu parçaya göre hukuk kurallarının kalıcı bir toplumsal düzen üretebilmesi için aşağıdakilerden hangisi gereklidir?',
        [
          'Kuralların devlet yaptırımının yanında toplumun adalet ve hakkaniyet duygusuyla da örtüşmesi',
          'Bütün yasaların her yıl yeni maddeler eklenerek sıkça değiştirilmesi',
          'Yalnızca ağır yaptırımlar içeren ceza normlarının önceliklendirilmesi',
          'Hukuk metinlerinin günlük yaşamdan bağımsız soyut ilkelere göre yazılması',
          'Yurttaşların yazılı kurallara gönüllü uymaması hâlinde denetimden vazgeçilmesi',
        ],
        0,
        'Metin hukuk düzeninin sürekliliği için devlet zorunun yanı sıra kuralların toplumun adalet ve hakkaniyet duygusuyla bağdaşmasının şart olduğunu vurgulamaktadır.',
        'Çoklu Paragraf Analizi — Hukuk Meşruiyeti'
      ),
      qTurkce(
        5,
        16,
        'İleri',
        T5_PARCA_15_16 +
          '\n\nBu parçada geçen "sessiz bir dirençle karşılaşır" sözüyle aşağıdakilerden hangisi anlatılmak istenmiştir?',
        [
          'Halkın benimsemediği kuralları içselleştirmeyip uygulamada onlardan kaçınma veya pasif uyumsuzluk gösterme eğilimi',
          'Yasaların resmî gazetede yayımlanma sürecinin gecikmesi',
          'Meclisteki muhalefet partilerinin kanun tekliflerine şerh düşmesi',
          'Yüksek mahkemelerin bazı maddeleri şekil yönünden iptal etmesi',
          'Toplumda yazılı kültür yerine sözlü geleneklerin tercih edilmesi',
        ],
        0,
        'Hakkaniyetten kopuk yasaların açık çatışma olmasa bile yurttaş nezdinde gönüllü benimsenmeyip fiilî/pasif dirençle etkisizleşmesi anlatılmaktadır.',
        'Çoklu Paragraf Analizi — Kavram Yorumu'
      ),
      qTurkce(
        5,
        17,
        'Orta',
        T5_MANTIK_17_20 +
          '\n\nVerilen bilgilere göre 1’den 5’e kadar raflardaki kutu renkleri ve dosya türleri aşağıdakilerin hangisinde doğru sıralanmıştır?',
        [
          '1: Yeşil (İhale) — 2: Kırmızı (Denetim) — 3: Beyaz (Bütçe) — 4: Mavi (Arşiv) — 5: Sarı (Personel)',
          '1: Mavi (Arşiv) — 2: Kırmızı (Denetim) — 3: Beyaz (Bütçe) — 4: Sarı (Personel) — 5: Yeşil (İhale)',
          '1: Yeşil (İhale) — 2: Kırmızı (Denetim) — 3: Beyaz (Bütçe) — 4: Sarı (Personel) — 5: Mavi (Arşiv)',
          '1: Yeşil (Arşiv) — 2: Kırmızı (Denetim) — 3: Beyaz (Bütçe) — 4: Mavi (İhale) — 5: Sarı (Personel)',
          '1: Sarı (Personel) — 2: Kırmızı (Denetim) — 3: Beyaz (Bütçe) — 4: Mavi (Arşiv) — 5: Yeşil (İhale)',
        ],
        0,
        '2=Kırmızı(Denetim) ve 3=Beyaz(Bütçe) sabittir. Sarı, Mavi’nin hemen üstünde olduğuna göre boş {1,4,5} raflarından yalnızca (4,5) bitişik olabilir: 4=Mavi, 5=Sarı. Öyleyse 1 veya 5’te olan Yeşil(İhale) mecburen 1. raftadır. Kalan Arşiv ve Personel dosyalarından Arşiv Sarı’da (5) olmadığına göre 4=Mavi(Arşiv), 5=Sarı(Personel) olur.',
        'Sözel Mantık — Katlı Raf Sıralaması'
      ),
      qTurkce(
        5,
        18,
        'İleri',
        T5_MANTIK_17_20 + '\n\nBuna göre 4. raftaki kutu rengi ve içindeki dosya aşağıdakilerden hangisidir?',
        [
          'Mavi — Arşiv',
          'Sarı — Personel',
          'Mavi — Personel',
          'Yeşil — İhale',
          'Kırmızı — Arşiv',
        ],
        0,
        '4. rafta Mavi kutu ve içinde Arşiv dosyası yer almaktadır.',
        'Sözel Mantık — Doğrudan Raf Eşleştirme'
      ),
      qTurkce(
        5,
        19,
        'Orta',
        T5_MANTIK_17_20 + '\n\nBuna göre Personel dosyası kaçıncı raftaki hangi renk kutunun içindedir?',
        [
          '5. raftaki Sarı kutuda',
          '4. raftaki Mavi kutuda',
          '1. raftaki Yeşil kutuda',
          '3. raftaki Beyaz kutuda',
          '2. raftaki Kırmızı kutuda',
        ],
        0,
        'Personel dosyası en üst raftaki (5. raf) Sarı kutunun içindedir.',
        'Sözel Mantık — Konum Tespiti'
      ),
      qTurkce(
        5,
        20,
        'İleri',
        T5_MANTIK_17_20 + '\n\nAşağıdakilerden hangisi verilen bilgilere göre YANLIŞTIR?',
        [
          'Yeşil kutu Beyaz kutunun hemen altındaki raftadır.',
          'Denetim dosyası İhale dosyasının bir üst rafındadır.',
          'Arşiv dosyası Bütçe dosyasının hemen üstündeki raftadır.',
          'Personel dosyası en üst rafta bulunmaktadır.',
          'Mavi kutu Kırmızı kutudan iki raf yukarıdadır.',
        ],
        0,
        'Yeşil kutu 1. rafta, Beyaz kutu 3. raftadır; aralarında 2. raftaki Kırmızı kutu bulunmaktadır.',
        'Sözel Mantık — Yanlış İfade'
      ),
    ]
  ),
];
