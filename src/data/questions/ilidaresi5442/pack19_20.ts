import { AnayasaTestPack } from '../../../types/exam';
import { q5442 } from './helpers';

export const PACK_19: AnayasaTestPack = {
  id: 'ilidaresi-5442-test-19',
  testNumber: 19,
  title: 'Test 19 · 5442 Sayılı Kanun · İleri Düzey Vaka ve Sentez I',
  articleRange: 'm. 1–66 (İleri Düzey Vaka Analizi)',
  focusSummary: 'Mülki idare amirliği uygulamaları, yetki çakışmaları, genel emirler ve idari kriz senaryoları üzerine akademik vaka soruları.',
  durationMinutes: 25,
  questions: [
    q5442(19, 1, 'İleri',
      'Bir ilde olağanüstü yağışlar sonucunda baraj kapaklarının taşma tehlikesi oluştuğunda ve belediye ile DSİ arasında yetki tartışması çıktığında, 5442 sayılı Kanun m.9 uyarınca müdahale etme ve talimat verme yetkisi kime aittir?',
      [
        'Vali, koordinasyon ve genel gözetim yetkisine dayanarak tüm birimlere emir verir ve acil tahliye/müdahale tedbirlerini bizzat uygulatır.',
        'Sadece DSİ genel müdürünün Ankara’dan onay vermesi beklenir.',
        'Belediye başkanı karar vermedikçe vali müdahale edemez.',
        'Valinin bu konuda yetkisi yoktur.',
        'Askeri komutan el koymalıdır.'
      ],
      0,
      'Vali kriz ve tehlike anlarında koordinasyon ve kolluk yetkisiyle doğrudan müdahale eder.',
      '5442 sayılı Kanun m.9, m.11'
    ),
    q5442(19, 2, 'İleri',
      'Bir ilçede kaymakamın, ilçede huzur ve sükunu bozduğu gerekçesiyle çıkardığı genel emre belediye başkanının “bu konu bizim belediye kanunundaki yetkimizdedir” diyerek uymaması durumunda idari hukuk açısından hangi ilke ve hiyerarşi uygulanır?',
      [
        'Kaymakamın idari kolluk ve mülki amirlik sıfatıyla kamu düzeni için çıkardığı genel emirler, kanuni sınırlar içinde geçerlidir ve yerel idareler bu emirlere uymakla yükümlüdür.',
        'Belediye başkanı kaymakama emir verebilir.',
        'Kaymakamın genel emir çıkarma yetkisi yoktur.',
        'Belediye başkanı her zaman kaymakamdan üstündür.',
        'Kura çekilerek çözülür.'
      ],
      0,
      'Mülki amirin idari kolluk yetkisi kamu düzeni alanında belediye yetkilerini aşan genel düzenleyici işlemleri kapsar.',
      '5442 sayılı Kanun m.31'
    ),
    q5442(19, 3, 'İleri',
      '5442 sayılı Kanun’a göre bir ilde bakanlık il müdürünün (şube başkanının) valinin hukuka aykırı açık talimatını yerine getirmemesi durumunda mülki amir hangi yasal yola başvurabilir?',
      [
        'Vali, şube başkanını disipline sevk edebilir, görevden uzaklaştırabilir veya ilgili bakanlığa derhal görevden alınmasını teklif edebilir.',
        'Şube başkanını doğrudan hapse atar.',
        'Hiçbir şey yapamaz, bakanlığa bağlıdır.',
        'Şube başkanını halkoylamasıyla görevden alır.',
        'Müdürün maaşını kendi cebinden öder.'
      ],
      0,
      'Vali ildeki şube başkanlarının üst amiri olarak disiplin ve görevden uzaklaştırma yetkilerine sahiptir.',
      '5442 sayılı Kanun m.9, 657 sayılı Kanun'
    ),
    q5442(19, 4, 'İleri',
      'Bir ilçede kaymakamın, mülki idare bölümleri içinde yer alan bir köyde salgın hastalık nedeniyle karantina kararı alması ve köye giriş çıkışları kapatması hangi kanuni yetkiye dayanır?',
      [
        '5442 sayılı Kanun m.31 ve Umumi Hıfzıssıhha Kanunu hükümleri gereğince idari kolluk ve sağlık tedbiri olarak',
        'Sadece Sağlık Bakanının imzasıyla',
        'Köy muhtarının yazılı izniyle',
        'Kaymakam karantina koyamaz',
        'Mahkeme kararı şarttır'
      ],
      0,
      'Mülki amirler salgın ve sağlık krizlerinde karantina ve giriş-çıkış yasakları koyabilir.',
      '1593 sayılı Hıfzıssıhha Kanunu, 5442 sayılı Kanun'
    ),
    q5442(19, 5, 'İleri',
      '5442 sayılı Kanun’un il genel meclisi ve vali arasındaki bütçe/harcama uyuşmazlıklarında valinin meclis kararını iade etmesi (veto etmesi) sonrasında meclis ısrar ederse vali ne yapar?',
      [
        'Kararı idari yargıya (idare mahkemesine) taşır.',
        'Meclisi doğrudan fesheder.',
        'Meclis üyelerini tutuklar.',
        'Bütçeyi tek başına yayımlar.',
        'Hiçbir şey yapamaz.'
      ],
      0,
      'Meclis ısrarında Vali idari yargı yoluna başvurur.',
      '5302 sayılı Kanun m.23'
    ),
    q5442(19, 6, 'İleri',
      'Bir ilde valinin, kaçak yapılaşma veya imara aykırılıkların kamu düzenini ve can güvenliğini tehdit ettiği gerekçesiyle belediyeye talimat vererek yıkım yapılmasını istemesi ve belediyenin gecikmesi durumunda valinin 5442 sayılı Kanun kapsamındaki yetkisi nedir?',
      [
        'Vali, yetki genişliği ve idari kolluk/koordinasyon yetkisine dayanarak doğrudan özel idare veya valilik imkânlarıyla tedbir alabilir veya belediyeye mühlet verip renen icra edebilir.',
        'Vali hiçbir şekilde belediye işine karışamaz.',
        'Belediye başkanı valiyi tutuklatabilir.',
        'Yıkım yetkisi sadece mahkemededir.',
        'Vali binayı satın alır.'
      ],
      0,
      'Kamu düzeni ve can güvenliği tehlikede olduğunda valinin idari kollukla müdahale yetkisi vardır.',
      '5442 sayılı Kanun m.9, m.11'
    ),
    q5442(19, 7, 'İleri',
      'Bir kaymakamın ilçe sınırları içinde kaçak maden ocaklarının can güvenliğini tehdit ettiğini tespiti halinde, 5442 sayılı Kanun m.31 uyarınca alacağı acil önlem nedir?',
      [
        'Madencilik faaliyetini derhal durdurmak, ocağı mühürlemek ve durumu valiliğe/maden ve petrol işleri genel müdürlüğüne bildirmek',
        'Maden ocağını devretmek',
        'Ocağı köylülere vermek',
        'Kaymakamın madenlerde yetkisi yoktur',
        'Ocağı bizzat işletmek'
      ],
      0,
      'Can güvenliği ve kamu düzeni açısından kaçak ve tehlikeli tesisler kaymakamlıkça mühürlenir.',
      '5442 sayılı Kanun m.31'
    ),
    q5442(19, 8, 'İleri',
      '5442 sayılı Kanun’a göre vali il genelinde yabancı uyruklu kişilerin belirli bölgelere girişini yasaklarsa, bu karar hangi hukuki denetime tabidir?',
      [
        'İdari yargı denetimine (idare mahkemesinde iptal davasına) tabidir.',
        'Hiçbir denetime tabi değildir, mutlak karardır.',
        'Sadece Anayasa Mahkemesinde görüşülür.',
        'Uluslararası Lahey Adalet Divanı onaylar.',
        'Köy muhtarı onaylar.'
      ],
      0,
      'Valinin tüm idari işlemleri ve yasakları idari yargı denetimine tabidir.',
      'Anayasa m.125, 5442 sayılı Kanun'
    ),
    q5442(19, 9, 'İleri',
      'Bir ilçede muhtarın suç işlediği iddiasıyla kaymakam tarafından yürütülen süreçte, muhtarın görevden uzaklaştırılması hangi merciin onayıyla yapılır?',
      [
        'İçişleri Bakanlığı (veya valilik makamının teklifi üzerine ilgili merci)',
        'Kaymakam tek başına kesin karar verir',
        'İlçe meclisi oylar',
        'Köy derneği karar verir',
        'Muhtar görevden alınamaz'
      ],
      0,
      'Muhtarların görevden uzaklaştırılması kanuni usuller ve bakanlık/valilik onayıyla olur.',
      '442 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(19, 10, 'İleri',
      '5442 sayılı Kanun’un mülki amirleri koruyan “mülki idare amirliği teminatı” kavramı bir kaymakamın hukuka aykırı siyasi bir baskıya direnmesinde nasıl bir güvence sağlar?',
      [
        'Kaymakamın kanun dışı emirleri uygulamama direncini destekler ve keyfi olarak meslekten atılmasını önleyen yasal güvenceler sunar.',
        'Kaymakama silah kullanma yetkisi verir.',
        'Siyasi parti kurmasını sağlar.',
        'Kaymakamı milletvekili yapar.',
        'Güvence sağlamaz'
      ],
      0,
      'Teminat, mülki amirin hukuka bağlı kalmasını ve siyasi baskılara direnmesini güvenceye alır.',
      '5442 sayılı Kanun ve İdare Hukuku'
    ),
    q5442(19, 11, 'İleri',
      'Bir ilde valinin emrindeki kolluk kuvvetlerinin (polis ve jandarma) ortak bir operasyonda yetki çatışması yaşaması durumunda sorunu çözecek tek mülki amir kimdir?',
      [
        'Vali',
        'İl Emniyet Müdürü',
        'İl Jandarma Komutanı',
        'Cumhuriyet Başsavcısı',
        'İçişleri Bakanı'
      ],
      0,
      'Vali ildeki tüm kolluk kuvvetlerinin baş amiri olarak yetki çatışmalarını çözer.',
      '5442 sayılı Kanun m.11'
    ),
    q5442(19, 12, 'İleri',
      '5442 sayılı Kanun’a göre mülki amirin il/ilçede derneklerin genel kurul toplantılarını erteleme veya durdurma yetkisi hangi durumda doğar?',
      [
        'Millî güvenlik, kamu düzeni, suç işlenmesinin önlenmesi veya genel ahlakın korunması amacıyla gecikmesinde sakınca hallerde',
        'Vali dilediği derneği kapatabilir',
        'Dernekler asla kapatılamaz',
        'Sadece mahkeme kapatabilir',
        'Muhtar karar verir'
      ],
      0,
      'Kamu düzeni ve milli güvenlik gerekçesiyle dernek faaliyetleri ertelenebilir.',
      '5253 sayılı Dernekler Kanunu, 5442 sayılı Kanun'
    ),
    q5442(19, 13, 'İleri',
      'Bir kaymakamın ilçede görevli bir devlet hastanesi başhekiminin halka kötü muamele yaptığı ve kamu hizmetini aksattığını tespiti halinde 5442 sayılı Kanun m.31 ve 657 sayılı Kanun uyarınca yapacağı ilk idari işlem nedir?',
      [
        'Hakkında derhal disiplin soruşturması açmak, savunmasını almak ve gerekirse valiliğe görevden uzaklaştırma teklifinde bulunmak',
        'Başhekimin hastanesini yıkmak',
        'Başhekimle kavga etmek',
        'Hiçbir şey yapamaz, sağlık bakanına bağlıdır',
        'Doktoru hapse atatmak'
      ],
      0,
      'Kaymakam ilçe şube başkanı olan başhekim hakkında soruşturma açabilir ve uzaklaştırma teklif eder.',
      '5442 sayılı Kanun, 657 sayılı Kanun'
    ),
    q5442(19, 14, 'İleri',
      '5442 sayılı Kanun’a göre valinin il genelinde kaçak akaryakıt, kaçak sigara veya kaçak mal ticaretiyle mücadelede aldığı kolluk tedbirleri hangi amaca yöneliktir?',
      [
        'Hem haksız rekabeti ve vergi kaybını önlemek hem de kamu düzeni ve güvenliğini sağlamak',
        'Sadece ticaret odasına para kazandırmak',
        'Yabancı devletleri memnun etmek',
        'Bu tür suçlarla valilik ilgilenmez',
        'Sadece belediye zabıtası bakar'
      ],
      0,
      'Vali kaçakçılıkla mücadelede idari ve kolluk tedbirlerini koordine eder.',
      '5442 sayılı Kanun m.11'
    ),
    q5442(19, 15, 'İleri',
      `Bir ilçede kaymakamın, mülki idare amiri sıfatıyla ilçe sınırları içindeki mer'a, yaylak ve kışlakların hukuka aykırı işgallerine karşı 5442 m.31 ve Mera Kanunu gereği alacağı tedbir nedir?`,
      [
        'İşgalleri derhal önlemek, tecavüzleri men etmek ve mer’aları hak sahiplerine korumak',
        'Mer’aları parsellerleyip satmak',
        'İşgallere göz yumulması',
        'Mera kanunu kaymakamı bağlamaz',
        'Belediyeye devretmek'
      ],
      0,
      'Kaymakam mülki amir olarak mer’a ve yaylak işgallerini men etmekle yükümlüdür.',
      '4342 sayılı Mera Kanunu, 5442 sayılı Kanun'
    ),
    q5442(19, 16, 'İleri',
      '5442 sayılı Kanun’un bütünü ve idare hukuku ilkeleri çerçevesinde “valilik” müessesesi ile “bakanlıklar” arasındaki ilişki en doğru nasıl tanımlanır?',
      [
        'Vali, her bakanlığın ildeki taşra teşkilatının baş amiri ve koordinatörüdür; bakanlık talimatları vali kanalıyla ve mevzuata uygun şekilde uygulanır.',
        'Vali bakanlıklardan tamamen bağımsız bir kraldır.',
        'Bakanlıklar valiye emir veremez.',
        'Vali sadece içişleri bakanına bağlıdır, diğer bakanlıklarla ilgisi yoktur.',
        'Vali bakanların yardımcısıdır.'
      ],
      0,
      'Vali tüm bakanlıkların ildeki koordinatör ve idari amiridir.',
      '5442 sayılı Kanun m.3, m.9'
    ),
    q5442(19, 17, 'İleri',
      'Bir ilde valinin, çevre kirliliğine yol açan ve halk sağlığını tehdit eden bir sanayi tesisinin faaliyetini durdurma yetkisi hangi kanuni dayanakla açıklanır?',
      [
        '5442 sayılı Kanun m.11 (kamu sağlığı ve düzeni) ve Çevre Kanunu hükümleri uyarınca idari kolluk tedbiri olarak',
        'Sadece çevre bakanı durdurabilir, vali durduramaz',
        'Valinin fabrikaları kapatma yetkisi yoktur',
        'Fabrikayı vatandaşlar kapatabilir',
        'Mahkeme kararı olmadan hiçbir tesis 1 saat bile durdurulamaz'
      ],
      0,
      'Kamu sağlığı ve çevre krizlerinde mülki amirler idari kollukla tesis durdurma yetkisine sahiptir.',
      '2872 sayılı Çevre Kanunu, 5442 sayılı Kanun'
    ),
    q5442(19, 18, 'İleri',
      '5442 sayılı Kanun’a göre mülki amirlerin yazışma ve işlemlerinde “ivedilik” (acele) kaydı bulunan evrakta izledikleri usul nedir?',
      [
        'Evrak öncelikli olarak işleme konulur, ilgili birimlere derhal havale edilir ve sonuçlandırılması bizzat takip edilir.',
        'Evrak çöp kutusuna atılır.',
        '1 yıl sonra okunur.',
        'Sadece postayla gönderilir.',
        'İvedilik kaydı hukuki değildir.'
      ],
      0,
      'İvedili evraklar mülki amirlikçe öncelikle ve bizzat takip edilir.',
      '5442 sayılı Kanun ve Yazışma Usulleri'
    ),
    q5442(19, 19, 'İleri',
      '5442 sayılı İl İdaresi Kanunu’nun ruhu ve işleyişi bütünüyle incelendiğinde, Türkiye’nin idari rejimindeki yeri nedir?',
      [
        'Üniter devletin, merkezden yönetimin ve taşra teşkilatının omurgasını oluşturan, mülki amirlere geniş kolluk ve koordinasyon yetkileri veren temel kanundur.',
        'Yerel yönetimleri federasyona dönüştüren kanundur.',
        'Sadece köy muhtarlarını düzenleyen tüzüktür.',
        'Vergi toplama genelgesidir.',
        'Geçici bir savaş kanunudur.'
      ],
      0,
      '5442 sayılı Kanun üniter devlet ve taşra teşkilatının anayasası niteliğindedir.',
      '5442 sayılı Kanun bütünü'
    ),
    q5442(19, 20, 'İleri',
      'Kaymakamlık sınavı adayları için 5442 sayılı İl İdaresi Kanunu’nu vaka temelli çalışmanın sağlayacağı en üst düzey kazanım nedir?',
      [
        'Kanun maddelerinin ezberlenmesinin ötesinde, pratikte karşılaşılabilecek idari krizleri, yetki çatışmalarını ve kolluk olaylarını hukuki normlar çerçevesinde doğru çözebilme yeteneği kazanmak',
        'Sadece sınavı kazanıp kanunu unutmak',
        'Sadece köy yollarını onarmak',
        'Vali yardımcısı olmak',
        'Hukuku ihlal etmek'
      ],
      0,
      'Vaka temelli çalışma kaymakamlık sınavında ve meslekte fark yaratır.',
      'Kaymakamlık Sınav Stratejisi'
    ),
  ],
};

export const PACK_20: AnayasaTestPack = {
  id: 'ilidaresi-5442-test-20',
  testNumber: 20,
  title: 'Test 20 · 5442 Sayılı Kanun Kapsamlı Sentez ve Final Sınavı',
  articleRange: 'm. 1–66 (Final Sentez ve Genel Tekrar)',
  focusSummary: '5442 sayılı Kanun’un tüm maddelerini, valiyi, kaymakamı, kurulları, kolluğu, teftişi ve köyleri kapsayan en üst düzey akademik final testi.',
  durationMinutes: 25,
  questions: [
    q5442(20, 1, 'İleri',
      '5442 sayılı İl İdaresi Kanunu’na göre Türkiye’nin merkezi idare kuruluşu bakımından ilk ve en temel mülki kademelenmesi hangisidir?',
      [
        'İller, ilçeler, bucaklar ve köyler',
        'Eyaletler ve sancaklar',
        'Büyükşehirler ve beldeler',
        'Bölgeler ve iller',
        'Valilikler ve kaymakamlıklar'
      ],
      0,
      'Kanun m.1 uyarınca mülki kademelenme il, ilçe, bucak ve köydür.',
      '5442 sayılı Kanun m.1'
    ),
    q5442(20, 2, 'İleri',
      'Yetki genişliği (déconcentration) ilkesi idare hukukunda hangi makama ve hangi coğrafi kademede tanınmıştır?',
      [
        'Yalnızca il basamağında Valiye tanınmıştır.',
        'İlçe basamağında kaymakama tanınmıştır.',
        'Mahalli idare başkanlarına tanınmıştır.',
        'Köy muhtarlarına tanınmıştır.',
        'Tüm memurlara tanınmıştır.'
      ],
      0,
      'Yetki genişliği ilkesi sadece il düzeyinde valiye tanınmıştır.',
      '5442 sayılı Kanun m.2'
    ),
    q5442(20, 3, 'Orta',
      'Valinin ildeki “hükümet temsilcisi” ve “idari amir” sıfatlarının hukuki kaynağı nedir?',
      [
        '5442 sayılı Kanun’un 3. maddesi',
        'Belediye Kanunu m.10',
        'Köy Kanunu m.2',
        'Ticaret Kanunu m.5',
        'Anayasa m.1'
      ],
      0,
      'Valinin bu temel sıfatları 5442 sayılı Kanun m.3’te düzenlenmiştir.',
      '5442 sayılı Kanun m.3'
    ),
    q5442(20, 4, 'İleri',
      '5442 sayılı Kanun’a göre İl İdare Kurulunun tabii başkanı ve üyeleri kimlerdir?',
      [
        'Başkan Vali; üyeler ise hukuk işleri müdürü, defterdar ve ilgili bakanlık il müdürleridir.',
        'Başkan Belediye Başkanı; üyeler meclis üyeleridir.',
        'Başkan Başsavcı; üyeler hâkimlerdir.',
        'Başkan Muhtar; üyeler köylülerdir.',
        'Başkan yoktur.'
      ],
      0,
      'İl İdare Kurulu vali başkanlığında il müdürlerinden oluşur.',
      '5442 sayılı Kanun m.7'
    ),
    q5442(20, 5, 'İleri',
      'Kaymakamın ilçedeki statüsü 5442 sayılı Kanun m.27 uyarınca nasıl tanımlanmıştır?',
      [
        'İlçenin genel idaresi kaymakama aittir; kaymakam valinin gözetimi altında hükümetin temsilcisi ve ilçe idaresinin başıdır.',
        'İlçenin belediye başkanıdır.',
        'İlçe meclisi tarafından seçilir.',
        'İlçe başsavcısının yardımcısıdır.',
        'İlçede yetki genişliği kullanır.'
      ],
      0,
      'Kaymakam ilçe genel idaresinin başı ve hükümetin temsilcisidir.',
      '5442 sayılı Kanun m.27'
    ),
    q5442(20, 6, 'Orta',
      'İlçe İdare Kurulunun başkanı kimdir?',
      [
        'Kaymakam',
        'Belediye Başkanı',
        'İlçe Emniyet Müdürü',
        'Malmüdürü',
        'Yazı İşleri Müdürü'
      ],
      0,
      'İlçe İdare Kuruluna kaymakam başkanlık eder.',
      '5442 sayılı Kanun m.35'
    ),
    q5442(20, 7, 'İleri',
      'Valilerin ve kaymakamların genel emir çıkarma yetkileri (m.11 ve m.31) hangi idari kolluk fonksiyonuna dayanır?',
      [
        'Önleyici (kamu düzenini ve güvenliğini korumaya yönelik) idari kolluk fonksiyonuna',
        'Bastırıcı (suçluları cezalandıran) adli kolluk fonksiyonuna',
        'Askeri harekât fonksiyonuna',
        'Ticari işletme fonksiyonuna',
        'Vergi toplama fonksiyonuna'
      ],
      0,
      'Genel emirler önleyici idari kolluk yetkisinin ürünüdür.',
      '5442 sayılı Kanun m.11, m.31'
    ),
    q5442(20, 8, 'Orta',
      '5442 sayılı Kanun’da Bucak biriminin günümüzdeki pratik işleyişi nasıldır?',
      [
        'Kanuni metinde yer almakla birlikte pratikte uygulanmayan işlevsiz birimdir.',
        'En aktif mülki birimdir.',
        'İlçelerin üstündedir.',
        'Belediyeler bucaktır.',
        'Kaldırılması anayasayla yasaktır.'
      ],
      0,
      'Bucaklar kanunda durur ancak pratikte uygulanmaz.',
      '5442 sayılı Kanun m.12'
    ),
    q5442(20, 9, 'İleri',
      'Köy muhtarları ile mülki amirler (kaymakam/vali) arasındaki idari ilişki türü nedir?',
      [
        'İdari vesayet ve gözetim ilişkisi',
        'Hiyerarşik emir-komuta ilişkisi',
        'Sözleşmesel ortaklık',
        'Bağımsızlık ilişkisi',
        'Seçim ilişkisi'
      ],
      0,
      'Köy muhtarları ile mülki amirler arasında idari vesayet denetimi vardır.',
      '442 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(20, 10, 'Orta',
      'Mülki amirlerin memur soruşturmalarında yetkili merci olmasını düzenleyen temel kanun hangisidir?',
      [
        '4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun',
        'İş Kanunu',
        'Türk Ticaret Kanunu',
        'Dernekler Kanunu',
        'Belediye Kanunu'
      ],
      0,
      'Memur soruşturmaları 4483 sayılı Kanun’a tabidir.',
      '4483 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(20, 11, 'İleri',
      '5442 sayılı Kanun’a göre il idare şube başkanlarının (müdürlerin) yazışmalarında uyması gereken temel kural nedir?',
      [
        'Valilik kanalı kuralı (yazışmaların vali denetiminden geçmesi)',
        'Doğrudan başbakana yazma serbestisi',
        'Yazışma yapmama hakkı',
        'Sadece belediyeyle yazışma',
        'Yurtdışına doğrudan rapor yazma'
      ],
      0,
      'Valilik kanalı kuralı esastır.',
      '5442 sayılı Kanun m.9, m.10'
    ),
    q5442(20, 12, 'Orta',
      '5442 sayılı Kanun’a göre bir ilin merkezinin başka bir ilçeye nakledilmesi hangi işlemle yapılır?',
      [
        'Kanunla',
        'Vali onayıyla',
        'Belediye encümeniyle',
        'Muhtarlar derneğiyle',
        'Danıştay kararıyla'
      ],
      0,
      'İl merkezlerinin nakli kanunla yapılır.',
      '5442 sayılı Kanun m.2'
    ),
    q5442(20, 13, 'İleri',
      'Mülki idare amirliği teminatının hukuk devletindeki asıl güvence amacı nedir?',
      [
        'Vali ve kaymakamların siyasi baskılardan ve keyfilikten uzak olarak tarafsız ve kamu yararına hizmet etmelerini sağlamak',
        'Mülki amirleri yargıdan tamamen bağışık kılmak',
        'Maaşlarını sınırsız artırmak',
        'Seçimleri ertelemek',
        'Belediyeleri kapatmak'
      ],
      0,
      'Teminat mülki amirin tarafsızlığını ve hukuka bağlılığını korur.',
      '5442 sayılı Kanun ve İdare Hukuku'
    ),
    q5442(20, 14, 'Orta',
      '5442 sayılı Kanun’a göre valinin ildeki diğer kamu kurumlarını gözetim yetkisinin istisnaları hangileridir?',
      [
        'Adli yargı organları ve askeri makamlar (özel kanunları saklı)',
        'Milli eğitim müdürlüğü',
        'Sağlık müdürlüğü',
        'Defterdarlık',
        'Tarım il müdürlüğü'
      ],
      0,
      'Adli ve askeri makamlar valinin gözetiminde kanuni istisnalara tabidir.',
      '5442 sayılı Kanun m.9'
    ),
    q5442(20, 15, 'İleri',
      'Afet ve kriz durumlarında mülki amirlerin (vali ve kaymakamların) yetkileri 5442 ve 7269 sayılı kanunlar kapsamında neyi ifade eder?',
      [
        'Kriz anında tüm kamu ve özel imkânları seferber ederek can ve mal güvenliğini sağlayan en üst kriz koordinatörlüğü',
        'Sadece rapor yazma görevi',
        'Tatil yapma hakkı',
        'Belediyelere karışmama kuralı',
        'Hiçbir yetkinin olmaması'
      ],
      0,
      'Mülki amirler afet ve kriz yönetiminin baş sorumlusudur.',
      '7269 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(20, 16, 'Orta',
      '5442 sayılı Kanun’a göre vali mazereti sebebiyle il dışına çıktığında yerine kim vekalet eder?',
      [
        'Vali yardımcısı',
        'Belediye başkanı',
        'İl emniyet müdürü',
        'İl genel meclisi başkanı',
        'Köy muhtarı'
      ],
      0,
      'Valiye vali yardımcısı vekalet eder.',
      '5442 sayılı Kanun m.5'
    ),
    q5442(20, 17, 'İleri',
      'Mülki idare amirlerinin çalışma esasları ve disiplin amirlikleri bütünüyle neyi temsil eder?',
      [
        'Devletin idari hiyerarşisini, memur disiplinini ve kamu hizmetlerinin kesintisiz yürütülmesini',
        'Keyfi yönetim rejimini',
        'Yerel federasyonu',
        'Özel şirket yönetimini',
        'Siyasi partilerin yapılanmasını'
      ],
      0,
      'Çalışma esasları hiyerarşiyi ve hizmet sürekliliğini temsil eder.',
      '5442 sayılı Kanun, 657 sayılı Kanun'
    ),
    q5442(20, 18, 'Orta',
      '5442 sayılı Kanun’a göre mülki amirlerin resmi mühür ve yazıışma kurallarındaki sorumluluğu nedir?',
      [
        'Kanuna uygun resmi mühür kullanmak ve yazışma kurallarına riayet etmek',
        'İstediği mührü kullanmak',
        'Yazışmaları sözlü yapmak',
        'Mühür kullanmamak',
        'Yabancı dilde yazışmak'
      ],
      0,
      'Resmi mühür ve yazışma kurallarına uyulması zorunludur.',
      '5442 sayılı Kanun'
    ),
    q5442(20, 19, 'İleri',
      '5442 sayılı İl İdaresi Kanunu’nun genel sistemi ve ruhu bütünüyle neyi kurar?',
      [
        'Türkiye’nin üniter devlet yapısının, merkezden yönetimin ve taşra teşkilatının temel hukuki iskeletini',
        'Federal devlet sistemini',
        'Köy dernekleri birliğini',
        'Vergi muafiyeti rejimini',
        'Geçici bir savaş tüzüğünü'
      ],
      0,
      '5442 sayılı Kanun üniter devletin ve taşra teşkilatının temelidir.',
      '5442 sayılı Kanun bütünü'
    ),
    q5442(20, 20, 'İleri',
      'Kaymakamlık sınavı hazırlığında 5442 sayılı İl İdaresi Kanunu’nu tamamlarken bir adayın sahip olması gereken nihai bakış açısı nedir?',
      [
        'Kanunun tüm maddelerini vali, kaymakam, kurullar ve kolluk ekseninde sentezleyerek devletin idari tecrübesini ve hukukun üstünlüğünü benimsemiş bir mülki idare amiri vizyonuna sahip olmak',
        'Sadece sınavı geçip kanunu unutmak',
        'Bucak müdürü olmak',
        'Köy işleriyle sınırlı kalmak',
        'Hukuku ihlal etmek'
      ],
      0,
      'Nihai vizyon hukukun üstünlüğünü ve devlet tecrübesini mülki amirlik bilinciyle kuşanmaktır.',
      '5442 sayılı Kanun ve Mülki İdare Vizyonu'
    ),
  ],
};
