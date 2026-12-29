import { AnayasaTestPack } from '../../../types/exam';
import { q5442 } from './helpers';

export const PACK_09: AnayasaTestPack = {
  id: 'ilidaresi-5442-test-09',
  testNumber: 9,
  title: 'Test 09 · Köy Yönetimi ve Mülki İdare İlişkileri',
  articleRange: 'Köy Kanunu ve 5442 İlgili Hükümleri',
  focusSummary: 'Köy tüzel kişiliği, köy muhtarı, ihtiyar heyeti, köy derneği, köylünün zorunlu/imece işleri ve valilik/kaymakamlık denetimi.',
  durationMinutes: 25,
  questions: [
    q5442(9, 1, 'İleri',
      '5442 sayılı Kanun ve Köy Kanunu (442 sayılı Kanun) çerçevesinde “Köy” hangi hukuki statüye sahiptir?',
      [
        'Türkiye’de tüzel kişiliği bulunan en küçük mahalli idare (yerel yönetim) birimidir.',
        'Merkezi idarenin taşra şubesidir, tüzel kişiliği yoktur.',
        'Özel hukuk derneğidir.',
        'Belediyelerin bir semtidir.',
        'Şirket statüsündedir.',
      ],
      0,
      'Köy, 442 sayılı Kanun gereği tüzel kişiliğe sahip en küçük mahalli idare birimidir.',
      '442 sayılı Köy Kanunu m.1, 5442 sayılı Kanun'
    ),
    q5442(9, 2, 'İleri',
      'Köy muhtarı hangi organ tarafından ve hangi usulle seçilir?',
      [
        'Köy seçmenleri tarafından doğrudan gizli oyla 5 yıl için seçilir.',
        'Kaymakam tarafından atanır.',
        'İl genel meclisi seçer.',
        'Bakanlar kurulu kararıyla atanır.',
        'İhtiyar heyeti kendi arasından seçer.',
      ],
      0,
      'Köy muhtarı mahalli seçimlerde köy halkı tarafından doğrudan seçilir.',
      '2972 sayılı Kanun, Köy Kanunu'
    ),
    q5442(9, 3, 'Orta',
      'Köy İhtiyar Heyeti kimlerden oluşur?',
      [
        'Seçilmiş ihtiyar meclisi üyeleri ile köy imamı ve köy öğretmeninden (doğal üye olarak) oluşur.',
        'Sadece ilçe müdürlerinden oluşur.',
        'Köydeki en zengin 3 kişiden oluşur.',
        'Kaymakamın atadığı memurlardan oluşur.',
        'Belediye encümeninden oluşur.',
      ],
      0,
      'Köy ihtiyar heyeti seçilmiş üyeler ile köy imamı ve öğretmen gibi tabii üyelerden kurulur.',
      '442 sayılı Köy Kanunu'
    ),
    q5442(9, 4, 'İleri',
      'Köy Derneği nedir ve kimlerden teşekkül eder?',
      [
        'Köyde seçme hakkına sahip olan bütün kadın ve erkek köylülerin (seçmenlerin) oluşturduğu kuruldur.',
        'Sadece köy muhtarının eşinden oluşur.',
        'Köydeki derneklerin birliğidir.',
        'İl genel meclisinin köy şubesidir.',
        'Köydeki esnafların oluşturduğu odadır.',
      ],
      0,
      'Köy derneği, köydeki seçmenlerin tamamından oluşan köyün en temel hemşehri/seçmen tabanıdır.',
      '442 sayılı Köy Kanunu'
    ),
    q5442(9, 5, 'İleri',
      'Köy muhtarının vesayet denetimi ve idari amiri kimdir?',
      [
        'İlçe kaymakamı',
        'İl genel meclisi başkanı',
        'Belediye başkanı',
        'Köy imamı',
        'Cumhurbaşkanı',
      ],
      0,
      'Köy muhtarları ve köy idaresi kaymakamın idari vesayeti ve denetimi altındadır.',
      '5442 sayılı Kanun, 442 sayılı Kanun'
    ),
    q5442(9, 6, 'Orta',
      'Köy Kanununa göre “İmece ve Salma” kavramları ne anlama gelir?',
      [
        'İmece ortak çalışmayı, salma ise köy işleri için köylülerden toplanan para katkısını ifade eder.',
        'İmece vergi, salma ise ceza demektir.',
        'İmece kaymakamın emridir, salma ise devlet yardımısıdır.',
        'İmece sadece büyükşehirlerde uygulanır.',
        'Salma yabancıların ödediği harçtır.'
      ],
      0,
      'İmece imece usulü ortak iş gücü, salma ise köy yararına toplanan para katkısıdır.',
      '442 sayılı Köy Kanunu'
    ),
    q5442(9, 7, 'İleri',
      'Köy muhtarının görevden uzaklaştırılması veya ihtiyar heyetinin düşürülmesi hangi makamın kararıyla olur?',
      [
        'İçişleri Bakanlığı veya kaymakamın bildirimi üzerine idari/adli merciler veya ilgili kararla',
        'Köy derneğinin oylamasıyla',
        'İl genel meclisinin onayıyla',
        'Vali doğrudan muhtarı hapse atabilir',
        'Muhtarlar görevden alınamaz'
      ],
      0,
      'Muhtarlar suç veya disiplin hallerinde idari usullerle görevden uzaklaştırılabilir.',
      '442 sayılı Köy Kanunu, 5442 sayılı Kanun'
    ),
    q5442(9, 8, 'Orta',
      'Köy mallarının korunması ve satılması/kiraya verilmesinde kaymakamın rolü nedir?',
      [
        'Köy mallarının korunması ve tasarrufu kaymakamın idari vesayet denetimine ve onayına tabidir.',
        'Muhtar dilediği köy malını dilediğine satabilir.',
        'Köy malları ilçe belediyesine devredilir.',
        'Kaymakam köy mallarını kişisel olarak satabilir.',
        'Köy malı yoktur.'
      ],
      0,
      'Köy ortak malları (mera, yaylak vb.) kaymakamlığın izni ve denetimiyle korunur.',
      '442 sayılı Köy Kanunu'
    ),
    q5442(9, 9, 'İleri',
      '5442 sayılı Kanun ile Köy Kanunu arasındaki ilişki bakımından valinin köyler üzerindeki genel yetkisi nedir?',
      [
        'Vali, il genelindeki köylerin kalkınması, asayişi ve genel idaresi yönünden en üst denetim ve gözetim yetkisine sahiptir.',
        'Valinin köylerle hiçbir bağı yoktur.',
        'Vali köylere vergi koyamaz.',
        'Vali köyleri belediye yapamaz.',
        'Vali köyleri doğrudan yönetir, muhtara gerek yoktur.'
      ],
      0,
      'Vali il genelinde köylerin genel asayiş ve kalkınmasından sorumludur.',
      '5442 sayılı Kanun, 442 sayılı Kanun'
    ),
    q5442(9, 10, 'Orta',
      'Köy ihtiyar heyetinin adli ve idari görevleri arasında aşağıdakilerden hangisi yer alır?',
      [
        'Köydeki bazı uyuşmazlıkları uzlaştırmak, imece işlerini düzenlemek ve köy işlerine karar vermek',
        'İlçe mahkemelerinde hâkimlik yapmak',
        'Polis operasyonlarına liderlik etmek',
        'İthalat izinleri vermek',
        'Banka kredisi onaylamak'
      ],
      0,
      'İhtiyar heyeti köy işlerini karara bağlar ve uzlaştırma görevleri yapar.',
      '442 sayılı Köy Kanunu'
    ),
    q5442(9, 11, 'İleri',
      'Bir köyün başka bir köye bağlanması veya yeni köy kurulması hangi işlemle yapılır?',
      [
        'İçişleri Bakanlığının onayıyla',
        'Köy derneğinin tek başına kararıyla',
        'İl genel meclisi kararı ve valinin onayıyla',
        'Yalnızca muhtarın imzasıyla',
        'Muhtarlar derneği kararıyla'
      ],
      0,
      'Köy kurulması ve sınır değişiklikleri bakanlık onayıyla yürütülür.',
      '5442 sayılı Kanun m.2, Köy Kanunu'
    ),
    q5442(9, 12, 'Orta',
      'Köy korucuları (Güvenlik korucuları) ile kaymakam/vali arasındaki ilişki nasıldır?',
      [
        'Güvenlik korucuları mülki amirlerin (kaymakam ve valinin) emir ve denetimi altında kırsalda asayiş hizmeti görürler.',
        'Sadece köylülerin özel işlerini yaparlar.',
        'Askeri genelkurmay başkanlığına bağlıdırlar.',
        'Mülki amirlerin koruculara emir verme yetkisi yoktur.',
        'Koruculuk tamamen kaldırılmıştır.'
      ],
      0,
      'Güvenlik korucuları mülki idare amirlerinin gözetiminde görev yapar.',
      '5442 sayılı Kanun ve İlgili Kanun Hükümleri'
    ),
    q5442(9, 13, 'İleri',
      'Köy bütçesinin gelirleri nelerdir?',
      [
        'Salmalar, köy mallarının gelirleri, devlet yardımları, imece bedelleri ve bağışlar',
        'Gelir vergisi ve kurumlar vergisi',
        'Gümrük vergileri',
        'Borsa gelirleri',
        'Köy bütçesi yasaktır'
      ],
      0,
      'Köy bütçesi salma, imece, köy malları ve yardımlardan oluşur.',
      '442 sayılı Köy Kanunu'
    ),
    q5442(9, 14, 'Orta',
      'Köy muhtarının adli kolluk görevleri kapsamında adliyeye bildirim yükümlülüğü nedir?',
      [
        'Köyde işlenen suçları, ölüm ve doğum olaylarını zamanında kaymakamlığa ve ilgili mercilere bildirmek',
        'Suçluları kendi mahkemesinde yargılamak',
        'Hapishane işletmek',
        'Savcıya talimat vermek',
        'Mahkeme celbi dağıtmak'
      ],
      0,
      'Muhtar köydeki asayiş olaylarını ve nüfus hareketlerini bildirir.',
      '442 sayılı Köy Kanunu, 5442 sayılı Kanun'
    ),
    q5442(9, 15, 'İleri',
      'Köy derneğinin toplantı nisabı ve karar alma yeter sayısı nasıldır?',
      [
        'Köy seçmenlerinin salt çoğunluğuyla toplanır, katılanların çoğunluğuyla karar alır.',
        'Tek bir kişinin oyu yeterlidir.',
        'Vali onaylarsa karar alınır.',
        'Sadece muhtar karar verir.',
        'Toplantı yapılması yasaktır.'
      ],
      0,
      'Köy derneği köy seçmenlerinin katılımıyla toplanır.',
      '442 sayılı Köy Kanunu'
    ),
    q5442(9, 16, 'Orta',
      '5442 sayılı Kanun ile Köy Kanunu birlikte düşünüldüğünde Türkiye’nin idari kademelenmesi en alttan en üste nasıl sıralanır?',
      [
        'Köy -> Bucak -> İlçe -> İl -> Merkez (Bakanlıklar/Cumhurbaşkanlığı)',
        'İl -> İlçe -> Köy -> Merkez',
        'Merkez -> İl -> Köy',
        'Köy -> İl -> İlçe',
        'Sadece il ve ilçe vardır'
      ],
      0,
      'Geleneksel kademelenme: Köy, Bucak, İlçe, İl ve Merkez şeklindedir.',
      '5442 sayılı Kanun m.1'
    ),
    q5442(9, 17, 'İleri',
      'Köy ortak mallarının (mera, harman yeri vb.) özel mülkiyete geçirilmesi veya satılması mümkün müdür?',
      [
        'Hayır; köy ortak malları orta malı statüsündedir, özel mülkiyete konu olamaz ve satılamaz.',
        'Muhtar dilediği zaman satabilir.',
        'İl genel meclisi satabilir.',
        'Köylüler paylaşıp satabilir.',
        'Kaymakam açık artırmayla satar.'
      ],
      0,
      'Köy orta malları (mera, yaylak, harman yeri) tahsis amacı değiştirilemez ve satılamaz.',
      '442 sayılı Köy Kanunu, Medeni Kanun'
    ),
    q5442(9, 18, 'Orta',
      'Köy muhtarlarının sosyal güvenlik ve maaş statüsü nasıldır?',
      [
        'Devlet tarafından ödenen muhtar ödeneği (maaşı) ve SGK primlerinin devletçe karşılanması esastır.',
        'Hiçbir gelirleri yoktur, tamamen karşılıksız çalışırlar.',
        'Maaşlarını köy halkı toplar verir.',
        'Milletvekili maaşı alırlar.',
        'Belediye başkanı öder.'
      ],
      0,
      'Muhtarlara devlet bütçesinden ödenek verilir ve sigortaları karşılanır.',
      'İlgili Bütçe Kanunları ve Köy Kanunu'
    ),
    q5442(9, 19, 'İleri',
      'Köy Kanununa göre köyde “İmece” yapılmasının zorunlu tutulması hangi şartlara bağlıdır?',
      [
        'Köyün ortak işleri (yol, su, köprü yapımı) için ihtiyar heyeti kararı ve köy derneği onayıyla uygulanır.',
        'Her gün zorunludur.',
        'Sadece kaymakamın evi için yapılır.',
        'Zorunlu imece tamamen yasaktır.',
        'Yabancılar çalıştırılır.'
      ],
      0,
      'İmece ortak köy işlerinde karar alınarak uygulanır.',
      '442 sayılı Köy Kanunu'
    ),
    q5442(9, 20, 'İleri',
      '5442 sayılı İl İdaresi Kanunu ve Köy Kanunu bağlamında kırsal idarenin önemi nedir?',
      [
        'Devletin idari ve sosyal politikalarının en tabandaki köylere ulaşmasını, asayişin ve kalkınmanın sağlanmasını temin eder.',
        'Sadece tarım ticaretiyle ilgilidir.',
        'Kırsal idarenin hiçbir önemi kalmamıştır.',
        'Valinin yetkilerini sınırlamak için kurulmuştur.',
        'Köy okullarını kapatmakla görevlidir.'
      ],
      0,
      'Kırsal idare devletin tabana yayılmasının temel aracıdır.',
      '5442 sayılı Kanun, 442 sayılı Kanun'
    ),
  ],
};

export const PACK_10: AnayasaTestPack = {
  id: 'ilidaresi-5442-test-10',
  testNumber: 10,
  title: 'Test 10 · 5442 Sayılı Kanun Çeşitli ve Son Hükümler · Genel Sentez',
  articleRange: 'm. 40–66 (Çeşitli Hükümler ve Genel Tekrar)',
  focusSummary: 'Mülki idare amirlerinin görev ve yetkileri, genel emirler, yazışma usulleri ve 5442 sayılı Kanun genel sentezi.',
  durationMinutes: 25,
  questions: [
    q5442(10, 1, 'İleri',
      '5442 sayılı İl İdaresi Kanunu’nun çeşitli hükümlerine göre valilerin ve kaymakamların çıkardıkları “Genel Emirler” hangi makamın onayına veya denetimine tabidir?',
      [
        'Kanunlara aykırı olamaz ve ilgili merciler (İçişleri Bakanlığı / Danıştay denetimi) tarafından hukuka uygunluk denetimine tabi tutulur.',
        'Cumhurbaşkanı bizzat yazar.',
        'Yalnızca ilçe emniyet müdürü onaylar.',
        'Hiçbir denetime tabi değildir, mutlak yetkidir.',
        'Sadece köy muhtarları denetler.'
      ],
      0,
      'Valilerin çıkardığı genel emirler kanunlara uygun olmak zorundadır ve idari yargı denetimine tabidir.',
      '5442 sayılı Kanun m.11, m.66'
    ),
    q5442(10, 2, 'İleri',
      '5442 sayılı Kanun’a göre il ve ilçe idare şube başkanlarının yıllık çalışma raporlarını kime sunmaları gerekir?',
      [
        'Valiye ve kaymakama sunarlar; mülki amirler de bunları ilgili bakanlıklara ve İçişleri Bakanlığına bildirir.',
        'Doğrudan basına verirler.',
        'İl genel meclisinde oylatırlar.',
        'Mahalle muhtarlarına dağıtırlar.',
        'Rapor verme zorunlulukları yoktur.'
      ],
      0,
      'Şube başkanları faaliyet raporlarını mülki amire sunarlar.',
      '5442 sayılı Kanun'
    ),
    q5442(10, 3, 'Orta',
      '5442 sayılı Kanun’un yürürlük tarihi ve Türk idare tarihindeki yeri nasıldır?',
      [
        '1949 yılında kabul edilmiş olup cumhuriyet dönemi idari teşkilatının temel yapı taşını oluşturur.',
        '1982 Anayasası ile aynı gün çıkmıştır.',
        'Osmanlı İmparatorluğu döneminden kalmadır.',
        '2018 yılında ilk kez çıkarılmıştır.',
        'Sadece geçici bir kanundur.'
      ],
      0,
      '5442 sayılı Kanun 1949 yılında kabul edilen temel mülki idare kanunudur.',
      '5442 sayılı Kanun (Tarihçe)'
    ),
    q5442(10, 4, 'İleri',
      '5442 sayılı Kanun’da valilerin ve kaymakamların başka illere/ilçelere geçici görevlendirilmesi veya vekalet etmesi hangi makamın yetkisindedir?',
      [
        'İçişleri Bakanlığının onayıyla',
        'İl genel meclisi kararıyla',
        'Köy derneği kararıyla',
        'Muhtarların ortak dilekçesiyle',
        'Kendileri karar verir'
      ],
      0,
      'Geçici görevlendirmeler İçişleri Bakanlığı tasarrufundadır.',
      '5442 sayılı Kanun'
    ),
    q5442(10, 5, 'İleri',
      '5442 sayılı Kanun’a göre illerde ve ilçelerde bütçe dışı bağış veya yardım kabul edilmesi hangi kurallara tabidir?',
      [
        'Kanunların öngördüğü usuller ve valilik/kaymakamlık izniyle kabul edilir; kişisel menfaat için bağış alınamaz.',
        'Vali dilediği kadar bağış alıp kişisel harcayabilir.',
        'Bağış kabul etmek tamamen yasaktır.',
        'Sadece köylüler bağış toplayabilir.',
        'Belediye başkanı onaylarsa her bağış alınır.'
      ],
      0,
      'Kamu kurumlarına bağış kabulü kanuni usullere ve valilik iznine tabidir.',
      '5442 sayılı Kanun'
    ),
    q5442(10, 6, 'Orta',
      '5442 sayılı Kanun m.66 ve devamı hükümlerine göre valilerin emirlere uymayanlar hakkında uygulayabileceği idari yaptırımlar nelerdir?',
      [
        'Kanunların verdiği yetkiyle idari para cezası veya emre uymama nedeniyle ilgili kanuni yollara başvurma',
        'Doğrudan ölüm cezası verme',
        'Vatandaşları ülceden sürgün etme',
        'Tapularına el koyma',
        'Hiçbir yaptırım yetkisi yoktur'
      ],
      0,
      'Valiler genel emirlere ve kanunlara aykırı durumlarda kanuni yaptırımları uygular.',
      '5442 sayılı Kanun m.66'
    ),
    q5442(10, 7, 'İleri',
      '5442 sayılı Kanun’un bütünü dikkate alındığında “Merkezi İdare - Yerel Yönetim” dengesi açısından kanunun temel ağırlığı nerededir?',
      [
        'Merkezi idarenin taşrada güçlendirilmesi, vesayet denetiminin ve kamu düzeninin (idari kolluk) etkin şekilde sağlanması üzerindedir.',
        'Tamamen yerel özerklik ve federalizm üzerindedir.',
        'Belediyelerin merkezi idareyi denetlemesi üzerindedir.',
        'Köylerin bağımsız devlet kurması üzerindedir.',
        'Sadece ekonomik şirketlerin düzenlenmesi üzerindedir.'
      ],
      0,
      '5442 sayılı Kanun merkezi idarenin taşradaki gücünü ve valinin yetkilerini merkeze alır.',
      '5442 sayılı Kanun (Genel Değerlendirme)'
    ),
    q5442(10, 8, 'Orta',
      'Kaymakamlık sınavı hazırlığında 5442 sayılı İl İdaresi Kanunu’nun en çok sorulan başlıkları hangileridir?',
      [
        'Valinin yetkileri, yetki genişliği, il/ilçe idare kurulu, şube başkanları, kolluk amirliği ve mülki idare amirliği teminatı',
        'Sadece bucak müdürlüğünün tarihi',
        'Köy çobanlarının hakları',
        'Belediye otobüs saatleri',
        'İlçe kütüphanesinin kitap sayısı'
      ],
      0,
      'Sınavda vali, kaymakam, yetki genişliği ve kurullar en kritik konulardır.',
      'Kaymakamlık Sınav Formatı'
    ),
    q5442(10, 9, 'İleri',
      '5442 sayılı Kanun’a göre mülki idare amirlerinin çalışma mekânı olan Hükümet Konaklarının yönetimi ve güvenliği kime aittir?',
      [
        'Valilik ve kaymakamlık makamına, idari amirin gözetimindedir.',
        'Belediye zabıtasına',
        'Özel güvenlik şirketine',
        'Köy muhtarına',
        'Tapu müdürüne'
      ],
      0,
      'Hükümet konakları mülki idare amirliğinin doğrudan yönetimindedir.',
      '5442 sayılı Kanun'
    ),
    q5442(10, 10, 'Orta',
      '5442 sayılı Kanun’da “İl İdare Şube Başkanları” ile “İl Encümeni” arasındaki fark nedir?',
      [
        'Şube başkanları bakanlık il müdürleridir; encümen ise valinin başkanlığında karar/icra alan karma kuruldur.',
        'İkisi tamamen aynı heyettir.',
        'Encümen bakanlık şubesidir.',
        'Şube başkanları seçilmiş üyelerdir.',
        'Encümen sadece köyleri denetler.'
      ],
      0,
      'İl müdürleri ayrı birer daire amiridir; encümen ise kurul organıdır.',
      '5442 sayılı Kanun m.6, 5302 sayılı Kanun m.25'
    ),
    q5442(10, 11, 'İleri',
      '5442 sayılı Kanun’a göre iller arasında sınır uyuşmazlığı çıkarsa bu uyuşmazlık nasıl çözülür?',
      [
        'İçişleri Bakanlığının teklifi ve Cumhurbaşkanı kararıyla çözümlenir.',
        'İller birbirine savaş açar.',
        'İl genel meclisleri kura çeker.',
        'Muhtarlar oylama yapar.',
        'Mahalle esnafı karar verir'
      ],
      0,
      'Mülki sınır uyuşmazlıkları merkezi idarenin (Cumhurbaşkanının) kararıyla çözülür.',
      '5442 sayılı Kanun m.2'
    ),
    q5442(10, 12, 'Orta',
      '5442 sayılı Kanun’un 9. maddesindeki valinin gözetim yetkisi ile 125. maddedeki idari yargı denetimi nasıl bir ilişki içindedir?',
      [
        'Valinin idari gözetimi idari denetimdir; idari yargı denetimi ise mahkemelerce yapılan yargısal denetimdir; ikisi birbirinin tamamlayıcısıdır.',
        'Vali karar verirse yargı denetimi tamamen kalkar.',
        'Yargı kararlarını vali uygular.',
        'İkisi aynı şeydir.',
        'Vali hâkimleri görevden alabilir'
      ],
      0,
      'İdari gözetim idari denetimdir, yargı denetimi ise farklıdır.',
      '5442 sayılı Kanun, Anayasa m.125'
    ),
    q5442(10, 13, 'İleri',
      '5442 sayılı Kanun’da yer alan disiplin hükümleri ile 657 sayılı Kanun’daki disiplin hükümleri arasındaki ilişki nasıldır?',
      [
        '5442 sayılı Kanun mülki amirlere özel bazı görev ve yetkiler verir; genel memur disiplin işlemleri 657 sayılı Kanun çerçevesinde yürütülür.',
        '5442 sayılı Kanun 657’yi tamamen ilga etmiştir.',
        'Mülki amirler 657’ye tabi değildir.',
        'Disiplin cezalarını sadece muhtar verir.',
        'Memurlar disiplin cezası almaz.'
      ],
      0,
      'İki kanun uyum içinde uygulanır; 5442 mülki amirlik yetkilerini düzenler, 657 genel disiplindir.',
      '5442 sayılı Kanun, 657 sayılı Kanun'
    ),
    q5442(10, 14, 'Orta',
      '5442 sayılı Kanun’a göre valilerin il dışına çıkışlarında (seyahatlerinde) yerine kim vekalet eder ve kime bilgi verilir?',
      [
        'Vali yardımcısına bırakılır ve İçişleri Bakanlığına bilgi verilir.',
        'Belediye başkanına bırakılır.',
        'Kimseye haber verilmez.',
        'İlçe emniyet müdürü vali olur.',
        'Köy muhtarı vekalet eder'
      ],
      0,
      'Vali seyahatlerinde vali yardımcısına bırakır ve bakanlığa bildirir.',
      '5442 sayılı Kanun m.5'
    ),
    q5442(10, 15, 'İleri',
      '5442 sayılı İl İdaresi Kanunu’nun Kaymakamlık sınavındaki ağırlığı ve önemi nedir?',
      [
        'Alan bilgisi (İdare ve Teşkilat hukuku) sınavının omurgasını oluşturan, en çok soru gelen temel kanunların başında gelir.',
        'Sınavda hiç sorulmaz.',
        'Sadece mülakat aşamasında sorulur.',
        'İsteğe bağlı bir kanundur.',
        'Kaldırılmıştır.'
      ],
      0,
      '5442 sayılı Kanun Kaymakamlık yazılı sınavının en kritik mevzuatıdır.',
      'Kaymakamlık Sınav Kılavuzu'
    ),
    q5442(10, 16, 'Orta',
      '5442 sayılı Kanun’a göre mülki amirlerin resmi yazışmalarında uyması gereken temel gizlilik ve güvenlik kuralı nedir?',
      [
        'Devlet sırrı ve hizmete özel evrakın gizliliğine, resmi yazışma kurallarına kesinlikle riayet edilir.',
        'Bütün evrak sosyal medyada paylaşılır.',
        'Gizlilik kuralı yoktur.',
        'Sadece köylülere açık okunur.',
        'Yabancı devletlere doğrudan gönderilir'
      ],
      0,
      'Resmi yazışmalarda gizlilik ve gizlilik derecelerine uymak esastır.',
      'Resmi Yazışma Usulleri Yönetmeliği, 5442 sayılı Kanun'
    ),
    q5442(10, 17, 'İleri',
      '5442 sayılı Kanun’un ilçe ve bucak teşkilatını düzenleyen hükümleri ile günümüz kaymakamlık uygulamaları arasındaki bağ nasıldır?',
      [
        'Kaymakamlar ilçede 5442 sayılı Kanun’un verdiği yetkilerle hükümeti temsil eder ve idari kolluk/koordinasyon görevlerini yürütür.',
        'Uygulama tamamen kanunun dışındadır.',
        'Kaymakamlar sadece vali yardımcılığı yapar.',
        'Bucaklar kaymakamların başkentidir.',
        'Kanun artık basılmamaktadır.'
      ],
      0,
      'Kaymakamlar görevlerini doğrudan 5442 sayılı Kanun’a dayanarak icra eder.',
      '5442 sayılı Kanun bütünü'
    ),
    q5442(10, 18, 'Orta',
      '5442 sayılı Kanun’da yer alan “Geçici görevlendirme” ve “vekâlet” müesseseleri ne amaçla ihdas edilmiştir?',
      [
        'Kamu hizmetlerinin kesintiye uğramaması, boşalan veya izinli olan mülki amirlik kadrolarının doldurulması için',
        'Memurlara ceza vermek için',
        'Bütçeyi bitirmek için',
        'Seçim ertelemek için',
        'Köy yollarını kapatmak için'
      ],
      0,
      'Vekalet ve görevlendirme hizmetlerin aksamamasını sağlar.',
      '5442 sayılı Kanun'
    ),
    q5442(10, 19, 'İleri',
      '5442 sayılı İl İdaresi Kanunu’nun genel sistemi ve ruhu en doğru hangi cümleyle özetlenebilir?',
      [
        'Türkiye’de üniter devlet yapısının ve merkezi idare taşra teşkilatının hukuki iskeletini kuran, valiye ve kaymakama geniş icra ve kolluk yetkileri veren temel kanundur.',
        'Yerel yönetimlere tam özerklik veren federasyon kanunudur.',
        'Sadece dernekleri düzenleyen bir tüzüktür.',
        'Belediye bütçelerini denetleyen vergi kanunudur.',
        'Askeri darbe anayasasının parçasıdır.'
      ],
      0,
      '5442 sayılı Kanun üniter devletin ve taşra teşkilatının temel kanunudur.',
      '5442 sayılı Kanun'
    ),
    q5442(10, 20, 'İleri',
      'Kaymakamlık adaylığı ve meslek hayatınızda 5442 sayılı İl İdaresi Kanunu’nu bilmenin pratik değeri nedir?',
      [
        'İlde ve ilçede görev yaparken yetkilerinizi, sınırlarınızı, diğer kurumlarla olan ilişkilerinizi ve hukuki sorumluluklarınızı doğrudan belirleyen ana rehberinizdir.',
        'Sadece sınavı geçmek için ezberlenen gereksiz bir metindir.',
        'Mahkemede avukatlık yapmak için kullanılır.',
        'Sadece köylerde muhtar seçilmek için lazımdır.',
        'Ekonomi politikalarını belirler.'
      ],
      0,
      '5442 sayılı Kanun her mülki idare amirinin başucu kanunudur.',
      'Mülki İdare Amirliği Uygulaması'
    ),
  ],
};
