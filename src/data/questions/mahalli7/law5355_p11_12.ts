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

export const LAW_5355_P11_12: AnayasaTestPack[] = [
  {
    id: 'kanun-5355-test-11',
    testNumber: 11,
    title: 'Test 11 · Birliklerin Kuruluşu, İzin Prosedürü ve Zorunlu Üyelik',
    articleRange: 'm. 1–4',
    focusSummary:
      'Mahalli idare birliklerinin anayasal dayanağı (Anayasa m. 127/6), kamu tüzel kişiliği kazanma anı, Cumhurbaşkanı izni şartı, ülke düzeyindeki birlikler, coğrafi/işlevsel kuruluş yasakları ve su-atıksu-katı atık projelerinde zorunlu katılma kararı.',
    durationMinutes: 25,
    questions: [
      q(
        11,
        1,
        'İleri',
        'Olay: (A) ilinde bulunan dört ilçe belediyesi ile il özel idaresi, ortak katı atık düzenli depolama tesisi kurmak ve işletmek üzere bir mahalli idare birliği oluşturmaya karar vermişlerdir. Kurucu meclislerin onayından ve valilikçe birlik tüzüğünün kesinleştirilmesinden hemen sonra, birlik başkanı seçerek bankadan kredi çekmeye teşebbüs etmişlerdir.\n\n5355 sayılı Mahalli İdare Birlikleri Kanunu m. 4 uyarınca birliğin kamu tüzel kişiliği kazanıp hukuki işlem yapabilir hâle gelmesi için eksik bırakılan zorunlu aşama aşağıdakilerden hangisidir?',
        [
          'Birlik tüzüğünün Danıştay Birinci Dairesince tescil edilmesi',
          'Birlik tüzüğünün kesinleşmesinden sonra Cumhurbaşkanının kuruluş izninin alınması',
          'İl genel meclisinin bütçe komisyonundan ayrıca yetki belgesi çıkarılması',
          'Sayıştay tarafından birlik kuruluş sermayesinin bloke edilmesi',
          'Belediye halklarının ayrı ayrı yerel referandumla onay vermesi'
        ],
        1,
        'Anayasa m. 127/6 ve 5355 sayılı Kanun m. 4 uyarınca mahalli idare birliği, birlik tüzüğünün kesinleşmesinden sonra Cumhurbaşkanının izni ile kurulur ve bu izinle birlikte kamu tüzel kişiliği kazanır. İzin çıkmadan önce birlik tüzel kişiliği doğmamış olduğundan borçlanma/kredi işlemi tesis edilemez.',
        '5355 s. MİBK m. 4; Anayasa m. 127/6'
      ),
      q(
        11,
        2,
        'İleri',
        'Olay: (B) belediyesi, görev alanına giren bir park ve bahçe düzenlemesi işini bizzat kendi kuracağı bir mahalli idare birliğine devretmek üzere yalnızca kendisinin tek üye olduğu bir "Kentsel Yeşillendirme Birliği" kurmak için tüzük hazırlamıştır. Öte yandan başka bir ilçede aynı su havzasını kullanan iki belediye, içme suyu dışında tüm sosyal yardım ve nikâh işlerini de kapsayacak genel yetkili bir birlik kurmak istemektedir.\n\n5355 sayılı Kanun m. 2–4 çerçevesinde bu iki girişimin hukuki geçerliliği hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Tek belediye kendi içinde dilediği sayıda mahalli idare birliği kurabilir.',
          'Birlikler yalnızca özel hukuk anonim şirketi şeklinde kurulabilir; kamu tüzel kişiliği alamazlar.',
          'Genel yetkili birlik kurulması zorunludur; belirli bir görev için ihtisas birliği kurulamaz.',
          'Mahalli idare birliği birden fazla mahalli idarenin belirli ortak görevlerini yerine getirmek üzere kurulur; tek mahalli idare kendi başına birlik kuramayacağı gibi birlikler sınırsız genel yetkili de olamazlar.',
          'İki belediye birleşirse yeni bir büyükşehir belediyesi kurma yetkisi doğrudan birlik meclisine geçer.'
        ],
        3,
        '5355 sayılı Kanun m. 3 uyarınca mahalli idare birliği, "birden fazla mahallî idarenin, yürütmekle görevli oldukları hizmetlerden bazılarını birlikte görmek üzere kendi aralarında kurdukları kamu tüzel kişisi" olarak tanımlanmıştır. Tek başına birlik kurulamayacağı gibi, mahalli idarenin tüm görevlerini devralan genel amaçlı bir üst yönetim de oluşturulamaz.',
        '5355 s. MİBK m. 3–4'
      ),
      q(
        11,
        3,
        'İleri',
        'Olay: (C) ilinde yer alan (K) ve (L) ilçelerindeki üç belediyenin, belediyelere ait itfaiye ve mezarlık hizmetlerini ortaklaştırmak yerine kendi aralarında mevcut bir "Su ve Atıksu Birliği"ne ek olarak yalnızca bu üç belediye arasında aynı amaçla ikinci bir "Su ve Kanalizasyon Birliği" kurma talebi valiliğe iletilmiştir. Aynı ilde halihazırda aynı coğrafyada faaliyet gösteren başka bir su birliği daha bulunmaktadır.\n\n5355 sayılı Kanun m. 4 kapsamında birlik kuruluşundaki kısıtlamalar dikkate alındığında bu talep nasıl değerlendirilmelidir?',
        [
          'Mahalli idarelerin özel kanunlarla kurulması gereken görev alanları dışında ve kuruluş amacına aykırı mükerrer/gereksiz birlik talepleri izin aşamasında reddedilebilir; özellikle ülke düzeyinde kurulan birlikler (TBB vb.) birden fazla kurulamaz ve büyükşehirlerde su-kanalizasyon hizmetleri münhasıran bağlı idarelere (2560 s. K.) aittir.',
          'Bir ilçede aynı konu ve aynı üyelerle yüzlerce ayrı birlik kurulması kanunen mecburidir.',
          'Su ve kanalizasyon hizmetleri için birlik kurma iznini valilik değil ilçe belediye başkanı verir.',
          'Aynı ilde büyükşehir belediyesi varsa bile ilçe belediyeleri kendi aralarında zorunlu su ve kanalizasyon birliği kurmak zorundadır.',
          'Mahalli idare birlikleri yalnızca köy tüzel kişiliklerinden oluşabilir; belediyeler birlik kuramaz.'
        ],
        0,
        '5355 sayılı Kanun m. 4 ve m. 20 çerçevesinde mahalli idarelerin kendi görev alanlarına giren ve kamu yararı ile hizmet etkinliği gerektiren ortak hizmetler için birlik kurmaları esastır; büyükşehirlerde su ve kanalizasyon yetkisi münhasıran 2560 sayılı Kanun’daki bağlı idarelere ait olduğundan ilçe belediyeleri bu alanda ayrı birlik kuramaz ve ülke düzeyinde de birden fazla birlik kurulamaz.',
        '5355 s. MİBK m. 4, 20; 5216 s. K. m. 7'
      ),
      q(
        11,
        4,
        'İleri',
        'Olay: (D) ve (E) belediyelerinin ortak sınırındaki dere havzasında ciddi çevre kirliliği oluşmuş, ancak (D) belediyesi maliyet gerekçesiyle mevcut "Havza Atıksu Arıtma Birliği"ne üye olmayı ısrarla reddetmiştir. Bölgedeki ekolojik dengenin bozulması üzerine konu merkezi idareye intikal etmiştir.\n\n5355 sayılı Kanun’un 4. maddesi uyarınca zorunlu birlik üyeliği konusunda uygulanabilecek mekanizma aşağıdakilerden hangisidir?',
        [
          'Valilik (D) belediyesinin meclisini derhal feshedip kayyum atayarak üyelik imzalatır.',
          'Birlik başkanı jandarma zoruyla (D) belediye başkanını birlik toplantısına getirir.',
          'Danıştay Birinci Dairesi re’sen (D) belediyesini birlik üyesi ilan eder.',
          'Çevre kirliliği olsa bile mahalli idarelerin yerel özerkliği gereği hiçbir projede birliğe katılma zorunluluğu getirilemez.',
          'Su, atıksu, katı atık ve benzeri altyapı hizmetleri ile çevre ve ekolojik dengenin korunmasına ilişkin projelerin zorunlu kılması hâlinde Cumhurbaşkanı kararıyla ilgili mahalli idarelerin bu amaçla kurulmuş birliklere katılmalarına karar verilebilir.'
        ],
        4,
        '5355 sayılı Kanun m. 4/3 açık hükmü uyarınca su, atıksu, katı atık ve benzeri altyapı hizmetleri ile çevre ve ekolojik dengenin korunmasına ilişkin projelerin zorunlu kılması durumunda, ilgili mahalli idarelerin bu amaçla kurulmuş birliklere katılmalarına Cumhurbaşkanı kararıyla karar verilebilir.',
        '5355 s. MİBK m. 4/3'
      ),
      q(
        11,
        5,
        'İleri',
        'Olay: (F) ilinde bulunan bir devlet üniversitesi ile (G) ilçe belediyesi ve (H) anonim şirketi bir araya gelerek 5355 sayılı Kanun kapsamında bir "Bölgesel Teknoloji ve Altyapı Birliği" kurmak istemektedirler.\n\n5355 sayılı Kanun’un 2 ve 3. maddeleri ışığında bu kuruluş girişimi neden mümkün değildir?',
        [
          'Üniversiteler birlik kurabilir ancak yalnızca vakıf şirketleriyle ortak olabilir.',
          '5355 sayılı Kanun yalnızca belediyeleri değil sadece il özel idarelerini kapsamaktadır.',
          '5355 sayılı Kanun kapsamındaki mahalli idare birliklerinin üyeleri yalnızca mahalli idarelerden (il özel idaresi, belediye ve köylerden) oluşabilir; üniversiteler (hizmet yerinden yönetim) ile özel hukuk şirketleri üye olamaz.',
          'Devlet üniversiteleri yalnızca büyükşehir belediyeleriyle birlik kurabilir, ilçe belediyeleriyle kuramaz.',
          'Birliğin kurulabilmesi için şirket sermayesinin en az %51’inin Hazineye ait olması gerekir.'
        ],
        2,
        '5355 sayılı Kanun m. 2 ve 3 uyarınca mahalli idare birliği yalnızca "mahallî idarelerin" (Anayasa m. 127’deki il özel idaresi, belediye ve köylerin) üye olabileceği kamu tüzel kişisidir. Merkezi idare taşra birimleri, üniversiteler (hizmet yönünden yerinden yönetim) veya ticaret şirketleri 5355 sayılı Kanun kapsamında birlik üyesi olamazlar (en fazla proje bazlı iş birliği yapabilirler).',
        '5355 s. MİBK m. 2–3; Anayasa m. 127'
      ),
      q(
        11,
        6,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu’nun 1 ve 2. maddelerine göre, aşağıdaki kurumlardan hangisi 5355 sayılı Kanun kapsamına doğrudan dâhil olan kurucu/üye mahalli idarelerden biri değildir?',
        [
          'Kalkınma ajansları ve devlet üniversiteleri',
          'İl özel idareleri',
          'Büyükşehir belediyeleri',
          'İl, ilçe ve belde belediyeleri',
          'Köyler'
        ],
        0,
        '5355 sayılı Kanun yalnızca mahalli idareleri (il özel idaresi, büyükşehir belediyesi dâhil belediyeler ve köyler) ve bunların kurduğu birlikleri kapsar. Kalkınma ajansları ve üniversiteler mahalli idare olmayıp birlik kurucusu/üyesi olamazlar.',
        '5355 s. MİBK m. 2–3'
      ),
      q(
        11,
        7,
        'İleri',
        'Olay: (X) ilindeki üç belediye ve iki köy, ortak bir turizm tanıtım birliği kurmak üzere aralarında protokol hazırlamışlardır. Ancak bir belediye başkanı "Cumhurbaşkanının kuruluş iznini beklemeden tüzel kişilik tescilimizi yapabiliriz, çünkü Anayasa’nın yerel özerklik ilkesi bunu gerektirir" görüşünü savunmaktadır.\n\nAnayasa m. 127/6 ve 5355 sayılı Kanun m. 4 karşısında bu görüşün hukuki geçersizliği nasıl açıklanır?',
        [
          'Anayasa mahalli idarelerin birlik kurmasını tamamen yasaklamıştır.',
          'Yerel yönetim birlikleri yalnızca TBMM kanunuyla kurulur; Cumhurbaşkanı izni gerekmez.',
          'Kuruluş izni yalnızca köyler için geçerlidir; belediyeler izinsiz birlik kurabilir.',
          'Birlik kurma iznini valilik verir; Cumhurbaşkanının hiçbir yetkisi yoktur.',
          'Anayasa m. 127/6 mahalli idarelerin belirli kamu hizmetlerinin görülmesi amacıyla kendi aralarında birlik kurmalarını açıkça "Cumhurbaşkanının izni" şartına bağlamıştır; 5355 m. 4 de bu anayasal emrin gereğidir.'
        ],
        4,
        'Anayasa’nın 127. maddesinin son fıkrasında (2017 anayasa değişikliğiyle "Bakanlar Kurulu" yerine "Cumhurbaşkanı" ibaresi getirilmiştir) "Mahallî idarelerin belirli kamu hizmetlerinin görülmesi amacı ile kendi aralarında Cumhurbaşkanının izni ile birlik kurmaları, görevleri, yetkileri, maliye ve kolluk işleri ve merkezi idare ile karşılıklı bağ ve ilgileri kanunla düzenlenir" hükmü yer alır.',
        'Anayasa m. 127/6; 5355 s. MİBK m. 4'
      ),
      q(
        11,
        8,
        'İleri',
        'Olay: (Y) ve (Z) illerine sınır olan iki ilçedeki belediyeler ve il özel idareleri, bölge içi ortak bir "Kültür ve Doğa Koruma Birliği" kurmaya karar vermişlerdir. Birlik birden fazla ildeki mahalli idareleri kapsadığına göre, kuruluş tüzüğünün onayı ve sonraki prosedür açısından hangisi doğrudur?',
        [
          'Sadece nüfusu büyük olan ilin valisi tek başına tüzüğü onaylar ve birlik kurulur.',
          'Her iki ilin belediye başkanları ortak imza atınca tüzük Cumhurbaşkanı iznine bile gerek kalmadan kesinleşir.',
          'Birlik birden fazla ildeki mahalli idarelerin katılımıyla kurulacağından tüzüğün kesinleşmesi için ilgili Bakanlığın (Çevre, Şehircilik ve İklim Değişikliği / yetkili bakanlık) onayı ve ardından kuruluş için Cumhurbaşkanının izni gerekir.',
          'Birden fazla ili kapsayan birliklerin kurulması 5355 sayılı Kanun’la tamamen yasaklanmıştır.',
          'Tüzük önce il genel meclislerinden geçer, ardından yalnızca Sayıştay Başkanlığınca onaylanır.'
        ],
        2,
        '5355 sayılı Kanun m. 5 uyarınca birlik tüzüğü, birliği kuracak mahalli idarelerin meclislerinde üye tam sayısının üçte iki çoğunluğuyla (köylerde ihtiyar meclisi kararıyla) kabul edildikten sonra aynı il içindeyse valinin, birden fazla ildeki mahalli idarelerin katılımı söz konusuysa ilgili bakanlığın onayıyla kesinleşir; akabinde m. 4 gereği Cumhurbaşkanı izniyle kurulur.',
        '5355 s. MİBK m. 4–5'
      ),
      q(
        11,
        9,
        'İleri',
        'Olay: (M) ilçesinde yeni bir Köylere Hizmet Götürme Birliği (KHGB) kurulması planlanmaktadır. İlçe merkezi ile köylerin katılım durumunu inceleyen kaymakam, ilçedeki belde belediyesinin de KHGB’ye üye yapılmak istendiğini görmüştür.\n\n5355 sayılı Kanun m. 18 çerçevesinde belde belediyesinin bu birliğe üye olabilmesi mümkün müdür?',
        [
          'Evet; ilçedeki bütün belde belediyeleri ve büyükşehir belediyesi KHGB’nin doğal üyesidir.',
          'Hayır; Köylere Hizmet Götürme Birliklerine yalnızca köyler (ve il özel idaresi/ilçe köyleri yapılandırması) katılabilir, belediyeler KHGB’ye üye olamaz.',
          'Evet; belediye meclisi salt çoğunlukla karar alırsa KHGB’ye tam üye olur.',
          'Hayır; ancak belde belediyesinin nüfusu 5.000’in üzerindeyse üye olabilir.',
          'Evet; yeter ki belde belediye başkanı birlik encümeni başkanlığını devralsın.'
        ],
        1,
        '5355 sayılı Kanun m. 18 uyarınca Köylere Hizmet Götürme Birlikleri, köylerin altyapı ve hizmet ihtiyaçlarını görmek üzere ilçelerde kaymakamın (merkezde valinin) başkanlığında il genel meclisi üyeleri ve köy muhtarlarından oluşan özel birliklerdir; belediyeler KHGB üyesi olamaz.',
        '5355 s. MİBK m. 18'
      ),
      q(
        11,
        10,
        'İleri',
        'Olay: (K) Büyükşehir Belediyesi ile kendisine komşu büyükşehir olmayan (L) İl Özel İdaresi, iki ili bağlayan bölgesel bir kırsal kalkınma ve çevre koruma projesi kapsamında ortak bir birlik kurmak için iradelerini açıklamışlardır. Hukuk müşaviri, büyükşehir belediyesi ile il özel idaresinin aynı birlik çatısı altında birleşip birleşemeyeceğini incelemektedir.\n\n5355 sayılı Kanun m. 2–4 ve Anayasa m. 127 uyarınca aşağıdaki değerlendirmelerden hangisi doğrudur?',
        [
          'Büyükşehir belediyeleri hiçbir mahalli idare birliğine kurucu veya üye olamaz.',
          'İl özel idareleri yalnızca kendi il sınırları içindeki köylerle birlik kurabilir, başka bir ilin belediyesiyle kuramaz.',
          'Farklı türdeki mahalli idarelerin (örneğin belediye ile il özel idaresi) aynı birlik altında toplanması yasaktır.',
          '5355 sayılı Kanun çerçevesinde belediyeler (büyükşehir dâhil), il özel idareleri ve köyler görev alanlarına giren ortak bir hizmeti yürütmek üzere tüzük ve Cumhurbaşkanı izni şartlarıyla aynı birlik içinde bir araya gelebilirler.',
          'Bu tür bir karma birlik yalnızca İçişleri Bakanının tek başına imzaladığı yönetmelikle tüzel kişilik kazanır.'
        ],
        3,
        '5355 sayılı Kanun m. 3 "birden fazla mahallî idarenin... kendi aralarında kurdukları kamu tüzel kişisi" diyerek aynı veya farklı türdeki mahalli idarelerin (belediye, büyükşehir belediyesi, il özel idaresi, köy) kanuni amaç doğrultusunda ve izin prosedürüyle ortak birlik kurabilmesine imkân tanır.',
        '5355 s. MİBK m. 2–4'
      ),
      q(
        11,
        11,
        'İleri',
        'Olay: 5355 sayılı Kanun m. 4/2 uyarınca kurucu mahalli idarelerden biri olan (S) belediyesinin meclisi, kendi zorunlu yerel hizmetlerinden olan "nikâh memurluğu ve şehir içi zabıta denetimi" yetkisinin tamamını kuracakları birliğe devretmek ve belediyenin zabıta birimini tamamen kapatmak üzere birlik tüzüğü hazırlamıştır.\n\n5355 sayılı Kanun ve yerel yönetimlerin görev devri sınırları dikkate alındığında bu tüzük düzenlemesi neden hukuka aykırıdır?',
        [
          'Belediyelerin kendi asli kolluk/zabıta ve evlendirme yetkilerini birliğe devretmeleri yasak değildir; ancak nüfus sınırı 100.000 olmalıdır.',
          'Birliğe yalnızca büyükşehir belediyelerinin zabıta yetkileri devredilebilir.',
          'Birlikler yalnızca mahalli idarelerin ortak altyapı, hizmet, tesis ve proje işbirliği için kurulur; belediyenin çekirdek kamu gücü ve asli idari zabıta fonksiyonunu ortadan kaldıracak şekilde tüzel kişilik devri yapılamaz.',
          'Zabıta yetkisi ancak Köylere Hizmet Götürme Birliklerine devredilebilir.',
          'Birlik tüzüğünün bu maddesi yalnızca ilçe seçim kurulunun izniyle geçerli hale gelir.'
        ],
        2,
        'Mahalli idare birlikleri, üye mahalli idarelerin tüm varlığını ve çekirdek kolluk/kayıt yetkilerini ikame eden bir üst yönetim değildir. Birlik, üye idarelerin kanunda öngörülen ve birlikte yürütülmesinde fayda bulunan belirli hizmetlerini görmek amacıyla kurulur; belediyenin kendi asli belediye zabıtası ve idari yetkilerini tümüyle devredip kendini tasfiye etmesi kanuna aykırıdır.',
        '5355 s. MİBK m. 3–4; 5393 s. Bel. K. m. 15, 51'
      ),
      q(
        11,
        12,
        'İleri',
        'Olay: (N) ilindeki beş belediyenin katılacağı bir "Bölgesel Enerji ve Altyapı Birliği" kuruluş sürecinde dört belediyenin meclisi birlik tüzüğünü üye tam sayısının üçte iki çoğunluğuyla kabul etmiş; ancak beşinci belediye olan (T) belediyesinin meclisinde yapılan oylamada tüzük üye tam sayısının yalnızca salt çoğunluğu ile kabul edilmiştir. (T) belediye başkanı "Salt çoğunluk yeterli" diyerek dosyayı valiliğe sunmuştur.\n\n5355 sayılı Kanun m. 5/1 uyarınca (T) belediyesinin karar nisabı açısından hukuki durum nedir?',
        [
          'Salt çoğunluk 5393 m. 22 gereği her konuda yeterlidir; (T) belediyesi de kurucu sayılır.',
          'Beş belediyeden dördü 2/3 sağladığı için beşincide basit çoğunluk yeterlidir.',
          'Birlik tüzüğünün kabulü için yalnızca belediye başkanlarının şahsi imzası yeterlidir, meclis oyu aranmaz.',
          'Cumhurbaşkanı izin verirse meclis karar nisabındaki eksiklik kendiliğinden ortadan kalkar.',
          '5355 m. 5/1 uyarınca birlik tüzüğünün birliği kuracak mahalli idare meclislerinde üye tam sayısının üçte iki çoğunluğuyla kabul edilmesi zorunludur; salt çoğunlukla kabul eden (T) belediyesi bakımından karar yeter sayısı sağlanmamıştır.'
        ],
        4,
        '5355 sayılı Kanun m. 5/1’de özel ve nitelikli bir karar yeter sayısı öngörülmüştür: "Birlik tüzüğü, birliği kuracak mahalli idarelerin meclislerinde üye tam sayısının üçte iki çoğunluğuyla kabul edildikten sonra..." Dolayısıyla 5393’teki olağan toplantı/karar nisabı burada uygulanmaz; 2/3 çoğunluk şarttır.',
        '5355 s. MİBK m. 5/1'
      ),
      q(
        11,
        13,
        'İleri',
        'Olay: Ülke düzeyinde tüm belediyeleri temsil etmek üzere kanunla öngörülmüş tek yapı olan Türkiye Belediyeler Birliği (TBB) ile bölgesel bir turizm birliğinin kuruluş rejimleri karşılaştırılmaktadır.\n\n5355 sayılı Kanun m. 20 ve m. 4 birlikte değerlendirildiğinde TBB ve İl Özel İdareleri Birliği gibi ülke düzeyi birlikler hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Ülke düzeyinde mahalli idareleri temsil etmek üzere tek bir birlik kurulabilir; kuruluşta tüzük kabulü ve diğer birliklerle aynı zorunlu izin yerine kanunun (m. 20) özel düzenlemesi geçerlidir ve tüm belediyeler TBB’nin doğal üyesidir.',
          'Türkiye’de her coğrafi bölgede birer tane olmak üzere yedi ayrı Türkiye Belediyeler Birliği kurulabilir.',
          'Büyükşehir belediyeleri TBB’ye üye olamazlar, yalnızca belde belediyeleri üye olur.',
          'Türkiye Belediyeler Birliği her yıl belediye başkanları değil valiler tarafından yönetilir.',
          'TBB’ye üyelik isteğe bağlıdır; ayrılan belediye İller Bankası payını iki katına çıkarır.'
        ],
        0,
        '5355 sayılı Kanun m. 20 uyarınca ülke düzeyinde mahalli idarelerin menfaatlerini korumak, gelişmelerine yardımcı olmak, eğitim/danışmanlık sağlamak üzere il özel idareleri ve belediyeler için ülke düzeyinde yalnızca birer birlik kurulabilir; bütün belediyeler Türkiye Belediyeler Birliğinin doğal üyesidir.',
        '5355 s. MİBK m. 20'
      ),
      q(
        11,
        14,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu’na göre aşağıdakilerden hangisi mahalli idare birliklerinin hukuki statüsü ve yetkileriyle ilgili yanlış bir ifadedir?',
        [
          'Birlikler kamu tüzel kişiliğine sahiptir.',
          'Birliklerin kendi organları (birlik meclisi, birlik encümeni ve birlik başkanı) bulunur.',
          'Birlikler Cumhurbaşkanının izni ile kurulur ve tüzel kişilik kazanırlar.',
          'Birlikler, üye mahalli idarelerin belediye başkanlarını veya muhtarlarını görevden alma yetkisine sahiptir.',
          'Katı atık ve atıksu gibi zorunlu çevre projelerinde Cumhurbaşkanı kararıyla birliklere zorunlu katılım sağlanabilir.'
        ],
        3,
        'Mahalli idare birlikleri, üye belediyeler veya köyler üzerinde hiyerarşik ya da vesayet makamına sahip bir üst merci değildir; üye belediye başkanlarını ya da köy muhtarlarını görevden alma yetkileri bulunmaz. Birlikler üye idarelerin belirli ortak hizmetlerini görmek için kurulmuş işbirliği örgütleridir.',
        '5355 s. MİBK m. 3–4, 7–14'
      ),
      q(
        11,
        15,
        'İleri',
        'Olay: (R) köyü ihtiyar meclisi, (S) ilçesindeki diğer 12 köyle birlikte "Tarımsal Sulama ve Gölet İşletme Birliği" (normal 5355 birliği) kurmak üzere karar almıştır. Ancak kaymakam, köy derneğinin toplanıp oylama yapmadığını ileri sürerek ihtiyar meclisinin aldığı kararın geçersiz olduğunu söylemiştir.\n\n5355 sayılı Kanun m. 5/1’in son cümlesi uyarınca köylerin mahalli idare birliği kuruculuğunda yetkili köy organı aşağıdakilerden hangisidir?',
        [
          'Yalnızca köy muhtarının şahsi kararı',
          'Köy ihtiyar meclisinin kararı',
          'Köy korucuları kurulu',
          'İlçe belediye meclisi',
          'Köydeki yaşlılar heyeti'
        ],
        1,
        '5355 sayılı Kanun m. 5/1’de birlik tüzüğünün kabul usulü düzenlenirken belediyeler ve il özel idareleri için "meclislerinde üye tam sayısının üçte iki çoğunluğu", köyler için ise "köy ihtiyar meclisinin kararı" esas alınmıştır. Dolayısıyla köy derneğinin toplanmaması kuruluş kararını sakatlamaz.',
        '5355 s. MİBK m. 5/1'
      ),
      q(
        11,
        16,
        'İleri',
        'Olay: 5355 sayılı Kanun m. 4/3 kapsamında Cumhurbaşkanı kararıyla bir "Katı Atık Yönetim Birliği"ne zorunlu olarak üye yapılan (P) belediyesi, aradan 2 yıl geçtikten sonra kendi meclisinde üye tam sayısının üçte iki çoğunluğuyla "birlikten ayrılma" kararı almıştır.\n\n5355 sayılı Kanun m. 4 ve m. 6 birlikte değerlendirildiğinde zorunlu üye yapılan (P) belediyesinin bu ayrılma kararı hakkında hangisi doğrudur?',
        [
          'Meclis kararı aldığı gün ayrılma kesinleşir ve birlikten hemen çıkar.',
          'Mali yıl sonu gelince hiçbir izne gerek olmadan otomatik olarak birlikten ayrılır.',
          'Yalnızca birlik meclisi salt çoğunlukla izin verirse ayrılabilir.',
          'Zorunlu üyelik sadece 1 yıl sürdüğü için 2. yılın sonunda serbestçe ayrılır.',
          'Cumhurbaşkanı kararıyla zorunlu olarak birliğe katılmasına karar verilen mahalli idarelerin birlikten ayrılması da kendi tek taraflı meclis kararıyla gerçekleşmez; aynı makamın (Cumhurbaşkanı) iznine/kararına tabidir.'
        ],
        4,
        '5355 sayılı Kanun m. 6/2’ye göre isteğe bağlı kurulmuş birliklerden ayrılma ilgili mahalli idare meclisinin kararıyla ve mali yıl sonundan geçerli olurken; 4. maddenin üçüncü fıkrası uyarınca "zorunlu olarak katılınan birliklerden ayrılma da Cumhurbaşkanının iznine bağlıdır" (yetkide ve usulde paralellik gereği).',
        '5355 s. MİBK m. 4/3, 6/2'
      ),
      q(
        11,
        17,
        'İleri',
        'Olay: (H) ilinde bulunan dört belediyenin ortaklaşa kurduğu "Doğalgaz Dağıtım ve Altyapı Birliği" hakkında, kuruluş kararından 6 ay sonra Danıştay’da iptal davası açılmıştır. Davacı, kurucu belediyelerden ikisinin meclisinde birlik tüzüğünün üye tam sayısının 2/3 çoğunluğu sağlanmadan yalnızca katılanların çoğunluğuyla geçtiğini, buna rağmen valinin tüzüğü onaylayıp Cumhurbaşkanından kuruluş izni alındığını belgelemiştir.\n\nİdare hukukunun "zincir işlem / ön karar" ve 5355 m. 4–5 çerçevesinde bu davanın sonucu nasıl olmalıdır?',
        [
          'Kuruluş izninin dayanağı olan meclis kararlarında kanunun aradığı zorunlu 2/3 nitelikli çoğunluk gerçekleşmediğinden kuruluş zincirindeki bu ağır usul/yetki sakatlığı birlik kuruluş işleminin iptalini gerektirir.',
          'Cumhurbaşkanı izni çıktıktan sonra meclis kararlarındaki hiçbir hukuka aykırılık incelenemez.',
          'Davacı yalnızca tüzük onayından sonra 24 saat içinde itiraz edebilirdi, dava reddedilir.',
          'Dört belediyeden ikisinde 2/3 sağlanması bütün birlik kuruluşunu kurtarmaya yeterlidir.',
          'Valilik onayı tüzükteki nisap eksikliğini her zaman hukuken iyileştirir.'
        ],
        0,
        '5355 sayılı Kanun m. 4 ve 5’te kurucu mahalli idare meclislerinin 2/3 çoğunlukla tüzüğü kabul etmesi, mülki onay ve ardından Cumhurbaşkanı kuruluş izninin zorunlu kanuni ön şartıdır. Kurucu iradenin kanuni yeter sayı olmadan oluşması sonraki onay ve kuruluş işlemlerini de sakatlar ve yargısal iptal sebebi doğurur.',
        '5355 s. MİBK m. 4–5; 2577 s. İYUK m. 2'
      ),
      q(
        11,
        18,
        'İleri',
        'Olay: (G) ilçesinde 6360 sayılı Kanun yürürlüğe girmeden önce 25 köy ve il özel idaresinin katılımıyla kurulmuş bir Köylere Hizmet Götürme Birliği faaliyet gösteriyordu. (G) ilçesinin bulunduğu il 6360 sayılı Kanun’la büyükşehir belediyesi kapsamına alınınca tüm köylerin ve il özel idaresinin tüzel kişiliği sona ermiştir.\n\n5355 sayılı Kanun ve 6360 sayılı Kanun Geçici m. 1 çerçevesinde bu KHGB’nin hukuki akıbeti nedir?',
        [
          'KHGB büyükşehir sınırları içinde belediye başkanı başkanlığında devam eder.',
          'KHGB’ye artık yalnızca büyükşehirdeki mahalle muhtarları tam üye olur.',
          'Üyeleri olan köylerin ve il özel idaresinin tüzel kişiliği kalktığından büyükşehir ilindeki KHGB’nin de tüzel kişiliği sona erer; taşınır/taşınmaz malları, alacak ve borçları Devir, Tasfiye ve Paylaştırma Komisyonunca tasfiye ve devredilir.',
          'KHGB tüm malvarlığıyla doğrudan ilçe kaymakamının şahsi vakfına dönüştürülür.',
          '6360 sayılı Kanun KHGB’leri etkilemez; 30 büyükşehirde hâlen faaldirler.'
        ],
        2,
        '6360 sayılı Kanun m. 1 ve Geçici m. 1 uyarınca büyükşehir olan illerde il özel idaresi ve köylerin tüzel kişiliği kaldırıldığı için bu birimlerden oluşan Köylere Hizmet Götürme Birliklerinin de hukuki varlığı/tüzel kişiliği sona ermiş; malvarlığı, alacak/borç ve personeli valilikteki Devir, Tasfiye ve Paylaştırma Komisyonu aracılığıyla ilgili kamu idarelerine devredilmiştir.',
        '5355 s. MİBK m. 18; 6360 s. K. m. 1, Geçici m. 1'
      ),
      q(
        11,
        19,
        'İleri',
        'Olay: (V) belediyesi, görev alanı içinde kalan kentsel dönüşüm ve otopark işletmeciliği amacıyla mevcut bir mahalli idare birliğine üye olmak yerine özel hukuk hükümlerine tabi bir anonim şirket kurmayı tercih etmiştir. Bir başka belediye ise iki komşu belediyeyle 5355 sayılı Kanun’a göre birlik kurmayı seçmiştir.\n\n5355 sayılı Kanun kapsamındaki "mahalli idare birliği" ile 5393 m. 70’teki "belediye şirketi" arasındaki en temel hukuki fark aşağıdakilerden hangisidir?',
        [
          'Belediye şirketi Cumhurbaşkanı izni olmadan kurulamaz; mahalli idare birliğini ise yalnızca belediye başkanı kurar.',
          'Her ikisi de aynı şekilde Sayıştay denetimi dışında özel şirket statüsündedir.',
          'Mahalli idare birliği yalnızca kâr dağıtmak amacıyla, belediye şirketi ise kamu gücü kullanmak için kurulur.',
          'Mahalli idare birliği Anayasa m. 127’ye dayalı bir "kamu tüzel kişisi" olup idari işlem/kamulaştırma/bütçe rejimine tabidir; belediye şirketi ise Türk Ticaret Kanunu’na tabi bir "özel hukuk tüzel kişisi"dir.',
          'Belediye şirketleri Anayasa m. 127 anlamında dördüncü mahalli idare türüdür.'
        ],
        3,
        '5355 sayılı Kanun’a göre kurulan birlik, ayrı bir kamu tüzel kişisi ve mahalli idare kuruluşudur; idari sözleşmeler, bütçe ve idare hukuku rejimine tabidir. 5393 m. 70 kapsamında belediyenin kurduğu veya ortak olduğu şirketler ise TTK’ya tabi özel hukuk sermaye şirketleridir (belediye iştiraki kurulması da Cumhurbaşkanı iznine tabi olsa da hukuki niteliği özel hukuk tüzel kişiliğidir).',
        '5355 s. MİBK m. 3–4; 5393 s. Bel. K. m. 70'
      ),
      q(
        11,
        20,
        'İleri',
        'Olay: (T) ilindeki dört ilçe belediyesi ve bir belde belediyesi kendi aralarında "Bölgesel Mezbahalar ve Canlı Hayvan Pazarı Birliği" kurmak üzere harekete geçmiştir. 5355 sayılı Kanun’un 1–4. maddeleri incelenirken birlik kuruluşunda "tüzel kişiliğin başlangıç anı" tartışılmıştır.\n\nMevzuat uyarınca mahalli idare birliğinin tüzel kişilik kazandığı an aşağıdakilerden hangisidir?',
        [
          'İlk belediye meclisinin tüzüğü görüşmek üzere gündeme aldığı gün',
          'Birlik tüzüğünün kanuni usule göre kesinleşmesinin ardından Cumhurbaşkanının kuruluş iznini verdiği an',
          'Birlik meclisinin ilk toplantıda birlik başkanını seçtiği an',
          'Valiliğin birlik için tapu sicil müdürlüğüne yazı yazdığı an',
          'Birliğin ilk yıllık bütçesinin Sayıştay’a ulaştığı an'
        ],
        1,
        '5355 sayılı Kanun m. 4/1’in açık hükmüne göre: "Birlik, birlik tüzüğünün kesinleşmesinden sonra Cumhurbaşkanının izni ile kurulur ve tüzel kişilik kazanır." Dolayısıyla valilik/bakanlık tüzük onayından sonra dahi Cumhurbaşkanı izni verilmedikçe tüzel kişilik doğmaz.',
        '5355 s. MİBK m. 4/1'
      )
    ]
  },
  {
    id: 'kanun-5355-test-12',
    testNumber: 12,
    title: 'Test 12 · Birlik Tüzüğü, Tüzük Değişikliği, Yeni Üye Katılımı ve Ayrılma',
    articleRange: 'm. 5–6',
    focusSummary:
      'Birlik tüzüğünde bulunması zorunlu unsurlar, tüzük kabulünde 2/3 nitelikli çoğunluk ve vali/bakanlık onayı, tüzük değişikliği usulü, kurulmuş birliğe sonradan yeni mahalli idarelerin katılması (meclis kararı + birlik meclisi kabulü), birlikten ayrılmanın mali yıl sonundan geçerli olması ve ayrılan üyenin mali yükümlülükleri.',
    durationMinutes: 25,
    questions: [
      q(
        12,
        1,
        'İleri',
        'Olay: (A) ilinde faaliyet gösteren mevcut bir Katı Atık Birliği’nin tüzüğünde üye belediyelerin katılım payı oranlarının ve encümen üye sayısının değiştirilmesi gündeme gelmiştir. Birlik meclisi 30 üyeden oluşmaktadır. Yapılan toplantıya 22 üye katılmış ve değişiklik önergesi 18 oyla kabul edilmiştir. Ardından tüzük değişikliği valinin onayına sunulmuştur.\n\n5355 sayılı Kanun m. 5/3 uyarınca bu tüzük değişikliği kararının geçerliliği hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Toplantıya katılanların salt çoğunluğu (12 oy) yeterli olduğundan 18 oyla kabul edilen değişiklik geçerlidir.',
          'Birlik tüzüğünün değiştirilmesi için oybirliği (30 oy) gerektiğinden karar geçersizdir.',
          '5355 m. 5/3 uyarınca tüzük değişikliği birlik meclisinin üye tam sayısının üçte iki çoğunluğu (30 × 2/3 = 20 oy) ile kabul edilmek zorundadır; 18 oy 20’nin altında kaldığından karar nisabı sağlanamamıştır.',
          'Tüzük değişikliğinde birlik meclisinin kararına gerek yoktur, yalnızca birlik encümeni değiştirir.',
          'Tüzük değişikliği yalnızca Cumhurbaşkanı kararıyla yapılabilir, valinin onay yetkisi yoktur.'
        ],
        2,
        '5355 sayılı Kanun m. 5/3 gereğince birlik tüzüğünde yapılacak değişiklikler "birlik meclisinin üye tam sayısının üçte iki çoğunluğunun kararı ile kabul edilir ve yukarıdaki fıkrada belirtilen usule göre onaylanır." 30 üyeli mecliste 2/3 çoğunluk en az 20 oydur; 18 oyla tüzük değişikliği yapılamaz.',
        '5355 s. MİBK m. 5/3'
      ),
      q(
        12,
        2,
        'İleri',
        'Olay: (B) belediyesi, beş yıldır kurulmuş ve faaliyette olan bölgesel "İçme Suyu ve Altyapı Birliği"ne sonradan yeni üye olarak katılmak istemektedir. (B) belediye meclisi üyeliğe katılma kararını almış ve birlik meclisi de (B) belediyesinin katılımını kabul etmiştir. Ancak birlik genel sekreteri, "Yeni üye aldığımız için tekrar Cumhurbaşkanından kuruluş izni almamız gerekir, izin çıkmadan üye olamaz" diyerek (B) belediyesini toplantılara almamaktadır.\n\n5355 sayılı Kanun m. 6/1 çerçevesinde birlik genel sekreterinin bu tutumu hakkında hangisi doğrudur?',
        [
          'Genel sekreterin tutumu hukuka aykırıdır; 5355 m. 6/1 uyarınca kurulmuş bir birliğe yeni mahalli idarelerin katılması, katılmak isteyen mahalli idare meclisinin kararı ve birlik meclisinin kabulü ile gerçekleşir, yeniden Cumhurbaşkanı izni gerekmez.',
          'Genel sekreter haklıdır; her yeni üye için Cumhurbaşkanı izni şarttır.',
          'Yeni üyenin katılabilmesi için ayrıca birlik kurucusu diğer belediyelerin tek tek meclis kararı alması zorunludur.',
          'Sonradan katılan belediye ancak 5 yıl gözlemci olarak bekledikten sonra oy hakkı alır.',
          'Yeni üye katılımında birlik meclisinin kabulüne gerek yoktur, belediyenin dilekçesi yeterlidir.'
        ],
        0,
        '5355 sayılı Kanun m. 6/1’in açık düzenlemesine göre: "Kurulmuş bir birliğe yeni mahallî idarelerin katılması, katılmak isteyen mahallî idare meclisinin kararı ve birlik meclisinin kabulü ile olur." (Köy için ihtiyar meclisi kararı.) Kuruluş aşamasında aranan Cumhurbaşkanı izni, kurulmuş bir birliğe sonradan üye katılmasında aranmaz.',
        '5355 s. MİBK m. 6/1'
      ),
      q(
        12,
        3,
        'İleri',
        'Olay: (C) belediyesi, isteğe bağlı olarak kurucusu olduğu "Turizm ve Tanıtım Birliği"nden ayrılmak istemektedir. Belediye meclisi 15 Mayıs tarihinde birlikten ayrılma kararı almış ve kararı aynı gün birliğe tebliğ etmiştir. Ardından haziran ayından itibaren artık üye olmadığını ileri sürerek yılın ikinci yarısı için ödenmesi gereken katılma payını yatırmayı reddetmiştir.\n\n5355 sayılı Kanun m. 6/2 uyarınca (C) belediyesinin bu tutumu hakkında hangisi doğrudur?',
        [
          'Ayrılma kararı tebliğ edildiği gün yürürlüğe girdiğinden ikinci yarıyıl katılma payını ödemek zorunda değildir.',
          'Belediyenin ayrılma kararının geçerli olması için birlik meclisinin üçte iki oyuyla izin vermesi şarttır.',
          'Birlikten ayrılma kararı ertesi gün yürürlüğe girer ama katılma payı 5 yıl daha ödenir.',
          'Kurucu üye olan belediyeler birlik tasfiye edilmedikçe hiçbir zaman ayrılma kararı alamazlar.',
          '5355 m. 6/2 uyarınca birlikten ayrılma ilgili mahalli idare meclisinin kararıyla olur ancak mali yıl sonundan itibaren geçerlilik kazanır; bu nedenle (C) belediyesi mali yıl sonuna kadar üye statüsünde kalır ve doğmuş/taahhüt edilmiş pay borçlarından sorumludur.'
        ],
        4,
        '5355 sayılı Kanun m. 6/2’ye göre birlikten ayrılma, ilgili mahalli idare meclisinin (köylerde ihtiyar meclisinin) kararıyla olur ve "malî yıl sonundan itibaren" yürürlüğe girer (ayrıca zorunlu katılma hâlinde Cumhurbaşkanı izni gerekir). Ayrılan üye önceki borç ve taahhüt paylarından sorumlu kalmaya devam eder.',
        '5355 s. MİBK m. 6/2'
      ),
      q(
        12,
        4,
        'İleri',
        'Olay: (D) ilinde beş köy ve iki belde belediyesi arasında yeni kurulacak olan "Tarımsal Üretimi Destekleme Birliği"nin tüzüğü hazırlanmaktadır. Tüzükte birliğin adı, merkezi, amacı, üyeleri, üye katılma payı oranları ile birlik encümeninin üye sayısının yazılması unutulmamış; ancak birliğin sona erme ve tasfiye usulü ile meclis üyelerinin seçim esaslarına hiç yer verilmemiştir.\n\n5355 sayılı Kanun m. 5/2’deki birlik tüzüğünde yer alması gereken zorunlu unsurlar dikkate alındığında aşağıdakilerden hangisi yanlıştır?',
        [
          'Birliğin adı, merkezi ve faaliyet alanı ile kuruluş amacı ve görevleri tüzükte yer almalıdır.',
          'Birlik tüzüğünün onayından sonra birlik başkanı tüzükteki zorunlu eksiklikleri tek başına genelgeyle doldurabilir.',
          'Birlik meclisinin ve birlik encümeninin kuruluşu, görev ve yetkileri ile üye mahalli idarelerin katılım payı oranları tüzükte düzenlenir.',
          'Birliğin bütçesi, giderlere katılma oranları, sona erme ve tasfiye usulüne dair esasların tüzükte belirlenmesi gerekir.',
          'Tüzükte kurucu ve üye mahalli idarelerin adları ile birlik meclisinde temsil edilecek üye sayılarına yer verilmelidir.'
        ],
        1,
        '5355 sayılı Kanun m. 5/2 birlik tüzüğünde bulunması gereken zorunlu unsurları ayrıntılı biçimde sayar (birliğin adı, merkezi, üyeleri, amacı, görev/yetkileri, organlarının oluşumu, meclis üye sayıları, gelirleri, katılma payları, tüzük değişikliği ve tasfiyesi vb.). Eksik unsurları birlik başkanı tek başına genelgeyle tamamlayamaz; tüzük usulüne uygun tamamlanıp onaylanmalıdır.',
        '5355 s. MİBK m. 5/2'
      ),
      q(
        12,
        5,
        'İleri',
        'Olay: Üç farklı ildeki (X, Y, Z illeri) belediyelerin üye olduğu "Bölgesel Kültür Mirası Birliği"nin meclisi, birlik tüzüğünde değişiklik yaparak birlik merkezini (X) ilinden (Y) iline taşımaya karar vermiştir. Değişiklik kararı birlik meclisinde üye tam sayısının üçte iki çoğunluğuyla kabul edilmiş ve yalnızca (X) ili valisinin onayına sunulmuştur.\n\n5355 sayılı Kanun m. 5 uyarınca bu tüzük değişikliğinin onay makamı bakımından hukuki durumu nedir?',
        [
          'Birlik merkezi (X) ilinde olduğu için (X) valisinin onayı yeterlidir.',
          'Merkez (Y) iline taşındığı için yalnızca (Y) valisinin onayı gerekir.',
          'Her üç ilin valisinin ortak protokol imzalaması yeterlidir.',
          'Birlik birden fazla ildeki mahalli idarelerin katılımıyla kurulmuş olduğundan, tüzük değişikliğinin kesinleşmesi için valinin değil ilgili Bakanlığın (Çevre, Şehircilik ve İklim Değişikliği / yetkili bakanlık) onayı şarttır.',
          'Birlik merkezinin değiştirilmesi için tüzük değişikliği gerekmez, birlik encümeni kararı yeterlidir.'
        ],
        3,
        '5355 sayılı Kanun m. 5/1 ve 5/3 birlikte uygulandığında, tüzük değişikliği de ilk tüzük onay usulüne tabidir: Birlik tek bir il içindeyse valinin, birden fazla ildeki mahalli idarelerin katılımıyla kurulmuşsa ilgili Bakanlığın onayı ile kesinleşir. Tek bir il valisinin onayıyla çok illi birlik tüzük değişikliği kesinleşmez.',
        '5355 s. MİBK m. 5/1, 5/3'
      ),
      q(
        12,
        6,
        'İleri',
        'Olay: (E) belediyesi, üyesi olduğu bölgesel katı atık birliğinden usulüne uygun şekilde 2024 yılı Haziran ayında ayrılma kararı almış ve 2024 mali yılının sonunda birlikten ayrılmıştır. Ancak 2023 yılında birliğin tüm üyeler adına yaptığı yatırım kredisi borcunun (E) belediyesine düşen taksitleri 2025 ve 2026 yıllarında vadesi geldiğinde ödenmemiştir. (E) belediyesi "Artık üye değilim, hiçbir borç ödemem" demektedir.\n\n5355 sayılı Kanun ve genel borçlar/mali sorumluluk ilkeleri çerçevesinde (E) belediyesinin bu savunması hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Üyelik sona erdiği için geçmiş tüm taahhütler otomatik olarak diğer üyelere yüklenir.',
          'Ayrılan mahalli idare, üyeliği döneminde doğmuş ve kendisinin de taraf olduğu mali yükümlülüklerden, borç ve yatırım taahhütlerinden doğan payını ödemekle yükümlü kalmaya devam eder.',
          'Borcun yalnızca %10’unu öder, kalanını İller Bankası siler.',
          'Birlik ancak yeni bir belediye üye alırsa o borcu yeni üyeye devrederek (E) belediyesini kurtarır.',
          'Mali yıl sonundan sonra birlik alacaklarını talep etme hakkını tamamen kaybeder.'
        ],
        1,
        'Birlikten ayrılma, üyenin geçmiş dönem üyeliği sırasında doğmuş mali yükümlülüklerini, ödenmemiş katılma paylarını ve birlik borçlanmalarına ilişkin hukuki taahhütlerini ortadan kaldırmaz. Ayrılma geleceğe (mali yıl sonundan itibaren) etkili olur; birikmiş ve taahhüt edilmiş mali sorumluluklar devam eder.',
        '5355 s. MİBK m. 6, 16'
      ),
      q(
        12,
        7,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu’nun 5. maddesine göre, aynı il sınırları içerisindeki üç ilçe belediyesi ve beş köyün katılımıyla kurulacak bir mahalli idare birliğinin tüzüğü aşağıdaki onay aşamalarından hangisinden sonra kesinleşir?',
        [
          'Belediye meclislerinin salt çoğunluğu ve kaymakam onayıyla',
          'Yalnızca birlik encümeninin ilanı ve Resmî Gazete yayımıyla',
          'Kurucu belediye meclislerinde üye tam sayısının 2/3 çoğunluğuyla (köylerde ihtiyar meclisi kararıyla) kabul edildikten sonra Valinin onayıyla',
          'İl genel meclisinin onayı ve Sayıştay tesciliyle',
          'Yüksek Seçim Kurulunun kesinleştirme kararıyla'
        ],
        2,
        '5355 sayılı Kanun m. 5/1 uyarınca birlik tüzüğü, birliği kuracak belediye/il özel idaresi meclislerinde üye tam sayısının 2/3 çoğunluğuyla (köylerde ihtiyar meclisi kararıyla) kabul edildikten sonra, birlik aynı il içindeki idarelerden oluşuyorsa valinin onayı ile kesinleşir (ardından kuruluş için Cumhurbaşkanı izni alınır).',
        '5355 s. MİBK m. 5/1'
      ),
      q(
        12,
        8,
        'İleri',
        'Olay: Kurulmuş bir mahalli idare birliğine üye olmak isteyen (P) belediyesinin meclisi katılım kararı almış; ancak birlik meclisinde yapılan oylamada katılım talebi reddedilmiştir. (P) belediyesi, "Biz aynı havzadaki bir belediyeyiz, istediğimiz her birliğe tek taraflı irademizle girme hakkımız var" diyerek dava açmıştır.\n\n5355 sayılı Kanun m. 6/1 uyarınca birlik meclisinin bu ret yetkisi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İsteğe bağlı birliklerde m. 6/1 gereğince katılım için hem isteyen idare meclisinin kararı hem de birlik meclisinin kabulü gerekir; Cumhurbaşkanı kararıyla zorunlu katılım (m. 4/3) öngörülmedikçe birlik meclisi talebi reddedebilir (yargı yalnızca keyfilik/kamu yararı sınırını denetler).',
          'Birlik meclisi hiçbir belediyenin üyelik talebini reddedemez; katılım otomatik hak doğurur.',
          'Katılım talebi reddedilirse valilik belediyeyi resen birliğe kaydeder.',
          'Birlik meclisinin değil yalnızca birlik başkanının onayı yeterlidir.',
          'İsteğe bağlı birliklere sonradan hiçbir yeni belediye katılamaz, yalnızca kurucular kalır.'
        ],
        0,
        '5355 sayılı Kanun m. 6/1, mevcut birliğe katılımda "birlik meclisinin kabulü" şartını açıkça aramıştır. M. 4/3 kapsamında Cumhurbaşkanı tarafından zorunlu katılım kararı verilmiş olmadıkça, birlik meclisinin mali/kapasite ve hizmet değerlendirmesi yaparak yeni üyeliği kabul etmeme yetkisi vardır.',
        '5355 s. MİBK m. 4/3, 6/1'
      ),
      q(
        12,
        9,
        'İleri',
        'Olay: (K) ilindeki bir turizm ve çevre birliğinin tüzüğünde; "Tüzük değişikliği birlik meclisinin toplantıya katılan üyelerinin salt çoğunluğuyla yapılır ve valinin onayı gerekmez" şeklinde bir hüküm konulmak istenmiştir.\n\n5355 sayılı Kanun m. 5/3 karşısında tüzüğe böyle bir hüküm konulmasının hukuki sonucu nedir?',
        [
          'Birlik tüzüğü özel sözleşme hükmünde olduğundan kanundaki nisabın altına inilebilir.',
          'Katılanların salt çoğunluğu maddesi valilik onaylamasa da doğrudan yürürlüğe girer.',
          'Bu hüküm yalnızca ilçe belediyeleri bakımından geçerli olur, köylerde uygulanmaz.',
          'Birlik encümeni bu maddeyi onaylarsa 5355 sayılı Kanun’un önüne geçer.',
          'Kanunun emredici hükmü olan m. 5/3 "üye tam sayısının 2/3 çoğunluğu ve vali/bakanlık onayı" şartını aradığından, kanuna aykırı bu tüzük hükmü hukuka aykırı olup onaylanamaz ve uygulanamaz.'
        ],
        4,
        '5355 sayılı Kanun m. 5/3 emredici bir kanun kuralıdır: "Birlik tüzüğünde yapılacak değişiklikler birlik meclisinin üye tam sayısının üçte iki çoğunluğunun kararı ile kabul edilir ve yukarıdaki fıkrada belirtilen usule göre onaylanır." Alt düzenleyici işlem niteliğindeki birlik tüzüğü kanunun koyduğu nitelikli nisabı ve vesayet onayını düşüremez.',
        '5355 s. MİBK m. 5/3'
      ),
      q(
        12,
        10,
        'İleri',
        'Olay: (G) ilindeki bir içme suyu birliğinin tüzüğü vali tarafından onaylanmış ve Cumhurbaşkanı izniyle birlik kurulmuştur. Birliğin görev süresi ve faaliyetleri devam ederken tüzükte tüm üye belediyelerin katılma payı oranını değiştiren yeni bir madde eklenmesi için 5355 m. 5/3’e uygun şekilde birlik meclisinin 2/3 kararı alınmış ve valinin onayına sunulmuştur. Vali, tüzük değişikliğini hukuka aykırı bularak onaylamamıştır.\n\nBirlik yönetiminin valinin bu onaylamama işlemine karşı izleyebileceği hukuki yol nedir?',
        [
          'Valinin onaylamama kararına rağmen tüzük değişikliği resen yürürlüğe girer.',
          'Birlik meclisi ikinci kez aynı kararı alırsa valinin onayına gerek kalmaz.',
          'Valinin onaylamama kararına karşı yalnızca ilçe kaymakamına hiyerarşik şikâyet yapılır.',
          'Valinin tüzük değişikliğini onaylamaması kesin ve yürütülebilir bir idari vesayet işlemi olduğundan birlik tüzel kişiliği idare mahkemesinde iptal davası açabilir.',
          'Birlik meclisi üyeleri valinin yerine geçerek değişikliği Resmî Gazete’de doğrudan yayımlatır.'
        ],
        3,
        'Vesayet makamının (valinin veya bakanlığın) tüzük değişikliğini onaylamama işlemi, birliğin hukuki durumunu doğrudan etkileyen kesin bir idari işlemdir. Anayasa m. 125 uyarınca bu işleme karşı görevli idare mahkemesinde iptal davası açılabilir; meclisin ısrarıyla vesayet onayını aşması mümkün değildir.',
        '5355 s. MİBK m. 5; Anayasa m. 125, 127'
      ),
      q(
        12,
        11,
        'İleri',
        'Olay: (Z) köyünün ihtiyar meclisi, halihazırda dört belde belediyesi ve altı köyden oluşan "Süt ve Tarım Ürünleri Soğuk Zincir Birliği"ne sonradan üye olmak için karar almış ve birlik meclisi de kabul etmiştir. Ancak köy muhtarı, köy derneği toplanmadığı için katılımın yok hükmünde olduğunu öne sürmüştür.\n\n5355 sayılı Kanun m. 5 ve 6’daki köy iradesini temsil yetkisi dikkate alındığında bu katılım işlemi geçerli midir?',
        [
          'Evet geçerlidir; 5355 m. 5–6 uyarınca birliğe katılma ve tüzük kabulü konusunda köy tüzel kişiliği adına yetkili karar organı köy ihtiyar meclisidir.',
          'Hayır geçersizdir; köyler kurulmuş bir birliğe sonradan hiçbir şekilde katılamaz.',
          'Hayır geçersizdir; katılım için köy derneğinin %75 oyu gerekir.',
          'Evet geçerlidir ama yalnızca kaymakam muhtar yerine imzalarsa hüküm doğurur.',
          'Hayır geçersizdir; köyler belediyelerin kurduğu birliklere hiçbir zaman katılamazlar.'
        ],
        0,
        '5355 sayılı Kanun m. 5 ve 6’da belediye ve il özel idarelerinde meclis kararı aranırken, köylerde ihtiyar meclisinin kararı esas kabul edilmiştir. Dolayısıyla köy ihtiyar meclisinin aldığı katılma kararının birlik meclisince kabul edilmesiyle katılım tamamlanır.',
        '5355 s. MİBK m. 5–6'
      ),
      q(
        12,
        12,
        'İleri',
        'Olay: (F) ilçesinde faaliyet gösteren "Katı Atık Birliği"nde üye belediyelerden (K) belediyesi, birlik tüzüğünde belirtilen mali yıl ortasındaki olağan katılma payı yükümlülüklerinden kaçınmak için ekim ayında ayrılma kararı almış ve "Ayrılmam yıl sonunda hüküm doğursa bile şimdiden ödenek ayırmam" demiştir. Öte yandan bir başka üye olan (L) belediyesi bir önceki yıl katılma payını hiç yatırmamıştır.\n\n5355 sayılı Kanun m. 6 ve 16 birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?',
        [
          'Ayrılma kararı alan (K) belediyesi ekim-aralık dönemi borçlarından tamamen kurtulur.',
          'Katılma payını ödemeyen (L) belediyesinden borç ancak 10 yıl sonra talep edilebilir.',
          'Birlik başkanı, (L) belediyesinin meclis üyelerini doğrudan görevden alabilir.',
          '(K) belediyesinin ayrılması mali yıl sonundan itibaren geçerli olur, dolayısıyla mali yıl sonuna kadar sorumludur; ödemeyen üyelerin katılma payları ise m. 16 uyarınca ilgili idarelerin genel bütçe vergi gelirleri payından/İller Bankası payından kesilerek birliğe aktarılabilir.',
          'Ayrılan belediye isterse birliğin tüm çöp kamyonlarının yarısını haciz yoluyla alabilir.'
        ],
        3,
        '5355 sayılı Kanun m. 6/2 gereğince ayrılma mali yıl sonundan geçerli olur. Ayrıca m. 16 uyarınca birlik üyelerinin ödemedikleri katılma payları, birliğin talebi üzerine üye idareye İller Bankasınca (veya ilgili kurumca) genel bütçe vergi gelirlerinden ayrılan paydan kesilerek doğrudan birliğe gönderilir.',
        '5355 s. MİBK m. 6/2, 16'
      ),
      q(
        12,
        13,
        'İleri',
        'Olay: (M) ilinde bir "Doğal Afet ve İtfaiye Ekipmanları Birliği" kurulmuş, ancak birlik kurucusu olan beş belediyeden dördü birbirini takip eden yıllarda m. 6 uyarınca birlikten ayrılma kararı almıştır. Yılın sonunda birlikte yalnızca tek bir belediye kalmıştır.\n\n5355 sayılı Kanun m. 3 ve m. 21 çerçevesinde üyelerinin ayrılması sonucu tek üyesi kalan birliğin hukuki durumu nedir?',
        [
          'Tek üye kalsa da birlik tüzel kişiliği süresiz devam eder ve o belediye kendi kendine birlik meclisi toplar.',
          'Mahalli idare birliği tanımı gereği "birden fazla mahalli idarenin" varlığını zorunlu kıldığından tek üyeyle birlik varlığını sürdüremez; birliğin tasfiyesi ve sona erme süreci gündeme gelir.',
          'Tek kalan belediye isterse özel bir şahıs şirketini ikinci üye olarak alıp birliği yaşatır.',
          'Valilik o ildeki diğer bütün belediyeleri birlik meclisinin oyuyla zorunlu üye yapar.',
          'Tek üyeli birlik otomatik olarak il özel idaresi müdürlüğüne dönüşür.'
        ],
        1,
        '5355 sayılı Kanun m. 3 uyarınca birlik "birden fazla mahallî idarenin" katılımıyla var olan bir tüzel kişiliktir. Üyelerin ayrılması sonucunda üye sayısı bire düştüğünde birlik olma vasfı hukuken ve fiilen ortadan kalkacağından tüzük ve m. 21 hükümleri uyarınca tasfiye süreci işletilir.',
        '5355 s. MİBK m. 3, 6, 21'
      ),
      q(
        12,
        14,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu m. 5/2’ye göre aşağıdakilerden hangisi birlik tüzüğünde yer alması gereken hususlardan biri değildir?',
        [
          'Birliğin adı, merkezi ve kurucu mahalli idareler',
          'Birliğin amacı ve birlikçe yürütülecek görev ve hizmetler',
          'Birlik meclisi ve birlik encümeninin üye sayıları ile çalışma esasları',
          'Birliğin sona ermesi ve malvarlığının tasfiye usulü',
          'Üye belediyelerin genel seçimde gösterecekleri milletvekili aday listeleri'
        ],
        4,
        'Birlik tüzüğü birliğin kuruluş, yönetim, mali yapı, görev alanı, katılma payları, meclis-encümen oluşumu, tüzük değişikliği ve tasfiye usullerini düzenleyen temel idari metindir (m. 5/2). Genel seçim milletvekili adaylıklarıyla hiçbir ilgisi bulunmamaktadır.',
        '5355 s. MİBK m. 5/2'
      ),
      q(
        12,
        15,
        'İleri',
        'Olay: (H) ilinde bir birlik kurulurken beş kurucu belediyenin ikisinin meclisi tüzüğü onaylamış, ancak henüz diğer üç belediye tüzüğü meclisten geçirmeden tüzük valilik onayına gönderilmiştir. Valilik ise "üç belediyenin meclisi sonradan geçirir" düşüncesiyle tüzüğü şimdiden onaylamıştır.\n\n5355 sayılı Kanun m. 5/1 uyarınca valiliğin bu erken onay işleminin hukuki niteliği nedir?',
        [
          'Valilik onayladığı için diğer üç belediyenin meclis kararına artık hiç ihtiyaç kalmamıştır.',
          'Birlik hemen tüzel kişilik kazanır, üç belediye yalnızca gözlemci olur.',
          'Kurucu tüm mahalli idarelerin meclislerinde 2/3 çoğunlukla kabul aşaması tamamlanmadan tüzüğün valilikçe onaylanması şekil/usul ve yetki yönünden hukuka aykırıdır; yalnızca tüzüğü kabul edenler arasında yeniden düzenleme yapılmadıkça bu haliyle kuruluş gerçekleşemez.',
          'Bu durum 5355 sayılı Kanun’da açıkça teşvik edilen hızlı kuruluş yöntemidir.',
          'Valilik diğer üç belediye meclisinin yerine geçip oy kullanma yetkisine sahiptir.'
        ],
        2,
        '5355 sayılı Kanun m. 5/1’e göre tüzük ancak "birliği kuracak mahallî idarelerin meclislerinde üye tam sayısının üçte iki çoğunluğuyla kabul edildikten sonra" valinin (veya bakanlığın) onayına sunulabilir. Kurucu idarelerin meclis iradesi oluşmadan verilen onay işlemi usul ve sebep unsuru bakımından sakattır.',
        '5355 s. MİBK m. 5/1'
      ),
      q(
        12,
        16,
        'İleri',
        'Olay: (T) belediyesi, 5355 sayılı Kanun m. 4/3 kapsamında Cumhurbaşkanı kararıyla zorunlu olarak katıldığı bir "Bölgesel Katı Atık Bertaraf Birliği"ne, aradan 3 yıl geçtikten sonra kendi meclisinden aldığı kararla "artık kendi çöp tesisimizi kurduk, yıl sonunda ayrılıyoruz" bildiriminde bulunmuştur.\n\n5355 sayılı Kanun m. 6/2’nin zorunlu üyeliklerde ayrılma rejimi uyarınca bu bildirimin hukuki sonucu nedir?',
        [
          'Belediye kendi tesisini kurduğu için hiçbir izin almadan yıl sonunda ayrılır.',
          'Birlik meclisi salt çoğunlukla kabul ederse Cumhurbaşkanı iznine gerek kalmaz.',
          'Valinin sözlü oluruyla mali yıl sonundan itibaren üyeliği düşer.',
          '5355 m. 4/3 kapsamında zorunlu olarak katılınan birliklerden ayrılma da Cumhurbaşkanının iznine bağlı olduğundan, tek taraflı meclis kararıyla (T) belediyesi birlikten ayrılamaz.',
          'Ayrılmak için yalnızca diğer belediyelere tazminat ödemesi yeterlidir.'
        ],
        3,
        '5355 sayılı Kanun m. 6/2’de isteğe bağlı katılınan birliklerden ayrılmanın mahalli idare meclisi kararıyla ve mali yıl sonundan itibaren olacağı belirtildikten sonra; m. 4/3 kapsamındaki çevre ve altyapı zorunluluğu nedeniyle Cumhurbaşkanı kararıyla katılınan birliklerden ayrılmanın da yine Cumhurbaşkanı iznine bağlı olduğu hükme bağlanmıştır.',
        '5355 s. MİBK m. 4/3, 6/2'
      ),
      q(
        12,
        17,
        'İleri',
        'Olay: (R) ilinde kurulu bir turizm birliğinin tüzüğünde yapılan kapsamlı değişiklikle birliğin ismi, merkezi ve katılma payı hesaplama formülü değiştirilmiştir. Değişiklik 2/3 çoğunlukla birlik meclisinden geçmiş ve vali tarafından onaylanmıştır. Ancak birlik sekreteryası değişikliği üye belediyelere ve kamuoyuna hiç duyurmadan uygulamaya başlamıştır.\n\nİdari işlemlerin açıklığı, yürürlüğü ve 5355 sayılı Kanun m. 5 çerçevesinde aşağıdakilerden hangisi doğrudur?',
        [
          'Birlik tüzük değişikliklerinin hiçbir zaman ilan edilmesine gerek yoktur.',
          'Tüzük değişikliği valinin/bakanlığın onayı ile kesinleşmekle birlikte, üye mahalli idareleri ve ilgilileri bağlayabilmesi ve katılma payı gibi mali yükümlülüklerin uygulanabilmesi için usulüne uygun duyuru/tebliğ ve bildirim süreçlerinin tamamlanması gerekir.',
          'Tüzük değişikliği yürürlüğe girebilmesi için mutlaka TBMM Genel Kurulunda okunmalıdır.',
          'Değişiklik yalnızca birlik başkanının sosyal medya paylaşımıyla yürürlüğe girer.',
          'Onaylanan tüzük değişikliği 2 yıl askıda kalmadıkça uygulanamaz.'
        ],
        1,
        'Düzenleyici/tüzük niteliğindeki işlemlerin yetkili vesayet makamının (vali/bakanlık) onayı ile kesinleşmesinin ardından ilgili üyelere bildirilmesi ve hukuki güvenlik ilkesi gereği aleniyet/duyuru esaslarına uyulması şarttır; ilgililere tebliğ ve ilan edilmeden yeni mali yükümlülüklerin geriye yürür uygulanması hukuka aykırıdır.',
        '5355 s. MİBK m. 5; Anayasa m. 2'
      ),
      q(
        12,
        18,
        'İleri',
        'Olay: (S) belde belediyesi, üyesi bulunduğu birlikten ayrılma kararını 20 Kasım 2025 tarihinde almış ve 2026 yılı bütçesinde artık birliğe hiçbir katılma payı ödeneği koymamıştır. Ancak birlik encümeni, "Kararı bütçe döneminden sonra aldınız, 2026 yılı payını da ödeyeceksiniz" diyerek itiraz etmiştir.\n\n5355 sayılı Kanun m. 6/2’deki süre kuralı dikkate alındığında kimin görüşü doğrudur?',
        [
          'Birlik encümeni haklıdır; ayrılma kararı en geç yılın ilk 3 ayında alınmalıdır.',
          'Birlik encümeni haklıdır; ayrılma kararı alındıktan 2 mali yıl sonra hüküm doğurur.',
          'Birlik bütçesi kabul edildikten sonra alınan ayrılma kararları hiçbir zaman geçerli olmaz.',
          'Kasım ayında ayrılma kararı alındığı için (S) belediyesi hemen ertesi gün üyelikten düşer.',
          '5355 m. 6/2 ayrılmanın mahalli idare meclisinin kararıyla ve mali yıl sonundan itibaren geçerli olacağını hükme bağlamıştır; tüzükte önceden daha uzun bir ihbar süresi öngörülmemişse 2025 mali yılı sonunda (31 Aralık 2025’te) ayrılma hüküm doğurur ve 2026 yılı yeni üyelik payı istenemez (geçmiş borçlar saklıdır).'
        ],
        4,
        '5355 sayılı Kanun m. 6/2 uyarınca birlikten ayrılma, ilgili mahalli idare meclisinin kararıyla olur ve mali yıl sonundan itibaren geçerlidir. Tüzükle kanuna aykırı ek yasak konulmadıkça 2025 mali yılı içinde alınan ayrılma kararı 2025 mali yılı sonunda hüküm doğurur; ancak geçmiş dönemlerden doğan borç ve taahhüt sorumluluğu devam eder.',
        '5355 s. MİBK m. 6/2'
      ),
      q(
        12,
        19,
        'İleri',
        'Olay: İki il özel idaresi ve yedi belediye tarafından kurulan büyük bir altyapı birliğinin tüzüğünde, yeni bir üyenin katılma şartı olarak "mevcut tesis yatırım maliyetine oransal katılım payı ödemesi" öngörülmüştür. Yeni katılmak isteyen (K) belediyesi, birlik meclisinin kabul şartı olarak bu yatırım katılım bedelini ödemeyi haksız bularak iptalini istemiştir.\n\n5355 sayılı Kanun m. 5–6 ve hakkaniyet ilkesi çerçevesinde değerlendirme nasıl yapılmalıdır?',
        [
          'Tüzükte önceden öngörülmüş objektif ve mali dengeyi koruyucu tesis katılım/giriş esasları mevcut üyelerin yaptığı yatırım yükünü dengelemeye yönelik olup kanuna aykırı değildir.',
          'Yeni katılan belediyelerden hiçbir hâlde tek kuruş tesis katılım payı veya giriş aidatı alınamaz.',
          'Yatırım katılım bedeli yalnızca köylerden alınır, belediyeler muaftır.',
          'Katılım bedelini yalnızca Birlik Encümeni değil Sayıştay Genel Kurulu belirler.',
          'Yeni üye olan belediye tesisin yalnızca kârına ortak olur, yatırım maliyetine katılmaz.'
        ],
        0,
        '5355 sayılı Kanun m. 5/2 gereği katılma payları ve mali esaslar birlik tüzüğünde düzenlenir. Daha önce mevcut üyelerin finansmanıyla kurulmuş altyapı tesislerinden yararlanacak yeni üyenin, tüzükte objektif ve eşitlik ilkesine uygun biçimde belirlenen yatırım/katılım payına iştirak etmesi mali adalet ve kanunun amacına uygundur.',
        '5355 s. MİBK m. 5–6, 16'
      ),
      q(
        12,
        20,
        'İleri',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu’nun 5 ve 6. maddeleri çerçevesinde "birlik tüzüğünün kabulü/değişikliği" ile "sonradan üye katılması/ayrılma" süreçlerinin karşılaştırılmasıyla ilgili aşağıdaki ifadelerden hangisi yanlıştır?',
        [
          'Kuruluşta birlik tüzüğü kurucu meclislerin 2/3 çoğunluğuyla kabul edilir.',
          'Birlik tüzüğü değişikliği birlik meclisinin üye tam sayısının 2/3 çoğunluğuyla kabul edilir.',
          'Kurulmuş bir birliğe sonradan yeni bir belediye katılırken de her defasında yeniden Cumhurbaşkanı izni alınması zorunludur.',
          'Birden fazla ildeki mahalli idarelerin yer aldığı birliklerde tüzük ve değişiklikleri ilgili Bakanlığın onayıyla kesinleşir.',
          'İsteğe bağlı birliklerden ayrılma ilgili mahalli idare meclisinin kararıyla olup mali yıl sonundan itibaren geçerlidir.'
        ],
        2,
        '5355 sayılı Kanun m. 4’e göre Cumhurbaşkanı izni birliğin "kuruluşu" (ve m. 4/3 kapsamındaki zorunlu katılım/ayrılma) için öngörülmüştür. Kurulmuş bir birliğe yeni bir mahalli idarenin katılması ise m. 6/1 gereğince katılmak isteyen idare meclisinin kararı ve birlik meclisinin kabulü ile gerçekleşir; yeniden Cumhurbaşkanı izni aranmaz.',
        '5355 s. MİBK m. 4–6'
      )
    ]
  }
];
