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

export const LAW_5216_P15_16: AnayasaTestPack[] = [
  {
    id: 'kanun-5216-test-15',
    testNumber: 15,
    title: 'Test 15 · Büyükşehir Encümeni, Büyükşehir Başkanı ve Danışmanlar',
    articleRange: 'm. 16–20',
    focusSummary:
      '11 üyeli büyükşehir encümeninin kompozisyonu, başkan yokluğunda genel sekreterin başkanlığı, büyükşehir başkanının seçimi ve yasakları, ilçe belediyeleri karşısındaki konumu ile büyükşehirlerde başkan danışmanı kotaları.',
    durationMinutes: 25,
    questions: [
      q(
        15,
        1,
        'İleri',
        'Olay: (A) Büyükşehir Belediyesinde yeni dönem belediye encümeni oluşturulacaktır. Meclis toplantısında encümenin toplam üye sayısı ve seçim/atama dağılımı konusunda tereddüt yaşanmıştır.\n\n5216 sayılı Kanun m.16 uyarınca büyükşehir belediye encümeninin üye yapısı aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Büyükşehir belediye başkanının başkanlığında; belediye meclisinin kendi üyeleri arasından bir yıl için gizli oyla seçeceği 5 üye ile biri genel sekreter, biri mali hizmetler birim amiri olmak üzere belediye başkanının birim amirleri arasından seçeceği 5 üyeden (toplam 11 üye) oluşur.',
          'Büyükşehir belediye başkanı, 3 meclis üyesi ve 3 birim amiri olmak üzere toplam 7 üyeden oluşur.',
          'Yalnızca 15 ilçe belediye başkanından oluşan koordinasyon kuruludur.',
          'Büyükşehir belediye başkanı, 4 meclis üyesi ve 4 daire başkanı olmak üzere toplam 9 üyeden oluşur.',
          'Büyükşehir valisi, büyükşehir belediye başkanı ve 5 meclis üyesinden oluşur.',
        ],
        0,
        '5216 sayılı Kanun m.16’nın açık hükmüne göre büyükşehir belediye encümeni; belediye başkanının başkanlığında, belediye meclisinin kendi üyeleri arasından bir yıl için gizli oyla seçeceği 5 üye ile biri genel sekreter, biri mali hizmetler birim amiri olmak üzere belediye başkanının birim amirleri arasından seçeceği 5 üyeden (toplam 11 üye) oluşur.',
        '5216 s. K. m. 16'
      ),
      q(
        15,
        2,
        'İleri',
        'Olay: (B) Büyükşehir Belediyesinde büyükşehir belediye başkanı yurt dışı görevinde bulunduğu sırada haftalık olağan büyükşehir encümen toplantısı yapılacaktır.\n\n5216 sayılı Kanun m.16 ile 5393 sayılı Kanun m.35 karşılaştırıldığında, büyükşehir encümeninin bu toplantısına kim başkanlık eder?',
        [
          'Meclisten seçilen en yaşlı encümen üyesi',
          'Belediye başkanının katılamadığı büyükşehir encümeni toplantılarına genel sekreter başkanlık eder.',
          'Büyükşehir belediye başkan yardımcısı',
          'Mali hizmetler daire başkanı kanunen otomatik başkanlık eder.',
          'İl valisinin görevlendireceği vali yardımcısı',
        ],
        1,
        '5393 sayılı Kanun m.35’te başkanın katılamadığı encümen toplantılarına başkanın görevlendireceği başkan yardımcısı veya encümen üyesi başkanlık ederken, 5216 sayılı Kanun m.16’da belediye başkanının katılamadığı toplantılarda **genel sekreterin** encümene başkanlık edeceği açıkça hükme bağlanmıştır (ayrıca büyükşehirlerde başkan yardımcısı kadrosu bulunmaz).',
        '5216 s. K. m. 16'
      ),
      q(
        15,
        3,
        'Orta',
        '5216 sayılı Kanun m.16 ve m.28 birlikte değerlendirildiğinde büyükşehir belediye encümeninin toplantı ve karar yeter sayısı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Encümen ayda bir kez üye tam sayısının üçte ikisi ile toplanır.',
          'Encümen oylamalarında çekimser oy kullanılabilir ve çekimser oy ret sayılır.',
          'Encümen haftada bir defadan az olmamak üzere toplanır; üye tam sayısının salt çoğunluğu (11 üyede en az 6 üye) ile toplanır ve katılanların salt çoğunluğuyla karar alır (çekimser oy kullanılamaz).',
          'Encümen yalnızca oy birliği ile karar alabilir.',
          'Oyların eşitliği hâlinde konu büyükşehir meclisine devredilir.',
        ],
        2,
        '5216 m.16’da encümenin çalışma esaslarında özel istisna dışındaki noktalarda m.28 atfıyla 5393 m.35 uygulanır: encümen haftada en az bir kez, üye tam sayısının salt çoğunluğuyla (11 üyeli büyükşehir encümeninde en az 6 üye) toplanır ve katılanların salt çoğunluğuyla karar verir; oyların eşitliğinde başkanın bulunduğu taraf çoğunluk sayılır ve çekimser oy kullanılamaz.',
        '5216 s. K. m. 16, m. 28; 5393 s. K. m. 35'
      ),
      q(
        15,
        4,
        'İleri',
        'Olay: Nüfusu 2.450.000 olan (C) Büyükşehir Belediyesinde büyükşehir belediye başkanı, danışmanlık hizmetlerinde yararlanmak üzere başkan danışmanı görevlendirmek istemektedir.\n\n5216 sayılı Kanun m.20 uyarınca bu büyükşehir belediyesinde görevlendirilebilecek azami başkan danışmanı sayısı ve görev süresi kuralı nedir?',
        [
          'En fazla 3 danışman görevlendirilebilir ve memuriyet güvencesiyle süresiz çalışırlar.',
          'Nüfusu 1 milyonu aşan tüm büyükşehirlerde 15 danışman görevlendirilebilir.',
          'Büyükşehirlerde başkan danışmanı görevlendirilmesi tamamen yasaktır.',
          'Nüfusu iki milyonu aşan büyükşehir belediyelerinde onu (10) geçmemek üzere başkan danışmanı görevlendirilebilir; danışmanların görev süresi sözleşme/görev süresiyle ve belediye başkanının görev süresiyle sınırlıdır.',
          'Danışman sayısı büyükşehir meclisi üye tam sayısının %20’sidir.',
        ],
        3,
        '5216 sayılı Kanun m.20 uyarınca büyükşehir belediyelerinde önemli projelerin gerçekleştirilmesi amacıyla belediye başkanına danışmanlık yapmak üzere; nüfusu iki milyonu aşan büyükşehir belediyelerinde **on**, diğer büyükşehir belediyelerinde **beş** kişiyi geçmemek üzere başkan danışmanı görevlendirilebilir (görevleri başkanın görev süresiyle sınırlıdır).',
        '5216 s. K. m. 20'
      ),
      q(
        15,
        5,
        'İleri',
        'Olay: Nüfusu 1.150.000 olan (D) Büyükşehir Belediyesinde yeni seçilen büyükşehir belediye başkanı 8 adet başkan danışmanı atamak için onay vermiştir.\n\n5216 sayılı Kanun m.20’ye göre yapılan bu atama işleminin hukuki sonucu aşağıdakilerden hangisidir?',
        [
          'Nüfus 1 milyonun üzerinde olduğu için 8 danışman atanabilir.',
          'Danışman sayısı sınırını büyükşehir meclisi her yıl serbestçe artırabilir.',
          'Danışmanlık kadroları yalnızca ilçe belediyelerinde sınırlıdır.',
          'Vali onay verirse 10 danışmana kadar çıkılabilir.',
          'Nüfusu iki milyonun altında olan büyükşehir belediyelerinde en fazla 5 başkan danışmanı görevlendirilebileceğinden, 5’i aşan 3 danışman görevlendirmesi kanuna aykırıdır.',
        ],
        4,
        '5216 sayılı Kanun m.20’de danışman sayısı nüfusa göre iki kademeye ayrılmıştır: Nüfusu 2.000.000’u aşan büyükşehirlerde en fazla 10, diğer büyükşehir belediyelerinde (2 milyon ve altı) en fazla **5** başkan danışmanı görevlendirilebilir.',
        '5216 s. K. m. 20'
      ),
      q(
        15,
        6,
        'İleri',
        'Olay: (E) Büyükşehir Belediye Başkanı, büyükşehir sınırları içindeki iki ilçe belediyesi arasındaki hizmet yürütme takvimini koordine etmek üzere ilçe belediye başkanlarını toplantıya çağırmış; ayrıca bir ilçe belediye başkanının görevini kötüye kullandığı gerekçesiyle ilçe belediye encümeni üyelerini görevden almaya karar vermiştir.\n\n5216 sayılı Kanun m.17 ve m.18 uyarınca başkanın yetki sınırı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Büyükşehir başkanı ilçeler arası koordinasyonu sağlamak ve büyükşehir teşkilatını yönetmekle görevlidir; ancak başka bir kamu tüzel kişisi olan ilçe belediyesinin seçilmiş encümen üyelerini görevden alma yetkisine sahip değildir.',
          'Büyükşehir başkanı tüm ilçe encümenlerinin doğrudan hiyerarşik amiridir.',
          'Büyükşehir başkanı ilçe belediyelerinin tüm memurlarını doğrudan işten çıkarabilir.',
          'Büyükşehir başkanı, ilçe meclisinin encümen seçimini gerekçesiz iptal edebilir.',
          'Büyükşehir başkanı ilçe belediyelerinin bütçe dışı harcamalarını kendisi imzalar.',
        ],
        0,
        '5216 sayılı Kanun m.18 uyarınca büyükşehir belediye başkanı büyükşehir belediyesi teşkilatının en üst amiri olarak büyükşehir idaresini sevk ve idare eder, büyükşehir ve bağlı kuruluşları arasında koordinasyonu sağlar; ancak ayrı kamu tüzel kişiliğine sahip ilçe belediyelerinin seçilmiş organları üzerinde hiyerarşik görevden alma yetkisi yoktur.',
        '5216 s. K. m. 17, m. 18'
      ),
      q(
        15,
        7,
        'İleri',
        '5216 sayılı Kanun m.17’de büyükşehir belediye başkanının görev süresi boyunca tabi olduğu özel yasaklar arasında aşağıdakilerden hangisi yer alır?',
        [
          'İlçe belediye başkanlarıyla resmî toplantı yapamama yasağı',
          'Siyasi partilerin yönetim ve denetim organlarında görev alamama ve profesyonel spor kulüplerinin başkanlığını yapamama/yönetiminde bulunamama yasağı',
          'Üniversitelerde hiçbir bilimsel konferansa katılamama yasağı',
          'Büyükşehir encümeni toplantılarına katılamama yasağı',
          'Kamu yararına çalışan vakıfların mütevelli heyetinde fahri olarak yer alamama yasağı',
        ],
        1,
        '5216 sayılı Kanun m.17 (ve 5393 m.37 paraleli) uyarınca büyükşehir ve ilçe belediye başkanları görevlerinin devamı süresince siyasi partilerin yönetim ve denetim organlarında görev alamaz; profesyonel spor kulüplerinin başkanlığını yapamaz ve yönetiminde bulunamazlar.',
        '5216 s. K. m. 17'
      ),
      q(
        15,
        8,
        'İleri',
        'Olay: (F) Büyükşehir Belediye Başkanı, belediyeye bağlı Su ve Kanalizasyon İdaresi ile büyükşehir şirketinin üst düzey yöneticileriyle birlikte acil su kesintisi krizini yönetmektedir. Aynı gün büyükşehir belediyesi tüzel kişiliği aleyhine açılan bir tazminat davasında belediyeyi mahkemede kimin temsil edeceği sorulmuştur.\n\n5216 sayılı Kanun m.17 ve m.18’e göre büyükşehir belediyesini davacı veya davalı sıfatıyla yargı yerlerinde temsil yetkisi kime aittir?',
        [
          'Yalnızca büyükşehir meclis başkanvekiline',
          'Doğrudan il valisine',
          'Büyükşehir belediyesi idaresinin başı ve tüzel kişiliğinin temsilcisi sıfatıyla büyükşehir belediye başkanına (bizzat veya vekil tayin edeceği avukatlar aracılığıyla)',
          'Yalnızca encümenin en kıdemli meclis üyesine',
          'Büyükşehir belediyesinin özel denetim komisyonuna',
        ],
        2,
        '5216 sayılı Kanun m.17 ve m.18/c uyarınca büyükşehir belediye başkanı belediye tüzel kişiliğinin temsilcisidir; belediyeyi devlet dairelerinde, törenlerde, davacı veya davalı olarak da yargı yerlerinde temsil etmek veya vekil tayin etmek başkanın görev ve yetkileri arasındadır.',
        '5216 s. K. m. 17, m. 18'
      ),
      q(
        15,
        9,
        'İleri',
        'Olay: (G) Büyükşehir Belediyesinde büyükşehir belediye başkanı rahatsızlığı nedeniyle 15 günlük rapor almış ve belediye dışına çıkmıştır. Bu sürede belediyenin imza ve meclis başkanlığı işlerini yürütmek üzere bir başkan vekili görevlendirilmesi gerekmektedir.\n\n5216 sayılı Kanun m.19 ve m.28 atfıyla 5393 m.40 uyarınca bu durumda büyükşehir belediye başkan vekili nasıl belirlenir?',
        [
          'Genel sekreter kanunen otomatik olarak başkan vekili olur.',
          'İçişleri Bakanı 15 günlük süre için vali yardımcısını vekil atar.',
          'Büyükşehir encümeni gizli oyla bir daire başkanını vekil seçer.',
          'Başkanın görevlendirdiği süreyle sınırlı olmak üzere, büyükşehir belediye başkanı büyükşehir belediye meclisi üyeleri arasından birini başkan vekili olarak görevlendirir.',
          'En yüksek oyu alan ilçe belediye başkanı doğrudan vekâlet eder.',
        ],
        3,
        '5216 sayılı Kanun m.19 (ve m.28 yollamasıyla 5393 m.40) gereğince büyükşehir belediye başkanı izin, hastalık veya başka bir sebeple görev başında bulunamadığı hâllerde bu süre içinde kendisine vekâlet etmek üzere **büyükşehir belediye meclisi üyeleri arasından** birini başkan vekili olarak görevlendirir (genel sekreter memurdur, başkan vekili olamaz; ancak encümene m.16 gereği başkanlık eder).',
        '5216 s. K. m. 19; 5393 s. K. m. 40'
      ),
      q(
        15,
        10,
        'Orta',
        '5216 sayılı Kanun m.18’de büyükşehir belediye başkanının görev ve yetkileri arasında aşağıdakilerden hangisi **yer almaz**?',
        [
          'Büyükşehir belediyesinin hak ve menfaatlerini korumak',
          'Büyükşehir belediye meclisine ve encümenine başkanlık etmek, bu organların kararlarını uygulamak',
          'Bütçeyi uygulamak, bütçede meclis ve encümenin yetkisi dışındaki aktarmalara onay vermek',
          'Gerektiğinde belediye hizmetleriyle ilgili şartlı veya şartsız bağışları kabul etmek (şartsız bağışlar ve meclis kararıyla şartlı bağışlar usulü çerçevesinde)',
          'İlçe belediye meclislerinin imar dışındaki olağan kararlarını gerekçesiz olarak iptal etmek',
        ],
        4,
        'Büyükşehir belediye başkanı büyükşehir teşkilatını, bütçeyi, meclis ve encümen kararlarını yönetir ve uygular; ancak ilçe belediye meclislerinin imar ve bütçe dışındaki kararları üzerinde iptal yetkisi bulunmamaktadır.',
        '5216 s. K. m. 18'
      ),
      q(
        15,
        11,
        'İleri',
        'Olay: (H) Büyükşehir Belediyesinde encümen toplantısına büyükşehir belediye başkanı katılamamış ve kanun gereği genel sekreter encümene başkanlık etmiştir. Toplantıda 6 üye hazır bulunmuş ve bir taşınmaz kiralama kararında oylar 3 kabul, 3 ret şeklinde eşit çıkmıştır.\n\n5216 sayılı Kanun m.16 ve 5393 m.35 uyarınca bu oylamanın sonucu nedir?',
        [
          'Oyların eşitliği hâlinde başkanın (toplantıya başkanlık eden genel sekreterin) bulunduğu tarafın oyu çoğunluk sayılır.',
          'Eşitlik hâlinde öneri her zaman reddedilmiş sayılır.',
          '6 üye ile encümen toplantı yeter sayısı sağlanmadığından karar geçersizdir.',
          'Genel sekreterin encümende oy hakkı yoktur.',
          'Eşitlik hâlinde çekimser oy hakkı kullanılır.',
        ],
        0,
        '11 üyeli büyükşehir encümeninde toplantı yeter sayısı 6’dır (toplantı nisabı sağlanmıştır). 5393 m.35 (5216 m.28 atfıyla) gereği oyların eşitliği hâlinde başkanın (veya başkanın yokluğunda encümene başkanlık eden genel sekreterin) bulunduğu taraf çoğunluk sayılır.',
        '5216 s. K. m. 16, m. 28; 5393 s. K. m. 35'
      ),
      q(
        15,
        12,
        'İleri',
        'Olay: (I) Büyükşehir Belediye Başkanı, görev süresi biten ve belediye başkanlığına yeniden seçilemeyen bir önceki dönem büyükşehir başkanının atadığı 4 başkan danışmanının sözleşmelerini yeni dönemde de feshetmeden devam ettirmek istemekle beraber, kendisi ayrıca 5 yeni danışman daha atamak istemektedir (il nüfusu 1.400.000).\n\n5216 sayılı Kanun m.20 açısından hukuki durum nedir?',
        [
          'Önceki başkanın danışmanları süresiz memur oldukları için yeni dönemde de kadroda kalır ve üstüne 5 yeni danışman atanabilir.',
          'Başkan danışmanlarının görev süresi kendilerini atayan belediye başkanının görev süresiyle sınırlı olduğu gibi, nüfusu 2 milyonun altındaki büyükşehirlerde toplam danışman sayısı 5’i aşamaz; bu nedenle toplamda 9 danışman çalıştırılması Kanun’a aykırıdır.',
          'Danışman sayısı sınırı yalnızca sözleşmeliler için geçerlidir.',
          'Encümen kararıyla danışman sayısı 12’ye çıkarılabilir.',
          'Nüfusu 1 milyonun üzerinde olan büyükşehirlerde sınır 20’dir.',
        ],
        1,
        '5216 sayılı Kanun m.20 gereğince başkan danışmanlarının görev süresi belediye başkanının görev süresi ile sınırlıdır ve nüfusu 2 milyonun altındaki büyükşehirlerde görevlendirilebilecek danışman sayısı en fazla 5’tir. Toplam 9 danışman çalıştırılamaz.',
        '5216 s. K. m. 20'
      ),
      q(
        15,
        13,
        'İleri',
        'Olay: (J) Büyükşehir Belediye Başkanı, meclis üyelerinden seçilen encümen üyelerinin görev süresini 2 yıla çıkaran bir başkanlık oluru yayımlamış; ayrıca birim amirleri arasından seçtiği 3 encümen üyesinin dışında kalan 2 üyelik için mali hizmetler birim amirini atlamıştır.\n\n5216 sayılı Kanun m.16’ya göre yapılan bu iki işlemin hukuki değerlendirmesi nedir?',
        [
          'Her iki işlem de başkanın encümeni serbestçe oluşturma yetkisi içindedir.',
          'Yalnızca süre değişikliği aykırıdır; mali hizmetler birim amirinin encümende bulunması zorunlu değildir.',
          'Her iki işlem de 5216 m.16’ya aykırıdır: meclisten seçilen encümen üyelerinin görev süresi 1 yıldır ve memur üyeler içinde genel sekreter ile mali hizmetler birim amirinin yer alması kanunen zorunludur.',
          'Encümenin memur üyelerini de belediye meclisi seçer.',
          'Mali hizmetler birim amiri yalnızca bütçe aylarında encümene katılır.',
        ],
        2,
        '5216 sayılı Kanun m.16 uyarınca belediye meclisi encümene kendi üyeleri arasından **bir yıl** için gizli oyla 5 üye seçer; başkanın birim amirleri arasından seçeceği 5 üyeden **birinin genel sekreter, birinin mali hizmetler birim amiri** olması kanuni zorunluluktur.',
        '5216 s. K. m. 16'
      ),
      q(
        15,
        14,
        'İleri',
        '5216 sayılı Kanun m.18 uyarınca büyükşehir belediye başkanının büyükşehir belediye bütçesinde meclis ve encümenin yetkisi dışında kalan ödenek aktarmaları yapma yetkisiyle ilgili olarak aşağıdakilerden hangisi doğrudur?',
        [
          'Büyükşehir başkanı bütçede hiçbir aktarma yapamaz.',
          'Bütçedeki tüm aktarmaları yalnızca büyükşehir genel sekreteri yapar.',
          'Bütçe aktarmalarının tamamı Sayıştay iznine tabidir.',
          'Büyükşehir belediye başkanı, bütçeyi uygular ve bütçede meclis ile encümenin yetkisi dışında kalan aktarmalara onay verir (Mahalli İdareler Bütçe ve Muhasebe Yönetmeliği kapsamındaki harcama birimi/fonksiyonel sınırlamalar dâhilinde).',
          'Aktarma yetkisi yalnızca ilçe belediye başkanlarına aittir.',
        ],
        3,
        '5216 sayılı Kanun m.18/d’de büyükşehir belediye başkanının görev ve yetkileri arasında "Bütçeyi uygulamak, bütçede meclis ve encümenin yetkisi dışında kalan aktarmalara onay vermek" açıkça sayılmıştır.',
        '5216 s. K. m. 18/d'
      ),
      q(
        15,
        15,
        'Orta',
        'Olay: (K) Büyükşehir Belediye Başkanı, büyükşehir sınırları içindeki bir şahsın bağışlamak istediği ve üzerinde herhangi bir yükümlülük veya koşul bulunmayan arsa ile yılda belirli bir etkinlik düzenleme koşuluna bağlanmış bir nakdi bağışı kabul etmek istemektedir.\n\n5216 sayılı Kanun m.18/g ve 5393 m.18/g çerçevesinde bu iki bağışın kabul usulü nasıldır?',
        [
          'Her iki bağışı da büyükşehir encümeni tek başına kabul eder.',
          'Şartsız bağışı ilçe kaymakamı, şartlı bağışı vali kabul eder.',
          'Büyükşehir başkanı hiçbir bağışı kabul edemez.',
          'Her iki bağışın da kabulü yalnızca Cumhurbaşkanı onayıyla olur.',
          'Şartsız bağışları büyükşehir belediye başkanı doğrudan kabul edebilir; şartlı bağışların kabulü için ise belediye meclisinin kararı gerekir.',
        ],
        4,
        '5216 sayılı Kanun m.18/g gereğince şartsız bağışları kabul etmek büyükşehir belediye başkanının görev ve yetkileri arasındadır; şartlı bağışların kabulü ise m.28 yollamasıyla 5393 m.18/g uyarınca belediye meclisinin kararına bağlıdır.',
        '5216 s. K. m. 18/g; 5393 s. K. m. 18/g'
      ),
      q(
        15,
        16,
        'İleri',
        'Olay: (L) Büyükşehir Belediyesinde büyükşehir belediye başkanı mazeretsiz ve kesintisiz biçimde 25 gündür görevine gelmemekte, belediye meclisi toplantılarına katılmamakta ve bu durum İçişleri Bakanlığınca tespit edilmiş bulunmaktadır.\n\n5216 sayılı Kanun m.28 ve 5393 m.44 çerçevesinde bu durumun hukuki sonucu nedir?',
        [
          'Mazeretsiz ve kesintisiz olarak 20 günden fazla görevini terk eden ve bu durumu mahallin mülki idare amirince tespit edilen belediye başkanının başkanlık sıfatı İçişleri Bakanlığının başvurusu üzerine Danıştay kararıyla sona erer.',
          'Başkan hakkında yalnızca 1 aylık huzur hakkı kesintisi uygulanır.',
          'Büyükşehir meclisi üçte iki çoğunlukla yeni başkan atar.',
          'Mazeretsiz devamsızlıkta süre sınırı 90 gündür.',
          'Genel sekreter doğrudan büyükşehir belediye başkanı unvanını alır.',
        ],
        0,
        '5216 sayılı Kanun’da hüküm bulunmayan başkanlık sıfatının düşmesi hâllerinde 5393 m.44 uygulanır: Mazeretsiz ve kesintisiz olarak 20 günden fazla görevini terk eden ve bu durumu mahallin mülki idare amirince tespit edilen belediye başkanının başkanlığı, İçişleri Bakanlığının başvurusu üzerine Danıştay kararıyla sona erer.',
        '5216 s. K. m. 28; 5393 s. K. m. 44'
      ),
      q(
        15,
        17,
        'İleri',
        'Olay: (M) Büyükşehir Belediye Başkanı, görevi nedeniyle hakkında başlatılan rüşvet ve ihaleye fesat karıştırma soruşturması kapsamında İçişleri Bakanlığı tarafından geçici bir tedbir olarak görevden uzaklaştırılmıştır.\n\n5216 sayılı Kanun m.19 ve 5393 m.45 çerçevesinde bu durumda büyükşehir belediyesinin yönetimi nasıl sürdürülür?',
        [
          'Görevden uzaklaştırma kararıyla başkanlık tamamen boşalmış sayılır ve 60 gün içinde ara seçim yapılır.',
          'Belediye başkanının görevden uzaklaştırılması hâlinde büyükşehir belediye meclisi 10 gün içinde kendi üyeleri arasından bir "başkan vekili" seçer; başkan vekili görevden uzaklaştırma süresi bitene veya yeni hukuki durum doğana kadar görev yapar.',
          'Görevden uzaklaştırılan başkanın yerine il valisi vekâlet eder.',
          'Genel sekreter büyükşehir belediye başkanı seçilene kadar tam yetkili başkandır.',
          'Büyükşehir meclisi de kendiliğinden fesholunur.',
        ],
        1,
        'Anayasa m.127 ve 5393 m.45 (5216 m.28 atfıyla) uyarınca belediye başkanının görevden uzaklaştırılması, tutuklanması veya hizmete engel hastalığı hâlinde belediye meclisi 10 gün içinde bir başkan vekili seçer (bu aşamada yeni başkan seçilmez, çünkü başkanlık sıfatı kesin düşmeyle boşalmamıştır).',
        'Anayasa m. 127; 5216 s. K. m. 28; 5393 s. K. m. 45'
      ),
      q(
        15,
        18,
        'İleri',
        '5216 sayılı Kanun m.19’da büyükşehir belediye başkan vekilinin hakları ve yetkileriyle ilgili kural aşağıdakilerden hangisidir?',
        [
          'Başkan vekili encümene ve meclise katılamaz, yalnızca imza işlerine bakar.',
          'Başkan vekili büyükşehir belediyesinden hiçbir ödenek alamaz.',
          'Başkan vekili, başkanın yetkilerine sahiptir ve görev yaptığı süre boyunca başkana ödenen aylık ödeneğin gün hesabıyla tutarını alır (seçilmiş vekil ise 5393 m.45 uyarınca).',
          'Başkan vekili yalnızca 24 saat süreyle görev yapabilir.',
          'Başkan vekili mecliste çift oy kullanır.',
        ],
        2,
        '5216 sayılı Kanun m.19 ve 5393 m.45 uyarınca büyükşehir belediye başkan vekili görev yaptığı süre içinde başkanın yetkilerine sahiptir (izin/hastalık hâlinde başkanın görevlendirdiği vekil kendi meclis üyeliği özlük haklarına ek günlük ödenek, meclisçe seçilen başkan vekili ise başkanın aylık ödeneğini gün hesabıyla alır).',
        '5216 s. K. m. 19; 5393 s. K. m. 45'
      ),
      q(
        15,
        19,
        'İleri',
        'Olay: (N) Büyükşehir Belediye Başkanı, belediyede bir yıllık encümen üyeliği seçiminde gizli oylama yerine açık oylama yaptırmış ve encümenin meclis üyeliği kontenjanından 5 yerine 6 üye seçilmesini sağlamıştır.\n\n5216 sayılı Kanun m.16’ya göre yapılan bu seçimin hukuki durumu nedir?',
        [
          'Gizli oylama şartına ve 5 meclis üyesi sabit sayısına aykırı olduğu için encümen seçimi hukuken sakattır ve idari yargıca iptal edilir.',
          'Meclis oylaması açık yapılmış olsa bile çoğunluk sağlanmışsa geçerlidir.',
          'Başkan uygun görürse encümen üye sayısını 15’e kadar çıkarabilir.',
          'Meclisten seçilen 6. üye yalnızca oy hakkı olmadan gözlemci olur.',
          'Encümen seçimi yalnızca büyükşehir encümeninin kendi kararıyla yenilenebilir.',
        ],
        0,
        '5216 sayılı Kanun m.16’da belediye meclisinin kendi üyeleri arasından bir yıl için **gizli oyla 5 üye** seçeceği emredici şekilde düzenlenmiştir. Gizli oy usulüne uyulmaması ve kanuni 5 üye sınırının aşılması şekil ve yetki yönünden ağır hukuka aykırılık oluşturur.',
        '5216 s. K. m. 16'
      ),
      q(
        15,
        20,
        'İleri',
        'Olay: (P) Büyükşehir Belediyesinde büyükşehir belediye başkanı, bağlı kuruluşlardan Su ve Kanalizasyon İdaresinin (İSKİ/ASKİ modeli) genel kurul ve yönetim kurulu işleyişiyle büyükşehir meclisinin ilişkisini incelemektedir.\n\n5216 sayılı Kanun m.12, m.18 ve 2560 sayılı Kanun birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?',
        [
          'Su ve Kanalizasyon İdaresinin genel kurulu bakanlar tarafından oluşturulur.',
          'Su ve Kanalizasyon İdaresi büyükşehir belediyesinden tamamen bağımsız bir devlet kurumudur.',
          'Büyükşehir belediye başkanı, su ve kanalizasyon idaresinin işlerine hiçbir şekilde karışamaz.',
          'Su ve Kanalizasyon İdaresinin genel kurulu büyükşehir belediye meclisi, yönetim kurulu başkanı ise büyükşehir belediye başkanıdır.',
          'Su ve Kanalizasyon İdaresi yönetim kurulunu ilçe belediye meclisleri seçer.',
        ],
        3,
        '2560 sayılı Kanun ve 5216 sayılı Kanun bağlantısı uyarınca büyükşehir belediyesine bağlı Su ve Kanalizasyon İdaresinin Genel Kurulu **büyükşehir belediye meclisi**, Yönetim Kurulu Başkanı ise **büyükşehir belediye başkanı**dır.',
        '5216 s. K. m. 12, m. 18; 2560 s. K. m. 4, m. 7'
      ),
    ],
  },
  {
    id: 'kanun-5216-test-16',
    testNumber: 16,
    title: 'Test 16 · Teşkilat, Genel Sekreterlik, Personel ve Şirket İşletmeleri',
    articleRange: 'm. 21–22, m. 26',
    focusSummary:
      'Büyükşehirde başkan yardımcısı kadrosunun bulunmaması, genel sekreter ve yardımcıların atanma usulü ile nüfusa göre sayı sınırı (3–5), birimlerin meclis kararıyla kurulması, personel ikramiyesi ve şirketlere büfe-otopark-çay bahçesi devri kuralları.',
    durationMinutes: 25,
    questions: [
      q(
        16,
        1,
        'İleri',
        'Olay: Yeni kurulan (A) Büyükşehir Belediyesinde teşkilat şeması hazırlanırken bir daire başkanı tarafından hazırlanan taslakta "3 adet Büyükşehir Belediye Başkan Yardımcısı" kadrosu ihdas edilmesi ve müdürlüklerin belediye başkanının yazılı oluruyla kurulması önerilmiştir.\n\n5216 sayılı Kanun m.21 uyarınca bu taslağın hukuka uygunluğu nedir?',
        [
          'Taslağın her iki kısmı da hukuka aykırıdır: büyükşehir belediyesi teşkilatı genel sekreterlik, daire başkanlıkları ve müdürlüklerden oluşur (başkan yardımcısı kadrosu bulunmaz) ve birimlerin kurulması, kaldırılması veya birleştirilmesi büyükşehir belediye meclisinin kararı ile olur.',
          'Büyükşehirlerde en fazla 4 başkan yardımcısı kadrosu kurulabilir.',
          'Birimleri kurma ve kaldırma yetkisi tamamen büyükşehir başkanına aittir.',
          'Müdürlükler meclis kararı olmadan valilik onayıyla kurulur.',
          'Büyükşehir teşkilatında daire başkanlığı yerine yalnızca şube müdürlükleri bulunur.',
        ],
        0,
        '5216 sayılı Kanun m.21’e göre büyükşehir belediyesi teşkilatı; norm kadroya uygun olarak genel sekreterlik, daire başkanlıkları ve müdürlüklerden oluşur. Büyükşehir belediyelerinde "belediye başkan yardımcısı" kadrosu yoktur; ayrıca birimlerin kurulması, kaldırılması veya birleştirilmesi **büyükşehir belediye meclisinin kararı** ile yapılır.',
        '5216 s. K. m. 21'
      ),
      q(
        16,
        2,
        'İleri',
        'Olay: (B) Büyükşehir Belediye Başkanı, yeni atamak istediği genel sekreter ile 2 genel sekreter yardımcısının atama kararnamelerini hazırlatmıştır.\n\n5216 sayılı Kanun m.22 uyarınca genel sekreter ile genel sekreter yardımcılarının atanma makamları aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Her ikisi de büyükşehir belediye meclisince seçilir.',
          'Genel sekreter, büyükşehir belediye başkanının teklifi üzerine Çevre, Şehircilik ve İklim Değişikliği Bakanı tarafından atanır; genel sekreter yardımcıları ve daire başkanları ise büyükşehir belediye başkanı tarafından atanır.',
          'Genel sekreter büyükşehir başkanınca, yardımcıları ise vali tarafından atanır.',
          'Her ikisi de doğrudan Cumhurbaşkanı kararıyla atanır.',
          'Genel sekreteri büyükşehir encümeni, yardımcılarını da İçişleri Bakanı atar.',
        ],
        1,
        '5216 sayılı Kanun m.22 (ve 703 s. KHK/ilgili Bakanlık uyum düzenlemesi) uyarınca büyükşehir belediyesi personeli büyükşehir belediye başkanı tarafından atanır; ancak **genel sekreter**, belediye başkanının teklifi üzerine ilgili Bakan (Çevre, Şehircilik ve İklim Değişikliği Bakanı) tarafından atanır. Genel sekreter yardımcıları ve daire başkanları başkan tarafından atanır.',
        '5216 s. K. m. 22'
      ),
      q(
        16,
        3,
        'İleri',
        'Olay: Nüfusu 4.100.000 olan (C) Büyükşehir Belediyesinde 5 genel sekreter yardımcısı görev yapmaktayken, nüfusu 1.800.000 olan (D) Büyükşehir Belediyesinde de 5 genel sekreter yardımcısı atanmak istenmektedir.\n\n5216 sayılı Kanun m.21 uyarınca her iki büyükşehirdeki genel sekreter yardımcısı sayı sınırları nasıldır?',
        [
          'Her büyükşehirde nüfusa bakılmaksızın en fazla 5 genel sekreter yardımcısı atanabilir.',
          'Her büyükşehirde en fazla 3 genel sekreter yardımcısı atanabilir.',
          'Nüfusu 3 milyonun üzerinde olan büyükşehirlerde en fazla 5, diğer büyükşehir belediyelerinde ise en fazla 3 genel sekreter yardımcısı atanabilir; dolayısıyla (D) Büyükşehir Belediyesinde 5 yardımcı atanması kanuna aykırıdır.',
          'Nüfusu 3 milyonun üzerindekilerde 7, diğerlerinde 5 genel sekreter yardımcısı atanır.',
          'Genel sekreter yardımcısı sayısı meclis kararıyla sınırsız artırılabilir.',
        ],
        2,
        '5216 sayılı Kanun m.21’in son fıkrası gereğince büyükşehir belediyelerinde hizmetlerin yürütülmesinde yardımcı olmak üzere, nüfusu **üç milyonun üzerinde** olan büyükşehir belediyelerinde en fazla **beş**, diğer büyükşehir belediyelerinde en fazla **üç** genel sekreter yardımcısı atanabilir.',
        '5216 s. K. m. 21'
      ),
      q(
        16,
        4,
        'İleri',
        'Olay: (E) Büyükşehir Belediyesinde büyükşehir belediye başkanı, mülkiyeti büyükşehir belediyesine ait sahil bandındaki 6 adet büfe ile 2 açık otoparkı ihale yapmaksızın büyükşehir belediye meclisi kararıyla belediyenin %99 sermayeli şirketine işletme hakkı olarak devretmiştir. Şirket ise bu büfelerden 2 tanesini hiç ihale yapmadan doğrudan üçüncü bir özel işletmeciye kiralamıştır.\n\n5216 sayılı Kanun m.26’ya göre yapılan her iki işlemin hukuki durumu nedir?',
        [
          'Hem belediyenin şirketine devri hem de şirketin üçüncü kişiye devri ihalesiz yapılabilir.',
          'Belediye şirketine dahi ihalesiz devir yapılamaz.',
          'Şirket yalnızca kendi meclisi kararıyla üçüncü kişiye ihalesiz kiralama yapabilir.',
          'Büyükşehir belediyesi büfe, otopark ve çay bahçelerini meclis kararıyla kendi şirketlerine 2886 sayılı Kanuna tabi olmaksızın devredebilir/işlettirebilir; ancak bu şirketler söz konusu yerleri üçüncü kişilere 2886 sayılı Devlet İhale Kanunu hükümlerine tabi olmaksızın (ihalesiz) devredemez/kiralayamaz.',
          'Otoparklar yalnızca UKOME tarafından kiralanır.',
        ],
        3,
        '5216 sayılı Kanun m.26’nın açık düzenlemesine göre büyükşehir belediyesi mülkiyetinde veya tasarrufunda bulunan büfe, otopark ve çay bahçelerini belediye meclisinin belirleyeceği süre ve bedelle belediye şirketlerine ihalesiz işlettirebilir; ancak bu yerlerin belediye şirketlerince üçüncü kişilere devri 2886 sayılı Devlet İhale Kanunu hükümlerine tabidir.',
        '5216 s. K. m. 26'
      ),
      q(
        16,
        5,
        'İleri',
        'Olay: (F) Büyükşehir Belediyesinde, belediyenin kurmuş olduğu bir şirketin yönetim kurulunda görev alabilecek personel belirlenirken hukuk müşaviri, daire başkanlarının ve genel sekreterin yönetim kurulunda görev alıp alamayacağı sorulmuştur.\n\n5216 sayılı Kanun m.26 uyarınca belediye ve bağlı kuruluş personelinin şirket yönetim/denetim kurullarında görev almasıyla ilgili kural nedir?',
        [
          'Hiçbir belediye memuru belediye şirketlerinin yönetim kurulunda görev alamaz.',
          'Yalnızca sözleşmeli işçiler yönetim kuruluna seçilebilir.',
          'Yalnızca genel sekreter görev alabilir; daire başkanları görev alamaz.',
          'Belediye şirketlerinde yalnızca ilçe meclis üyeleri yönetici olabilir.',
          'Genel sekreter ile belediye ve bağlı kuruluşlarda yöneticilik sıfatını haiz personel, büyükşehir belediyesinin kurduğu şirketlerin yönetim ve denetim kurullarında görev alabilirler.',
        ],
        4,
        '5216 sayılı Kanun m.26 gereğince genel sekreter ile belediye ve bağlı kuruluşlarda yöneticilik sıfatını haiz personel, büyükşehir belediyesinin sermaye şirketlerinin yönetim ve denetim kurullarında görev alabilirler.',
        '5216 s. K. m. 26'
      ),
      q(
        16,
        6,
        'İleri',
        'Olay: (G) Büyükşehir Belediyesinde genel sekreter kadrosuna atanan (X) kişisi, 3 yıl görev yaptıktan sonra büyükşehir belediye başkanının talebi ve ilgili Bakanın onayıyla görevden alınmıştır.\n\n5216 sayılı Kanun m.22 uyarınca genel sekreterlik görevinden alınan veya görev süresi sona eren bu memurun özlük ve atama hakları bakımından aşağıdakilerden hangisi doğrudur?',
        [
          'Genel sekreter kadrosuna atanma şekli ve genel idare hizmetleri statüsü çerçevesinde, genel sekreterlik görevinden alınanlar belediyede daha önce bulundukları veya kazanılmış hak aylık derecelerine uygun başka bir kadroya (ya da bakanlık/ilgili mevzuatındaki uzmanlık/müşavirlik/genel sekreterlik ek gösterge ve atama hakları korunarak) atanırlar; doğrudan memuriyetle ilişkileri kesilmez.',
          'Genel sekreter görevden alındığında devlet memurluğu statüsü tamamen sona erer.',
          'Genel sekreterler yalnızca 1 yıllık geçici sözleşmeyle çalışırlar.',
          'Görevden alınan genel sekreter otomatik olarak ilçe kaymakamı olarak atanır.',
          'Genel sekreteri belediye başkanı ilgili bakanın onayı olmadan tek başına görevden alır.',
        ],
        0,
        '5216 sayılı Kanun m.22 uyarınca genel sekreter kadrosuna atananlar genel idare hizmetleri sınıfına dâhil olup, görevden alınmaları yine atamadaki usule (başkanın teklifi/ilgili Bakanlık işlemi veya mevzuat hükümleri) ve devlet memurluğu güvencelerine tabidir; memuriyet hakları kazanılmış hak aylıkları çerçevesinde korunur.',
        '5216 s. K. m. 22'
      ),
      q(
        16,
        7,
        'Orta',
        '5216 sayılı Kanun m.22 uyarınca büyükşehir belediyesinde sözleşmeli ve işçi statüsünde çalışanlar **hariç** olmak üzere büyükşehir belediye memurlarına başarı durumlarına göre verilebilecek ikramiyenin yıllık azami sınırı ve yetkili mercii aşağıdakilerden hangisidir?',
        [
          'Encümen kararıyla yılda bir kez 1 aylık maaş tutarında',
          'Devlet memurlarına yılda en fazla iki kez toplam 2 aylık tutarını aşmamak üzere (en çok yüzde on oranıyla/belirli memur sayısını geçmemek kaydıyla) belediye başkanının teklifi ve meclisin kararı ile ikramiye verilebilir (5393 m.49 çerçevesiyle bağlantılı olarak m.22 kapsamındaki ikramiye kuralı).',
          'Tüm personele sınırsız ikramiye dağıtılabilir.',
          'Memurlara ikramiye verilmesi kanunen tamamen yasaktır.',
          'Yalnızca genel sekreter ve daire başkanlarına verilir.',
        ],
        1,
        '5216 sayılı Kanun m.22 uyarınca sözleşmeli ve işçi statüsünde çalışanlar hariç büyükşehir belediye memurlarına, başarı durumlarına göre toplam memur sayısının yüzde onunu geçmemek ve Devlet memurlarına uygulanan aylık katsayının (belirlenen gösterge çarpımı) sınırları dâhilinde yılda en fazla iki kez ikramiye verilebilmesi esası düzenlenmiştir.',
        '5216 s. K. m. 22'
      ),
      q(
        16,
        8,
        'İleri',
        'Olay: (H) Büyükşehir Belediyesinde norm kadro ilke ve standartlarına aykırı şekilde belediye meclisi kararıyla ilave 500 memur kadrosu ihdas edilerek açıktan atama ilanı verilmiştir.\n\n5216 sayılı Kanun m.21 ve m.22 ile 5393 m.49 birlikte değerlendirildiğinde bu işlemin hukuki sonucu nedir?',
        [
          'Büyükşehir meclisi norm kadro sınırlarını aşarak istediği kadar kadro ihdas edebilir.',
          'Norm kadro sınırı yalnızca ilçe belediyelerini bağlar.',
          'Büyükşehir belediyesi teşkilatı ve personel istihdamı norm kadro ilke ve standartlarına uygun olmak zorundadır; norm kadroya aykırı ihdas edilen kadro ve atama işlemleri hukuka aykırıdır ve mali/idari denetime takılır.',
          'Sadece encümen onaylarsa norm kadro aşılabilir.',
          'Büyükşehir başkanı ildeki nüfus artışına göre norm kadro yönetmeliğini tek başına değiştirebilir.',
        ],
        2,
        '5216 sayılı Kanun m.21’de teşkilatın norm kadroya uygun oluşturulacağı, m.22 ve 5393 m.49’da ise norm kadro ilke ve standartlarının Çevre, Şehircilik ve İklim Değişikliği Bakanlığı ile ilgili merkezi kurumlarca belirleneceği emredilmiştir; meclis kararıyla norm kadro dışı kadro ihdas edilemez.',
        '5216 s. K. m. 21, m. 22; 5393 s. K. m. 49'
      ),
      q(
        16,
        9,
        'İleri',
        'Olay: (I) Büyükşehir Belediyesinde büyükşehir belediyesi, görev alanındaki toplu taşıma ve çevre hizmetlerini yürütmek üzere yeni bir anonim şirket kurmaya karar vermiştir.\n\n5216 sayılı Kanun m.26 ve 5393 m.70 hükümleri birlikte ele alındığında bu şirket kuruluşu için aranan şart aşağıdakilerden hangisidir?',
        [
          'Yalnızca büyükşehir belediye başkanının noterden şirket sözleşmesi imzalaması yeterlidir.',
          'Büyükşehir encümeni kararıyla kurulur; başka bir izin aranmaz.',
          'Yalnızca Ticaret Odası onayı yeterlidir.',
          'Büyükşehir belediye meclisinin kararı ve Cumhurbaşkanının izni gerekir.',
          'Yalnızca büyükşehir ilçe belediyelerinin oy birliğiyle kurulur.',
        ],
        3,
        '5216 sayılı Kanun m.26’da büyükşehir belediyesinin ilgili mevzuatta belirtilen usullere göre sermaye şirketleri kurabileceği düzenlenmiştir; m.28 atfı ve 5393 m.70 (ve 4046 sayılı Kanun m.26) gereği belediyelerin şirket kurabilmesi veya kurulmuş şirketlere ortak olabilmesi için belediye meclisi kararı ve Cumhurbaşkanının izni zorunludur.',
        '5216 s. K. m. 26, m. 28; 5393 s. K. m. 70'
      ),
      q(
        16,
        10,
        'İleri',
        'Olay: (J) Büyükşehir Belediyesi, kendi sınırları içindeki ilçe belediyelerinde memur ve sözleşmeli personel giderlerinin bütçe gelirlerine oranı sınırlarının (%30/%40) büyükşehir belediyesinde nasıl uygulanacağını incelemektedir.\n\n5216 sayılı Kanun m.22, m.28 ve 5393 m.49 çerçevesinde büyükşehir belediyesinin yıllık toplam personel gideri sınırı bütçe gelirlerinin yüzde kaçıdır?',
        [
          'Yüzde 20’sini aşamaz.',
          'Yüzde 40’ını aşamaz.',
          'Yüzde 50’sini aşamaz.',
          'Büyükşehir belediyeleri için personel gideri sınırı yoktur.',
          'Yıllık toplam personel giderleri, gerçekleşen en son yıl bütçe gelirlerinin yeniden değerleme oranıyla artırılacak miktarının yüzde otuzunu (%30) aşamaz.',
        ],
        4,
        '5393 sayılı Kanun m.49 (5216 m.28 yollamasıyla) uyarınca yıllık toplam personel giderleri gerçekleşen en son yıl bütçe gelirlerinin VUK yeniden değerleme oranıyla artırılacak miktarının %30’unu aşamaz (%40 sınırı yalnızca nüfusu 10.000’in altındaki belediyeler içindir; büyükşehirler nüfusları gereği %30 sınırına tabidir).',
        '5216 s. K. m. 28; 5393 s. K. m. 49'
      ),
      q(
        16,
        11,
        'İleri',
        'Olay: (K) Büyükşehir Belediyesinde genel sekreterlik makamına atanacak kişi hakkında gerekli nitelikler incelenirken adayın yükseköğrenim mezunu olmadığı, ancak 20 yıl belediyede şoförlük ve büro şefliği yaptığı görülmüştür.\n\n5216 sayılı Kanun m.22 ve 657 sayılı Kanun m.68/B genel hükümleri çerçevesinde bu atama yapılabilir mi?',
        [
          'Hayır; genel sekreter kadrosuna atanabilmek için 657 sayılı Kanun ve üst kademe/mahalli idare personel mevzuatında aranan yükseköğrenim (4 yıllık fakülte/yüksekokul) ve belirli hizmet süresi şartlarının sağlanması zorunludur.',
          'Evet; genel sekreterlik için herhangi bir öğrenim şartı aranmaz.',
          'Evet; yalnızca büyükşehir meclisi onaylarsa ilkokul mezunu da genel sekreter olabilir.',
          'Evet; büyükşehir başkanının danışmanı olan herkes öğrenim şartı aranmadan genel sekreter atanır.',
          'Hayır; yalnızca kaymakamlık sınavını kazananlar genel sekreter olabilir.',
        ],
        0,
        'Genel sekreter kadrosu genel idare hizmetleri sınıfında yer alan en üst düzey idari kadrodur. 657 sayılı Devlet Memurları Kanunu m.68/B ve ilgili atama mevzuatı uyarınca dört yıllık yükseköğrenim ve öngörülen kamu/özel hizmet süresi şartlarını taşımayan kişi genel sekreter olarak atanamaz.',
        '5216 s. K. m. 22; 657 s. K. m. 68/B'
      ),
      q(
        16,
        12,
        'Orta',
        '5216 sayılı Kanun m.21’de tanımlanan büyükşehir belediyesi teşkilat yapısına göre idari kademelenme yukarıdan aşağıya doğru nasıl sıralanır?',
        [
          'Başkan Yardımcılığı – Şube Müdürlüğü – Daire Başkanlığı',
          'Genel Sekreterlik (ve Genel Sekreter Yardımcılıkları) – Daire Başkanlıkları – Müdürlükler',
          'Valilik – Genel Sekreterlik – Müfettişlik',
          'Encümen – Daire Başkanlıkları – Şeflikler',
          'İlçe Belediye Başkanlıkları – Şube Müdürlükleri',
        ],
        1,
        '5216 sayılı Kanun m.21 uyarınca büyükşehir belediyesi teşkilatı norm kadroya uygun olarak genel sekreterlik (ve kanuni sınırlar içinde genel sekreter yardımcıları), daire başkanlıkları ve müdürlüklerden oluşur.',
        '5216 s. K. m. 21'
      ),
      q(
        16,
        13,
        'İleri',
        'Olay: (L) Büyükşehir Belediyesinde büyükşehir belediye meclisi kararıyla kurulmuş bulunan "Kültür ve Sosyal İşler Daire Başkanlığı" ile "Spor Hizmetleri Daire Başkanlığı" birimlerinin birleştirilerek tek daire başkanlığına dönüştürülmesi istenmektedir.\n\n5216 sayılı Kanun m.21 uyarınca bu birleştirme işlemini yapmaya yetkili organ hangisidir?',
        [
          'Büyükşehir belediye başkanı tek başına',
          'Büyükşehir genel sekreteri',
          'Büyükşehir belediye meclisi',
          'Büyükşehir belediye encümeni',
          'Valilik İdare Kurulu',
        ],
        2,
        '5216 sayılı Kanun m.21’e göre büyükşehir belediyesinde birimlerin kurulması, kaldırılması veya birleştirilmesi **büyükşehir belediye meclisinin kararı** ile olur.',
        '5216 s. K. m. 21'
      ),
      q(
        16,
        14,
        'İleri',
        'Olay: (M) Büyükşehir Belediyesi, büyükşehir sınırları içindeki bir park alanındaki çay bahçesini belediye şirketine meclis kararıyla 10 yıllığına işletmek üzere devretmiş; ancak şirket 1 yıl sonra çay bahçesinin işletmesini hiç ihale yapmadan doğrudan belediye başkanının bir yakınına ait limited şirkete devretmiştir.\n\n5216 sayılı Kanun m.26 ve ilgili ihale/etik kuralları uyarınca değerlendirme nedir?',
        [
          'Şirketler özel hukuk tüzel kişisi olduğundan 2886 sayılı Kanuna hiçbir durumda tabi değildir.',
          'Devir işlemi büyükşehir encümeni onaylarsa geçerlidir.',
          'Çay bahçeleri belediye taşınmazı sayılmadığı için ihale gerekmez.',
          'Büyükşehir belediyesi çay bahçesini kendi şirketine ihalesiz işlettirebilirse de, şirketin bu yeri üçüncü kişilere devri 5216 m.26 gereği 2886 sayılı Devlet İhale Kanununa tabidir; ihalesiz devir hukuka aykırıdır.',
          '5216 m.26 yalnızca otoparkları kapsar, çay bahçelerini kapsamaz.',
        ],
        3,
        '5216 sayılı Kanun m.26’da büfe, otopark ve çay bahçelerinin belediye şirketlerine meclis kararıyla ihalesiz devredilebileceği, ancak bunların söz konusu şirketlerce üçüncü kişilere devrinin 2886 sayılı Devlet İhale Kanunu hükümlerine tabi olacağı açıkça düzenlenmiştir.',
        '5216 s. K. m. 26'
      ),
      q(
        16,
        15,
        'İleri',
        '5216 sayılı Kanun m.22 kapsamında büyükşehir belediyesi personeli olan memurların diğer belediyelerden veya kamu kurumlarından naklen atanmasında kimin onayı yeterlidir?',
        [
          'Her naklen atama için Cumhurbaşkanı kararı şarttır.',
          'Naklen atamada yalnızca İçişleri Bakanının imzası gerekir.',
          'Memurların naklen atanması belediye meclisi oylamasıyla yapılır.',
          'Belediye encümeni naklen atamaya karar verir.',
          'Büyükşehir belediyesi personelinin (genel sekreter hariç) atanması ve naklen atama işlemleri ilgili kurumun muvafakati üzerine büyükşehir belediye başkanı tarafından yapılır.',
        ],
        4,
        '5216 sayılı Kanun m.22’nin ilk cümlesine göre büyükşehir belediyesi personeli büyükşehir belediye başkanı tarafından atanır (sadece genel sekreter, başkanın teklifi üzerine ilgili Bakan tarafından atanır). Kurumlar arası nakilde 657 m.74 gereği muvafakat alınması şartıyla atama yetkisi büyükşehir belediye başkanınındır.',
        '5216 s. K. m. 22; 657 s. K. m. 74'
      ),
      q(
        16,
        16,
        'İleri',
        'Olay: (N) Büyükşehir Belediyesinde büyükşehir belediye başkanı, bağlı kuruluş olan Su ve Kanalizasyon İdaresinin (ASKİ modeli) personelinden üç kişiyi geçici olarak büyükşehir belediyesinin bir biriminde görevlendirmek; ayrıca büyükşehir memurlarından birini de ilçe belediyesine geçici görevle göndermek istemektedir.\n\n5216 sayılı Kanun m.22 ve 5393 m.49 çerçevesinde kamu kurumları/mahalli idareler arası geçici görevlendirme kuralları hakkında hangisi doğrudur?',
        [
          'Büyükşehir başkanı hem büyükşehir birimleri ile bağlı kuruluşlar arasında hem de ilgili belediyelerin muvafakati ve kanuni süre sınırları içinde (5393 m.49/ilgili mevzuat) geçici görevlendirme sürecini yürütebilir; ancak başka bir kamu tüzel kişisi olan ilçe belediyesine kişinin/kurumun hukuki şartları sağlanmadan tek taraflı zorunlu nakil yapamaz.',
          'Büyükşehir başkanı ilçe belediyesinin tüm memurlarını muvafakat almadan kendi emrine çekebilir.',
          'Bağlı kuruluş personeli hiçbir şartta belediyede geçici görevlendirilemez.',
          'Geçici görevlendirme için mutlaka yargı kararı gerekir.',
          'Memurlar yalnızca kendi isteği yoksa başka ilçeye sürülebilir.',
        ],
        0,
        '5216 m.22 ve 5393 m.49’da mahalli idareler arası personel desteği ve geçici görevlendirme imkânı tanınmıştır; ancak ayrı kamu tüzel kişilikleri olan ilçe belediyeleriyle işlemlerde ilgili idarelerin muvafakati, mali/özlük kuralları ve süre sınırlarına uyulması şarttır.',
        '5216 s. K. m. 22; 5393 s. K. m. 49'
      ),
      q(
        16,
        17,
        'Orta',
        '5216 sayılı Kanun m.21 uyarınca büyükşehir belediyesinde hizmetlerin daha etkin yürütülmesi için belediye meclisi kararıyla kurulabilecek yeni bir daire başkanlığının hukuki dayanağı nedir?',
        [
          'Birimlerin kurulması, kaldırılması veya birleştirilmesinin norm kadro ilke ve standartlarına uygun olarak büyükşehir belediye meclisi kararıyla yapılması',
          'Her yıl otomatik olarak üç yeni daire başkanlığı kurulması',
          'Yalnızca kaymakamlığın teklif etmesi',
          'Sendika temsilcilerinin oy birliğiyle karar vermesi',
          'Valilik oluruyla norm kadro sınırı olmaksızın birim açılması',
        ],
        0,
        '5216 sayılı Kanun m.21 gereğince büyükşehir belediyesinde birimler norm kadro ilke ve standartlarına uygun olarak büyükşehir belediye meclisinin kararıyla kurulur, kaldırılır veya birleştirilir.',
        '5216 s. K. m. 21'
      ),
      q(
        16,
        18,
        'İleri',
        'Olay: (O) Büyükşehir Belediyesinde büyükşehir belediyesinin sermayesinin %100’üne sahip olduğu ulaşım şirketi (A.Ş.), Sayıştay denetimine tabi olup olmadığı konusunda tereddüt yaşamaktadır.\n\n5216 sayılı Kanun m.26, 6085 sayılı Sayıştay Kanunu ve belediye şirketleri rejimi çerçevesinde değerlendirme nedir?',
        [
          'Belediye şirketleri Türk Ticaret Kanunu’na tabi olduğu için Sayıştay denetimi dışındadır.',
          'Büyükşehir belediyesinin doğrudan veya dolaylı olarak sermayesinin yarısından fazlasına sahip olduğu şirketler 6085 sayılı Sayıştay Kanunu m.4 uyarınca Sayıştay denetimine tabidir.',
          'Yalnızca belediyenin ana bütçesi denetlenir, şirketler hiç denetlenmez.',
          'Sayıştay denetimi sadece şirket iflas ettiğinde yapılır.',
          'Belediye şirketlerini yalnızca ilçe encümenleri denetler.',
        ],
        1,
        '6085 sayılı Sayıştay Kanunu m.4’e göre mahalli idarelerin doğrudan veya dolaylı olarak birlikte ya da ayrı ayrı sermayesinin yarısından fazlasına sahip olduğu her çeşit kuruluş, müessese, birlik, işletme ve şirketler Sayıştayın denetim alanına girer.',
        '5216 s. K. m. 26; 6085 s. K. m. 4'
      ),
      q(
        16,
        19,
        'İleri',
        'Olay: (P) Büyükşehir Belediyesinde büyükşehir belediye başkanı, seçimlerden hemen sonra mevcut genel sekreteri görevden almak istemiş; ancak ilgili Bakanlık (Çevre, Şehircilik ve İklim Değişikliği Bakanlığı) belediye başkanının gönderdiği görevden alma teklifini henüz onaylamamıştır.\n\n5216 sayılı Kanun m.22 ve idare hukukundaki "yetkide ve usulde paralellik" ilkesi gereği büyükşehir belediye başkanı tek başına genel sekreterin görevine son verebilir mi?',
        [
          'Evet; başkan istediği gün genel sekreteri bakanlık işlemi olmadan görevden alır.',
          'Evet; encümen kararıyla genel sekreterin memuriyetine son verilir.',
          'Yetkide ve usulde paralellik ilkesi gereğince genel sekreter belediye başkanının teklifi üzerine ilgili Bakan tarafından atandığından, görevden alınması veya başka göreve atanmasında da başkanın teklifi ve atamaya yetkili Bakanın işlemi/onayı esas alınır (başkanın tek başına atama-alma yetkisi yoktur).',
          'Genel sekreteri yalnızca büyükşehir belediye meclisi görevden alabilir.',
          'Genel sekreter görevden alınamaz, ancak kendi isterse emekli olur.',
        ],
        2,
        '5216 sayılı Kanun m.22 uyarınca genel sekreter büyükşehir belediye başkanının teklifi üzerine ilgili Bakan tarafından atanır. İdare hukukunun temel ilkelerinden yetkide ve usulde paralellik ilkesi gereği, atama işleminde olduğu gibi görevden alma işleminin de aynı usul ve makamların işlemiyle tesis edilmesi gerekir.',
        '5216 s. K. m. 22'
      ),
      q(
        16,
        20,
        'İleri',
        '5216 sayılı Kanun m.22’de büyükşehir belediyesinde **sözleşmeli personel** çalıştırılması hakkında atıf yapılan temel düzenleme ve statü aşağıdakilerden hangisidir?',
        [
          'Belediyede sözleşmeli personel çalıştırılamaz; tamamı işçi olmak zorundadır.',
          'Sözleşmeli personel yalnızca büyükşehir başkanının özel kaleminde çalışabilir.',
          'Sözleşmeli personel alımı için ilçe kaymakamının sınav açması gerekir.',
          '5216 m.22 ve m.28 atfıyla 5393 m.49 çerçevesinde norm kadroya uygun olarak avukat, mimar, mühendis, veteriner gibi teknik/uzmanlık gerektiren hizmetlerde tam zamanlı veya kısmi zamanlı sözleşmeli personel çalıştırılabilir.',
          'Sözleşmeli personele büyükşehir meclisi memuriyet sicili verir.',
        ],
        3,
        '5216 sayılı Kanun m.22 ve m.28 yollamasıyla uygulanan 5393 sayılı Kanun m.49 uyarınca belediye ve bağlı kuruluşlarında norm kadroya uygun olarak çevre, sağlık, veterinerlik, teknik, hukuk, ekonomi, bilişim ve iletişim, planlama, araştırma ve geliştirme, eğitim ve danışmanlık alanlarında avukat, mimar, mühendis vb. unvanlarda sözleşmeli personel istihdam edilebilir.',
        '5216 s. K. m. 22, m. 28; 5393 s. K. m. 49'
      ),
    ],
  },
];
