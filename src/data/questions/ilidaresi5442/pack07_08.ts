import { AnayasaTestPack } from '../../../types/exam';
import { q5442 } from './helpers';

export const PACK_07: AnayasaTestPack = {
  id: 'ilidaresi-5442-test-07',
  testNumber: 7,
  title: 'Test 07 · İl Encümeni Teşkili ve Görevleri',
  articleRange: 'm. 25–26 (Özel İdare / İl Encümeni)',
  focusSummary: 'İl encümeninin başkan ve üyeleri (seçilmiş ve atanmış üyeler karması), toplantı usulü, ihale, kamulaştırma ve idari kararları.',
  durationMinutes: 25,
  questions: [
    q5442(7, 1, 'İleri',
      '5302 ve 5442 sayılı kanunlar sistemi çerçevesinde “İl Encümeni”nin teşkili (kimlerden oluştuğu) nasıldır?',
      [
        'Valinin veya görevlendireceği genel sekreterin başkanlığında; il genel meclisinin kendi üyeleri arasından seçeceği üyeler ile valinin birim amirleri arasından seçeceği atanmış üyelerden oluşur.',
        'Sadece belediye başkanlarından oluşur.',
        'Tamamen dışarıdan kurayla seçilen vatandaşlardan oluşur.',
        'İl emniyet müdürü ve başsavcıdan oluşur.',
        'Yalnızca muhtarlardan oluşur.',
      ],
      0,
      'İl encümeni karmalı bir organdır: Valinin başkanlığında meclisçiler ve birim amirleri (seçilmiş ve atanmışlar) katılır.',
      '5302 sayılı Kanun m.25, 5442 sayılı Kanun'
    ),
    q5442(7, 2, 'İleri',
      'İl encümeninde yer alan seçilmiş üye sayısı ile atanmış (daire amirleri) üye sayısı oranı nasıldır?',
      [
        'Meclis üyelerinden seçilenler ile valinin atayacağı birim amirleri eşit sayıda veya kanunun öngördüğü dengededir.',
        'Tamamı vali tarafından atanır.',
        'Tamamı meclis tarafından seçilir, atanmış üye yoktur.',
        'Belediye başkanları doğal üyedir.',
        'Üye sayısı her ilde 50 kişidir.',
      ],
      0,
      '5302 m.25 gereği il encümeni meclisçe seçilen üyeler ile vali tarafından görevlendirilen daire amirlerinden oluşur.',
      '5302 sayılı Kanun m.25'
    ),
    q5442(7, 3, 'Orta',
      'İl encümeninin toplantı başkanlığını kim yapar?',
      [
        'Vali veya valinin görevlendireceği genel sekreter/vali yardımcısı',
        'İl genel meclisi başkanı',
        'En yaşlı meclis üyesi',
        'Defterdar',
        'İlçe kaymakamı',
      ],
      0,
      'İl encümenine vali veya görevlendirdiği kişi başkanlık eder.',
      '5302 sayılı Kanun m.25'
    ),
    q5442(7, 4, 'İleri',
      'İl encümeninin başlıca görev ve yetkileri arasında aşağıdakilerden hangisi yer almaz?',
      [
        'Stratejik plan ve yıllık çalışma programını inceleyip il genel meclisine sunmak',
        'Bütçe tasarılarını incelemek ve encümen kararı gerektiren harcama/ihale işlerini karara bağlamak',
        'İl genel meclisi üyelerini doğrudan milletvekili adayı yapmak',
        'Kamulaştırma kararları almak ve ihale kararlarını onaylamak',
        'Kanunlarda öngörülen ceza ve idari yaptırımları uygulamak',
      ],
      2,
      'İl encümeninin milletvekili adayı yapma yetkisi yoktur; bütçe, ihale, kamulaştırma ve idari kararlar encümenin görevleridir.',
      '5302 sayılı Kanun m.26'
    ),
    q5442(7, 5, 'İleri',
      'İl encümeninin ihale komisyonu sıfatıyla hareket etmesi ve ihale kararlarının kesinleşmesi süreci nasıldır?',
      [
        'Encümen ihale komisyonu olarak ihale kararlarını alır; bu kararlar valinin onayından sonra kesinleşir.',
        'Kararları doğrudan kesinleşir, valinin onayı gerekmez.',
        'İhale kararlarını il genel meclisi onaylar.',
        'İhaleleri kaymakam onaylar.',
        'Encümen ihale yapamaz.',
      ],
      0,
      'Encümen ihale yetkisini kullanır ve kararlar vali onayına sunulur.',
      '5302 sayılı Kanun m.26, İhale Kanunu'
    ),
    q5442(7, 6, 'Orta',
      'İl encümeninin toplantı yeter sayısı ve karar nisabı nasıldır?',
      [
        'Üye tamsayısının salt çoğunluğu ile toplanır ve katılanların salt çoğunluğuyla karar alır.',
        'Oybirliği şarttır.',
        'Vali tek başına karar verir.',
        'Tüm üyelerin katılması zorunludur.',
        'Kura ile karar alınır.',
      ],
      0,
      'Encümen salt çoğunlukla toplanır ve oy çokluğuyla karar verir.',
      '5302 sayılı Kanun'
    ),
    q5442(7, 7, 'İleri',
      'İl encümeninin kararlarına karşı valinin vetosu (iadesi) veya hukuka aykırılık halinde izlenecek yol nedir?',
      [
        'Vali encümen kararını hukuka aykırı görürse 7 gün içinde gerekçesiyle birlikte yeniden görüşülmek üzere iade edebilir; meclis ısrar ederse vali idari yargıya başvurabilir.',
        'Vali doğrudan encümeni fesheder.',
        'Kararlar değiştirilemez.',
        'Valinin encümen kararına müdahale yetkisi yoktur.',
        'Danıştay doğrudan iptal eder.',
      ],
      0,
      'Vali encümen kararlarını tetkik eder, hukuka aykırılıkta iade edebilir veya yargıya taşıyabilir.',
      '5302 sayılı Kanun'
    ),
    q5442(7, 8, 'Orta',
      'İl encümeni üyelerinin görev süresi ne kadardır?',
      [
        'İl genel meclisinden seçilenler meclis dönemi kadar (5 yıl); daire amirleri ise vali tarafından her yıl veya gerektiğinde yeniden görevlendirilir.',
        'Ömür boyu görev yaparlar.',
        'Yalnızca 1 ay görev yaparlar.',
        'Her hafta yenilenirler.',
        '10 yıl görev yaparlar.'
      ],
      0,
      'Seçilmiş üyeler meclis süresince, atanmış üyeler vali takdiriyle görev yapar.',
      '5302 sayılı Kanun m.25'
    ),
    q5442(7, 9, 'İleri',
      'İl encümeninin idari ve mali kararları ile İl Genel Meclisinin kararları arasındaki işbölümü nasıldır?',
      [
        'İl genel meclisi temel karar ve yönetmelik organıdır (asli karar); il encümeni ise daha çok icrai, ihale, kamulaştırma ve yürütme kararları alan kuruldur.',
        'İkisi tamamen aynı kararları alır.',
        'Encümen meclisten üstündür.',
        'Meclis sadece ihale yapar, encümen bütçe yapar.',
        'Aralarında bağ yoktur.',
      ],
      0,
      'Meclis genel karar ve bütçe organı, encümen ise yürütme/icra organıdır.',
      '5302 sayılı Kanun'
    ),
    q5442(7, 10, 'Orta',
      'İl encümeni üyelerine huzur hakkı ödenir mi?',
      [
        'Evet; toplantılara katılan meclis üyesi encümen üyelerine kanuni esaslara göre huzur hakkı ödenir.',
        'Hayır, tamamen fahri (ücretsiz) çalışırlar.',
        'Maaşları doğrudan başbakanlıktan ödenir.',
        'Sadece vali maaş alır.',
        'Huzur hakkı yasaktır.',
      ],
      0,
      'Encümen üyelerine katıldıkları toplantılar için huzur hakkı ödenir.',
      '5302 sayılı Kanun'
    ),
    q5442(7, 11, 'İleri',
      'İl encümeninde oyların eşitliği halinde başkanın oyunun etkisi nedir?',
      [
        'Başkanın (Valinin veya vekilinin) bulunduğu tarafın oyu üstün sayılır.',
        'Kura çekilir.',
        'Karar reddedilmiş sayılır.',
        'Oylama tekrarlanır.',
        'Meclis başkanına sorulur.',
      ],
      0,
      'Encümen başkanının oyu eşitlik halinde üstündür.',
      '5302 sayılı Kanun'
    ),
    q5442(7, 12, 'Orta',
      'İl encümeninin sekreterya hizmetlerini kim yürütür?',
      [
        'İl özel idaresi genel sekreterliği veya görevlendirilen birim personeli',
        'Valinin özel kalemi',
        'İl emniyet müdürlüğü',
        'Belediye yazı işleri müdürü',
        'Köy muhtarları derneği'
      ],
      0,
      'Encümen yazışma ve sekreterya işlerini özel idare genel sekreterliği yürütür.',
      '5302 sayılı Kanun'
    ),
    q5442(7, 13, 'İleri',
      'İl encümeninin kamulaştırma kararı alabilmesi için hangi şart aranır?',
      [
        'Kamu yararı kararına dayanılarak 5302 ve 2942 sayılı Kamulaştırma Kanunu çerçevesinde encümen kamu yararı ve bedel/kamulaştırma kararını alır.',
        'Doğrudan Bakanlar Kurulu kararı şarttır.',
        'Encümen kamulaştırma yapamaz.',
        'Yalnızca mahkeme kararıyla kamulaştırılır.',
        'Muhtarların onayı şarttır.',
      ],
      0,
      'Encümen il özel idaresi adına kamulaştırma işlemlerini yürütür.',
      '5302 sayılı Kanun, 2942 sayılı Kanun'
    ),
    q5442(7, 14, 'Orta',
      'İl encümeni toplantılarına mazeretsiz olarak üst üste katılmayan üyelerin durumu ne olur?',
      [
        'Üyeliklerinin düşmesi (devamsızlık nedeniyle) kanuni hükümlere göre işlem yapılır.',
        'Hiçbir şey olmaz.',
        'Vali tarafından cezalandırılırlar.',
        'Maaşları iki katına çıkarılır.',
        'Hapse atılırlar.'
      ],
      0,
      'Devamsızlık hallerinde üyeliklerin düşmesi usulleri uygulanır.',
      '5302 sayılı Kanun'
    ),
    q5442(7, 15, 'İleri',
      'İl encümeninin kararlarından zarar gören üçüncü kişilerin başvuru yolları nelerdir?',
      [
        'İdari Yargılama Usulü Kanunu (İYUK) uyarınca idare mahkemelerinde iptal ve tam yargı davası açabilirler.',
        'Sadece valiye dilekçe verebilirler, dava açamazlar.',
        'Anayasa Mahkemesine bireysel başvuru yapabilirler.',
        'Encümeni doğrudan icraya verebilirler.',
        'Hiçbir hak arama yolları yoktur.'
      ],
      0,
      'Encümen kararlarına karşı idari yargı yolu açıktır.',
      'Anayasa m.125, İYUK'
    ),
    q5442(7, 16, 'Orta',
      'İl encümeninin bütçe taslağı üzerindeki yetkisi nedir?',
      [
        'Genel sekreterce hazırlanan bütçe taslağını inceleyerek il genel meclisine sunmak üzere görüş bildirir.',
        'Bütçeyi tek başına kesin olarak onaylar.',
        'Bütçeyi tamamen reddedebilir.',
        'Bütçe ile ilgilenmez.',
        'Merkezi bütçeyi onaylar.'
      ],
      0,
      'Encümen bütçe tasarısını inceler ve meclise havale eder.',
      '5302 sayılı Kanun'
    ),
    q5442(7, 17, 'İleri',
      'İl encümeni ile ilçe encümenleri arasındaki fark nedir?',
      [
        'İl encümeni il özel idaresinin, ilçe encümeni ise (varsa ilçe özel idaresi mülga olduğundan günümüzde köylere hizmet götürme birlikleri veya benzeri mahalli birimlerin) yapısına benzer şekilde örgütlenmiştir.',
        'İkisi tamamen aynı kuruldur.',
        'İlçe encümeni il encümeninden üstündür.',
        'İlçe encümeninde vali görev yapar.',
        'Kanunda ilçe encümeni yoktur.'
      ],
      0,
      'İl encümeni il özel idaresi organıdır; ilçe düzeyinde kaymakamlığa bağlı ilçe encümenleri de kanunlarda öngörülen görevleri yürütür.',
      '5442 sayılı Kanun, 5302 sayılı Kanun'
    ),
    q5442(7, 18, 'Orta',
      'İl encümeninin toplantıları gizli mi yoksa açık mıdır?',
      [
        'Genel olarak kanuni usullere göre yapılır; gizli oturumlar kanunun öngördüğü hallerde söz konusu olabilir.',
        'Her zaman gizli bunkerlerde yapılır.',
        'Sokakta halka açık yapılır.',
        'İnternetten canlı yayınlanır.',
        'Toplantı tutulmaz.'
      ],
      0,
      'Encümen toplantıları mevzuattaki çalışma usullerine göre yürütülür.',
      '5302 sayılı Kanun'
    ),
    q5442(7, 19, 'İleri',
      'İl encümeni üyelerinin mal bildiriminde bulunma yükümlülüğü var mıdır?',
      [
        'Evet; 3628 sayılı Kanun gereği seçilmiş ve atanmış tüm encümen üyeleri mal bildiriminde bulunmak zorundadır.',
        'Sadece valiler mal bildirir.',
        'Mal bildirimi isteğe bağlıdır.',
        'Yalnızca dışarıdan katılanlar bildirir.',
        'Mal bildirimi kaldırılmıştır.'
      ],
      0,
      '3628 sayılı Kanun uyarınca encümen üyeleri mal bildirimi vermek zorundadır.',
      '3628 sayılı Kanun'
    ),
    q5442(7, 20, 'İleri',
      '5442 ve 5302 sayılı kanunlar bütünlüğü içinde il encümeninin idari sistemdeki yeri en doğru nasıl özetlenir?',
      [
        'İl özel idaresinin en önemli icra ve karar organlarından biri olup, vali başkanlığında yerel hizmetlerin finansal, ihale ve kamulaştırma kararlarını alan karma kuruldur.',
        'Merkezi idarenin adliye mahkemesidir.',
        'Köy muhtarları birliğidir.',
        'Sadece bütçe harcayan bir dernektir.',
        'Valinin özel koruma birimidir.'
      ],
      0,
      'İl encümeni özel idarenin icracı karma karar organıdır.',
      '5302 sayılı Kanun, 5442 sayılı Kanun'
    ),
  ],
};

export const PACK_08: AnayasaTestPack = {
  id: 'ilidaresi-5442-test-08',
  testNumber: 8,
  title: 'Test 08 · Mülki İdare Amirliği Teminatı ve İstisnai Memuriyetler',
  articleRange: 'm. 41–50',
  focusSummary: 'Mülki idare amirlerinin (vali ve kaymakamların) özlük hakları, nakil, atama, güvence ve memuriyet statüleri.',
  durationMinutes: 25,
  questions: [
    q5442(8, 1, 'İleri',
      '5442 sayılı Kanun ve ilgili personel rejimi çerçevesinde “Mülki İdare Amirliği Teminatı” (güvencesi) neyi ifade eder?',
      [
        'Vali ve kaymakamların görevlerini kanunlara uygun biçimde bağımsız ve tarafsız yürütebilmeleri için keyfi olarak meslekten çıkarılamamalarını veya haksız yere mağdur edilememelerini sağlayan kanuni güvenceleri',
        'Valilerin ömür boyu görevde kalma garantisini',
        'Kaymakamların maaşlarının asla kesilememesini',
        'Mülki amirlerin yargılanmasının tamamen yasak olmasını',
        'Valinin Cumhurbaşkanını denetleyebilmesini',
      ],
      0,
      'Mülki idare amirliği teminatı, mülki amirlerin görevlerinde tarafsızlık ve kanunilik ilkelerini korumak amacıyla getirilen güvencelerdir.',
      '5442 sayılı Kanun, 657 sayılı Kanun'
    ),
    q5442(8, 2, 'İleri',
      'Mülki idare amirlerinin (vali ve kaymakamların) atama, yer değiştirme ve sınıflandırılmalarında tabi oldukları özel kanun hangisidir?',
      [
        '657 sayılı Devlet Memurları Kanunu ve Mülki İdare Amirleri Atama ve Yer Değiştirme Yönetmeliği',
        'İş Kanunu',
        'Türk Ticaret Kanunu',
        'Dernekler Kanunu',
        'Belediye Kanunu',
      ],
      0,
      'Mülki idare amirleri 657 sayılı Kanun’un mülki idare amirliği hizmetleri sınıfına dâhildir ve özel yönetmeliklere tabidir.',
      '657 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(8, 3, 'Orta',
      'Valilerin ve kaymakamların görevden uzaklaştırılması (açığa alınması) hangi merciin kararıyla ve hangi usulle yapılır?',
      [
        'İçişleri Bakanının onayı/kararıyla',
        'İl genel meclisi oylamasıyla',
        'Köy muhtarlarının dilekçesiyle',
        'Doğrudan ilçe emniyet müdürünün kararıyla',
        'Mahalle esnafının oylamasıyla',
      ],
      0,
      'Mülki idare amirleri disiplin veya soruşturma hallerinde İçişleri Bakanı tarafından görevden uzaklaştırılabilir.',
      '657 sayılı Kanun m.145, 5442 sayılı Kanun'
    ),
    q5442(8, 4, 'İleri',
      'Mülki idare amirlerinin soruşturulması (örneğin görevleri sebebiyle işledikleri iddia edilen suçlar) hangi özel kanun hükümlerine tabidir?',
      [
        '4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun ve özel soruşturma usulleri (Cumhurbaşkanı / İçişleri Bakanı izin yetkisi)',
        'Doğrudan Ağır Ceza Mahkemesinde savcının sevk etmesiyle',
        'Askeri mahkemelerde yargılanırlar',
        'Yargılanamazlar, tam dokunulmazlıklıdırlar',
        'Sadece il genel meclisi yargılayabilir',
      ],
      0,
      'Mülki idare amirlerinin yargılanması 4483 sayılı Kanun ve özel yetkili mercilerin (İçişleri Bakanı / Cumhurbaşkanı) iznine tabidir.',
      '4483 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(8, 5, 'İleri',
      'Mülki idare amirlerinin özlük dosyaları, performans değerlendirmeleri ve birinci sicil amirleri kimlerdir?',
      [
        'Valiler için İçişleri Bakanı; kaymakamlar için ise Validir.',
        'Kaymakamlar için ilçe belediye başkanıdır.',
        'Valiler için il genel meclisi başkanıdır.',
        'Tüm mülki amirler için mahalle muhtarıdır.',
        'Sicil amirliği uygulaması tamamen kaldırılmıştır.'
      ],
      0,
      'Kaymakamların birinci sicil amiri vali, valilerin ise İçişleri Bakanıdır.',
      'İlgili Sicil Yönetmeliği, 5442 sayılı Kanun'
    ),
    q5442(8, 6, 'Orta',
      'Mülki idare amirlerinin sendika kurma veya sendikalara üye olma hakları hukuki olarak nasıldır?',
      [
        'Memur sendikaları kanununa tabidirler; ancak üst düzey kamu yöneticileri ve mülki idare amirlerinin belirli kısıtlamaları olabilir.',
        'Hiçbir sendikaya üye olamazlar, sendika hakkı tamamen yasaktır.',
        'DİSK genel başkanı olabilirler.',
        'Siyasi parti kurabilirler.',
        'Grev yapma hakları vardır.'
      ],
      0,
      'Mülki amirler ve üst düzey yöneticiler 4688 sayılı Kanun uyarınca sendikal haklarda özel kısıtlamalara tabidir.',
      '4688 sayılı Kanun'
    ),
    q5442(8, 7, 'İleri',
      'Mülki idare amirlerinin (kaymakam ve valilerin) başka kurumlara naklen atanması veya geçici görevlendirilmesi (vekâleten veya koordine görevlerle) hangi merci tarafından yapılır?',
      [
        'İçişleri Bakanlığının teklifi ve Cumhurbaşkanının onayıyla',
        'İl genel meclisi kararıyla',
        'Belediye başkanı talebiyle',
        'Köy ihtiyar heyeti kararıyla',
        'Yargıtay onayıyla',
      ],
      0,
      'Mülki idare amirlerinin atama ve yer değiştirmeleri müşterek kararname / Cumhurbaşkanı kararıyla yapılır.',
      '5442 sayılı Kanun, Atama Yönetmeliği'
    ),
    q5442(8, 8, 'Orta',
      'Mülki idare amirlerinin meslek içi eğitimleri ve kaymakam kursları hangi kurum bünyesinde verilir?',
      [
        'İçişleri Bakanlığı Eğitim Dairesi Başkanlığı (ATOM / Bakanlık içi eğitim merkezleri)',
        'Milli Eğitim Bakanlığı okullarında',
        'Devlet Su İşleri tesislerinde',
        'Askeri akademilerde',
        'Yurt dışı ticaret liselerinde',
      ],
      0,
      'Mülki amirlerin hizmet içi eğitimleri İçişleri Bakanlığı tarafından yürütülür.',
      '5442 sayılı Kanun'
    ),
    q5442(8, 9, 'İleri',
      'Mülki idare amirlerinin siyasi partilere üye olma veya siyasi faaliyette bulunma yasaklığı nasıldır?',
      [
        'Memuriyetleri süresince siyasi partilere üye olamazlar, siyasi faaliyette bulunamazlar; tarafsızlık ilkesine kesinlikle uymak zorundadırlar.',
        'İstedikleri siyasi partinin il başkanı olabilirler.',
        'Sadece yerel seçimlerde aday olabilirler.',
        'Siyasi yasak mülki amirler için geçerli değildir.',
        'Valiler bakan olabilirler.'
      ],
      0,
      '657 ve 5442 gereği mülki amirler tam bir tarafsızlık içinde görev yapar, siyasi üyelikleri yasaktır.',
      '657 sayılı Kanun m.7, 5442 sayılı Kanun'
    ),
    q5442(8, 10, 'Orta',
      'Mülki idare amirlerinin emeklilik yaş sınırı ve hizmet süreleri genel memur rejimine göre nasıl düzenlenmiştir?',
      [
        '657 sayılı Kanun’daki genel memur emeklilik yaş sınırı ve hizmet süresi kurallarına tabidirler.',
        '18 yaşında emekli olurlar.',
        'Emeklilik hakları yoktur.',
        'Sadece 80 yaşında emekli olurlar.',
        'Valiler ömür boyu çalışır.'
      ],
      0,
      'Mülki idare amirleri de diğer devlet memurları gibi 657 sayılı Kanun’un emeklilik hükümlerine tabidir.',
      '657 sayılı Kanun'
    ),
    q5442(8, 11, 'İleri',
      'Mülki idare amirlerinin ödüllendirilmesi, takdirname verilmesi ve terfi işlemleri hangi kurallara göre yürütülür?',
      [
        'Başarı belgeleri, üstün başarı belgeleri ve ödüller 657 sayılı Kanun ve ilgili sicil/ödül yönetmeliklerine göre valiler ve bakanlıkça verilir.',
        'Ödülleri ilçe halkı oylamayla belirler.',
        'Sadece muhtarlar takdirname verebilir.',
        'Ödüllendirme yasaktır.',
        'Maliye bakanı doğrudan para dağıtır.'
      ],
      0,
      'Mülki amirlerin ödüllendirilmesi devlet memurluğu ödül mevzuatına tabidir.',
      '657 sayılı Kanun m.122'
    ),
    q5442(8, 12, 'Orta',
      'Mülki idare amirlerinin görev yaptıkları yerlerde ikamet etme zorunluluğu (lojman/ikametgah kuralı) nasıldır?',
      [
        'Görevli oldukları il veya ilçede ikamet etmek zorundadırlar; izinsiz ve mazeretsiz olarak görev yerinden ayrılamazlar.',
        'İstedikleri ülkede yaşayabilirler.',
        'Sadece Ankara’da oturmak zorundadırlar.',
        'İkamet zorunluluğu yoktur.',
        'Köy odasında kalmak zorundadırlar.'
      ],
      0,
      'Mülki amirler kanunen görev yerlerinde ikamet etmek ve izin almadan ayrılmamakla yükümlüdür.',
      '5442 sayılı Kanun'
    ),
    q5442(8, 13, 'İleri',
      'Mülki idare amirlerinin görevleri sırasında silah taşıma ve koruma tedbirleri hukuki olarak nasıl düzenlenmiştir?',
      [
        'Görevlerinin doğası gereği resmi silah taşıma ruhsatına ve koruma tedbirlerine kanunen haizdirler.',
        'Silah taşımaları kesinlikle yasaktır.',
        'Sadece av tüfeği taşıyabilirler.',
        'Silahlarını mahalle muhtarından alırlar.',
        'Silah taşıma yetkisi sadece polise aittir.'
      ],
      0,
      'Mülki amirler silah ruhsatı ve taşıma yetkisine meslekleri gereği sahiptir.',
      '6136 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(8, 14, 'Orta',
      'Mülki idare amirlerinin mal beyanında bulunma dönemi ve usulü nedir?',
      [
        '3628 sayılı Kanun gereği belirli yıllarda ve mal varlığında önemli değişiklik olduğunda yenilenmek üzere mal bildiriminde bulunurlar.',
        'Mal bildirimine gerek yoktur.',
        'Sadece emekli olurken bildirirler.',
        'Günde bir kez bildirirler.',
        'Banka hesaplarını gizlerler.'
      ],
      0,
      '3628 sayılı Kanun uyarınca mal beyanı zorunludur.',
      '3628 sayılı Kanun'
    ),
    q5442(8, 15, 'İleri',
      'Mülki idare amirlerinin yurtdışı staj, lisansüstü eğitim veya inceleme gezilerine gönderilmesi hangi kurumun iznine ve programına tabidir?',
      [
        'İçişleri Bakanlığı (Personel Genel Müdürlüğü ve Eğitim Dairesi) onay ve programına tabidir.',
        'Kendi başlarına istedikleri ülkeye gidebilirler.',
        'Yurtdışına çıkmaları yasaktır.',
        'Sadece turizm bakanlığı izin verir.',
        'BM kararı gereklidir.'
      ],
      0,
      'Yurtdışı görev ve stajlar İçişleri Bakanlığının izniyle yürütülür.',
      '5442 sayılı Kanun ve Atama Yönetmeliği'
    ),
    q5442(8, 16, 'Orta',
      'Mülki idare amirlerinin basına açıklama yapma veya demeç verme yetkisi hangi kurallara tabidir?',
      [
        'Devlet memurlarının basına bilgi verme ve demeç verme yönetmeliğine ve valilik protokol kurallarına uygun olarak yapılır.',
        'İstedikleri gibi her sırrı medyada paylaşabilirler.',
        'Basınla konuşmaları tamamen yasaktır.',
        'Sadece sosyal medyada açıklama yaparlar.',
        'Gazete sahibi olabilirler.'
      ],
      0,
      'Mülki amirler basınla ilişkilerde devlet memurluğu disiplin ve açıklama kurallarına uymak zorundadır.',
      '657 sayılı Kanun m.15'
    ),
    q5442(8, 17, 'İleri',
      'Mülki idare amirlerinin denetim elemanları (mülkiye müfettişleri) tarafından denetlenmesi nasıl yapılır?',
      [
        'İçişleri Bakanlığı Mülkiye Teftiş Kurulu müfettişleri tarafından il ve ilçelerdeki idari, mali ve adli işlemler periyodik olarak teftiş edilir.',
        'Müfettişler sadece maliye bakanlığından gelir.',
        'Teftiş uygulaması kaldırılmıştır.',
        'Müfettişleri kaymakam seçer.',
        'Sadece halk oylamasıyla denetlenirler.'
      ],
      0,
      'Mülkiye müfettişleri mülki amirleri ve il/ilçe teşkilatlarını teftiş eder.',
      '5442 sayılı Kanun'
    ),
    q5442(8, 18, 'Orta',
      'Mülki idare amirlerinin çalışma saatleri ve nöbet uygulamaları nasıldır?',
      [
        '7 gün 24 saat esasına göre (kriz, afet ve asayiş durumlarında kesintisiz) kamusal sorumluluk bilinciyle çalışırlar.',
        'Sadece hafta içi 08:00 - 17:00 arası çalışırlar, hafta sonu telefonları kapalıdır.',
        'Yılda sadece 3 ay çalışırlar.',
        'Yalnızca gece mesaisi yaparlar.',
        'Çalışma saatleri esnek değildir, memur gibidirler.'
      ],
      0,
      'Mülki idare amirliği 7/24 esasına dayanan kesintisiz bir sorumluluk mesleğidir.',
      '5442 sayılı Kanun'
    ),
    q5442(8, 19, 'İleri',
      'Mülki idare amirlerinin özlük hakları ve maaşları diğer genel memurlardan hangi yönüyle ayrılır?',
      [
        'Mülki idare amirliği hizmetleri sınıfına ait özel tazminatlar, makam tazminatı ve ek göstergeler uygulanır.',
        'Hiçbir farkları yoktur, düz memur maaşı alırlar.',
        'Maaşlarını belediye öder.',
        'Maaş almazlar, gönüllü çalışırlar.',
        'Döviz olarak ödeme yapılır.'
      ],
      0,
      'Mülki amirler özel ek gösterge ve makam tazminatı haklarına sahiptir.',
      '657 sayılı Kanun (Ek Gösterge Cetvelleri)'
    ),
    q5442(8, 20, 'İleri',
      '5442 sayılı Kanun’un mülki idare amirliği teminatı ve statü hükümlerinin özü nedir?',
      [
        'Mülki amirlerin devleti ve kanunları tarafsızlıkla temsil edebilmeleri için mesleki güvencelere sahip, disiplinli ve merkezi idarenin omurgasını oluşturan özel statülü yöneticiler olmaları',
        'Sadece siyasi kadrolar olmaları',
        'Belediye başkanlarının emrinde çalışan kâtipler olmaları',
        'Herhangi bir hukuki güvencelerinin bulunmaması',
        'Yalnızca seçimle iş başına gelmeleri'
      ],
      0,
      'Mülki amirlik teminatı devletin tarafsız ve kanunî idare ilkesinin güvencesidir.',
      '5442 sayılı Kanun ve İdare Hukuku Doktrini'
    ),
  ],
};
