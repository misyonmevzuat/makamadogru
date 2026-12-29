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

export const LAW_5355_P17_18: AnayasaTestPack[] = [
  {
    id: 'kanun-5355-test-17',
    testNumber: 17,
    title: 'Test 17 · Ülke Düzeyinde Birlikler (TBB) ve Özel Kanunlu Birlik Rejimleri',
    articleRange: 'm. 19–20',
    focusSummary:
      'Türkiye Belediyeler Birliği (TBB) ve İl Özel İdareleri Birliği gibi ülke düzeyinde kurulan birliklerin özel statüsü, bütün belediyelerin doğal üyeliği, TBB meclisi ve 15 kişilik encümeni, TBB’nin ikincilik yasağı (tek birlik kuralı) ve Sulama Birliklerinin 6172 sayılı Kanunla ayrılan rejimi.',
    durationMinutes: 25,
    questions: [
      q(
        17,
        1,
        'İleri',
        'Olay: (A) bölgesindeki 15 belediyenin belediye başkanları bir araya gelerek "Mevcut Türkiye Belediyeler Birliği’ne (TBB) alternatif olarak sadece kendi bölgemizin ve tüm Türkiye’deki ilçe belediyelerinin haklarını savunacak ikinci bir Ulusal Belediyeler Birliği kuralım" girişimiyle tüzük hazırlamış ve izin başvurusunda bulunmuşlardır.\n\n5355 sayılı Kanun m. 20/1 uyarınca bu başvurunun hukuki akıbeti nedir?',
        [
          'Başvuru reddedilir; 5355 m. 20 uyarınca il özel idareleri ve belediyeler için ülke düzeyinde mahalli idarelerin menfaatlerini korumak ve temsil etmek üzere yalnızca birer adet birlik kurulabilir, ikinci bir ülke düzeyi belediyeler birliği kurulamaz.',
          'Başvuru kabul edilir; Türkiye’de her coğrafi bölge için ayrı ulusal belediyeler birliği kurulabilir.',
          'Yalnızca büyükşehir olmayan illerde ikinci bir Türkiye Belediyeler Birliği kurulmasına izin verilir.',
          'Yeni kurulacak ulusal birlik için Cumhurbaşkanı iznine gerek yoktur, 15 belediye imzası yeterlidir.',
          'Mevcut TBB kapatılarak otomatik olarak yeni başvuruyu yapan 15 belediyeye devredilir.'
        ],
        0,
        '5355 sayılı Kanun m. 20’nin açık hükmüne göre mahalli idarelerin menfaatlerini korumak, gelişmelerine yardımcı olmak, personelini eğitmek ve belediyeler/il özel idareleri arasında işbirliğini sağlamak amacıyla il özel idareleri ve belediyeler için "ülke düzeyinde yalnızca birer birlik" kurulabilir. Türkiye Belediyeler Birliği yanında ikinci bir ulusal birlik kurulamaz.',
        '5355 s. MİBK m. 20/1'
      ),
      q(
        17,
        2,
        'İleri',
        'Olay: Yerel seçimlerin ardından yeni kurulan bir ilçe belediyesinin başkanı, Türkiye Belediyeler Birliği’ne (TBB) üye olup olmamak konusunda belediye meclisine "Üye olursak her yıl katılma payı ödeyeceğiz, o yüzden TBB’ye hiç üye olmayalım" teklifini getirmiştir.\n\n5355 sayılı Kanun m. 20 çerçevesinde yeni kurulan belediyenin TBB üyeliği hakkındaki doğru hüküm hangisidir?',
        [
          'Yeni kurulan belediye kendi meclis kararıyla TBB üyeliğini tamamen reddedebilir.',
          'TBB’ye yalnızca büyükşehir ve il belediyeleri üye olabilir; ilçe belediyeleri katılamaz.',
          '5355 m. 20 gereğince Türkiye’deki bütün belediyeler Türkiye Belediyeler Birliğinin doğal (kanuni) üyesidir; üyelik belediyenin isteğe bağlı kararına bırakılmamıştır.',
          'Yeni belediye ancak kurulduktan 5 yıl sonra TBB meclisinin kabulüyle üye olabilir.',
          'TBB üyeliği için belediyenin nüfusunun en az 50.000 olması zorunludur.'
        ],
        2,
        '5355 sayılı Kanun m. 20 uyarınca Türkiye’deki bütün belediyeler Türkiye Belediyeler Birliğinin doğal/kanuni üyesidir. Kuruluşta ve yeni belediye kurulmasında ayrıca birlik meclisinin üyelik kabul kararına veya belediye meclisinin katılma kararına gerek bulunmaz.',
        '5355 s. MİBK m. 20'
      ),
      q(
        17,
        3,
        'İleri',
        'Olay: Türkiye Belediyeler Birliği’nin (TBB) meclisi genel seçimler sonrası toplanmış ve TBB encümeni için seçim yapmıştır. Bir delege, "5355 m. 12’ye göre birlik encümeni başkan dâhil en fazla 7 üyeden oluşabilir, TBB encümenine 14 üye seçilmesi kanuna aykırıdır" diyerek seçime itiraz etmiştir.\n\n5355 sayılı Kanun m. 12 ve m. 20 karşılaştırıldığında bu itiraz hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İtiraz haklıdır; TBB encümeni de dâhil tüm birlik encümenleri en fazla 7 üyeden oluşabilir.',
          'İtiraz haklıdır; TBB’nin encümeni yoktur, sadece meclisi vardır.',
          'İtiraz kısmen haklıdır; TBB encümeni 5 kişiden oluşur.',
          'TBB encümeni seçilmez, tüm büyükşehir belediye başkanları doğrudan encümen üyesidir.',
          'İtiraz haksızdır; 5355 m. 20’de ülke düzeyindeki birlik için özel düzenleme getirilmiş olup TBB birlik encümeni, birlik başkanı ile birlik meclisinin kendi üyeleri arasından seçeceği 14 üyeden (toplam 15 üye) oluşur.'
        ],
        4,
        '5355 sayılı Kanun m. 12 genel mahalli idare birliklerinde encümeni "başkan dâhil en fazla 7 üye" ile sınırlarken; m. 20’de ülke düzeyinde kurulan Türkiye Belediyeler Birliği için özel istisna getirilmiştir: TBB encümeni birlik başkanı ve meclisin kendi üyeleri arasından 1 yıl için seçeceği 14 üye (toplam 15 üye) ile oluşur.',
        '5355 s. MİBK m. 12, 20'
      ),
      q(
        17,
        4,
        'İleri',
        'Olay: (X) ilindeki bir tarımsal sulama işletmesini yürüten Sulama Birliği’nin başkanlık seçimi ve hukuki statüsü üzerine bir seminerde; bir konuşmacı "Sulama birlikleri hâlâ tüm yönleriyle 5355 sayılı Kanun m. 19’a göre mahalli idare birlikleri şeklinde belediyelerce kurulur" demiştir.\n\nMevzuatın güncel gelişimi (6172 sayılı Sulama Birlikleri Kanunu ve 7139 sayılı Kanun değişiklikleri) dikkate alındığında bu görüş neden hatalıdır?',
        [
          'Sulama birlikleri 5355’ten ayrılarak 6172 sayılı Sulama Birlikleri Kanunu’na tabi özel bir kamu tüzel kişiliği rejimi altına alınmıştır (ve 7139 sayılı Kanun sonrasında birlik başkanlarının DSİ/Tarım ve Orman Bakanlığınca kamu görevlileri arasından atanması sistemine geçilmiştir).',
          'Sulama birlikleri doğrudan köy muhtarlarına bağlanarak 442 sayılı Kanun kapsamına alınmıştır.',
          'Sulama birliklerinin tamamı 6360 sayılı Kanun’la büyükşehir belediyelerinin şubesi yapılmıştır.',
          'Sulama birlikleri yalnızca özel hukuk anonim şirketine dönüştürülmüştür.',
          'Sulama birlikleri hiçbir zaman tüzel kişilik sahibi olmamış, il özel idaresinin bürosu kalmıştır.'
        ],
        1,
        'Başlangıçta 5355 m. 19 kapsamında anılan sulama birlikleri, 2011 tarihli 6172 sayılı Sulama Birlikleri Kanunu ile müstakil bir kanuni rejime kavuşturulmuş; ardından 7139 sayılı Kanun’la yapılan köklü değişiklikle su kullanıcılarının seçtiği başkan yerine DSİ’nin teklifi ve Bakan onayıyla kamu görevlisi arasından birlik başkanı atanması sistemine geçilmiştir.',
        '5355 s. MİBK m. 19; 6172 s. Sulama Birlikleri K.'
      ),
      q(
        17,
        5,
        'İleri',
        'Olay: Türkiye Belediyeler Birliği (TBB) meclisinin doğal ve seçilmiş üyeleri belirlenmektedir. Büyükşehir olmayan (K) ilinin il merkezi dışındaki 12 ilçe belediyesi ve 8 belde belediyesi, TBB meclisinde nasıl temsil edileceklerini sormaktadır.\n\n5355 sayılı Kanun m. 20 uyarınca Türkiye Belediyeler Birliği Meclisinin oluşum esasları hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Türkiye’deki bütün ilçe ve belde belediye başkanlarının tamamı TBB meclisinin doğal üyesidir.',
          'TBB meclisinde yalnızca 30 büyükşehir belediye başkanı oy kullanır, il belediyeleri katılamaz.',
          'TBB meclisi üyeleri belediyelerden değil TBMM üyeleri arasından kura ile seçilir.',
          'Bütün büyükşehir belediye başkanları ile il belediye başkanları TBB meclisinin doğal üyesidir; ilçe ve belde belediyeleri ise her ilin belediye başkanları arasından tüzük/kanun esaslarına (her ildeki belediye sayısına orantılı kademeye) göre seçilen temsilcilerle temsil edilir.',
          'TBB meclisine belediye başkanları değil yalnızca belediye meclis kâtipleri katılır.'
        ],
        3,
        '5355 sayılı Kanun m. 20 uyarınca TBB meclisinde bütün büyükşehir ve il belediye başkanları doğal (tabii) üyedir; diğer belediyeler (ilçe ve belde belediyeleri) ise o ildeki belediye sayısına göre kanun ve tüzükte belirlenen oranda kendi belediye başkanları arasından seçtikleri temsilcilerle TBB meclisinde yer alırlar.',
        '5355 s. MİBK m. 20'
      ),
      q(
        17,
        6,
        'İleri',
        'Olay: Türkiye Belediyeler Birliği’nin (TBB) encümeninde görev alacak üyelerin dağılımı sırasında, yalnızca tek bir büyükşehir belediyesinden ve ilçe belediyelerinden değil farklı belediye türlerinden temsil olup olmayacağı ile birlik başkanının kim olabileceği tartışılmıştır.\n\n5355 sayılı Kanun m. 20’ye göre TBB Başkanı aşağıdakilerden hangisi arasından seçilir?',
        [
          'Çevre, Şehircilik ve İklim Değişikliği Bakanlığı müsteşar yardımcıları arasından',
          'Birlik meclisi tarafından kendi üyeleri (belediye başkanları) arasından',
          'Cumhurbaşkanlığı Yerel Yönetim Politikaları Kurulu üyeleri arasından',
          'Valiler arasından doğrudan Cumhurbaşkanınca atanarak',
          'En yaşlı ilçe kaymakamları arasından kura ile'
        ],
        1,
        '5355 sayılı Kanun m. 20 ve m. 9 uyarınca Türkiye Belediyeler Birliği Başkanı, tüm üyeleri belediye başkanlarından oluşan TBB meclisi tarafından kendi üyeleri arasından gizli oyla seçilir.',
        '5355 s. MİBK m. 9, 20'
      ),
      q(
        17,
        7,
        'İleri',
        'Olay: (P) belediyesi, mali sıkıntı içinde olduğunu gerekçe göstererek Türkiye Belediyeler Birliği’ne ödemesi gereken yıllık aidatı (üyelik payını) iki yıldır yatırmamıştır. Bunun üzerine TBB, (P) belediyesinin bir sonraki yıl bütçe payından doğrudan kesinti yapılmasını talep etmiştir.\n\n5355 sayılı Kanun m. 16 ve m. 20 çerçevesinde TBB’nin üyelik aidatlarının tahsili hakkında hangisi doğrudur?',
        [
          'TBB’ye ödenmeyen aidatlar da tıpkı diğer birliklerin katılma payları gibi m. 16 uyarınca belediyenin genel bütçe vergi gelirlerinden ayrılan payından (İller Bankası üzerinden) kesilerek birliğe aktarılabilir.',
          'TBB belediyelerden hiçbir zaman aidat talep edemez, yalnızca bağış toplar.',
          'Ödenmeyen TBB aidatları yalnızca 10 yıl sonra icra yoluyla takip edilebilir, paydan kesilemez.',
          'TBB aidatını ödemeyen belediye TBB üyeliğinden derhal ihraç edilir.',
          'TBB aidatları yalnızca büyükşehir belediyelerinden alınır, ilçe belediyeleri muaftır.'
        ],
        0,
        '5355 sayılı Kanun m. 20 kapsamında üye belediyelerin tüzükte belirlenen (kanuni üst sınırı aşmayan) yıllık birlik paylarını/aidatlarını ödemeleri gerekir; ödenmemesi hâlinde m. 16’daki genel mekanizma işleyerek genel bütçe vergi gelirlerinden ayrılan belediye paylarından kesinti suretiyle tahsil edilir.',
        '5355 s. MİBK m. 16, 20'
      ),
      q(
        17,
        8,
        'İleri',
        'Olay: Bir büyükşehir belediyesi uluslararası alanda Avrupa Konseyi Yerel ve Bölgesel Yönetimler Kongresi benzeri yurt dışı yerel yönetim ağlarıyla işbirliği yapmak, diğer ülkelerin belediyeleriyle kardeş şehir projeleri ve yurt dışı birlik üyelikleri kurmak istemektedir.\n\n5355 sayılı Kanun, 5393 m. 74 ve Anayasa m. 127 çerçevesinde belediyelerin uluslararası kuruluşlara/birliklere üyeliği ve yurt dışı ilişkileri hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Belediyeler hiçbir yabancı belediye veya uluslararası kuruluşla işbirliği yapamaz.',
          'Uluslararası teşkilatlara üyelik için yalnızca belediye başkanının şahsi mektubu yeterlidir.',
          'Türkiye Belediyeler Birliği tüm belediyelerin dışişleri temsilciliğini devralıp bakanlık yerine geçer.',
          'Belediyeler yalnızca komşu sınır ilçeleriyle ilişkide olabilir, Avrupa ağlarına üye olamaz.',
          '5393 m. 74 uyarınca belediyeler, belediye meclisi kararıyla ve Çevre, Şehircilik ve İklim Değişikliği Bakanlığının izniyle (dış politikaya ve uluslararası anlaşmalara uygun olarak) uluslararası mahalli idare teşkilatlarına üye olabilir ve kardeş kent ilişkisi kurabilir; ayrıca m. 20 uyarınca TBB de belediyeleri uluslararası düzeyde temsil eder.'
        ],
        4,
        '5393 sayılı Kanun m. 74 uyarınca belediyeler meclis kararı ve ÇŞİDB izniyle uluslararası yerel yönetim teşkilatlarına üye olabilir ve ortak projeler yürütebilir; 5355 m. 20 çerçevesinde de Türkiye Belediyeler Birliği belediyeleri ulusal ve uluslararası düzeyde temsil görevini üstlenir.',
        '5355 s. MİBK m. 20; 5393 s. Bel. K. m. 74'
      ),
      q(
        17,
        9,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu m. 20 uyarınca Türkiye Belediyeler Birliği’nin (TBB) asli görev ve faaliyet alanları arasında aşağıdakilerden hangisi yer almaz?',
        [
          'Belediyelerin hak ve menfaatlerini korumak ve görüş bildirmek',
          'Belediye personeline ve yöneticilerine yönelik eğitim, danışmanlık ve rehberlik sağlamak',
          'Üye belediyelerin sınırları içindeki tüm imar planlarını ve yapı ruhsatlarını bizzat onaylayıp belediye meclislerinin yerine geçmek',
          'Belediyeler arasında bilgi paylaşımını, işbirliğini ve ortak proje geliştirmeyi desteklemek',
          'Belediyeleri ulusal ve uluslararası platformlarda temsil etmek'
        ],
        2,
        'TBB bir koordinasyon, eğitim, danışmanlık ve temsil birliği olup belediyelerin kendi kanuni yetki alanlarına giren imar planı onayı veya ruhsat verme gibi yürütme/karar yetkilerini devralmaz ve belediye meclislerinin yerine geçmez.',
        '5355 s. MİBK m. 20'
      ),
      q(
        17,
        10,
        'İleri',
        'Olay: 6360 sayılı Kanun sonrasında Türkiye’de 51 ilde il özel idareleri varlığını sürdürürken, 30 büyükşehir ilinde il özel idareleri kaldırılmıştır. 5355 sayılı Kanun m. 20 uyarınca il özel idareleri için ülke düzeyinde kurulabilecek tek birlik (İl Özel İdareleri Birliği) ile ilgili aşağıdaki değerlendirmelerden hangisi doğrudur?',
        [
          '30 büyükşehir ilindeki valiler hâlâ İl Özel İdareleri Birliğinin doğal başkanıdır.',
          'İl özel idareleri hiçbir zaman ülke düzeyinde birlik kuramaz; m. 20 sadece belediyeler içindir.',
          'İl Özel İdareleri Birliğine 51 il özel idaresi yanında köylerin tamamı da zorunlu olarak doğal üyedir.',
          '5355 m. 20 hem belediyeler hem de il özel idareleri için ülke düzeyinde birer birlik kurulabilmesine imkân tanır; günümüzde yalnızca büyükşehir olmayan 51 ildeki il özel idareleri tüzel kişiliğini koruduğundan temsil kapsamı mevcut il özel idareleri üzerinden işler.',
          'İl Özel İdareleri Birliği 5302 sayılı Kanun’la yasaklanmıştır.'
        ],
        3,
        '5355 sayılı Kanun m. 20 metni "İl özel idareleri ve belediyeler, ... ülke düzeyinde yalnızca birer birlik kurabilirler" hükmünü içerir. 6360 sayılı Kanunla 30 büyükşehir ilindeki il özel idareleri kaldırıldığı için bugün mevcut tüzel kişiliğe sahip 51 il özel idaresi söz konusudur.',
        '5355 s. MİBK m. 20; 6360 s. K. m. 1'
      ),
      q(
        17,
        11,
        'İleri',
        'Olay: Türkiye Belediyeler Birliği’nin (TBB) bütçesinden bir ilçe belediyesine araç/ekipman hibesi veya proje desteği sağlanmak istenmektedir. Muhalefetteki bir meclis üyesi, "TBB sadece eğitim semineri verebilir, hiçbir belediyeye araç/malzeme veya proje desteği veremez" demiştir.\n\n5355 sayılı Kanun m. 20 ve TBB’nin görevleri çerçevesinde bu itiraz hakkında hangisi doğrudur?',
        [
          'İtiraz haklıdır; TBB hiçbir belediyeye maddi veya teknik ekipman desteği sağlayamaz.',
          'TBB yalnızca büyükşehir belediyelerine araç verebilir, ilçe belediyelerine veremez.',
          'Araç desteği verilebilmesi için her seferinde TBMM’den ayrı kanun çıkarılması gerekir.',
          'TBB yalnızca yurt dışındaki kardeş belediyelere araç hibe edebilir.',
          '5355 m. 20 uyarınca TBB, belediyelerin gelişmelerine yardımcı olmak, teknik ve mali imkânlarıyla belediyeler arasında işbirliği ve destek sağlamak amacıyla belediyelere proje, eğitim, teknik yardım ve mevzuata uygun ekipman/araç desteği sağlayabilir.'
        ],
        4,
        '5355 sayılı Kanun m. 20 TBB’nin görevleri arasında belediyelerin gelişmesine yardımcı olmak, teknik ve mali kapasiteyi güçlendirmek ve ortak hizmetleri desteklemek yer alır; bu kapsamda TBB tüzüğü ve bütçe kararları doğrultusunda üye belediyelere teknik yardım ve ekipman/araç desteği sağlanabilmektedir.',
        '5355 s. MİBK m. 20'
      ),
      q(
        17,
        12,
        'İleri',
        'Olay: (K) ilinin 20 ilçe ve 10 belde belediyesi bulunan büyükşehir olmayan yapısında, Türkiye Belediyeler Birliği’ne seçilecek delegelerin belirlenmesi için ildeki belediye başkanları valinin çağrısıyla toplanmıştır. İl belediye başkanı "Ben zaten doğal üyeyim, ayrıca ilçe ve beldelerin seçeceği delege seçiminde de aday olup iki oy kullanacağım" demiştir.\n\n5355 sayılı Kanun m. 20 uyarınca bu durum hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İl belediye başkanı mecliste iki kişilik oy hakkına sahip olabilir.',
          'İlçe ve belde belediyelerinin temsilcilerini il belediye başkanı tek başına atar.',
          'İl belediye başkanı ve büyükşehir belediye başkanları zaten TBB meclisinin doğal (tabii) üyesidir; ildeki diğer belediye başkanları ise kendi aralarından TBB meclisine seçilecek delegeleri seçerler ve her üyenin mecliste tek oy hakkı vardır.',
          'Vali ilçe belediyeleri adına bizzat TBB meclisinde oy kullanır.',
          'Belde belediyeleri hiçbir şekilde TBB meclisine temsilci gönderemez.'
        ],
        2,
        '5355 sayılı Kanun m. 20 gereğince bütün büyükşehir ve il belediye başkanları TBB meclisinin doğal üyesidir; ildeki ilçe ve belde belediye başkanları ise kanundaki oran çerçevesinde kendi aralarından TBB meclisi temsilcilerini seçerler. Bir üyenin çift üyelik veya çift oy kullanması temsil eşitliğine aykırıdır.',
        '5355 s. MİBK m. 20'
      ),
      q(
        17,
        13,
        'İleri',
        'Olay: 5355 sayılı Kanun m. 20’de belirtilen ülke düzeyindeki birlik ile aynı il içindeki 3 belediyenin kurduğu yerel atıksu birliği arasında kuruluş, tüzük değişikliği ve üyelik esasları yönünden karşılaştırma yapılmaktadır.\n\nAşağıdaki karşılaştırmalardan hangisi doğrudur?',
        [
          'Yerel birliğe katılım belediye meclisi ve birlik meclisi kararıyla (isteğe bağlı/zorunlu) olurken, TBB’ye bütün belediyeler kanun gereği doğal üyedir; yerel birlik encümeni en fazla 7 kişiyken TBB encümeni başkan + 14 üye = 15 kişidir.',
          'Her iki birliğe de üyelik tamamen isteğe bağlıdır ve encümenleri en fazla 5 kişidir.',
          'Yerel birlikler tüzük yapamazken sadece TBB’nin tüzüğü bulunur.',
          'TBB’nin tüzel kişiliği yoktur; yerel birliklerin ise kamu tüzel kişiliği vardır.',
          'Yerel birlikler Sayıştay denetimine tabi değildir, yalnızca TBB denetlenir.'
        ],
        0,
        '5355 sayılı Kanun’da yerel birlikler (m. 3–17) ile ülke düzeyi birlikler (m. 20) arasında kritik farklar vardır: (1) Tüm belediyeler TBB’nin doğal üyesidir, (2) TBB’den aynı türden ikinci bir birlik kurulamaz, (3) TBB encümeni başkan + 14 üyeden (toplam 15 kişi) oluşurken genel birlik encümeni başkan dâhil en fazla 7 üyedir.',
        '5355 s. MİBK m. 3–17, 20'
      ),
      q(
        17,
        14,
        'İleri',
        'Olay: (M) ilinde bir özel kanunla veya 5355 öncesi düzenlemeyle kurulmuş eski bir "Turizm ve Kaplıca Birliği"nin organ yapısı 5355 sayılı Kanun’la uyumlu değildir (birlik encümeni 11 kişiden oluşmakta ve başkan dışarıdan belediye meclisi olmayan bir iş insanıdır).\n\n5355 sayılı Kanun’un yürürlüğü ve geçiş ilkeleri (Geçici Madde 1 ve genel uyum) uyarınca eski birliklerin durumu nasıl değerlendirilir?',
        [
          'Eski birlikler sonsuza dek 5355’ten muaf olarak eski kurallarla çalışmaya devam eder.',
          '5355 sayılı Kanun’un yürürlüğe girmesiyle mevcut mahalli idare birliklerinin tüzüklerini ve organ yapılarını kanundaki zorunlu hükümlere (üye temsili, encümen üst sınırı, organların seçilmiş üyelerden oluşması vb.) uyarlaması öngörülmüştür.',
          'Eski birliklerin tamamı hiçbir tasfiye yapılmadan doğrudan büyükşehir belediyesine devredilmiştir.',
          'Eski birliklerin encümenleri doğrudan Yargıtay üyelerinden oluşturulmuştur.',
          'Birlik başkanının dışarıdan iş insanı olması her dönemde kanuna uygundur.'
        ],
        1,
        '5355 sayılı Kanun’un geçici maddeleri ve genel emredici düzeni gereğince, Kanunun yürürlüğünden önce kurulmuş olan mahalli idare birliklerinin tüzüklerini ve organ oluşumlarını belirli süre içinde 5355 sayılı Kanun hükümlerine uygun hâle getirmesi zorunlu tutulmuştur; kanuna aykırı dışarıdan başkan ataması veya şişirilmiş encümen sürdürülemez.',
        '5355 s. MİBK m. 9, 12, Geçici m. 1'
      ),
      q(
        17,
        15,
        'İleri',
        'Olay: Türkiye Belediyeler Birliği (TBB) meclisinin olağan toplantısında tüzük değişikliği önerisi görüşülmektedir. Tüzük değişikliği önerisinin yürürlüğe girebilmesi için gerekli karar nisabı ve onay mercii sorulmaktadır.\n\n5355 sayılı Kanun m. 5 ve m. 20 birlikte değerlendirildiğinde TBB tüzüğünün değiştirilme usulü aşağıdakilerden hangisidir?',
        [
          'TBB encümeninin salt çoğunluğu ve valinin onayıyla kesinleşir.',
          'TBB meclisinin basit çoğunluğu ve TBB başkanının onayı yeterlidir.',
          'Bütün ilçe belediye meclislerinin ayrı ayrı 2/3 oyu alınmadan TBB tüzüğü değiştirilemez.',
          '5355 m. 5/3 ve m. 20 gereğince birlik meclisinin üye tam sayısının üçte iki çoğunluğunun kararı ve ülke düzeyinde bir birlik olduğu için ilgili Bakanlığın (Çevre, Şehircilik ve İklim Değişikliği Bakanlığı) onayı gerekir.',
          'TBB tüzüğü yalnızca TBMM kararıyla değiştirilebilir.'
        ],
        3,
        '5355 sayılı Kanun m. 5/3 uyarınca tüzük değişikliği birlik meclisinin üye tam sayısının 2/3 çoğunluğuyla kabul edilir ve birden fazla ildeki mahalli idareleri kapsayan birliklerde ilgili Bakanlığın (Çevre, Şehircilik ve İklim Değişikliği Bakanlığı) onayıyla kesinleşir. TBB ülke düzeyinde bir birlik olduğundan onay mercii Bakanlıktır.',
        '5355 s. MİBK m. 5/3, 20'
      ),
      q(
        17,
        16,
        'İleri',
        'Olay: (R) Belediyesinin meclisi, "TBB’nin sunduğu eğitim ve görüşlerden faydalanmıyoruz, bütçemizden kesilen TBB aidatından kurtulmak için TBB’den ayrılma kararı aldık" diyerek 5355 m. 6/2 kapsamında ayrılma bildirimi göndermiştir.\n\n5355 sayılı Kanun m. 6 ve m. 20 birlikte değerlendirildiğinde (R) belediyesinin bu ayrılma kararı hukuken geçerli midir?',
        [
          'Hayır; 5355 m. 20 uyarınca Türkiye’deki tüm belediyeler TBB’nin kanun gereği doğal üyesi olduğundan tek taraflı belediye meclisi kararıyla TBB üyeliğinden çıkılması mümkün değildir.',
          'Evet; mali yıl sonunda (R) belediyesi TBB’den tamamen ayrılır.',
          'Evet; yeter ki ilçe kaymakamı ayrılma kararını onaylasın.',
          'Hayır; yalnızca büyükşehir belediyeleri TBB’den ayrılabilir, ilçe belediyeleri ayrılamaz.',
          'Evet; TBB meclisi onaylarsa ayrılır ve payı yarıya düşer.'
        ],
        0,
        'İsteğe bağlı bölgesel birliklerden m. 6/2 uyarınca mali yıl sonunda ayrılma mümkündür; ancak 5355 m. 20 gereğince TBB bütün belediyelerin doğal üyesi olduğu ülke düzeyi kanuni temsil/koordinasyon birliği niteliğindedir. Dolayısıyla belediyenin kendi meclis kararıyla TBB’den ayrılması hukuken mümkün değildir.',
        '5355 s. MİBK m. 6/2, 20'
      ),
      q(
        17,
        17,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu m. 20 uyarınca Türkiye Belediyeler Birliği’nin (TBB) encümeni kaç kişiden oluşur?',
        [
          'Birlik başkanı dâhil 5 kişiden',
          'Birlik başkanı dâhil 7 kişiden',
          'Birlik başkanı ile birlik meclisinin kendi üyeleri arasından seçeceği 14 üyeden (toplam 15 kişi)',
          'Birlik başkanı ile 20 büyükşehir belediye başkanından (toplam 21 kişi)',
          'Yalnızca 30 büyükşehir belediye başkanından'
        ],
        2,
        '5355 sayılı Kanun m. 20’de TBB encümeninin birlik başkanı ve birlik meclisinin kendi üyeleri arasından 1 yıl için seçeceği 14 üye olmak üzere toplam 15 üyeden oluşacağı açıkça düzenlenmiştir.',
        '5355 s. MİBK m. 20'
      ),
      q(
        17,
        18,
        'İleri',
        'Olay: (D) ilinde belediyeler tarafından kurulan bir mahalli idare birliği ile 6172 sayılı Kanun kapsamında faaliyet gösteren bir sulama birliğinin borçlanma, ihale ve başkanlık seçimi kuralları karşılaştırılmaktadır.\n\nAşağıdaki yargılardan hangisi yanlıştır?',
        [
          '5355 sayılı Kanun’a tabi genel belediye birliklerinde birlik başkanı birlik meclisince kendi üyeleri arasından gizli oyla seçilir.',
          '6172 sayılı Kanun kapsamındaki sulama birlikleri, 7139 sayılı Kanun değişikliği sonrasında kamu görevlileri arasından atanan birlik başkanları tarafından yönetilir.',
          'Türkiye Belediyeler Birliği ülke düzeyinde tek birliktir ve encümeni toplam 15 kişiden oluşur.',
          'Köylere Hizmet Götürme Birlikleri 4734 sayılı Kamu İhale Kanunu’na tabi değildir.',
          '6172 sayılı Kanun’daki sulama birlikleri de tüm yönleriyle belediyeler gibi 5393 sayılı Belediye Kanunu ve kaymakam başkanlığına tabi kılınmıştır.'
        ],
        4,
        'Sulama birlikleri 6172 sayılı Sulama Birlikleri Kanunu’nun özel hükümlerine ve Tarım ve Orman Bakanlığı / Devlet Su İşleri Genel Müdürlüğü vesayet ve gözetimine tabidir; 5393 sayılı Belediye Kanunu veya KHGB’deki kaymakam başkanlığı rejimine tabi değildir.',
        '5355 s. MİBK m. 18–20; 6172 s. Sulama Birlikleri K.'
      ),
      q(
        17,
        19,
        'İleri',
        'Olay: Türkiye Belediyeler Birliği (TBB) hakkında belediyelerin menfaatini ilgilendiren yeni bir kanun taslağı ve yönetmelik hazırlanırken ilgili bakanlıklar TBB’nin görüşünü almış; ancak bir belediye meclisi üyesi "TBB’nin görüşü TBMM ve bakanlıklar için mutlak bağlayıcıdır, TBB onaylamazsa belediyeler hakkında kanun çıkarılamaz" iddiasında bulunmuştur.\n\nAnayasa m. 7 ve 5355 m. 20 ışığında bu iddia hakkında hangisi doğrudur?',
        [
          'TBB’nin yasama organı üzerinde veto yetkisi vardır.',
          'TBB mahalli idarelerin görüşlerini ileten ve menfaatlerini savunan danışma/temsil nitelikli bir kamu tüzel kişisidir; ancak görüşleri TBMM’nin yasama yetkisini veya bakanlıkların düzenleme yetkisini bağlayan bir veto niteliği taşımaz.',
          'Bakanlıklar yalnızca TBB encümeninin 2/3 onayıyla yönetmelik çıkarabilir.',
          'TBB’nin görüşü Anayasa Mahkemesi kararı hükmündedir.',
          'Belediyelerle ilgili kanun teklifleri önce TBB meclisinde oylanmak zorundadır.'
        ],
        1,
        'Anayasa m. 7 uyarınca yasama yetkisi Türk Milleti adına TBMM’ye aittir ve devredilemez. Türkiye Belediyeler Birliği 5355 m. 20 çerçevesinde belediyelerin görüşlerini oluşturup yasama/yürütme organlarına sunar ve danışma katkısı verir; ancak TBMM veya yürütme üzerinde bağlayıcı veto yetkisi bulunmaz.',
        'Anayasa m. 7; 5355 s. MİBK m. 20'
      ),
      q(
        17,
        20,
        'İleri',
        'Olay: (B) belediyesi, 5355 sayılı Kanun m. 20 kapsamındaki Türkiye Belediyeler Birliği (TBB) dışında, yalnızca kendi coğrafi bölgesindeki 45 belediyenin ortak katı atık dönüşüm tesisini ve eğitim merkezini işletmek için "Bölgesel Katı Atık ve Çevre Birliği" adı altında yeni bir mahalli idare birliği kurmak istemektedir. Ancak muhalif bir meclis üyesi, "Zaten TBB var, m. 20 gereği ülkede ikinci bir belediye birliği kurulamaz" itirazında bulunmuştur.\n\n5355 sayılı Kanun m. 4 ve m. 20 birlikte değerlendirildiğinde bu itirazın hukuki durumu nedir?',
        [
          'İtiraz haklıdır; TBB kurulduğu için Türkiye’de hiçbir ilde başka hiçbir mahalli idare birliği kurulamaz.',
          'Bölgesel birlik ancak TBB’nin alt şubesi olursa kurulabilir.',
          'Katı atık birliği kurulabilmesi için TBB meclisinin izni şarttır.',
          'İtiraz haksızdır; 5355 m. 20’deki sınırlama yalnızca "ülke düzeyinde genel temsil/menfaat koruma" birliği (TBB) içindir, yoksa belirli yerel/bölgesel kamu hizmetlerinin (katı atık, su, turizm vb.) birlikte yürütülmesi amacıyla m. 4 çerçevesinde mahalli idare birlikleri kurulmasına engel değildir.',
          'Bölgesel katı atık birlikleri sadece köyler arasında kurulabilir.'
        ],
        3,
        '5355 sayılı Kanun m. 20’deki "ülke düzeyinde yalnızca birer birlik kurulabilir" yasağı, bütün belediyeleri veya il özel idarelerini ulusal ölçekte temsil eden üst birlik (TBB vb.) içindir. Belirli kamu hizmetlerinin yerel/bölgesel ölçekte birlikte yürütülmesi amacıyla m. 3–5 çerçevesinde katı atık, içme suyu, ulaşım veya turizm birliklerinin kurulması serbesttir (Cumhurbaşkanı izniyle).',
        '5355 s. MİBK m. 3–4, 20'
      )
    ]
  },
  {
    id: 'kanun-5355-test-18',
    testNumber: 18,
    title: 'Test 18 · Birliklerin Denetimi, Tasfiyesi ve Kanuni Atıf Hükümleri',
    articleRange: 'm. 21–24',
    focusSummary:
      'Mahalli idare birliklerinin idari ve mali denetimi (Sayıştay, Çevre, Şehircilik ve İklim Değişikliği / İçişleri Bakanlığı ve Valilik), birlik meclisinin 2/3 oyuyla veya amaçsızlık nedeniyle birliklerin tasfiyesi, 3 kamu görevlisinden oluşan tasfiye komisyonu, kalan malların paylaşımı ve 5393/5018 atıfları.',
    durationMinutes: 25,
    questions: [
      q(
        18,
        1,
        'İleri',
        'Olay: (A) ilindeki üç belediyenin oluşturduğu "Bölgesel Sıcak Asfalt ve Altyapı Birliği", ortak tesis yatırımlarının tamamlanıp üye belediyelere devredilmesi üzerine artık amacını tamamlamış ve birliğin feshedilerek tasfiye edilmesine karar verilmesi gündeme gelmiştir. 15 üyeli birlik meclisinde yapılan toplantıya 12 üye katılmış ve fesih/tasfiye kararı 9 oyla alınmıştır.\n\n5355 sayılı Kanun m. 21 uyarınca birlik meclisinin tasfiye/fesih kararı için gerekli olan karar yeter sayısı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Toplantıya katılanların salt çoğunluğu olan 7 oy yeterli olduğu için 9 oyla alınan tasfiye kararı geçerlidir.',
          'Birliğin tasfiyesi için oybirliği (15 oy) gerektiğinden karar geçersizdir.',
          '5355 m. 21 uyarınca birliğin tasfiyesine birlik meclisinin üye tam sayısının üçte iki çoğunluğunun (15 × 2/3 = 10 oy) kararıyla karar verilir; 9 oy üye tam sayısının 2/3’ünü sağlamadığı için karar nisabı oluşmamıştır.',
          'Birlik meclisi tasfiyeye karar veremez; tasfiye yalnızca Sayıştay kararıyla olur.',
          'Birlik encümeninin tasfiye kararı alması yeterlidir, meclis oyu aranmaz.'
        ],
        2,
        '5355 sayılı Kanun m. 21’e göre birliğin tasfiyesine **birlik meclisinin üye tam sayısının üçte iki çoğunluğunun** kararı ile karar verilir (ayrıca kuruluş amacı kalmayan vb. durumlarda tüzüğü onaylayan makamın / kanuni prosedürün işletilmesi öngörülmüştür). 15 üyeli mecliste 2/3 çoğunluk 10 oydur; 9 oy yetersizdir.',
        '5355 s. MİBK m. 21'
      ),
      q(
        18,
        2,
        'İleri',
        'Olay: (B) ilindeki bir turizm birliğinin fesih ve tasfiyesine usulüne uygun şekilde karar verilmiştir. Birliğin borçlarının ödenmesi, alacaklarının tahsili ve taşınır-taşınmaz malvarlığının tasfiye edilerek üyelere devredilmesi aşamasına geçilmiştir. Birlik başkanı, "Tasfiye işlemlerini ben ve encümenim bizzat yapacağız" diyerek görevlendirmeye karşı çıkmıştır.\n\n5355 sayılı Kanun m. 21 uyarınca tasfiye işlemlerini yürütecek komisyonun kim tarafından ve kimlerden oluşturulacağı hangisinde doğru verilmiştir?',
        [
          'Birlik merkezinin bulunduğu ilin valisi tarafından görevlendirilecek üç kamu görevlisinden oluşan tasfiye komisyonunca yürütülür.',
          'Üye belediye meclislerinin her birinden seçilen birer iş insanından oluşan kurulca yürütülür.',
          'Doğrudan birlik başkanı ve birlik genel sekreteri tarafından yürütülür.',
          'İcra ve İflas Müdürlüğünün atayacağı özel iflas memuru tarafından yürütülür.',
          'İl genel meclisi üyeleri arasından kura ile belirlenen beş üyeden oluşan komisyonca yürütülür.'
        ],
        0,
        '5355 sayılı Kanun m. 21’in açık hükmü uyarınca tasfiye işlemleri, birlik merkezinin bulunduğu ilin valisi tarafından görevlendirilecek **üç kamu görevlisinden** oluşan tasfiye komisyonunca yürütülür. Birlik başkan ve encümeninin şahsi tasfiye yürütme yetkisi yoktur.',
        '5355 s. MİBK m. 21'
      ),
      q(
        18,
        3,
        'İleri',
        'Olay: (C) ilinde tasfiye sürecine giren bir Katı Atık Birliği’nin tasfiye komisyonu tüm alacakları tahsil edip birliğin üçüncü kişilere ve bankalara olan borçlarını ödedikten sonra, birliğin kasasında 4.000.000 TL nakit ile 2 adet iş makinesi kalmıştır. Birlik tüzüğünde tasfiye sonrası malvarlığı paylaşımına dair özel bir hüküm bulunmamaktadır.\n\n5355 sayılı Kanun m. 21 uyarınca tasfiye sonucu artan malvarlığı ve paranın akıbeti hakkında hangisi doğrudur?',
        [
          'Kalan nakit ve iş makinelerinin tamamı doğrudan Hazineye devredilir.',
          'Kalan varlıklar tasfiye komisyonu üyelerine hizmet bedeli olarak paylaştırılır.',
          'Kalan malvarlığı tamamen Türkiye Belediyeler Birliği’ne aktarılır.',
          'Kalan varlıklar en yüksek nüfuslu tek bir büyük üyeye bedelsiz bırakılır.',
          'Birlik tüzüğünde aksine bir hüküm yoksa tasfiye sonucunda birliğin kalan malvarlığı ve parası, üye mahalli idarelere birliğe katılma payları oranında (mevzuat çerçevesindeki paylaşımla) dağıtılır.'
        ],
        4,
        '5355 sayılı Kanun m. 21 uyarınca tasfiye işlemlerinde birliğin malvarlığı ile alacak ve borçları tasfiye edilir; borçların ödenmesinden sonra artan değerler, birlik tüzüğünde başka bir dağıtım esası öngörülmemişse üye mahalli idarelere katılma payları oranında devredilir/paylaştırılır.',
        '5355 s. MİBK m. 21'
      ),
      q(
        18,
        4,
        'İleri',
        'Olay: (D) ilindeki beş belediyenin kurduğu bir içme suyu birliği, kuruluş amacı olan baraj ve arıtma tesisi işletmeciliğini hiç gerçekleştirmemiş, son 3 yıldır birlik meclisini bile hiç toplamamış ve fiilen atıl durumda kalmıştır.\n\n5355 sayılı Kanun m. 21 çerçevesinde birlik meclisinin toplanıp 2/3 kararla kendini feshetmediği bu tür atıl/amaçsız kalma durumlarında tasfiye süreci nasıl başlatılabilir?',
        [
          'Birlik meclisi toplanmadığı sürece birlik kâğıt üzerinde sonsuza kadar varlığını sürdürür.',
          'Birliğin amaçsız kalması veya faaliyetlerini yürütemez duruma düşmesi hâlinde ilgili denetim/kuruluş/onay makamlarının (Valilik / ilgili Bakanlık ve Cumhurbaşkanı tasfiye/sona erdirme prosedürü) tespiti ve işlemiyle tasfiye süreci işletilir.',
          'Atıl kalan birliği ilçe kaymakamı tek taraflı mühürleyip malvarlığını belediye meclisine satar.',
          'Komşu bir mahalli idare birliği atıl birliği izinsiz olarak kendi bünyesine katar.',
          'Üye belediye çalışanları birlik mallarını açık artırmayla satıp maaşlarına mahsup eder.'
        ],
        1,
        '5355 sayılı Kanun m. 21 ve idari teşkilat hukuku uyarınca bir mahalli idare birliğinin tasfiyesi birlik meclisinin 2/3 çoğunluk kararıyla olabileceği gibi; birliğin kanuni amacını kaybetmesi, görevini yerine getiremez hâle gelmesi veya kuruluş koşullarının ortadan kalkması durumunda yetkili merkezi/vesayet makamlarının kararıyla da tasfiye süreci başlatılır.',
        '5355 s. MİBK m. 21'
      ),
      q(
        18,
        5,
        'İleri',
        'Olay: (E) ilinde faaliyet gösteren bir mahalli idare birliğinin dış mali denetimi ile idari vesayet/teftiş denetimi tartışılmaktadır. Birlik başkanı, "Biz sadece kendi iç denetçimizle denetleniriz, Sayıştay yalnızca genel bütçeli bakanlıkları denetler" iddiasındadır.\n\nAnayasa m. 160, 5018 sayılı Kanun ve 5355 sayılı Kanun m. 22 uyarınca birliklerin denetimi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Başkan haklıdır; mahalli idare birlikleri Sayıştay denetiminin kapsamı dışındadır.',
          'Birlikler yalnızca İl Genel Meclisinin bütçe komisyonunca denetlenir.',
          'Sayıştay sadece TBB’yi denetler, bölgesel birlikleri denetleyemez.',
          '5355 m. 22, 5018 sayılı Kanun ve Sayıştay Kanunu uyarınca mahalli idare birliklerinin dış mali denetimi Sayıştay tarafından; idari işlem ve hizmet denetimi ile diğer teftişleri ise ilgili Bakanlık (Çevre, Şehircilik ve İklim Değişikliği / İçişleri Bakanlığı) ve valilikler tarafından yürütülür.',
          'Birliklerin bütün hesaplarını yalnızca yeminli mali müşavirler denetler.'
        ],
        3,
        'Anayasa m. 160 ve 6085 sayılı Sayıştay Kanunu ile 5355 sayılı Kanun m. 22 uyarınca mahalli idareler ve mahalli idare birliklerinin hesap ve işlemleri dış denetim olarak Sayıştay denetimine tabidir; ayrıca ilgili Bakanlık (Çevre, Şehircilik ve İklim Değişikliği / İçişleri Bakanlığı) ve valilikler tarafından idari denetime/teftişe tabidirler.',
        '5355 s. MİBK m. 22; Anayasa m. 160; 6085 s. Sayıştay K.'
      ),
      q(
        18,
        6,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu m. 22–23’ün kanun boşluklarını doldurma ve atıf sistematiği incelendiğinde, bu Kanunda hüküm bulunmayan konularda öncelikli olarak aşağıdaki kanunlardan hangisinin hükümlerinin kıyasen uygulanacağı öngörülmüştür?',
        [
          '442 sayılı Köy Kanunu',
          '5302 sayılı İl Özel İdaresi Kanunu',
          '5216 sayılı Büyükşehir Belediyesi Kanunu',
          '6360 sayılı On Üç İlde Büyükşehir Belediyesi Kurulması Kanunu',
          '5393 sayılı Belediye Kanunu'
        ],
        4,
        '5355 sayılı Kanun’un çeşitli maddeleri ile atıf düzenlemeleri (m. 10, 16, 17, 22 vb.) uyarınca bu Kanunda açık hüküm bulunmayan toplantı/karar nisabı, kararların kesinleşmesi, bütçe, kesin hesap, borçlanma, personel ve denetim gibi hususlarda **5393 sayılı Belediye Kanunu** hükümleri kıyasen uygulanır.',
        '5355 s. MİBK m. 10, 16–17, 22'
      ),
      q(
        18,
        7,
        'İleri',
        'Olay: (F) ilinde tasfiye hâline giren bir çevre birliğinin tasfiye işlemleri sürerken bir alacaklı firma, tasfiye komisyonuna başvurmadan doğrudan üye belediyelerden en zengini olan (K) belediyesinin mallarına tek başına haciz göndermiştir.\n\n5355 sayılı Kanun m. 21 ve tüzel kişilik ayrılığı ilkesi açısından bu haciz girişiminin hukuki sonucu nedir?',
        [
          'Alacaklı en zengin üye belediyenin mallarını doğrudan haczedip borcun tamamını alabilir.',
          'Tasfiye süreci başladığı an birliğin tüm borçları silinir, alacaklı hiçbir şey alamaz.',
          'Birlik ayrı bir kamu tüzel kişisi olduğundan tasfiye süresince alacak ve borçların muhatabı birlik tüzel kişiliği ve valilikçe atanan tasfiye komisyonudur; birlik malvarlığı borcu karşılamazsa tüzükteki katılım/sorumluluk oranlarına göre tasfiye komisyonu marifetiyle üye idarelere rücu/paylaşım yapılır.',
          'Tasfiye komisyonu yalnızca işçilere ödeme yapar, ticari firmalara ödeme yapmaz.',
          'Alacaklı ancak TBMM Dilekçe Komisyonundan onay alırsa takip başlatabilir.'
        ],
        2,
        'Mahalli idare birliği ayrı bir kamu tüzel kişiliğine sahiptir. Tasfiye aşamasında tüzel kişilik tasfiye amacıyla varlığını sürdürür ve tasfiye komisyonu birliğin alacaklarını tahsil edip borçlarını öder; borçların birlik varlığından karşılanamayan kısmı tüzük ve tasfiye hesaplamasıyla üye mahalli idarelere payları oranında yansıtılır. Üçüncü kişinin keyfi olarak tek bir üyeyi seçip haczetmesi usule aykırıdır.',
        '5355 s. MİBK m. 3, 21'
      ),
      q(
        18,
        8,
        'İleri',
        'Olay: (G) ilindeki bir turizm birliğinin tasfiye komisyonu göreve başladıktan sonra, birlik başkanı "Tasfiye kararı alındı ama yeni dönemde de turizm fuarına katılmak için büyük bir tanıtım ihalesi daha yapalım" diyerek encümeni toplamaya ve yeni ihale sözleşmesi imzalamaya çalışmıştır.\n\nTasfiye hukukunun genel ilkeleri ve 5355 m. 21 uyarınca tasfiye sürecindeki birliğin işlem ehliyeti hakkında hangisi doğrudur?',
        [
          'Tasfiye aşamasına giren birliğin organlarının yeni amaç ve yeni ticari yatırımlar başlatma ehliyeti sona erer; tüzel kişilik yalnızca tasfiye işlemlerinin tamamlanmasıyla sınırlı ehliyetle tasfiye komisyonu eliyle yürütülür.',
          'Birlik tasfiye sürecinde de eski meclis ve encümenle sınırsız yeni yatırımlar yapmaya devam eder.',
          'Birlik başkanı valinin görevlendirdiği tasfiye komisyonunu görevden alma yetkisine sahiptir.',
          'Tasfiye süreci en az 20 yıl sürer ve bu sürede bütün ihaleler iki kat bedelle yapılır.',
          'Tasfiye kararı yalnızca birlik meclisi tarafından iptal edilemezse encümen yeni birlik kurar.'
        ],
        0,
        'Tüzel kişiliğin sona erme ve tasfiye aşamasında (5355 m. 21) birliğin varlığı yalnızca "tasfiye gayesiyle" sınırlıdır; tasfiye işlemleri de valilikçe görevlendirilen 3 kamu görevlisinden oluşan tasfiye komisyonunca yürütülür. Birlik başkanının veya encümeninin tasfiye amacını aşan yeni taahhütlere ve ihalelere girişmesi yetkisizdir.',
        '5355 s. MİBK m. 21'
      ),
      q(
        18,
        9,
        'İleri',
        'Olay: (H) ilindeki bir bölgesel altyapı birliğinin meclisi, "Bizim birliğimizin denetimiyle ilgili yetkili bakanlık sadece Sağlık Bakanlığıdır ve birlik içinde Sayıştay yerine yalnızca belediye teftiş kurulu denetim yapar" şeklinde bir iç yönerge çıkarmıştır.\n\n5355 sayılı Kanun m. 22 ve Cumhurbaşkanlığı Teşkilatı Kararnamesi (1 No’lu CBK) birlikte değerlendirildiğinde mahalli idare birliklerinin merkezi idare nezdindeki yetkili bakanlık vesayet ve denetim bağı hakkında hangisi doğrudur?',
        [
          'İç yönergeyle Sayıştay denetimi ve bakanlık denetimi kaldırılabilir.',
          'Genel mahalli idare birlikleri bakımından merkezi idaredeki ilgili/koordinatör bakanlık (703 s. KHK ve 1 No’lu CBK ile Mahalli İdareler Genel Müdürlüğü fonksiyonlarının bağlandığı) Çevre, Şehircilik ve İklim Değişikliği Bakanlığıdır (KHGB’ler ve asayiş/mülki konular bakımından İçişleri Bakanlığının görev ve ihale yönetmeliği yetkileri saklıdır) ve dış mali denetim Sayıştay’a aittir.',
          'Mahalli idare birlikleri yalnızca Hazine ve Maliye Bakanlığına bağlıdır.',
          'Sayıştay yalnızca birlik başkanı isterse denetim yapabilir.',
          'İç yönerge valilik tarafından onaylanırsa kanun hükmünün yerini alır.'
        ],
        1,
        '703 sayılı KHK ve 1 sayılı Cumhurbaşkanlığı Kararnamesi sonrasında yerel yönetimler ve genel mahalli idare birliklerinin büyük kısmı üzerindeki merkezi idare koordinasyon ve tüzük/onay/denetim yetkileri Çevre, Şehircilik ve İklim Değişikliği Bakanlığına (Yerel Yönetimler Genel Müdürlüğü) devredilmiş; ancak mülki idare/KHGB özel düzenlemeleri ve teftiş bağlamında İçişleri Bakanlığının yetkileri ile Sayıştay’ın anayasal dış mali denetimi korunmuştur.',
        '5355 s. MİBK m. 22; 1 No’lu CBK; Anayasa m. 160'
      ),
      q(
        18,
        10,
        'İleri',
        'Olay: 5355 sayılı Kanun m. 22 ve kıyasen 5393 m. 55–56 kapsamında birlik başkanı her yıl Mayıs ayında birlik meclisine bir önceki yıla ait "faaliyet raporunu" sunmak zorundadır. Ancak (T) birliği başkanı faaliyet raporunu hiç hazırlamadan Mayıs toplantısını yalnızca piknik ve yemek organizasyonuyla kapatmıştır.\n\nFaaliyet raporunun hazırlanmaması ve meclise sunulmaması durumunda doğacak hukuki ve idari sorumluluk hakkında hangisi doğrudur?',
        [
          'Birliklerde faaliyet raporu hazırlama zorunluluğu yoktur.',
          'Faaliyet raporu yalnızca 5 yılda bir seçim döneminde hazırlanır.',
          'Faaliyet raporu hazırlanmazsa birlik meclisi otomatik olarak kaymakamlığa devredilir.',
          '5355 m. 22 ve kıyasen 5393 m. 55–56 uyarınca stratejik/faaliyet hesap verebilirliği çerçevesinde birliğin yıllık faaliyet raporunun birlik meclisine sunulması kanuni yükümlülüktür; ihmal edilmesi idari denetim/teftiş ve sorumluluk doğurur.',
          'Faaliyet raporunu birlik başkanı değil yalnızca Sayıştay denetçisi yazar.'
        ],
        3,
        '5355 sayılı Kanun m. 22 ve kıyasen uygulanan 5393 sayılı Kanun m. 56 (ve 5018 m. 41) gereğince hesap verme sorumluluğu kapsamında birlik başkanı tarafından bir önceki yılın faaliyet raporunun hazırlanarak Mayıs ayı toplantısında birlik meclisine sunulması zorunludur.',
        '5355 s. MİBK m. 22; 5393 s. Bel. K. m. 56; 5018 s. KMYKK m. 41'
      ),
      q(
        18,
        11,
        'İleri',
        'Olay: (L) ilindeki dört belediyenin kurduğu "Tarihî Kentler ve Kültür Birliği"nin tasfiye sürecinde tasfiye komisyonu çalışmaları tamamlamış ve hazırladığı tasfiye sonu cetvelinde birliğin elinde 1 adet eski hizmet binası bulunduğu görülmüştür. İki üye belediye binayı hisseli tapuyla almak istemediğini, binanın satılıp nakit olarak paylaştırılmasını talep etmiştir.\n\n5355 sayılı Kanun m. 21’e göre tasfiye komisyonunun tasfiye sürecindeki yetkileri dikkate alındığında aşağıdakilerden hangisi doğrudur?',
        [
          'Tasfiye komisyonu birliğin taşınır ve taşınmazlarını kanuni usulünce değerlendirerek/nakde çevirerek veya tüzük ve mutabakat/oran esaslarına göre tasfiye bilançosunu kapatıp kalanı üyelere katılım payları oranında dağıtmak üzere valilik onay/denetimi içinde işlemi sonuçlandırır.',
          'Tasfiye komisyonu hiçbir taşınmazı satamaz, bina mecburen yıkılır.',
          'Bina otomatik olarak tasfiye komisyonunun üç memuruna eşit devredilir.',
          'Bina hiç değerlendirilmeden sadece o ilçedeki muhtarlığa bedelsiz verilir.',
          'Tasfiye komisyonu binayı 99 yıllığına özel şirkete bağışlayabilir.'
        ],
        0,
        '5355 sayılı Kanun m. 21’de kurulan tasfiye komisyonunun görevi birliğin tüm alacak/borç ilişkilerini ve malvarlığını tasfiye etmek, borçlar ödendikten sonra kalan değerleri tüzükte yazılı esaslara (yoksa katılma payı oranlarına) göre üye mahalli idarelere devretmek veya nakde çevirerek paylaştırmaktır.',
        '5355 s. MİBK m. 21'
      ),
      q(
        18,
        12,
        'İleri',
        'Olay: (R) Belediyeler Birliği, 5355 sayılı Kanun’a dayanarak kendi içinde "zabıta müdürlüğü" kurmuş ve üye belediyelerin sınırları içindeki ruhsatsız işyerlerini mühürleyip belediye zabıta cezası kesmeye başlamıştır. Bir esnaf bu cezaya karşı idare mahkemesinde dava açmıştır.\n\n5355 sayılı Kanun’un mahalli idare birliklerine tanıdığı yetkiler ile 5393 sayılı Kanun’daki zabıta yetkisi karşılaştırıldığında davanın sonucu nasıl olmalıdır?',
        [
          'Birlik her türlü belediye zabıta yetkisini üye belediyeler adına kullanabilir; dava reddedilir.',
          'Birlik encümeni ceza kestiği için işlem tamamen hukuka uygundur.',
          'Esnaf ancak birliğe üye belediye meclisine itiraz edebilir, mahkemeye gidemez.',
          'Kolluk/zabıta ve idari yaptırım yetkileri kanunla açıkça yetki verilmedikçe kıyas yoluyla genişletilemez; 5355 sayılı Kanun’da birliklere belediye zabıtası teşkilatı kurma ve işyeri mühürleme/ceza kesme yetkisi tanınmadığından işlem yetki yönünden iptal edilir.',
          'Zabıta yetkisi yalnızca Köylere Hizmet Götürme Birliklerine tanınmıştır.'
        ],
        3,
        'Anayasa m. 123 ve 127 uyarınca kamu gücü kullanan idari kolluk/zabıta yetkileri ancak kanunun açık yetki vermesiyle kullanılabilir. 5355 sayılı Kanun’daki 5393 atıfları bütçe, meclis çalışma usulü ve mali konulara ilişkin olup birliklere belediye zabıtası yetkisi devredilmemiştir; işyeri mühürleme ve zabıta cezası yetki gaspıdır.',
        '5355 s. MİBK m. 3–4, 22; Anayasa m. 123'
      ),
      q(
        18,
        13,
        'İleri',
        'Olay: (N) ilindeki bir turizm birliğinde 5355 sayılı Kanun’un yürürlüğe girdiği tarihten sonra, birlik tüzüğünde yer alan bir hükümde "Birlik kararlarına karşı yargı yolu kapalıdır; ihtilaflarda birlik başkanının kararı kesindir" şeklinde bir madde bırakıldığı fark edilmiştir.\n\nAnayasa m. 125 ve normlar hiyerarşisi açısından bu tüzük maddesinin hukuki durumu nedir?',
        [
          'Üye belediyeler kabul ettiği için tahkim hükmü gibi geçerlidir.',
          'Anayasa m. 125 "İdarenin her türlü eylem ve işlemlerine karşı yargı yolu açıktır" emredici hükmünü içerdiğinden tüzükle yargı yolu kapatılamaz; hüküm Anayasaya ve kanunlara açıkça aykırıdır ve uygulanamaz.',
          'Yalnızca 10.000 TL altındaki işlemlerde yargı yolu kapatılabilir.',
          'Tüzük valilikçe onaylandığı için Anayasadan üstün uygulanır.',
          'Yargı yolu yalnızca birlik meclisi kararıyla 5 yıllığına askıya alınabilir.'
        ],
        1,
        'Normlar hiyerarşisinde anayasa ve kanunların altında yer alan birlik tüzüğü, Anayasa m. 125’te güvence altına alınan "idarenin her türlü eylem ve işlemlerine karşı yargı yolunun açıklığı" ilkesini sınırlandıramaz ve ortadan kaldıramaz; böyle bir hüküm hukuken geçersizdir.',
        'Anayasa m. 11, 125; 5355 s. MİBK m. 5'
      ),
      q(
        18,
        14,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu m. 21’e göre bir birliğin tasfiyesine karar verilmesi durumunda kurulacak "tasfiye komisyonu" kaç kamu görevlisinden oluşur?',
        [
          'Birlik başkanının seçeceği 5 belediye meclis üyesinden',
          'Sayıştay tarafından görevlendirilen 2 denetçiden',
          'İçişleri Bakanının görevlendireceği 7 müfettişten',
          'İl genel meclisinin seçeceği 4 köy muhtarından',
          'Birlik merkezinin bulunduğu ilin valisi tarafından görevlendirilecek 3 kamu görevlisinden'
        ],
        4,
        '5355 sayılı Kanun m. 21 gereğince tasfiye işlemleri, birlik merkezinin bulunduğu yer valisi tarafından görevlendirilecek **üç (3) kamu görevlisinden** oluşan tasfiye komisyonunca yürütülür.',
        '5355 s. MİBK m. 21'
      ),
      q(
        18,
        15,
        'İleri',
        'Olay: (P) ilinde faaliyet gösteren bir çevre birliğinin personeli hakkında 5355 sayılı Kanun m. 17 ve 22 çerçevesinde yapılan denetimde, birlik kadrosundaki memurlara mevzuatta öngörülmemiş ek bir "birlik meclis teşvik ikramiyesi" ödendiği tespit edilmiştir.\n\nSayıştay yargılaması ve 5018 sayılı Kanun m. 71 çerçevesinde bu ödemenin hukuki sonucu nedir?',
        [
          'Birlik meclisi karar aldığı için memurlara kanuni dayanağı olmayan her türlü ek ikramiye ödenebilir.',
          'Sayıştay birlikleri denetleyemediği için herhangi bir tazmin hükmü çıkaramaz.',
          'Anayasa m. 128 gereğince memur ve kamu görevlilerinin mali hakları kanunla düzenlenir; kanuni dayanağı olmadan meclis kararıyla ödenen ek ikramiye mevzuata aykırı harcama olup Sayıştay yargılamasında kamu zararı (tazmin) konusu oluşturur.',
          'İkramiye tutarı yalnızca bir sonraki yılın bütçesinden bağış olarak gösterilir ve kapanır.',
          'Sadece birlik müdürü değil tüm üye belediye başkanları hapis cezası alır.'
        ],
        2,
        'Anayasa m. 128 uyarınca memurların ve diğer kamu görevlilerinin aylık, ödenek ve diğer özlük işleri kanunla düzenlenir. 5355 ve 5393 sayılı Kanunlarda/toplu sözleşme mevzuatında öngörülmeyen bir ikramiyenin yalnızca birlik meclisi kararıyla ödenmesi kanuna aykırı olup 5018 m. 71 gereği kamu zararı doğurur ve Sayıştay tarafından sorumlulara tazmin ettirilir.',
        'Anayasa m. 128; 5355 s. MİBK m. 17, 22; 5018 s. KMYKK m. 71'
      ),
      q(
        18,
        16,
        'İleri',
        'Olay: (S) ilinde yeni kurulan bir birlik, 5355 sayılı Kanun m. 21 kapsamında tasfiye hâline girmiş ve tasfiye komisyonu tüm işlemleri tamamlayarak tasfiye sonucunu ilan etmiştir. Ancak tasfiye kapanışından 6 ay sonra, birliğin tasfiyesi sırasında unutulmuş olan küçük bir banka hesabı ve bir alacak hakkı ortaya çıkmıştır.\n\nİdare ve tüzel kişilik tasfiyesi ilkeleri ışığında unutulan bu aktif varlığın akıbeti hakkında hangisi doğrudur?',
        [
          'Tasfiye kapandığı için banka hesabındaki para sonsuza kadar bankada kalır.',
          'Para otomatik olarak son birlik başkanının şahsi hesabına aktarılır.',
          'Bu tür durumlarda tüm eski birlik meclisi üyeleri yeniden 5 yıl süreyle göreve çağrılır.',
          'Ek tasfiye/tamamlama işlemi çerçevesinde valilikçe yeniden görevlendirilecek tasfiye komisyonu (veya ilgili makamlarca tüzük ve m. 21 oranlarına göre) sonradan ortaya çıkan bu varlığı da üye mahalli idarelere payları oranında dağıtır.',
          'Para en yakın büyükşehir belediyesinin özel kalem bütçesine aktarılır.'
        ],
        3,
        'Tüzel kişiliklerin tasfiyesinden sonra unutulmuş veya sonradan ortaya çıkmış aktif varlıkların ya da borçların bulunması hâlinde "ek tasfiye" ilkesi gereğince valilikçe görevlendirilen tasfiye komisyonu eliyle m. 21 ve birlik tüzüğündeki paylaşım oranları doğrultusunda üye mahalli idarelere devir/paylaştırma tamamlanır.',
        '5355 s. MİBK m. 21'
      ),
      q(
        18,
        17,
        'İleri',
        'Olay: (V) ilinde birden fazla ili kapsayan bir mahalli idare birliği (X ve Y illerinden belediyeler) tasfiye edilmek istenmektedir. Birlik meclisi üye tam sayısının 2/3 çoğunluğuyla tasfiye kararı almıştır. Bu çok illi birliğin tasfiye işlemlerini yapacak tasfiye komisyonunun oluşturulmasında yetkili mülki merci aşağıdakilerden hangisidir?',
        [
          'Birlik merkezinin bulunduğu ilin valisi (tasfiye komisyonunu görevlendiren merci; birden fazla ili kapsadığı için ilgili Bakanlıkla koordinasyon ve tüzük onay usulüne paralel süreçlerle)',
          'Yalnızca en küçük ilçe belediyesinin zabıta müdürü',
          'Her iki ilin il genel meclisi başkanları ortaklaşa',
          'Yalnızca Yüksek Seçim Kurulu başkanı',
          'İller Bankası genel müdürü'
        ],
        0,
        '5355 sayılı Kanun m. 21 uyarınca tasfiye komisyonunu kurma görevi açıkça "birlik merkezinin bulunduğu ilin valisine" verilmiştir (birden fazla ildeki idarelerin katıldığı birliklerde tüzük/onay ve merkezi bildirim süreçlerinde ilgili Bakanlıkla koordinasyon yürütülür).',
        '5355 s. MİBK m. 5, 21'
      ),
      q(
        18,
        18,
        'İleri',
        'Olay: (Z) ilinde bir katı atık birliği meclisince alınan ihale dışı bir idari kararın yürütülmesinin ciddi ve telafisi güç zararlara yol açacağı gerekçesiyle üye belediyelerden biri bu kararın iptali için idare mahkemesinde dava açmıştır. Birlik savunmasında, "Üye belediye kendi meclisinin üyesi olduğu birliğin kararını dava edemez" demiştir.\n\n5355 sayılı Kanun ve 2577 sayılı İYUK çerçevesinde üye mahalli idarenin kendi birliğinin kararına karşı dava ehliyeti hakkında hangisi doğrudur?',
        [
          'Üye belediyeler birlik kararına karşı kesinlikle yargıya başvuramaz.',
          'Birlik ve üye belediye iki ayrı kamu tüzel kişisi olduğundan, birlik kararının kendi hukukunu veya mali yükümlülüklerini hukuka aykırı biçimde ihlal ettiğini ileri süren üye belediye menfaat ihlali kapsamında idari yargıda iptal davası açabilir.',
          'Dava açabilmek için tüm diğer üye belediyelerin %100 izni gerekir.',
          'Üye belediye yalnızca Sayıştay’a başvurabilir, idare mahkemesine gidemez.',
          'Birlik meclisi kararlarına karşı yalnızca özel şahıslar dava açabilir.'
        ],
        1,
        'Birlik ile üye belediye/il özel idaresi ayrı kamu tüzel kişilikleridir. Birlik meclisinin veya encümeninin aldığı bir karar üye mahalli idarenin hukuki durumunu, mali payını veya yetkisini hukuka aykırı şekilde etkiliyorsa üye mahalli idarenin 2577 sayılı İYUK m. 2 kapsamında idari yargıda iptal davası açma ehliyeti vardır.',
        '5355 s. MİBK m. 3, 22; 2577 s. İYUK m. 2'
      ),
      q(
        18,
        19,
        'İleri',
        'Olay: 5355 sayılı Kanun m. 22 ve kıyasen uygulanan 5393 m. 54–56 uyarınca bir mahalli idare birliğinde iç denetim ve dış denetim mekanizmaları incelenmektedir. Büyük bütçeli bir bölgesel su birliğinde iç denetçi atanıp atanamayacağı ve mali yıl sonrası faaliyet sonuçlarının kimlerle paylaşılacağı sorulmaktadır.\n\n5018 ve 5355 sayılı Kanun çerçevesinde aşağıdakilerden hangisi doğrudur?',
        [
          'Birliklerde iç denetim kavramı tamamen yasaktır.',
          'Birliklerin yalnızca mali tabloları gizli tutulur, kamuoyuna açıklanamaz.',
          '5018 sayılı Kanun ve 5355 m. 22 çerçevesinde birlikler dış denetim olarak Sayıştay denetimine tabi olduğu gibi, bütçe büyüklüğü ve kadro imkânları dâhilinde iç kontrol/iç denetim ilkelerine uymak ve kesin hesap ile faaliyet raporlarını ilgili bakanlık/mülki amire ve kamuoyuna açıklamakla yükümlüdür.',
          'Birliklerin faaliyet raporları yalnızca yurt dışındaki kredi kuruluşlarına gönderilir.',
          'İç denetim görevini yalnızca köy muhtarları yürütür.'
        ],
        2,
        '5355 m. 22, 5018 sayılı KMYKK ve 5393 m. 54–56 atıfları gereğince mahalli idare birlikleri kamu mali yönetimi şeffaflığı ve iç kontrol ilkelerine tabidir; dış denetimleri Sayıştay tarafından gerçekleştirilir ve kesin hesap ile faaliyet raporları mevzuatın öngördüğü sürelerde kamuoyuyla ve ilgili makamlarla paylaşılır.',
        '5355 s. MİBK m. 22; 5018 s. KMYKK; 5393 s. Bel. K. m. 54–56'
      ),
      q(
        18,
        20,
        'İleri',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu’nun 21–24. maddeleri bağlamında birliklerin denetimi, tasfiyesi ve kanuni atıf rejimiyle ilgili olarak aşağıdakilerden hangisi yanlıştır?',
        [
          'Birliklerin dış mali denetimi Sayıştay tarafından yapılır.',
          'Birliğin tasfiyesine birlik meclisi üye tam sayısının üçte iki çoğunluğuyla karar verebilir.',
          'Tasfiye işlemleri valinin görevlendireceği 3 kamu görevlisinden oluşan tasfiye komisyonunca yürütülür.',
          'Tasfiye sonucunda artan malvarlığı, tüzükte aksine hüküm yoksa üye mahalli idarelere katılma payları oranında dağıtılır.',
          'Birlik tasfiye edildiği gün tüm üye belediyelerin kendi tüzel kişilikleri de kanun gereği sona erer.'
        ],
        4,
        'Bir mahalli idare birliğinin fesih ve tasfiye edilmesi yalnızca o birliğin tüzel kişiliğini sona erdirir; üye mahalli idarelerin (belediyeler, il özel idareleri, köyler) kendi anayasal kamu tüzel kişilikleri ve varlıkları bundan bağımsız olarak devam eder.',
        '5355 s. MİBK m. 3, 21–24; Anayasa m. 127'
      )
    ]
  }
];
