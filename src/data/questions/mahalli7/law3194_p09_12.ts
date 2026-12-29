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
) => qMahalliLaw('3194', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_3194_P09_12: AnayasaTestPack[] = [
  {
    id: 'kanun-3194-test-09',
    testNumber: 9,
    title: 'Test 9 · Müelliflik, Fenni Mesuliyet, Şantiye Şefliği ve Müteahhitlik',
    articleRange: '3194 s. K. m. 28 (7579 s. K. dahil)',
    focusSummary: 'Fenni mesuliyetin ayrı ayrı üstlenilmesi, 6 iş günü bildirim ve 3 iş günü idare işlemi, istifa/ölüm sonuçları, yasaklar, şantiye şefinin günlük iş ve usta kaydı (7579), yangın güvenliği periyodik kontrolleri ve yangın güvenlik uzmanları (7579), denetçi elektronik takibi (7579) ve vergi/SGK borcu nedeniyle iskan.',
    durationMinutes: 25,
    questions: [
      q(9, 1, 'Temel',
        '3194 sayılı Kanun m.28/1’e göre mimarlık, mühendislik ve planlama hizmetine ilişkin harita, plan, etüt, proje ve eklerinin düzenlenmesi hangi kriterlere göre ve kimlere yaptırılır?',
        [
          'Yalnızca yapı sahibinin yazılı tercihiyle herhangi bir serbest teknik elemana',
          'Uygulamada bulunulacak alanın, yerleşme merkezinin ve yapının sınıfına, özelliğine ve büyüklük derecesine göre uzmanlık alanlarına uygun olarak m.38’de belirtilen meslek mensuplarına',
          'Yalnızca ilgili belediyenin kendi kadrolu memurlarına',
          'Her yapı türünde yalnızca inşaat teknikerleri ile kalfa odası üyelerine',
          'Yalnızca valilik onaylı anonim yapı şirketlerinin yönetim kurulu üyelerine'
        ],
        1,
        'm.28/1 gereği harita, plan, etüt, proje ve eklerinin düzenlenmesi ve yerine getirilmesi, alanın/yerleşme merkezinin/yapının sınıf, özellik ve büyüklük derecesine göre uzmanlık alanlarına uygun olarak m.38’de belirtilen meslek mensuplarına yaptırılır.',
        '3194 s. K. m. 28/1'
      ),
      q(9, 2, 'Orta',
        '3194 sayılı Kanun m.28/2’ye (7221/9 md. eki) göre ileri tasarım yöntemleri ve teknolojileri gerektiren özellik arz eden binaların projeleri nasıl hazırlanır?',
        [
          'Müteahhidin kendi teknik bürosu tarafından doğrudan onaylanır',
          'Bakanlıkça çıkarılan yönetmelik çerçevesinde yeterli uzmanlığı haiz mühendislerin gözetiminde yapılır',
          'Yalnızca meslek odası genel kurulunun özel izniyle çizilir',
          'Sadece belediye meclisi kararı ile proje yarışmasına çıkarılır',
          'Zorunlu olarak Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğünce çizilir'
        ],
        1,
        '7221/9 md. ile eklenen hükme göre ileri tasarım yöntemleri ve teknolojileri gerektiren özellik arz eden binaların projeleri, bu alanda Bakanlık tarafından çıkarılan yönetmelik çerçevesinde yeterli uzmanlığı haiz mühendislerin gözetiminde yapılır.',
        '3194 s. K. m. 28/2'
      ),
      q(9, 3, 'Temel',
        '3194 sayılı Kanun m.28/2’ye göre fenni mesuller; yapıda yetki belgesi olmayan usta çalıştırılması, şantiye şefi bulundurulmaksızın yapım işinin sürdürülmesi, yapının mevzuata aykırı yapılması veya istifaları halinde bu durumları kaç gün içinde ilgili idareye yazılı olarak bildirmek zorundadır?',
        [
          '3 iş günü içinde',
          '5 iş günü içinde',
          '6 iş günü içinde',
          '10 iş günü içinde',
          '15 takvim günü içinde'
        ],
        2,
        'm.28/2 uyarınca fenni mesuller söz konusu aykırılıkları veya istifalarını altı (6) iş günü içinde ilgili idareye yazılı olarak bildirmek zorundadır; aksi takdirde kanuni mesuliyetten kurtulamazlar.',
        '3194 s. K. m. 28/2'
      ),
      q(9, 4, 'Orta',
        'Fenni mesul tarafından m.28/2 kapsamında yapılan yazılı bildirim üzerine ilgili idare, en geç kaç iş günü içinde m.32 uyarınca mühürleme ve durdurma işlemi yapar?',
        [
          '1 iş günü',
          '3 iş günü',
          '6 iş günü',
          '7 iş günü',
          '10 iş günü'
        ],
        1,
        'm.28/2 son cümleye göre fenni mesulün bildirimi üzerine ilgili idarece en geç üç (3) iş günü içinde 32 nci maddeye göre işlem yapılır.',
        '3194 s. K. m. 28/2'
      ),
      q(9, 5, 'Orta',
        '3194 sayılı Kanun m.28/3’e göre fenni mesulün istifası veya ölümü halinde inşaatın devamı ve sorumluluk rejimine ilişkin aşağıdakilerden hangisi doğrudur?',
        [
          'İstifa eden fenni mesul, istifa tarihinden önce yapılan işlere dair sorumluluğundan otomatik olarak kurtulur',
          'Başka bir meslek mensubu fenni mesuliyeti üstlenmedikçe yapının devamına izin verilmez; yeni atanan fenni mesul önceki işlerin denetlenmesinden ve hata/eksiklik varsa giderilmesini sağlamaktan da sorumludur',
          'Ölüm halinde inşaat, ruhsat süresi dolana kadar fenni mesulsüz sürdürülebilir',
          'Yeni atanan fenni mesul sadece kendi atanma tarihinden sonraki imalatlardan sorumludur, önceki hataları bildirmek zorunda değildir',
          'İstifa sonrası 30 gün boyunca yapı sahibi geçici fenni mesuliyet üstlenebilir'
        ],
        1,
        'm.28/3 gereğince fenni mesulün istifası veya ölümü halinde başka bir meslek mensubu fenni mesuliyeti üstlenmedikçe yapının devamına izin verilmez. İstifa edenin önceki işlere dair sorumluluğu devam eder; yeni atanan fenni mesul ise daha önce yapılan işlerin denetlenmesinden, eksiklik ve hata varsa giderilmesini sağlamaktan ve bildirimde bulunmaktan da sorumludur.',
        '3194 s. K. m. 28/3'
      ),
      q(9, 6, 'Temel',
        '3194 sayılı Kanun m.28/4 ve 5’e göre fenni mesulün yardımcı fen adamı istihdamı ve meslek odasına bildirimlere ilişkin hangisi yanlıştır?',
        [
          'Fenni mesuller, yönetmelikte belirlenen sınıf, özellik ve büyüklüğe sahip yapıların denetimine yardımcı olmak üzere m.38’e göre fen adamı istihdam etmek zorundadır',
          'Fenni mesuller uzmanlık alanlarına göre yapım işlerinin denetimine ilişkin belgeler ile mimarlık ve mühendislik hizmetleri raporunu idareye vermek zorundadır',
          'Fenni mesuller yapı kullanma izin belgesini imzalamak mecburiyetindedir',
          'Yapıya ilişkin bilgiler ilgili idarece etüt ve proje müelliflerinin, fenni mesullerin, yapı müteahhitlerinin ve şantiye şefi mimar/mühendisin üyesi bulunduğu meslek odasına üyelik kayıtlarına işlenmek üzere bildirilir',
          'Meslek odasına bildirim yükümlülüğü yalnızca kamu yapıları için geçerlidir; özel yapılarda meslek odasına bildirim yapılmaz'
        ],
        4,
        'm.28/5 uyarınca yapıya ilişkin bilgiler ilgili idarece tüm ruhsatlı yapılarda etüt ve proje müelliflerinin, fenni mesullerin, yapı müteahhitlerinin ve şantiye şefi mimar veya mühendisin üyesi bulunduğu meslek odasına üyelik kayıtlarına işlenmek üzere bildirilir.',
        '3194 s. K. m. 28/4–5'
      ),
      q(9, 7, 'Temel',
        '3194 sayılı Kanun m.28/6’ya göre fenni mesuller ve yapı sahibi açısından aşağıdaki bağdaşmazlıklardan hangisi doğrudur?',
        [
          'Fenni mesul mesuliyet üstlendiği yapıda aynı zamanda şantiye şefliği yapabilir, ancak müteahhitlik yapamaz',
          'Yapı sahibi teknik okul mezunuysa kendi yapısının fenni mesuliyetini üstlenebilir',
          'Fenni mesuller mesuliyet üstlendikleri yapı ile alakalı olarak yapı müteahhitliği, şantiye şefliği, taşeronluk ve malzeme satıcılığı yapamaz; yapı sahibi yapısının fenni mesuliyetini üstlenemez',
          'Fenni mesul yalnızca taşeronluk yapabilir, malzeme satıcılığı yapamaz',
          'Yapı sahibi aynı zamanda yapı müteahhidi ise fenni mesuliyetini de kendisi üstlenmek zorundadır'
        ],
        2,
        'm.28/6 açık hükmüne göre fenni mesuller mesuliyet üstlendikleri yapı ile alakalı olarak yapı müteahhitliği, şantiye şefliği, taşeronluk ve malzeme satıcılığı yapamaz. Yapı sahibi de yapısının fenni mesuliyetini üstlenemez.',
        '3194 s. K. m. 28/6'
      ),
      q(9, 8, 'Orta',
        '3194 sayılı Kanun m.28/7’ye göre m.27 kapsamındaki yapılar ile entegre tesis niteliğinde olmayan ruhsata tabi tarım ve hayvancılık yapılarına ait etüt, proje ve fenni mesuliyet kimler tarafından hazırlanıp üstlenilebilir?',
        [
          'Yalnızca Tarım ve Orman Bakanlığı merkez teşkilatınca',
          'İl özel idarelerince veya Bakanlığın taşra teşkilatınca hazırlanabilir; fenni mesuliyeti il özel idaresinin veya Bakanlığın taşra teşkilatının mimar ve mühendisleri tarafından üstlenilebilir',
          'Sadece Ziraat Mühendisleri Odası yetkililerince',
          'Yalnızca yapı sahiplerince hazırlanan krokilerle',
          'Mutlaka büyükşehir belediyesi fen işleri daire başkanlığınca'
        ],
        1,
        'm.28/7 uyarınca m.27 kapsamındaki yapılar ile entegre tesis niteliğinde olmayan ruhsata tabi tarım ve hayvancılık yapılarına ait m.22’de yer alan etüt ve projeler il özel idarelerince veya Bakanlığın taşra teşkilatınca hazırlanabilir ve fenni mesuliyetleri de bunların mimar ve mühendisleri tarafından üstlenilebilir.',
        '3194 s. K. m. 28/7'
      ),
      q(9, 9, 'İleri',
        '3194 sayılı Kanun m.28/8’e 7/5/2026 tarihli ve 7579 sayılı Kanunun 12 nci maddesiyle eklenen hükme göre şantiye şefine getirilen yeni zorunluluk aşağıdakilerden hangisidir?',
        [
          'Her ay sonunda şantiyenin maliyet bilançosunu vergi dairesine bildirmek',
          'Şantiyede yürütülen günlük işlerin ve çalışan yetki belgeli ustaların kaydını Bakanlıkça belirlenecek usule uygun tutmak',
          'Şantiyede çalışan tüm işçilerin SGK primlerini bizzat kendi hesabından ödemek',
          'Yetki belgesi bulunmayan ustaları 15 günlük eğitimden geçirerek belgelemek',
          'Yapı ruhsatını e-Devlet üzerinden her hafta yenilemek'
        ],
        1,
        '7579 sayılı Kanun m.12 (yürürlük 22/5/2026) ile m.28/8’in sonuna eklenen cümle uyarınca şantiye şefi, şantiyede yürütülen günlük işlerin ve çalışan yetki belgeli ustaların kaydını Bakanlıkça belirlenecek usule uygun tutmak zorundadır.',
        '3194 s. K. m. 28/8 (7579/12 md.)'
      ),
      q(9, 10, 'Orta',
        '3194 sayılı Kanun m.28/8’e göre yapı müteahhidi ve şantiye şefinin yapım işini sürdürme ve usta çalıştırma yasakları hakkında hangisi doğrudur?',
        [
          'Fenni mesullerin denetimi olmaksızın kaba inşaat işlerini sürdürebilirler, ancak tesisat işlerini sürdüremezler',
          'İlgili fenni mesullerin denetimi olmaksızın inşaat ve tesisatlarına ilişkin yapım işlerini sürdüremez, inşaat ve tesisat işlerinde yetki belgesi olmayan usta çalıştıramazlar',
          'Yetki belgesiz usta oranı toplam çalışanların %20’sini geçmemek üzere serbesttir',
          'Şantiye şefi yalnızca betonarme işlerden sorumludur, tesisattan sorumlu değildir',
          'Yapı sahibinin yazılı onayı varsa fenni mesul denetimi aranmaz'
        ],
        1,
        'm.28/8 gereği yapı müteahhidi ve şantiye şefi, ilgili fenni mesullerin denetimi olmaksızın inşaat ve tesisatlarına ilişkin yapım işlerini sürdüremez, inşaat ve tesisat işlerinde yetki belgesi olmayan usta çalıştıramaz.',
        '3194 s. K. m. 28/8'
      ),
      q(9, 11, 'Orta',
        '3194 sayılı Kanun m.28/9’a göre yapı müteahhitlerinin yetki belgesi alması ve kayıtlarının tutulmasına ilişkin aşağıdakilerden hangisi doğrudur?',
        [
          'Yetki belgeleri yalnızca daimi olarak düzenlenir, geçici belge verilemez',
          'Müteahhitlik için yalnızca belediye meclisi kararı yeterlidir, Bakanlık veya yetkilendirilmiş idareden yetki belgesi aranmaz',
          'Bakanlıktan veya Bakanlıkça yetkilendirilmiş idareden uygun sınıfta yetki belgesi almaksızın yapım işlerinin müteahhitliği üstlenilemez; yetki belgeleri geçici veya sınıflandırma yapılarak daimi olarak düzenlenebilir',
          'Gerçek kişilere ve özel hukuk tüzel kişilerine yapı inşa eden müteahhitlerin kayıtları il bazında tek bir toplu defterde tutulur',
          'Müteahhit kayıtları yalnızca mali denetim amacıyla Hazine ve Maliye Bakanlığına gönderilir'
        ],
        2,
        'm.28/9 (7153/14 değişikliği dahil) uyarınca Bakanlıktan veya Bakanlıkça yetkilendirilmiş idareden uygun sınıfta yetki belgesi almaksızın inşaat ve tesisat dahil yapım işlerinin müteahhitliği üstlenilemez. Yetki belgeleri geçici veya sınıflandırma yapılarak daimi olarak düzenlenebilir ve her yapı için ayrı ayrı tutulan kayıtların birer nüshası Bakanlığa gönderilir.',
        '3194 s. K. m. 28/9'
      ),
      q(9, 12, 'Orta',
        '3194 sayılı Kanun m.28/10’a göre yapının tamamlandığı tespit tutanağıyla belirlenmesine rağmen, yapı müteahhidinin yapım işlerinden doğan vergi ve sigorta primi borçları ile diğer sorumluluklarını yerine getirmemesi nedeniyle yapı kullanma izin belgesi verilemiyorsa nasıl işlem yapılır?',
        [
          'Müteahhidin tüm borçları ödenmedikçe hiçbir surette yapı kullanma izin belgesi düzenlenemez',
          'Yapının müteahhidi olmayan yapı sahibinin talebi üzerine, ilgili idarece durum tespit edilerek yapı kullanma izin belgesi verilir ve belgenin bir örneği ilgili kurumlara, meslek odalarına ve Bakanlığa gönderilir',
          'Belediye encümeni müteahhidin borcunu yapı sahibinden tahsil ederek izin belgesini düzenler',
          'Yapı sahibi ancak sulh hukuk mahkemesinden karar alırsa geçici kullanma izni alabilir',
          'Müteahhidin borçları için yapının üzerine Hazine tarafından otomatik ipotek tesis edildikten sonra izin verilir'
        ],
        1,
        'm.28/10’a göre fenni mesullerce raporları hazırlanan ve yapı sahibi, fenni mesuller ve ilgili idare elemanlarının birlikte düzenlediği tespit tutanağı ile tamamlandığı belirlenen, ancak müteahhidin vergi ve SGK primi borçları nedeniyle iskanı verilemeyen yapılarda, yapının müteahhidi olmayan yapı sahibinin talebi üzerine ilgili idarece durum tespit edilerek yapı kullanma izin belgesi verilir.',
        '3194 s. K. m. 28/10'
      ),
      q(9, 13, 'İleri',
        '3194 sayılı Kanun m.28/11’e göre ruhsat süresi dolmamış bir yapının etüt ve proje müellifliği, yapı müteahhitliği ve şantiye şefliği görevlerinden herhangi birini üstlenmemiş olan yapı sahibinin sorumluluk durumu nasıldır?',
        [
          'Yapı sahibi tüm kusurlardan müteselsilen birinci derecede sorumlu tutulur',
          'Bütün sorumluluk, ilgisine göre etüt ve proje müelliflerine, yapı müteahhidine, şantiye şefine ve ilgili fenni mesullere aittir',
          'Sorumluluk yarı yarıya yapı sahibi ile belediye imar müdürlüğü arasında paylaşılır',
          'Ruhsat süresi dolmadığı sürece yalnızca yapı müteahhidi tek başına sorumludur',
          'Yalnızca şantiye şefi cezai ve hukuki sorumluluk taşır'
        ],
        1,
        'm.28/11 gereği yapı sahibi, ruhsat süresi dolmamış olan bir yapının etüt ve proje müellifliği, yapı müteahhitliği ve şantiye şefliği görevlerinden herhangi birini üstlenmemiş ise bütün sorumluluk ilgisine göre etüt ve proje müelliflerine, yapı müteahhidine, şantiye şefine ve ilgili fenni mesullere aittir.',
        '3194 s. K. m. 28/11'
      ),
      q(9, 14, 'İleri',
        '7579 sayılı Kanunun 12 nci maddesiyle 3194 sayılı Kanun m.28’e eklenen fıkraya göre kullanıma yönelik belgeye sahip yapılarda yangın güvenliğine yönelik periyodik kontroller hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Kontroller idarenin resen teftişiyle ve yapı sahibinin başvurusu aranmaksızın yalnızca 10 yılda bir yapılır',
          'Yapı sahibinin süresi içinde başvurusu üzerine kontroller; belediyelerin ilgili itfaiye teşkilatı veya itfaiyenin gerekli gördüğü durumlarda Bakanlıkça ya da yetkilendirdiği kurum/kuruluşlarca eğitim ve sınavda başarılı olup yetkilendirilen yangın güvenlik uzmanları tarafından yangın güvenlik raporu düzenlenmek suretiyle gerçekleştirilir',
          'Kontrolleri yalnızca Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğünün yapı denetim memurları yapabilir',
          'Yangın güvenlik raporunu düzenleme yetkisi sadece yapı müteahhitlerine aittir',
          'Belediyeler bu kontrollerin yapılması ve raporların hazırlanması konusunda yetkisizdir; tüm tedbirleri yalnızca valilik alır'
        ],
        1,
        'm.28/12 (7579/12 md., 2026) uyarınca kullanıma yönelik belgeye sahip yapılarda yapı sahibinin süresi içinde başvurusu üzerine yangın güvenliğine yönelik periyodik kontroller; belediyelerin ilgili itfaiye teşkilatı veya itfaiyenin gerekli gördüğü durumlarda Bakanlıkça ya da yetkilendirdiği kurum/kuruluşlarca verilen eğitim ve sınavda başarılı olup yetkilendirilen yangın güvenlik uzmanlarınca yangın güvenlik raporu düzenlenerek yapılır. Belediyeler bu konuda gerekli tedbirleri alır.',
        '3194 s. K. m. 28/12 (7579/12 md.)'
      ),
      q(9, 15, 'İleri',
        '7579 sayılı Kanunun 12 nci maddesiyle 3194 sayılı Kanun m.28’e eklenen son fıkraya göre yapı denetim kuruluşlarında görev alan denetçilerin takibi ve yapı ruhsatındaki imza/isim durumu hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Denetçilerin isim ve ıslak imzalarının yapı ruhsatının ön yüzünde yer alması zorunludur',
          'Denetçilerin hangi yapılarda hangi tarih aralığında görev aldıkları Bakanlıkça kurulacak elektronik sistem üzerinden takip edilir; yapı ruhsatında bu kişilerin isim ve imzaları yer almaz',
          'Denetçiler yalnızca bağlı bulundukları meslek odasının yazılı defterinden takip edilir',
          'Yapı ruhsatında denetçilerin yalnızca sicil numaraları değil, adres bilgileri de açıkça yazılır',
          'Elektronik takip sistemi sadece büyükşehir belediyelerindeki yapılarda geçerlidir'
        ],
        1,
        'm.28/13 (7579/12 md., 2026) hükmüne göre yapı denetim kuruluşlarında görev alan denetçilerin hangi yapılarda hangi tarih aralığında görev aldıkları Bakanlıkça kurulacak elektronik sistem üzerinden takip edilir ve yapı ruhsatında bu kişilerin isim ve imzaları yer almaz.',
        '3194 s. K. m. 28/13 (7579/12 md.)'
      ),
      q(9, 16, 'Orta',
        '3194 sayılı Kanun m.28’e göre yangın güvenlik uzmanları hangi kurum veya kuruluşlarca verilen eğitim ve sınav sonucunda yetkilendirilir?',
        [
          'Yalnızca Türkiye Belediyeler Birliği tarafından',
          'Bakanlıkça veya Bakanlığın yetkilendirdiği kurum ve kuruluşlarca verilen eğitim ve sınavda başarılı olunması suretiyle',
          'İl AFAD müdürlüklerince düzenlenen sözlü mülakatla',
          'Doğrudan belediye itfaiye daire başkanlıklarınca sınavsız olarak',
          'Yükseköğretim Kurulu tarafından verilen sertifika ile'
        ],
        1,
        'm.28/12’ye göre yangın güvenlik uzmanları, binalarda yangından korunma önlemleri ve yangın söndürme sistemleri hakkında Bakanlıkça veya Bakanlığın yetkilendirdiği kurum ve kuruluşlarca verilen eğitim ve sınavda başarılı olup yetkilendirilir.',
        '3194 s. K. m. 28/12 (7579/12 md.)'
      ),
      q(9, 17, 'Orta',
        '3194 sayılı Kanun m.28’e göre fenni mesulün uzmanlık alanına göre yapıyı denetleme kapsamına aşağıdakilerden hangisi girmez?',
        [
          'Yapının, tesisatı ve malzemeleriyle birlikte 3194 sayılı Kanuna ve ilgili diğer mevzuata uygun inşa edilmesini denetlemek',
          'Yapının uygulama imar planına, ruhsata ve ruhsat eki etüt ve projelere uygunluğunu denetlemek',
          'Yapının standartlara ve teknik şartnamelere uygunluğunu denetlemek',
          'Yapıdaki aykırılığı 6 iş günü içinde ilgili idareye yazılı bildirmek',
          'Yapı müteahhidinin taşeronlarla yaptığı ticari fiyat sözleşmelerini onaylayıp hak ediş ödemelerini yürütmek'
        ],
        4,
        'm.28/2 uyarınca fenni mesul kamu adına teknik ve mevzuat denetimi yapar; müteahhidin taşeronlarla ticari fiyat sözleşmelerini onaylama veya hak ediş ödeme görevi yoktur.',
        '3194 s. K. m. 28/2'
      ),
      q(9, 18, 'Orta',
        'Fenni mesul istifa ettiğinde yerine yeni bir fenni mesul atanmış olsa dahi, tespit edilen eksiklik ve hatalar giderilmedikçe inşaat hakkında nasıl işlem yapılır?',
        [
          'İnşaat geçici olarak devam eder, hatalar iskan aşamasında giderilir',
          'Tespit edilen bu eksiklik ve hatalar giderilmedikçe inşaatın devamına izin verilmez',
          'Yeni fenni mesul sorumluluğu kabul etmezse eski fenni mesulün yetkisi otomatik uzar',
          'Yapı sahibi teminat yatırırsa inşaat devam edebilir',
          'Encümen kararıyla hatalar görmezden gelinip ruhsat yenilenir'
        ],
        1,
        'm.28/3 son cümle gereği yeni atanan fenni mesulün tespit ettiği veya var olan eksiklik ve hatalar giderilmedikçe inşaatın devamına izin verilmez.',
        '3194 s. K. m. 28/3'
      ),
      q(9, 19, 'Temel',
        '3194 sayılı Kanun m.28 uyarınca yapıda inşaat ve tesisat işleri ile kullanılan malzemelerin kamu adına denetimine ilişkin fenni mesuliyet nasıl üstlenilir?',
        [
          'Tüm yapı için tek bir müteahhit tarafından toplu olarak',
          'Ruhsat eki etüt ve projelerin gerektirdiği uzmanlığı haiz meslek mensupları tarafından ayrı ayrı üstlenilmek zorundadır',
          'Yalnızca mimarlar tarafından üstlenilir, mühendisler imza atamaz',
          'Belediye meclis üyelerinden biri tarafından fahri olarak üstlenilir',
          'Sadece yapı kullanma izni aşamasında bir kez üstlenilir'
        ],
        1,
        'm.28/2 ilk cümle gereği yapıda inşaat ve tesisat işleri ile kullanılan malzemelerin kamu adına denetimine ilişkin fenni mesuliyet, ruhsat eki etüt ve projelerin gerektirdiği uzmanlığı haiz meslek mensupları tarafından ayrı ayrı üstlenilmek zorundadır.',
        '3194 s. K. m. 28/2'
      ),
      q(9, 20, 'İleri',
        '3194 sayılı Kanun m.28 çerçevesinde aşağıdakilerden hangisi fenni mesulün idareye 6 iş günü içinde yazılı bildirim yükümlülüğünü doğuran hallerden biri değildir?',
        [
          'Yapıda yetki belgesi olmayan usta çalıştırılması',
          'Şantiye şefi bulundurulmaksızın yapım işinin sürdürülmesi',
          'Yapının mevzuata aykırı yapılması',
          'Fenni mesulün istifası',
          'Müteahhidin yapı sahibine malzeme teslimini 1 gün geciktirmesi'
        ],
        4,
        'm.28/2’de 6 iş günü içinde idareye yazılı bildirim zorunluluğu olan haller; yetki belgesi olmayan usta çalıştırılması, şantiye şefi bulundurulmaksızın yapım işinin sürdürülmesi, yapının mevzuata aykırı yapılması ve fenni mesulün istifası olarak sayılmıştır.',
        '3194 s. K. m. 28/2'
      ),
    ],
  },
  {
    id: 'kanun-3194-test-10',
    testNumber: 10,
    title: 'Test 10 · Ruhsat Süresi, Yapı Kullanma İzni ve Ruhsatsız/Aykırı Yapılar',
    articleRange: '3194 s. K. m. 29–32',
    focusSummary: '2 yıl başlama ve 5 yıl bitirme ruhsat süresi, ruhsat yenileme/tadil harç rejimi, 30 gün iskan süresi ve zımni izin, m.31 bitme günü ve elektrik/su/kanalizasyon yasağı, m.32 mühürleme, 7 gün tapu bildirimi, muhtar/ÇŞİB gönderimi, 1 ay giderme ve Bakanlık 2 ay/6 ay yıkım yetkisi ile %100 fazla tahsil.',
    durationMinutes: 25,
    questions: [
      q(10, 1, 'Temel',
        '3194 sayılı Kanun m.29/1’e göre yapıya başlama ve yapıyı bitirme müddetleri ruhsat tarihinden itibaren sırasıyla kaçar yıldır?',
        [
          'Başlama 1 yıl, bitirme 3 yıl',
          'Başlama 2 yıl, bitirme başlama müddetiyle birlikte 5 yıl',
          'Başlama 3 yıl, bitirme 7 yıl',
          'Başlama 2 yıl, bitirme 6 yıl',
          'Başlama 1 yıl, bitirme 5 yıl'
        ],
        1,
        'm.29/1’e göre yapıya başlama müddeti ruhsat tarihinden itibaren iki (2) yıldır. Bu müddet zarfında yapıya başlanmadığı veya başlanıp da başlama müddetiyle birlikte beş (5) yıl içinde bitirilmediği takdirde verilen ruhsat hükümsüz sayılır.',
        '3194 s. K. m. 29/1'
      ),
      q(10, 2, 'Orta',
        '3194 sayılı Kanun m.29/2’ye göre ruhsat yenilenmesi ve plan tadili sırasında harç uygulaması hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Her ruhsat yenilemesinde eski harcın tamamı yeniden tahsil edilir',
          'Ruhsat yenilenmesi ve plan tadili sırasında ayrıca harç alınmaz; ancak inşaat sahasında artış, brüt alanda veya nitelikte değişme olursa yeniden hesaplanacak harçtan evvelce ödenen harç tenzil edilir, azalma halinde iade yapılmaz',
          'Yeni durumda hesaplanan harç tutarında azalma olması halinde aradaki fark yapı sahibine faiziyle iade edilir',
          'İnşaat sahası artışı durumunda önceki ödenen harç dikkate alınmaz, toplam alan üzerinden sıfırdan harç alınır',
          'Plan tadilatı nedeniyle yapılan yenilemelerde harç muafiyeti yoktur'
        ],
        1,
        'm.29/2 gereği ruhsat yenilenmesi ve plan tadili sırasında ayrıca harç alınmaz. İnşaat sahasında artış, bağımsız bölümlerin brüt alanında veya niteliğinde değişme olması halinde yeniden hesaplanacak harçtan evvelce ödenen harç tutarı tenzil edilir; azalma olması halinde iade yapılmaz.',
        '3194 s. K. m. 29/2'
      ),
      q(10, 3, 'Temel',
        '3194 sayılı Kanun m.29/son’a göre yapı yerinde bulundurulması mecburi olan belgeler nelerdir?',
        [
          'Müteahhidin vergi levhası ve banka teminat mektubu',
          'Ruhsat ve ekleri',
          'Yalnızca tapu senedinin aslı',
          'Tüm bağımsız bölüm maliklerinin kimlik fotokopileri',
          'Kat irtifakı satış sözleşmeleri'
        ],
        1,
        'm.29/son açık hükmüne göre ruhsat ve eklerinin yapı yerinde bulundurulması mecburidir.',
        '3194 s. K. m. 29/3'
      ),
      q(10, 4, 'Orta',
        '3194 sayılı Kanun m.30/1’e göre yapı kullanma izni (iskân) alınması konusunda aşağıdakilerden hangisi yanlıştır?',
        [
          'Yapı tamamen bittiği takdirde tamamının kullanılabilmesi için inşaat ruhsatını veren belediye veya valilikten izin alınması mecburidir',
          'Kısmen kullanılması mümkün kısımları tamamlandığı takdirde bu kısımlarının kullanılabilmesi için de kısmi kullanma izni alınabilir',
          '27 nci maddeye göre ruhsata tabi olmayan köy yapılarının tamamen veya kısmen kullanılabilmesi için izin alınmasına gerek yoktur',
          'Mal sahibinin müracaatı üzerine yapının ruhsat ve eklerine uygun olduğu ve kullanılmasında fen bakımından mahzur görülmediğinin tespiti gerekir',
          '27 nci maddeye göre ruhsata tabi olmayan yapıların tamamen veya kısmen kullanılabilmesi için de ilgili belediye ve valilikten izin alınması mecburidir'
        ],
        2,
        'm.30/1 uyarınca 27 nci maddeye göre ruhsata tabi olmayan yapıların da tamamen veya kısmen kullanılabilmesi için ilgili belediye ve valilikten izin alınması mecburidir.',
        '3194 s. K. m. 30/1'
      ),
      q(10, 5, 'Temel',
        '3194 sayılı Kanun m.30/2’ye göre belediyeler ve valilikler mal sahiplerinin yapı kullanma izni müracaatlarını en geç kaç gün içinde neticelendirmek mecburiyetindedir ve neticelendirilmezse sonuç ne olur?',
        [
          'En geç 15 gün içinde; neticelendirilmezse başvuru reddedilmiş sayılır',
          'En geç 30 gün içinde; aksi halde sürenin sonunda yapının tamamının veya biten kısmının kullanılmasına izin verilmiş sayılır',
          'En geç 45 gün içinde; aksi halde ÇŞİB’e devredilir',
          'En geç 60 gün içinde; aksi halde yeniden başvuru gerekir',
          'En geç 10 iş günü içinde; aksi halde belediye encümeni para cezası öder'
        ],
        1,
        'm.30/2 gereği belediyeler ve valilikler mal sahiplerinin müracaatlarını en geç otuz (30) gün içinde neticelendirmek mecburiyetindedir; aksi halde bu müddetin sonunda yapının tamamının veya biten kısmının kullanılmasına izin verilmiş sayılır.',
        '3194 s. K. m. 30/2'
      ),
      q(10, 6, 'Orta',
        '3194 sayılı Kanun m.30/son’a göre yapı kullanma izninin verilmiş olması yapı sahibini hangi yükümlülüklerden kurtarmaz?',
        [
          'Yalnızca emlak vergisinden kurtarır',
          'Kanuna, ruhsat ve eklerine riayetsizlikten doğacak mesuliyetten ve her türlü vergi, resim ve harç ödeme mükellefiyetinden kurtarmaz',
          'Yalnızca cezai sorumluluktan kurtarır, mali yükümlülük devam eder',
          'Fenni mesulün tüm hukuki sorumluluğunu yapı sahibine geçirir',
          'İmar affı kapsamındaki yıkım kararlarından muafiyet sağlar'
        ],
        1,
        'm.30/3’e göre verilen kullanma izni, yapı sahibini kanuna, ruhsat ve eklerine riayetsizlikten doğacak mesuliyetten kurtarmayacağı gibi her türlü vergi, resim ve harç ödeme mükellefiyetinden de kurtarmaz.',
        '3194 s. K. m. 30/3'
      ),
      q(10, 7, 'Temel',
        '3194 sayılı Kanun m.31’e göre inşaatın bitme günü ve kullanma izni alınmamış yapıların altyapı hizmetlerinden yararlanması hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İnşaatın bitme günü müteahhidin şantiyeyi teslim ettiği gündür; şantiye elektriği süresiz devam eder',
          'İnşaatın bitme günü kullanma izninin verildiği tarihtir; izin alınmayan yapılara izin alınıncaya kadar elektrik, su ve kanalizasyon bağlanmaz, ancak kullanma izni alan bağımsız bölümler istifade ettirilir',
          'Yapının kaba inşaatı bitince kanalizasyon bağlanması zorunludur',
          'Bağımsız bölümlerden biri izin alsa bile bina tamamı bitmeden hiçbir bölüme su bağlanamaz',
          'Elektrik ve su bağlanamaz ama doğalgaz bağlanabilir'
        ],
        1,
        'm.31 gereğince inşaatın bitme günü, kullanma izninin verildiği tarihtir. Kullanma izni verilmeyen ve alınmayan yapılarda izin alınıncaya kadar elektrik, su ve kanalizasyon hizmetlerinden ve tesislerinden faydalandırılmazlar; ancak kullanma izni alan bağımsız bölümler bu hizmetlerden istifade ettirilir.',
        '3194 s. K. m. 31'
      ),
      q(10, 8, 'Orta',
        '3194 sayılı Kanun m.32/1’e (7221/10 md. değişikliği) göre ruhsatsız veya ruhsat ve eklerine ya da 27 nci madde kapsamında ruhsat alınmadan yapılabilen yapılarda projelerine ve mevzuatına aykırı yapı yapıldığının tespiti üzerine yapı mühürlendikten sonra tapu dairesine bildirim süresi kaç gündür?',
        [
          'En geç 3 iş günü içinde',
          'En geç 7 gün içinde yazılı olarak bildirilir',
          'En geç 15 gün içinde bildirilir',
          'En geç 1 ay içinde bildirilir',
          'Tapu dairesine bildirim yapılmaz, yalnızca muhtarlığa asılır'
        ],
        1,
        'm.32/1 (7221/10 ek cümleleri) uyarınca yapının imar mevzuatına aykırı olduğuna dair bilgi, tapu kayıtlarının beyanlar hanesine kaydedilmek üzere ilgili idaresince tapu dairesine en geç yedi (7) gün içinde yazılı olarak bildirilir ve aykırılığın giderildiğine dair bildirim yapılmadan kayıt kaldırılamaz.',
        '3194 s. K. m. 32/1'
      ),
      q(10, 9, 'Temel',
        '3194 sayılı Kanun m.32/2’ye (7221/10 md. değişikliği) göre yapı tatil zaptının tebliğ usulü ve nüshalarının gönderileceği merciler aşağıdakilerden hangisidir?',
        [
          'Yapı sahibinin MERNİS adresine iadeli taahhütlü postayla gönderilir; bir nüshası tapu müdürlüğüne bırakılır',
          'Yapı yerine asılmasıyla yapı sahibine tebliğ edilmiş sayılır; bir nüshası muhtara bırakılır, bir nüshası da Çevre ve Şehircilik İl Müdürlüğüne gönderilir',
          'Zabıta tarafından elden imza karşılığı müteahhite verilir; bir nüshası savcılığa gönderilir',
          'Yalnızca belediyenin internet sitesinde ilan edilir; muhtara bırakılmaz',
          'Gazetede ilanla tebliğ edilir ve bir nüshası yapı denetim firmasına verilir'
        ],
        1,
        'm.32/2 uyarınca durdurma, yapı tatil zaptının yapı yerine asılmasıyla yapı sahibine tebliğ edilmiş sayılır. Bu tebligatın bir nüshası muhtara bırakılır, bir nüshası da Çevre ve Şehircilik İl Müdürlüğüne gönderilir.',
        '3194 s. K. m. 32/2'
      ),
      q(10, 10, 'Temel',
        '3194 sayılı Kanun m.32/3’e göre yapı tatil zaptının asılmasından itibaren yapı sahibi en çok ne kadar süre içinde yapısını ruhsata uygun hale getirerek veya ruhsat alarak mührün kaldırılmasını isteyebilir?',
        [
          '15 gün içinde',
          'En çok 1 ay içinde',
          '45 gün içinde',
          'En çok 2 ay içinde',
          '6 ay içinde'
        ],
        1,
        'm.32/3 gereği bu tarihten itibaren en çok bir (1) ay içinde yapı sahibi, yapısını ruhsata uygun hale getirerek veya ruhsat alarak belediyeden veya valilikten mühürün kaldırılmasını ister.',
        '3194 s. K. m. 32/3'
      ),
      q(10, 11, 'Orta',
        '3194 sayılı Kanun m.32/son’a (7153/15 md. eki) göre idare tarafından ruhsata bağlanamayacağı veya aykırılıkların giderilemeyeceği tespit edilen yapılarda nasıl işlem yapılır?',
        [
          'Yapı sahibine önce 1 ay, ardından 2 ay ek süre verilmesi zorunludur',
          'Ruhsatı bir aylık süre beklenmeden iptal edilir ve mevzuata aykırı imalatlar hakkında beşinci fıkra (yıkım ve masraf tahsili) hükümleri uygulanır',
          'Sadece para cezası uygulanır, ruhsat iptal edilemez',
          'Durum doğrudan Bakanlığa bildirilip 6 ay beklenir',
          'Yapı tatil tutanağı kaldırılarak uzlaşma komisyonuna sevk edilir'
        ],
        1,
        'm.32/6 (7153/15 ek fıkra) uyarınca idare tarafından ruhsata bağlanamayacağı veya aykırılıkların giderilemeyeceği tespit edilen yapıların ruhsatı üçüncü fıkrada düzenlenen bir aylık süre beklenmeden iptal edilir ve mevzuata aykırı imalatlar hakkında beşinci fıkra hükümleri uygulanır.',
        '3194 s. K. m. 32/6'
      ),
      q(10, 12, 'İleri',
        '3194 sayılı Kanun m.32/5’e (7221/10 md. eki) göre bir ay içinde ruhsata uygun hale getirilmeyen veya ruhsat alınmayan yapılar için hangi sürelerde ve şartlarda Bakanlık devreye girerek yıkım gerçekleştirebilir?',
        [
          '1 ay içinde yıkım kararı alınmaz veya 3 ay içinde yıkılmazsa Bakanlık yıkabilir',
          '2 ay içinde hakkında yıkım kararı alınmayan yapılar ile hakkında yıkım kararı alınmış olmasına rağmen 6 ay içinde ilgili idaresince yıkılmayan yapılar Bakanlıkça yıkılabilir veya yıktırılabilir',
          '3 ay içinde yıkım kararı alınmaz veya 1 yıl içinde yıkılmazsa valilikçe yıkılır',
          '6 ay içinde yıkım kararı alınmaz veya 12 ay içinde yıkılmazsa TOKİ tarafından yıkılır',
          '15 gün içinde yıkım kararı alınmazsa savcılık emriyle yıkılır'
        ],
        1,
        'm.32/5 (7221/10 eki) gereğince 1 ay içinde uygun hale getirilmediğinin veya ruhsat alınmadığının tespit edilmesine rağmen iki (2) ay içinde hakkında yıkım kararı alınmayan yapılar ile hakkında yıkım kararı alınmış olmasına rağmen altı (6) ay içinde ilgili idaresince yıkılmayan yapılar Bakanlıkça yıkılabilir veya yıktırılabilir.',
        '3194 s. K. m. 32/5'
      ),
      q(10, 13, 'İleri',
        '3194 sayılı Kanun m.32/5 uyarınca Bakanlıkça yıkılan veya yıktırılan yapıların maliyetlerinin karşılanması ve tahsili hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Maliyetler Bakanlık bütçesinden hibe olarak karşılanır ve idareden talep edilmez',
          'Yıkım maliyetleri döner sermaye işletmesi gelirlerinden karşılanır ve %100 fazlası ile ilgili idaresinden tahsil edilir; tahsil edilememesi halinde idarenin 5779 sayılı Kanun gereğince aktarılan paylarından kesilerek döner sermayeye gelir kaydedilir',
          'Yıkım maliyetleri yalnızca %20 fazlası ile yapı sahibinden 6183 sayılı Kanuna göre tahsil edilir',
          'Maliyetler belediyenin İller Bankası sermaye payından %50 fazlasıyla kesilir',
          'Maliyetler doğrudan Hazine genel bütçesine gelir yazılır'
        ],
        1,
        'm.32/5’e göre Bakanlıkça yapılan yıkımların maliyetleri döner sermaye işletmesi gelirlerinden karşılanır ve maliyetler %100 fazlası ile ilgili idaresinden tahsil edilir. Tahsil edilememesi halinde ilgili idarenin 5779 sayılı Kanun gereğince aktarılan paylarından kesilerek tahsil olunur ve Bakanlığın döner sermaye işletmesi hesabına gelir olarak kaydedilir.',
        '3194 s. K. m. 32/5'
      ),
      q(10, 14, 'Orta',
        '3194 sayılı Kanun m.32/5’e göre ilgili idaresince gerçekleştirilen yıkımlarda yıkım kararı hangi organca alınır ve masrafı kimden tahsil edilir?',
        [
          'Belediye meclisi veya il genel meclisi kararını müteakip belediye veya valilikçe yıktırılır ve masrafı müteahhitten tahsil edilir',
          'Belediye encümeni veya il idare kurulu kararını müteakip, belediye veya valilikçe yıktırılır ve masrafı yapı sahibinden tahsil edilir',
          'Belediye başkanı veya kaymakam kararıyla yıktırılır ve masrafı fenni mesulden alınır',
          'İdare mahkemesi kararıyla yıktırılır ve masrafı hazineden karşılanır',
          'İmar komisyonu kararıyla yıktırılır ve masrafı yapı denetim kuruluşundan tahsil edilir'
        ],
        1,
        'm.32/5 ilk cümleye göre ruhsat iptal edilir ve ruhsata aykırı veya ruhsatsız yapılan bina, belediye encümeni veya il idare kurulu kararını müteakip belediye veya valilikçe yıktırılır ve masrafı yapı sahibinden tahsil edilir.',
        '3194 s. K. m. 32/5'
      ),
      q(10, 15, 'Orta',
        '3194 sayılı Kanun m.32/1’e (7153/15 md. değişikliği) göre m.32’deki mühürleme ve durdurma hükümleri hangi yapılar hakkında da uygulanır?',
        [
          'Yalnızca büyükşehir belediye sınırlarındaki katlı yapılara',
          'Ruhsatsız veya ruhsat ve eklerine aykırı yapıların yanı sıra, ruhsat alınmadan yapılabilecek yapılardan (m.27) projelerine ve ilgili mevzuatına aykırı yapılanlara da uygulanır',
          'Yalnızca ticari işletme ruhsatlı binalara',
          'Sadece inşaat alanı 500 m²’nin üzerindeki yapılara',
          'Yalnızca yapı kullanma izni alındıktan sonra yapılan yapılara'
        ],
        1,
        '7153/15 md. değişikliği ile m.32/1 kapsamındaki "ruhsat alınmadan yapılabilecek yapılar hariç" ibaresi çıkarılmış ve "...veya ruhsat alınmadan yapılabilecek yapılarda projelerine ve ilgili mevzuatına aykırı yapı yapıldığı..." hali de m.32 kapsamına alınmıştır.',
        '3194 s. K. m. 32/1 (7153/15 md.)'
      ),
      q(10, 16, 'Orta',
        '3194 sayılı Kanun m.29 kapsamında başlanmış ancak 5 yıllık ruhsat müddeti içinde bitirilememiş inşaatlarda hakların durumu nasıldır?',
        [
          'İnşaatın tamamlanmış kısmı da dahil hiçbir kazanılmış hak kalmaz, tamamı yıkılır',
          'Ruhsat hükümsüz sayılır ve yeniden ruhsat alınması mecburidir; ancak başlanmış inşaatlarda müktesep haklar saklıdır',
          'Ruhsat idarece resen 5 yıl daha ücretsiz uzatılır',
          'Müktesep hak yalnızca 3 yıl daha geçerli sayılır',
          'Sadece temel seviyesindeki yapılar müktesep hak kazanır'
        ],
        1,
        'm.29/1 son iki cümleye göre beş yıl içinde bitirilmediği takdirde verilen ruhsat hükümsüz sayılır, yeniden ruhsat alınması mecburidir; başlanmış inşaatlarda müktesep haklar saklıdır.',
        '3194 s. K. m. 29/1'
      ),
      q(10, 17, 'Orta',
        '3194 sayılı Kanun m.32/4’e göre mühürlenen bir yapıda inşaatın devamına izin verilebilmesinin şartı aşağıdakilerden hangisidir?',
        [
          'Yapı sahibinin belediyeye teminat mektubu sunması',
          'Aykırılığın giderilmiş olduğu veya ruhsat alındığı ve yapının bu ruhsata uygunluğunun inceleme sonunda anlaşılması üzerine mührün belediye veya valilikçe kaldırılması',
          'Muhtarın yazılı onay yazısı getirmesi',
          'İdari para cezasının %50 peşin ödenmesi',
          'Komşu parsel maliklerinin muvafakat vermesi'
        ],
        1,
        'm.32/4 gereğince ruhsata aykırılık olan yapıda, bu aykırılığın giderilmiş olduğu veya ruhsat alındığı ve yapının bu ruhsata uygunluğu inceleme sonunda anlaşılırsa, mühür belediye veya valilikçe kaldırılır ve inşaatın devamına izin verilir.',
        '3194 s. K. m. 32/4'
      ),
      q(10, 18, 'Temel',
        '3194 sayılı Kanun m.32/1’e göre aykırı yapının tapu kayıtlarının beyanlar hanesine işlenen şerhi ne zaman kaldırılabilir?',
        [
          'Yapı tatil tutanağından 1 yıl geçince tapu müdürlüğü tarafından resen',
          'Aykırılığın giderildiğine dair ilgili idaresince tapu dairesine bildirim yapılmadan beyanlar hanesindeki kayıt kaldırılamaz',
          'İdari para cezası ödenir ödenmez vergi dairesinin yazısı üzerine',
          'Yapı sahibinin talebiyle noter ihtarnamesi üzerine',
          'Yapı mühürlendikten 30 gün sonra otomatik olarak'
        ],
        1,
        'm.32/1 son cümleye göre aykırılığın giderildiğine dair ilgili idaresince tapu dairesine bildirim yapılmadan beyanlar hanesindeki kayıt kaldırılamaz.',
        '3194 s. K. m. 32/1'
      ),
      q(10, 19, 'Orta',
        '3194 sayılı Kanun m.32/1’e göre yapı tatil tutanağı düzenlenmesini ve inşaatın durdurulmasını gerektiren tespit kaynakları arasında hangisi yer almaz?',
        [
          'İlgili idarece tespit edilmesi',
          'Fenni mesulce tespit ve ihbar edilmesi',
          'Herhangi bir şekilde bu duruma muttali olunması',
          'Ruhsata aykırılık veya ruhsatsız başlama durumu',
          'Yalnızca Yargıtay’ın kesinleşmiş bozma kararı verilmiş olması'
        ],
        4,
        'm.32/1’e göre idarenin tespiti, fenni mesulün tespiti ve ihbarı veya herhangi bir şekilde bu duruma muttali olunması üzerine derhal inşaat durumu tespit edilip yapı mühürlenerek inşaat durdurulur; kesinleşmiş yargı kararı şartı aranmaz.',
        '3194 s. K. m. 32/1'
      ),
      q(10, 20, 'İleri',
        '3194 sayılı Kanun m.29, 30, 31 ve 32’de geçen süreler eşleştirildiğinde aşağıdakilerden hangisi yanlıştır?',
        [
          'Yapıya başlama ruhsat süresi: 2 yıl',
          'Yapıyı bitirme toplam ruhsat süresi: 5 yıl',
          'Yapı kullanma izni müracaatını neticelendirme süresi: en geç 30 gün',
          'Mührün kaldırılması için yapıyı uygun hale getirme veya ruhsat alma süresi: en çok 1 ay',
          'Aykırı yapının tapu beyanlar hanesine bildirilme süresi: en geç 15 gün'
        ],
        4,
        'm.32/1 uyarınca yapının imar mevzuatına aykırı olduğuna dair bilgi tapu kayıtlarının beyanlar hanesine kaydedilmek üzere en geç 7 gün (15 gün değil) içinde yazılı olarak bildirilir.',
        '3194 s. K. m. 29, 30, 32'
      ),
    ],
  },
  {
    id: 'kanun-3194-test-11',
    testNumber: 11,
    title: 'Test 11 · Muvakkat Yapılar, Tedbirler, Kapıcı Daireleri, Otoparklar ve Fen Adamları',
    articleRange: '3194 s. K. m. 33–38',
    focusSummary: 'm.33 5 yıllık programa girmeyen yerlerde 10 yıllık muvakkat yapı ve tapu şerhi, m.34 yol sınırına ≤3 m tahta perde ve ≤0,15 m merdiven rıhtı, m.35 >0,50 m alt kot duvar/parmaklık, m.36 brüt ≤40 m² kapıcı/bekçi dairesi, m.37 3 ay otopark aykırılığı giderimi ve yapılaşmamış parsel açık otoparkı (7181) ve m.38 harita/plan/proje meslek mensupları.',
    durationMinutes: 25,
    questions: [
      q(11, 1, 'Temel',
        '3194 sayılı Kanun m.33/1’e göre imar planlarında bulunup da müracaat gününde beş yıllık imar programına dahil olmayan yerlerde muvakkat inşaat veya tesisata hangi merciin kararıyla müsaade edilir?',
        [
          'Belediye meclisi veya il genel meclisi kararıyla',
          'Belediye encümeni veya il idare kurulu kararıyla',
          'Belediye imar müdürlüğü veya tapu müdürlüğü onayıyla',
          'Çevre, Şehircilik ve İklim Değişikliği Bakanlığı izniyle',
          'Doğrudan sulh hukuk hakimliği kararıyla'
        ],
        1,
        'm.33/1 uyarınca sahiplerinin istekleri üzerine belediye encümeni veya il idare kurulu kararıyla imar planı tatbikatına kadar muvakkat inşaat veya tesisata müsaade edilir ve buna dayanılarak yapı izni verilir.',
        '3194 s. K. m. 33/1'
      ),
      q(11, 2, 'Orta',
        '3194 sayılı Kanun m.33/2’ye göre muvakkat inşaat veya tesisat için verilecek müddet kaç yıldır ve bu müddet hangi tarihten itibaren işlemeye başlar?',
        [
          '5 yıl; encümen kararı tarihinden başlar',
          '10 yıl; yapı izni verilmezden önce encümen/il idare kurulu kararının tapu kaydına şerh verildiği günden başlar',
          '10 yıl; inşaatın tamamlanıp kullanma izni alındığı tarihten başlar',
          '15 yıl; yapı ruhsatının düzenlendiği tarihten başlar',
          '3 yıl; planın kesinleşme tarihinden başlar'
        ],
        1,
        'm.33/2’ye göre verilecek müddet on (10) yıl olup, yapı izni verilmezden önce belediye encümeni veya il idare kurulu kararının gün ve sayısının on yıllık müddet için muvakkat inşaat veya tesisat olduğunun tapu kaydına şerh edilmesi gerekir. Muvakkatlık müddeti tapu kaydına şerh verildiği günden başlar.',
        '3194 s. K. m. 33/2'
      ),
      q(11, 3, 'Orta',
        '3194 sayılı Kanun m.33/3–4’e göre muvakkat yapılarda ilave inşaat ve plan tatbikatında yıktırma/bedel ödemesi hakkında hangisi doğrudur?',
        [
          'On yıllık süre dolmadan yıktırılırsa bedel ödenir, ancak on yıl dolduktan sonra yıktırılırsa bedel ödenmez',
          'Parselde esasen kullanılabilen bir bina varsa yeniden inşaat ve ilaveler yapılmasına izin verilmez; on yıllık muvakkatlık müddeti dolduktan sonra veya on yıl dolmadan yıktırılması ya da kamulaştırılması halinde 2942 sayılı Kanuna göre takdir olunacak bedeli sahibine ödenir',
          'Muvakkat yapılara birden fazla kez ilave kat eklenebilir',
          'Muvakkatlık müddeti dolduktan sonra yapı sahibi hiçbir bedel almaksızın yapıyı kendi yıkar',
          'Bu maddenin tatbikinde kadastral parsel imar parseli gibi kabul edilmez'
        ],
        1,
        'm.33/3–4’e göre esasen kullanılabilen bir bina varsa yeniden inşaat ve ilavelere izin verilmez; birden fazla muvakkat yapının ölçüleri toplamı yönetmelik sınırını geçemez; kadastral parsel de imar parseli gibi kabul olunur. Plan tatbik olunurken on yıllık süre dolduktan sonra veya on yıl dolmadan yıktırılması/kamulaştırılması halinde 2942 sayılı Kanuna göre takdir olunacak bedeli sahibine ödenir.',
        '3194 s. K. m. 33/3–4'
      ),
      q(11, 4, 'Temel',
        '3194 sayılı Kanun m.34/1’e göre bir yapı yol sınırına hangi mesafede ve daha yakın yapıldığı takdirde yapı önünün tahta perde veya münasip malzeme ile kapatılması ve geceleri aydınlatılması mecburidir?',
        [
          '1 metre ve daha az mesafede',
          '2 metre ve daha az mesafede',
          '3 metre ve daha az mesafede',
          '5 metre ve daha az mesafede',
          '10 metre ve daha az mesafede'
        ],
        2,
        'm.34/1 gereğince yapı, yol sınırına üç (3) metre ve daha az mesafede yapıldığı takdirde her türlü tehlikeyi önleyecek şekilde yapı önünün tahta perde veya münasip malzeme ile kapatılması ve geceleri aydınlatılması mecburidir.',
        '3194 s. K. m. 34/1'
      ),
      q(11, 5, 'Orta',
        '3194 sayılı Kanun m.34/4–5’e göre zemin katlarda dükkan yapılmasına müsaade edilen yapıların ön bahçeleri ve parsel hudutlarına zaruri hallerde yapılacak merdivenlerin rıht yüksekliği azami ne kadar olabilir?',
        [
          '0,10 metreden fazla olamaz',
          '0,12 metreden fazla olamaz',
          '0,15 metreden fazla olamaz',
          '0,18 metreden fazla olamaz',
          '0,20 metreden fazla olamaz'
        ],
        2,
        'm.34/4–5 uyarınca zemin katta dükkan yapılan binaların yaya kaldırımıyla aynı seviyedeki ön bahçeleri yayaya açık bulundurulur, duvar ve mania yapılamaz; bu yerlerde ve parsel hudutlarına merdiven yapılması zaruri hallerde rıht yüksekliği 0,15 metreden fazla olamaz.',
        '3194 s. K. m. 34/4–5'
      ),
      q(11, 6, 'Temel',
        '3194 sayılı Kanun m.35’e göre evvelce ön bahçeleri yaya kaldırımı seviyesinden kaç metreden daha aşağıda teşekkül etmiş bulunan bina ve arsaların sahipleri, yol kenarına bahçe duvarı veya parmaklık yapmaya ve gereken emniyet tedbirlerini almaya mecburdurlar?',
        [
          '0,25 metreden daha aşağıda',
          '0,30 metreden daha aşağıda',
          '0,50 metreden daha aşağıda',
          '0,75 metreden daha aşağıda',
          '1,00 metreden daha aşağıda'
        ],
        2,
        'm.35/2 uyarınca ön bahçeleri yaya kaldırımı seviyesinden 0,50 metreden daha aşağıda teşekkül etmiş bulunan binalarla bu gibi arsaların sahipleri yol kenarına bahçe duvarı veya parmaklık yapmaya ve emniyet tedbirlerini almaya mecburdur.',
        '3194 s. K. m. 35/2'
      ),
      q(11, 7, 'Orta',
        '3194 sayılı Kanun m.35/1’e göre binaların bina cephe hattından yola kadar olan kısmında zeminin kazılarak yaya kaldırımı seviyesinin altına düşürülmesine neden izin verilmez?',
        [
          'Belediyenin altyapı kanalizasyon borularını korumak için yalnızca geçici ruhsatla izin verilir',
          'Zemin seviyesi altında kat kazanmak maksadıyla bina cephe hattından yola kadar olan kısımda zeminin kazılarak yaya kaldırımının seviyesinin altına düşürülmesine hiçbir şekilde müsaade edilmez',
          'Yalnızca ticari yapılarda otopark rampası açmak için izin verilir',
          'Encümen kararı alınırsa bodrum kat kazanmak için kazılabilir',
          'Sadece bitişik nizam binalarda bu yasak uygulanır'
        ],
        1,
        'm.35/1 kesin hükmüne göre binaların zemin seviyesi altında kat kazanmak maksadıyla, bina cephe hattından yola kadar olan kısımda zeminin kazılarak yaya kaldırımının seviyesinin altına düşürülmesine müsaade edilmez.',
        '3194 s. K. m. 35/1'
      ),
      q(11, 8, 'Temel',
        '3194 sayılı Kanun m.36/2–3’e göre kapıcı daireleri ile bekçi, bahçevan, kaloriferci gibi müstahdemin ikametine ayrılacak yerler bahçenin herhangi bir yerinde veya müştemilat binaları içerisinde tertiplenirse azami büyüklük şartı nedir?',
        [
          'Net 30 metrekareyi geçmemek şartı ile',
          'Brüt 40 metrekareyi geçmemek şartı ile',
          'Brüt 55 metrekareyi geçmemek şartı ile',
          'Net 60 metrekareyi geçmemek şartı ile',
          'Brüt 75 metrekareyi geçmemek şartı ile'
        ],
        1,
        'm.36/2’ye göre kapıcı daireleri anabina içinde olabileceği gibi, nizamlara, fen ve sağlık şartlarına aykırı yapılmamak ve brüt 40 metrekareyi geçmemek şartı ile bahçenin herhangi bir yerinde veya müştemilat binaları içerisinde de tertiplenebilir. Bekçi, bahçevan, kaloriferci yerlerinde de aynı şartlar aranır.',
        '3194 s. K. m. 36/2–3'
      ),
      q(11, 9, 'Orta',
        '3194 sayılı Kanun m.36/3–4 uyarınca kapıcı, bekçi, bahçevan ve kaloriferci daireleri hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Bu daireler ruhsattan ve iskan izninden tamamen muaftır',
          '29 ve 30 uncu maddelerdeki ruhsat müddeti ve yapı kullanma izni hükümleri bu daireler hakkında da uygulanır; nerelerde ve hangi binalarda ayrılacağı imar yönetmeliklerinde gösterilir',
          'Sadece kapıcı daireleri 30 uncu maddeye tabidir, bekçi daireleri tabi değildir',
          'Müştemilatta yapılan kapıcı dairelerinin brüt alanı 80 metrekareye kadar çıkabilir',
          'Sığınak ölçüleri doğrudan 3194 sayılı Kanun metninde tek tek sayılmıştır'
        ],
        1,
        'm.36/3–4 gereğince m.29 ve m.30 hükümleri sözü geçen daireler hakkında da uygulanır; nerelerde ve hangi binalarda kapıcı dairesi ve sığınak ayrılması gerektiği imar yönetmeliklerinde gösterilir.',
        '3194 s. K. m. 36/3–4'
      ),
      q(11, 10, 'Temel',
        '3194 sayılı Kanun m.37/2’ye göre otopark ihtiyacı bulunan bina ve tesislere ilişkin ruhsat ve kullanma izni şartı nedir?',
        [
          'Otopark bedeli ödendikten sonra yapı kullanma izni alınmasa da otopark şartı tamamlanmış sayılır',
          'Lüzumlu otopark yeri tefrik edilmedikçe yapı izni, otopark tesis edilmedikçe de kullanma izni verilmez',
          'Otopark sadece yapı kullanma izni aşamasında projeye işlenir',
          'Belediye encümeni otopark ayrılmasından her zaman vazgeçebilir',
          'Sadece konutlarda otopark yeri tefriki aranır'
        ],
        1,
        'm.37/2 uyarınca otopark ihtiyacı bulunan bina ve tesislere lüzumlu otopark yeri tefrik edilmedikçe yapı izni, otopark tesis edilmedikçe de kullanma izni verilmez.',
        '3194 s. K. m. 37/2'
      ),
      q(11, 11, 'Orta',
        '3194 sayılı Kanun m.37/3’e göre kullanma izni alındıktan sonra otopark yeri plana ve yönetmelik hükümlerine aykırı olarak başka maksatlara tahsis edilirse ilgili idarenin tebligatı üzerine en geç ne kadar sürede bu aykırılık giderilmelidir?',
        [
          'En geç 15 gün içerisinde',
          'En geç 1 ay içerisinde',
          'En geç 3 ay içerisinde',
          'En geç 6 ay içerisinde',
          'En geç 1 yıl içerisinde'
        ],
        2,
        'm.37/3 gereği tebligat üzerine en geç üç (3) ay içerisinde bu aykırılık giderilir. Mülk sahibi düzeltmeyi yapmaz ise belediye encümeni veya il idare kurulu kararı ile bu hizmet ilgili idarece yapılır ve masrafı mal sahibinden tahsil edilir.',
        '3194 s. K. m. 37/3'
      ),
      q(11, 12, 'İleri',
        '3194 sayılı Kanun m.37’ye 4/7/2019 tarihli ve 7181 sayılı Kanunun 11 inci maddesiyle eklenen fıkraya göre yapılaşmamış parsellerin açık otopark olarak işletilebilmesi için aranan koşullar arasında hangisi yer almaz?',
        [
          'Parsel maliklerinin muvafakatinin alınması',
          'Araç giriş ve çıkışlarının trafiği aksatmaması',
          'İlgili idaresinden izin alınması',
          'Zeminin geçirimli malzeme ile kaplanarak gerekli işaretlemelerin yapılması ve yapı kapsamına girmemesi',
          'Parselin mutlaka belediye mülkiyetine 10 yıllığına devredilmesi'
        ],
        4,
        'm.37/4 (7181/11 ek fıkra) uyarınca yapılaşmamış parseller, parsel maliklerinin muvafakati, araç giriş çıkışlarının trafiği aksatmaması ve ilgili idaresinden izin alınması kaydıyla, zemini geçirimli malzeme ile kaplanarak ve gerekli işaretlemeler yapılarak yapı kapsamına girmeyecek şekilde açık otopark olarak işletilebilir; belediye mülkiyetine devir şartı yoktur.',
        '3194 s. K. m. 37/4 (7181/11 md.)'
      ),
      q(11, 13, 'Temel',
        '3194 sayılı Kanun m.38/1’e göre halihazır harita ve imar planlarının hazırlanması ve bunların uygulanmasının fenni mesuliyetini uzmanlık, çalışma konuları ve ilgili kanunlarına göre hangi meslek grupları deruhte ederler?',
        [
          'Mühendisler, mimarlar ve fen adamları',
          'Mühendisler, mimarlar ve şehir plancıları',
          'Sadece harita mühendisleri ve teknikerler',
          'Şehir plancıları ve ustalık belgesi sahipleri',
          'Yalnızca kamu kurumlarının kadrolu müfettişleri'
        ],
        1,
        'm.38/1’e göre halihazır harita ve imar planlarının hazırlanması ve bunların uygulanmasının fenni mesuliyetini uzmanlık, çalışma konuları ve ilgili kanunlarına göre mühendisler, mimarlar, şehir plancıları deruhte ederler.',
        '3194 s. K. m. 38/1'
      ),
      q(11, 14, 'Orta',
        '3194 sayılı Kanun m.38/2’ye göre yapıların mimari, statik ve her türlü plan, proje, resim ve hesaplarının hazırlanmasını ve bunların uygulanmasıyla ilgili fenni mesuliyetleri kimler deruhte ederler?',
        [
          'Şehir plancıları, mühendisler ve mimarlar',
          'Mühendisler, mimarlar ile görev, yetki ve sorumlulukları yönetmelikle düzenlenecek olan fen adamları',
          'Yalnızca yapı müteahhitleri ve şantiye şefleri',
          'Sadece mimarlar ve kalfa odası üyeleri',
          'Mühendisler, şehir plancıları ve tapu fen memurları'
        ],
        1,
        'm.38/2 uyarınca yapıların plan, proje, resim ve hesaplarının hazırlanmasını ve bunların uygulanmasıyla ilgili fenni mesuliyetleri uzmanlık konularına ve ilgili kanunlarına göre mühendisler, mimarlar ile görev, yetki ve sorumlulukları yönetmelikle düzenlenecek olan fen adamları deruhte ederler.',
        '3194 s. K. m. 38/2'
      ),
      q(11, 15, 'Orta',
        '3194 sayılı Kanun m.34/2’ye göre yapı yol kenarına yapıldığı takdirde yaya kaldırımlarının bir kısmının işgaline hangi şartlarla müsaade olunabilir?',
        [
          'İdarece takdir edilecek zaruri hallerde, yayalar için uygun geçiş sağlamak ve yol sınırına ilişkin koruma/aydınlatma tedbirlerini almak şartıyla',
          'İşgal süresi 1 yılı geçmemek kaydıyla herhangi bir geçit bırakılmadan',
          'Yalnızca büyükşehir belediye meclisinin üçte iki çoğunluk kararıyla',
          'Kaldırımın tamamının trafiğe kapatılması karşılığında',
          'Hiçbir halde yaya kaldırımının geçici dahi işgaline izin verilemez'
        ],
        0,
        'm.34/2 gereği yapı yol kenarına yapıldığı takdirde ilgili idarece takdir edilecek zaruri hallerde yaya kaldırımlarının bir kısmının işgaline yayalar için uygun geçiş sağlamak ve birinci fıkradaki tedbirler alınmak şartıyla müsaade olunabilir.',
        '3194 s. K. m. 34/2'
      ),
      q(11, 16, 'İleri',
        '3194 sayılı Kanun m.33 kapsamındaki muvakkat yapı izinlerinde birden fazla muvakkat yapıya izin verilen yerler için aşağıdaki kurallardan hangisi geçerlidir?',
        [
          'Her yeni muvakkat yapı için yeni bir 10 yıllık süre tanınır ve ölçü sınırı yoktur',
          'Birden fazla muvakkat yapıya izin verilen yerlerde dahi bu yapıların ölçüleri toplamı yönetmelikte gösterilen miktarları geçemez',
          'Birden fazla muvakkat yapıya hiçbir koşulda izin verilemez',
          'Toplam alan kadastral parsel yüzölçümünün yarısına kadar çıkarılabilir',
          'İkinci muvakkat yapı için tapuya şerh konulması şartı aranmaz'
        ],
        1,
        'm.33/3 uyarınca parselde esasen kullanılabilen bir bina varsa yeniden inşaat ve ilaveye izin verilmez; birden fazla muvakkat yapıya izin verilen yerlerde dahi bu yapıların ölçüleri toplamı yönetmelikte gösterilen miktarları geçemez.',
        '3194 s. K. m. 33/3'
      ),
      q(11, 17, 'Orta',
        '3194 sayılı Kanun m.37/3’e göre mülk sahibi kendisine yapılan tebligat üzerine 3 ay içinde otopark aykırılığını düzeltmez ise hangi merciin kararıyla bu hizmet ilgili idarece yapılır ve masrafı kimden alınır?',
        [
          'Belediye meclisi veya il genel meclisi kararıyla yapılır, masrafı müteahhitten alınır',
          'Belediye encümeni veya il idare kurulu kararı ile ilgili idarece yapılır ve masrafı mal sahibinden tahsil edilir',
          'Zabıta amirliği kararıyla yapılır, masrafı kiracıdan tahsil edilir',
          'Valilik onayıyla yapılır, masrafı genel bütçeden karşılanır',
          'Sulh hukuk mahkemesi kararıyla yapılır, masrafı emlak vergisine eklenir'
        ],
        1,
        'm.37/3 son cümleye göre mülk sahibi tebligata rağmen müddeti içerisinde gerekli düzeltmeyi yapmaz ise belediye encümeni veya il idare kurulu kararı ile bu hizmet ilgili idarece yapılır ve masrafı mal sahibinden tahsil edilir.',
        '3194 s. K. m. 37/3'
      ),
      q(11, 18, 'Orta',
        '3194 sayılı Kanun m.34/3 uyarınca yol kenarına yapılan yapılarda gelip geçenlere zarar vermeyecek ve tehlikeyi önleyecek tedbirleri alma yükümlülüğü kime aittir?',
        [
          'Yalnızca belediye zabıta ekiplerine',
          'Mülk sahibi veya inşaatı deruhte eden kişi veya kuruluşun sahiplerine',
          'Yalnızca yapı ruhsatını imzalayan imar müdürüne',
          'Karayolları Genel Müdürlüğüne',
          'Mahalle muhtarına'
        ],
        1,
        'm.34/3 gereğince bu gibi hallerde mülk sahibi veya inşaatı deruhte eden kişi veya kuruluşun sahipleri gelip geçenlere zarar vermeyecek ve tehlikeyi önleyecek tedbirleri alırlar.',
        '3194 s. K. m. 34/3'
      ),
      q(11, 19, 'Temel',
        '3194 sayılı Kanun m.33/1’de sayılan muvakkat yapı yapılabilecek yerler arasında aşağıdakilerden hangisi bulunmaz?',
        [
          'İmar planlarında bulunup müracaat gününde 5 yıllık imar programına dahil olmayan yerler',
          'Plana göre kapanması gereken yol ve çıkmaz sokak üzerinde bulunan parseller',
          '18 inci madde hükümleri tatbik olunmadan normal şartlarla yapı izni verilmeyen parseller',
          '13 üncü maddede belirtilen hizmetlere ayrılmış olan parseller',
          '5 yıllık imar programına dahil olup kamulaştırma bedeli ödenerek kamuya devredilmiş park alanları'
        ],
        4,
        'm.33/1, müracaat gününde 5 yıllık imar programına dahil olmayan, kapanması gereken yol/çıkmaz sokak üzerinde olan, m.18 uygulanmadan normal şartlarla yapı izni verilmeyen veya m.13’teki hizmetlere ayrılmış parsellerde sahiplerinin isteğiyle muvakkat yapı iznini düzenler; kamulaştırılmış yerlerde uygulanmaz.',
        '3194 s. K. m. 33/1'
      ),
      q(11, 20, 'İleri',
        '3194 sayılı Kanun m.38 ile m.5 bir arada değerlendirildiğinde aşağıdakilerden hangisi m.38’de sayılan "fen adamları"nın yetki alanı içinde yer alır?',
        [
          '1/25.000 ölçekli nazım imar planlarını tek başına onaylamak',
          'Yapıların plan, proje, resim ve hesaplarının hazırlanmasını ve uygulanmasıyla ilgili fenni mesuliyetleri yönetmelikle belirlenecek görev, yetki ve sorumluluklar dahilinde deruhte etmek',
          'Mekânsal strateji planlarını hazırlayıp yürürlüğe koymak',
          '1/5.000 ölçekli imar planlarının revizyonuna onay vermek',
          'Belediye encümenine idari para cezası kesme yetkisi devretmek'
        ],
        1,
        'm.38/1 halihazır harita ve imar planlarını mühendisler, mimarlar ve şehir plancılarına bırakırken; m.38/2 yapıların plan, proje, resim ve hesaplarının hazırlanmasını ve uygulanmasıyla ilgili fenni mesuliyetleri mühendisler, mimarlar ve yönetmelikle düzenlenecek görev/yetki/sorumluluk çerçevesinde fen adamlarına vermektedir.',
        '3194 s. K. m. 38/1–2'
      ),
    ],
  },
  {
    id: 'kanun-3194-test-12',
    testNumber: 12,
    title: 'Test 12 · Tehlikeli Yapılar, Kamunun Selameti Tedbirleri ve Yol Cephesi Kapatma',
    articleRange: '3194 s. K. m. 39–41 (7579 s. K. dahil)',
    focusSummary: 'm.39 metruk ve yıkılacak derecede tehlikeli yapılarda 3 gün ADNKS tebligatı, 30 gün internet ilanı + yapıya asma + muhtar zabtı, 30 günü geçmeyen süre, %20 fazlası tahsil, fakruhal ve mahkeme kararsız zabıta tahliyesi; m.40 enkaz/gürültü/kuyu tedbirleri ile 7579/2026 yangın eksikliklerinin 6 ay içinde giderilmesi; m.41 yol yüzü kapatılması.',
    durationMinutes: 25,
    questions: [
      q(12, 1, 'Temel',
        '3194 sayılı Kanun m.39/1’e (7181/12 md. değişikliği) göre yıkılacak derecede tehlikeli yapılar ile genel güvenlik ve asayiş bakımından tehlike arz ettiği tespit edilen metruk yapıları tespit yetkisi ve tebligat süresi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Metruk yapının genel güvenlik ve asayiş bakımından tehlike arz ettiğini belediye meclisi tespit eder ve 10 gün içinde tebligat yapılır',
          'Genel güvenlik ve asayiş bakımından tehlike arz eden metruk yapılar valilikçe, bir kısmı veya tamamı yıkılacak derecede tehlikeli yapılar belediye veya valilik tarafından tespit edilir; ADNKS adreslerine 3 gün içinde tebligat yapılır',
          'Yalnızca mahkeme bilirkişisi tespit yapabilir; 15 gün içinde tebligat yapılır',
          'Sadece kaymakamlık tespit yapabilir; tebligat süresi 7 gündür',
          'Tespit yalnızca ÇŞİB il müdürlüğünce yapılır ve 30 gün içinde tebligat yapılır'
        ],
        1,
        'm.39/1 (7181/12 md.) uyarınca genel güvenlik ve asayiş bakımından tehlike arz ettiği valilikçe tespit edilen metruk yapılar ile bir kısmı veya tamamının yıkılacak derecede tehlikeli olduğu belediye veya valilik tarafından tespit edilen yapıların sahiplerinin adrese dayalı nüfus kayıt sistemindeki adreslerine üç (3) gün içinde tebligat yapılır.',
        '3194 s. K. m. 39/1'
      ),
      q(12, 2, 'Orta',
        '3194 sayılı Kanun m.39/1’e göre yapı sahibine adrese dayalı nüfus kayıt sistemindeki adresine tebligat yapılamaması halinde hangi usul izlenir?',
        [
          'Yalnızca iki ulusal gazetede 7 gün ilan edilir',
          'Tebligat yapan idarenin internet sayfasında 30 gün süre ile ilan edilir, tebligat varakası tebliğ yerine kaim olmak üzere tehlikeli yapıya asılır ve keyfiyet muhtarla birlikte bir zabıtla tespit edilir',
          'Tebligat yapılmadan doğrudan 24 saat içinde yıkıma geçilir',
          'Kaymakamlık panosuna 15 gün asılması yeterlidir',
          'Valilikçe yeni bir kayyım atanarak kayyıma tebliğ edilir'
        ],
        1,
        'm.39/1’e göre ADNKS adresine tebligat yapılamaması hâlinde bu durum tebligat yapan idarenin internet sayfasında 30 gün süre ile ilan edilir, tebligat varakası tebliğ yerine kaim olmak üzere tehlikeli yapıya asılır ve keyfiyet muhtarla birlikte bir zabıtla tespit edilir.',
        '3194 s. K. m. 39/1'
      ),
      q(12, 3, 'Temel',
        '3194 sayılı Kanun m.39/1 son cümleye göre tehlikeli yapıda malik dışında ikamet amacıyla oturanlara karşı nasıl işlem yapılır?',
        [
          'Onlara ayrıca tebligat yapılmaz, yapı sahibine yapılan tebligat yeterlidir',
          'Malik dışında binada ikamet amacıyla oturanlara da ayrıca tahliye için tebligat yapılır',
          'Yalnızca kira sözleşmesi tapuya şerhli olanlara tebligat yapılır',
          'İkamet edenler tahliye edilemez, yapı boşalana kadar yıkım beklenir',
          'Tahliye tebligatı yalnızca icra müdürlüğü kanalıyla gönderilir'
        ],
        1,
        'm.39/1 son cümle gereği malik dışında binada ikamet amacıyla oturanlara da ayrıca tahliye için tebligat yapılır.',
        '3194 s. K. m. 39/1'
      ),
      q(12, 4, 'Orta',
        '3194 sayılı Kanun m.39/2’ye göre tebligat veya ilanı müteakip yapı sahibine tehlikeli durumun ortadan kaldırılması için verilecek süre en çok ne kadardır ve süre içinde giderilmezse masraf nasıl tahsil edilir?',
        [
          'En çok 15 gün; masrafı %10 fazlasıyla tahsil edilir',
          '30 günü geçmemek üzere belirlenen süre içinde giderilmezse yıkım işleri belediye veya valilikçe yapılır ve masrafı %20 fazlası ile yapı sahibinden tahsil edilir',
          'En çok 60 gün; masrafı %100 fazlasıyla tahsil edilir',
          'En çok 10 iş günü; masrafı %50 fazlasıyla tahsil edilir',
          'En çok 45 gün; sadece gerçek maliyet tahsil edilir'
        ],
        1,
        'm.39/2’ye göre tebligatı veya ilanı müteakip 30 günü geçmemek üzere ilgili idarece belirlenen süre içinde tehlikeli durum ortadan kaldırılmazsa, tehlikenin giderilmesi veya yıkım işleri belediye veya valilikçe yapılır ve masrafı %20 fazlası ile yapı sahibinden tahsil edilir.',
        '3194 s. K. m. 39/2'
      ),
      q(12, 5, 'Orta',
        '3194 sayılı Kanun m.39/3’e göre alakalının fakruhali tevsik olunursa yıkım masrafı nasıl karşılanır ve acil boşaltma gereken hallerde tahliye nasıl yapılır?',
        [
          'Masraf yapı sahibinin mirasçılarına borç kaydedilir; tahliye için mutlaka sulh hukuk mahkemesi kararı alınır',
          'Alakalının fakruhali tevsik olunursa masraf belediye veya valilikçe bütçesinden karşılanır; tehlike durumu o yapı ve civarının boşaltılmasını icabettiriyorsa mahkeme kararına lüzum kalmaksızın zabıta marifetiyle derhal tahliye ettirilir',
          'Masraf 6306 sayılı Kanun özel hesabından karşılanır; tahliyeyi sadece polis yapar',
          'Fakruhal halinde yıkım yapılmaz, güçlendirme kredisi verilir',
          'Zabıta ancak kaymakamın yazılı izni olsa bile mahkeme kararı olmadan tahliye yapamaz'
        ],
        1,
        'm.39/3 uyarınca alakalının fakruhali tevsik olunursa masraf belediye veya valilikçe bütçesinden karşılanır. Tehlike durumu o yapı ve civarının boşaltılmasını icabettiriyorsa mahkeme kararına lüzum kalmaksızın zabıta marifetiyle derhal tahliye ettirilir.',
        '3194 s. K. m. 39/3'
      ),
      q(12, 6, 'Temel',
        '3194 sayılı Kanun m.40/1–2 uyarınca kamunun selameti için alınması gereken tedbirler kapsamında, tebliğde belirtilen sürede mahzuru gidermeyenler hakkında belediye veya valilik nasıl işlem yapar?',
        [
          'Mahzuru kendisi giderir ve yalnızca gerçek masrafı %10 eksiğiyle tahsil eder',
          'Belediye veya valilikçe mahzur giderilir; masrafı %20 fazlasıyla arsa sahibinden alınır veya mahzur tevlit edenlerin faaliyeti durdurulur',
          'Sadece idari para cezası keser, faaliyeti durduramaz',
          'Yıkım için Bakanlığın onayını bekler ve %100 fazlasıyla tahsil eder',
          'Mahzuru giderme yetkisi yalnızca il özel idaresine aittir'
        ],
        1,
        'm.40/2’ye göre tebliğde belirtilen müddet içinde tebliğe riayet edilmediği takdirde belediye veya valilikçe mahzur giderilir; masrafı %20 fazlasıyla arsa sahibinden alınır veya mahzur tevlit edenlerin faaliyeti durdurulur.',
        '3194 s. K. m. 40/1–2'
      ),
      q(12, 7, 'İleri',
        '7/5/2026 tarihli ve 7579 sayılı Kanunun 13 üncü maddesiyle 3194 sayılı Kanun m.40’a eklenen fıkraya göre yangın güvenliğine yönelik periyodik kontrollerde tespit edilen eksikliklerin giderilme süresi ve usulü nasıldır?',
        [
          'Eksiklikler 30 günü geçmemek üzere verilen sürede giderilir; esaslı tadilat gerekse bile ruhsat alınmaz',
          'Eksiklikler altı (6) aydan fazla olmamak üzere ilgili idaresince verilen süre içinde giderilerek geçerli yangın güvenlik raporu alınır; esaslı tadilat gerektiren eksiklikler ilgili idaresinden alınacak ruhsat veya izin ile yapılır ve verilecek süre ruhsat veya izin tarihinden itibaren başlar',
          'Eksiklikler 1 yıl içinde giderilir ve süre yapı kullanma izni tarihinden başlar',
          'Esaslı tadilat gerektiren eksikliklerde ruhsat alınmasına kadar bina derhal yıktırılır',
          'Geçerli yangın güvenlik raporu yalnızca itfaiye yerine yapı müteahhidince verilir'
        ],
        1,
        '7579/13 md. ile m.40’a eklenen fıkra uyarınca yangın güvenliğine yönelik periyodik kontrollerde tespit edilen eksiklikler 6 aydan fazla olmamak üzere ilgili idaresince verilen süre içinde giderilerek geçerli yangın güvenlik raporu alınır. Esaslı tadilat gerektiren eksiklikler ilgili idaresinden alınacak ruhsat veya izin ile yapılır ve ilgili idaresince verilecek süre ruhsat veya izin tarihinden itibaren başlar.',
        '3194 s. K. m. 40/3 (7579/13 md.)'
      ),
      q(12, 8, 'Temel',
        '3194 sayılı Kanun m.40/1’de "kamunun selameti" kapsamında giderilmesi ilgililere tebliğ edilebilecek mahzurlar arasında hangisi sayılmamıştır?',
        [
          'Umumun sağlık ve selametini ihlal eden enkaz veya birikintiler',
          'Şehircilik, estetik veya trafik bakımından mahzurlu görülen birikintiler',
          'Gürültü ve duman tevlit eden tesisler',
          'Hususi mecra, lağım, çukur, kuyu, mağara ve benzerleri',
          'Binaların iç mekan duvar boyası rengi tercihleri'
        ],
        4,
        'm.40/1’de arsalarda, evlerde ve sair yerlerde umumun sağlık ve selametini ihlal eden, şehircilik, estetik veya trafik bakımından mahzurlu görülen enkaz/birikintiler, gürültü ve duman tevlit eden tesisler ile hususi mecra, lağım, çukur, kuyu, mağara ve benzerlerinin mahzurlarının giderilmesi düzenlenmiştir.',
        '3194 s. K. m. 40/1'
      ),
      q(12, 9, 'Orta',
        '3194 sayılı Kanun m.41’e göre arsa ve binaların yola bakan yüzlerinin kapatılması hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Yalnızca binasız arsalar için uygulanır, mahzurlu bina bulunan arsalar kapsam dışındadır',
          'Belediyeler veya valiliklerce belirli yollar üzerinde mahzurlu bina bulunan veya binasız arsaların yola bakan yüzlerinin tayin edilen tarzda kapatılmasına karar verilebilir; uyulmazsa gereği yapılarak masrafı arsa sahibinden tahsil edilir',
          'Kapatma masrafı belediye bütçesinden karşılanır, arsa sahibinden tahsil edilmez',
          'Kapatma kararı yalnızca ilçe kaymakamının onayıyla verilebilir',
          'Sadece sanayi bölgelerindeki arsalar için geçerlidir'
        ],
        1,
        'm.41 gereği belediyeler veya valilikler belirli yollar üzerinde mahzurlu bina bulunan veya binasız arsaların yola bakan yüzlerinin tayin edilen tarzda kapatılmasına karar vermeye yetkilidir. Gayrimenkul sahipleri verilen müddette kapatmazsa belediye veya valilikçe gereği yapılarak masrafı arsa sahibinden tahsil edilir.',
        '3194 s. K. m. 41'
      ),
      q(12, 10, 'Orta',
        '3194 sayılı Kanun m.39 ve m.40 karşılaştırıldığında, malikin/ilgilinin verilen sürede yükümlülüğünü yerine getirmemesi halinde idarenin yapacağı giderim masraflarının tahsil oranı her iki maddede de yüzde kaç fazlasıyla alınır?',
        [
          '%10 fazlasıyla',
          '%20 fazlasıyla',
          '%25 fazlasıyla',
          '%50 fazlasıyla',
          '%100 fazlasıyla'
        ],
        1,
        'Hem m.39/2’de tehlikeli yapının giderilmesinde/yıkımında, hem de m.40/2’de kamunun selametine aykırı mahzurların giderilmesinde masraf %20 fazlası ile yapı/arsa sahibinden tahsil edilir (m.32/5 Bakanlık yıkımında ise %100 fazlasıyla ilgili idareden tahsil edilir).',
        '3194 s. K. m. 39/2, m. 40/2'
      ),
      q(12, 11, 'İleri',
        '3194 sayılı Kanun m.40/3 (7579/13 md.) uyarınca yangın güvenliği periyodik kontrolünde tespit edilen bir eksiklik binada "esaslı tadilat" yapılmasını gerektiriyorsa, eksikliğin giderilmesi için verilecek en fazla 6 aylık süre hangi andan itibaren işlemeye başlar?',
        [
          'Periyodik kontrol tutanağının düzenlendiği günden itibaren',
          'Yangın güvenlik uzmanının raporu imzaladığı tarihten itibaren',
          'İlgili idaresinden alınacak ruhsat veya izin tarihinden itibaren',
          'Belediye encümeninin kararı onayladığı günden itibaren',
          'Yapı sahibine ilk yazılı ihtarın tebliğinden itibaren'
        ],
        2,
        'm.40/3 son iki cümleye göre esaslı tadilat gerektiren eksiklikler ilgili idaresinden alınacak ruhsat veya izin ile yapılır ve ilgili idaresince verilecek (6 aydan fazla olmayan) süre ruhsat veya izin tarihinden itibaren başlar.',
        '3194 s. K. m. 40/3 (7579/13 md.)'
      ),
      q(12, 12, 'Orta',
        '3194 sayılı Kanun m.39’da öngörülen "genel güvenlik ve asayiş bakımından tehlike arz eden metruk yapılar" ibaresi Kanuna hangi kanunla yapılan değişiklikle eklenmiştir?',
        [
          '2009 tarihli 5940 sayılı Kanun',
          '2018 tarihli 7153 sayılı Kanun',
          '2019 tarihli 7181 sayılı Kanun',
          '2020 tarihli 7221 sayılı Kanun',
          '2024 tarihli 7534 sayılı Kanun'
        ],
        2,
        'm.39’un birinci ve ikinci fıkraları 4/7/2019 tarihli ve 7181 sayılı Kanunun 12 nci maddesi ile değiştirilerek genel güvenlik ve asayiş bakımından tehlike arz ettiği valilikçe tespit edilen metruk yapılar ile ADNKS ve 30 gün internet ilanı usulü getirilmiştir.',
        '3194 s. K. m. 39 (7181/12 md.)'
      ),
      q(12, 13, 'Orta',
        '3194 sayılı Kanun m.39 uyarınca yıkılacak derecede tehlikeli yapıya tebligat varakasının asılması işlemi hangi görevliyle birlikte bir zabıtla tespit edilir?',
        [
          'Tapu müdürüyle birlikte',
          'Muhtarla birlikte',
          'Cumhuriyet savcısıyla birlikte',
          'Noter katibiyle birlikte',
          'Fenni mesulle birlikte'
        ],
        1,
        'm.39/1 gereğince yapı sahibine ADNKS üzerinden tebligat yapılamaması halinde internet ilanıyla eş zamanlı olarak tebligat varakası tehlikeli yapıya asılır ve keyfiyet muhtarla birlikte bir zabıtla tespit edilir.',
        '3194 s. K. m. 39/1'
      ),
      q(12, 14, 'Orta',
        '3194 sayılı Kanun m.39 ile m.32’deki masraf tahsili hükümleri karşılaştırıldığında aşağıdaki ifadelerden hangisi doğrudur?',
        [
          'm.32’de belediyenin kendi yaptığı yıkımlarda masraf %20 fazlasıyla, m.39’da ise gerçek maliyet tutarında tahsil edilir',
          'm.39’da tehlikeli durumun giderilmesi veya yıkım masrafı yapı sahibinden %20 fazlasıyla; m.32/5’te ise Bakanlıkça yapılan yıkım maliyeti ilgili idaresinden %100 fazlasıyla tahsil edilir',
          'Her iki maddede de fakruhali tevsik edilen yapı sahibinin masrafı tamamen Hazinece karşılanır',
          'm.39’daki yıkım masrafları ilgili idarenin 5779 sayılı Kanun paylarından kesilir',
          'm.41’deki yol yüzü kapatma masrafı da %100 fazlasıyla tahsil edilir'
        ],
        1,
        'm.39/2’de belediye/valilikçe yapılan giderme/yıkım masrafı yapı sahibinden %20 fazlası ile tahsil edilir (fakruhal halinde bütçeden karşılanır). m.32/5’te ise idaresince zamanında yıkım kararı alınmayan veya yıkılmayan yapıyı Bakanlık yıktığında maliyet ilgili idaresinden %100 fazlasıyla tahsil edilir.',
        '3194 s. K. m. 32/5, m. 39/2–3'
      ),
      q(12, 15, 'İleri',
        '3194 sayılı Kanun m.41’de arsanın yola bakan yüzünü tayin edilen tarzda kapatma mükellefiyetine uyulmaması halinde ilgili idarenin yapacağı işlem nedir?',
        [
          'Arsa Hazine adına resen tescil edilir',
          'Belediye veya valilikçe gereği yapılarak masrafı arsa sahibinden tahsil edilir',
          'Arsa üzerinde 10 yıllık muvakkat yapı şerhi konulur',
          'Arsa sahibine 3 kat emlak vergisi uygulanır',
          'Konu idare mahkemesinin yıkım iznine bırakılır'
        ],
        1,
        'm.41’e göre gayrimenkul sahipleri verilen müddet içinde yola bakan yüzleri kapatmaya mecburdurlar; bu mükellefiyete uyulmaması halinde belediye veya valilikçe gereği yapılarak masrafı arsa sahibinden tahsil edilir.',
        '3194 s. K. m. 41'
      ),
      q(12, 16, 'Orta',
        '3194 sayılı Kanun m.39/1’e göre yıkılacak derecede tehlikeli yapı tespiti sonrası ADNKS’deki adreslere tebligat kaç gün içinde yapılmalıdır ve ilan halinde internet sayfasında kaç gün kalır?',
        [
          'Tebligat 7 gün içinde; internet ilanı 15 gün',
          'Tebligat 3 gün içinde; internet ilanı 30 gün',
          'Tebligat 5 gün içinde; internet ilanı 20 gün',
          'Tebligat 10 gün içinde; internet ilanı 30 gün',
          'Tebligat 3 gün içinde; internet ilanı 15 gün'
        ],
        1,
        'm.39/1’e göre tehlike derecesine göre bunun izalesi için belediye veya valilikçe 3 gün içinde tebligat yapılır; yapılamaması halinde idarenin internet sayfasında 30 gün süre ile ilan edilir.',
        '3194 s. K. m. 39/1'
      ),
      q(12, 17, 'Orta',
        '3194 sayılı Kanun m.40/2’ye göre tebligata riayet edilmemesi durumunda idarenin başvurabileceği yaptırım seçenekleri nelerdir?',
        [
          'Yalnızca idari para cezası kesmek',
          'Mahzur belediye veya valilikçe giderilir, masrafı %20 fazlasıyla arsa sahibinden alınır veya mahzur tevlit edenlerin faaliyeti durdurulur',
          'Taşınmazı bedelsiz kamulaştırmak',
          'Yapı ruhsatını süresiz iptal edip müteahhit belgesine el koymak',
          'Tapu kaydını Hazineye devretmek'
        ],
        1,
        'm.40/2 açık hükmüne göre tebligata riayet edilmediği takdirde belediye veya valilikçe mahzur giderilir; masrafı %20 fazlasıyla arsa sahibinden alınır veya mahzur tevlit edenlerin faaliyeti durdurulur.',
        '3194 s. K. m. 40/2'
      ),
      q(12, 18, 'İleri',
        '7579 sayılı Kanun ile 3194 sayılı Kanunun 28 ve 40 ıncı maddelerine getirilen "yangın güvenliğine yönelik periyodik kontroller" düzenlemesi bütün olarak incelendiğinde aşağıdakilerden hangisi söylenemez?',
        [
          'Periyodik kontroller kullanıma yönelik belgeye sahip yapılarda yapı sahibinin süresi içinde başvurusu üzerine yapılır',
          'Kontroller belediyelerin ilgili itfaiye teşkilatı veya itfaiyenin gerekli gördüğü durumlarda Bakanlıkça yetkilendirilen yangın güvenlik uzmanlarınca yangın güvenlik raporu düzenlenerek gerçekleştirilir',
          'Tespit edilen eksiklikler 6 aydan fazla olmamak üzere ilgili idaresince verilen süre içinde giderilerek geçerli yangın güvenlik raporu alınır',
          'Esaslı tadilat gerektiren eksikliklerde ruhsat veya izin alınması gerekmez, yalnızca yangın güvenlik uzmanının sözlü onayı yeterlidir',
          'Esaslı tadilat gerektiren eksikliklerde ilgili idaresince verilecek süre ruhsat veya izin tarihinden itibaren başlar'
        ],
        3,
        'm.40/3’e göre esaslı tadilat gerektiren eksiklikler, ilgili idaresinden alınacak ruhsat veya izin ile yapılır ve ilgili idaresince verilecek süre ruhsat veya izin tarihinden itibaren başlar.',
        '3194 s. K. m. 28/12, m. 40/3 (7579 s. K.)'
      ),
      q(12, 19, 'Orta',
        '3194 sayılı Kanun m.39/3 kapsamında tehlike durumu nedeniyle o yapı ve civarının boşaltılması gerekiyorsa hangi makamın kararıyla ve kim marifetiyle tahliye yapılır?',
        [
          'Sulh hukuk hakiminin kararıyla icra memurları marifetiyle',
          'Mahkeme kararına lüzum kalmaksızın zabıta marifetiyle derhal tahliye ettirilir',
          'Belediye meclisi kararıyla jandarma marifetiyle 15 gün içinde',
          'İdare mahkemesi yürütmenin durdurulması reddi sonrasında polis marifetiyle',
          'Tapu müdürlüğünün yazısıyla mahalle muhtarı marifetiyle'
        ],
        1,
        'm.39/3 son cümle gereğince tehlike durumu o yapı ve civarının boşaltılmasını icabettiriyorsa mahkeme kararına lüzum kalmaksızın zabıta marifetiyle derhal tahliye ettirilir.',
        '3194 s. K. m. 39/3'
      ),
      q(12, 20, 'Temel',
        '3194 sayılı Kanun m.41’e göre belirli yollar üzerinde mahzurlu bina bulunan veya binasız arsaların yola bakan yüzlerinin tayin edilen tarzda kapatılmasına karar vermeye hangi merciler yetkilidir?',
        [
          'Yalnızca Çevre, Şehircilik ve İklim Değişikliği Bakanlığı',
          'Belediyeler veya valilikler',
          'İl özel idaresi encümeni ve muhtarlıklar',
          'Karayolları bölge müdürlükleri',
          'Büyükşehir ulaşım koordinasyon merkezleri'
        ],
        1,
        'm.41’e göre belediyeler veya valilikler belirli yollar üzerinde mahzurlu bina bulunan veya binasız arsaların yola bakan yüzlerinin tayin edilen tarzda kapatılmasına karar vermeye selahiyetlidir.',
        '3194 s. K. m. 41'
      ),
    ],
  },
];
