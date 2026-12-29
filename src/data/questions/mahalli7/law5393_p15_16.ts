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
) => qMahalliLaw('5393', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_5393_P15_16: AnayasaTestPack[] = [
  {
    id: 'kanun-5393-test-15',
    testNumber: 15,
    title: 'Test 15 · Meclis Kararlarının İadesi, İdari Yargı, Üyelik Sona Ermesi ve Meclis Feshi',
    articleRange: 'm. 23, m. 28–31',
    focusSummary:
      '5 günlük başkan iadesi, salt çoğunlukla ısrar, 7 günlük mülki amire gönderme, 10 günlük iptal davası, mazeretsiz devamsızlıkta üyelik düşmesi, başkan ve meclis üyeliği bağdaşmazlığı, meclis feshi.',
    durationMinutes: 25,
    questions: [
      q(
        15,
        1,
        'İleri',
        'Olay: (A) İlçe Belediye Meclisinin 5 Mayıs tarihinde kabul ettiği bir karar 6 Mayıs’ta belediye başkanına sunulmuştur. Belediye başkanı, kararı hukuka aykırı görerek 10 Mayıs’ta gerekçesiyle birlikte meclise iade etmiştir. Meclis sonraki birleşiminde 25 üyeli mecliste 14 kabul oyuyla kararında ısrar etmiştir.\n\n5393 sayılı Kanun m.23 uyarınca belediye başkanının bu kesinleşmiş karara karşı başvurabileceği yargı yolu ve süresi aşağıdakilerden hangisidir?',
        [
          'Başkan meclis kararını yeniden 5 gün içinde iade edebilir.',
          'Kararın kesinleşmesinden itibaren 60 gün içinde Danıştayda dava açabilir.',
          'Kesinleşen meclis kararına karşı belediye başkanı 10 gün içinde idari yargıya başvurabilir.',
          'Başkanın idari yargıya dava açma hakkı yoktur; yalnızca vali dava açabilir.',
          'Meclis kararı 14 oyla değil ancak 17 oyla ısrar edilirse kesinleşir.',
        ],
        2,
        '5393 sayılı Kanun m.23 uyarınca başkan 5 gün içinde hukuka aykırı gördüğü kararı iade edebilir; meclis üye tam sayısının salt çoğunluğuyla (25 üyede 13+) ısrar ederse karar kesinleşir ve başkan kesinleşen karara karşı 10 gün içinde idari yargıya başvurabilir.',
        '5393 s. K. m. 23'
      ),
      q(
        15,
        2,
        'İleri',
        'Olay: (K) İlçe Belediye Meclisinin kesinleşen imar kararı, belediye yazı işleri müdürlüğünce unutularak kaymakamlığa ancak kararın kesinleşmesinden 22 gün sonra gönderilmiştir.\n\n5393 sayılı Kanun m.23/4’e göre mülki idare amirine gönderilmeyen kesinleşmiş belediye meclisi kararlarının hukuki durumu nedir?',
        [
          'Karar mülki idare amirine 7 gün içinde gönderilmedikçe yürürlüğe giremez.',
          'Gönderilmemiş olsa bile ilân edildiği an yürürlüğe girer.',
          'Yalnızca mali işlere ilişkin kararların mülki amire gönderilmesi gerekir.',
          'Kaymakamlık yerine doğrudan Sayıştaya gönderilmesi yeterlidir.',
          'Meclis kararları gönderilmediğinde 15 gün içinde kendiliğinden iptal olur.',
        ],
        0,
        '5393 sayılı Kanun m.23/4 hükmüne göre kesinleşen meclis kararları en geç yedi gün içinde mahallin en büyük mülkî idare amirine gönderilir ve mülkî idare amirine gönderilmeyen kararlar yürürlüğe girmez.',
        '5393 s. K. m. 23'
      ),
      q(
        15,
        3,
        'İleri',
        '5393 sayılı Kanun m.23 kapsamında 2005 düzenlemesiyle kaldırılan "mülkî idare amirinin meclis kararlarını doğrudan iptal/onay yetkisi" karşısında bugün mülkî idare amirinin kesinleşen belediye meclisi kararları üzerindeki denetim yetkisi nasıl işlemektedir?',
        [
          'Mülkî idare amiri belediye meclisi kararlarını yerindelik yönünden inceleyerek doğrudan iptal edebilir.',
          'Vali hukuka aykırı gördüğü meclis kararlarını doğrudan yürütmeden kaldırır.',
          'Mülkî idare amiri hukuka aykırı gördüğü kararlar aleyhine yalnızca 60 gün içinde Danıştayda temyiz başvurusu yapabilir.',
          'Kaymakam veya vali, hukuka aykırı gördüğü kesinleşmiş meclis kararları aleyhine idari yargıda iptal davası açabilir (yürürlüğe girmeyi önleyici ön onay ya da tek taraflı bozma yetkisi yoktur).',
          'Mülkî idare amirleri hiçbir belediye meclisi kararına karşı yargı yoluna gidemez.',
        ],
        3,
        '5393 sayılı Kanun m.23 uyarınca (Anayasa Mahkemesi E.2007/48 sayılı kararı sonrası mülkî idare amirinin idari yargıya başvurabileceği yönündeki uygulama ve idari vesayet sınırları çerçevesinde) mülkî idare amirine kararın yürürlüğünü tek taraflı iptal yetkisi değil, hukuka aykırılık iddiasıyla idari yargıya dava açma imkânı tanınmıştır.',
        '5393 s. K. m. 23 · Anayasa m. 127'
      ),
      q(
        15,
        4,
        'İleri',
        'Olay: (M) Belediye Meclisi üyesi Bay (T), ilçe belediyesine karşı açılmış bir kamulaştırma bedel artırım davasında taşınmaz malikinin avukatı olarak belediye aleyhine vekâlet üstlenmiştir.\n\n5393 sayılı Kanun m.28’de düzenlenen "başkan ve meclis üyelerinin yükümlülükleri ve yasak hâlleri" dikkate alındığında bu durumun hukuki yaptırımı nedir?',
        [
          'Meclis üyeleri belediye ve bağlı kuruluşlarına karşı doğrudan veya dolaylı olarak taahhüt işine giremez, komisyonculuk ve temsilcilik yapamaz (bu yasağa aykırı hareket edenin meclis üyeliği düşürülür).',
          'Yalnızca başkanlar için yasak olup meclis üyeleri belediyeye karşı avukatlık ve müteahhitlik yapabilir.',
          'Bu durum yalnız huzur hakkı kesintisi gerektirir.',
          'Üyenin meclis üyeliği 5 yıl süreyle askıya alınır ancak düşürülmez.',
          'Söz konusu yasak yalnızca görevden ayrıldıktan sonraki 10 yıl içinde geçerlidir.',
        ],
        0,
        '5393 sayılı Kanun m.28 gereğince belediye başkanı görevi süresince ve sonrasında bir yıl süreyle, meclis üyeleri ise görevleri süresince ve görevlerinin sona ermesinden itibaren bir yıl süreyle belediye ve bağlı kuruluşlarına karşı doğrudan doğruya veya dolaylı olarak taahhüde giremez, komisyonculuk ve temsilcilik yapamazlar.',
        '5393 s. K. m. 28'
      ),
      q(
        15,
        5,
        'İleri',
        '5393 sayılı Kanun m.28 uyarınca belediye başkanlığı ve belediye meclisi üyeliği sona eren kişilerin, görevlerinin bitiminden sonra kendi belediyeleri ve bağlı kuruluşlarına karşı taahhüde girme, komisyonculuk ve temsilcilik yapma yasağı ne kadar süre daha devam eder?',
        [
          'Görev bittiği gün yasak tamamen kalkar.',
          '6 ay',
          '1 yıl (meclis üyeleri için bir yıl; belediye başkanları için iki yıl)',
          '3 yıl',
          '5 yıl',
        ],
        2,
        '5393 sayılı Kanun m.28’e göre belediye başkanı görevi süresince ve görevinin sona ermesinden itibaren iki yıl süreyle, meclis üyeleri ise görevleri süresince ve görevlerinin sona ermesinden itibaren bir yıl süreyle belediye ve bağlı kuruluşlarına karşı taahhüde giremez, komisyonculuk ve temsilcilik yapamaz.',
        '5393 s. K. m. 28'
      ),
      q(
        15,
        6,
        'İleri',
        'Olay: Bir belediye meclisi üyesi, mart, nisan ve mayıs aylarında düzenlenen olağan ve komisyon toplantılarından bir yıl içinde özürsüz olarak ardı ardına üç birleşim gününe katılmamış; diğer bir üye ise aynı bir yıl içinde yapılan toplam toplantıların yarısından fazlasına özürsüz katılmamıştır.\n\n5393 sayılı Kanun m.29 uyarınca devamsızlık nedeniyle meclis üyeliğinin düşürülmesine karar verecek yetkili organ aşağıdakilerden hangisidir?',
        [
          'Kaymakam veya vali',
          'Belediye encümeni',
          'Yüksek Seçim Kurulu',
          'Belediye başkanı tek başına',
          'Üyenin savunması alındıktan sonra üye tam sayısının salt çoğunluğuyla karar verecek olan belediye meclisi',
        ],
        4,
        '5393 sayılı Kanun m.29/2 uyarınca özürsüz veya izinsiz olarak arka arkaya üç birleşim günü veya bir yıl içinde yapılan toplantıların yarısına katılmayan üyenin üyeliğinin düşmesine, savunması alındıktan sonra üye tam sayısının salt çoğunluğuyla belediye meclisince karar verilir.',
        '5393 s. K. m. 29'
      ),
      q(
        15,
        7,
        'İleri',
        '5393 sayılı Kanun m.29/1 uyarınca meclis üyeliğinin "kendiliğinden (meclis veya başka bir kurul kararı gerekmeksizin)" veya "seçim kurulları / yargı kararı" ile sona erme hâlleri karşılaştırıldığında aşağıdakilerden hangisinde üyeliğin düşmesi için belediye meclisi kararına GEREK YOKTUR?',
        [
          'Özürsüz olarak ardı ardına üç birleşim toplantısına katılmama',
          'Bir yıl içinde yapılan toplantıların yarısına özürsüz katılmama',
          'Ölüm ve istifa hâli (istifa dilekçesinin belediye başkanlığına verilip başkanlıkça meclis bilgisine sunulması)',
          'Meclis çalışma düzenini sürekli bozduğu iddiasıyla disiplin cezası verilmesi',
          'İhtisas komisyonu raporuna şerh konulması',
        ],
        2,
        '5393 sayılı Kanun m.29/1 gereğince ölüm ve istifa hâlinde üyelik kendiliğinden sona erer (istifa dilekçesi başkanlığa verilir ve başkan tarafından meclisin bilgisine sunulur); ayrıca seçilme yeterliğinin kaybedilmesi Danıştayca karara bağlanır. Meclis kararı ise yalnızca devamsızlık hâlinde m.29/2’de aranır.',
        '5393 s. K. m. 29'
      ),
      q(
        15,
        8,
        'İleri',
        'Olay: Bir ilçe belediye meclisi üyesinin seçildikten sonra milletvekili seçilme yeterliliğini ortadan kaldıran kesinleşmiş bir suçtan hüküm giydiği tespit edilmiştir.\n\n5393 sayılı Kanun m.29/3 uyarınca seçilme yeterliliğini kaybeden belediye meclisi üyesinin üyeliğinin düşürülmesi usulü nasıl işler?',
        [
          'Belediye başkanı doğrudan yerine yedek üyeyi atar.',
          'Valinin bildirmesi üzerine Danıştay tarafından üyeliğin düşmesine karar verilir.',
          'İlçe seçim kurulu savunma alıp üyeliği düşürür.',
          'Belediye encümeni üçte iki oyla düşürür.',
          'Üye bir sonraki yerel seçime kadar görevde kalmaya devam eder.',
        ],
        1,
        '5393 sayılı Kanun m.29/3 gereğince belediye meclisi üyeliğine seçilme yeterliğini kaybedenlerin üyeliği, valinin bildirmesi üzerine Danıştay tarafından düşürülür.',
        '5393 s. K. m. 29/3'
      ),
      q(
        15,
        9,
        'İleri',
        'Olay: (D) Belediye Meclisi toplantısında alınan bir kararda, ilçenin mahalli müşterek ihtiyaçlarıyla hiçbir ilgisi bulunmayan dış politika ve uluslararası askerî konular hakkında siyasi bildiri yayımlanması kararlaştırılmıştır.\n\n5393 sayılı Kanun m.30 uyarınca belediye meclisinin feshi sürecinde bildirim ve karar makamları aşağıdakilerin hangisinde doğru eşleştirilmiştir?',
        [
          'İçişleri Bakanlığının bildirimi üzerine Danıştay kararı ile feshedilir.',
          'Valinin bildirimi üzerine Cumhurbaşkanı kararı ile feshedilir.',
          'Belediye başkanının talebi üzerine İdare Mahkemesi kararı ile feshedilir.',
          'Kaymakamın teklifi üzerine İl Genel Meclisi kararı ile feshedilir.',
          'Yüksek Seçim Kurulu kararı ile feshedilir.',
        ],
        0,
        '5393 sayılı Kanun m.30 uyarınca belediye meclisi kendisine kanunla verilen görevleri süresi içinde ihmal edip belediye işlerini sekteye uğratırsa veya belediyeye verilen görevlerle ilgisi olmayan siyasî konularda karar alırsa İçişleri Bakanlığının bildirimi üzerine Danıştayın kararı ile feshedilir.',
        '5393 s. K. m. 30'
      ),
      q(
        15,
        10,
        'İleri',
        '5393 sayılı Kanun m.30/2 uyarınca İçişleri Bakanlığı tarafından belediye meclisinin feshine dair bildirimin Danıştaya gönderilmesiyle birlikte, fesih davası sonuçlanıncaya kadar İçişleri Bakanlığının talep edebileceği geçici tedbir ve Danıştayın bu tedbir talebini karara bağlama süresi nedir?',
        [
          'Bakanlık meclis toplantılarının ertelenmesini isteyebilir; Danıştay bu hususu en geç bir ay içinde karara bağlar.',
          'Bakanlık doğrudan 1 yıl toplantı yasağı koyar, Danıştay onayı gerekmez.',
          'Danıştay tedbir talebini 6 ay içinde inceler.',
          'Tedbir kararı yalnız ilçe seçim kurulunca verilir.',
          'Meclisin feshi istemi varsa meclis kendiliğinden 2 yıl askıya alınır.',
        ],
        0,
        '5393 sayılı Kanun m.30/2’ye göre İçişleri Bakanlığı gerekli gördüğü takdirde meclisin feshine dair bildirim ile birlikte karar verilinceye kadar meclis toplantılarının ertelenmesini de isteyebilir ve Danıştay bu hususu en geç bir ay içinde karara bağlar.',
        '5393 s. K. m. 30'
      ),
      q(
        15,
        11,
        'İleri',
        '5393 sayılı Kanun m.30/son ve m.31 uyarınca feshedilen bir belediye meclisinin yerine yeni meclis üyeleri seçilinceye kadar, belediye meclisi ve belediye encümeni görevleri hangi organ tarafından yürütülür?',
        [
          'Kaymakam ve muhtarlardan oluşan geçici köy heyeti tarafından',
          'Feshedilen meclisin yerine yeni meclis seçilinceye kadar belediye encümeninin memur üyeleri tarafından belediye meclisi görevleri yürütülür.',
          'Valinin atayacağı üç belediye meclis adayı tarafından',
          'Büyükşehir belediye meclisinin tüm üyeleri tarafından',
          'Hiçbir belediye işlemi yapılamaz ve belediye kapatılır.',
        ],
        1,
        '5393 sayılı Kanun m.31 uyarınca Danıştay tarafından feshedilen meclisin veya boşalan meclis üyeliklerinin yedeklerle tamamlanamaması durumunda meclis yeniden oluşuncaya kadar meclis görevi belediye encümeninin memur üyeleri tarafından yürütülür (ayrıca meclisin görevden uzaklaştırıldığı dönemlerde de m.31 aynı kuralı öngörür).',
        '5393 s. K. m. 31'
      ),
      q(
        15,
        12,
        'Orta',
        '5393 sayılı Kanun m.29/4 uyarınca boşalan belediye meclisi üyeliklerinin doldurulması (yedek üyelerin çağrılması) sürecini yürüten yetkili makam aşağıdakilerden hangisidir?',
        [
          'Belediye başkanı, en fazla oy alan partinin ilk sıradaki yedeğini çağırır.',
          'Boşalan üyelikler için durum belediye başkanı tarafından seçim kuruluna ve ilgili siyasi partiye değil, seçim kurulu tutanağındaki sıraya göre doldurulmak üzere ilçe seçim kuruluna veya belediye başkanlığına bildirilir; sıradaki yedek üye belediye başkanlığınca göreve çağrılır.',
          'Kaymakam her boşalan koltuğa uygun gördüğü vatandaşı atar.',
          'İçişleri Bakanlığı 30 gün içinde yeniden ara seçim yapar.',
          'Boşalan meclis üyelikleri dönem sonuna kadar boş bırakılır.',
        ],
        1,
        '5393 sayılı Kanun m.29 ve 2972 sayılı Kanun uyarınca meclis üyeliğinin boşalması hâlinde sıradaki yedek üye belediye başkanlığınca göreve çağrılır (belediye başkanlığı boşalmasında yedeklik yoktur, m.45 usulü uygulanır).',
        '5393 s. K. m. 29 · 2972 s. K.'
      ),
      q(
        15,
        13,
        'İleri',
        'Olay: (P) İlçe Belediye Meclisinde yapılan oylamada reddedilmiş olan bir bütçe dışı harcama teklifi, aynı belediye başkanı tarafından sadece 10 gün sonra bir sonraki ayın meclis toplantısına yeniden sunulmak istenmektedir.\n\n5393 sayılı Kanun m.23 ve Meclis Çalışma Yönetmeliği uyarınca reddedilen teklifler ve iade edilen kararlar arasında nasıl bir fark vardır?',
        [
          'Başkan tarafından hukuka aykırı görülerek 5 gün içinde geri gönderilen kararlarda meclis üye tam sayısının salt çoğunluğuyla ısrar edebilir; ancak meclisçe usulüne uygun görüşülüp reddedilmiş olan tekliflerin belirli bir süre geçmeden/yeni gerekçe olmadan yeniden gündeme getirilmesi çalışma yönetmeliği kurallarına tabidir.',
          'Mecliste reddedilen her teklif 3 gün sonra zorla encümenden geçirilir.',
          'Belediye başkanı reddedilen meclis kararını tek imzayla kabul edilmiş sayabilir.',
          'Meclisin reddettiği bütçe teklifi ertesi gün yürürlüğe girer.',
          'Reddedilen kararlar için Danıştayda mecburi ısrar davası açılır.',
        ],
        0,
        '5393 m.23 iade prosedürü belediye meclisinin kabul ettiği bir kararı belediye başkanının 5 gün içinde geri göndermesidir; buna karşılık meclisin bizzat reddettiği teklifler meclis iradesiyle reddedilmiş olup Başkanın tek taraflı iadesine konu olmaz.',
        '5393 s. K. m. 23'
      ),
      q(
        15,
        14,
        'İleri',
        '5393 sayılı Kanun m.28’deki yasaklar kapsamında aşağıdakilerden hangisi belediye başkanı ve meclis üyelerinin görevleriyle bağdaşmayan veya kanunen yasaklanan davranışları arasında YER ALMAZ?',
        [
          'Belediye ve bağlı kuruluşlarına karşı doğrudan veya dolaylı olarak taahhüde girmek',
          'Belediyeye karşı açılmış bir tazminat davasında davacıya komisyonculuk veya aracılık yapmak',
          'Belediye meclisindeki bütçe müzakerelerinde belde halkının yararına ödenek artırımı önergesi vermek',
          'Görevden ayrıldıktan sonraki yasak süresi içinde belediye ihalesine taşeron olarak girmek',
          'Belediye meclisi üyeliği ile aynı belediyedeki daire müdürlüğü memurluğu görevini aynı anda yürütmek',
        ],
        2,
        'Bütçe görüşmelerinde belde menfaatine önerge vermek meclis üyeliğinin asli görevidir. Buna karşılık taahhüde girme/temsilcilik (m.28) ve aynı belediyede memuriyet ile meclis üyeliğini birlikte yürütme (2972 s. K.) yasaktır.',
        '5393 s. K. m. 28 · 2972 s. K.'
      ),
      q(
        15,
        15,
        'İleri',
        'Olay: (R) İlçe Belediye Meclisinin 20 asıl üyesi bulunmaktadır. Yedek üyelerin tamamı çağrıldığı hâlde meclis üyelerinin 12’sinin görevden ayrılması/düşmesi nedeniyle meclis üye sayısı 8’e inmiş ve toplantı yeter sayısı olan salt çoğunluğu (11) sağlayamaz duruma gelmiştir.\n\n5393 sayılı Kanun m.31 uyarınca meclis üye tam sayısının yarıdan aşağı düşmesi durumunda uygulanacak çözüm aşağıdakilerden hangisidir?',
        [
          'Kalan 8 üye salt çoğunluk aranmaksızın bütçeyi kabul eder.',
          'Belediye meclisi feshedilmeden ara seçim yapılması beklenir; ancak bu süre içinde meclisin görevleri encümenin memur üyeleri tarafından yürütülür.',
          'Kaymakam doğrudan 12 yeni meclis üyesi atar.',
          'Belediye tüzel kişiliği derhâl kapatılıp il özel idaresine devredilir.',
          'Belediye başkanı tek başına meclisin tüm yetkilerini devralır.',
        ],
        1,
        '5393 sayılı Kanun m.31 uyarınca meclisin feshedilmesi veya üyeliklerin yarıdan aşağı düşmesiyle yedeklerin de kalmaması hâlinde meclis yeniden oluşuncaya kadar meclis görevi belediye encümeninin memur üyeleri tarafından yürütülür (ayrıca 2972 sayılı Kanun kapsamında meclis seçiminin yenilenmesi/ara seçim usulü işler).',
        '5393 s. K. m. 31 · 2972 s. K. m. 29'
      ),
      q(
        15,
        16,
        'İleri',
        '5393 sayılı Kanun m.23/5 hükmüne göre kesinleşen belediye meclisi kararlarına karşı açılacak idari davalarda görevli ve yetkili yargı yeri belirlenirken aşağıdakilerden hangisi doğrudur?',
        [
          '2576 ve 2577 sayılı Kanunlar çerçevesinde kural olarak belediyenin bulunduğu yerdeki idare mahkemesi yetkilidir (ancak birden çok ili kapsayan düzenleyici işlemler gibi Danıştay Kanunu m.24 istisnaları saklıdır).',
          'Tüm belediye meclisi kararlarına karşı ilk derece mahkemesi olarak mutlaka Anayasa Mahkemesinde dava açılır.',
          'Yetkili yargı yeri asliye hukuk mahkemesidir.',
          'Meclis kararlarına karşı yalnızca Sayıştaya itiraz edilir.',
          'İptal davası açılabilmesi için önce Adalet Bakanlığından izin alınması gerekir.',
        ],
        0,
        'Kesinleşen belediye meclisi kararları idari işlem niteliğinde olduğundan 2576 ve 2577 sayılı Kanunlar uyarınca genel yetkili idare mahkemesinde iptal davasına konu edilir.',
        '5393 s. K. m. 23 · 2577 s. K.'
      ),
      q(
        15,
        17,
        'İleri',
        'Olay: Belediye meclisinin 1 Mart tarihli toplantısında 18 üye hazır bulunmuş ve bir imar planı tadilatı 10 kabul, 8 ret oyuyla kabul edilmiştir. Belediye başkanı 3 Mart’ta bu kararı gerekçeli olarak meclise iade etmiştir. 6 Nisan’daki toplantıya 20 üyeli meclisin tamamı katılmış ve oylamada yine 10 kabul, 10 ret oyu çıkmıştır (belediye başkanı da oylamada ret yönünde oy kullanmıştır).\n\n5393 sayılı Kanun m.23 uyarınca bu karar kesinleşmiş midir?',
        [
          'Evet; eşitlik hâlinde kabul edilmiş sayılır.',
          'Evet; ilk toplantıdaki 10 oy geçerlidir.',
          'Hayır; 20 üyeli mecliste iade edilen kararda ısrar için üye tam sayısının salt çoğunluğu olan en az 11 kabul oyu gerektiğinden ve ayrıca eşitlik hâlinde başkanın bulunduğu ret tarafı çoğunluk sayıldığından karar kesinleşmemiştir.',
          'Evet; kaymakamın ek oyuyla karar kesinleşir.',
          'Meclis iade kararını yalnızca ağustos ayında görüşebilir.',
        ],
        2,
        '5393 sayılı Kanun m.23 gereğince başkan tarafından geri gönderilen kararda ısrar edilebilmesi için "üye tam sayısının salt çoğunluğu" (20 üyede en az 11 kabul oyu) gerekir; burada hem 11 oy sağlanamamış hem de başkan ret tarafında kaldığı için eşitlikte başkanın tarafı üstün sayılmıştır.',
        '5393 s. K. m. 22–23'
      ),
      q(
        15,
        18,
        'Orta',
        '5393 sayılı Kanun m.29 kapsamında bir belediye meclisi üyesinin "özürsüz devamsızlık" gerekçesiyle üyeliğinin düşürülmesi sürecinde izlenmesi zorunlu usul güvencesi aşağıdakilerden hangisidir?',
        [
          'Üyeliğin düşürülmesine karar verilmeden önce ilgili üyenin savunmasının alınması zorunludur.',
          'Savunma alınmadan meclis başkanının sözlü açıklamasıyla üyelik düşer.',
          'Üyenin yalnızca partisinin il başkanından yazılı izin alınır.',
          'Devamsızlık nedeniyle düşürme kararına karşı hiçbir yargı merciine gidilemez.',
          'Karar yalnızca encümen tutanağıyla alınır.',
        ],
        0,
        '5393 sayılı Kanun m.29/2 açıkça "savunması alındıktan sonra" üye tam sayısının salt çoğunluğuyla belediye meclisince karar verileceğini hükme bağlayarak savunma hakkını şekil ve usul şartı kılmıştır.',
        '5393 s. K. m. 29/2'
      ),
      q(
        15,
        19,
        'İleri',
        '5393 sayılı Kanun m.30 uyarınca belediye meclisinin feshini gerektiren iki ana sebep aşağıdakilerin hangisinde eksiksiz verilmiştir?',
        [
          'Kendisine kanunla verilen görevleri süresi içinde yapmayı ihmal edip bu durumun belediyeye ait işleri sekteye veya gecikmeye uğratması; ya da belediyeye verilen görevlerle ilgisi olmayan siyasî konularda karar alması',
          'Belediye başkanının bütçe teklifini oylamadan iade etmesi veya ağustos ayında tatile çıkması',
          'Yalnızca ihtisas komisyonu raporlarını değiştirmesi',
          'Muhalefet üyelerinin toplantıda sözlü soru önergesi vermesi',
          'Belediye bütçesinin denk bağlanması',
        ],
        0,
        '5393 sayılı Kanun m.30 uyarınca fesih sebepleri (1) kanuni görevlerin ihmali nedeniyle belediye işlerinin sekteye veya gecikmeye uğratılması ve (2) belediyeye verilen görevlerle ilgisi olmayan siyasî konularda karar alınmasıdır.',
        '5393 s. K. m. 30'
      ),
      q(
        15,
        20,
        'İleri',
        'Olay: (B) Belediye Meclisi üyesinin devamsızlık nedeniyle üyeliğinin düşürülmesine belediye meclisince üye tam sayısının salt çoğunluğuyla karar verilmiştir. Üye bu işlemin hukuka aykırı olduğunu ve mazeret dilekçesinin dikkate alınmadığını ileri sürmektedir.\n\nBu meclis üyesinin başvurabileceği hukuki yol hangisidir?',
        [
          'Tebliğden itibaren genel idari dava açma süresi içinde idare mahkemesinde iptal davası açabilir (anayasal organlık sıfatının kaybı yargısal denetime tabidir).',
          'Belediye meclisi kararlarına karşı yalnızca Sayıştaya başvurabilir.',
          '1982 Anayasası gereğince meclis kararına karşı hiçbir dava açılamaz.',
          'Yalnızca Anayasa Mahkemesine bireysel başvuru yaparak doğrudan meclis kararını iptal ettirir.',
          'Yüksek Seçim Kuruluna 24 saat içinde itiraz etmezse hakkı tamamen yanar.',
        ],
        0,
        'Anayasa m.125 ve m.127/4 gereğince mahalli idarelerin seçilmiş organlarının organlık sıfatını kaybetmeleri konusundaki denetim yargı yoluyla olur; belediye meclisinin devamsızlık nedeniyle düşürme kararına karşı 2577 sayılı İYUK çerçevesinde idare mahkemesinde iptal davası açılır.',
        '5393 s. K. m. 29 · Anayasa m. 127/4'
      ),
    ],
  },
  {
    id: 'kanun-5393-test-16',
    testNumber: 16,
    title: 'Test 16 · Faaliyet Raporu Yetersizliği, Başkanlık Sıfatının Sona Ermesi ve Vekâlet',
    articleRange: 'm. 26, m. 44–47',
    focusSummary:
      'Faaliyet raporunda 3/4 yetersizlik nisabı ve Danıştay kararıyla düşme, belediye başkanlığının sona erme nedenleri, görevden uzaklaştırma/tutuklama/terör istisnası ve m.45 seçimi.',
    durationMinutes: 25,
    questions: [
      q(
        16,
        1,
        'İleri',
        'Olay: 32 üyeli (Y) İlçe Belediye Meclisinin nisan ayı oturumunda belediye başkanı bir önceki yıla ait faaliyet raporunu sunmuştur. Toplantıyı meclis birinci başkan vekili yönetmektedir. Yapılan oylamada 23 üye faaliyet raporunu yetersiz bulmuş, 9 üye yeterli yönde oy kullanmıştır.\n\n5393 sayılı Kanun m.26 uyarınca bu oylamanın hukuki sonucu aşağıdakilerden hangisidir?',
        [
          '23 oy üye tam sayısının salt çoğunluğunu geçtiği için yetersizlik kararı alınmış sayılır ve başkan düşer.',
          'Faaliyet raporunun yetersiz görülebilmesi için üye tam sayısının dörtte üç (3/4) çoğunluğu yani 32 üyede en az 24 oy gerektiğinden yetersizlik kararı oluşmamıştır.',
          'Başkan vekili kendi oyunu iki oy sayarak 24’e tamamlayabilir.',
          'Yetersizlik oylamasında toplantıya katılanların dörtte üçü yeterlidir.',
          'Faaliyet raporu oylamasının ardından dosya doğrudan Sayıştaya gönderilir.',
        ],
        1,
        '5393 sayılı Kanun m.26/4 uyarınca faaliyet raporundaki açıklamalar "meclis üye tam sayısının dörtte üç çoğunluğuyla" yeterli görülmezse yetersizlik kararı verilir. 32 üyeli mecliste 3/4 çoğunluk 24 oydur; 23 oyla yetersizlik kararı oluşmamıştır.',
        '5393 s. K. m. 26/4'
      ),
      q(
        16,
        2,
        'İleri',
        '5393 sayılı Kanun m.26 uyarınca meclis üye tam sayısının dörtte üç çoğunluğuyla faaliyet raporunu yetersiz bulduğu takdirde izlenen prosedürün doğru sıralaması aşağıdakilerden hangisidir?',
        [
          'Görüşme tutanakları meclis başkan vekilince mülki idare amirine gönderilir → Vali dosyayı gerekçeli görüşüyle birlikte Danıştaya gönderir → Yetersizlik kararı Danıştayca uygun görülürse belediye başkanı başkanlıktan düşer.',
          'Belediye meclisi başkanı doğrudan azleder → Yerine kaymakam atanır.',
          'Tutanaklar ilçe seçim kuruluna gönderilir → 15 gün içinde yeni seçim yapılır.',
          'Vali tutanakları inceleyip başkanı kesin olarak görevden alır.',
          'İçişleri Bakanı yetersizlik kararını onaylarsa belediye meclisi feshedilir.',
        ],
        0,
        '5393 sayılı Kanun m.26 gereğince yetersizlik kararıyla görüşme tutanakları meclis başkan vekili tarafından mahallin mülki idare amirine gönderilir; vali dosyayı gerekçeli görüşüyle birlikte Danıştaya sunar ve Danıştayca uygun görülmesi hâlinde belediye başkanı başkanlıktan düşer.',
        '5393 s. K. m. 26'
      ),
      q(
        16,
        3,
        'İleri',
        '5393 sayılı Kanun m.44 uyarınca belediye başkanlığının "kendiliğinden" sona erdiği hâller ile "Danıştay kararıyla" sona erdiği hâller karşılaştırıldığında, aşağıdakilerden hangisinde Danıştay kararı ile başkanlık sıfatına son verilir?',
        [
          'Ölüm ve istifa',
          'Mazeretsiz ve kesintisiz olarak yirmi günden fazla görevini terk etmesi ve bu durumun mahallin mülkî idare amirince tespit edilmesi; seçilme yeterliğini kaybetmesi; görevini sürdürmesine engel bir hastalık veya engellilik durumunun yetkili sağlık kuruluşu raporuyla belgelenmesi; meclisin feshine neden olan eylem ve işlemlere katılması',
          'Yalnızca yıllık izne ayrılması',
          'İl dışına 3 günlük resmî toplantıya gitmesi',
          'Belediye meclisince bir bütçe kaleminin reddedilmesi',
        ],
        1,
        '5393 sayılı Kanun m.44/2 uyarınca ölüm ve istifada başkanlık kendiliğinden sona erer; buna karşılık mazeretsiz 20 günden fazla görevi terk (mülki amir tespitiyle), seçilme yeterliği kaybı, görev yapmaya engel hastalık/engellilik ve meclis feshine neden olan eylemlere katılma hâllerinde İçişleri Bakanlığının başvurusu üzerine Danıştay kararıyla başkanlık sona erer.',
        '5393 s. K. m. 44'
      ),
      q(
        16,
        4,
        'İleri',
        'Olay: (H) İlçe Belediye Başkanı hakkında görevle ilgili bir ihale fesadı suçlamasıyla Cumhuriyet Başsavcılığı tarafından kovuşturma açılmış ve İçişleri Bakanı kesin hükme kadar geçici bir tedbir olarak başkanı görevden uzaklaştırmıştır.\n\n5393 sayılı Kanun m.47 ve 1982 Anayasası m.127/4 uyarınca İçişleri Bakanının uyguladığı bu geçici görevden uzaklaştırma tedbirinin en geç hangi aralıklarla gözden geçirilmesi kanunen zorunludur?',
        [
          'Her ay gözden geçirilmesi zorunludur.',
          'Görevden uzaklaştırma kararı iki ayda bir gözden geçirilir; devamında kamu yararı bulunmayan hâllerde karar kaldırılır.',
          'Altı ayda bir Danıştay tarafından gözden geçirilir.',
          'Görevden uzaklaştırma tedbiri yalnızca dönem sonuna kadar gözden geçirilmeden sürer.',
          'Her hafta kaymakamlıkça incelenir.',
        ],
        1,
        '5393 sayılı Kanun m.47/2 uyarınca görevden uzaklaştırma kararı iki ayda bir gözden geçirilir ve devamında kamu yararı bulunmadığı anlaşılan hâllerde kaldırılır.',
        '5393 s. K. m. 47 · Anayasa m. 127/4'
      ),
      q(
        16,
        5,
        'İleri',
        'Olay: Bir ilçe belediye başkanı geçici bir görevle il dışına çıktığında veya izin kullandığında görevine vekâlet edecek kişiyi nasıl belirler?\n\n5393 sayılı Kanun m.40 uyarınca belediye başkanının izin, hastalık veya başka bir sebeple görev başında bulunamadığı hâllerde başkan vekili görevlendirmesiyle ilgili doğru kural aşağıdakilerden hangisidir?',
        [
          'Belediye başkanı bu süre içinde kendisine vekâlet etmek üzere belediye meclisi üyeleri arasından birini başkan vekili olarak görevlendirir.',
          'Başkan izinliyken mutlaka ilçe kaymakamı başkan vekili olur.',
          'En kıdemli belediye müdürü otomatik olarak başkan vekili sayılır.',
          'Başkan vekilini her izin döneminde meclis gizli oyla seçer.',
          'Vali yardımcısı ilçe belediyesine vekâlet eder.',
        ],
        0,
        '5393 sayılı Kanun m.40 uyarınca belediye başkanı izin, hastalık veya başka bir sebeple görev başında bulunamadığı hâllerde, bu süre içinde kendisine vekâlet etmek üzere belediye meclisi üyeleri arasından birini başkan vekili olarak görevlendirir.',
        '5393 s. K. m. 40'
      ),
      q(
        16,
        6,
        'İleri',
        'Olay: (Z) İlçe Belediye Başkanı istifa etmiş ve belediye başkanlığı makamı boşalmıştır. Belediye meclisi 20 üyeden oluşmaktadır.\n\n5393 sayılı Kanun m.45 uyarınca belediye meclisinin yeni belediye başkanını seçme süreci ve turlardaki karar nisapları aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'İlk iki oylamada üye tam sayısının üçte iki çoğunluğu (14), üçüncü oylamada salt çoğunluk (11) aranır; üçüncü oylamada da salt çoğunluk sağlanamazsa en çok oy alan iki aday arasında yapılacak dördüncü oylamada en fazla oy alan aday başkan seçilir (eşitlikte ad çekilir).',
          'Tek turda basit çoğunlukla seçilir.',
          'İlk turda dörtte üç çoğunluk sağlanmazsa seçim yenilenir.',
          'Yeni başkanı kaymakam seçip meclise sunar.',
          'Mecliste açık el kaldırma usulüyle oylama yapılır.',
        ],
        0,
        '5393 sayılı Kanun m.45/1 uyarınca meclis 10 gün içinde toplanır ve gizli oyla seçim yapar: 1. ve 2. turlarda üye tam sayısının 2/3 çoğunluğu, 3. turda üye tam sayısının salt çoğunluğu aranır; 3. turda da sağlanamazsa en çok oy alan iki aday için 4. tur yapılır ve en çok oyu alan seçilir (eşitlik hâlinde ad çekilir).',
        '5393 s. K. m. 45'
      ),
      q(
        16,
        7,
        'İleri',
        '5393 sayılı Kanun m.45/2 (674 sayılı KHK ile eklenen ve kanunlaşan hüküm) uyarınca, belediye başkanının veya başkan vekilinin terör veya terör örgütlerine yardım ve yataklık suçları sebebiyle görevden uzaklaştırılması, tutuklanması ya da kamu hizmetinden yasaklanması hâlinde belediye başkanlığının doldurulma usulü nasıldır?',
        [
          'Diğer hâllerde olduğu gibi belediye meclisi kendi içinden başkan vekili seçer.',
          'Büyükşehir ve il belediyelerinde İçişleri Bakanı, diğer belediyelerde vali tarafından belediye başkanlığı veya başkan vekilliği için görevlendirme yapılır (görevlendirilecek kişi seçilme yeterliğine sahip olmalıdır).',
          'Yalnızca Yüksek Seçim Kurulu yeni başkan atar.',
          'İlçe belediye encümeni yeni başkanı kura ile belirler.',
          'Belediye tüzel kişiliği derhâl köy statüsüne dönüştürülür.',
        ],
        1,
        '5393 sayılı Kanun m.45/2 gereğince terör veya terör örgütlerine yardım ve yataklık suçları nedeniyle görevden uzaklaştırılan, tutuklanan ya da başkanlık sıfatı sona erenlerin yerine büyükşehir ve il belediyelerinde İçişleri Bakanı, diğer belediyelerde vali tarafından seçilme yeterliliğine sahip bir kişi görevlendirilir.',
        '5393 s. K. m. 45/2'
      ),
      q(
        16,
        8,
        'İleri',
        '5393 sayılı Kanun m.46 uyarınca belediye başkanlığının herhangi bir nedenle boşalması hâlinde yeni belediye başkanı veya başkan vekili seçilinceye kadar geçecek süreçte, başkanlık makamının boşalmasından itibaren seçim için meclisi on gün içinde toplantıya çağırmaya yetkili makam aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Büyükşehir ve il belediyelerinde vali, diğer belediyelerde kaymakam meclisin on gün içinde toplanmasını sağlar.',
          'Yalnızca en yaşlı meclis üyesi çağrı yapar.',
          'İçişleri Bakanı bizzat tüm belde belediye meclislerini toplar.',
          'İlçe seçim kurulu başkanı meclisi toplar.',
          'Belediye yazı işleri müdürü tek başına meclisi açar.',
        ],
        0,
        '5393 sayılı Kanun m.45/1 uyarınca belediye başkanlığının boşalması veya görevden uzaklaştırma/tutuklama hâlinde vali (büyükşehir/il) veya kaymakam (ilçe/belde) belediye meclisinin on gün içinde toplanmasını sağlar.',
        '5393 s. K. m. 45'
      ),
      q(
        16,
        9,
        'İleri',
        'Olay: Bir ilçe belediyesinde belediye başkanı görevden uzaklaştırılmış ancak terör suçu dışındaki bir zimmet iddiasıyla tutuklanmıştır. Meclis, yerine kendi üyeleri arasından bir "başkan vekili" seçmiştir. Üç ay sonra belediye başkanı hakkında beraat kararı verilerek tutukluluğu kalkmış ve İçişleri Bakanlığınca görevden uzaklaştırma tedbiri kaldırılmıştır.\n\n5393 sayılı Kanun m.45 ve m.47 ışığında ortaya çıkan hukuki sonuç nedir?',
        [
          'Seçilen başkan vekili dönem sonuna kadar kalır, eski başkan dönemez.',
          'Başkan vekili görevi, yalnızca belediye başkanının görevden uzaklaştırıldığı veya tutuklandığı geçici süreyle sınırlı olduğundan, tedbir kalkınca belediye başkanı görevine döner ve başkan vekilinin vekâlet görevi sona erer.',
          'Her iki isim eş başkan olarak göreve devam eder.',
          'Belediye meclisi yeni bir halk seçimi ister.',
          'Başkan vekili beraat eden başkan hakkında tekrar yetersizlik oylaması yapmak zorundadır.',
        ],
        1,
        '5393 sayılı Kanun m.45 ve m.47 uyarınca başkanın görevden uzaklaştırılması veya tutuklanması hâlinde geçici görev için yalnızca "başkan vekili" seçilir (boşalma hâlinde yeni başkan seçilir). Beraat/tedbirin kaldırılmasıyla uzaklaştırma kalktığında asıl başkan görevine iade edilir ve vekâlet biter.',
        '5393 s. K. m. 45, m. 47'
      ),
      q(
        16,
        10,
        'İleri',
        '5393 sayılı Kanun m.46/2 uyarınca belediye başkanlığı ile meclis üyeliğinin aynı anda boşalması (veya meclisin görev yapamaz hâle gelmesi nedeniyle başkan veya başkan vekili seçilememesi) hâlinde yeni başkan seçilinceye kadar geçici yönetim nasıl sağlanır?',
        [
          'Belediye meclisinin veya başkan vekilinin seçilememesi durumunda büyükşehir ve il belediyelerinde İçişleri Bakanı, diğer belediyelerde vali tarafından belediye başkanlığına veya vekilliğine görevlendirme yapılır.',
          'Belediyenin tüm hizmetleri kaymakamlık yazı işlerine devredilir ve belediye kapatılır.',
          'Cumhurbaşkanı tarafından doğrudan 5 yıllık yeni bir başkan atanır.',
          'İl genel meclisi başkanı belediyeye geçer.',
          'En yaşlı muhtar belediyeyi yönetir.',
        ],
        0,
        '5393 sayılı Kanun m.46 gereğince belediye başkanlığının boşalması ve meclis tarafından yeni belediye başkanı veya başkan vekili seçilememesi hâlinde yeni seçim yapılıncaya kadar büyükşehir/il belediyelerinde İçişleri Bakanı, diğer belediyelerde vali tarafından görevlendirme yapılır.',
        '5393 s. K. m. 46'
      ),
      q(
        16,
        11,
        'Orta',
        '5393 sayılı Kanun m.45 uyarınca belediye başkanı seçilen meclis üyesi veya görevlendirilen başkan vekilinin görev süresi ne kadardır?',
        [
          'Sadece bir yıl için seçilir.',
          'Yeni seçilen belediye başkanı yerine geçtiği başkanın kalan görev süresini tamamlar; başkan vekili ise yeni başkan seçilinceye veya görevden uzaklaştırılmış/tutuklu başkan görevine dönünceye kadar görev yapar.',
          'Seçildiği tarihten itibaren yeniden tam beş yıl görev yapar.',
          'Altı ayda bir güvenoyuna sunulur.',
          'Yalnızca bütçe yılı sonuna kadar görev yapar.',
        ],
        1,
        '5393 sayılı Kanun m.45 gereğince boşalma üzerine seçilen yeni belediye başkanı yerine seçildiği başkanın görev süresini tamamlar; görevden uzaklaştırma/tutukluluk hâlinde seçilen başkan vekili ise bu engel kalkıncaya veya yeni başkan seçilinceye kadar görev yapar.',
        '5393 s. K. m. 45'
      ),
      q(
        16,
        12,
        'İleri',
        '5393 sayılı Kanun m.41 ve m.42 uyarınca belediye başkanının hak ve yetkileri arasında yer alan "stratejik plan" ve "performans programı" hazırlama takvimiyle ilgili aşağıdaki bilgilerden hangisi doğrudur?',
        [
          'Belediye başkanı mahallî idareler genel seçimlerinden itibaren altı ay içinde kalkınma plânı ve programı ile varsa bölge plânına uygun olarak stratejik plân ve ilgili olduğu yıl başından önce de yıllık performans programı hazırlayıp belediye meclisine sunar.',
          'Stratejik plan hazırlama zorunluluğu yalnızca köy muhtarlıklarında vardır.',
          'Stratejik plan seçimden itibaren 3 yıl içinde hazırlanır.',
          'Nüfusu 50.000’in üzerindeki belediyelerde dahi stratejik plan aranmaz.',
          'Stratejik plan yalnızca belediye encümenince onaylanır, meclise sunulmaz.',
        ],
        0,
        '5393 sayılı Kanun m.41 uyarınca belediye başkanı, mahalli idareler genel seçimlerinden itibaren 6 ay içinde (nüfusu 50.000’in üzerindeki belediyeler için zorunlu) stratejik planı ve yıl başından önce yıllık performans programını hazırlayarak belediye meclisine sunar.',
        '5393 s. K. m. 41'
      ),
      q(
        16,
        13,
        'İleri',
        'Olay: (K) Belediye Başkanı, belediye meclisi toplantısında kendi dönemine ait yıllık faaliyet raporunun oylanması sırasında meclis kürsüsüne çıkarak oylamayı bizzat yönetmek istemiştir.\n\n5393 sayılı Kanun m.19/3 uyarınca yıllık faaliyet raporunun görüşülmesi sırasında meclise başkanlık etme kuralı nedir?',
        [
          'Belediye başkanı kendi faaliyet raporunun görüşülmesine katılabilir ancak oylamayı yönetebilir.',
          'Belediye başkanının yıllık faaliyet raporunu sunduğu ve raporun görüşüldüğü meclis toplantılarına meclis başkan vekili başkanlık eder.',
          'Toplantıya ilçe kaymakamı başkanlık eder.',
          'Toplantıyı belediye yazı işleri müdürü yönetir.',
          'Böyle bir toplantıda başkanlık divanı bulunmaz.',
        ],
        1,
        '5393 sayılı Kanun m.19/3 uyarınca yıllık faaliyet raporunun görüşüldüğü meclis toplantısı meclis başkan vekilinin başkanlığında yapılır; belediye başkanı kendi raporunun değerlendirilmesine başkanlık edemez.',
        '5393 s. K. m. 19/3'
      ),
      q(
        16,
        14,
        'İleri',
        '5393 sayılı Kanun m.44/1 kapsamında belediye başkanının mazeretsiz ve kesintisiz olarak görevini terk etmesi hâlinde başkanlığın sona ermesi için aranan asgari terk süresi kaç gündür?',
        [
          '5 gün',
          '10 gün',
          '15 gün',
          '20 günden fazla',
          '30 günden fazla',
        ],
        3,
        '5393 sayılı Kanun m.44/2 uyarınca mazeretsiz ve kesintisiz olarak yirmi günden fazla görevini terk etmesi ve bu durumun mahallin mülkî idare amirince tespit edilmesi hâlinde İçişleri Bakanlığının başvurusu üzerine Danıştay kararıyla belediye başkanlığı sıfatı sona erer (Not: 657 DMK’da memur için 10 gün iken belediye başkanı için 20 günden fazladır).',
        '5393 s. K. m. 44'
      ),
      q(
        16,
        15,
        'İleri',
        '5393 sayılı Kanun m.47 uyarınca görevden uzaklaştırılan belediye başkanının ödenek ve sosyal hakları bu tedbir süresince nasıl uygulanır?',
        [
          'Aylık ödeneğinin üçte ikisi ödenmeye devam eder ve sosyal hak ile yardımlardan yararlanmayı sürdürür; beraat etmesi hâlinde kesilen üçte birlik kısım geri ödenir.',
          'Görevden uzaklaştırma anından itibaren bütün maaş ve sağlık güvencesi tamamen kesilir.',
          'Ödeneğin tamamı kaymakama aktarılır.',
          'Yalnızca yüzde onu ödenir.',
          'Sosyal güvenlik primleri de durdurulur.',
        ],
        0,
        '5393 sayılı Kanun m.47/3 ve m.47/4 gereğince görevden uzaklaştırılan belediye başkanına bu süre içinde aylık ödeneğinin üçte ikisi ödenir ve sosyal haklardan yararlanmaya devam eder; soruşturma/kovuşturma beraat veya takipsizlikle sonuçlanırsa görevine iade edilip kesilen kısım ödenir.',
        '5393 s. K. m. 47'
      ),
      q(
        16,
        16,
        'İleri',
        'Olay: (M) İlçe Belediye Başkanı sağlık sorunları gerekçesiyle tam teşekküllü devlet hastanesinden "görevini sürekli olarak yerine getirmesine engel ağır hastalık" raporu almış, ancak görevinden istifa etmemiştir.\n\n5393 sayılı Kanun m.44 çerçevesinde bu durumda belediye başkanlığı sıfatı nasıl sona erer?',
        [
          'Sağlık raporu alınmasıyla başkaca hiçbir işleme gerek kalmadan aynı gün sona erer.',
          'İçişleri Bakanlığının başvurusu üzerine Danıştay kararı ile başkanlık sıfatı sona erdirilir.',
          'İl sağlık müdürü belediye başkanını görevden alır.',
          'Belediye encümeni üçte iki oyla başkanlığı düşürür.',
          'Kaymakam doktor raporunu onaylayarak başkanı görevden alır.',
        ],
        1,
        '5393 sayılı Kanun m.44/2-b uyarınca görevini sürdürmesine engel bir hastalık veya engellilik durumunun yetkili sağlık kuruluşu raporuyla belgelenmesi hâlinde İçişleri Bakanlığının başvurusu üzerine Danıştay kararı ile belediye başkanlığı sona erer.',
        '5393 s. K. m. 44'
      ),
      q(
        16,
        17,
        'İleri',
        '5393 sayılı Kanun m.26 kapsamında faaliyet raporu üzerinden Danıştayca yetersizlik kararı verilen belediye başkanının yerine gelecek yeni belediye başkanının belirlenmesinde aşağıdaki kurallardan hangisi doğrudur?',
        [
          'Yeni belediye başkanı aynı seçim usulüyle (5393 m.45 çerçevesinde belediye meclisince kendi üyeleri içinden gizli oyla) seçilir; bu seçime düşen belediye başkanı tekrar aday olamaz.',
          'Danıştayın düşürme kararı üzerine belediye meclisi de feshedilir ve halk yeniden sandığa gider.',
          'Yetersizlik nedeniyle düşen başkanın yerine mutlaka kaymakam asaleten belediye başkanı atanır.',
          'Düşen başkan iki gün sonra meclis oylamasına aday olarak yeniden girebilir.',
          'Encümen üyeleri aralarından bir memuru belediye başkanı seçer.',
        ],
        0,
        'Danıştayın faaliyet raporu yetersizliği nedeniyle düşürme kararı vermesiyle başkanlık makamı boşalmış olur ve m.45 uyarınca belediye meclisi 10 gün içinde kendi üyeleri arasından gizli oyla yeni belediye başkanı seçer.',
        '5393 s. K. m. 26, m. 45'
      ),
      q(
        16,
        18,
        'Orta',
        '5393 sayılı Kanun m.44 uyarınca belediye başkanlığının "istifa" yoluyla sona ermesi hâlinde geçerlilik şartı ve bildirim mercii aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Belediye başkanı istifa dilekçesini yazılı olarak valiliğe veya kaymakamlığa (mülki idare amirliğine) verir ve istifanın kabulü gerekmeksizin bildirimle hukuki sonuç doğurur (meclise/ilgili makamlara duyurulur).',
          'Başkanın istifasının geçerli olması için İçişleri Bakanlığının onay vermesi şarttır.',
          'İstifa dilekçesi yalnızca muhtarlar derneğine verilir.',
          'Belediye başkanının görev süresi boyunca istifa etmesi yasaktır.',
          'İstifa ancak noterden çekilen ihtarla 3 ay sonra yürürlüğe girer.',
        ],
        0,
        '5393 sayılı Kanun m.44/1 gereğince belediye başkanlığı ölüm ve istifa hâllerinde kendiliğinden sona erer; yazılı istifa mülki idare amirliğine/ilgili makama bildirilir.',
        '5393 s. K. m. 44'
      ),
      q(
        16,
        19,
        'İleri',
        '5393 sayılı Kanun m.39 uyarınca belediye başkanının aylık brüt ödeneğinin tespit ölçütü aşağıdakilerden hangisidir?',
        [
          'Belde nüfusu kademelerine göre kanunda belirlenen gösterge rakamlarının Devlet memurlarına uygulanan aylık katsayı ile çarpımı sonucu bulunur (büyükşehir ve diğer belediyelerde nüfus dilimlerine göre artar).',
          'Her belediye meclisi kendi başkanının maaşını hiçbir üst sınır olmaksızın belirler.',
          'Belediye başkanlarına maaş ödenmez, yalnız huzur hakkı verilir.',
          'Bütün belediye başkanları milletvekili maaşına eşit tek tip ödenek alır.',
          'Ödenek tutarını her yıl il encümeni serbestçe takdir eder.',
        ],
        0,
        '5393 sayılı Kanun m.39’da belediye başkanlarına nüfus dilimlerine göre (10.000’e kadar, 10.001–50.000, ..., 2.000.001’den fazla) sabit gösterge rakamlarının memur aylık katsayısıyla çarpılması suretiyle hesaplanan aylık brüt ödenek verilir.',
        '5393 s. K. m. 39'
      ),
      q(
        16,
        20,
        'İleri',
        'Olay: Bir ilçe belediye başkanı, belediye sınırları dışında bir başka büyükşehir belediyesiyle yaptığı kardeş şehir protokolü imza töreni için 6 gün süreyle yurt dışına çıkmıştır. Ancak bu yurt dışı çıkışından önce yerine belediye meclisi üyelerinden birini başkan vekili olarak görevlendirmemiştir.\n\n5393 sayılı Kanun m.40/2 uyarınca başkanın görev başında bulunmadığı hâllerde vekil bırakmaması durumunda belediye başkanlığı görevine kim vekâlet eder?',
        [
          'Belediye meclisi birinci başkan vekili, onun da bulunmaması hâlinde ikinci başkan vekili, o da yoksa en yaşlı meclis üyesi başkanlığa vekâlet eder.',
          'Belediye yazı işleri müdürü vekâlet eder.',
          'İlçe kaymakamı otomatik olarak başkan vekili olur.',
          'Belediye encümeninin en kıdemli memur üyesi vekâlet eder.',
          'İlçe seçim kurulu başkanı geçici vekil atar.',
        ],
        0,
        '5393 sayılı Kanun m.40/2 uyarınca belediye başkanının görev başında bulunamadığı ve başkan vekili görevlendirmediği hâllerde sırasıyla meclis birinci başkan vekili, onun da bulunmaması hâlinde ikinci başkan vekili, o da yoksa en yaşlı üye başkanlığa vekâlet eder.',
        '5393 s. K. m. 40'
      ),
    ],
  },
];
