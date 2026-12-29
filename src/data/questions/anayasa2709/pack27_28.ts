import { AnayasaTestPack } from '../../../types/exam';
import { q2709 } from './helpers';

export const PACK_27: AnayasaTestPack = {
  id: 'anayasa-2709-test-27',
  testNumber: 27,
  title: 'Test 27 · Sosyal, Ekonomik ve Siyasi Haklar ve Ödevler',
  articleRange: '2709 s. Anayasa m. 35–65',
  focusSummary: 'Mülkiyet Hakkı, Çalışma ve Sözleşme Hürriyeti, Sendika Kurma Hakkı, Toplu İş Sözleşmesi ve Grev Hakkı, Sosyal Güvenlik Hakkı, Eğitim ve Öğrenim Hakkı, Siyasi Haklar ve Ödevler (Seçme, Seçilme, Siyasi Parti Kurma).',
  durationMinutes: 25,
  questions: [
    q2709(27, 1, 'Temel',
      '1982 Anayasası m.35 uyarınca "Mülkiyet Hakkı" ile ilgili aşağıdakilerden hangisi yanlıştır?',
      [
        'Herkes, mülkiyet ve miras haklarına sahiptir',
        'Bu haklar ancak kamu yararı amacıyla, kanunla sınırlanabilir',
        'Mülkiyet hakkının kullanılması toplum yararına aykırı olamaz',
        'Mülkiyet hakkı hiçbir surette ve hiçbir sebeple kamulaştırılamaz',
        'Mülkiyet hakkının kamu yararı amacıyla sınırlandırılması tazminat ilkelerine tabidir'
      ],
      3,
      'Anayasa m.35 uyarınca mülkiyet ve miras hakları kanunla sınırlanabilir; ayrıca kamu yararı amacıyla mülkiyet kamulaştırmaya tabi tutulabilir.',
      '2709 s. Anayasa m. 35'
    ),
    q2709(27, 2, 'Orta',
      '1982 Anayasası m.48 uyarınca "Çalışma ve Sözleşme Hürriyeti" kapsamında devletin ekonomik faaliyetleri düzenleme yetkisi nedir?',
      [
        'Devlet, özel teşebbüslerin faaliyetlerini tamamen yasaklayabilir',
        'Herkes, dilediği alanda çalışma ve sözleşme hürriyetine sahiptir; özel teşebbüs kurmak serbesttir ancak Devlet, özel teşebbüslerin millî ekonominin gereklerine ve sosyal amaçlara uygun yürümesini güvenlik ve kararlılık içinde çalışmasını sağlayıcı tedbirler alır',
        'Devlet hiçbir ekonomik tedbir alamaz, piyasa tamamen kuralsızdır',
        'Sadece devlet şirketleri sözleşme yapabilir, özel şahıslar sözleşme yapamaz',
        'Çalışma hürriyeti sadece devlet memurları için geçerlidir'
      ],
      1,
      'Anayasa m.48 gereğince herkes çalışma ve sözleşme hürriyetine sahiptir; devlet, millî ekonominin gereklerine ve sosyal amaçlara uygun olarak özel teşebbüslerin çalışmasını düzenler.',
      '2709 s. Anayasa m. 48'
    ),
    q2709(27, 3, 'İleri',
      '1982 Anayasası m.51 uyarınca "Sendika Kurma Hakkı" ve üyelik güvenceleriyle ilgili aşağıdakilerden hangisi doğrudur?',
      [
        'Çalışanlar ve işverenler önceden izin almaksızın sendika ve üst kuruluşlar kurma, bunlara serbestçe üye olma ve üyelikten serbestçe ayrılma hakkına sahiptir',
        'Hiç kimse bir sendikaya üye olmaya zorlanabilir',
        'Aynı zamanda ve aynı iş kolunda birden fazla sendikaya üye olmak serbesttir',
        'Memurlar sendika kuramazlar ve grev yapma hakkına sahiptirler',
        'İşçi ve işverenler ancak bakanlar kurulu izniyle sendika kurabilirler'
      ],
      0,
      'Anayasa m.51 uyarınca çalışanlar ve işverenler önceden izin almaksızın sendika ve üst kuruluşlar kurabilir, serbestçe üye olabilir ve ayrılabilirler.',
      '2709 s. Anayasa m. 51'
    ),
    q2709(27, 4, 'Orta',
      '1982 Anayasası m.54 uyarınca "Grev ve Lokavt Hakkı" ile ilgili aşağıdakilerden hangisi yanlıştır?',
      [
        'Toplu iş sözleşmesinin yapılması sırasında uyuşmazlık çıkması halinde işçiler grev hakkına sahiptir',
        'Siyasi amaçlı grev ve lokavt, dayanışma grev ve lokavtı, genel grev ve lokavt yapılamaz',
        'Grev hakkı hiçbir koşulda ve hiçbir iş kolunda yasaklanamaz',
        'Lokavtın yasaklanabileceği veya sınırlandırılabileceği haller kanunla düzenlenir',
        'Grev ve lokavtın kötüye kullanılmasının sonuçları kanunla düzenlenir'
      ],
      2,
      'Anayasa m.54 uyarınca can ve mal kurtarma gibi bazı hayati hizmet kollarında ve kanunla belirlenen yerlerde grev ve lokavt yasaklanabilir veya sınırlanabilir.',
      '2709 s. Anayasa m. 54'
    ),
    q2709(27, 5, 'Temel',
      '1982 Anayasası m.60 uyarınca "Sosyal Güvenlik Hakkı" ile ilgili anayasal hüküm nedir?',
      [
        'Herkes sosyal güvenlik hakkına sahiptir; Devlet, bu güvenliği sağlayacak gerekli tedbirleri alır ve teşkilatı kurar',
        'Sosyal güvenlik sadece sigorta primi ödeyen zengin kesime tanınan bir ayrıcalıktır',
        'Devlet sosyal güvenlik hizmetlerinden ücret almak zorundadır, ücretsiz hizmet veremez',
        'Sosyal güvenlik hakkı anayasal bir hak olmayıp tüzükle düzenlenir',
        'Yalnızca işçi statüsünde çalışanlar sosyal güvenlikten yararlanabilir'
      ],
      0,
      'Anayasa m.60 uyarınca herkes sosyal güvenlik hakkına sahiptir; Devlet, bu güvenliği sağlayacak gerekli tedbirleri alır ve teşkilatı kurar.',
      '2709 s. Anayasa m. 60'
    ),
    q2709(27, 6, 'İleri',
      '1982 Anayasası m.42 uyarınca "Eğitim ve Öğrenim Hakkı ve Ödevi" kapsamında devletin okullarla ilgili yükümlülüğü nedir?',
      [
        'İlköğretim kız ve erkek bütün vatandaşlar için zorunludur ve devlet okullarında parasızdır',
        'Eğitim ve öğretim sadece özel okullarda ücretli olarak yapılır',
        'Devlet ortaöğretimi de tamamen paralı hale getirebilir',
        'Kimse eğitim hakkından mahrum bırakılamaz; ancak devlet okullarında yabancı dilde eğitim zorunludur',
        'Eğitim kurumlarında din kültürü ve ahlak eğitimi zorunlu olmayıp isteğe bağlıdır'
      ],
      0,
      'Anayasa m.42 uyarınca ilköğretim, kız ve erkek bütün vatandaşlar için zorunludur ve devlet okullarında parasızdır.',
      '2709 s. Anayasa m. 42'
    ),
    q2709(27, 7, 'Orta',
      '1982 Anayasası m.67 uyarınca "Seçme, Seçilme ve Siyasi Faaliyette Bulunma Hakları" ile ilgili aşağıdakilerden hangisi yanlıştır?',
      [
        'Vatandaşlar, kanunda gösterilen şartlara uygun olarak seçme, seçilme ve bağımsız olarak veya bir siyasi parti içinde siyasi faaliyette bulunma hakkına sahiptir',
        'On sekiz yaşını dolduran her Türk vatandaşı seçme ve halkoylamasına katılma hakkına sahiptir',
        'Silâh altında bulunan er ve erbaşlar, askeri öğrencilerden taksirli suçlardan mahkum olanlar hariç askeri öğrenciler oy kullanamazlar',
        'Seçim kanunları, yönetimde istikrar ve temsilde adalet ilkelerini bağdaştıracak biçimde düzenlenir',
        'Yurtdışında bulunan Türk vatandaşlarının seçme ve seçilme hakkı Anayasa gereğince kesinlikle yasaklanmıştır'
      ],
      4,
      'Anayasa m.67/son fıkrasına göre yurt dışında bulunan Türk vatandaşlarının seçme ve seçilme haklarını kullanabilmeleri için kanun düzenleme yapar (yasaklanmış değildir).',
      '2709 s. Anayasa m. 67'
    ),
    q2709(27, 8, 'İleri',
      '1982 Anayasası m.68 uyarınca Siyasi Partilerin Uyacağı Esaslar kapsamında aşağıdakilerden hangisi yasaktır?',
      [
        'Siyasi partilerin tüzük ve programları devletin ülkesi ve milletiyle bölünmez bütünlüğüne, insan haklarına, demokratik ve lâik Cumhuriyet ilkelerine aykırı olamaz',
        'Siyasi partiler tüzüklerinde din veya tarikat esaslarına dayanmak amacıyla kurulabilirler',
        'Siyasi partiler yabancı devletlerden, uluslararası kuruluşlardan maddi yardım alamazlar',
        'Siyasi partilerin tüzük ve programları insan haklarına saygılı olmak zorundadır',
        'Siyasi partiler demokratik hayatın vazgeçilmez unsurlarıdır'
      ],
      1,
      'Anayasa m.68 uyarınca siyasi partilerin tüzük ve programlarının din veya tarikat esaslarına dayanması yasaktır.',
      '2709 s. Anayasa m. 68'
    ),
    q2709(27, 9, 'Orta',
      '1982 Anayasası m.69 gereğince bir siyasi partinin Anayasa Mahkemesince kapatılmasına karar verilebilmesi için hangi halin gerçekleşmesi gerekir?',
      [
        'Parti başkanının vergi borcunu ödememesi',
        'Siyasi partilerin m.68’de belirtilen odak haline gelmesi veya yabancı devletlerden yardım alması durumunda Yargıtay Cumhuriyet Başsavcısının açacağı dava üzerine Anayasa Mahkemesince temelli kapatılmasına karar verilir',
        'Cumhurbaşkanının doğrudan kararıyla parti kapatılabilir',
        'İçişleri bakanlığının genelgesiyle parti faaliyetten men edilebilir',
        'Parti üyelerinin yarısının istifa etmesiyle parti kendiliğinden kapanır'
      ],
      1,
      'Anayasa m.69 uyarınca siyasi partilerin kapatılması, Yargıtay Cumhuriyet Başsavcısının açacağı dava üzerine Anayasa Mahkemesince karara bağlanır.',
      '2709 s. Anayasa m. 69'
    ),
    q2709(27, 10, 'Temel',
      '1982 Anayasası m.74 uyarınca "Dilekçe, Bilgi Edinme ve Kamu Denetçiliğine Başvurma Hakkı" ile ilgili aşağıdakilerden hangisi doğrudur?',
      [
        'Vatandaşlar ve Türkiye’de ikamet eden yabancılar kendileriyle veya kamu ile ilgili dilek ve şikayetleriyle ilgili yetkili makamlara ve TBMM’ye yazı ile başvurma hakkına sahiptir',
        'Dilekçe hakkı sadece Türk vatandaşlarına tanınmış olup yabancılar bu haktan yararlanamaz',
        'Kamu Denetçiliği Kurumu Yargıtay’a bağlı olarak çalışır',
        'Dilekçelere yetkili makamlarca cevap verilmesi zorunlu değildir',
        'Bilgi edinme hakkı sadece devlet memurlarına tanınmıştır'
      ],
      0,
      'Anayasa m.74 uyarınca vatandaşlar ve karşılıklılık esasına gözetilmek kaydıyla Türkiye’de ikamet eden yabancılar dilekçe hakkına ve bilgi edinme hakkına sahiptir.',
      '2709 s. Anayasa m. 74'
    ),
    q2709(27, 11, 'İleri',
      '1982 Anayasası m.65 uyarınca "Devletin Sosyal ve Ekonomik Ödevlerinin Sınırı" ilkesi hangi mali kriterle sınırlandırılmıştır?',
      [
        'Devlet bu ödevleri ancak mali kaynaklarının yeterliliği ölçüsünde yerine getirir',
        'Devlet sosyal ve ekonomik hakları hiçbir sınır olmaksızın en üst düzeyde karşılamak zorundadır',
        'Sosyal haklar bütçeden bağımsız olarak uluslararası bağışlarla finanse edilir',
        'Devlet bu ödevleri yerine getiremezse mahkemelerce hapis cezası ile cezalandırılır',
        'Bu haklar mutlak haklar olup mali kaynak kuralına tabi değildir'
      ],
      0,
      'Anayasa m.65 uyarınca Devlet, sosyal ve ekonomik alanlarda Anayasa ile belirlenen görevlerini, malî kaynaklarının yeterliliği ölçüsünde yerine getirir.',
      '2709 s. Anayasa m. 65'
    ),
    q2709(27, 12, 'Orta',
      '1982 Anayasası m.56 uyarınca "Sağlık Hizmetleri ve Çevrenin Korunması" ile ilgili devletin yükümlülüğü nedir?',
      [
        'Devlet, herkesin beden ve ruh sağlığı içinde hayatını sürdürmesini sağlayacak tedbirleri alır; sağlıklı ve dengeli bir çevrede yaşama hakkını güvence altına alır',
        'Sağlık hizmetleri tamamen özel hastanelere devredilmiştir',
        'Çevre kirliliğini önlemek belediyelerin isteğe bağlı görevidir',
        'Devlet sadece büyükşehirlerde hastane açmakla yükümlüdür',
        'Sağlık hakkı anayasal bir hak olmayıp yönetmelikle düzenlenir'
      ],
      0,
      'Anayasa m.56 uyarınca herkes sağlıklı ve dengeli bir çevrede yaşama hakkına sahiptir; Devlet herkesin beden ve ruh sağlığını korumakla yükümlüdür.',
      '2709 s. Anayasa m. 56'
    ),
    q2709(27, 13, 'İleri',
      '1982 Anayasası m.50 uyarınca "Çalışma Şartları ve Dinlenme Hakkı" kapsamında kimler için özel korunma ve çalışma şartları öngörülmüştür?',
      [
        'Yalnızca erkek işçiler için',
        'Kimse yaşına, cinsiyetine ve gücüne uymayan işlerde çalıştırılamaz; küçükler, kadınlar ve bedenî ve ruhî yetersizliği olanlar çalışma şartları bakımından özel olarak korunurlar',
        'Yalnızca kamu görevlileri için',
        'Emekli olduktan sonra çalışanlar için',
        'Yabancı uyruklu işçiler için özel kanunlar yasaktır'
      ],
      1,
      'Anayasa m.50 gereğince kimse yaşına, cinsiyetine ve gücüne uymayan işlerde çalıştırılamaz; küçükler ve kadınlar ile bedenî ve ruhî yetersizliği olanlar özel olarak korunurlar.',
      '2709 s. Anayasa m. 50'
    ),
    q2709(27, 14, 'Orta',
      '1982 Anayasası m.53 uyarınca "Toplu İş Sözleşmesi ve Toplu Sözleşme Hakkı" çalışanlar açısından nasıl düzenlenmiştir?',
      [
        'Sadece işçi sendikaları toplu iş sözleşmesi yapabilir',
        'İşçiler ve kamu görevlileri, işverenleriyle toplu iş sözleşmesi yapma hakkına sahiptir; kamu görevlilerinin toplu sözleşme usulleri kanunla düzenlenir',
        'Toplu iş sözleşmesi hakkı 2010 Anayasa değişikliği ile kaldırılmıştır',
        'Sadece özel sektör çalışanları toplu sözleşme yapabilir',
        'Toplu sözleşme sadece bakanlar kurulu onayıyla geçerli olur'
      ],
      1,
      'Anayasa m.53 uyarınca işçiler ve kamu görevlileri toplu iş sözleşmesi hakkına sahiptir.',
      '2709 s. Anayasa m. 53'
    ),
    q2709(27, 15, 'İleri',
      '1982 Anayasası m.70 uyarınca "Kamu Hizmetlerine Girme Hakkı" ve hizmete alınma esasları bakımından aşağıdakilerden hangisi doğrudur?',
      [
        'Her Türk vatandaşı kamu hizmetlerine girme hakkına sahiptir; işe alınmada görevin gerektirdiği niteliklerden başka hiçbir ayrım gözetilemez',
        'Kamu hizmetine girmede siyasi parti üyeliği zorunlu tutulabilir',
        'Devlet memurları diledikleri siyasi partinin yönetim kurulunda görev alabilirler',
        'Yabancılar da Türk kamu hizmetlerinde asıl ve sürekli görevlere atanabilirler',
        'Kamu hizmetine girme hakkı sadece üniversite mezunlarına tanınmıştır'
      ],
      0,
      'Anayasa m.70 uyarınca her Türk vatandaşı kamu hizmetlerine girme hakkına sahiptir; hizmete alınmada görevin gerektirdiği niteliklerden başka hiçbir ayrım gözetilemez.',
      '2709 s. Anayasa m. 70'
    ),
    q2709(27, 16, 'Orta',
      '1982 Anayasası m.72 uyarınca "Vatan Hizmeti" her Türk vatandaşının hak ve ödevi olarak nasıl düzenlenmiştir?',
      [
        'Vatan hizmeti sadece vergi ödemekten ibarettir',
        'Silahlı Kuvvetlerde hizmet veya vatan hizmeti, her Türk’ün hak ve ödevidir; kanuna göre ne suretle yerine getirileceği kanunla düzenlenir',
        'Askerlik hizmeti tamamen isteğe bağlıdır',
        'Kadınlar için vatan hizmeti zorunlu kılınamaz',
        'Yabancılar da Türk vatan hizmetini yerine getirmek zorundadır'
      ],
      1,
      'Anayasa m.72 uyarınca vatan hizmeti, her Türk’ün hak ve ödevidir.',
      '2709 s. Anayasa m. 72'
    ),
    q2709(27, 17, 'İleri',
      '1982 Anayasası m.36 uyarınca "Hak Arama Hürriyeti" ve adil yargılanma hakkı kapsamında aşağıdakilerden hangisi doğrudur?',
      [
        'Herkes, meşru vasıta ve yollardan faydalanmak suretiyle yargı mercileri önünde davacı veya davalı olarak iddia ve savunma ile adil yargılanma hakkına sahiptir',
        'Hiç kimse avukat tutma hakkına sahip değildir',
        'Askeri mahkemelerin kararlarına karşı sivil mahkemelerde dava açılamaz kuralı anayasal bir zorunluluktur',
        'Hak arama hürriyeti olağanüstü hallerde tamamen ortadan kaldırılabilir',
        'Hiçbir mahkeme görev ve yetkisi dışındaki davaya bakamaz'
      ],
      0,
      'Anayasa m.36 uyarınca herkes meşru vasıta ve yollardan faydalanmak suretiyle yargı mercileri önünde iddia ve savunma ile adil yargılanma hakkına sahiptir.',
      '2709 s. Anayasa m. 36'
    ),
    q2709(27, 18, 'Orta',
      '1982 Anayasası m.41 uyarınca "Ailenin Korunması ve Çocuk Hakları" ile ilgili devletin sorumluluğu nedir?',
      [
        'Aile, Türk toplumunun temelidir ve Devlet, eşler arasında eşitliği ve çocukların korunmasını sağlayacak tedbirleri alır',
        'Devlet sadece babanın haklarını korumakla yükümlüdür',
        'Çocuk hakları uluslararası sözleşmelere bırakılmış olup anayasada yer almaz',
        'Aile hukuku tamamen örf ve adet kurallarına göre yürütülür',
        'Devlet aile kurumuna hiçbir mali destekte bulunamaz'
      ],
      0,
      'Anayasa m.41 uyarınca aile, Türk toplumunun temelidir ve eşler arasında eşitliğe dayanır. Devlet ailenin huzur ve refahı için gerekli tedbirleri alır.',
      '2709 s. Anayasa m. 41'
    ),
    q2709(27, 19, 'İleri',
      '1982 Anayasası m.57 uyarınca "Konut Hakkı" ile ilgili devletin ödevi nedir?',
      [
        'Devlet, herkesin konut ihtiyacını karşılayacak hibe binalar inşa etmek zorundadır',
        'Devlet, şehirlerin özelliklerini ve çevre şartlarını gözeten bir planlama çerçevesinde konut ihtiyacını karşılayacak tedbirleri alır, ayrıca toplu konut teşebbüslerini destekler',
        'Konut hakkı anayasal bir hak olmayıp sadece medeni kanun hükmüdür',
        'Devlet konut kiralarına doğrudan üst sınır getirmek zorundadır',
        'Konut hakkı sadece mülk sahibi olanlara tanınmıştır'
      ],
      1,
      'Anayasa m.57 uyarınca Devlet, şehirlerin özelliklerini ve çevre şartlarını gözeten bir planlama çerçevesinde konut ihtiyacını karşılayacak tedbirleri alır, toplu konut teşebbüslerini destekler.',
      '2709 s. Anayasa m. 57'
    ),
    q2709(27, 20, 'Orta',
      '1982 Anayasası m.64 uyarınca "Sanatın ve Sanatçının Korunması" devlet açısından nasıl düzenlenmiştir?',
      [
        'Devlet, sanat faaliyetlerini ve sanatçıyı korur; sanat eserlerinin ve sanatçının korunması için gerekli tedbirleri alır',
        'Sanat ve sanatçı tamamen ticari piyasa kurallarına terk edilmiştir',
        'Devlet sanatçılara maaş bağlamakla yükümlüdür',
        'Sanat eserleri ancak valilik izniyle sergilenebilir',
        'Anayasada sanatla ilgili herhangi bir hüküm bulunmamaktadır'
      ],
      0,
      'Anayasa m.64 uyarınca Devlet sanat faaliyetlerini ve sanatçıyı korur.',
      '2709 s. Anayasa m. 64'
    ),
  ],
};

export const PACK_28: AnayasaTestPack = {
  id: 'anayasa-2709-test-28',
  testNumber: 28,
  title: 'Test 28 · Kişinin Hakları ve Ödevleri (Negatif Statü Hakları)',
  articleRange: '2709 s. Anayasa m. 17–34',
  focusSummary: 'Kişi Dokunulmazlığı, Zorla Çalıştırma Yasağı, Kişi Hürriyeti ve Güvenliği, Özel Hayatın Gizliliği, Konut Dokunulmazlığı, Haberleşme Hürriyeti, Yerleşme ve Seyahat Hürriyeti, Din ve Vicdan Hürriyeti, Düşünce ve Kanaat Hürriyeti, Basın ve Yayın Hürriyeti, Toplantı ve Gösteri Yürüyüşü Düzenleme Hakkı.',
  durationMinutes: 25,
  questions: [
    q2709(28, 1, 'Temel',
      '1982 Anayasası m.17 uyarınca "Kişi Dokunulmazlığı, Maddi ve Manevi Varlığı" ile ilgili aşağıdakilerden hangisi yanlıştır?',
      [
        'Herkes, yaşama hakkına ve maddi ve manevi varlığını koruma ve geliştirme hakkına sahiptir',
        'Meşru müdafaa hali, yakalama ve tutuklama kararlarının yerine getirilmesi hallerinde silah kullanımı sonucu meydana gelen ölümler yaşama hakkının istisnasıdır',
        'Kimseye işkence ve eziyet yapılamaz; kimse insan onuru ile bağdaşmayan bir cezaya veya muameleye tabi tutulamaz',
        'Ölüm cezası (idam) tamamen kaldırılmıştır',
        'Savaş halinde bile devlet istediği vatandaşı tıbbi deneylerde rızası olmadan kullanabilir'
      ],
      4,
      'Anayasa m.17/son fıkrasına göre tıbbi deneyler hariç, kimse rızası olmadan bilimsel ve tıbbi deneylere tabi tutulamaz.',
      '2709 s. Anayasa m. 17'
    ),
    q2709(28, 2, 'Orta',
      '1982 Anayasası m.19 uyarınca "Kişi Hürriyeti ve Güvenliği" kapsamında yakalanan veya tutuklanan kişiye haklarının bildirilmesi ve hâkim önüne çıkarılma süresi (normal suçlar için) ne kadardır?',
      [
        'En geç 12 saat içinde hâkim önüne çıkarılır',
        'Yakalanan veya tutuklanan kişiye, suçlanma sebepleri ve hakları derhal yazılı olarak bildirilir; toplu olarak işlenen suçlarda en geç dört gün içinde hakim önüne çıkarılır',
        '1 hafta içinde savcılığa sevk edilir',
        '24 saat içinde mahkum edilir',
        'Hakim kararı olmadan 1 ay gözetimde tutulabilir'
      ],
      1,
      'Anayasa m.19 uyarınca yakalanan veya tutuklanan kişilere sebepler bildirilir; normal suçlarda 48 saat, toplu suçlarda en çok 4 gün içinde hakim önüne çıkarılır.',
      '2709 s. Anayasa m. 19'
    ),
    q2709(28, 3, 'İleri',
      '1982 Anayasası m.20 uyarınca "Özel Hayatın Gizliliği ve Korunması" ile ev araması / üst araması kararı verme yetkisi hangi mercilere aittir?',
      [
        'Yalnızca polis müdürünün yazılı emriyle her an arama yapılabilir',
        'Usulüne göre verilmiş hakim kararı olmadıkça; gecikmesinde sakınca bulunan hallerde kanunla yetkili kılınmış merciin yazılı emri bulunmadıkça, kimsenin üstü, özel kağıtları ve eşyası aranamaz ve el konulamaz',
        'Belediye zabıtası her konuta dilediği an girebilir',
        'Özel hayatın gizliliği sadece evler için geçerlidir',
        'Cumhurbaşkanı kararnamesiyle herkesin telefonları izinsiz dinlenebilir'
      ],
      1,
      'Anayasa m.20 gereğince herkes özel hayatına saygı gösterilmesini isteme hakkına sahiptir; arama ve elkoyma için kural olarak hâkim kararı, gecikmesinde sakınca bulunan hallerde yetkili merciin yazılı emri şarttır.',
      '2709 s. Anayasa m. 20'
    ),
    q2709(28, 4, 'Temel',
      '1982 Anayasası m.21 uyarınca "Konut Dokunulmazlığı" ile ilgili olarak aşağıdakilerden hangisi doğrudur?',
      [
        'Kimsenin konutuna dokunulamaz; kanunla yetkili kılınmış merciin yazılı emri olmadıkça konuta girilemez, arama yapılamaz',
        'Konut dokunulmazlığı mutlak bir haktır, hiçbir istisnası yoktur',
        'Polis her gece arama emri olmaksızın şüpheli evlere girebilir',
        'Konut dokunulmazlığı sadece mülk sahiplerine tanınmıştır',
        'Konutlarda arama sadece jandarma tarafından yapılabilir'
      ],
      0,
      'Anayasa m.21 uyarınca kimsenin konutuna dokunulamaz; kanunla yetkili kılınmış merciin yazılı emri olmadıkça konuta girilemez, arama yapılamaz ve eşyaya el konulamaz.',
      '2709 s. Anayasa m. 21'
    ),
    q2709(28, 5, 'Orta',
      '1982 Anayasası m.22 uyarınca "Haberleşme Hürriyeti" ve haberleşmenin gizliliği ilkesinin istisnası nedir?',
      [
        'Haberleşme hiçbir şekilde ve hiçbir nedenle dinlenemez',
        'Millî güvenlik, kamu düzeni, suç işlenmesinin önlenmesi sebeplerinden biri veya birkaçına bağlı olarak hâkim kararı veya yetkili merciin yazılı emriyle haberleşme gizliliğine dokunulabilir',
        'Yalnızca Cumhurbaşkanının izniyle mektuplar okunabilir',
        'Sadece savaş zamanında haberleşme hürriyeti durdurulabilir',
        'İşverenler çalışanların tüm telefon görüşmelerini izinsiz dinleyebilir'
      ],
      1,
      'Anayasa m.22 uyarınca haberleşme hürriyeti esastır; milli güvenlik, kamu düzeni, suç önleme gibi nedenlerle hakim kararı veya gecikmesinde sakınca bulunan hallerde yetkili merciin yazılı emriyle haberleşmenin gizliliğine dokunulabilir.',
      '2709 s. Anayasa m. 22'
    ),
    q2709(28, 6, 'İleri',
      '1982 Anayasası m.23 uyarınca "Yerleşme ve Seyahat Hürriyeti" hangi şartlarda sınırlanabilir?',
      [
        'Seyahat hürriyeti hiçbir suretle sınırlanamaz',
        'Vatandaşın yurt dışına çıkma hürriyeti ancak suç soruşturması veya kovuşturması sebebiyle hâkim kararına bağlı olarak sınırlanabilir',
        'Valiler istedikleri zaman il sınırları içine girişleri tamamen yasaklayabilirler',
        'Yerleşme hürriyeti sadece devlet memurları için geçerlidir',
        'Yurtta vatandaşlık hakkından mahrum etme cezası serbesttir'
      ],
      1,
      'Anayasa m.23 gereğince yerleşme ve seyahat hürriyeti kanunla sınırlanabilir; vatandaşın yurt dışına çıkma hürriyeti ancak suç soruşturması veya kovuşturması sebebiyle hâkim kararına bağlı olarak sınırlanabilir.',
      '2709 s. Anayasa m. 23'
    ),
    q2709(28, 7, 'Temel',
      '1982 Anayasası m.24 uyarınca "Din ve Vicdan Hürriyeti" kapsamında aşağıdakilerden hangisi doğrudur?',
      [
        'Herkes, vicdan, dini inanç ve kanaat hürriyetine sahiptir; kimse ibadete, dini ayin ve törenlere katılmaya zorlanamaz, dini inanç ve kanaatlerinden dolayı kınanamaz',
        'Devlet okullarında din kültürü ve ahlak eğitimi dersi seçmeli olup almak zorunlu değildir',
        'Din ve vicdan hürriyeti olağanüstü hallerde tamamen askıya alınabilir',
        'Kimse dini inançlarını açıklayamaz',
        'Dini ibadetler sadece kapalı mekanlarda yapılabilir'
      ],
      0,
      'Anayasa m.24 uyarınca herkes vicdan, dini inanç ve kanaat hürriyetine sahiptir; ibadet, dini ayin ve törenler serbesttir.',
      '2709 s. Anayasa m. 24'
    ),
    q2709(28, 8, 'Orta',
      '1982 Anayasası m.25 uyarınca "Düşünce ve Kanaat Hürriyeti" ile ilgili aşağıdakilerden hangisi doğrudur?',
      [
        'Herkes, düşünce ve kanaat hürriyetine sahiptir; kimse düşünce ve kanaatlerini açıklamaya zorlanamaz, düşüncelerinden dolayı kınanamaz ve suçlanamaz',
        'Düşünceyi açıklama özgürlüğü her durumda sınırsızdır',
        'Devlet vatandaşların düşüncelerini önceden denetlemek zorundadır',
        'Sadece resmi ideolojiyi savunan düşünceler serbesttir',
        'Düşünce ve kanaatler ceza hukuku kapsamına giremez'
      ],
      0,
      'Anayasa m.25 uyarınca herkes düşünce ve kanaat hürriyetine sahiptir; kimse düşünce ve kanaatlerini açıklamaya zorlanamaz, düşünce ve kanaatleri nedeniyle kınanamaz.',
      '2709 s. Anayasa m. 25'
    ),
    q2709(28, 9, 'İleri',
      '1982 Anayasası m.26 uyarınca "Düşünceyi Açma ve Yayma Hürriyeti" hangi amaçlarla sınırlanabilir?',
      [
        'Yalnızca iktidar partisini eleştirmemek amacıyla',
        'Millî güvenlik, kamu düzeni, kamu güvenliği, Cumhuriyetin temel nitelikleri ve devletin ülkesi ve milleti ile bölünmez bütünlüğünün korunması, suç işlenmesinin önlenmesi',
        'Düşünceyi açıklama hürriyeti hiçbir sebeple sınırlanamaz',
        'Yalnızca bakanlar kurulu kararıyla süresiz yasaklanabilir',
        'Basın organlarının kararına bağlı olarak kısıtlanabilir'
      ],
      1,
      'Anayasa m.26 uyarınca herkes düşünce ve kanaatlerini açıklama ve yayma hürriyetine sahiptir; bu hürriyet millî güvenlik, kamu düzeni gibi nedenlerle sınırlanabilir.',
      '2709 s. Anayasa m. 26'
    ),
    q2709(28, 10, 'Orta',
      '1982 Anayasası m.28 uyarınca "Basın Hürriyetleri" ve sansür yasağıyla ilgili ilke nedir?',
      [
        'Basın hürdür, sansür edilemez; basımevi kurmak önceden izin almaya ve mali teminat yatırmaya bağlı tutulamaz',
        'Devlet bütün gazeteleri önceden denetlemek zorundadır',
        'Basımevleri ancak Valilik izniyle faaliyete geçebilir',
        'Basın özgürlüğü sadece devlet televizyonu için geçerlidir',
        'Gazeteciler haber kaynaklarını her durumda mahkemeye açıklamak zorundadır'
      ],
      0,
      'Anayasa m.28 uyarınca basın hürdür, sansür edilemez; basımevi kurmak önceden izin almaya ve mali teminat yatırmaya bağlı tutulamaz.',
      '2709 s. Anayasa m. 28'
    ),
    q2709(28, 11, 'İleri',
      '1982 Anayasası m.32 uyarınca "Düzeltme ve Cevap Hakkı" (Tekzip) hangi şartlarda kullanılır?',
      [
        'Düzeltme ve cevap hakkı ancak mahkeme kararıyla gazeteye gönderilebilir',
        'Düzeltme ve cevap hakkı, ancak kişilerin şeref ve haysiyetine dokunulması veya kendileriyle ilgili gerçeğe aykırı yayınlar yapılması hallerinde tanınır ve kanunla düzenlenir',
        'Herhangi bir köşe yazısını beğenmeyen herkes düzeltme yazısı yayınlatmak zorundadır',
        'Düzeltme hakkı sadece bakanlar kuruluna tanınmıştır',
        'Basın organı tekzip yayınlamayı reddederse kapatılır'
      ],
      1,
      'Anayasa m.32 uyarınca düzeltme ve cevap hakkı, ancak kişilerin şeref ve haysiyetine dokunulmuş veya gerçeğe aykırı yayınlar yapılmış olması hallerinde tanınır.',
      '2709 s. Anayasa m. 32'
    ),
    q2709(28, 12, 'Temel',
      '1982 Anayasası m.33 uyarınca "Dernek Kurma Hürriyeti" ile ilgili aşağıdakilerden hangisi doğrudur?',
      [
        'Herkes, önceden izin almaksızın dernek kurma ve bunlara üye olma ya da üyelikten ayrılma hürriyetine sahiptir',
        'Dernek kurmak için mülki amirden önceden izin almak zorunludur',
        'Dernekler ancak mahkeme kararıyla kurulabilir',
        'Kamu görevlileri dernek kuramazlar',
        'Derneklerin mal varlığına devlet dilediği an el koyabilir'
      ],
      0,
      'Anayasa m.33 uyarınca herkes önceden izin almaksızın dernek kurma ve bunlara üye olma ya da üyelikten ayrılma hürriyetine sahiptir.',
      '2709 s. Anayasa m. 33'
    ),
    q2709(28, 13, 'İleri',
      '1982 Anayasası m.34 uyarınca "Toplantı ve Gösteri Yürüyüşü Düzenleme Hakkı" ile ilgili aşağıdakilerden hangisi yanlıştır?',
      [
        'Herkes, önceden izin almaksızın silahsız ve saldırısız toplantı ve gösteri yürüyüşü düzenleme hakkına sahiptir',
        'Toplantı ve gösteri yürüyüşü hakkı ancak milli güvenlik, kamu düzeni, suç işlenmesinin önlenmesi gibi sebeplerle kanunla sınırlanabilir',
        'Bu hakkın kullanılabilmesi için mülki amire önceden bildirimde bulunulması kanunla şart koşulabilir',
        'Toplantı ve gösteri yürüyüşü düzenlemek için valilikten en az 3 ay önceden ruhsat alınması zorunludur',
        'Silahsız ve saldırısız toplantılar izne bağlı tutulamaz'
      ],
      3,
      'Anayasa m.34 uyarınca toplantı ve gösteri yürüyüşü "önceden izin almaksızın" düzenlenebilir; valilikten ruhsat alınması şartı anayasaya aykırıdır.',
      '2709 s. Anayasa m. 34'
    ),
    q2709(28, 14, 'Orta',
      '1982 Anayasası m.38 uyarınca "Suç ve Cezalara İlişkin Esaslar" (Ceza Hukukunun Anayasal İlkeleri) arasında aşağıdakilerden hangisi yer almaz?',
      [
        'Kimse, işlendiği zaman yürürlükte bulunan kanunun suç saymadığı bir fiilden dolayı cezalandırılamaz',
        'Suçluluğu mahkeme kararınca sabit oluncaya kadar kimse suçlu sayılamaz',
        'Hiç kimse kendisini ve kanunda gösterilen yakınlarını suçlayan bir beyanda bulunmaya zorlanamaz',
        'Ölüm cezası ve genel müsadere cezası verilebilir',
        'Ceza ve ceza yerine geçen güvenlik tedbirleri ancak kanunla konulur'
      ],
      3,
      'Anayasa m.38 uyarınca ölüm cezası ve genel müsadere cezası verilemez.',
      '2709 s. Anayasa m. 38'
    ),
    q2709(28, 15, 'İleri',
      '1982 Anayasası m.38 uyarınca cezaların geriye yürümezliği ilkesinin istisnası var mıdır?',
      [
        'Evet, sıkıyönetim dönemlerinde çıkarılan kararnameler geçmişe yürüyebilir',
        'Hayır, ceza kanunları ve cezalar geçmişe yürümez; ancak suçun işlendiği zaman yürürlükte bulunan kanun ile sonradan yürürlükteki kanun hükümleri farklı ise failin lehine olan kanun uygulanır',
        'Cumhurbaşkanı kararnamesiyle geçmişe dönük suç ihdas edilebilir',
        'Uluslararası suçlarda geriye yürümezlik kuralı uygulanmaz',
        'Vergi cezaları her şartta geriye yürür'
      ],
      1,
      'Anayasa m.38/son fıkrasına göre suç işlendikten sonra yürürlüğe giren kanun failin lehine ise lehe olan kanun uygulanır.',
      '2709 s. Anayasa m. 38'
    ),
    q2709(28, 16, 'Orta',
      '1982 Anayasası m.19/son fıkrasına göre "Yakalama veya tutuklanma şartlarına aykırı olarak hürriyeti kısıtlanan kişilerin uğradıkları zararlar Devletçe nasıl karşılanır?"',
      [
        'Devlet tazminat ödemez',
        'Devlet, genel hükümlere göre uğradıkları maddi ve manevi zararları ödemekle yükümlüdür',
        'Zararlar sadece polis teşkilatının bütçesinden karşılanır',
        'Mahkûm olmamışsa hiçbir hak talep edemez',
        'Uluslararası mahkemelere başvurmadıkça tazminat ödenmez'
      ],
      1,
      'Anayasa m.19/son fıkrasına göre bu esaslar dışında bir işlemine tabi tutulan kişilerin uğradıkları zararlar, kanuna göre Devletçe tazmin edilir.',
      '2709 s. Anayasa m. 19/son'
    ),
    q2709(28, 17, 'İleri',
      '1982 Anayasası m.30 (2004 değişikliği sonrası) uyarınca kanuna uygun şekilde basın işletmesi olarak kurulan basımevi ve eklentileri ile basın araçlarının suç aleti olduğu gerekçesiyle akıbeti hakkında aşağıdakilerden hangisi doğrudur?',
      [
        'Valiliğin yazılı emriyle her an zapt ve müsadere edilebilir',
        'Suç aleti olduğu gerekçesiyle dahi zapt ve müsadere edilemez ve işletilmekten alıkonulamaz',
        'Savcılığın kararıyla derhal mühürlenebilir',
        'Yalnızca sulh ceza hâkimi kararıyla müsadere edilebilir',
        'Yalnızca sıkıyönetim komutanlığının kararıyla el konulabilir'
      ],
      1,
      '2004 Anayasa değişikliği ile m.30 mutlak koruma getirmiştir: Kanuna uygun şekilde basın işletmesi olarak kurulan basımevi ve eklentileri ile basın araçları, suç aleti olduğu gerekçesiyle zapt ve müsadere edilemez veya işletilmekten alıkonulamaz.',
      '2709 s. Anayasa m. 30'
    ),
    q2709(28, 18, 'Orta',
      '1982 Anayasası m.37 uyarınca "Kanuni Hakim Güvencesi" (Doğal Yargıç İlkesi) nasıl tanımlanmıştır?',
      [
        'Hiç kimse kanunen tabi olduğu mahkemeden başka bir merci önüne çıkarılamaz',
        'Herkes dilediği mahkemede yargılanmayı talep edebilir',
        'Mahkemeler cumhurbaşkanınca dava açılmadan kurulabilir',
        'Olağanüstü hallerde özel askeri mahkemeler sivil vatandaşları yargılayabilir',
        'Hakimler davanın tarafınca seçilebilir'
      ],
      0,
      'Anayasa m.37 uyarınca hiçbir kimse kanunen tabi olduğu mahkemeden başka bir merci önüne çıkarılamaz.',
      '2709 s. Anayasa m. 37'
    ),
    q2709(28, 19, 'İleri',
      '1982 Anayasası m.26 ve m.28 uyarınca yabancı devlet vatandaşlarına veya yabancı yayınlara karşı düşünceyi açıklama ve basın hürriyeti nasıl düzenlenmiştir?',
      [
        'Yabancıların Türkiye’de basın hürriyeti yoktur',
        'Yabancı devlet vatandaşlarının Türkiye’de yayın yapması kanunla yasaklanabilir',
        'Kanunla yabancı devletlerin basın ve yayım araçlarına ilişkin tedbirler, milli güvenlik ve kamu düzeni gerekçesiyle getirilebilir',
        'Yabancı basın araçları anayasa mahkemesinin özel iznine tabidir',
        'Yabancı basın Türkiye’de her türlü yayını yapma konusunda tam ve sınırsız dokunulmazlığa sahiptir'
      ],
      2,
      'Anayasa m.28 uyarınca yabancı devletlerin basım ve yayım araçlarının Türkiye’de faaliyet göstermesi kanunla belirlenen milli güvenlik ve kamu düzeni esaslarına bağlanabilir.',
      '2709 s. Anayasa m. 28'
    ),
    q2709(28, 20, 'Orta',
      '1982 Anayasası m.35 uyarınca mülkiyet hakkının kamu yararı amacıyla sınırlandırılması durumunda hangi anayasal ilke zorunludur?',
      [
        'Mülkiyet karşılıksız olarak devlete geçirilir',
        'Kamulaştırma bedeli ve özelleştirme tazminatları nakden ve peşin olarak ödenir',
        'Mülkiyet hakkı ancak cumhurbaşkanı bağışlarsa geri alınır',
        'Tazminat ödenmesi zorunlu değildir',
        'Bedeller taksitle 10 yılda ödenir'
      ],
      1,
      'Anayasa m.46 uyarınca kamulaştırma bedeli ve mülkiyetin kamu yararına alınmasında kural olarak bedelin nakden ve peşin ödenmesi esastır.',
      '2709 s. Anayasa m. 46'
    ),
  ],
};
