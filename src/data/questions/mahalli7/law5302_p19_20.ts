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

export const LAW_5302_P19_20: AnayasaTestPack[] = [
  {
    id: 'kanun-5302-test-19',
    testNumber: 19,
    title: 'Test 19 · 5302 ve 5393 Arasındaki İnce Ayrım Vakaları',
    articleRange: 'Karma Karşılaştırma (5302 & 5393)',
    focusSummary:
      'Vali ile belediye başkanının meclis kararlarını iade süreleri (7 gün vs 5 gün), encümen kompozisyonları (7 sabit vs 5/7), faaliyet raporu sunum ayları (Mart vs Nisan) ve 3/4 yetersizlik sonuçları, bütçe takvimi, dış ilişkiler bakanlığı, gensoru farkı ve bütçe içi işletme izin makamı.',
    durationMinutes: 25,
    questions: [
      q(
        19,
        1,
        'İleri',
        'Olay: Aynı ilin (A) İl Özel İdaresi ile il merkezindeki (B) Belediyesi arasında, iki mahalli idarenin **meclis kararlarının kesinleşmesi ve vesayet denetimi** usulleri karşılaştırılmaktadır.\n\n5302 sayılı Kanun m.15 ile 5393 sayılı Kanun m.23 arasındaki hukuki fark aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          '5302’de kararlar 5 gün içinde valiye gönderilir ve vali 7 gün içinde meclise iade edebilir; 5393’te ise meclise 5 gün içinde iade yetkisi belediye başkanına ait olup kesinleşen kararlar en geç 7 gün içinde mülki idare amirine gönderilir.',
          'Her iki kanunda da mülki idare amiri 7 gün içinde kararları meclise iade eder.',
          '5302’de vali kararları iade edemez, 5393’te ise kaymakam iade edebilir.',
          'Her iki kanunda da kararların iadesinde 3/4 çoğunlukla ısrar aranır.',
          '5393’te kesinleşen kararlara karşı dava süresi 30 gün, 5302’de 60 gündür.',
        ],
        0,
        '5302 m.15’te vali meclis başkanı olmadığı için kararlar en geç 5 gün içinde valiye gönderilir ve vali 7 gün içinde meclise iade edebilir (ısrarda üye tam sayısının salt çoğunluğu, ardından valinin 10 gün içinde yargıya başvurması). 5393 m.23’te ise meclis başkanı olan belediye başkanı 5 gün içinde iade edebilir; kesinleşen kararlar en geç 7 gün içinde mülki idare amirine gönderilir (mülki idare amiri iade edemez, 10 gün içinde yargıya başvurabilir).',
        '5302 s. K. m. 15; 5393 s. K. m. 23'
      ),
      q(
        19,
        2,
        'İleri',
        'Olay: (C) İl Özel İdaresinde il genel meclisi üyesi olan (X), il encümeninin üye sayısının 5 olduğunu; ayrıca belediye meclisinde olduğu gibi **gensoru** önergesiyle il özel idaresi yürütmesini düşürebileceklerini iddia etmiştir.\n\n5302 sayılı Kanun m.18 ve m.25 ile 5393 sayılı Kanun m.26 ve m.33 birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?',
        [
          'Hem encümen üye sayısı 5’tir hem de gensoru her iki idarede de vardır.',
          'İl encümeni il nüfusuna bakılmaksızın tüm illerde 7 üyeden oluşur (m.25) ve 5302 m.18’de gensoru yolu yoktur; oysa belediye encümeni nüfusa/il statüsüne göre 5 veya 7 üyeden oluşur (m.33) ve 5393 m.26’da belediye başkanına karşı gensoru mekanizması düzenlenmiştir.',
          'İl encümeni 11 üyeden oluşur, belediye encümeni ise her zaman 7 üyedir.',
          'Gensoru yalnızca il genel meclisinde vardır, belediye meclisinde yoktur.',
          'Her iki encümende de vali başkanlık eder.',
        ],
        1,
        '5302 m.25 uyarınca il encümeni sabit 7 üyeden (vali + genel sekreter + 3 meclis üyesi + valinin seçtiği 2 birim amiri) oluşur ve 5302 m.18’de soru, genel görüşme ve faaliyet raporunu değerlendirme vardır ama **gensoru yoktur**. 5393 m.33’te ise il ve nüfusu 100.000 üstü belediyelerde 7, diğerlerinde 5 encümen üyesi vardır ve m.26’da gensoru düzenlenmiştir.',
        '5302 s. K. m. 18, m. 25; 5393 s. K. m. 26, m. 33'
      ),
      q(
        19,
        3,
        'İleri',
        'Olay: (D) İl Özel İdaresinde Vali ile il merkezindeki (E) Belediyesinde Belediye Başkanı, aynı yıla ait **faaliyet raporlarını** meclislerine sunmuş ve her iki raporda da üye tam sayısının 3/4 çoğunluğu ile yetersizlik kararı alınmıştır.\n\n5302 m.18/39 ile 5393 m.26/56 arasındaki sonuç ve sunum ayı farkları aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Her iki idarede de rapor Mayıs ayında sunulur ve her iki yönetici Danıştayca düşürülür.',
          'Belediye başkanı Mart’ta, vali Nisan’da rapor sunar.',
          'Vali faaliyet raporunu **Mart** ayında sunar ve 3/4 yetersizlikte tutanak gereği yapılmak üzere **İçişleri Bakanlığına** gönderilir (vali Danıştayca düşürülmez); belediye başkanı ise faaliyet raporunu **Nisan** ayında sunar ve 3/4 yetersizlikte dosya **Danıştay** kararıyla başkanlıktan düşme sürecine gider.',
          'Valinin raporunda yetersizlik için salt çoğunluk yeterlidir.',
          'Belediye başkanının raporunda yetersizlik kararı çıkarsa dosya valiliğe gönderilip vali düşürür.',
        ],
        2,
        '5302 m.39 ve m.18 gereğince vali faaliyet raporunu **Mart** ayında sunar ve 3/4 yetersizlik kararında tutanak **İçişleri Bakanlığına** gönderilir. 5393 m.56 ve m.26 gereğince ise belediye başkanı faaliyet raporunu **Nisan** ayında sunar ve 3/4 yetersizlikte meclis başkanvekili dosyayı mülki idare amiri aracılığıyla **Danıştaya** gönderir; Danıştayca uygun görülürse belediye başkanı düşer.',
        '5302 s. K. m. 18, m. 39; 5393 s. K. m. 26, m. 56'
      ),
      q(
        19,
        4,
        'İleri',
        'Olay: (F) İl Özel İdaresi ile (G) Belediyesi; (1) **Yurt dışı kardeş kuruluş ilişkisi** kurmak, (2) **%10’u aşan iç borçlanma** yapmak ve (3) **bütçe içi işletme** kurmak için ilgili bakanlıklardan izin alacaklardır.\n\n5302 sayılı Kanun ve 5393 sayılı Kanun’daki güncel bakanlık dağılımına göre (F) İl Özel İdaresi ve (G) Belediyesinin başvuracakları izin bakanlıkları sırasıyla hangileridir?',
        [
          'Her ikisi de tüm işlemler için yalnızca Dışişleri Bakanlığına başvurur.',
          'Her ikisi de tüm işlemler için yalnızca Çevre, Şehircilik ve İklim Değişikliği Bakanlığına başvurur.',
          'İl özel idaresi ÇŞİDB’ye, belediye İçişleri Bakanlığına başvurur.',
          '5302 sayılı Kanun (m.51, m.52, m.66) kapsamında **İl Özel İdaresi İçişleri Bakanlığına** başvururken; 5393 sayılı Kanun (m.68, m.71, m.74 – 703 s. KHK/Bakanlık uyum düzenlemesiyle) kapsamında **Belediye Çevre, Şehircilik ve İklim Değişikliği Bakanlığına** başvurur.',
          'Her iki idare de yalnızca Hazine ve Maliye Bakanlığından izin alır.',
        ],
        3,
        '703 sayılı KHK ve Cumhurbaşkanlığı Teşkilat düzenlemeleri sonrasında yerel yönetimlerden **belediyelere** ilişkin merkezi vesayet/izin işlemleri (5393 m.68 borçlanma, m.71 bütçe içi işletme, m.74 dış ilişkiler) Çevre, Şehircilik ve İklim Değişikliği Bakanlığına geçmişken; **il özel idareleri** (5302 m.51, m.52, m.66) İçişleri Bakanlığıyla olan izin ve denetim bağını korumuştur.',
        '5302 s. K. m. 51–52, m. 66; 5393 s. K. m. 68, m. 71, m. 74'
      ),
      q(
        19,
        5,
        'İleri',
        '5302 sayılı Kanun ve 5393 sayılı Kanun’da **bütçe içi borçlanmalar dışı kalan** yıllık toplam **personel gideri üst sınırı** karşılaştırıldığında aşağıdakilerden hangisi doğrudur?',
        [
          'İl özel idarelerinde de nüfusu 10.000’in altındaki belediyelerde olduğu gibi %40 uygulanır.',
          'Belediyelerde hiçbir sınır yoktur, il özel idarelerinde %25 uygulanır.',
          'Her iki idarede de sınır %50’dir.',
          'İl özel idarelerinde personel gideri sınırı %20’dir.',
          'İl özel idarelerinde personel gideri üst sınırı her zaman %30 iken (5302 m.36), belediyelerde genel sınır %30 olmakla birlikte nüfusu 10.000’in altındaki belediyelerde %40 olarak uygulanır (5393 m.49).',
        ],
        4,
        '5302 m.36’da il özel idareleri için tek oran (**%30**) öngörülmüştür; oysa 5393 m.49’da belediyeler için genel oran %30 olmakla beraber nüfusu 10.000’in altındaki belediyelerde bu sınır **%40** olarak uygulanır.',
        '5302 s. K. m. 36; 5393 s. K. m. 49'
      ),
      q(
        19,
        6,
        'İleri',
        'Olay: (H) İl Özel İdaresinde il encümeni toplantısına vali katılamamış; aynı gün il merkezindeki (I) Belediyesinde de belediye başkanı belediye encümeni toplantısına katılamamıştır.\n\n5302 m.25 ile 5393 m.35’e göre her iki encümen toplantısına başkanlık edecek kişiler sırasıyla kimlerdir?',
        [
          'İl encümeninde **genel sekreter** başkanlık eder (m.25); il/ilçe belediye encümeninde ise **belediye başkanının görevlendireceği başkan yardımcısı veya encümen üyesi** başkanlık eder (m.35).',
          'Her iki encümende de mali hizmetler birim amiri başkanlık eder.',
          'Her iki encümende de meclisten seçilen en yaşlı üye başkanlık eder.',
          'İl encümeninde il genel meclisi başkanı, belediyede başkan yardımcısı başkanlık eder.',
          'Başkan yoksa hiçbir encümen toplanamaz.',
        ],
        0,
        '5302 m.25 ve 5216 m.16’da vali/büyükşehir başkanının katılamadığı encümen toplantısına **genel sekreterin** başkanlık edeceği açıkça yazılıdır. 5393 m.35’te ise genel sekreter kadrosu bulunmadığından, başkanın katılamadığı encümene başkanın görevlendireceği başkan yardımcısı veya encümen üyesi başkanlık eder.',
        '5302 s. K. m. 25; 5393 s. K. m. 35'
      ),
      q(
        19,
        7,
        'İleri',
        'Olay: (J) İl Özel İdaresinde il genel meclisinin ilk toplantısı ve başkanlık divanının seçimi ile (K) Belediyesinde belediye meclisinin ilk toplantısı ve meclis başkanlık divanı yapısı karşılaştırılmaktadır.\n\n5302 m.11 ile 5393 m.19 arasındaki en belirgin yapısal fark nedir?',
        [
          'Her ikisinde de meclisin başkanı valiliktir.',
          'İl genel meclisi kendi üyeleri arasından bir meclis başkanı (ve 1. ve 2. başkan vekili ile kâtipler) seçer (vali meclis başkanı değildir); belediye meclisinin doğal başkanı ise doğrudan seçilen belediye başkanıdır (belediye meclisi ayrıca kendi içinden meclis başkanını seçmez, yalnızca 1. ve 2. başkan vekili ile kâtip üyeleri seçer).',
          'Belediye meclisi 2 yılda bir yeni belediye başkanı seçer.',
          'İl genel meclisinde kâtip üye seçilmez.',
          'Belediye meclisi seçim sonuçlarından 15 gün sonra toplanır.',
        ],
        1,
        'Çok önemli anayasal/kanuni farktır: İl özel idaresinde vali atamayla geldiği için demokratik temsili güçlendirmek amacıyla 5302 m.11 ile meclis kendi başkanını seçer. Belediyede ise belediye başkanı halk tarafından doğrudan seçildiği için 5393 m.19 gereği belediye meclisinin de doğal başkanıdır; belediye meclisi yalnızca 1. ve 2. başkan vekili ile kâtip üyeleri seçer.',
        '5302 s. K. m. 11; 5393 s. K. m. 19'
      ),
      q(
        19,
        8,
        'İleri',
        'Olay: (L) İl Özel İdaresinde zorunlu olan ihtisas komisyonları ile büyükşehir dışı nüfusu 35.000 olan (M) Belediyesinde zorunlu olan ihtisas komisyonları incelenmektedir.\n\n5302 m.16 ve 5393 m.24 karşılaştırıldığında zorunlu ihtisas komisyonları açısından hangisi doğrudur?',
        [
          'Her iki idarede de yalnızca Plan ve Bütçe Komisyonu zorunludur.',
          'Belediyelerde 4 komisyon zorunlu, il özel idarelerinde hiçbir komisyon zorunlu değildir.',
          '5302 m.16 uyarınca il genel meclisinde **dört** komisyon (eğitim-kültür-sosyal hizmetler, imar-bayındırlık, çevre-sağlık, plan ve bütçe) zorunlu iken; 5393 m.24 uyarınca nüfusu 10.000’in üzerindeki belediyelerde yalnızca **plan ve bütçe** ile **imar** komisyonları zorunludur.',
          'Her iki idarede de Ulaşım Komisyonu kurulması zorunludur.',
          'Belediyelerde komisyon üye sayısı 5–9, il özel idaresinde 3–5’tir.',
        ],
        2,
        '5302 m.16 ile 5393 m.24’te üye sayıları aynıdır (3–5 üye; 5216’da 5–9). Ancak zorunlu komisyonlar farklıdır: İl genel meclisinde **4 komisyon** (eğitim-kültür-sosyal, imar-bayındırlık, çevre-sağlık, plan-bütçe), 5393 kapsamında il ve nüfusu 10.000 üstü belediyelerde ise yalnızca **plan-bütçe** ve **imar** komisyonu zorunludur.',
        '5302 s. K. m. 16; 5393 s. K. m. 24'
      ),
      q(
        19,
        9,
        'Orta',
        '5302 sayılı Kanun m.45 ve 5393 sayılı Kanun m.62 karşılaştırıldığında, bütçe tasarısının **encümene** ve ardından **meclise** sunulma ayları hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Her ikisinde de Eylül’de encümene, Ekim’de meclise sunulur.',
          'Her ikisinde de Ekim’de encümene, Kasım’da meclise sunulur.',
          'İl özel idaresinde Ağustos’ta encümene, Eylül’de meclise sunulur.',
          'Her ikisinde de bütçe tasarısı **Eylül ayı başında encümene** sunulur; ancak meclise sunuş büyükşehir dışı belediyelerde **Ekim ayı başında** (5393 m.62), il özel idarelerinde ise **Kasım ayı başında** (5302 m.45) yapılır.',
          'Belediyelerde bütçe encümene hiç gönderilmez.',
        ],
        3,
        '5302 m.45 ve 5393 m.62 karşılaştırmasında: Her iki idarede de bütçe tasarısı **Eylül ayı başında encümene** verilir; ancak büyükşehir dışı belediye bütçesi **Ekim ayı başında** belediye meclisine (Kasım’da da büyükşehir meclisine), il özel idaresi bütçesi ise **Kasım ayı başında** il genel meclisine sunulur.',
        '5302 s. K. m. 45; 5393 s. K. m. 62'
      ),
      q(
        19,
        10,
        'İleri',
        'Olay: (N) İl Özel İdaresinin kesin hesabı ile (O) Belediyesinin kesin hesabının meclise sunulmadan önce encümene verilme ayları incelenmektedir.\n\n5302 m.47 ve 5393 m.64 uyarınca kesin hesabın encümene sunulma ve mecliste karara bağlanma ayları aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Her ikisinde de Nisan’da encümene, Mayıs’ta meclise sunulur.',
          'Her ikisinde de Mart’ta encümene, Nisan’da meclise sunulur.',
          'İl özel idaresinde Mayıs’ta encümene, Haziran’da meclise sunulur.',
          'Belediyede Mart’ta encümene, il özel idaresinde Nisan’da encümene sunulur.',
          'İl özel idaresinde kesin hesap **Mart** ayı içinde encümene sunulur ve **Mayıs** ayında mecliste karara bağlanır (5302 m.47); belediyede ise **Nisan** ayı içinde encümene sunulur ve **Mayıs** ayında mecliste karara bağlanır (5393 m.64).',
        ],
        4,
        'Mecliste karara bağlanma ayı her iki idarede de **Mayıs** ayıdır; ancak encümene sunuş ayı farklıdır: İl özel idaresinde **Mart** ayı içinde encümene (m.47), belediyede **Nisan** ayı içinde encümene sunulur (m.64).',
        '5302 s. K. m. 47; 5393 s. K. m. 64'
      ),
      q(
        19,
        11,
        'İleri',
        '5302 sayılı Kanun m.11’e göre il genel meclisi seçimlerinin ilanını takip eden 5. gün kendiliğinden toplanan mecliste başkanlık divanı üyeleri ilk dönemde **2 yıl**, ikinci dönemde kalan süre için seçilirken; 5393 sayılı Kanun m.19’da belediye meclisinin kendi içinden seçtiği **başkan vekilleri ve kâtip üyelerin** görev süresi nedir?',
        [
          'Belediye meclisinde de başkanlık divanı üyeleri (1. ve 2. başkan vekilleri ile kâtip üyeler) ilk iki yıl ve ardından kalan süre (3 yıl) için aynı 2+3 yıllık dönemle seçilirler (ancak belediye başkanı 5 yıl boyunca meclisin doğal başkanıdır).',
          'Belediye meclisinde başkan vekilleri her ay yenilenir.',
          'Belediye meclisinde başkan vekilleri 5 yıl için bir kez seçilir.',
          'İl genel meclisinde divan her yıl yenilenir.',
          'Belediye meclisinde kâtip üye seçilmez.',
        ],
        0,
        '5393 m.19 ve 5302 m.11’de divan üyelerinin seçilme dönemi paraleldir: ilk 2 yıl ve ardından ilk mahalli idareler genel seçimine kadar kalan süre. Temel fark, il genel meclisinin divan içinde kendi **meclis başkanını** da seçmesi, belediye meclisinde ise başkanın zaten doğrudan halkça seçilmiş **belediye başkanı** olmasıdır.',
        '5302 s. K. m. 11; 5393 s. K. m. 19'
      ),
      q(
        19,
        12,
        'İleri',
        'Olay: (P) İlinde ve (R) İlçesinde, mahalli idare hizmetlerinin ciddi biçimde aksaması ve halkın sağlık-huzurunun hayati derecede etkilenmesi üzerine hizmetin diğer kamu kurumlarına yaptırılması süreci başlatılacaktır.\n\n5302 m.57 ile 5393 m.57 arasında tespiti isteyecek **bakanlık** ve tespiti yapacak **yargı mercii** farkı hakkında hangisi doğrudur?',
        [
          'Her ikisinde de İçişleri Bakanlığı ister ve sulh hukuk hâkimi tespit eder.',
          'Her ikisinde de tespit yapan merci Danıştaydır; bakanlık ise il özel idaresinde İçişleri Bakanlığı, belediyede Çevre, Şehircilik ve İklim Değişikliği Bakanlığıdır (703 s. KHK uyumundan sonra tespit mercii her ikisinde de sulh hukuk hâkimidir).',
          '5302’de tespiti Sayıştay, 5393’te sulh ceza hâkimi yapar.',
          '5302’de vali tek başına tespit yapar; 5393’te encümen yapar.',
          'Her ikisinde de tespit istemi yalnızca il genel meclisi başkanınca yapılır.',
        ],
        1,
        'Dikkat edilmesi gereken incelik: Tespit yapacak yargı mercii hem 5302 m.57’de hem 5393 m.57’de **yetkili sulh hukuk hâkimidir**. Bakanlık ayağında ise 5302 m.57’de talep **İçişleri Bakanlığına**, 5393 m.57’de ise (703 s. KHK uyum değişikliği sonrası) **Çevre, Şehircilik ve İklim Değişikliği Bakanlığına** aittir.',
        '5302 s. K. m. 57; 5393 s. K. m. 57'
      ),
      q(
        19,
        13,
        'İleri',
        '5302 sayılı Kanun m.27’de **valinin encümen kararlarına karşı** sahip olduğu yetki ile 5393 sayılı Kanun m.35’te belediye başkanının encümen kararlarına karşı durumu karşılaştırıldığında aşağıdakilerden hangisi doğrudur?',
        [
          'Her iki idarede de encümen kararlarını 5 gün içinde iade hakkı aynı şekilde vardır.',
          '5393’te belediye başkanı encümen kararını durdurup 10 gün içinde YD talebiyle yargıya gider; 5302’de valinin böyle bir yetkisi yoktur.',
          '5302 m.27’de vali, kanun, yönetmelik ve il genel meclisi kararlarına aykırı gördüğü encümen kararının bir sonraki toplantıda tekrar görüşülmesini isteyebilir; ısrarda uygulanmasını durdurup 10 gün içinde YD talebiyle idari yargıya başvurur. 5393 m.35’te ise belediye başkanı için böyle özel bir "durdurma ve YD ile 10 gün içinde dava açma" mekanizması öngörülmemiştir.',
          'İl encümeni kararları valiye hiç gönderilmez.',
          'Belediye encümeni kararlarını yalnızca kaymakam durdurabilir.',
        ],
        2,
        '5302 sayılı Kanun m.27’nin kendine özgü mekanizması gereğince vali encümene başkanlık ettiği hâlde oy çokluğuyla aykırı karar çıkarsa bir sonraki toplantıda tekrar görüşülmesini isteyebilir; encümen ısrar ederse vali uygulamasını durdurup **10 gün içinde YD talebiyle idari yargıya** gider. 5393 m.35’te belediye encümenine dair böyle bir madde yoktur.',
        '5302 s. K. m. 27; 5393 s. K. m. 35'
      ),
      q(
        19,
        14,
        'İleri',
        'Olay: (S) İl Özel İdaresinde bir il genel meclisi üyesi hakkında seçilme yeterliğini kaybetme durumu doğmuş; aynı ilin il merkez belediyesinde de bir belediye meclisi üyesi seçilme yeterliğini kaybetmiştir.\n\n5302 m.19 ve 5393 m.29 uyarınca her iki meclis üyesinin üyeliğinin sona ermesine karar verecek merci aşağıdakilerden hangisidir?',
        [
          'Her iki meclis üyesinin üyeliğini de kendi meclisleri düşürür.',
          'İl genel meclisi üyesini vali, belediye meclisi üyesini kaymakam düşürür.',
          'İl genel meclisi üyesini il seçim kurulu, belediye meclisi üyesini İçişleri Bakanlığı düşürür.',
          'Her iki idarede de seçilme yeterliğinin kaybedilmesi hâlinde üyeliğin düşmesine, mülki idare amirinin (valinin) bildirmesi üzerine **Danıştay** karar verir (devamsızlıkta ise kendi meclisleri salt çoğunlukla karar verir).',
          'Seçilme yeterliği kaybedilse bile dönem sonuna kadar üyelik sürer.',
        ],
        3,
        '5302 m.19 ve 5393 m.29 bu noktada tamamen paraleldir: Ölüm ve istifada kendiliğinden; devamsızlıkta savunma sonrası ilgili meclisin üye tam sayısının salt çoğunluğu kararıyla; **seçilme yeterliğinin kaybedilmesinde** ise valinin bildirimi üzerine **Danıştay** kararıyla üyelik sona erer.',
        '5302 s. K. m. 19; 5393 s. K. m. 29'
      ),
      q(
        19,
        15,
        'Orta',
        '5302 sayılı Kanun m.35 ve 5393 sayılı Kanun m.48 teşkilat yapıları karşılaştırıldığında aşağıdaki birimlerden hangisi yalnızca 5302 sayılı Kanun’da yer alıp ilçe veya il belediyelerinde (5393) bulunmaz?',
        [
          'Zabıta birimi',
          'Mali hizmetler birimi',
          'Yazı işleri birimi',
          'İmar birimi',
          'Genel sekreterlik (ve kaymakama bağlı ilçe özel idare teşkilatı)',
        ],
        4,
        '5393 sayılı Kanun m.48’e göre normal il ve ilçe belediyelerinde teşkilat yazı işleri, mali hizmetler, fen işleri ve zabıta birimlerinden oluşur; genel sekreterlik ve kaymakama bağlı ilçe teşkilatı yoktur. 5302 m.35’te ise **genel sekreterlik** ve ilçelerde **kaymakama bağlı ilçe özel idare teşkilatı** vardır (ayrıca 5302’de zabıta yoktur).',
        '5302 s. K. m. 35; 5393 s. K. m. 48'
      ),
      q(
        19,
        16,
        'İleri',
        '5302 sayılı Kanun m.12 ile 5393 sayılı Kanun m.20’de düzenlenen **olağanüstü toplantı çağrısı** yetkileri karşılaştırıldığında aşağıdakilerden hangisi doğrudur?',
        [
          '5302 m.12’de il genel meclisi başkanı, valinin veya üyelerin üçte birinin gerekçeli teklifi üzerine ya da acil durumlarda kendisi doğrudan meclisi olağanüstü toplantıya çağırabilir; 5393 m.20’de ise belediye meclisini olağanüstü toplantıya çağırma yetkisi (doğrudan veya gerektiğinde acil durumlarda) belediye başkanına aittir.',
          'İl genel meclisini olağanüstü toplantıya yalnızca vali çağırabilir, meclis başkanı çağıramaz.',
          'Belediye meclisini olağanüstü toplantıya yalnızca kaymakam çağırır.',
          'Her iki mecliste de üyelerin yarısı imza vermedikçe olağanüstü toplantı yapılamaz.',
          'İl genel meclisi yılda en fazla 10 kez olağanüstü toplanabilir.',
        ],
        0,
        '5302 m.12 uyarınca il genel meclisi başkanı, valinin veya üyelerin 1/3’ünün gerekçeli teklifi üzerine ya da acil durumlarda kendisi yılda 3 defayı ve her biri 1 birleşimi geçmemek üzere en az 3 gün önce duyuruyla meclisi olağanüstü toplantıya çağırır. 5393 m.20’de ise acil durumlarda yılda 3 defayı aşmamak üzere olağanüstü çağrıyı belediye başkanı yapar.',
        '5302 s. K. m. 12; 5393 s. K. m. 20'
      ),
      q(
        19,
        17,
        'İleri',
        'Olay: (T) İl Özel İdaresinde taşra belediyesi olan (U) Belediyesiyle karşılaştırma yapılırken, her iki idarenin **olağan meclis toplantı haftaları** ve **bütçe dışı toplantı azami gün sayısı** sorulmuştur.\n\n5302 m.12 ile 5393 m.20 çerçevesinde bu ortak kurallar aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Her iki meclis de her ayın ilk haftası toplanır ve bütçe dışı toplantılar en çok 5 gün sürer (bütçe toplantısı en çok 20 gün; yılda 1 ay tatil).',
          'İl genel meclisi ikinci hafta toplanır, belediye ilk hafta toplanır.',
          'İl genel meclisi toplantıları en çok 10 gün, belediye 5 gün sürer.',
          'İl genel meclisinde tatil 2 aydır.',
          'Belediyede bütçe toplantısı 15 gün sürer.',
        ],
        0,
        '5302 m.12 ile 5393 m.20 bu noktada tamamen özdeştir: her ayın **ilk haftası** toplanır (yalnızca 5216 m.13 büyükşehir meclisi ikinci hafta toplanır), bütçe toplantısı en çok **20 gün**, diğer toplantılar en çok **5 gün** sürer ve yılda **1 ay** tatil yapılabilir.',
        '5302 s. K. m. 12; 5393 s. K. m. 20'
      ),
      q(
        19,
        18,
        'İleri',
        'Olay: (V) İl Özel İdaresinin kesinleşmiş bütçe gelirlerinin yeniden değerleme oranıyla artırılmış tutarı 150 milyon TL iken, il merkezindeki (Y) İl Belediyesinin artırılmış bütçe geliri de 150 milyon TL’dir.\n\n5302 m.51 ile 5393 m.68 kapsamında her iki idarenin **genel borç stoku üst sınırı** ve **bakanlık onayı olmadan yapabileceği yeni iç borçlanma limiti** nasıldır?',
        [
          'İl özel idaresinde borç stok limiti 225 milyon TL, belediyede 150 milyon TL’dir.',
          'Her iki idarede de borç stok üst sınırı artırılmış bütçe gelirlerinin %100’ü (150 milyon TL), bakanlık onayı aranmadan yapılabilecek yıllık iç borçlanma limiti ise %10’udur (15 milyon TL); yalnızca %10’u aşan iç borçlanmada il özel idaresi İçişleri Bakanlığından, belediye ise Çevre, Şehircilik ve İklim Değişikliği Bakanlığından onay alır.',
          'İl özel idaresi hiç bakanlık onayı almadan %100’e kadar borçlanabilir.',
          'İl belediyesinde stok limiti 1,5 kattır.',
          'Her iki idarede de %5 üzeri borçlanmada Cumhurbaşkanı onayı şarttır.',
        ],
        1,
        'Büyükşehir belediyesi dışındaki il/ilçe belediyeleri ile il özel idarelerinin tamamında genel borç stoku üst sınırı VUK oranıyla artırılmış bütçe gelirlerinin **%100’ü** (1,5 kat yalnızca büyükşehir belediyelerine özgüdür) ve bakanlık onayı olmadan yapılabilecek iç borçlanma sınırı **%10**’dur. Farklı olan, %10 üzeri iç borçlanma onay makamının 5302’de İçişleri Bakanlığı, 5393’te ÇŞİDB olmasıdır.',
        '5302 s. K. m. 51; 5393 s. K. m. 68'
      ),
      q(
        19,
        19,
        'İleri',
        '5302 sayılı Kanun m.16 ve 5393 sayılı Kanun m.24’te yer alan **ihtisas komisyonlarının çalışma süreleri** (imar ve diğer işler) açısından aşağıdakilerden hangisi doğrudur?',
        [
          '5302’de tüm işler 10 iş günüdür; 5393’te tüm işler 5 iş günüdür.',
          '5302’de imar 15 iş günü, diğerleri 5 iş günüdür.',
          'Her iki kanunda da imar işleri en geç **10 iş günü**, imar dışındaki diğer işler ise en geç **5 iş günü** içinde sonuçlandırılır (5216 m.15’te ise büyükşehir meclis komisyonları için süre genel olarak 10 iş günüdür).',
          '5393’te imar işleri 3 ayda, 5302’de 10 günde sonuçlanır.',
          'Komisyon süreleri dolunca konu encümene havale edilir.',
        ],
        2,
        '5302 m.16 ile 5393 m.24 ihtisas komisyonlarının süreleri açısından birebir aynıdır: imar dışındaki işler **5 iş günü**, imar işleri **10 iş günü** içinde sonuçlandırılır (rapor süresinde verilmezse konu meclis başkanınca doğrudan meclis gündemine alınır).',
        '5302 s. K. m. 16; 5393 s. K. m. 24'
      ),
      q(
        19,
        20,
        'İleri',
        '5302 sayılı Kanun ile 5393 sayılı Kanun’un **belediye veya il özel idaresine ait ad verme / değiştirme** yetkileri karşılaştırıldığında aşağıdakilerden hangisi doğrudur?',
        [
          'İl özel idaresi ilin adını il genel meclisinin 2/3 kararıyla değiştirebilir.',
          '5393 m.81’de belediye meclisi cadde-sokak-tesis adlarını salt çoğunlukla (değiştirmeyi 2/3 çoğunlukla) ve mülki idare amirinin onayıyla yürürlüğe koyar; 5302 kapsamında il adının değiştirilmesi ise Anayasa ve 5442 sayılı Kanun uyarınca il genel meclisinin kararıyla değil ancak **kanunla** yapılabilir.',
          'Her iki idarede de il ve belde adları yalnızca valinin onayıyla değişir.',
          '5393’te cadde adları için hiçbir onay aranmaz.',
          'İl genel meclisi ilçe sınırlarını tek başına değiştirebilir.',
        ],
        1,
        'İl ve ilçelerin kurulması, kaldırılması, ad ve merkezlerinin değiştirilmesi 5442 sayılı İl İdaresi Kanunu uyarınca **kanunla** yapılır (il genel meclisinin böyle bir yetkisi yoktur). Belediyelerde ise cadde, sokak, meydan, tesis adları 5393 m.81 uyarınca meclis salt çoğunluğu (değiştirme 2/3) + mülki idare amiri onayıyla değişir.',
        '5302 s. K. m. 4; 5393 s. K. m. 81; 5442 s. K.'
      ),
    ],
  },
  {
    id: 'kanun-5302-test-20',
    testNumber: 20,
    title: 'Test 20 · 5302 Sayılı Kanun İleri Düzey Karma Olay Analizleri',
    articleRange: 'Karma Sentez (m. 1–70)',
    focusSummary:
      'Görev alanından başkanlık divanına, encümen durdurma mekanizmasından denetim komisyonuna, Mart faaliyet raporu ve 3/4 yetersizlik sürecinden kaymakam teşkilatına, bütçe/kesin hesap/borçlanma sınırlarından fesih ve acil duruma kadar 5302’nin tümünü kapsayan sentez olayları.',
    durationMinutes: 25,
    questions: [
      q(
        20,
        1,
        'İleri',
        'Olay: Büyükşehir statüsünde olmayan (A) İlinde: (I) İl Genel Meclisi, Mart ayında Valinin sunduğu faaliyet raporunu 40 üyeli mecliste 31 üyenin oyuyla yetersiz bulmuş ve tutanağı Danıştaya göndermiştir; (II) İl Encümeni, belediye sınırları dışında kalan bir dinlenme tesisini 4 yıllığına kiralamaya karar vermiştir; (III) Vali, encümenin ısrarla aldığı hukuka aykırı bir kararı durdurarak 8. günde yürütmeyi durdurma talebiyle idari yargıya başvurmuştur.\n\n5302 sayılı Kanun hükümleri uyarınca yukarıdaki işlemlerin hukuki değerlendirmesi nedir?',
        [
          'I ve II hukuka aykırıdır; yalnızca III hukuka uygundur. Çünkü (I)’de 3/4 yetersizlik tutanağı Danıştaya değil **İçişleri Bakanlığına** gönderilir (m.18); (II)’de 3 yılı aşan kiralama encümenin değil **il genel meclisinin** yetkisindedir (m.10, m.26); (III)’te ise valinin encümen ısrar kararını durdurup 10 gün içinde YD talebiyle idari yargıya başvurması 5302 m.27’ye tam uygundur.',
          'Üç işlem de hukuka uygundur.',
          'Yalnızca I hukuka uygundur.',
          'I ve III hukuka uygundur; II aykırıdır.',
          'Üç işlem de hukuka aykırıdır.',
        ],
        0,
        'Bu karma olay 5302’nin en kritik üç tuzağını test eder: (I) m.18 ve m.39 gereği faaliyet raporundaki 3/4 yetersizlik tutanağı Danıştaya değil **İçişleri Bakanlığına** gönderilir; (II) m.26/g gereği encümen en fazla 3 yıl kiralayabilir, 4 yıllık kiralama meclisin yetkisindedir; (III) m.27 gereği vali ısrar edilen encümen kararını durdurup 10 gün içinde YD talebiyle yargıya başvurabilir.',
        '5302 s. K. m. 10, m. 18, m. 26, m. 27, m. 39'
      ),
      q(
        20,
        2,
        'İleri',
        'Olay: (B) İlinde yeni seçilen 32 üyeli il genel meclisi seçim sonuçlarının ilanından 5 gün sonra toplanmış, ilk 2 oylamada 2/3 çoğunluk sağlanamadığı için 3. oylamaya geçilmiş ve 32 üyenin katıldığı 3. turda aday (K) 16 oy, aday (L) 14 oy, 2 oy da geçersiz çıkmıştır. Meclis geçici başkanı 16 oyla (K)’yı meclis başkanı ilan etmiştir. Aynı ay Vali de genel sekreteri encümen kararıyla atamıştır.\n\n5302 sayılı Kanun m.11 ve m.36’ya göre her iki işlemin sonucu nedir?',
        [
          'Her iki işlem de hukuka uygundur.',
          'Her iki işlem de hukuka aykırıdır: 32 üyeli mecliste 3. turda aranan üye tam sayısının salt çoğunluğu en az **17 oy** olduğundan 16 oyla başkan seçilemez (4. oylama yapılmalıdır); ayrıca genel sekreter encümen kararıyla değil **valinin teklifi ve İçişleri Bakanının onayı** ile atanır.',
          'Meclis başkanı seçimi geçerlidir, genel sekreter ataması aykırıdır.',
          'Meclis başkanı seçimi aykırıdır, genel sekreter ataması geçerlidir.',
          '3. oylamada en çok oy alan doğrudan seçilir.',
        ],
        1,
        '5302 m.11’e göre 3. oylamada üye tam sayısının salt çoğunluğu (32’nin yarısından fazlası = 17 oy) aranır; 16 oyla başkan seçilmiş sayılamaz ve en çok oy alan iki aday arasında 4. tur yapılır. m.36’ya göre ise genel sekreter encümence değil, valinin teklifi ve İçişleri Bakanının onayıyla atanır.',
        '5302 s. K. m. 11, m. 36'
      ),
      q(
        20,
        3,
        'İleri',
        'Olay: (C) İl Özel İdaresinde: (1) İl genel meclisi kararının tam metni 4 gün içinde valiye gönderilmiştir; (2) Vali 6. günde hukuka aykırılık gerekçesiyle kararı meclise iade etmiştir; (3) 28 üyeli meclis iade üzerine 18 üyenin katıldığı toplantıda 14 kabul oyuyla kararında ısrar ettiğini bildirmiştir.\n\n5302 sayılı Kanun m.15 uyarınca sürecin hukuki sonucu nedir?',
        [
          'Toplantıya katılanların salt çoğunluğu (10 oy) aşıldığından karar kesinleşmiştir.',
          'Valinin 6. gündeki iadesi 5 günlük süreyi aştığından geçersizdir.',
          'Valinin 6. gündeki iadesi 7 günlük kanuni süre içinde olduğu için geçerlidir; ancak 28 üyeli mecliste ısrar için **üye tam sayısının salt çoğunluğu** (en az 15 kabul oyu) gerektiğinden, 14 kabul oyuyla ısrar gerçekleşmemiştir ve karar kesinleşmemiştir.',
          'Israr için 2/3 çoğunluk (19 oy) gerekirdi.',
          'Karar il encümenince onaylanırsa kesinleşir.',
        ],
        2,
        '5302 m.15 uyarınca valiye gönderme süresi 5 gün (4. gün uygun), valinin iade süresi 7 gün (6. gün uygun), ısrar nisabı ise **üye tam sayısının salt çoğunluğudur**. 28 üyeli mecliste salt çoğunluk 15 oydur; 14 kabul oyuyla karar kesinleşmemiştir.',
        '5302 s. K. m. 15'
      ),
      q(
        20,
        4,
        'İleri',
        'Olay: (D) İl Özel İdaresinde il genel meclisi Ocak ayında gizli oyla 4 üyeli bir Denetim Komisyonu seçmiştir. Komisyon çalışmalarını 40 iş gününde bitirip raporunu 28 Mart’ta meclis başkanlığına sunmuş; raporda bir müteahhitle yapılan köy yolu ihalesinde rüşvet ve sahte hak ediş bulgusuna rastlanmıştır. Bunun üzerine komisyon başkanı söz konusu personeli doğrudan görevden uzaklaştırmıştır.\n\n5302 sayılı Kanun m.17 açısından doğru ve yanlış uygulama hangisidir?',
        [
          'Denetim komisyonunun oluşumu ve süresi kanuna uygundur; ayrıca komisyon suç tespitinde personeli görevden uzaklaştırabilir.',
          'Denetim komisyonu yalnızca Nisan’da seçilebilir.',
          '40 iş günü süresi yetersizdir, mutlaka 45 gün çalışılmalıdır.',
          'Denetim komisyonunun Ocak’ta gizli oyla 3–5 üyeden seçilmesi, 45 iş günü içinde çalışıp Mart sonuna kadar rapor sunması m.17’ye tam uygundur; ancak denetim komisyonunun personel üzerinde görevden uzaklaştırma yetkisi yoktur, konusu suç teşkil eden hususlarla ilgili olarak **meclis başkanlığı tarafından yetkili mercilere suç duyurusunda bulunulur**.',
          'Suç duyurusunu yalnızca genel sekreter yapabilir.',
        ],
        3,
        '5302 m.17 gereğince Denetim Komisyonu Ocak ayında gizli oyla 3–5 üye olarak seçilir, en geç 45 iş günü çalışır ve raporunu Mart sonuna kadar meclis başkanlığına sunar (buraya kadar tamamen uygundur). Suç tespiti hâlinde ise görevden uzaklaştırma yetkisi yoktur; **meclis başkanlığı** yetkili mercilere suç duyurusunda bulunur.',
        '5302 s. K. m. 17'
      ),
      q(
        20,
        5,
        'İleri',
        'Olay: (E) İl Özel İdaresinin son kesinleşmiş bütçe gelirlerinin yeniden değerleme oranıyla artırılan tutarı 500 milyon TL’dir. İl özel idaresinin mevcut borç stoku 300 milyon TL olup yeni bir proje için 65 milyon TL tutarında iç borçlanma yapılmak istenmektedir. Aynı yıl il özel idaresinin yıllık toplam personel gideri de 160 milyon TL’ye çıkmıştır (%32).\n\n5302 sayılı Kanun m.36 ve m.51 hükümleri birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?',
        [
          'Her iki işlem de sorunsuz uygulanır.',
          'Borç stoku limiti aşılmıştır; personel gideri sınırı ise aşılmamıştır.',
          '65 milyon TL’lik borçlanmada yalnızca encümen kararı yeterlidir.',
          'İl özel idarelerinde personel gideri sınırı %40’tır.',
          '300+65 = 365 milyon TL toplam borç stoku %100 stok limiti (500 milyon TL) içinde kalmakla beraber, 65 milyon TL yeni borç 500 milyon TL’nin %10’unu (50 milyon TL’yi) aştığı için meclis üye tam sayısının salt çoğunluğu yanında **İçişleri Bakanlığının onayı** gerekir (m.51); öte yandan personel gideri %30 sınırını (%32 ile) aştığından oran %30’un altına düşene kadar ilave personel istihdamı yapılamaz (m.36).',
        ],
        4,
        '5302 m.51/d-e gereğince stok sınırı %100 (500M) olduğundan 365M stok sınır içindedir; ancak %10’u (50M) aşan yeni iç borçlanmada meclis salt çoğunluğu + İçişleri Bakanlığı onayı şarttır. Ayrıca 5302 m.36 uyarınca il özel idarelerinde personel gideri sınırı %30 olup %32 oranı sınırı aşmaktadır.',
        '5302 s. K. m. 36, m. 51'
      ),
      q(
        20,
        6,
        'İleri',
        'Olay: (F) İl Özel İdaresinde: (1) Vali il merkezindeki bir devlet ilkokulunun çatı onarım ihalesini yaptırmış; (2) Belediye sınırları dışındaki bir köyde bulunan organize sanayi bölgesi (OSB) içindeki fabrikaya il özel idaresi yapı ruhsatı kesmiş; (3) İlçe merkezindeki kaymakama bağlı ilçe özel idare birimi vasıtasıyla köy yollarının bakımını koordine etmiştir.\n\n5302 sayılı Kanun m.6 ve m.35 uyarınca bu üç işlemden hangisi hukuka aykırıdır?',
        [
          'Yalnızca (2) numaralı işlem hukuka aykırıdır: 4562 sayılı Kanun gereği OSB içindeki yapı ruhsatı yetkisi OSB yönetimine aittir ve 5302 m.6/son bu yetkiyi saklı tutmuştur; buna karşılık ilkokul onarımı tüm il sınırları içinde (m.6/a), kaymakama bağlı ilçe özel idare teşkilatı aracılığıyla köy yolu bakımı da m.35 ve m.6/b kapsamında hukuka uygundur.',
          'Üç işlem de hukuka aykırıdır.',
          'Yalnızca (1) numaralı işlem hukuka aykırıdır.',
          'Yalnızca (3) numaralı işlem hukuka aykırıdır.',
          '(1) ve (2) hukuka uygundur, (3) aykırıdır.',
        ],
        0,
        '(1) İlk ve ortaöğretim kurumlarının yapım, bakım ve onarımı m.6/a gereği belediye içi dâhil tüm ilde il özel idaresinin görevidir. (2) OSB sınırları içindeki imar/ruhsat yetkileri 4562 s.K. uyarınca OSB’ye ait olup 5302 m.6/son tarafından saklı tutulmuştur (il özel idaresi ruhsat kesemez). (3) m.35 gereği ilçelerde kaymakama bağlı ilçe özel idare teşkilatı kurulabilir.',
        '5302 s. K. m. 6, m. 35; 4562 s. K.'
      ),
      q(
        20,
        7,
        'İleri',
        'Olay: (G) İl Genel Meclisi, siyasi bildiri yayımlayarak görevlerini ihmal ettiği gerekçesiyle İçişleri Bakanlığının bildirimi üzerine Danıştay kararıyla feshedilmiştir. Yeni meclis seçimi yapılana kadar il özel idaresinin acil bütçe ve karar gerektiren işleri nasıl yürütülecektir?\n\n5302 sayılı Kanun m.22 ve m.23 uyarınca bu ara dönemin yönetim rejimi nedir?',
        [
          'Görevden alınan il genel meclisi başkanı tek başına karar alır.',
          'Yeni meclis seçilinceye kadar il genel meclisine ait görevler, il encümeninin memur üyeleri tarafından yürütülür; yeni seçilecek meclis de yalnızca kalan süreyi tamamlar.',
          'İçişleri Bakanlığı il dışından 10 kişilik kayyum meclisi atar.',
          'İl encümeninin seçilmiş meclis üyeleri meclis yetkilerini tek başına kullanır.',
          'Seçime kadar il özel idaresinin tüm görevleri il merkez belediye meclisine geçer.',
        ],
        1,
        '5302 m.22 ve m.23 uyarınca meclisin feshedilmesi veya görevlerini yapamaz duruma düşmesi hâlinde yeni meclis seçilinceye kadar meclis görevi **il encümeninin memur üyeleri** (genel sekreter ve valinin birim amirlerinden seçtiği 2 üye + vali başkanlığı) tarafından yürütülür; yeni seçilen meclis ise feshedilen meclisin kalan süresini tamamlar.',
        '5302 s. K. m. 22, m. 23'
      ),
      q(
        20,
        8,
        'İleri',
        'Olay: (H) İl Özel İdaresinde il genel meclisinin bütçe dışı olağan aylık bir toplantısı 7 gün sürmüştür. Aynı hafta meclis başkanı tatil dönemi içindeyken acil bir afet ödeneği için üyelere 4 gün önceden duyuru yaparak yıldaki 2. olağanüstü toplantıyı çağırmıştır.\n\n5302 sayılı Kanun m.12 uyarınca bu iki toplantının hukuki değerlendirmesi nedir?',
        [
          'Her iki toplantı da sürelere uygundur.',
          'Her iki toplantı da sürelere aykırıdır.',
          'Bütçe dışı olağan toplantıların süresi en çok **5 gün** olduğundan 7 günlük toplantı Kanun’a aykırıdır; buna karşılık acil durumlarda meclis başkanının yılda 3 defayı aşmamak üzere en az 3 gün önce duyuruyla olağanüstü toplantı çağırması Kanun’a uygundur.',
          'Olağanüstü toplantı çağrısını yalnızca vali yapabilir.',
          'Olağanüstü toplantı en az 10 gün önceden duyurulmalıdır.',
        ],
        2,
        '5302 m.12 gereğince bütçe görüşmesine rastlayan toplantı en çok 20 gün, diğer olağan toplantılar en çok **5 gün** sürebilir (7 gün aykırıdır). Olağanüstü toplantı ise yılda 3 defadan fazla olmamak üzere en az 3 gün önceden duyuruyla meclis başkanınca çağrılabilir (4 gün önceden ve 2. olağanüstü çağrı tamamen uygundur).',
        '5302 s. K. m. 12'
      ),
      q(
        20,
        9,
        'İleri',
        'Olay: (I) İl Özel İdaresinde encümene katılan valinin yerine toplantıya genel sekreter başkanlık etmiş ve encümen, belediye sınırları dışındaki bir içkili lokantanın ruhsatını düzenleyip açılış-kapanış saatlerini belirlemiştir; ayrıca encümen kararında oylar 3–3 eşit çıkınca genel sekreterin bulunduğu taraf çoğunluk sayılmıştır. (Not: Tüm 7 üye yerine 6 üye toplantıya katılmıştır.)\n\n5302 sayılı Kanun m.7/c, m.25, m.26/h ve m.27 açısından aşağıdakilerden hangisi doğrudur?',
        [
          'Genel sekreter valinin yokluğunda encümene başkanlık edemez.',
          '7 üyeli encümende 6 üye ile toplantı nisabı sağlanmaz.',
          'Belediye sınırları dışında umuma açık yer saatlerini il genel meclisi belirler.',
          'Valinin katılamadığı toplantıya genel sekreterin başkanlık etmesi (m.25), 6 üye ile salt çoğunluk (en az 4) toplantı nisabının sağlanması (m.27), eşitlikte başkanın (genel sekreterin) bulunduğu tarafın çoğunluk sayılması (m.27) ve belediye sınırları dışındaki umuma açık yerlerin saatlerinin encümence belirlenmesi (m.26/h) tamamen Kanun’a uygundur.',
          'Eşitlik hâlinde karar otomatik olarak reddedilir.',
        ],
        3,
        'Tüm unsurlar 5302’ye tam uygundur: m.25 gereği vali yoksa **genel sekreter** başkanlık eder; 7 üyeli encümende toplantı nisabı 4’tür (6 üye yeterlidir); m.27 gereği oyların eşitliğinde başkanın bulunduğu taraf çoğunluk sayılır; m.26/h gereği belediye sınırları dışındaki umuma açık yerlerin açılış-kapanış saatlerini encümen belirler.',
        '5302 s. K. m. 25, m. 26/h, m. 27'
      ),
      q(
        20,
        10,
        'İleri',
        'Olay: (J) İl Özel İdaresi, mülkiyetindeki eski bir depoyu il müftülüğüne Kur’an kursu ve hizmet binası olarak kullanılmak üzere encümen kararıyla 30 yıllığına tahsis etmiş; aynı yıl ildeki Ticaret ve Sanayi Odası ile de ortak mesleki eğitim merkezi projesi için il genel meclisi kararı üzerine protokol imzalamıştır.\n\n5302 sayılı Kanun m.64/c-d açısından değerlendirme aşağıdakilerden hangisidir?',
        [
          'Her iki işlem de hukuka uygundur.',
          'Ortak proje hukuka aykırıdır, tahsis uygundur.',
          'Her iki işlem de encümen kararıyla yapılır.',
          'Kamu kurumuna tahsis süresi en fazla 10 yıldır.',
          'Kamu kurumu niteliğindeki meslek kuruluşu olan Ticaret ve Sanayi Odası ile meclis kararı üzerine ortak hizmet projesi yürütülmesi m.64/c’ye uygundur; ancak diğer kamu kurumlarına taşınmaz tahsisi encümen kararıyla değil **il genel meclisi kararıyla** ve **25 yılı geçmemek üzere** yapılabileceğinden 30 yıllık encümen tahsis kararı Kanun’a aykırıdır (m.64/d).',
        ],
        4,
        '5302 m.64/c uyarınca kamu kurumu niteliğindeki meslek kuruluşlarıyla il genel meclisi kararı üzerine ortak hizmet projeleri gerçekleştirilebilir. Buna karşın m.64/d gereğince diğer kamu kurumlarına taşınmaz tahsisi encümence değil **il genel meclisi kararıyla** ve **en çok 25 yıl** süreyle yapılabilir.',
        '5302 s. K. m. 64/c-d'
      ),
      q(
        20,
        11,
        'İleri',
        'Olay: (K) İlinde il çevre düzeni planı hazırlanmış ve il merkez belediyesi meclisince onaylanmıştır; ancak (K) İl Genel Meclisi söz konusu planı incelemeden henüz oylamamıştır. Bu sırada il genel meclisinin bir üyesi de devamsızlık yaptığı için savunması alınmaksızın meclis üye tam sayısının salt çoğunluğuyla üyelikten düşürülmüştür.\n\n5302 sayılı Kanun m.6 ve m.19 uyarınca bu iki durumun hukuki sonucu nedir?',
        [
          'İl çevre düzeni planının büyükşehir dışı illerde il genel meclisince de onaylanması zorunludur (m.6); devamsızlık nedeniyle üyeliğin düşürülebilmesi için ise mutlaka üyenin **savunması alındıktan sonra** salt çoğunlukla karar verilmesi gerekir (m.19), bu yüzden savunmasız düşme kararı iptale tabidir.',
          'Belediye meclisi onayladıysa il genel meclisine gerek yoktur.',
          'Devamsızlıkta savunma almak zorunlu değildir.',
          'Her iki işlem de valinin onayıyla geçerli olur.',
          'Üye düşme kararını yalnızca il encümeni verir.',
        ],
        0,
        '5302 m.6 gereğince büyükşehir olmayan illerde il çevre düzeni planı il belediyesi ile il özel idaresince birlikte yapılır ve her iki meclis (belediye meclisi ve il genel meclisi) tarafından onaylanır. m.19 gereğince de devamsızlık nedeniyle üyeliğin düşürülmesinde savunma alınması zorunlu şekil şartıdır.',
        '5302 s. K. m. 6, m. 19'
      ),
      q(
        20,
        12,
        'İleri',
        'Olay: (L) İl Özel İdaresinde il genel meclisi üyesi olan (Z), görevinin sona ermesinden 8 ay sonra il özel idaresinin açtığı bir yol bakım ihalesine şahsi şirketinin yetkilisi sıfatıyla katılmıştır.\n\n5302 sayılı Kanun m.21’e göre (Z)’nin bu ihaleye girmesi hukuken mümkün müdür?',
        [
          'Evet, görev sona erdiği gün tüm yasaklar biter.',
          'Hayır; 5302 m.21 uyarınca il genel meclisi üyeleri, görevleri süresince ve görevlerinin sona ermesinden itibaren **bir yıl** süreyle il özel idaresi ve bağlı kuruluşlarına karşı doğrudan veya dolaylı olarak taahhüde giremez, komisyonculuk ve temsilcilik yapamazlar (8 ay 1 yıllık yasak süresinin içindedir).',
          'Hayır, yasak ömür boyudur.',
          'Evet, şahsi şirketi aracılığıyla katılırsa dolaylı taahhüt sayılmaz.',
          'Hayır, yasak yalnızca 6 aydır ama valilik izin vermemiştir.',
        ],
        1,
        '5302 sayılı Kanun m.21 uyarınca il genel meclisi üyeleri, görevleri süresince ve görevlerinin sona ermesinden itibaren **bir yıl** süreyle il özel idaresi ve bağlı kuruluşlarına karşı doğrudan doğruya veya dolaylı olarak taahhüde giremez, komisyonculuk ve temsilcilik yapamazlar (belediye başkanları için 5393 m.28’de bu süre 2 yıl, belediye meclis üyeleri için 1 yıldır).',
        '5302 s. K. m. 21'
      ),
      q(
        20,
        13,
        'İleri',
        'Olay: (M) İl Özel İdaresinde büyükşehir belediyesi bulunmayan ilin kırsal kesimindeki bir beldenin nüfusu 1.850’ye düşmüştür; ancak bu yerleşim yerinde belediye hizmetleri aksadığı için aynı zamanda il özel idaresinin kendi görevlerinde de ciddi aksama yaşanmıştır. İçişleri Bakanlığının başvurusu üzerine sulh hukuk hâkimi il özel idaresinin hizmetlerini hayati derecede aksattığını tespit etmiştir.\n\n5302 sayılı Kanun m.57 uyarınca bu tespit üzerine izlenecek yol nedir?',
        [
          'İl genel meclisi doğrudan İçişleri Bakanını görevden alır.',
          'Hizmetin yerine getirilmesi için yeni bir özel seçim yapılır.',
          'İçişleri Bakanı hizmetin diğer kamu kurum ve kuruluşlarına yaptırılmasını ister (valilik/ilgili kurumlar eliyle yürütülür) ve yapılan giderler il özel idaresinin genel bütçe vergi gelirlerinden ayrılan payından kesilir.',
          'Sulh hukuk hâkimi kendisi ihale yapıp hizmetleri yürütür.',
          'Hizmet aksamasının bedelini köy muhtarları öder.',
        ],
        2,
        '5302 sayılı Kanun m.57 gereğince il özel idaresi hizmetlerinin ciddi biçimde aksatıldığının İçişleri Bakanlığının talebi üzerine yetkili sulh hukuk hâkimince tespit edilmesi hâlinde İçişleri Bakanı hizmetin diğer kamu kurum ve kuruluşlarına yaptırılmasını ister ve bedeli il özel idaresinin İller Bankası/genel bütçe paylarından kesilir.',
        '5302 s. K. m. 57'
      ),
      q(
        20,
        14,
        'Orta',
        '5302 sayılı Kanun m.16 ve m.17 birlikte değerlendirildiğinde aşağıdakilerden hangisi **il genel meclisinde gizli oyla seçilmesi zorunlu olan** kurul veya görevlerden biridir?',
        [
          'İhtisas komisyonu üyeleri',
          'Yalnızca bütçe tasarısı oylaması',
          'Yalnızca il çevre düzeni planı oylaması',
          'Başkanlık Divanı (m.11), Denetim Komisyonu (m.17) ve İl Encümeninin meclisten seçilecek 3 üyesi (m.25)',
          'Yalnızca faaliyet raporu oylaması',
        ],
        3,
        '5302 sayılı Kanun’a göre Başkanlık Divanı (m.11), Denetim Komisyonu (m.17) ve İl Encümeninin meclisten seçilecek 3 üyesi (m.25) seçimlerinde **gizli oylama** yapılması kanuni zorunluluktur.',
        '5302 s. K. m. 11, m. 17, m. 25'
      ),
      q(
        20,
        15,
        'İleri',
        'Olay: (N) İl Özel İdaresinde il genel meclisinin seçilen yeni ihtisas komisyonlarına havale edilen (1) bir il çevre düzeni planı revizyonu 7 iş günüdür, (2) bir şartsız bağışla ilgili usul görüşmesi ise 6 iş günüdür komisyonda beklemektedir.\n\n5302 sayılı Kanun m.16’ya göre meclis başkanının hangi dosyayı doğrudan meclis gündemine alma yetkisi doğmuştur?',
        [
          'Her iki dosyayı da meclis gündemine alamaz.',
          'Yalnızca imar dosyasını gündeme alabilir.',
          'Her iki dosyayı da meclis gündemine alabilir.',
          'Süre geçerse dosyalar otomatik olarak reddedilir.',
          'Yalnızca şartsız bağışla ilgili diğer komisyon işini (5 iş günü süresi geçtiği için 6. iş gününde) doğrudan meclis gündemine alır; imar işi ise 10 iş günü süresine tabi olduğundan 7. iş gününde henüz süresi dolmamıştır.',
        ],
        4,
        '5302 sayılı Kanun m.16’ya göre ihtisas komisyonları kendilerine havale edilen **imar işlerini en geç 10 iş günü**, **diğer işleri en geç 5 iş günü** içinde sonuçlandırırlar; bu sürelerin sonunda rapor sunulmazsa konu meclis başkanınca doğrudan meclis gündemine alınır.',
        '5302 s. K. m. 16'
      ),
      q(
        20,
        16,
        'İleri',
        'Olay: (O) İl Özel İdaresinde Vali, 5302 sayılı Kanun m.32’ye dayanarak ilçe köylerinin içme suyu şebeke bakım yetkilerinden bir kısmını ilçedeki kaymakama devretmiştir. Aynı yıl kaymakam kendisine bağlı ilçe özel idare teşkilatıyla bu bakımı yaptırmış; ancak bir vatandaş bu işlemin "vali devretse bile kaymakamca yapılamayacağını" ileri sürerek dava açmıştır.\n\n5302 sayılı Kanun m.32 ve m.35 çerçevesinde bu davanın sonucu nasıl değerlendirilir?',
        [
          'Dava reddedilir; 5302 m.32 valinin yetkilerinden bir kısmını ilçelerde kaymakamlara devredebilmesine açıkça izin vermektedir ve m.35 gereği ilçelerde kaymakama bağlı ilçe özel idare teşkilatı kurulabilmektedir.',
          'Dava kabul edilir; kaymakam özel idare işi yapamaz.',
          'Vali yalnızca genel sekretere devir yapabilir, kaymakama devredemez.',
          'Kaymakam yetkiyi devralırsa il genel meclisi üyesi sayılır.',
          'Yetki devri ancak il encümeni kararıyla geçerli olur.',
        ],
        0,
        '5302 m.32’de açıkça valinin görev ve yetkilerinden bir kısmını uygun gördüğü takdirde yöneticilik sıfatı bulunan il özel idaresi görevlileri ile **ilçelerde kaymakamlara** devredeabileceği düzenlenmiştir; m.35/son da kaymakama bağlı ilçe özel idare teşkilatını öngörür.',
        '5302 s. K. m. 32, m. 35'
      ),
      q(
        20,
        17,
        'İleri',
        'Olay: (P) İl Özel İdaresinde il encümeni memur üyeleri dışındaki seçilmiş 3 meclis üyesine verilecek aylık ödenek ile meclis üyelerinin toplantı huzur hakları belirlenmektedir. Encümenin memur üyeleri de meclisten seçilen encümen üyeleriyle eşit miktarda tam encümen ödeneği talep etmişlerdir.\n\n5302 sayılı Kanun m.28’e göre bu talep hukuka uygun mudur?',
        [
          'Hayır; 5302 m.28 uyarınca il encümeninin memur üyelerine (genel sekreter ve valinin seçtiği 2 birim amiri), seçilmiş encümen üyelerine ödenen ödeneğin **yarısı** ödenir.',
          'Evet; tüm encümen üyeleri eşit tam ödenek alır.',
          'Hayır; memur encümen üyelerine hiçbir ödenek verilmez.',
          'Evet; yalnızca vali iki kat alır, diğer 6 üye eşit tam ödenek alır.',
          'Ödenek miktarını il encümeni kendi kararıyla belirler.',
        ],
        0,
        '5302 sayılı Kanun m.28 gereğince il encümeninin meclisten seçilen üyelerine kanunda öngörülen aylık ödenek tam ödenirken, encümenin memur üyelerine bu tutarın **yarısı** ödenir (5393 m.36 ile aynı kural).',
        '5302 s. K. m. 28'
      ),
      q(
        20,
        18,
        'İleri',
        'Olay: (R) İl Özel İdaresi, il sınırları içindeki belediye sınırları dışında kalan bir yayla yerleşiminde **altyapılı arsa üretimi ve konut projesi** yapmaya karar vermiş (m.69) ve aynı meclis toplantısında bütçede özel gelir ve gideri olan bir kaplıca tesisi için **bütçe içi işletme** kurmaya (m.52) karar almıştır.\n\n5302 sayılı Kanun m.52 ve m.69 uyarınca bu iki işlem hakkında hangisi doğrudur?',
        [
          'İl özel idaresi arsa üretemez, bütçe içi işletmeyi ise tek başına kurar.',
          'Belediye sınırları dışında arsa üretimi m.69 kapsamında il genel meclisi kararıyla yapılabilir; bütçe içi işletme kurulması ise m.52 uyarınca il genel meclisinin kararı ve **İçişleri Bakanlığının iznine** bağlıdır.',
          'Her ikisi için de Cumhurbaşkanının izni zorunludur.',
          'Bütçe içi işletme kurulması yalnızca il encümeninin yetkisindedir.',
          'Arsa üretimi yalnızca büyükşehirlerde mümkündür.',
        ],
        1,
        '5302 m.69 uyarınca il özel idaresi belediye sınırları dışında imarlı ve altyapılı arsalar üretmek, konut/toplu konut yapmak, satmak ve kiralamak yetkisine sahiptir. m.52 uyarınca ise özel gelir ve gideri bulunan hizmetlerini **İçişleri Bakanlığının izniyle** bütçe içi işletme kurarak yürütebilir.',
        '5302 s. K. m. 52, m. 69'
      ),
      q(
        20,
        19,
        'İleri',
        'Olay: (S) İl Özel İdaresinde il genel meclisi başkanı, toplantıda bir üyenin sözlü sorusu üzerine "sorulara yalnızca il özel idaresi genel sekreterinin yazılı cevap verebileceğini, valiye soru yöneltilemeyeceğini" söylemiştir. Aynı toplantıda başka bir üye de il özel idaresine ait bir bütçe içi işletme kurulması kararının valiye gönderilmeden yürürlüğe girdiğini iddia etmiştir.\n\n5302 sayılı Kanun m.15 ve m.18 çerçevesinde aşağıdakilerden hangisi doğrudur?',
        [
          'Her iki iddia da doğrudur.',
          'Valiye soru yöneltilebilir; meclis kararları valiye gönderilmeden de yürürlüğe girer.',
          'Her iki iddia da yanlıştır: 5302 m.18 uyarınca il genel meclisi üyeleri il özel idaresi işleriyle ilgili **valiye veya genel sekretere** (meclis başkanlığı aracılığıyla) soru yöneltebilir; ayrıca m.15 gereğince **valiye gönderilmeyen hiçbir il genel meclisi kararı yürürlüğe girmez**.',
          'Soru yalnızca encümen üyelerine yöneltilir.',
          'Meclis kararları yalnızca Sayıştaya gönderilince yürürlüğe girer.',
        ],
        2,
        '5302 m.18 gereğince meclis üyeleri meclis başkanlığına verecekleri önergelerle il özel idaresi işleriyle ilgili konular hakkında sözlü veya yazılı **soru** yöneltebilir (muhatap il özel idaresi başı olan vali veya adına genel sekreterdir). Ayrıca m.15’in açık kuralı uyarınca valiye gönderilmeyen hiçbir il genel meclisi kararı yürürlüğe girmez.',
        '5302 s. K. m. 15, m. 18'
      ),
      q(
        20,
        20,
        'İleri',
        '5302 sayılı İl Özel İdaresi Kanunu’nun genel sistematiği ve Türk İdare Teşkilatı içindeki yeri dikkate alındığında aşağıdaki ifadelerden hangisi **yanlıştır**?',
        [
          'İl özel idaresi 6360 sayılı Kanun sonrasında büyükşehir belediyesi bulunan 30 ilde kaldırılmıştır; yalnızca büyükşehir olmayan 51 ilde mevcuttur.',
          'İl özel idaresi ilin kurulmasına dair kanunla kurulur, kendi tüzel kişiliğine ve bütçesine sahiptir.',
          'Vali hem merkezi idarenin ildeki en yüksek temsilcisi (devlet tüzel kişiliği organı) hem de yerinden yönetim kuruluşu olan il özel idaresinin başı ve yürütme organıdır.',
          'İl genel meclisi üyeleri ilçe nüfuslarına göre 2972 sayılı Kanun kapsamında doğrudan halk tarafından seçilir.',
          'İl özel idaresinin belediye sınırları içindeki ilk ve ortaöğretim kurumlarının binalarını yapım, bakım ve onarım görevi 5302 m.6 ile tamamen belediyelere devredilmiştir.',
        ],
        4,
        '5302 sayılı Kanun m.6/a’da ilk ve ortaöğretim kurumlarının arsa temini, binalarının yapım, bakım ve onarımı ile diğer ihtiyaçlarının karşılanması görevi **belediye sınırları içi dâhil** tüm il sınırları kapsamında il özel idaresinin asli görevleri arasında sayılmıştır; belediyelere devredilmemiştir. Bu nedenle E seçeneği yanlıştır.',
        '5302 s. K. m. 4, m. 6/a, m. 9, m. 29; 6360 s. K.'
      ),
    ],
  },
];
