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
) => qMahalliLaw('5355', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_5355_P13_14: AnayasaTestPack[] = [
  {
    id: 'kanun-5355-test-13',
    testNumber: 13,
    title: 'Test 13 · Birlik Meclisinin Oluşumu, Toplantıları ve Karar Rejimi',
    articleRange: 'm. 7–11',
    focusSummary:
      'Birlik meclisinin doğal ve seçilmiş üyeleri, belediye/il genel meclislerinin dışarıdan üye seçme sınırı (1/3), tek mahalli idarenin meclisteki azami temsil oranı, başkanlık divanı seçimi ve görev süresi (ilk 2 yıl / kalan süre), Mayıs-Kasım olağan toplantıları ve 1/3 talebiyle olağanüstü toplantı.',
    durationMinutes: 25,
    questions: [
      q(
        13,
        1,
        'İleri',
        'Olay: (A) ilinde beş belediyenin kurduğu "Bölgesel Çevre ve Katı Atık Birliği"ne üye olan (B) belediyesinin meclisi, birlik meclisine 6 asıl üye seçme hakkına sahiptir. Belediye meclisi yaptığı oylamada, bu 6 asıl üyeliğin 4’üne belediye meclisi dışından uzman/vatandaş kişileri seçmiş ve yalnızca 2’sini kendi meclis üyeleri arasından belirlemiştir.\n\n5355 sayılı Kanun m. 8 uyarınca (B) belediyesinin meclis dışından yaptığı bu seçim işlemi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İşlem kanuna aykırıdır; üye mahalli idare meclisleri kendi üyeleri dışından seçeceği asıl üye sayısının en fazla üçte birini (6 × 1/3 = 2 kişiyi) aşmamak üzere dışarıdan üye seçebilir.',
          'İşlem tamamen hukuka uygundur; belediye meclisi bütün temsilcilerini dışarıdan atayabilir.',
          'Birlik meclisine meclis dışından hiç kimse seçilemez; 2 kişinin seçilmesi dahi hukuka aykırıdır.',
          'Dışarıdan üye seçme hakkı yalnızca il özel idarelerine tanınmıştır, belediyelere tanınmamıştır.',
          'Meclis dışından seçilen 4 kişi birlik meclisinde oy kullanamaz, sadece gözlemci olarak oturur.'
        ],
        0,
        '5355 sayılı Kanun m. 8/2 uyarınca üye belediye meclisleri ve il genel meclisleri, kendi üyeleri dışından da meclis üyeliğine seçilme şartlarını taşıyanlar arasından, seçeceği asıl üye sayısının üçte birini geçmemek üzere üye seçebilirler. 6 asıl üye hakkı olan (B) belediyesi dışarıdan en fazla 2 üye seçebilir; 4 üye seçmesi m. 8’e aykırıdır.',
        '5355 s. MİBK m. 8/2'
      ),
      q(
        13,
        2,
        'İleri',
        'Olay: Kurulacak olan bir turizm birliğinde 1 büyükşehir belediyesi ile 4 küçük ilçe belediyesi yer almaktadır. Tüzük taslağı hazırlanırken büyükşehir belediyesi, nüfusu ve bütçe katkısı yüksek olduğu gerekçesiyle 25 kişilik birlik meclisinde kendisine 15 asıl üye verilmesini talep etmiştir.\n\n5355 sayılı Kanun m. 8 uyarınca tek bir üye mahalli idarenin birlik meclisindeki temsil sınırı dikkate alındığında bu talep neden kabul edilemez?',
        [
          'Büyükşehir belediyeleri birlik meclisinde en fazla 1 doğal üyeyle temsil edilebilir.',
          'Birlik meclisinde her üye belediyenin nüfusuna bakılmaksızın mutlak eşit sayıda üyesi olmak zorundadır.',
          'Birlik meclisinde üye tam sayısı en fazla 15 olabilir; 25 kişilik meclis kurulamaz.',
          '5355 m. 8 çerçevesinde üye mahalli idarelerden herhangi birinin birlik meclisindeki asıl üye sayısı, birlik meclisi üye tam sayısının üçte birini (burada 15/25 oranı 1/3’ü aşmaktadır) geçemez.',
          'Büyükşehir belediyesinin üye sayısını tüzük değil Sayıştay Genel Kurulu belirler.'
        ],
        3,
        '5355 sayılı Kanun m. 8’e göre birlik tüzüğünde üye sayısı mahalli idarelerin nüfus veya mali katılımına göre belirlenebilse de tek bir idarenin meclisi tahakküm altına almasını engellemek amacıyla "üye mahallî idarelerden herhangi birinin birlik meclisindeki asıl üye sayısı, birlik meclisi üye tam sayısının üçte birini geçemez" (mevzuattaki birlik türüne ve kurucu/üye yapısına göre istisnasız dengelenmiş temsil sınırı) kuralı öngörülmüştür.',
        '5355 s. MİBK m. 8'
      ),
      q(
        13,
        3,
        'İleri',
        'Olay: (K) köyü, dört belde belediyesiyle birlikte kurulan bir tarımsal sulama birliğinin üyesidir. Köy ihtiyar meclisi, birlik meclisine göndereceği asıl üyeyi belirlerken muhtar dışında "ihtiyar meclisinin seçilmiş üyelerinden biri yerine köydeki ziraat mühendisi bir seçmeni" seçmiştir. Belde belediye başkanlarından biri, köyün yalnızca ihtiyar meclisi üyeleri arasından temsilci seçebileceğini ileri sürerek itiraz etmiştir.\n\n5355 sayılı Kanun m. 8/1’e göre köy adına birlik meclisine üye seçimi nasıl yapılır?',
        [
          'Köy ihtiyar meclisi yalnızca kendi seçilmiş 4 üyesi arasından temsilci gönderebilir.',
          '5355 m. 8/1 gereği köyler için birlik meclisi üyeleri, köy ihtiyar meclisince "köy seçmenleri arasından" seçilir; bu nedenle köy seçmeni olan kişinin seçilmesi kanuna uygundur.',
          'Köy adına birlik meclisi üyesini köy ihtiyar meclisi değil, ilçe kaymakamı atar.',
          'Köyler birlik meclisinde sadece muhtar tarafından temsil edilir, başkaca üye seçemezler.',
          'Köyden seçilecek üyenin mutlaka köy öğretmeni veya köy imamı olması şarttır.'
        ],
        1,
        '5355 sayılı Kanun m. 8/1 açıkça farklılık kurar: İl özel idaresi için il genel meclisince, belediye için belediye meclisince "kendi üyeleri arasından" (1/3 istisnasıyla dışarıdan); köy için ise köy ihtiyar meclisince doğrudan "köy seçmenleri arasından" üye seçilir. Dolayısıyla itiraz yersizdir.',
        '5355 s. MİBK m. 8/1'
      ),
      q(
        13,
        4,
        'İleri',
        'Olay: Mahalli idareler genel seçimleri 31 Mart 2024 tarihinde yapılmıştır. Üye belediyelerin katıldığı bir altyapı birliğinin meclisi, ilk toplantısını Mayıs 2024’te yaparak birlik başkanını ve başkanlık divanını (1. ve 2. başkan vekili ile kâtip üyeleri) seçmiştir. Seçilen başkan vekillerinden biri "2029 yılındaki bir sonraki yerel seçime kadar 5 yıl boyunca yerim garanti" demiştir.\n\n5355 sayılı Kanun m. 9/1 uyarınca ilk toplantıda seçilen birlik başkanı ve başkanlık divanının görev süresi aşağıdakilerden hangisidir?',
        [
          'Doğrudan 5 yıldır; dönem ortasında yeniden seçim yapılmaz.',
          'Her yıl yenilenir; 1 yıl görev yaptıktan sonra yeniden seçim yapılır.',
          'İlk 3 yıl için seçilir, kalan 2 yıl için tekrar seçim yapılır.',
          '6 ayda bir Mayıs ve Kasım toplantılarında yenilenir.',
          'İlk toplantıda "ilk iki yıl için" seçilir; ilk iki yıldan sonra yapılacak seçimde seçilenler ise ilk mahalli idareler genel seçimine kadar görev yapar.'
        ],
        4,
        '5355 sayılı Kanun m. 9/1’e göre birlik meclisi, mahalli idareler genel seçimlerinden sonraki ilk toplantısında kendi üyeleri arasından bir birlik başkanı, bir birinci ve bir ikinci başkan vekili ile iki kâtip üyeyi (ilk dönem) "iki yıl için" seçer; iki yılın sonunda seçilenler ise ilk mahalli idareler genel seçimine kadar (kalan ~3 yıl) görev yaparlar.',
        '5355 s. MİBK m. 9/1'
      ),
      q(
        13,
        5,
        'İleri',
        'Olay: (M) ilinde kurulu bir kültür ve turizm birliğinin meclisi, tüzüğünde "Birlik meclisi yalnızca her yılın Temmuz ayında bir kez toplanır" şeklinde bir hükümle yılda tek olağan toplantı yaparak yılın geri kalan bütün kararlarını birlik encümenine bırakmak istemektedir.\n\n5355 sayılı Kanun m. 9/2’de öngörülen birlik meclisi olağan toplantı rejimi hakkında hangisi doğrudur?',
        [
          'Birlik meclisi yılda bir kez Temmuz ayında toplanabilir; kanunda sınır yoktur.',
          'Birlik meclisi belediye meclisleri gibi her ayın ilk haftası olağan olarak toplanmak zorundadır.',
          'Birlik meclisi her yıl Mayıs ve Kasım aylarında olmak üzere yılda iki kez olağan olarak toplanır (tüzükte belirtilmek kaydıyla daha sık toplanabilir ama yılda ikiden az ve Mayıs/Kasım esasından kopuk düzenlenemez).',
          'Birlik meclisi yalnızca beş yılda bir seçimden sonra toplanır ve sonra dağılır.',
          'Birlik meclisi olağan toplantılarını Mart ve Eylül aylarında valinin başkanlığında yapar.'
        ],
        2,
        '5355 sayılı Kanun m. 9/2 uyarınca birlik meclisi her yıl **Mayıs** ve **Kasım** aylarında olağan olarak toplanır. Tüzükle olağan toplantı sayısı artırılabilir veya acil hallerde olağanüstü toplanılabilir; ancak yılda tek olağan toplantıya düşürülmesi kanuna aykırıdır.',
        '5355 s. MİBK m. 9/2'
      ),
      q(
        13,
        6,
        'İleri',
        'Olay: (B) belediyesi, (Y) içme suyu birliğine üye olup belediye başkanı aynı zamanda birlik meclisinin doğal üyesidir. Belediye başkanı hakkında İçişleri Bakanlığınca görevden uzaklaştırma (5393 m. 47) kararı verilmiş ve yerine belediye meclisince bir başkan vekili seçilmiştir. Aynı hafta yapılan birlik meclisi toplantısına görevden uzaklaştırılan başkan bizzat katılıp oy kullanmak istemiştir.\n\n5355 sayılı Kanun m. 8 ve 5393 sayılı Kanun çerçevesinde doğal üyeliğin hukuki durumu nedir?',
        [
          'Doğal üyelik belediye başkanının şahsına bağlı olduğundan görevden uzaklaştırılsa da birlik meclisine katılır.',
          'Belediye başkanı görevden uzaklaştırılınca o belediye birlikten tamamen çıkarılmış sayılır.',
          'Doğal üyelik makama (belediye başkanlığı sıfatına) değil siyasi parti üyeliğine bağlıdır.',
          'Bu durumda belediyeyi birlik meclisinde ilçe kaymakamı temsil eder.',
          'Birlik meclisi doğal üyeliği belediye başkanlığı görevine bağlı bir sıfattır; belediye başkanı görevden uzaklaştırıldığında birlik meclisindeki doğal temsil ve oy hakkı da vekâleten görev yapan başkan vekilince (veya ilgili kanuni temsilciye göre) kullanılır.'
        ],
        4,
        '5355 sayılı Kanun m. 8’de belediye başkanlarının, valilerin ve muhtarların birlik meclisinin "doğal üyesi" olması şahsi değil görev/makam sıfatına bağlı bir yetkidir. Belediye başkanının görevden uzaklaştırılması hâlinde görevi fiilen yürütemeyeceğinden doğal üyelik yetkisi de görev süresince belediye başkan vekiline geçer.',
        '5355 s. MİBK m. 8, 14; 5393 s. Bel. K. m. 45–47'
      ),
      q(
        13,
        7,
        'İleri',
        'Olay: 24 üyeli bir Mahalli İdare Birliği Meclisinde 7 üye, birliğin acil bir atıksu arıtma tesisi ihalesi ve ek bütçe ihtiyacını görüşmek üzere birlik başkanına yazılı başvuru yaparak meclisin olağanüstü toplantıya çağrılmasını talep etmiştir. Birlik başkanı ise "Toplantı Mayıs ayına kadar beklesin, 7 imza yetmez" diyerek çağrı yapmayı reddetmiştir.\n\n5355 sayılı Kanun m. 9/2’deki olağanüstü toplantı yeter sayısı dikkate alındığında aşağıdakilerden hangisi doğrudur?',
        [
          'Birlik başkanı haklıdır; olağanüstü toplantı için en az 13 üyenin (salt çoğunluğun) imzası şarttır.',
          '5355 m. 9/2 uyarınca birlik meclisi üyelerinin üçte birinin (24 × 1/3 = 8 üyenin) gerekçeli teklifi gerekir; 7 imza kanuni 1/3 sayısına ulaşmadığından çağrı zorunluluğu doğmamıştır (ancak başkan kendi gerek görürse çağırabilir).',
          'Olağanüstü toplantı çağrısı için tek bir üyenin sözlü talebi yeterlidir.',
          'Birlik meclisi hiçbir şartta olağanüstü toplantı yapamaz.',
          'Olağanüstü toplantı çağrısını yalnızca ilçe kaymakamı yapabilir.'
        ],
        1,
        '5355 sayılı Kanun m. 9/2 uyarınca birlik meclisi birlik başkanının veya birlik meclis üyelerinin **üçte birinin** gerekçeli teklifi ya da acil durumlarda valinin/yetkili makamın çağrısı üzerine olağanüstü toplanır. 24 üyeli mecliste 1/3 eşiği 8 üye olduğundan, 7 üyenin talebi zorunlu çağrı eşiğini sağlamamaktadır.',
        '5355 s. MİBK m. 9/2'
      ),
      q(
        13,
        8,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu m. 7’ye göre bir mahalli idare birliğinin zorunlu organları aşağıdakilerden hangisinde eksiksiz olarak sayılmıştır?',
        [
          'Birlik meclisi, birlik encümeni ve birlik başkanı',
          'Birlik derneği, birlik kurulu ve birlik genel sekreteri',
          'Birlik meclisi, birlik yüksek istişare heyeti ve birlik kaymakamı',
          'Birlik genel kurulu, denetleme komisyonu ve tasfiye müdürü',
          'Birlik başkanı, birlik ihtiyar heyeti ve birlik başdenetçisi'
        ],
        0,
        '5355 sayılı Kanun m. 7’ye göre her mahalli idare birliğinin üç temel organı vardır: (1) Birlik meclisi (karar organı), (2) Birlik encümeni (yürütme/danışma-karar organı) ve (3) Birlik başkanı (temsil ve yürütme organı).',
        '5355 s. MİBK m. 7'
      ),
      q(
        13,
        9,
        'İleri',
        'Olay: (P) belediyesi birlik meclisine 3 asıl üye ve 2 yedek üye göndermişken asıl üyelerden biri kendi belediye meclisi üyeliğinden istifa ederek ayrılmıştır. Birlik meclisinin Kasım ayı toplantısına eski asıl üye gelmek istemiş, birlik başkanı ise yedek üyeyi çağırmıştır. Eski üye "Ben 5 yıl için seçildim, belediye meclisinden istifam birlik meclisi üyeliğimi düşürmez" demiştir.\n\n5355 sayılı Kanun m. 8/3 çerçevesinde bu durumun hukuki sonucu nedir?',
        [
          'Eski üye haklıdır; birlik meclisi üyeliği belediye meclisi üyeliğinden bağımsızdır.',
          'Yedek üye ancak birlik başkanı ölürse çağrılabilir.',
          'Birlik meclisinde boşalan yere mutlaka yeni ara seçim yapılmalıdır.',
          '5355 m. 8 uyarınca asıl üyelik şartlarını (kendi meclis üyeliği dâhil) kaybeden veya ayrılan üyenin birlik meclisi üyeliği de sona erer; yerine kendi mahalli idaresinden seçilen ilk sıradaki yedek üye çağrılır (yedek üyeler asıl üye sayısının yarısı kadardır).',
          'Eski üye yerine başka bir ilçedeki belediye meclisinden kura ile üye çekilir.'
        ],
        3,
        '5355 sayılı Kanun m. 8 uyarınca belediye/il genel meclisince kendi üyeleri arasından seçilenlerin kendi meclis üyeliği sona erdiğinde birlik meclisi üyelikleri de düşer (dışarıdan seçilenler ve doğal üyeler hariç). Ayrıca her idare asıl üye sayısının yarısı kadar yedek üye seçer ve boşalma hâlinde sıradaki yedek üye çağrılır.',
        '5355 s. MİBK m. 8'
      ),
      q(
        13,
        10,
        'İleri',
        'Olay: (T) ili sınırları içinde faaliyet gösteren "Göl Çevresi Koruma Birliği"nin meclisi Kasım ayı olağan toplantısında yıllık bütçeyi ve bazı imar/hizmet tarifelerini görüşerek karar altına almıştır. Birlik genel sekreteri bu kararları yalnızca birlik panosuna asmış, mülki idare amirine göndermemiştir.\n\n5355 sayılı Kanun m. 10 ve kıyasen uygulanan 5393 sayılı Kanun m. 23 çerçevesinde birlik meclisi kararlarının kesinleşme süreci hakkında hangisi doğrudur?',
        [
          'Birlik meclisi kararları hiçbir mülki amire gönderilmez; panoya asıldığı an kesinleşir.',
          'Birlik meclisi kararlarının kesinleşmesi için mutlaka TBMM Plan ve Bütçe Komisyonuna gönderilmesi gerekir.',
          '5355 m. 10 gereği birlik meclisinin toplantı ve karar yeter sayıları ile kararlarının görüşülmesi ve kesinleşmesinde (mülki idare amirine gönderilmesi vb.) Belediye Kanunu hükümleri kıyasen uygulanır; kararlar birlik merkezinin bulunduğu yer mülki idare amirine gönderilir.',
          'Birlik meclisi kararları ancak tüm üye belediyelerin meclisleri ayrı ayrı ikinci kez onaylarsa kesinleşir.',
          'Mülki amire gönderilen birlik meclisi kararlarını vali tek taraflı olarak doğrudan iptal edip yerine yenisini koyar.'
        ],
        2,
        '5355 sayılı Kanun m. 10 ve devamı uyarınca birlik meclisinin çalışma usulü, kararların alınması, kesinleşmesi ve yargısal/idari denetimi hakkında bu Kanunda hüküm bulunmayan hâllerde 5393 sayılı Belediye Kanunu hükümleri kıyasen uygulanır; kararlar en geç 7 gün içinde birlik merkezinin bulunduğu yerin mülki idare amirine gönderilir.',
        '5355 s. MİBK m. 10–11; 5393 s. Bel. K. m. 23'
      ),
      q(
        13,
        11,
        'İleri',
        'Olay: Birlik meclisi olağanüstü bir gündemle toplanmış ve meclise birlik başkanı değil, birlik başkanının mazeret bildirerek katılmaması üzerine ikinci başkan vekili başkanlık etmiştir. Oysa meclisin birinci başkan vekili de o toplantıda bizzat hazırdır. Muhalefetteki üyeler, "Birinci başkan vekili salondayken ikinci başkan vekili oturumu yönetemez" diyerek alınan kararların iptalini istemiştir.\n\nMeclis başkanlık divanı hiyerarşisi (5355 m. 9–10 ve kıyasen 5393 m. 19) bakımından bu toplantıda alınan kararların hukuki durumu nedir?',
        [
          'İkinci başkan vekili her zaman birinci başkan vekilinin önündedir; kararlar geçerlidir.',
          'Toplantıya birlik genel sekreteri başkanlık etmeliydi, ikisi de yönetemez.',
          'Birlik başkanı yoksa oturum yapılamaz, toplantı ertelenmek zorundadır.',
          '5355 m. 9 ve kıyasen uygulanan 5393 m. 19 gereğince meclise birlik başkanı, onun bulunmaması hâlinde birinci başkan vekili, onun da bulunmaması hâlinde ikinci başkan vekili başkanlık eder; birinci başkan vekili hazırken oturumun ikinci vekilce yönetilmesi şekil/usul sakatlığı doğurur.',
          'Başkanlık sırasını o günkü en yaşlı üye kura çekerek belirler.'
        ],
        3,
        '5355 sayılı Kanun m. 9’da birlik başkanlık divanında birinci ve ikinci başkan vekili öngörülmüş; m. 10/11 aracılığıyla kıyasen uygulanan 5393 m. 19 ve meclis iç işleyişi uyarınca başkanın yokluğunda sırasıyla birinci başkan vekili, onun da yokluğunda ikinci başkan vekili meclise başkanlık eder.',
        '5355 s. MİBK m. 9–10; 5393 s. Bel. K. m. 19'
      ),
      q(
        13,
        12,
        'İleri',
        'Olay: (R) ilinde 18 üyeli bir mahalli idare birliği meclisinin Mayıs ayı toplantısında, birliğe yeni bir belediyenin katılması gündeme gelmiş ve toplantıya 10 üye katılmıştır. Katılan üyelerden 6’sı kabul, 4’ü ret oyu vermiştir. Birlik tüzüğünde bu konuda özel bir nitelikli çoğunluk yazmamaktadır.\n\n5355 sayılı Kanun m. 6, m. 10 ve kıyasen 5393 m. 22 çerçevesinde bu kararın nisap bakımından geçerliliği nedir?',
        [
          '18 üyeli mecliste salt çoğunlukla (10 üye ile) toplanılmış ve katılanların salt çoğunluğu (6 oy, üye tam sayısının dörtte birinden yani 4,5’tan az değildir) sağlandığından karar geçerlidir.',
          'Katılım 18’in 2/3’ü olan 12’yi bulmadığından toplantı yeter sayısı oluşmamıştır.',
          'Yeni üye kabulü için üye tam sayısının üçte ikisinin (12 oy) kabul oyu şarttır.',
          '6 kabul oyu üye tam sayısının yarısını (9) geçmediği için karar reddedilmiş sayılır.',
          'Mayıs ayı toplantısında yalnızca faaliyet raporu görüşülebilir, yeni üye kabulü görüşülemez.'
        ],
        0,
        '5355 sayılı Kanun m. 10/11 uyarınca meclis toplantı ve karar yeter sayılarında (Kanunda ayrı nitelikli oran öngörülmemişse; örneğin m. 5 tüzük değişikliğinde 2/3 vardır) Belediye Kanunu m. 22 kıyasen uygulanır: Üye tam sayısının salt çoğunluğuyla (10) toplanır ve katılanların salt çoğunluğuyla (6) karar verilir; ancak karar yeter sayısı üye tam sayısının 1/4’ünden (5) az olamaz. Şartlar sağlanmıştır.',
        '5355 s. MİBK m. 6, 10; 5393 s. Bel. K. m. 22'
      ),
      q(
        13,
        13,
        'İleri',
        'Olay: (S) ilinde birden fazla belediyenin oluşturduğu bir ulaşım birliğinde, birlik başkanı belediye başkanı aynı zamanda kendi belediye meclisinde başkanlık yapmaktadır. Birlik meclisi toplantısında yapılan bir oylamada 10 kabul ve 10 ret oyu çıkarak eşitlik oluşmuştur. Başkan "Benim oyum iki oy sayılır" diyerek kararın kabul edildiğini tutanağa geçirmiştir.\n\n5355 sayılı Kanun m. 10 ve kıyasen 5393 m. 22 uyarınca oylamada eşitlik çıkması hâlinde uygulanacak kural nedir?',
        [
          'Oylarda eşitlik çıkarsa teklif doğrudan reddedilmiş sayılır.',
          'Başkanın oyu hiçbir zaman üstün sayılmaz; kuraya başvurulur.',
          'Oylamada eşitlik olması hâlinde birlik başkanının (meclis başkanının) bulunduğu taraf çoğunluk sayılır; dolayısıyla başkanın oyu kabul yönündeyse karar kabul edilmiş olur.',
          'Eşitlik hâlinde karar dosya halinde İçişleri Bakanının hakemliğine gönderilir.',
          'Oylama eşit çıkarsa bir sonraki yılın Mayıs toplantısına ertelenir.'
        ],
        2,
        '5355 sayılı Kanun’un atıf yaptığı 5393 sayılı Belediye Kanunu m. 22 uyarınca meclis oylamalarında oyların eşitliği durumunda meclis başkanının bulunduğu taraf çoğunluk sayılır (gizli oylama gerektiren seçim durumları hariç; gizli oyda eşitlikte ikinci tur/kura usulü işler). Olayda açık oylama yapıldığından başkanın bulunduğu taraf çoğunluk sayılır.',
        '5355 s. MİBK m. 10; 5393 s. Bel. K. m. 22'
      ),
      q(
        13,
        14,
        'İleri',
        'Olay: (D) ilinde beş belediyenin kurduğu bir "Bölgesel Enerji Birliği"nde görev yapan birlik meclisinin üyelerine, katıldıkları her toplantı günü için belediye meclisi üyelerine ödenen tutar üzerinden huzur hakkı ödenmek istenmektedir. Öte yandan bazı üyeler aynı ay içinde dört gün süren meclis toplantıları için her gün huzur hakkı talep etmişlerdir.\n\n5355 sayılı Kanun m. 10 ve m. 11 (ve kıyasen 5393 m. 32) uyarınca birlik meclisi üyelerinin mali hakları hakkında hangisi doğrudur?',
        [
          'Birlik meclisi üyelerine hiçbir kanuni dayanakla huzur hakkı ödenemez, tümü fahri çalışır.',
          'Birlik meclisi üyeleri birlikten memur maaşı kadar aylık tam maaş alırlar.',
          'Huzur hakkı yalnızca birlik başkanına ödenir, diğer meclis üyelerine ödenmez.',
          'Huzur hakkı miktarını her meclis üyesi kendi bütçesine göre serbestçe belirler.',
          '5355 sayılı Kanun ve tüzük çerçevesinde birlik meclisi başkan ve üyelerine meclis/komisyon toplantılarına katıldıkları her gün için kanunda öngörülen üst sınırlar dâhilinde (birlik başkanının aylık ödeneği ve meclis üyeleri huzur hakkı esaslarına göre) huzur hakkı ödenebilir.'
        ],
        4,
        '5355 sayılı Kanun m. 9–14 ve m. 10–11’de birlik başkanına tüzükte belirlenen ödenek, birlik meclisi ve encümen üyelerine ise toplantılara katıldıkları günler için kanuni tavan gösterge rakamlarını aşmamak üzere huzur hakkı ödenmesi düzenlenmiştir.',
        '5355 s. MİBK m. 10–14'
      ),
      q(
        13,
        15,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu m. 9/2’ye göre birlik meclisi yılda iki kez olağan olarak hangi aylarda toplanır?',
        [
          'Mart ve Eylül',
          'Mayıs ve Kasım',
          'Ocak ve Temmuz',
          'Nisan ve Ekim',
          'Haziran ve Aralık'
        ],
        1,
        '5355 sayılı Kanun m. 9/2 uyarınca birlik meclisi her yıl **Mayıs** ve **Kasım** aylarında olağan olarak toplanır (tipik olarak Mayıs toplantısında bir önceki yılın faaliyet raporu/kesin hesabı, Kasım toplantısında ise bir sonraki yılın bütçesi ve çalışma programı görüşülür).',
        '5355 s. MİBK m. 9/2'
      ),
      q(
        13,
        16,
        'İleri',
        'Olay: (H) ilindeki bir katı atık birliğinin meclisinde Kasım ayında yeni yıl bütçesi görüşülürken 18 üyeli mecliste 10 üye toplantıya katılmış ve bütçe oylanmıştır. Ayrıca birlik meclisi aynı oturumda üçer kişilik "Plan-Bütçe" ve "Çevre-Altyapı" ihtisas komisyonları kurmuştur. Ancak başkan, komisyonlara kendi meclisinden dışarıdan vatandaş atamıştır.\n\n5355 sayılı Kanun m. 10–11 ve kıyasen 5393 m. 24 çerçevesinde birlik meclisi ihtisas komisyonları hakkında hangisi doğrudur?',
        [
          'Birlik meclisi üyeleri arasından ihtisas komisyonları kurulabilir; komisyonların oy hakkına sahip üyeleri yalnızca birlik meclisi üyelerinden seçilir (uzman/kurum temsilcileri yalnızca oy hakkı olmaksızın toplantılara katılabilir).',
          'Birlik meclislerinin ihtisas komisyonu kurma yetkisi hiçbir şekilde yoktur.',
          'İhtisas komisyonlarında oy kullanma hakkı yalnızca dışarıdan atanan serbest meslek sahiplerine aittir.',
          'Komisyon üyelerini birlik meclisi değil doğrudan ilçe kaymakamı atar.',
          'Her ihtisas komisyonunun mutlaka en az 15 üyeden oluşması kanuni zorunluluktur.'
        ],
        0,
        '5355 sayılı Kanun’un atıf yaptığı 5393 sayılı Belediye Kanunu m. 24 uyarınca meclis kendi üyeleri arasından en az 3 en fazla 5 (il/büyükşehirlerde farklı sınırlar olsa da birliklerde m. 10–11 uyumuyla tüzük/meclis kararıyla) ihtisas komisyonu kurabilir; komisyonlara dışarıdan uzman veya STK temsilcisi oy hakkı olmaksızın katılabilir.',
        '5355 s. MİBK m. 10–11; 5393 s. Bel. K. m. 24'
      ),
      q(
        13,
        17,
        'İleri',
        'Olay: (C) ilindeki 7 belediyenin üye olduğu bir su birliğinde (Z) belediyesi, birlik tüzüğüne göre 2 asıl üye seçme hakkına sahipken bu iki üyenin ikisini de kendi belediye meclisinin dışından (şehrin tanınmış iki mühendisi olarak) seçmiş ve yedek üye de hiç belirlememiştir.\n\n5355 sayılı Kanun m. 8/1–2 uyarınca (Z) belediyesinin bu iki eksiklik/aykırılığının hukuki değerlendirmesi nedir?',
        [
          '2 üyenin ikisinin de dışarıdan seçilmesi tamamen kanuna uygundur, yedek üyeye ise gerek yoktur.',
          'Bir belediye hiç üye seçmese de yalnızca belediye başkanı oy kullanırken 3 oy hakkına sahip olur.',
          'Dışarıdan seçilen iki üyenin yerine ilçe valisi iki yedek üye atar.',
          'Yalnızca yedek üye seçilmemesi hatalıdır; 2 üyenin ikisi de dışarıdan seçilebilir.',
          'Hem dışarıdan üye seçme sınırı (en fazla seçilecek asıl üye sayısının 1/3’ü — 2 üyede 1/3 tam sayı kesri aşılmamalı, ikisi birden dışarıdan seçilemez) ihlal edilmiş hem de asıl üye sayısının yarısı kadar yedek üye seçme yükümlülüğüne aykırı davranılmıştır.'
        ],
        4,
        '5355 sayılı Kanun m. 8 uyarınca belediye/il genel meclisi, kendi seçeceği asıl üye sayısının "üçte birini geçmemek üzere" dışarıdan üye seçebilir (2 üyede 2/3 = 0,66 olduğundan pratikte iki üyeyi de dışarıdan seçmesi 1/3 sınırını aşar; en fazla kendi üyeleri arasından seçmeliydi). Ayrıca seçilen asıl üye sayısının yarısı kadar yedek üye seçilmesi gerekir.',
        '5355 s. MİBK m. 8/1–2'
      ),
      q(
        13,
        18,
        'İleri',
        'Olay: Birlik meclisi tarafından alınan ve üye belediyelerin katılma paylarını %50 artıran bir kararın, birlik merkezinin bulunduğu yer valisince hukuka aykırı olduğu gerekçesiyle incelenmesi söz konusudur. Vali "Ben bu birlik meclisi kararını doğrudan iptal ettim" diyerek birliğe tebligat göndermiştir.\n\n5355 sayılı Kanun m. 10–11 ve 5393 m. 23 çerçevesinde valinin doğrudan iptal yetkisi olup olmadığına ilişkin doğru tespit hangisidir?',
        [
          'Vali birlik meclisinin bütün kararlarını hiçbir mahkemeye gitmeden tek taraflı iptal edebilir.',
          'Vali yalnızca birliğe ihtar çekebilir, ne iade ne de dava hakkı vardır.',
          '5355 sayılı Kanun ve kıyasen 5393 m. 23 uyarınca valinin birlik meclisi kararlarını tek taraflı bozma/iptal etme yetkisi yoktur; hukuka aykırı gördüğü kararlar aleyhine kanuni süre içinde idari yargıya başvurabilir (ve meclisten yeniden görüşülmesini isteyebilecekleri hallerde usulüne göre hareket eder).',
          'Birlik meclisi kararlarını yalnızca Sayıştay Genel Kurulu iptal edebilir.',
          'Birlik meclisi kararları hiçbir mülki amir denetimine ve yargı denetimine tabi değildir.'
        ],
        2,
        '5393 sayılı Kanun m. 23’ün birlik meclisi kararlarına kıyasen uygulanması sonucunda, birlik tüzüğü değişikliği gibi özel onay öngörülen haller dışında olağan birlik meclisi kararları üzerinde valinin doğrudan "bozma/iptal" yetkisi yoktur; hukuka aykırılık iddiasında vali idare mahkemesinde iptal davası açma yetkisini kullanır.',
        '5355 s. MİBK m. 10–11; 5393 s. Bel. K. m. 23'
      ),
      q(
        13,
        19,
        'İleri',
        'Olay: Mahalli idareler genel seçimlerinden hemen sonra (E) birliğinin eski başkanı olan belediye başkanı seçimleri kaybetmiştir. Yeni belediye başkanları ve yeni seçilmiş temsilcilerle birlik meclisinin ilk toplantısının ne zaman ve kimin çağrısıyla yapılacağı tartışılmaktadır.\n\n5355 sayılı Kanun m. 9/1 uyarınca genel seçimler sonrası birlik meclisinin ilk toplantı zamanı ve usulü nasıldır?',
        [
          'Yeni meclis seçimleri takip eden bir yıl sonra toplanır; eski başkan görevine 1 yıl daha devam eder.',
          'Mahalli idareler genel seçimlerinden sonra tüzükte belirlenen süre içinde (ve seçim sonuçlarının kesinleşmesini takiben birlik merkezinin bulunduğu yer valisinin/görevli çağrı usulünün öngördüğü şekilde, en yaşlı üyenin başkanlığında başkanlık divanını seçmek üzere) toplanır.',
          'Genel seçimlerden sonra birlik meclisi toplanmaz, otomatik olarak 5 yıl tatil edilir.',
          'İlk toplantıya ilçe seçim kurulu hâkimi başkanlık eder ve yeni başkanı kura ile belirler.',
          'Eski birlik başkanı isterse seçimi kaybetse bile bir dönem daha birlik başkanlığını sürdürür.'
        ],
        1,
        '5355 sayılı Kanun m. 9 gereğince mahalli idareler genel seçimlerinden sonra üye idarelerin meclisleri kendi temsilcilerini seçer; akabinde birlik meclisi (birlik merkezinin bulunduğu yer valisinin veya kanuni prosedürün çağrısıyla, yeni başkan seçilinceye kadar en yaşlı üyenin yönetiminde) toplanarak ilk iki yıl için birlik başkanını ve başkanlık divanını seçer.',
        '5355 s. MİBK m. 8–9'
      ),
      q(
        13,
        20,
        'İleri',
        'Olay: (N) ilindeki beş ilçe belediyesinin oluşturduğu birlik meclisinin Kasım ayı toplantısında; (1) Gelecek yılın bütçesi kabul edilmiş, (2) Birliğin personel norm kadrosu onaylanmış, (3) Birlik tüzüğündeki bir maddenin değiştirilmesine katılanların salt çoğunluğuyla karar verilmiş, (4) Birliğe yeni bir köyün katılma talebi salt çoğunlukla kabul edilmiştir.\n\n5355 sayılı Kanun’a göre bu dört karardan hangisi karar yeter sayısı bakımından hukuka aykırıdır?',
        [
          'Yalnız (1)',
          'Yalnız (2)',
          'Yalnız (4)',
          'Yalnız (3)',
          '(1) ve (4)'
        ],
        3,
        '(1) Bütçe kabulü, (2) norm kadro ve (4) yeni üye kabulü (m. 6) olağan meclis nisaplarıyla (katılanların salt çoğunluğu) alınabilirken; (3) numaralı birlik tüzüğü değişikliği m. 5/3 gereğince mutlaka **üye tam sayısının üçte iki çoğunluğuyla** kabul edilmek zorundadır.',
        '5355 s. MİBK m. 5/3, 6, 10–11'
      )
    ]
  },
  {
    id: 'kanun-5355-test-14',
    testNumber: 14,
    title: 'Test 14 · Birlik Encümeni ve Birlik Başkanının Seçimi, Görev ve Yetkileri',
    articleRange: 'm. 12–14',
    focusSummary:
      'Birlik encümeninin oluşumu (birlik başkanı + meclisten 1 yıl için seçilen üyeler, toplam en fazla 7 üye), encümen üyelerinin ayrı mahalli idarelerden seçilmesi kuralı, aylık toplantı zorunluluğu, birlik başkanının seçimi, görev süresi ve temsil/yürütme yetkileri.',
    durationMinutes: 25,
    questions: [
      q(
        14,
        1,
        'İleri',
        'Olay: 12 belediyenin üye olduğu bölgesel bir katı atık birliğinin tüzüğünde; "Birlik encümeni; birlik başkanı ile birlik meclisinin kendi üyeleri arasından seçeceği 8 üyeden olmak üzere toplam 9 üyeden oluşur ve üyeler 2 yıl görev yapar" şeklinde bir düzenleme yer almaktadır.\n\n5355 sayılı Kanun m. 12 uyarınca bu tüzük hükmünün hukuka aykırı olan yönleri aşağıdakilerden hangisinde doğru tespit edilmiştir?',
        [
          'Sadece encümen üye sayısının 9 olması aykırıdır; 2 yıllık görev süresi kanuna uygundur.',
          'Sadece 2 yıllık görev süresi aykırıdır; üye sayısı tüzükle 15’e kadar çıkarılabilir.',
          'Hem encümen üye sayısının birlik başkanı dâhil azami 7 sınırı aşılmıştır (9 olamaz) hem de encümen üyelerinin seçim süresi 1 yıl yerine 2 yıl yazılarak m. 12’ye aykırı davranılmıştır.',
          'Birlik encümenine belediye meclislerinden değil valilik memurlarından atama yapılması gerekirdi.',
          'Tüzük hükmünde hiçbir aykırılık yoktur; 5355 encümende sınırsız üye ve süre öngörür.'
        ],
        2,
        '5355 sayılı Kanun m. 12’ye göre birlik encümeni; birlik başkanı ile birlik meclisinin kendi üyeleri arasından **bir yıl için** seçeceği üyelerden oluşur ve encümen üye sayısı birlik başkanı dâhil **yediyi (7) geçmemek** üzere tüzükte belirtilir. Dolayısıyla hem 9 üye sayısı hem de 2 yıl süresi kanuna aykırıdır.',
        '5355 s. MİBK m. 12/1'
      ),
      q(
        14,
        2,
        'İleri',
        'Olay: 10 ayrı belediyenin üye olduğu bir sulama/altyapı birliğinin tüzüğüne göre encümen toplam 7 üyeden (1 başkan + 6 seçilmiş üye) oluşmaktadır. Birlik meclisi yaptığı encümen seçiminde, en büyük iki belediye olan (A) ve (B) belediyelerinin meclis üyelerinden üçer kişi seçerek 6 encümen üyeliğinin tamamını bu iki belediyeye vermiş, diğer 8 belediyeden hiç üye almamıştır.\n\n5355 sayılı Kanun m. 12/2 çerçevesinde bu encümen seçimi hakkında hangisi doğrudur?',
        [
          'En büyük iki belediyenin bütçesi fazla olduğundan bütün encümen üyelerini alması zorunludur.',
          'Encümen seçiminde ayrı idarelerden seçilme ilkesi yalnızca köyler için geçerlidir.',
          'Birlik encümenine yalnızca birlik başkanının mensup olduğu belediyeden üye seçilir.',
          'Seçim gizli oyla yapıldığı sürece aynı belediyeden 6 encümen üyesi seçilmesinde sakınca yoktur.',
          '5355 m. 12/2 uyarınca encümene seçilecek üyelerin ayrı mahalli idarelerin meclis üyelerinden olması zorunludur (üye idare sayısı buna yettiğinden aynı idareden birden fazla encümen üyesi seçilemez; seçim m. 12’ye aykırıdır).'
        ],
        4,
        '5355 sayılı Kanun m. 12/2’nin açık kuralına göre: "Birlik başkanının dışında encümene seçilecek üyelerin ayrı mahallî idarelerin meclis üyelerinden olması esastır." 10 ayrı üye belediye varken 6 kişilik encümene aynı iki belediyeden üçer kişi seçilmesi çoğulcu temsil ilkesine ve m. 12’ye aykırıdır.',
        '5355 s. MİBK m. 12/2'
      ),
      q(
        14,
        3,
        'İleri',
        'Olay: Üç belediyeden oluşan küçük bir çevre birliğinde encümen tüzük gereği 5 üyeden (1 başkan + 4 seçilmiş üye) oluşmaktadır. Birlik meclisi seçim yaparken sadece 3 üye belediye olduğu için mecburen bir belediyeden 2 encümen üyesi seçmek durumunda kalmıştır.\n\n5355 sayılı Kanun m. 12/2 ve "imkân ölçüsünde ayrı idarelerden temsil" kuralı dikkate alındığında bu seçimin durumu nedir?',
        [
          'Üye mahalli idare sayısı encümene seçilecek üye sayısından az olduğu için (3 idare < 4 üye) zorunluluk gereği bir idareden birden fazla üye seçilmesi hukuken mümkündür; ancak her üye idareden en az birer üyenin temsili gözetilmelidir.',
          'Bu durumda birlik derhal feshedilir; 3 üyeli birlik encümen kuramaz.',
          'Dördüncü üyeliğe ilçe kaymakamı resen atanır.',
          'Encümen üye sayısı zorunlu olarak 1’e düşürülür.',
          'Üye sayısı yetmediği için özel hukuk şirketlerinden üye transfer edilir.'
        ],
        0,
        '5355 sayılı Kanun m. 12’ye göre encümen üyelerinin ayrı mahalli idarelerden olması temel kuraldır; ancak birliğin üye idare sayısı encümene seçilecek üye sayısından az ise (örneğin 3 belediyeli birlikte 5 kişilik encümende 4 seçilmiş üye gerekiyorsa), bütün üye idarelere en az birer temsil hakkı verilerek kalan kontenjanın başka bir üye idareden tamamlanması zaruretten doğar (en iyisi tüzükte 3 kişilik encümen öngörmektir).',
        '5355 s. MİBK m. 12/2'
      ),
      q(
        14,
        4,
        'İleri',
        'Olay: (K) belediye başkanı aynı zamanda üyesi olduğu "Bölgesel İçme Suyu Birliği"nin başkanı olarak seçilmiştir. Görev süresinin ikinci yılında kendi belediyesinde yapılan yerel yönetim seçimleri sonucunda belediye başkanlığı görevini kaybetmiştir; ancak birlik meclisi henüz yeni bir toplantı yapmamıştır. Eski belediye başkanı "Birlik başkanlığı için 2 yıllık sürem henüz dolmadı, birlik başkanlığına devam ederim" demektedir.\n\n5355 sayılı Kanun m. 8 ve m. 14 çerçevesinde bu iddia hakkında hangisi doğrudur?',
        [
          'Eski başkan haklıdır; birlik başkanlığı 2 yıl dolana kadar kendi belediye görevinden bağımsız sürer.',
          'Belediye başkanlığını kaybetse bile birlik meclisi 2/3 çoğunlukla düşürmedikçe görevde kalır.',
          'Eski başkan artık yalnızca birlik encümeni üyesi olarak 5 yıl devam eder.',
          'Birlik meclisi üyeliği kendi mahalli idaresindeki başkanlık/meclis üyeliği sıfatına bağlı olduğundan, belediye başkanlığı sıfatı sona erdiği anda birlik meclisi üyeliği ve buna bağlı birlik başkanlığı sıfatı da sona erer.',
          'Bu durumda yeni belediye başkanı değil eski başkanın belirlediği bir meclis üyesi birlik başkanı olur.'
        ],
        3,
        '5355 sayılı Kanun m. 8 ve 9/14 uyarınca belediye başkanları birlik meclisinin doğal üyesi olarak makam sıfatıyla mecliste ve dolayısıyla birlik başkanlığında yer alırlar. Kendi mahalli idaresindeki başkanlık (veya meclis üyeliği) sıfatını kaybeden kişinin birlik başkanlığı görevi de kendiliğinden sona erer; birlik meclisi yeni birlik başkanını seçer (bu sürede birinci başkan vekili meclisi yönetir/vekâlet eder).',
        '5355 s. MİBK m. 8–9, 14'
      ),
      q(
        14,
        5,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu m. 13 uyarınca birlik encümeni olağan olarak en az hangi sıklıkta toplanır?',
        [
          'Yılda iki kez (Mayıs ve Kasım)',
          'Ayda en az bir kez',
          'Haftada en az iki kez',
          'Üç ayda bir kez',
          'İki yılda bir kez'
        ],
        1,
        '5393 sayılı Belediye Kanunu ve 5302 sayılı İl Özel İdaresi Kanunu’nda encümen haftada en az bir kez toplanırken, 5355 sayılı Mahalli İdare Birlikleri Kanunu m. 13’te birlik encümeninin **ayda en az bir kez** (tüzükle daha sık belirlenebilmek üzere) toplanması öngörülmüştür.',
        '5355 s. MİBK m. 13'
      ),
      q(
        14,
        6,
        'İleri',
        'Olay: (B) mahalli idare birliğinin encümen toplantısında birlik başkanı izinli olduğu için oturuma birlik genel sekreteri (veya birlik müdürü) başkanlık etmek istemiştir. Encümen üyelerinden biri bu duruma itiraz etmiştir.\n\n5355 sayılı Kanun m. 13–14 ve 5393 m. 33–35 (kıyasen) hükümleri birlikte değerlendirildiğinde birlik başkanının bulunmadığı encümen toplantısına kimin başkanlık etmesi gerekir?',
        [
          'Birlik genel sekreteri veya birlik müdürü doğal olarak encümene başkanlık eder.',
          'Encümenin en genç üyesi her zaman toplantıya başkanlık eder.',
          'Birlik başkanının katılamadığı durumda ilçe kaymakamı zorunlu olarak toplantıyı yönetir.',
          'Birlik başkanının bulunmadığı encümen toplantılarına birlik başkanının görevlendireceği encümen üyelerinden biri (meclis/encümen usulü gereği görevlendirilen üye) başkanlık eder; profesyonel yönetici (müdür/genel sekreter) encümen üyesi olmadıkça toplantıya başkanlık edemez.',
          'Birlik başkanı yoksa encümen hiçbir şekilde toplanamaz.'
        ],
        3,
        '5355 sayılı Kanun m. 12–13 uyarınca birlik encümeninin başkanı birlik başkanıdır; başkanın katılamadığı toplantılara 5393 sayılı Belediye Kanunu m. 33/35 kıyasen uygulanarak birlik başkanının görevlendireceği (encümen üyeleri arasından) bir üye başkanlık eder. Birlik müdürü/genel sekreteri idari personel olup encümen başkanı olamaz.',
        '5355 s. MİBK m. 12–13; 5393 s. Bel. K. m. 33–35'
      ),
      q(
        14,
        7,
        'İleri',
        'Olay: (M) bölgesel altyapı birliğinin meclisi olağan Kasım ayı toplantısında birlik bütçesini kabul etmiş, ardından birlik encümeni bütçede yer alan bir yatırım kalemini tek taraflı kararıyla iptal ederek tamamen farklı bir ilçeye yol yapım ihalesi açma kararı almıştır.\n\n5355 sayılı Kanun m. 10, 13 ve 14 uyarınca birlik encümeninin yetki sınırları bakımından bu işlemin hukuki durumu nedir?',
        [
          'Encümen, birlik meclisinin bütçe kararını değiştiremeyeceği ve yalnızca bütçe/kanun çerçevesinde yürütme, ihale ve ön inceleme görevlerini yerine getirebileceği için işlem yetki gaspı sebebiyle hukuka aykırıdır.',
          'Birlik encümeni birlik meclisinin üst organı olduğu için bütçeyi istediği gibi değiştirir.',
          'Encümen bu işlemi yapmadan önce yalnızca birlik müdüründen onay alsa geçerli olur.',
          'Yol yapım ihalesini her durumda birlik meclisi bizzat açık artırmayla yapmak zorundadır.',
          'Encümen kararı valiliğe gönderilirse otomatik olarak bütçe kanununun yerine geçer.'
        ],
        0,
        '5355 sayılı Kanun m. 10 ve 13 gereğince bütçe kabulü ve politika kararı birlik meclisinin münhasır görevidir. Birlik encümeni ise bütçeyi ve kesin hesabı inceleyip görüş bildirmek, kamulaştırma/ihale kararlarını yürütmek ve kanunla verilen encümen görevlerini yerine getirmekle sınırlı olup meclisin bütçe iradesini değiştiremez.',
        '5355 s. MİBK m. 10, 13'
      ),
      q(
        14,
        8,
        'İleri',
        'Olay: (Y) ilindeki bir katı atık birliğinin encümeni 5 üyeden (1 başkan + 4 seçilmiş üye) oluşmaktadır. Yapılan encümen toplantısına yalnızca başkan ve 1 seçilmiş üye (toplam 2 kişi) katılmış; bu iki kişi oylama yaparak bir taşınır satış ihalesini onaylamıştır.\n\n5355 sayılı Kanun m. 13 ve kıyasen 5393 m. 35 uyarınca encümen toplantı ve karar yeter sayısı dikkate alındığında bu kararın geçerliliği nedir?',
        [
          'Başkanın katıldığı her encümen toplantısı üye sayısına bakılmaksızın geçerlidir.',
          'Encümen kararları yalnızca tek bir imza ile (birlik başkanının onayıyla) alınabilir.',
          'Encümen üye tam sayısının (5) salt çoğunluğu (3 üye) ile toplanır ve katılanların salt çoğunluğu ile karar alır; 2 kişi ile toplanıldığından toplantı yeter sayısı oluşmamıştır ve karar yok/iptale tabidir.',
          '5 kişilik encümende toplantı yeter sayısı 4 olduğundan karar ancak 4 üye ile alınabilir.',
          'Encümen toplantı nisabı meclis kararına bağlıdır; meclis 2 kişi diyebilir.'
        ],
        2,
        '5355 sayılı Kanun’da özel hüküm bulunmayan encümen çalışma esaslarında kıyasen 5393 sayılı Belediye Kanunu m. 35 uygulanır: Encümen "üye tam sayısının salt çoğunluğu ile toplanır ve katılanların salt çoğunluğu ile karar verir." 5 üyeli encümende salt çoğunluk en az 3 üyedir; 2 üye ile toplanılamaz.',
        '5355 s. MİBK m. 13; 5393 s. Bel. K. m. 35'
      ),
      q(
        14,
        9,
        'İleri',
        'Olay: (S) belediyesinin meclis üyesi olan ancak belediye başkanı olmayan (D), üyesi oldukları "Bölgesel Turizm Birliği"nin meclisince "birlik başkanı" olarak seçilmiştir. Muhalefetten bir üye "Birlik başkanı mutlaka üye belediye başkanlarından biri olmak zorundadır, sıradan meclis üyesi birlik başkanı seçilemez" itirazını ileri sürmüştür.\n\n5355 sayılı Kanun m. 9/1 (Köylere Hizmet Götürme Birlikleri hariç genel birlikler) uyarınca bu itirazın hukuki durumu nedir?',
        [
          'İtiraz haklıdır; genel mahalli idare birliklerinde sadece büyükşehir belediye başkanları birlik başkanı olabilir.',
          'İtiraz haklıdır; birlik başkanı her yıl dönüşümlü olarak üye belediye başkanları arasından kura ile seçilir.',
          'İtiraz haklıdır; belediye meclis üyeleri hiçbir birlik organına başkan olamaz.',
          'İtiraz kısmen haklıdır; ancak encümen başkanı olabilir, meclise başkanlık edemez.',
          'İtiraz haksızdır; 5355 m. 9/1 uyarınca birlik meclisi birlik başkanını "kendi üyeleri arasından" gizli oyla seçer (m. 18’deki KHGB hariç birlik başkanının mutlaka belediye başkanı olması şartı yoktur).'
        ],
        4,
        '5355 sayılı Kanun m. 9/1’e göre (m. 18’deki Köylere Hizmet Götürme Birlikleri hariç) genel birliklerde birlik başkanı, birlik meclisi tarafından **kendi üyeleri arasından** seçilir. Belediye başkanları gibi birlik meclisinin seçilmiş diğer üyeleri de birlik başkanı seçilebilir.',
        '5355 s. MİBK m. 9/1, 18'
      ),
      q(
        14,
        10,
        'İleri',
        'Olay: (T) ilinde kurulu bir içme suyu birliğinin başkanı olan (H), birliğin stratejik yatırım sözleşmesini imzaladıktan sonra kendi belediyesindeki iş yoğunluğunu gerekçe göstererek birlik başkanlığı görevinin ve temsil yetkisinin tamamını süresiz olarak birliğin özel hukuk danışmanına devretmiştir.\n\n5355 sayılı Kanun m. 14 ve yetki devri ilkeleri ışığında bu işlem neden hukuka aykırıdır?',
        [
          'Birlik başkanı yetkisini yalnızca diğer üye belediyelerin muhasebe müdürlerine devredebilir.',
          'Birlik başkanı birliğin temsil ve yürütme organıdır; görevlerinin bir kısmını yazılı sınırları belirleyerek birlik personeline veya encümen/divan üyelerine kanuni çerçevede devredebilse de bütün yetkilerini özel hukuk danışmanına süresiz devredemez.',
          'Birlik başkanı hiçbir evrakı bizzat imzalayamaz, tüm imzaları encümen atar.',
          'Birlik danışmanına yetki devri yalnızca ilçe kaymakamı onaylarsa geçerli olur.',
          'Yetki devri için tüm üye belediye halklarının referandumda oy kullanması gerekir.'
        ],
        1,
        '5355 sayılı Kanun m. 14 uyarınca birlik başkanı birlik idaresinin başı ve hak/menfaatlerinin koruyucusudur; devredilmez nitelikteki temsil/siyasi organ yetkileri ile kamu personeli olmayan dış danışmanlara sınırsız ve süresiz yetki devri yapılamaz.',
        '5355 s. MİBK m. 14'
      ),
      q(
        14,
        11,
        'İleri',
        'Olay: Birlik meclisi, birlik başkanının hazırladığı yıllık faaliyet raporunu Mayıs ayı toplantısında görüşmüş ve üye tam sayısının dörtte üçünden fazla oyla (4/5 çoğunlukla) yetersiz bularak reddetmiştir. Bunun üzerine meclisteki muhalefet grubu, "5393 m. 26 gereği birlik başkanının da başkanlığı düştü" diyerek Danıştay’a başvurmuştur.\n\n5355 sayılı Kanun’daki birlik başkanının görevden düşme ve sorumluluk rejimi ile 5393 m. 26 karşılaştırıldığında hangisi doğrudur?',
        [
          'Birlik başkanı doğrudan halk oyuyla seçildiği için Danıştay kararıyla 5393 m. 26 uyarınca kesin düşer.',
          'Faaliyet raporu reddedilince birlik tüzel kişiliği kendiliğinden tasfiye olur.',
          'Faaliyet raporu reddedilirse birlik başkanı otomatik olarak görevden uzaklaştırılır ve yerine vali geçer.',
          'Birlik meclisi faaliyet raporunu reddedemez; yalnızca Sayıştay reddeder.',
          '5393 m. 26’daki faaliyet raporu yetersizliği üzerine Danıştay’a başvuru mekanizması belediye başkanına özgü yerel siyasi denetim aracıdır; birlik başkanı ise zaten birlik meclisi tarafından seçilir ve görev süresi m. 9 ile belirlenmiştir (yargısal/idari sorumluluk şartları ayrıdır).'
        ],
        4,
        'Belediye başkanının faaliyet raporunun 3/4 çoğunlukla yetersiz görülmesi üzerine Danıştay’ca düşürülmesi (5393 m. 26), doğrudan halk tarafından seçilen belediye başkanına özgü bir mekanizmadır. Birlik başkanı ise zaten meclis tarafından seçilir (ilk 2 yıl, sonra seçime kadar) ve 5355 m. 14’te sayılan kanuni görev/yetki sınırları içinde sorumludur.',
        '5355 s. MİBK m. 9, 14; 5393 s. Bel. K. m. 26'
      ),
      q(
        14,
        12,
        'İleri',
        'Olay: (P) birliği encümenine seçilen (E), encümende bir yıl boyunca görev yaptıktan sonra dönem başında yapılan yeni seçimde encümen üyeliğine yeniden aday olmak istemiştir. Bir başka üye, "Bir yıl encümen üyeliği yapan kişi bir sonraki yıl tekrar encümene seçilemez, rotasyon zorunludur" itirazında bulunmuştur.\n\n5355 sayılı Kanun m. 12 uyarınca encümen üyelerinin yeniden seçilebilme imkânı hakkında hangisi doğrudur?',
        [
          'Aynı üyenin üst üste iki kez encümene seçilmesi kanunen kesin yasaktır.',
          '5355 sayılı Kanun’da encümen üyelerinin yeniden seçilmesini yasaklayan bir hüküm bulunmadığından bir yıllık görev süresi biten üye birlik meclisince tekrar encümene seçilebilir.',
          'Yeniden seçilebilmek için yalnızca üye belediyelerin salt çoğunluğunun ön izni gerekir.',
          'Sadece doğal üyeler üst üste seçilebilir, seçilmiş üyeler yalnızca bir dönem görev yapabilir.',
          'Encümen üyeliğine arka arkaya en fazla üç kez seçilmek mümkündür.'
        ],
        1,
        '5355 sayılı Kanun m. 12’de encümen üyelerinin bir yıl için seçileceği belirtilmiş, ancak aynı kişilerin bir sonraki yıl yeniden seçilmesine engel herhangi bir sınırlama konulmamıştır. Tüzükle kanuna aykırı yasak konulmadıkça yeniden seçilmeleri mümkündür.',
        '5355 s. MİBK m. 12'
      ),
      q(
        14,
        13,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu m. 14’te sayılan birlik başkanının görev ve yetkileri arasında aşağıdakilerden hangisi yer almaz?',
        [
          'Birliği yönetmek ve birliğin hak ve menfaatlerini korumak',
          'Birliği resmi dairelerde, mahkemelerde ve üçüncü kişilere karşı temsil etmek veya vekil tayin etmek',
          'Birlik meclisine ve birlik encümenine başkanlık etmek',
          'Üye belediyelerin belediye meclislerini feshetmek ve belediye başkanlarına disiplin cezası vermek',
          'Birlik bütçesini uygulamak, birlik personelini atamak ve birlik gelirlerini takip etmek'
        ],
        3,
        'Birlik başkanı birliğin idari başı ve temsilcisidir; birlik meclisi ve encümenine başkanlık eder, bütçeyi uygular, personeli atar. Üye belediyelerin organları üzerinde herhangi bir hiyerarşik/vesayet yetkisi (meclis feshi veya başkan disiplini) bulunmamaktadır.',
        '5355 s. MİBK m. 14'
      ),
      q(
        14,
        14,
        'İleri',
        'Olay: (R) birliğinin bütçe tasarısı birlik başkanı tarafından hazırlanarak Kasım ayı olağan toplantısından önce birlik encümeninin görüşüne sunulmuştur. Encümen üyeleri bütçedeki bazı harcama kalemlerini beğenmeyerek bütçeyi tamamen reddetmiş ve "Encümen reddettiği için bütçe artık meclisin gündemine bile alınamaz" kararı vermiştir.\n\n5355 sayılı Kanun m. 13 ve kıyasen 5393 m. 34/62 uyarınca birlik encümeninin bütçe üzerindeki yetkisi nedir?',
        [
          'Encümenin bütçe üzerindeki görevi inceleyip görüş bildirmekten ibarettir; bütçeyi kabul veya reddederek meclise gitmesini engelleme yetkisi yoktur, bütçeyi kesin olarak kabul etme yetkisi birlik meclisine aittir.',
          'Encümen reddederse birlik o yıl hiç harcama yapamaz ve tasfiye edilir.',
          'Encümen bütçeyi meclis yerine kendisi doğrudan kesinleştirir.',
          'Bütçe encümence reddedildiğinde dosya doğrudan Sayıştay’a gönderilir.',
          'Birlik başkanı encümenin reddi üzerine bütçeyi ilçe kaymakamına onaylatarak uygular.'
        ],
        0,
        '5355 sayılı Kanun m. 13 ve kıyasen 5393 m. 34 ile 62 gereğince birlik encümeni bütçe ve kesin hesabı inceler ve görüşünü bildirir; ancak bütçe üzerinde kesin karar/onay organı birlik meclisidir. Encümen olumsuz görüş bildirse dahi bütçe birlik meclisinin önüne getirilmek zorundadır.',
        '5355 s. MİBK m. 10, 13; 5393 s. Bel. K. m. 34, 62'
      ),
      q(
        14,
        15,
        'İleri',
        'Olay: (G) birliğinin meclisi, ilk toplantısında gizli oyla birlik başkanını seçmek üzere oylama yapmıştır. 21 üyeli mecliste 1. ve 2. turlarda üye tam sayısının üçte iki çoğunluğu (14 oy) sağlanamamış; 3. turda ise üye tam sayısının salt çoğunluğu (11 oy) sağlanarak adaylardan biri 12 oyla seçilmiştir. Ancak kaybeden aday, "4. tur yapılmadan ve mutlak 2/3 olmadan seçilemez" diyerek itiraz etmiştir.\n\n5355 sayılı Kanun m. 9 ve kıyasen uygulanan meclis başkan/organ seçimi oylama turları (5393 m. 19, 45) uyarınca bu seçimin geçerliliği nedir?',
        [
          'Her turda mutlaka 2/3 çoğunluk şart olduğundan seçim geçersizdir.',
          'Birlik başkanı açık oyla seçilmediği için seçim iptal edilmelidir.',
          'Üye tam sayısının salt çoğunluğu 3. turda sağlandığından (12 oy ≥ 11 oy) seçim hukuka uygun şekilde tamamlanmıştır.',
          '4. turda en yaşlı üyenin otomatik seçilmesi gerekirdi.',
          'Seçim kurulu hâkimi oturumu yönetmediği için tüm turlar geçersizdir.'
        ],
        2,
        '5355 sayılı Kanun m. 9’da birlik başkanı ve başkanlık divanının gizli oyla seçileceği belirtilmiş, özel nisap/tur ayrıntılarında 5393 sayılı Kanun’daki gizli seçim usulüne (ilk 2 turda üye tam sayısının 2/3’ü, 3. turda üye tam sayısının salt çoğunluğu, gerekirse 4. turda en çok oy alan iki aday arasında nispi çoğunluk) paralel uygulama benimsenmiştir. 3. turda salt çoğunluk (12 ≥ 11) sağlandığından seçim geçerlidir.',
        '5355 s. MİBK m. 9–10; 5393 s. Bel. K. m. 19'
      ),
      q(
        14,
        16,
        'İleri',
        'Olay: (L) birliğinin encümeni, üye belediyelerin ortaklaşa kullanacağı bir makine parkı tesisinin yapım ihalesini onaylamış; aynı oturumda bir de birlik kadrosunda görev yapan mühendislerden birini disiplin suçu işlediği gerekçesiyle 657 sayılı Kanun’a göre memuriyetten çıkarma cezası ile cezalandırmıştır.\n\n5355 sayılı Kanun m. 13–14 ve 657 sayılı DMK birlikte değerlendirildiğinde birlik encümeninin bu iki kararının hukuki durumu nedir?',
        [
          'Her iki işlem de birlik encümeninin olağan görevleri arasındadır.',
          'İhale onayı/encümen komisyonu işlemi encümenin görev alanında olabilir; ancak devlet memurluğundan çıkarma cezası verme yetkisi 657 sayılı Kanun uyarınca Yüksek Disiplin Kuruluna ait olup birlik encümeninin böyle bir disiplin yetkisi yoktur.',
          'Encümen ihale yapamaz ama memuriyetten çıkarma cezasını doğrudan verebilir.',
          'Birlik personeli hiçbir disiplin kanununa tabi olmadığından her iki karar da yok hükmündedir.',
          'Memuriyetten çıkarma kararını yalnızca birlik meclisi salt çoğunlukla verebilir.'
        ],
        1,
        '5355 sayılı Kanun m. 13 uyarınca birlik encümeni bütçe/kesin hesap inceleme, kamulaştırma kararlarını alma ve kanunların öngördüğü ihale/ceza/yönetim kararlarını verme yetkisine sahiptir. Buna karşılık birliklerde çalışan devlet memurları hakkında 657 sayılı DMK m. 126 uyarınca "Devlet memurluğundan çıkarma" cezası ancak Yüksek Disiplin Kurulu kararıyla verilebilir.',
        '5355 s. MİBK m. 13, 17; 657 s. DMK m. 126'
      ),
      q(
        14,
        17,
        'İleri',
        'Olay: (F) ilindeki beş belediye tarafından kurulan "Jeotermal ve Isıtma Birliği"nde, birlik başkanı görev süresi içinde acil olmayan bir taşınmaz satışını birlik meclisi kararı olmadan doğrudan birlik encümeni kararıyla gerçekleştirmeye teşebbüs etmiştir.\n\n5355 sayılı Kanun ve kıyasen 5393 sayılı Kanun m. 18 uyarınca birlik taşınmazlarının satışı, kiralanması veya takası konusunda yetkili organ aşağıdakilerden hangisidir?',
        [
          'Birlik başkanı tek başına karar verebilir.',
          'Birlik encümeni tüm taşınmazları meclise sormadan satabilir.',
          'İl özel idaresi genel sekreteri onaylar ve satar.',
          'Taşınmaz alım-satımı, takası, tahsisi ve 3 yıldan uzun süreli kiralanması gibi mülkiyet/tasarruf kararlarını almak birlik meclisinin görevidir; encümen meclisin verdiği karar doğrultusunda yalnızca ihale/icra işlemlerini yürütür.',
          'Taşınmaz satışı için tüm ilçe halkının katılımıyla oylama yapılır.'
        ],
        3,
        '5393 sayılı Belediye Kanunu m. 18/e ve 34/g hükümlerinin 5355 m. 10–13 aracılığıyla kıyasen uygulanması uyarınca taşınmaz mal alımına, satımına, takasına, tahsisine ve belirli süreyi aşan kiralamalara karar vermek birlik meclisinin yetkisindedir; encümen ise meclis kararının ardından ihale işlemlerini icra eder.',
        '5355 s. MİBK m. 10, 13; 5393 s. Bel. K. m. 18, 34'
      ),
      q(
        14,
        18,
        'İleri',
        'Olay: 5355 sayılı Kanun m. 14 gereği birlik başkanına ödenebilecek aylık ödeneğin üst sınırı birlik tüzüğüyle belirlenmek istenmiştir. Birlik tüzüğüne "Birlik başkanına en yüksek devlet memuru maaşının iki katı tutarında ödenek verilir" maddesi konulmuştur.\n\n5355 sayılı Kanun m. 14/son uyarınca birlik başkanının alabileceği ödeneğin kanuni sınırı konusunda aşağıdakilerden hangisi doğrudur?',
        [
          '5355 m. 14 uyarınca birlik başkanına aylık brüt asgari ücret tutarını (veya kanundaki ilgili gösterge tavanını) aşmamak üzere tüzükle ödenek belirlenebilir; sınırsız yüksek ödenek verilemez (ayrıca kamu görevlisi olan başkanlar bakımından çift maaş/tavan sınırlamaları saklıdır).',
          'Birlik başkanının ödeneği büyükşehir belediye başkanının ödeneğinin üç katı olarak belirlenir.',
          'Birlik başkanına hiçbir ad altında ödenek veya huzur hakkı verilemez.',
          'Birlik başkanı maaşını TBMM üyelerinin maaşına endeksli olarak kendi kararıyla belirler.',
          'Tüzükte belirtilen her türlü ödenek tutarı kanunların üzerinde bağlayıcıdır.'
        ],
        0,
        '5355 sayılı Kanun m. 14 ve sonraki mevzuat değişiklikleri uyarınca birlik başkanına birlik bütçesinden ödenecek aylık ödenek (2013/6495 ve müteakip düzenlemelerle kanundaki üst gösterge/brüt asgari ücret tavanı çerçevesinde) kanuni üst sınırlara tabidir; tüzükle kanunun öngördüğü tavanı aşan bir ödenek belirlenemez.',
        '5355 s. MİBK m. 14'
      ),
      q(
        14,
        19,
        'İleri',
        'Olay: (V) ilindeki bir turizm birliğinin encümen toplantısında, encümen üyelerinden biri olan belediye meclis üyesi (K)’nın kendi belediyesinin encümende görüşülen bir ortak proje tahsisiyle doğrudan şahsi ticari ilişkisi bulunan şirkete ait ihale dosyası oylanmaktadır. (K) bu oylamaya katılıp oy vermiştir.\n\n5355 sayılı Kanun m. 10–13 ve 5393 m. 27/35’teki tarafsızlık ve katılma yasağı kuralları bakımından bu durumun sonucu nedir?',
        [
          'Encümende katılım yasağı yoktur; (K) kendi şirketi lehine oy verebilir.',
          'Yalnızca birlik başkanı şirket ortağıysa oy veremez; diğer encümen üyeleri serbesttir.',
          'Şirket anonim şirket olduğu için şahsi menfaat çatışması sayılmaz.',
          'Oylama gizli yapılmışsa kanuna aykırılık ortadan kalkar.',
          'Kendisi veya belirli dereceden yakınları ile şahsi/ticari menfaat bağı bulunan dosyaların görüşülmesine ve oylamasına üye katılamaz; katılması tarafsızlık ilkesine ve 5393 m. 27 kıyasen uygulanmasına aykırı olup encümen kararını sakatlar.'
        ],
        4,
        '5393 sayılı Kanun m. 27 (ve idare hukukunun genel tarafsızlık ilkesi) uyarınca belediye/birlik organı üyeleri münhasıran kendileriyle, ikinci dereceye kadar kan/kayın hısımlarıyla ve temsilcisi oldukları tüzel kişilerle ilgili kararların görüşülmesine ve oylamasına katılamazlar. Katılmaları durumunda alınan karar şekil ve sebep yönünden iptal sebebidir.',
        '5355 s. MİBK m. 10, 13; 5393 s. Bel. K. m. 27'
      ),
      q(
        14,
        20,
        'İleri',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu’ndaki "Birlik Encümeni" (m. 12–13) ile 5393 sayılı Kanun’daki "Belediye Encümeni" (m. 33–35) karşılaştırıldığında aşağıdaki farklardan hangisi doğrudur?',
        [
          'Belediye encümeninin tamamı halk tarafından seçilirken, birlik encümeninin tamamını vali atar.',
          'Birlik encümeninde mutlaka belediye mali hizmetler müdürü ve birim amirleri memur üye olarak yer alır.',
          'Belediye encümeninde atanmış birim amirleri (mali hizmetler müdürü vb.) de doğal/atanmış üye olarak bulunurken ve encümen haftada bir toplanırken; birlik encümeni yalnızca birlik başkanı ve birlik meclisince kendi üyeleri arasından seçilen (memur üye bulunmayan, toplam en fazla 7) üyelerden oluşur ve ayda en az bir kez toplanır.',
          'Belediye encümeninin görev süresi 1 yıl, birlik encümeninin görev süresi ise 5 yıldır.',
          'Birlik encümenine yalnızca köyler üye olabilir, belediyeler encümene giremez.'
        ],
        2,
        'Çok önemli bir Kaymakamlık karşılaştırma sorusu: Belediye encümeninde (5393 m. 33) seçilmiş üyeler yanında belediye başkanının atadığı birim amirleri (mali hizmetler müdürü vb.) de yer alır ve haftada en az bir kez toplanır. Buna karşılık 5355 m. 12–13 gereğince birlik encümeninde memur üye yoktur; yalnızca birlik başkanı ile meclisin kendi üyeleri arasından 1 yıllığına seçtiği üyelerden (toplam en fazla 7) oluşur ve ayda en az bir kez toplanır.',
        '5355 s. MİBK m. 12–13; 5393 s. Bel. K. m. 33–35'
      )
    ]
  }
];
