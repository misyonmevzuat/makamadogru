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
) => qMahalliLaw('442', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_442_P11_12: AnayasaTestPack[] = [
  {
    id: 'kanun-442-test-11',
    testNumber: 11,
    title: 'Test 11 · Köyün Kuruluşu, Nüfus Eşikleri, Sınır Rejimi ve Orta Malları',
    articleRange: 'm. 1–11',
    focusSummary:
      '442 sayılı Kanun’daki yerleşim yeri nüfus eşikleri (2.000 altı köy, 150 sınırı), köy tanımının maddi-sosyolojik unsurları (orta malları, toplu-dağınık evler), köy sınır kağıdı ve köyler arası sınır uyuşmazlıklarında 5442 sayılı Kanun’la birlikte çözüm usulü.',
    durationMinutes: 25,
    questions: [
      q(
        11,
        1,
        'İleri',
        'Olay: Büyükşehire tabi olmayan (A) İlinin bir ilçesine bağlı 125 nüfuslu (M) yerleşim biriminde yaşayan halk, kendi yerleşimlerinin bağımsız köy tüzel kişiliği kazanması için kaymakamlığa başvurmuştur. Aynı ilçede nüfusu 1.850 olan bir beldenin ise statü değişimi tartışılmaktadır.\n\n442 sayılı Köy Kanunu m.1, m.87 ve 5442 sayılı İl İdaresi Kanunu çerçevesinde (M) yerleşiminin bağımsız köy olup olamayacağı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Nüfusu 150’den aşağı olan yerleşim yerlerinde bağımsız köy kurulamaz (5442 ve 442 gereği en yakın köye bağlanır); bir yerin köy olabilmesi için kural olarak nüfusunun 150 ile 2.000 arasında olması gerekir.',
          'Nüfusu 50’yi aşan her mezra il genel meclisi kararıyla köy olabilir.',
          'Köy kurulması için nüfusun en az 5.000 olması şarttır.',
          'Nüfusu 125 olan yerleşim yeri kaymakam onayıyla doğrudan köy olur.',
          '442 sayılı Kanun’a göre nüfusu 2.000’in altında olan yerlere köy kurulamaz.',
        ],
        0,
        '442 sayılı Kanun m.1’de nüfusu iki binden aşağı yurtların köy sayıldığı belirtilmekle birlikte, m.87 (ve 5442 sayılı İl İdaresi Kanunu m.2/C) gereğince nüfusu 150’den aşağı olan yurtlarda köy kurulması mümkün değildir; bunlar en yakın köye bağlanır (köy için 150–2.000 nüfus bandı esastır).',
        '442 s. K. m. 1, m. 87; 5442 s. K. m. 2'
      ),
      q(
        11,
        2,
        'Orta',
        '442 sayılı Köy Kanunu m.2’de yer alan maddi ve sosyolojik köy tanımına göre bir yerin köy sayılabilmesi için aşağıdaki unsurlardan hangisinin varlığı vurgulanmıştır?',
        [
          'Yalnızca kaymakamlık karakolu ve noter bulunması',
          'Cami, mektep, otlak, yaylak, baltalık gibi orta malları bulunması ve toplu veya dağınık evlerde oturan insanların bağ, bahçe ve tarlalarıyla birlikte bir köy teşkil etmesi',
          'En az 100 işyeri ve bir organize sanayi bölgesi bulunması',
          'Belediye meclisi ile encümen binasının kurulmuş olması',
          'Yalnızca tarım kooperatifinin tescilli olması',
        ],
        1,
        '442 sayılı Köy Kanunu m.2’de köyün tanımı somut unsurlarla yapılmıştır: "Cami, mektep, otlak, yaylak, baltalık gibi orta malları bulunan ve toplu veya dağınık evlerde oturan insanlar bağ ve bahçe ve tarlalarıyla birlikte bir köy teşkil ederler."',
        '442 s. K. m. 2'
      ),
      q(
        11,
        3,
        'İleri',
        'Olay: (B) İlinin aynı ilçesine bağlı (X) Köyü ile (Y) Köyü arasında ortak sınır çizgisinde yer alan bir otlak ve dere yatağı yüzünden sınır uyuşmazlığı çıkmıştır. İki köyün ihtiyar meclisleri anlaşarak sorunu çözememiş ve ihtilaf mülki idareye taşınmıştır.\n\n442 sayılı Kanun m.5–7 ve 5442 sayılı İl İdaresi Kanunu m.2 çerçevesinde iki köy arasındaki sınır ihtilafının çözüm usulü nasıldır?',
        [
          'Sınır uyuşmazlığını yalnızca il genel meclisi başkanı çözer.',
          'Uyuşmazlık çıkarsa iki köy birleştirilerek belediye yapılır.',
          'İki köy arasındaki sınır ihtilafında tarafların görüşleri ve idari tahkikat sonucunda (aynı ilçe içindeyse ilçe idare kurulu görüşü ve vali onayı/5442 m.2 prosedürü; 442 m.5 kapsamında idare kurulu kararı ve vali tasdikiyle) sınır kesinleştirilir; işleme karşı idari yargı yolu açıktır.',
          'Sınırı köy derneklerinin ortak kurası belirler.',
          'Köyler arası sınır ihtilafını yalnızca sulh hukuk hâkimi çözer.',
        ],
        2,
        '442 sayılı Kanun m.5–7 ve 5442 sayılı Kanun m.2 uyarınca köyler arasındaki sınır ihtilaflarında köy ihtiyar meclisleri uyuşamazsa yetkili ilçe/il idare kurulunun incelemesi ve valinin tasdiki (farklı illerdeyse İçişleri Bakanlığı kararı) ile sınır kesinleştirilir; kesinleşen sınır işlemine karşı idari yargıya gidilebilir.',
        '442 s. K. m. 5–7; 5442 s. K. m. 2'
      ),
      q(
        11,
        4,
        'İleri',
        'Olay: (C) Köyünün sınırları çizilirken iki köyün arasındaki eski meranın ortak kullanıldığı, hiçbir tarafa münhasıran bırakılamadığı tespit edilmiştir.\n\n442 sayılı Kanun m.6 ve 4342 sayılı Mera Kanunu hükümleri birlikte değerlendirildiğinde iki veya daha fazla köy arasında müşterek (ortak) bulunan otlak, yaylak ve baltalıkların hukuki statüsü nedir?',
        [
          'Ortak mera iki köy muhtarının anlaşmasıyla özel şahıslara tapulanabilir.',
          'Ortak mera köy bütçesine gelir için açık artırmayla satılır.',
          'Ortak mera yalnızca nüfusu fazla olan köyün mülkiyetine geçirilir.',
          'Bu yerler her iki köyün ortak yararlanmasına açık orta malları olarak kalır; devletin hüküm ve tasarrufu altında olup özel mülkiyete geçirilemez ve zamanaşımıyla iktisap edilemez.',
          'Kaymakam bu merayı il özel idaresi şirketine devreder.',
        ],
        3,
        '442 sayılı Kanun m.6’da iki veya daha çok köyün ortak kullandığı otlak, yaylak, baltalık ve suların ortak olarak bırakılacağı düzenlenmiştir. 4342 sayılı Mera Kanunu uyarınca da mera, yaylak ve kışlaklar devletin hüküm ve tasarrufu altındadır, özel mülkiyete geçirilemez ve zamanaşımıyla kazanılamaz.',
        '442 s. K. m. 6; 4342 s. K. m. 4'
      ),
      q(
        11,
        5,
        'İleri',
        'Olay: (D) İlçesine bağlı bir köy olan (K) Köyü ile komşu (L) İline bağlı (M) Köyü arasında yaylak sınırı konusunda uyuşmazlık doğmuş; her iki köy de söz konusu arazinin kendi köy sınırları içinde kaldığını iddia etmiştir.\n\n442 sayılı Kanun m.5 ve 5442 sayılı İl İdaresi Kanunu m.2 uyarınca **farklı illere** bağlı iki köy arasındaki sınır uyuşmazlığını hangi makam karara bağlar?',
        [
          'İki ilin muhtarları kendi aralarında oylama yapar.',
          'İki ilin il genel meclisleri ortak karar alır.',
          'Yalnızca en büyük ilin valisi karar verir.',
          'Adalet Bakanlığı tek başına belirler.',
          'İlgili valiliklerin ve idare kurullarının görüşleri alınarak İçişleri Bakanlığı kararı (ve kanuni şartlar dâhilinde sınır tespiti) ile çözümlenir.',
        ],
        4,
        '5442 sayılı İl İdaresi Kanunu m.2/B-C uyarınca il sınırlarını etkileyen veya farklı illere bağlı köyler arasındaki sınır ihtilaflarında ilgili il idare kurulları ve valilerin görüşleri üzerine **İçişleri Bakanlığı** (il sınırını değiştiren durumlarda Cumhurbaşkanı/kanun prosedürü çerçevesinde) yetkilidir.',
        '442 s. K. m. 5; 5442 s. K. m. 2'
      ),
      q(
        11,
        6,
        'Orta',
        '442 sayılı Köy Kanunu m.7’de tanımlanan "köy tüzel kişiliği" (şahsiyeti maneviye) hangi tarihte ve hangi işlemle hukuken doğar?',
        [
          'Bir yerin kanuni usule (5442 m.2 uyarınca İçişleri Bakanlığı kararı) uygun olarak köy olarak kurulmasıyla birlikte köy kamu tüzel kişiliğine kavuşur; ayrı bir özel şahıs şirket tesciline ihtiyaç yoktur.',
          'Köy ihtiyar meclisinin ilk toplantıda noter senedi düzenlemesiyle doğar.',
          'Köy muhtarının ticaret odasına kaydolmasıyla doğar.',
          'Köydeki ilk salma toplandığında tüzel kişilik kazanılır.',
          'Köy derneğinin kaymakama dilekçe vermesiyle kendiliğinden doğar.',
        ],
        0,
        '5442 sayılı İl İdaresi Kanunu m.2/C uyarınca yeniden köy kurulması veya yerinin değiştirilmesi Çevre, Şehircilik ve İklim Değişikliği ile Sağlık Bakanlıklarının mütalaası alınmak suretiyle **İçişleri Bakanlığının kararı** ile olur ve köy kurulduğu anda Anayasa m.127 ve 442 m.7 gereği kamu tüzel kişiliğine sahip olur.',
        '442 s. K. m. 7; 5442 s. K. m. 2/C'
      ),
      q(
        11,
        7,
        'İleri',
        'Olay: (E) Köyünün bir mahallesinde yaşayan 190 seçmen, köyden ayrılarak ayrı bir köy kurulmasını talep etmiştir. Ancak yapılan incelemede, bu mahallenin mevcut köy merkezine 600 metre uzaklıkta olduğu ve ortak cami, mektep, mera dışında ayrı bir yerleşim bütünlüğü oluşturmadığı anlaşılmıştır.\n\n442 sayılı Kanun ve 5442 sayılı Kanun uyarınca bu talebin değerlendirilmesinde hangi makam ve ölçütler belirleyicidir?',
        [
          'Köyden mahalle ayrılarak yeni köy kurulması için yalnızca muhtarın izni yeterlidir.',
          'Ayrılma ve yeni köy kurulması talebi 5442 m.2/C kapsamında idari incelemeye tabidir; Sağlık ile Çevre, Şehircilik ve İklim Değişikliği Bakanlıklarının görüşü üzerine İçişleri Bakanlığının kararıyla sonuçlandırılır ve sadece nüfus değil coğrafi/sosyoekonomik bütünlük de dikkate alınır.',
          'Nüfus 150’yi geçtiği için mahalle aynı gün otomatik köy sayılır.',
          'Bu kararı yalnızca il genel meclisi verir.',
          'Yeni köy kurulması için yalnızca TBMM kanunu gerekir.',
        ],
        1,
        '5442 sayılı İl İdaresi Kanunu m.2/C’ye göre bir mahalle veya bağlı yerin köyden ayrılarak müstakil köy hâline getirilmesi, Çevre, Şehircilik ve İklim Değişikliği ile Sağlık Bakanlıklarının görüşü alınarak **İçişleri Bakanlığının kararıyla** olur (il veya ilçe kurulması kanunla, köy kurulması İçişleri Bakanlığı kararıyladır).',
        '442 s. K. m. 1–2; 5442 s. K. m. 2/C'
      ),
      q(
        11,
        8,
        'İleri',
        'Olay: (F) Köyünde köy sınır kâğıdı hazırlanırken, köy sınırlarının dışına düşen ve tarıma elverişli olmayan devlet arazisi ile köye ait bir baltalık orman parçası tartışma konusu olmuştur.\n\n442 sayılı Kanun m.4 uyarınca köy sınır kâğıdında belirtilmesi gereken temel hususlar arasında aşağıdakilerden hangisi yer alır?',
        [
          'Yalnızca köy muhtarının şahsi tarlalarının yüzölçümü',
          'Yalnızca köydeki traktör ve büyükbaş hayvan sayısı',
          'Köyün dört tarafındaki sınır işaretleri, varsa komşu köylerle olan sınır çizgileri ve köyün ortak yararlanmasına bırakılmış otlak, yaylak, baltalık gibi orta mallarının sınır içinde veya ortak alanda nasıl yer aldığı',
          'Köyde oturan tüm vatandaşların vergi sicil numaraları',
          'İl özel idaresinin köy yolları ihale bedelleri',
        ],
        2,
        '442 sayılı Köy Kanunu m.4’te köy sınır kâğıdının tanziminde sınırların tepe, dere, yol gibi sabit noktalardan başlayarak köyün dört yanını ve komşu köylerle sınırını, ayrıca merayı/baltalığı açıkça gösterecek biçimde düzenleneceği hükme bağlanmıştır.',
        '442 s. K. m. 4'
      ),
      q(
        11,
        9,
        'İleri',
        'Olay: (G) Köyünün nüfusu köyden kente göç nedeniyle son yıllarda azalmış ve resmi nüfus sayımında 95 kişiye düşmüştür. Köy ihtiyar meclisi üyeleri köy tüzel kişiliğinin durumunun ne olacağını kaymakama sormuştur.\n\n442 sayılı Kanun m.87 ve 5442 sayılı Kanun m.2 çerçevesinde nüfusu 150’nin altına düşen bu köyün hukuki akıbeti nasıldır?',
        [
          'Nüfusu 150’nin altına düşen köy ertesi gün kendiliğinden kaybolur.',
          'Köy muhtarı köyü komşu belediyeye tek başına devredebilir.',
          'Köyün nüfusu 50’nin altına düşmedikçe hiçbir işlem yapılamaz.',
          'Nüfusu 150’den aşağı düşen köylerin tüzel kişiliğinin kaldırılarak en yakın köye (veya uygun belediyeye) bağlanması işlemi 5442 m.2/C usulü çerçevesinde idari kararla (ilgili görüşler üzerine İçişleri Bakanlığı kararı) yapılabilir; idari karar alınmadan tüzel kişilik kendiliğinden sona ermez.',
          'Köy derhal belde belediyesine dönüştürülür.',
        ],
        3,
        '442 sayılı Kanun m.87 ile 5442 m.2/C uyarınca bir köyün kaldırılması veya bir başka köye bağlanması, nüfusun 150’nin altına düşmesi gibi nedenlerle **İçişleri Bakanlığının kararı** ile (il idare kurulu vb. görüşlerle) gerçekleşir; idari işlem tesis edilmedikçe köy tüzel kişiliği kendiliğinden ortadan kalkmaz.',
        '442 s. K. m. 87; 5442 s. K. m. 2/C'
      ),
      q(
        11,
        10,
        'İleri',
        'Olay: (H) Köyünde bulunan ve köyün yüzyıllardır ortak kullandığı köy meydanı ile köy çeşmesinin bulunduğu taşınmazı, köy ihtiyar meclisi borçlarını ödemek gerekçesiyle açık artırmayla bir tüccara satmaya karar vermiştir.\n\n442 sayılı Kanun m.2, m.8 ve kamu malları rejimi uyarınca bu satış kararının hukuki durumu nedir?',
        [
          'İhtiyar meclisi köyün her türlü malını istediği gibi satabilir.',
          'Kaymakam onaylarsa köy meydanı ve çeşme satılabilir.',
          'Köy derneği salt çoğunlukla izin verirse satılabilir.',
          'Tüccar köy nüfusuna kayıtlıysa satın alabilir.',
          'Köy meydanı ve köy çeşmesi gibi kamunun doğrudan ortak kullanımına tahsisli köy orta malları/hizmet malları kamu malı statüsünde olup devredilemez, satılamaz ve haczedilemez; bu satış kararı hukuken geçersizdir (yokluk/iptal yaptırımına tabidir).',
        ],
        4,
        '442 sayılı Kanun sistematiğinde ve Türk idare hukukunda köyün cami, mektep, çeşme, meydan, mera, yaylak ve baltalık gibi **orta malları ve kamu hizmetine tahsisli malları** kamu malıdır; tahsis kaldırılmadıkça satılamaz, özel mülkiyete geçirilemez ve haczedilemez.',
        '442 s. K. m. 2, m. 8; 4342 s. K.'
      ),
      q(
        11,
        11,
        'Orta',
        '442 sayılı Köy Kanunu m.1 ve 5393 sayılı Belediye Kanunu m.4 birlikte değerlendirildiğinde, köy ile belediye arasındaki güncel nüfus eşiği ve yasal geçiş ilişkisi nasıldır?',
        [
          '442 m.1’de nüfusu 2.000’in altı köy olarak tanımlanmış olmakla birlikte, güncel 5393 m.4 hükmü gereği yeni belediye kurulabilmesi için yerleşim yeri nüfusunun **5.000 ve üzerinde** olması gerekir (büyükşehir sınırları içinde ise 5216 ve 6360 gereği köy tüzel kişiliği bulunmaz).',
          'Nüfusu 2.001 olan her köy ertesi yıl doğrudan il belediyesine dönüşür.',
          'Büyükşehir illerinde nüfusu 2.000’in altındaki yerleşimler hâlen köy tüzel kişiliğini korur.',
          'Belediye kurulması için nüfusun 500’ü geçmesi yeterlidir.',
          '5393 sayılı Kanun 442 sayılı Kanunu tamamen yürürlükten kaldırmıştır.',
        ],
        0,
        '442 m.1’deki klasik ayrım (2.000 altı köy) yürürlükte olmakla beraber, 2005 sonrası 5393 sayılı Belediye Kanunu m.4 yeni belediye kuruluşunu **5.000 nüfus** şartına bağlamıştır (il ve ilçe merkezleri hariç). Ayrıca büyükşehir olan 30 ilde 6360 sayılı Kanunla tüm köyler mahalleye dönüştürülmüştür.',
        '442 s. K. m. 1; 5393 s. K. m. 4; 6360 s. K.'
      ),
      q(
        11,
        12,
        'İleri',
        'Olay: (I) İlçesine bağlı (P) Köyü ile komşu (R) Köyü arasındaki bir sınır çizgisi 1985 yılında il idare kurulu kararı ve valilik tasdikiyle kesinleşmiştir. Aradan 40 yıl geçtikten sonra (P) Köyü muhtarı sınırı tek taraflı olarak değiştirmek ve komşu köy merasının bir kısmını kendi sınırına katmak için köy derneğini toplayıp karar almıştır.\n\n442 sayılı Kanun m.5–6 ve 5442 m.2 açısından köy derneğinin bu kararının hukuki geçerliliği nedir?',
        [
          'Köy derneği doğrudan sınır değiştiremez; kesinleşmiş köy sınırlarının değiştirilmesi idari usule (5442 m.2 ve 442 m.5 uyarınca ilgili idare kurulu incelemesi ve valilik/İçişleri Bakanlığı kararına) tabidir.',
          'Köy derneği oylamasıyla sınırlar tek taraflı değiştirilebilir.',
          'Muhtar kendi sınır kâğıdını çizip kaymakama bildirirse sınır değişir.',
          '40 yıl geçince komşu köyün merası zamanaşımıyla kazanılır.',
          'Sınır değişikliği yetkisi yalnızca köy ihtiyar meclisinindir.',
        ],
        0,
        'Köy sınırlarının belirlenmesi ve değiştirilmesi köylerin kendi organlarının (köy derneği veya ihtiyar meclisi) tek taraflı kararıyla yapılamaz; 5442 m.2 ve 442 m.5’teki idari sınır tespit ve tasdik prosedürüne uyulması zorunludur.',
        '442 s. K. m. 5–6; 5442 s. K. m. 2'
      ),
      q(
        11,
        13,
        'İleri',
        'Olay: (J) Köyünde köyden kente mevsimlik tarım işçisi olarak 6 ay başka bir ile giden köy sakinleri ile yılın tamamında köyde oturan ailelerin köy tanımı içindeki "köylü / hemşehri" hak ve yükümlülükleri (imece-salma gibi) tartışılmaktadır.\n\n442 sayılı Kanun m.2 ve m.15–16 çerçevesinde köyde ikamet ve köy işlerine katılma yükümlülüğü nasıl değerlendirilir?',
        [
          'Mevsimlik işçiler köyden taşındıkları için artık köy işlerinden ve haklarından tamamen düşerler.',
          'Köyde fiilen oturan ve evi-bağı-tarlası ile köy topluluğunun parçası olan veya ikametgâhını köyde sürdürenler köyün hak ve yükümlülüklerine (kanuni istisnalar ve ihtiyar meclisi takdirleri dâhilinde) tabidir; ancak salma yalnızca köyde oturan ve ödeme gücü bulunan hanelere konur.',
          'Yalnızca tapulu arazisi olanlar köylü sayılır.',
          'Köy işlerine yalnızca erkek nüfus katılır.',
          'Mevsimlik gidenler iki kat salma ödemek zorundadır.',
        ],
        1,
        '442 sayılı Kanun m.2 ve m.16 gereğince köyde evi, bağı, bahçesi veya ikametgâhı bulunanlar köy topluluğunu oluşturur; salma köyde oturan ve ödeme gücü bulunan hane sahiplerinden gelirlerine göre (ihtiyar meclisince) alınır.',
        '442 s. K. m. 2, m. 16'
      ),
      q(
        11,
        14,
        'İleri',
        'Olay: (K) Köyü sınırları içindeki tarihi bir köprü ile köyün ortak su kuyusunun bakım ve korunması konusunda ihtiyar meclisi ile komşu belediye arasında yetki uyuşmazlığı yaşanmıştır.\n\n442 sayılı Kanun m.7–8 uyarınca köy sınırları içindeki bu ortak malların korunması ve dava takibi konusunda köy tüzel kişiliğini kim temsil eder?',
        [
          'İl genel meclisi başkanı',
          'İlçe kaymakamı bizzat',
          'Köy muhtarı (ihtiyar meclisinin kararı ve bilgisi dâhilinde köy tüzel kişiliğinin yürütme organı ve temsilcisi olarak)',
          'Köy bekçisi / korucusu',
          'Köydeki en yaşlı seçmen',
        ],
        2,
        '442 sayılı Kanun m.33 ve m.37 uyarınca köy muhtarı köy işlerinde köy tüzel kişiliğinin başı ve temsilcisidir; köy sınırları ve orta mallarıyla ilgili idari ve yargısal başvurularda köyü temsil eder.',
        '442 s. K. m. 33, m. 37'
      ),
      q(
        11,
        15,
        'Orta',
        '442 sayılı Köy Kanunu m.7 uyarınca köy tüzel kişiliğinin sahip olduğu temel hak ve ehliyetler arasında aşağıdakilerden hangisi **yer almaz**?',
        [
          'Taşınır ve taşınmaz mal edinmek',
          'Köy adına sözleşme yapmak ve kamulaştırma işlemlerini yürütmek',
          'Mahkemelerde davacı ve davalı sıfatıyla taraf olmak',
          'Köy bütçesi oluşturmak ve köy sandığı yönetmek',
          'Köy derneği kararıyla ceza kanunu niteliğinde hapis cezası koymak',
        ],
        4,
        'Anayasa m.38 uyarınca suç ve cezalar yalnızca kanunla konulabilir; köy tüzel kişiliği kamu tüzel kişisi olarak mal edinir, sözleşme yapar, dava açar ve bütçe yönetir ancak köy organları hapis cezası ihdas edemez.',
        'Anayasa m. 38; 442 s. K. m. 7'
      ),
      q(
        11,
        16,
        'İleri',
        'Olay: (L) Köyüne komşu (M) Köyünden ayrılan 45 hanelik bir mahalle, bağlı bulunduğu köyden ayrılarak (L) Köyüne bağlanmak istemektedir.\n\n5442 sayılı İl İdaresi Kanunu m.2/C ve 442 sayılı Kanun çerçevesinde bir mahallenin veya bağlı yerin **bir köyden alınıp başka bir köye bağlanması** işlemi hangi makamın kararıyla yapılır?',
        [
          'Valilik veya ilgili idare kurulu görüşü üzerine **İçişleri Bakanlığının kararı** ile yapılır.',
          'İki köy muhtarının aralarında imzaladığı protokol ile yapılır.',
          'Yalnızca kaymakamın sözlü emriyle yapılır.',
          'İl genel meclisinin 2/3 oyuyla kesinleşir.',
          'İki köyün köy derneklerinin onayı yeterlidir, merkezi idareye sorulmaz.',
        ],
        0,
        '5442 sayılı İl İdaresi Kanunu m.2/C gereğince bir mahallenin veya bağlı yerin bir köyden alınıp başka bir köye bağlanması, iki köyün birleştirilmesi ya da köyün adının değiştirilmesi işlemleri ilgili valilik ve bakanlık görüşleri/usulleri kapsamında **İçişleri Bakanlığının kararı** ile gerçekleşir.',
        '442 s. K. m. 5; 5442 s. K. m. 2/C'
      ),
      q(
        11,
        17,
        'İleri',
        'Olay: (N) İlinde bir belediyenin mücavir alanı köy sınırına kadar genişletilmiş; ancak köyün tüzel kişiliği henüz kaldırılmamıştır.\n\n3194 sayılı İmar Kanunu m.45 ve 442 sayılı Kanun açısından **mücavir alan** içine alınan bu köyün belediye karşısındaki idari statüsü nedir?',
        [
          'Mücavir alana alınan köy, imar mevzuatı bakımından belediyenin kontrol ve yetki kapsamına girse de, tüzel kişiliği (muhtarlığı, ihtiyar meclisi ve köy bütçesi) katılma veya birleşme kararı alınmadıkça köy olarak devam eder.',
          'Mücavir alana girdiği anda köy tüzel kişiliği otomatik olarak sona erer.',
          'Köyün tüm salma gelirleri belediye başkanına geçer.',
          'Muhtar belediye encümeni üyesi olur.',
          'Köy artık 442 sayılı Kanuna hiç tabi olmaz.',
        ],
        0,
        'Mücavir alan, belediye sınırları dışında olup imar mevzuatı bakımından belediyelerin kontrol ve sorumluluğuna verilen alandır (3194 m.45). Bir köyün mücavir alana alınması o köyün tüzel kişiliğini sona erdirmez; 5393 m.8 veya kanuni düzenleme olmadıkça köy tüzel kişiliği varlığını sürdürür.',
        '442 s. K. m. 7; 3194 s. K. m. 45'
      ),
      q(
        11,
        18,
        'İleri',
        'Olay: (O) Köyü sınırları içindeki bir yayla alanında köyün yaylak hakkı bulunduğu hâlde, bir özel kişi yaylaya kalıcı betonarme villa inşa etmeye başlamıştır.\n\n442 sayılı Kanun, 4342 sayılı Mera Kanunu ve 3091 sayılı Kanun çerçevesinde kaymakam ve köy muhtarının kullanabileceği hukuki yetki nedir?',
        [
          'Yaylak özel şahsa ilk oturanın malı sayıldığı için müdahale edilemez.',
          '3091 sayılı Taşınmaz Mal Zilyedliğine Yapılan Tecavüzlerin Önlenmesi Hakkında Kanun kapsamında muhtarın veya idarenin başvurusu üzerine mülki amir (kaymakam/vali) tecavüzü önler ve 4342/3194 sayılı kanunlar gereğince kaçak yapı yıkımı süreci işletilir.',
          'Yalnızca köy derneği kararıyla 10 yıl sonra müdahale edilebilir.',
          'Müdahale yetkisi yalnızca belediye zabıtasındadır.',
          'Köylüler yaylayı özel kişiye kiraya verirse sorun çözülür.',
        ],
        1,
        'Yaylak ve meralara yapılan fuzuli işgal ve tecavüzlerde 3091 sayılı Kanun kapsamında mülki idare amiri (ilçede kaymakam, merkezde vali) tarafından idari yoldan men-i müdahale kararı verilir; ayrıca 4342 sayılı Mera Kanunu ve 3194 sayılı İmar Kanunu yaptırımları uygulanır.',
        '442 s. K. m. 2; 4342 s. K.; 3091 s. K.'
      ),
      q(
        11,
        19,
        'İleri',
        'Olay: (P) Köyünde köy sınır kâğıdı 1950 yılında düzenlenmiş olup sınır noktasındaki büyük bir meşe ağacı yıllar önce kesildiği için komşu köyle sınır noktası fiilen belirsiz hâle gelmiştir.\n\n442 sayılı Kanun m.5–7 ve 5442 m.2’ye göre bu sınır belirsizliğinin giderilmesi usulü aşağıdakilerden hangisidir?',
        [
          'İki köyün muhtarı yeni bir sınır taşı dikip kaymakama bildirmeksizin kesinleştirir.',
          'Sınır belirsizliği mahalle muhtarlığı tarafından çözülür.',
          'İki köyün ihtiyar meclisleri anlaşamazsa ilgili ilçe/il idare kurulu marifetiyle fen/kadastro verileriyle incelenir ve valinin tasdiki (5442 m.2 prosedürü) ile sınır yeniden tespit ve tasdik edilir.',
          'Orman idaresi tek başına yeni sınır çizer.',
          'Belirsiz kalan arazi otomatik olarak belediyeye verilir.',
        ],
        2,
        '442 m.5–6 ve 5442 m.2 gereğince köy sınırlarındaki uyuşmazlık ve belirsizliklerde teknik inceleme yaptırılarak idare kurulu kararı ve valinin tasdikiyle sınır çizgisi hukuken kesinleştirilir.',
        '442 s. K. m. 5–6; 5442 s. K. m. 2'
      ),
      q(
        11,
        20,
        'İleri',
        '442 sayılı Köy Kanunu m.1–11’de düzenlenen köy tüzel kişiliği ve sınır rejimi hakkında aşağıdaki ifadelerden hangisi **yanlıştır**?',
        [
          'Köy tüzel kişiliği kamu tüzel kişiliğine sahiptir.',
          'Köylerin orta malları kamu malı statüsünde olup haczedilemez.',
          'Nüfusu 150’nin altında olan yurtlarda bağımsız köy tüzel kişiliği kurulmaz.',
          'Köy sınırları içindeki iki köyün anlaşamadığı sınır ihtilafını tek başına muhtarların kuracağı kura komisyonu kesin olarak çözer.',
          '5393 sayılı Kanun kapsamında bir köy halk oylaması (plebisit) ve ilgili belediye meclisi kararıyla bir belediyeye katılabilir.',
        ],
        3,
        'Köyler arasındaki sınır ihtilafı kura komisyonuyla çözülmez; 442 m.5 ve 5442 m.2 uyarınca idare kurulu kararı ve valinin tasdiki (farklı illerse İçişleri Bakanlığı kararı) ile çözümlenir. Bu nedenle D seçeneği yanlıştır.',
        '442 s. K. m. 5; 5442 s. K. m. 2'
      ),
    ],
  },
  {
    id: 'kanun-442-test-12',
    testNumber: 12,
    title: 'Test 12 · Mecburi ve İhtiyari İşler, İmece ve Salma Rejimi',
    articleRange: 'm. 12–19',
    focusSummary:
      '442 m.13 ve m.14’teki mecburi vs ihtiyari işler ayrımı, köy derneğinin ihtiyari işleri mecburiye çevirme yetkisi, imece zorunluluğu ve sınırları, salma tarh yetkisinin ihtiyar meclisine ait olması ve köy sandığı bütçesi.',
    durationMinutes: 25,
    questions: [
      q(
        12,
        1,
        'İleri',
        'Olay: (A) Köyünde köy muhtarı ve ihtiyar meclisi şu dört işin yapılması için köy halkını **imece** ile çalışmaya çağırmıştır: (I) Köy içi yolların taş ve çamurlarının temizlenip onarılması; (II) Köy mezarlığının etrafının duvarla çevrilmesi; (III) Köyde ortak bir hamam ve çamaşırlık inşa edilmesi; (IV) Köy meydanında halk kütüphanesi açılması.\n\n442 sayılı Köy Kanunu m.12–15 çerçevesinde bu dört işten hangileri **doğrudan mecburi işler** (ve köy derneği kararına gerek kalmadan imeceyle yürütülebilir işler) arasında yer alır?',
        [
          'I ve II numaralı işler 442 m.13’te sayılan mecburi işlerdendir; III ve IV ise m.14’te sayılan ihtiyari işlerdendir (köy derneğinin kararıyla mecburi hâle getirilmedikçe köylü zorla imece/salmaya tabi tutulamaz).',
          'Dört işin tamamı mecburi iştir.',
          'Yalnızca III ve IV mecburi iştir.',
          'Yalnızca I mecburi iştir; mezarlık çevirmek ihtiyaridir.',
          'Dört işin tamamı ihtiyari iştir.',
        ],
        0,
        '442 sayılı Kanun m.13’te köy içi yolların bakımı/temizlenmesi ve mezarlıkların duvarla çevrilmesi açıkça **mecburi işler** arasında sayılmıştır. Buna karşılık hamam, çamaşırlık ve okuma odası/kitaplık m.14’te sayılan **ihtiyari (köylünün isteğine bağlı)** işlerdendir; ihtiyari işler köy derneğinin çoğunluk kararıyla (ve kaymakam/vali onayıyla) mecburiye çevrilmedikçe zorunlu imece/salma konusu yapılamaz.',
        '442 s. K. m. 12–15'
      ),
      q(
        12,
        2,
        'İleri',
        'Olay: (B) Köyünde, köyün ihtiyari işlerinden biri olan köy pazarı ve kütüphane yapımı işini köyün bütün seçmenleri (Köy Derneği) toplanarak çoğunlukla "köyün mecburi işi" hâline getirmeye karar vermişlerdir. Muhtar ise "ihtiyari işlerin kanunla sabit olduğunu, köy derneğiyle mecburi hâle getirilemeyeceğini" öne sürmüştür.\n\n442 sayılı Kanun m.12 uyarınca muhtarın itirazı hukuka uygun mudur?',
        [
          'Evet, köy derneği ihtiyari işi mecburiye çeviremez.',
          'Hayır; 442 m.12’nin açık hükmü uyarınca köyün isteğine bağlı (ihtiyari) işler **köy derneğinin yarısından fazlasının kararı ve bağlı olduğu kaymakam veya valinin onayı ile** mecburi iş hâline getirilebilir.',
          'Evet, bu yetki yalnızca il genel meclisine aittir.',
          'Hayır, ihtiyar meclisi tek başına ihtiyari işi mecburi yapar.',
          'Evet, ancak Cumhurbaşkanı kararıyla mecburi yapılabilir.',
        ],
        1,
        '442 sayılı Köy Kanunu m.12’ye göre köyün işleri mecburi ve köylünün isteğine bağlı (ihtiyari) olarak ikiye ayrılır; ancak **köylünün isteğine bağlı işlerden biri köy derneğinin yarısından çoğunun isteğiyle (ve ilgili mülki amirlik/kaymakam veya vali onayıyla)** mecburi işler sırasına geçebilir.',
        '442 s. K. m. 12'
      ),
      q(
        12,
        3,
        'İleri',
        'Olay: (C) Köyünde köyün yıllık harcamaları köy sandığındaki mevcut gelirlerle karşılanamadığı için köy halkından ödeme güçlerine göre **salma** toplanmasına karar verilecektir.\n\n442 sayılı Köy Kanunu m.16 ve m.44 uyarınca salma koymaya yetkili organ ve uyulması gereken temel ölçü aşağıdakilerden hangisidir?',
        [
          'Salmayı köy muhtarı tek başına belirler; herkesten eşit miktarda alınır.',
          'Salmayı ilçe kaymakamı belirler.',
          'Salma, **köy ihtiyar meclisince** köyde oturanların ödeme güçleri ve hâl ve vakitleri dikkate alınarak (ve ilgili üst sınırlar/kaymakam denetimi çerçevesinde) yıllık olarak kararlaştırılır.',
          'Salma yalnızca köy derneğinin oy birliğiyle belirlenir.',
          'Salma yalnızca il encümenince tahakkuk ettirilir.',
        ],
        2,
        '442 sayılı Kanun m.16 ve m.44 gereğince köy işlerini görecek para (köy bütçesi) yetmediği takdirde salma **köy ihtiyar meclisi** tarafından, köyde oturanların hâl ve vakitlerine (ödeme güçlerine) göre belirlenerek köy sandığına gelir yazılır.',
        '442 s. K. m. 16, m. 44'
      ),
      q(
        12,
        4,
        'İleri',
        'Olay: (D) Köyünde muhtar, ihtiyar meclisinin mecburi iş kapsamında başlattığı köy içme suyu kanalı kazısı (imece) için köyde yaşayan 70 yaşındaki engelli ve çalışamayacak durumdaki bir köy sakinini bizzat kazmaya katılmadığı gerekçesiyle cezalandırmıştır.\n\n442 sayılı Kanun m.15 ve imece kuralları uyarınca bu ceza hukuka uygun mudur?',
        [
          'Evet, imecede yaş ve sağlık durumuna bakılmaksızın herkes bizzat kazma tutmak zorundadır.',
          'Evet, imece cezası muhtarın şahsi takdirindedir.',
          'İmece yalnızca kadınlar için zorunludur.',
          'Hayır; imece çalışma gücüne sahip köy sakinlerinin mecburi köy işlerinde çalışması esasına dayanır; çalışma gücü olmayan yaşlı ve hastalar imeceye zorlanamaz (imeceye katılamayanlar açısından hukuken makul mazeret/bedel/istisna ilkeleri ve Anayasa m.18 angarya yasağı sınırları dikkate alınır).',
          'Evet, ancak kaymakam onaylarsa ceza uygulanır.',
        ],
        3,
        'Anayasa m.18’de angarya yasaklanmış olup kanunla öngörülen imece ancak 442 sayılı Kanun m.15 çerçevesinde mecburi köy işleri için çalışma gücüne sahip kişiler bakımından öngörülebilir; hasta, yaşlı ve çalışamayacak durumdaki kişilere zorla bedenî çalışma yaptırılarak ceza kesilmesi kanuna ve anayasal ilkelere aykırıdır.',
        'Anayasa m. 18; 442 s. K. m. 15'
      ),
      q(
        12,
        5,
        'Orta',
        '442 sayılı Köy Kanunu m.13’e göre aşağıdakilerden hangisi köyün **mecburi işleri** arasında yer **almaz**?',
        [
          'Köye kapalı yoldan temiz içme suyu getirmek',
          'Köydeki bataklıkları kurutmak ve sıtma/salgın kaynaklarını temizlemek',
          'Köy içinde yollar yapmak, temiz tutmak ve köprüleri onarmak',
          'Köy sınırları içindeki mezarlıkları duvarla çevirmek ve korumak',
          'Köy içinde modern bir spor stadyumu ve alışveriş merkezi inşa etmek',
        ],
        4,
        '442 sayılı Kanun m.13’te sayılan 37 mecburi iş arasında temiz içme suyu getirme, bataklık kurutma, yol ve köprü yapımı-temizliği, mezarlıkların çevrilmesi ve korunması yer alır; modern stadyum ve AVM inşası mecburi iş değildir.',
        '442 s. K. m. 13'
      ),
      q(
        12,
        6,
        'İleri',
        'Olay: (E) Köyünde ihtiyar meclisi, köy gelirlerinin artırılması amacıyla köy sınırlarından geçen devlet karayolunu kullanan yabancı plakalı tırlardan "köy geçiş ücreti ve ayakbastı parası" adı altında yeni bir vergi toplamaya karar vermiştir.\n\nAnayasa m.73 ve 442 sayılı Kanun m.16–17 açısından köy ihtiyar meclisinin bu kararının hukuki sonucu nedir?',
        [
          'Anayasa m.73 (vergilerin kanuniliği ilkesi) ve 442 m.16–17 uyarınca köy organları kanunda açıkça yer almayan bir vergi veya geçiş ücreti ihdas edemez; bu karar açıkça yetkisiz ve hukuka aykırıdır.',
          'Köy ihtiyar meclisi kendi sınırları içinde her türlü vergiyi koyabilir.',
          'Kaymakam onaylarsa tırlardan geçiş ücreti alınabilir.',
          'Bu ücret salma kapsamında sayılır ve geçerlidir.',
          'Köy derneği karar alırsa gümrük benzeri ücret toplanabilir.',
        ],
        0,
        'Anayasa m.73 uyarınca vergi, resim, harç ve benzeri mali yükümlülükler ancak **kanunla** konulur. 442 sayılı Kanun m.16–17’de köy gelirleri (salma, kanuni cezalar, köy malları kirası, yardımlar vb.) sınırlı biçimde sayılmıştır; köy organları yoldan geçen tırlardan yeni bir harç/vergi ihdas edemez.',
        'Anayasa m. 73; 442 s. K. m. 16–17'
      ),
      q(
        12,
        7,
        'İleri',
        'Olay: (F) Köyünde köy ihtiyar meclisi salma miktarını tespit etmiş, ancak köydeki bir kısım varlıklı arazi sahipleri kendilerine yüksek, dar gelirli ailelere ise düşük salma tarh edildiğini ileri sürerek "salmanın köydeki her haneden nüfus başına eşit miktarda alınması gerektiğini" savunmuştur.\n\n442 sayılı Kanun m.16 uyarınca bu itiraz haklı mıdır?',
        [
          'Evet, salma mutlaka her haneden eşit tutarda alınır.',
          'Hayır; 442 m.16’ya göre salma köyde oturanların **hâl ve vakitlerine (ekonomik ve ödeme güçlerine) göre** derecelendirilerek konur; eşit maktu vergi zorunluluğu yoktur.',
          'Evet, ancak meclis üyesi olanlar salmadan tamamen muaftır.',
          'Hayır, salma yalnızca tarlası olmayanlardan alınır.',
          'Salma miktarı kurayla belirlenir.',
        ],
        1,
        '442 sayılı Kanun m.16 ve Anayasa m.73 (mali güce göre vergilendirme/yükümlülük ilkesi) uyarınca salma köyde oturanların hâl ve vakitlerine (ödeme güçlerine) göre ihtiyar meclisince derecelendirilerek takdir edilir.',
        '442 s. K. m. 16; Anayasa m. 73'
      ),
      q(
        12,
        8,
        'İleri',
        'Olay: (G) Köyünde köy sandığına ait paralar muhtar tarafından kendi şahsi banka hesabında tutulmuş ve köy bütçesi yıl sonunda ihtiyar meclisine sunulmamıştır.\n\n442 sayılı Kanun m.17–19 ve m.37 çerçevesinde köy gelirlerinin saklanması ve harcanması usulü nasıldır?',
        [
          'Muhtar paraları şahsi hesabında tutup tek başına harcar.',
          'Köy paraları yalnızca ilçe belediyesi hesabında tutulur.',
          'Köy paraları köy sandığında/köy tüzel kişiliği adına açılan resmî hesapta tutulur; harcamalar ihtiyar meclisinin kararı ve bütçesi çerçevesinde yapılarak belgelenir ve kaymakamlık denetimine tabi tutulur.',
          'Köy sandığı yalnızca nakit altın olarak muhtar evinde saklanır.',
          'Köy paralarının tamamı her ay il özel idaresine yatırılır.',
        ],
        2,
        '442 sayılı Kanun m.17–19 ve m.44 gereğince köy gelirleri köy tüzel kişiliğine ait köy sandığında (resmî hesapta) toplanır; köy bütçesi ve harcamaları ihtiyar meclisinin kararıyla yürütülür ve kaymakam/müfettiş denetimine tabidir.',
        '442 s. K. m. 17–19, m. 44'
      ),
      q(
        12,
        9,
        'Orta',
        '442 sayılı Köy Kanunu m.14’te sayılan **köylünün isteğine bağlı (ihtiyari) işler** arasında aşağıdakilerden hangisi yer alır?',
        [
          'Salgın hastalıkları hükümete bildirmek',
          'Köy halkını bulaşıcı hastalıklardan korumak için bataklık kurutmak',
          'Köy mezarlığını koruma altına almak',
          'Köyde hamam, çamaşırlık, pazar yeri yapmak, köy kitaplığı (okuma odası) açmak ve köy için ortak tarım makineleri almak',
          'Köydeki evlerde hela ve kuyu temizliği zorunluluğu getirmek',
        ],
        3,
        '442 sayılı Kanun m.14’te köyde hamam, çamaşırlık, pazar yeri kurma, okuma odası/kitaplık açma, tarım makineleri alma gibi köyün sosyal ve ekonomik yaşamını geliştiren işler **ihtiyari işler** olarak sayılmıştır. Diğer seçenekler m.13 kapsamındaki mecburi işlerdendir.',
        '442 s. K. m. 13, m. 14'
      ),
      q(
        12,
        10,
        'İleri',
        'Olay: (H) Köyünde 442 sayılı Kanun m.13 uyarınca mecburi işlerden biri olan köy içi taşkın kanalının temizliği için ihtiyar meclisi imece kararı almıştır. Köyde yaşayan (Z) kişisi çalışmaya katılmamıştır. İhtiyar meclisi ise (Z)’nin çalışmadığı günler için bir başkasını onun yerine çalıştırmak ve parasını (Z)’den almak yerine, (Z)’yi 15 gün köy odasında alıkoyma (hapis) cezasına çarptırmıştır.\n\n442 sayılı Kanun m.15, m.48 ve Anayasa m.19 açısından bu işlemin değerlendirilmesi nedir?',
        [
          'Muhtar ve ihtiyar meclisi 15 güne kadar köy hapsi verebilir.',
          'İmeceye katılmayanlara yalnızca il genel meclisi hapis cezası verir.',
          'İmeceye katılmama durumunda köylünün mallarına doğrudan el konulur.',
          'Yalnızca kaymakam onaylarsa 15 gün alıkoyma uygulanabilir.',
          'Anayasa m.19 ve m.38 gereğince hürriyeti bağlayıcı ceza (alıkoyma/hapis) yalnızca mahkemelerce verilebilir; köy ihtiyar meclisinin hiçbir konuda alıkoyma veya hapis cezası verme yetkisi yoktur (yalnızca kanunun öngördüğü idari para cezası / yaptırım usulü uygulanabilir).',
        ],
        4,
        'Anayasa m.19 ve m.38 uyarınca hiç kimse yargı kararı olmadan hürriyetinden yoksun bırakılamaz ve idare hürriyeti bağlayıcı ceza veremez. Köy ihtiyar meclisinin mecburi işlere veya imeceye uymayanlara uygulayabileceği yaptırım ancak kanunda gösterilen idari para cezasıdır (m.48/5326 s.K.).',
        'Anayasa m. 19, m. 38; 442 s. K. m. 15, m. 48'
      ),
      q(
        12,
        11,
        'İleri',
        'Olay: (I) Köyünde tarh edilen yıllık **salma** borcunu ödemeyen bir köy sakini hakkında ihtiyar meclisi tahsilat yöntemini belirlemek istemektedir.\n\n442 sayılı Kanun m.66 ve 6183 sayılı Kanun çerçevesinde köyün kesinleşmiş salma ve idari para cezası alacaklarının tahsil usulü nedir?',
        [
          'Köy alacakları 6183 sayılı Amme Alacaklarının Tahsil Usulü Hakkında Kanun ve 442 sayılı Kanundaki tahsil hükümleri çerçevesinde (köy sandığı/mal sandığı/icra usulleriyle) takip ve tahsil edilir; ancak köyün kamu hizmetine tahsisli malları dışındaki özel borçlu malvarlığına gidilebilir.',
          'Borcunu ödemeyen köylünün köy içindeki tüm vatandaşlık hakları askıya alınır.',
          'Salma yalnızca gönüllü bağış olduğundan tahsili zorunlu değildir.',
          'Muhtar borçlunun evindeki eşyaları mahkeme kararı olmadan satar.',
          'Ödenmeyen salma ilçe belediyesi tarafından ödenir.',
        ],
        0,
        'Köyün salma ve kanuni para cezaları kamu geliri/alacağı niteliğindedir; 442 sayılı Kanun m.66 ile 6183 sayılı Kanun m.1 kapsamındaki kamu alacakları tahsil usulü (442 m.66’daki köy alacaklarının tahsili hükümleriyle uyumlu olarak) çerçevesinde takip ve tahsil edilir.',
        '442 s. K. m. 16, m. 66; 6183 s. K. m. 1'
      ),
      q(
        12,
        12,
        'İleri',
        'Olay: (J) Köyünde köy muhtarı, kendi şahsi tarlasının sulama kanalını açtırmak için köylüyü "imece var" diyerek çalıştırmaya çağırmıştır.\n\n442 sayılı Kanun m.13 ve m.15 açısından bu çağrının hukuki niteliği nedir?',
        [
          'Muhtarın kendi tarlası da köy sınırlarında olduğu için imece kapsamındadır.',
          'İmece yalnızca 442 m.13’teki kamusal/mecburi köy işleri (veya m.12 uyarınca mecburi hâle getirilmiş köy işleri) için istenebilir; muhtarın şahsi menfaati veya özel mülkü için imece çağrısı yapılması Anayasa m.18 (angarya yasağı) ve 442 sayılı Kanuna açıkça aykırıdır ve görevi kötüye kullanma suçunu oluşturabilir.',
          'İhtiyar meclisi onaylarsa muhtarın şahsi tarlası için imece yapılabilir.',
          'Köylü bir defaya mahsus muhtara yardım etmek zorundadır.',
          'Bu çağrı yalnızca kaymakam onayıyla geçerli olur.',
        ],
        1,
        '442 m.15’e göre imece yalnızca kanunda sayılan ve kamusal yarar taşıyan **mecburi köy işleri** için uygulanabilir. Kişilerin özel mülk veya şahsi işleri için ücretsiz çalıştırılması Anayasa m.18’deki angarya yasağını ihlal eder ve TCK m.257 kapsamında görevi kötüye kullanma suçunu gündeme getirir.',
        'Anayasa m. 18; 442 s. K. m. 13, m. 15'
      ),
      q(
        12,
        13,
        'İleri',
        'Olay: (K) Köyünde köy ihtiyar meclisi, köydeki ağaçlandırma, köy odası ve ortak tarım makinesi alımı gibi işler için köy bütçesi hazırlamıştır.\n\n442 sayılı Kanun m.17–19 ve m.44 uyarınca köy bütçesinin **hazırlanması, kabulü ve kesinleşmesi (vesayet denetimi)** süreci nasıldır?',
        [
          'Köy bütçesini yalnızca kaymakam hazırlar.',
          'Köy bütçesi il genel meclisince kabul edilir.',
          'Köy bütçesi muhtar ve köy ihtiyar meclisince hazırlanır; ilçeye bağlı köylerde **kaymakamın**, merkez ilçeye bağlı köylerde ise **valinin onayı/tasdiki** ile kesinleşir.',
          'Köy bütçesi yalnızca köy derneği oylamasıyla kesinleşir.',
          'Köy bütçesi Sayıştay onayından geçmeden uygulanamaz.',
        ],
        2,
        '442 sayılı Kanun m.44 ve ilgili köy bütçe düzenlemeleri uyarınca köyün yıllık bütçesi muhtar ve ihtiyar meclisince hazırlanıp karara bağlanır; ilçeye bağlı köylerde **kaymakamın**, il merkezine bağlı köylerde **valinin** onay ve denetimi altında uygulanır.',
        '442 s. K. m. 17–19, m. 44'
      ),
      q(
        12,
        14,
        'İleri',
        'Olay: (L) Köyünde köy derneği, köyün ihtiyari işlerinden biri olan köy içi küçük bir dere üstüne yaya köprüsü ve köy odası yapılmasını oylayarak mecburi iş hâline getirmeye karar vermiştir. Toplantıya köydeki 200 seçmenden 85’i katılmış ve 60 kişi kabul oyu kullanmıştır.\n\n442 sayılı Kanun m.12 ve m.20 açısından bu karar hukuken ihtiyari işi mecburi işe dönüştürür mü?',
        [
          'Evet, toplantıya katılan 85 kişinin salt çoğunluğu (43 oy) aşıldığı için geçerlidir.',
          'Evet, 60 oy her durumda yeterlidir.',
          'Evet, kaymakam onaylarsa 60 oyla da geçerlidir.',
          'Hayır; 442 m.12 uyarınca köylünün isteğine bağlı işlerden birinin mecburi hâle getirilebilmesi için **köy derneğinin (köydeki tüm seçmenlerin) yarısından fazlasının** oyu gerektiğinden, 200 seçmende en az 101 oy olmadan karar alınamaz (ayrıca mülki amir onayı da gerekir).',
          'Hayır, bu oylamayı yalnızca ihtiyar meclisi yapabilir.',
        ],
        3,
        '442 sayılı Kanun m.12’de açıkça "köy derneğinin yarısından çoğunun istemesi ve bağlı olduğu kaymakam veya valinin rızası ile" ihtiyari işlerin mecburi iş sırasına geçebileceği hükme bağlanmıştır. 200 seçmenli köy derneğinde yarısından fazlası en az 101 oydur; 60 oy yetersizdir.',
        '442 s. K. m. 12, m. 20'
      ),
      q(
        12,
        15,
        'Orta',
        '442 sayılı Köy Kanunu m.16–18 çerçevesinde aşağıdakilerden hangisi **köy sandığının (köy bütçesinin)** gelir kaynakları arasında **yer almaz**?',
        [
          'Köy ihtiyar meclisince konulan salma gelirleri',
          'Köyün vakıf, mera/yaylak dışındaki gelir getiren tarla, bağ, değirmen ve dükkân gibi mallarının kira/işletme gelirleri',
          'Köy ihtiyar meclisinin kanuna uygun olarak verdiği idari para cezaları',
          'Devlet veya il özel idaresinden yapılan bağış ve yardımlar',
          'Köy sınırları içindeki tüm vatandaşların gelir vergilerinin %25’i',
        ],
        4,
        'Gelir vergisi merkezi idarenin genel bütçe vergi geliridir; köylerin gelir vergisinden %25 doğrudan pay alma yetkisi yoktur. Diğer şıklar 442 m.17’de sayılan köy gelirleri arasındadır.',
        '442 s. K. m. 17'
      ),
      q(
        12,
        16,
        'İleri',
        'Olay: (M) Köyünde köy ihtiyar meclisi, köy bütçesinin giderleri arasında: (1) Köy kâtibinin ve köy korucusunun ücretini, (2) Köyün mecburi işlerinden içme suyu hattı bakım masrafını ve (3) Köy muhtarının seçim kampanyası borçlarını ödeme kalemlerini koymuştur.\n\n442 sayılı Kanun m.18 ve kamu harcama ilkeleri uyarınca bu gider kalemlerinden hangisi hukuka aykırıdır?',
        [
          '(3) numaralı kalem (muhtarın şahsi seçim kampanyası borcu) kamu hizmeti gideri olmadığından hukuka aykırıdır; (1) ve (2) ise köy giderlerindendir.',
          'Üç gider kalemi de hukuka uygundur.',
          'Yalnızca (1) numaralı kalem hukuka aykırıdır.',
          '(2) numaralı kalem yalnızca il özel idaresince ödenebilir.',
          'Üç gider kalemi de hukuka aykırıdır.',
        ],
        0,
        '442 sayılı Kanun m.18 ve m.68–86 uyarınca köy korucusu ve köy kâtibinin ücretleri ile köyün mecburi işlerine ilişkin yapım-bakım harcamaları köy bütçesinden yapılır; buna karşın muhtarın şahsi seçim kampanyası giderleri köy tüzel kişiliğinin gideri olamaz.',
        '442 s. K. m. 18'
      ),
      q(
        12,
        17,
        'İleri',
        'Olay: (N) Köyünde yaz aylarında bulaşıcı hastalık riskine karşı açık lağım çukurlarının kapatılması ve evlerdeki kuyuların temizlenmesi için muhtar ihtiyar meclisi kararıyla köylülere belirli bir süre vermiştir.\n\n442 sayılı Kanun m.13’e göre çevre ve halk sağlığıyla ilgili bu temizlik görevlerinin niteliği nedir?',
        [
          'Bunlar köyün mecburi işleri (m.13) kapsamındadır ve köylünün sağlık ve temizlik kurallarına uymaması hâlinde kanundaki yaptırımlar uygulanır.',
          'Bunlar tamamen ihtiyari işlerdir.',
          'Bu görevler yalnızca belediyelere aittir, köylerde yapılamaz.',
          'Bu işler için yalnızca Sağlık Bakanlığı ekip gönderir, köy halkına görev düşmez.',
          'İhtiyar meclisi sağlık konularında karar alamaz.',
        ],
        0,
        '442 sayılı Kanun m.13’te köy sağlığı ve temizliğiyle ilgili önlemler (kapalı helalar/lağım çukurları, su kaynaklarının temiz tutulması, bataklıkların kurutulması, gübreliklerin evlerden uzaklaştırılması vb.) köyün **mecburi işleri** arasında ayrıntılı şekilde sayılmıştır.',
        '442 s. K. m. 13'
      ),
      q(
        12,
        18,
        'İleri',
        'Olay: (O) Köyünde mecburi işlerden olan köy yolunun bakımına ilişkin masraflar hem köy sandığı gelirleriyle hem de il özel idaresinin verdiği destekle karşılanmaktadır. Ancak komşu belediyenin sınırları içinde kalan ve yalnızca o belediyenin mahallesine giden bir sokak için (O) Köyü ihtiyar meclisi kendi köy bütçesinden harcama yapma kararı almıştır.\n\n442 sayılı Kanun m.12–18 ve m.40 açısından bu kararın hukuki sonucu nedir?',
        [
          'Köy bütçesinden her yere serbestçe harcama yapılabilir.',
          'Köy tüzel kişiliğinin görev alanı kendi köy sınırları ve köy hizmetleriyle sınırlı olduğundan, başka bir belediyenin görev alanındaki mahalle sokağı için köy bütçesinden harcama yapılması köylünün faydasına olmayan ve yetki dışı bir karar olup kaymakam (veya merkezde vali) tarafından 442 m.40 uyarınca bozulabilir.',
          'Karar yalnızca il genel meclisince onaylanırsa geçerli olur.',
          'Bu harcama salmayla geri toplanırsa hukuka uygundur.',
          'Köy ihtiyar meclisinin kararlarını kaymakam bozamaz.',
        ],
        1,
        '442 sayılı Kanun m.40 uyarınca köy muhtarının ve ihtiyar meclisinin köylünün faydasına olmayan veya kanuna aykırı kararlarını kaymakam (merkezde vali) bozabilir. Başka bir belediyenin görev alanındaki yol için köy bütçesinden karşılıksız harcama yapılması köyün görev alanı dışındadır.',
        '442 s. K. m. 18, m. 40'
      ),
      q(
        12,
        19,
        'İleri',
        'Olay: (P) Köyünde yaşayan ancak hiçbir tarım arazisi, geliri ve ödeme gücü bulunmayan muhtaç bir yaşlı vatandaşa köy ihtiyar meclisi yüksek miktarda yıllık salma borcu tahakkuk ettirmiştir.\n\n442 sayılı Kanun m.16 ve m.40 uyarınca kaymakamın bu salma kararı karşısında izleyeceği yol nedir?',
        [
          'Kaymakam müdahale edemez; salma miktarı kesindir.',
          'Kaymakam yaşlının salma borcunu doğrudan başka bir köylüye kendi imzasıyla aktarır.',
          'Salma ödeme gücü (hâl ve vakit) esasına aykırı ve köylünün zararına olduğundan, kaymakam 442 m.40 (ve m.44) çerçevesinde kararı bozarak/onaylamayarak yeniden ölçülü şekilde değerlendirilmek üzere köy ihtiyar meclisine iade eder (ancak kaymakam bizzat yeni salma cetveli düzenleyip koyamaz).',
          'Kaymakam köy muhtarını aynı gün doğrudan hapse atar.',
          'Yaşlı vatandaş yalnızca Danıştaya dava açabilir.',
        ],
        2,
        '442 m.16 gereğince salma kişilerin hâl ve vakitlerine göre tarh edilir; ayrıca m.40 gereğince kaymakam köylünün zararına olan kararı bozabilir, ancak **ikame yasağı** nedeniyle muhtarın/ihtiyar meclisinin yerine geçip yeni karar alamaz; kararın kanuna uygun biçimde yeniden alınmasını ister.',
        '442 s. K. m. 16, m. 40'
      ),
      q(
        12,
        20,
        'İleri',
        '442 sayılı Köy Kanunu m.12–19 hükümlerinde yer alan **imece ve salma** arasındaki temel fark aşağıdakilerin hangisinde doğru özetlenmiştir?',
        [
          'İmece nakdi para ödemesi, salma ise bedenen çalışma yükümlülüğüdür.',
          'İmece yalnızca köy derneğince, salma yalnızca kaymakamca uygulanır.',
          'Her ikisi de yalnızca ihtiyari işler için uygulanır.',
          'İmece köyün mecburi işlerinde köy halkının bedenen çalışması yükümlülüğü iken; salma köy işlerini görecek para (bütçe) yetmediği zaman köylüden ödeme güçlerine göre alınan mali (parasal) yükümlülüktür.',
          'Salma yalnızca erkeklerden, imece yalnızca kadınlardan alınır.',
        ],
        3,
        '442 sayılı Kanun m.15 ve m.16 arasındaki temel ayrım budur: **İmece**, mecburi köy işlerinde bedenen çalışma yükümlülüğüdür; **salma** ise köy bütçesinin yetmediği hâllerde köy ihtiyar meclisince ödeme gücüne göre tarh edilen parasal/mali katkıdır.',
        '442 s. K. m. 15, m. 16'
      ),
    ],
  },
];
