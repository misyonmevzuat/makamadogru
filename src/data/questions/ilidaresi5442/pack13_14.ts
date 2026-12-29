import { AnayasaTestPack } from '../../../types/exam';
import { q5442 } from './helpers';

export const PACK_13: AnayasaTestPack = {
  id: 'ilidaresi-5442-test-13',
  testNumber: 13,
  title: 'Test 13 · Afet, Acil Durum ve Kriz Yönetiminde Mülki İdare Amiri',
  articleRange: 'm. 11, 31 ve Afet Mevzuatı',
  focusSummary: 'AFAD koordinasyonu, il afet ve acil durum müdürlüğü, valinin kriz merkezi başkanlığı, zorunlu tahliye ve afet tedbirleri.',
  durationMinutes: 25,
  questions: [
    q5442(13, 1, 'İleri',
      '5442 sayılı Kanun ve ilgili afet yönetimi mevzuatına göre (7269 sayılı Kanun ve AFAD teşkilat kanunu) ilde afet ve acil durum yönetiminin başı kimdir?',
      [
        'Vali; il afet ve acil durum koordinasyon kurulunun ve kriz merkezinin başkanıdır.',
        'Belediye başkanı',
        'İl Emniyet Müdürü',
        'Kızılay şube başkanı',
        'Devlet Su İşleri bölge müdürü',
      ],
      0,
      'Vali ilde afet ve acil durum yönetiminin tek mülki amir ve yöneticisidir.',
      '7269 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(13, 2, 'İleri',
      'Bir il veya ilçede büyük bir deprem, sel veya felaket meydana geldiğinde valinin veya kaymakamın acil tedbir alma ve kaynak aktarma yetkisi nedir?',
      [
        'Ödenek ve ihale usullerine takılmaksızın acil arama-kurtarma, barınma ve gıda ihtiyaçları için valilik/kaymakamlık bütçesinden ve fonlardan acil harcama yapabilir.',
        'Ankara’dan onay gelene kadar hiçbir harcama yapamaz.',
        'Sadece belediye meclisini toplamak zorundadır.',
        'Askeri birliklerin onayını almak zorundadır.',
        'Yetkisi yoktur.'
      ],
      0,
      'Afet durumlarında mülki amirler ivedi harcama ve tedbir alma yetkisine sahiptir.',
      '7269 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(13, 3, 'Orta',
      'İl Afet ve Acil Durum Müdürlüğü (AFAD) hangi makamın emrinde ve denetiminde görev yapar?',
      [
        'Doğrudan Valinin emrinde ve denetiminde',
        'Belediye başkanının denetiminde',
        'Köy muhtarlığına bağlı',
        'Bağımsız bir mahalli idare',
        'Adliyeye bağlı'
      ],
      0,
      'İl AFAD müdürlüğü valinin emir ve denetimi altındadır.',
      '5902 sayılı AFAD Kanunu, 5442 sayılı Kanun'
    ),
    q5442(13, 4, 'İleri',
      'Valinin afet bölgelerinde vatandaşların zorunlu tahliyesi, binaların yıkılması veya el konulması (mülkiyet kısıtlamaları) konusundaki yetkisi hangi kanuni temele dayanır?',
      [
        '5442 sayılı Kanun, 7269 sayılı Kanun ve 2935 sayılı OHAL Kanunu hükümleri çerçevesinde',
        'Yalnızca Medeni Kanun hükümlerine göre',
        'Mahkeme kararı olmadan hiçbir işlem yapılamaz',
        'Belediye encümeni kararı şarttır',
        'Yetkisi yoktur'
      ],
      0,
      'Afet ve acil durumlarda can güvenliği için mülki amirler tahliye ve el koyma tedbirleri alabilir.',
      '7269 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(13, 5, 'İleri',
      'İlçede meydana gelen bir afet durumunda kaymakamın yetkisi ve vali ile olan koordinasyonu nasıldır?',
      [
        'Kaymakam ilçedeki tüm müdahaleleri yönetir ve durumu derhal valiliğe bildirerek valilik koordinasyonunda süreci yürütür.',
        'Valiye haber vermeden valilik bütçesinden para kullanamaz.',
        'Kaymakamın afetlerde yetkisi yoktur.',
        'Sadece belediye başkanı yetkilidir.',
        'Askeri makamlara devredilir.'
      ],
      0,
      'Kaymakam ilçede ilk müdahaleyi yönetir ve valiyle tam koordinasyon sağlar.',
      '5442 sayılı Kanun, 7269 sayılı Kanun'
    ),
    q5442(13, 6, 'Orta',
      'Kriz merkezi (İl Kriz Merkezi) hangi durumlarda valilik bünyesinde faaliyete geçirilir?',
      [
        'Büyük çaplı afetler, salgınlar, terör olayları veya kamu düzenini sarsan olağanüstü durumlarda',
        'Her pazartesi sabahı rutin olarak',
        'Yalnızca yeni yıl kutlamalarında',
        'Seçim günlerinde zorunludur',
        'Kriz merkezi kanunda yoktur'
      ],
      0,
      'İl Kriz Merkezi olağanüstü durumlarda valilikçe aktive edilir.',
      '5442 sayılı Kanun ve İlgili Yönerge'
    ),
    q5442(13, 7, 'İleri',
      'Afet ve acil durumlarda valinin diğer illerden veya merkezden takviye arama-kurtarma ekibi veya araç isteme yetkisi nedir?',
      [
        'Doğrudan ilgili bakanlıklar (İçişleri Bakanlığı / AFAD) ve komşu valiliklerle koordine ederek takviye talep edebilir.',
        'Komşu illerden yardım isteyemez, her il kendi başına kalır.',
        'Sadece başbakan onaylarsa yardım gelir.',
        'Yardım istemek suçtur.',
        'Köy muhtarına yazır.'
      ],
      0,
      'Vali kriz anında komşu illerden ve merkezden acil takviye talep edebilir.',
      '5902 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(13, 8, 'Orta',
      'Valinin afet sonrası zarar tespit komisyonları kurma ve yardımları dağıtma yetkisi nedir?',
      [
        'Valilik bünyesinde kurulan komisyonlar aracılığıyla zarar tespiti yapılır ve devlet yardımları hak sahiplerine ulaştırılır.',
        'Zarar tespiti yapılmaz, rastgele dağıtılır.',
        'Sadece muhtarlar dağıtır.',
        'Belediye başkanı tek başına karar verir.',
        'Yabancı devletler dağıtır.'
      ],
      0,
      'Valilik zarar tespit komisyonlarını kurarak yardımları koordine eder.',
      '7269 sayılı Kanun'
    ),
    q5442(13, 9, 'İleri',
      'Afet anında özel mülkiyete ait araçlara, iş makinelerine veya binalara mülki amir tarafından el konulması (mükellefiyetler) hangi kanuni düzenlemeye dayanır?',
      [
        '7269 sayılı Umumi Hayata Müessir Afetler Kanunu ve 5442 sayılı Kanun gereği bedeli sonradan ödenmek üzere el konulabilir.',
        'Özel mülkiyete asla el konulamaz.',
        'Sadece mahkeme kararıyla el konulur.',
        'El koyma yetkisi sadece askeri komutandadır.',
        'Belediye başkanı karar verebilir.'
      ],
      0,
      'Afetlerde kamu yararı ve can kurtarma amacıyla özel araç ve binalara mükellefiyet yoluyla el konulabilir.',
      '7269 sayılı Kanun m.27'
    ),
    q5442(13, 10, 'Orta',
      'Valinin il genelindeki barajlar, akarsular, orman yangınları gibi riskli alanlarda koruyucu tedbir alma yetkisi nedir?',
      [
        'İlgili kurumlarla (DSİ, Orman Müdürlüğü) birlikte gerekli erken uyarı ve koruyucu baraj/yangın tedbirlerini aldırmakla yükümlüdür.',
        'Riskli alanlara girmesi yasaktır.',
        'Sadece yaz aylarında çalışır.',
        'Belediyenin sorumluluğundadır, valinin ilgisi yoktur.',
        'Yetkisi yoktur.'
      ],
      0,
      'Vali doğa olayları ve risklere karşı koruyucu tedbirlerin alınmasını sağlar.',
      '5442 sayılı Kanun'
    ),
    q5442(13, 11, 'İleri',
      'Afet ve kriz yönetiminde valinin basını ve halkı bilgilendirme (doğru bilgi akışı sağlama) sorumluluğu nasıldırı?',
      [
        'Bilgi kirliliğini önlemek ve panik havasını engellemek amacıyla valilik basın bürosu aracılığıyla resmi ve doğru açıklamaları yapmakla yükümlüdür.',
        'Basına açıklama yapmak yasaktır.',
        'Her memur dilediği açıklamayı yapabilir.',
        'Bilgiler gizli tutulur.',
        'Sadece sosyal medya fenomenleri açıklama yapar.'
      ],
      0,
      'Kriz anında tek resmi ve doğru bilgi kaynağı valilik makamıdır.',
      '5442 sayılı Kanun'
    ),
    q5442(13, 12, 'Orta',
      'Kaymakamın ilçede orman yangınları veya kuraklık dönemlerinde aldığı olağanüstü yasaklar (örneğin ormanlara giriş yasağı) hangi yetkiye dayanır?',
      [
        '5442 sayılı Kanun m.31 ve Orman Kanunu hükümleri gereğince kaymakamlık genel emirleriyle yasaklar koyabilir.',
        'Sadece bakanlık yasak koyabilir.',
        'Kaymakamın ormanlara müdahale yetkisi yoktur.',
        'Muhtarlar karar verir.',
        'Yasak koymak suçtur.'
      ],
      0,
      'Kaymakamlar yangın ve doğal afet risklerine karşı ilçe genelinde yasaklar ve tedbirler getirebilir.',
      '6831 sayılı Orman Kanunu, 5442 sayılı Kanun'
    ),
    q5442(13, 13, 'İleri',
      'Afet sonrasında geçici barınma çadır kentleri veya konteyner kentlerin kurulması ve iaşe (yemek/su) hizmetlerinin organizasyonunda valinin rolü nedir?',
      [
        'Tüm kamu kurumları, Kızılay, sivil toplum kuruluşları ve yerel yönetimleri koordine ederek geçici yaşam alanlarını kurmak ve yönetmek',
        'Rolü yoktur, vatandaşlar kendi çadırını kurar',
        'Sadece çadır satışı yapar',
        'Belediye başkanı tek başına yapar',
        'Uluslararası kuruluşlar yönetir'
      ],
      0,
      'Vali geçici barınma ve iaşe organizasyonlarının başıdır.',
      '7269 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(13, 14, 'Orta',
      'Mülki idare amirlerinin kriz ve afet yönetimi eğitimleri hangi kurumlar tarafından desteklenir?',
      [
        'AFAD ve İçişleri Bakanlığı koordinasyonunda gerçekleştirilen tatbikat ve eğitimlerle',
        'Sadece üniversite sınavlarıyla',
        'Askeri liselerde',
        'Yurtdışı seyahatleriyle',
        'Eğitim verilmez'
      ],
      0,
      'Mülki amirler kriz yönetimi ve afet tatbikatlarına liderlik eder.',
      '5902 sayılı Kanun'
    ),
    q5442(13, 15, 'İleri',
      'Valinin ildeki kritik altyapı (enerji, su, haberleşme hatları) güvenliğinin afet ve kriz anlarında kesintisiz sürdürülmesi için alacağı tedbirler nelerdir?',
      [
        'İlgili enerji ve altyapı şirketleriyle kriz masasında koordinasyon kurarak yedek sistemleri ve jeneratörleri devreye sokmak',
        'Altyapıyı tamamen kapatmak',
        'Şirketleri kamulaştırmak',
        'Yetkisi yoktur',
        'Sadece suvan vanasını kapatmak'
      ],
      0,
      'Vali kritik altyapının sürekliliğini kriz masasıyla temin eder.',
      '5442 sayılı Kanun'
    ),
    q5442(13, 16, 'Orta',
      'Afetlerde kaymakamın köy yollarının kapanması durumunda karla mücadele veya heyelan temizleme çalışmalarındaki görevi nedir?',
      [
        'Özel idare, Karayolları veya belediye imkânlarını seferber ederek yolların ulaşıma açılmasını koordine etmek',
        'Yolları kendi elleriyle kazmak',
        'Köylülerin kendi başına açmasını beklemek',
        'Yolu tamamen iptal etmek',
        'Görevi yoktur'
      ],
      0,
      'Kaymakam köy yollarının açılmasını ve ulaşımı koordine eder.',
      '5442 sayılı Kanun'
    ),
    q5442(13, 17, 'İleri',
      'Mülki idare amirlerinin afet risk azaltma planları (IRAP) hazırlatmasındaki temel amaç nedir?',
      [
        'Afetler meydana gelmeden önce riskleri analiz etmek, zararları en aza indirmek için hazırlık ve dirençlilik çalışmaları yapmak',
        'Sadece kâğıt üzerinde dosya doldurmak',
        'Bütçe harcamak',
        'İnşaat şirketlerine iş vermek',
        'Amaç yoktur'
      ],
      0,
      'IRAP planları afet risklerini azaltmak için önleyici stratejidir.',
      'AFAD Mevzuatı'
    ),
    q5442(13, 18, 'Orta',
      'Afet anında yağma, hırsızlık veya kamu düzenini bozma girişimlerine karşı valinin/kaymakamın kolluk kuvvetlerine verdiği talimat nedir?',
      [
        'Kamu düzenini ve vatandaşların mal/can güvenliğini korumak için en sert yasal tedbirlerin alınması ve suçluların yakalanması',
        'Yağmaya göz yumulması',
        'Kolluğun kışlaya çekilmesi',
        'Halkın kendi silahlanması',
        'Yetkisi yoktur'
      ],
      0,
      'Vali afet anında asayişin ve mülkiyetin korunması için kolluğa tam yetki verir.',
      '5442 sayılı Kanun, TCK'
    ),
    q5442(13, 19, 'İleri',
      '7269 sayılı Kanun ve 5442 sayılı Kanun uyarınca mülki idare amirlerinin afet yönetimi yetkileri bütünüyle neyi ifade eder?',
      [
        'Devletin kriz anında vatandaşının yanında olan, tüm imkânlarını seferber eden kudretli ve şefkatli idari iradesini',
        'Sadece bürokratik engelleri',
        'Yerel yönetimlerin devre dışı kalmasını',
        'Ekonomik kriz yaratmayı',
        'Yabancı devletlere yardım etmeyi'
      ],
      0,
      'Mülki amir afet yönetiminde devletin en yetkili ve kucaklayıcı temsilcisidir.',
      '7269 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(13, 20, 'İleri',
      'Kaymakamlık sınavı adayı olarak kriz ve afet yönetimi bağlamında mülki amirin rolü sorulduğunda verilecek en doğru yanıt nedir?',
      [
        'Mülki amir; afet öncesi hazırlık, afet anı sevk ve idare ile afet sonrası iyileştirme süreçlerinin tamamında yasal baş sorumlu ve koordinatördür.',
        'Mülki amir sadece kâğıt üstünde imza atar.',
        'Afetlerde yetki tamamen belediye başkanındadır.',
        'Mülki amirler afette bölgeyi terk eder.',
        'Afet yönetimi mahalli derneklere aittir.'
      ],
      0,
      'Mülki amir afet yönetiminin baş sorumlusu ve koordinatörüdür.',
      '5442 sayılı Kanun, 7269 sayılı Kanun'
    ),
  ],
};

export const PACK_14: AnayasaTestPack = {
  id: 'ilidaresi-5442-test-14',
  testNumber: 14,
  title: 'Test 14 · İl İdaresi ve Çeşitli Kanunların Sentezi',
  articleRange: 'm. 1–66 (Kapsamlı Sentez)',
  focusSummary: 'İl, ilçe, bucak, köy, vali, kaymakam, kurullar, kolluk ve teftiş kurumlarının bir arada incelendiği akademik düzeyde sentez testi.',
  durationMinutes: 25,
  questions: [
    q5442(14, 1, 'İleri',
      '5442 sayılı İl İdaresi Kanunu’na göre Türkiye’nin idari yapısının temelini oluşturan mülki bölümlenme sırasıyla nasıldır?',
      [
        'İl -> İlçe -> Bucak -> Köy',
        'Bölge -> Eyalet -> İl',
        'Belediye -> Mahalle -> İl',
        'Köy -> İlçe -> İl -> Bölge',
        'Valilik -> Kaymakamlık -> Muhtarlık'
      ],
      0,
      'Kanuna göre mülki bölümlenme il, ilçe, bucak ve köydür.',
      '5442 sayılı Kanun m.1'
    ),
    q5442(14, 2, 'İleri',
      '“Yetki Genişliği” (déconcentration) ilkesi hakkında aşağıdakilerden hangisi kesinlikle doğrudur?',
      [
        'Yalnızca il basamağında vali için geçerlidir; ilçelerde kaymakamlarda yetki genişliği yoktur.',
        'Tüm köy muhtarlarında yetki genişliği vardır.',
        'Yerel yönetimlerde uygulanan bir ilkedir.',
        'Valinin kanun yapma yetkisidir.',
        'Bakanların başkentteki yetkisidir.'
      ],
      0,
      'Yetki genişliği sadece valiler için öngörülmüş merkezi idare taşıma kuralıdır.',
      '5442 sayılı Kanun m.2'
    ),
    q5442(14, 3, 'Orta',
      'Vali ile kaymakam arasındaki idari hiyerarşi ilişkisi nasıldır?',
      [
        'Vali ildeki en üst amirdir; kaymakam valinin gözetimi ve denetimi altında çalışır, aralarında hiyerarşi vardır.',
        'Kaymakam valiye karşı sorumlu değildir, doğrudan bakana bağlıdır.',
        'Vali kaymakamı görevden alabilir.',
        'İkisi eşittir, hiyerarşi yoktur.',
        'Kaymakam valinin amiridir.'
      ],
      0,
      'Vali ilin genel idare amiri olarak kaymakamın üst amiridir (hiyerarşi).',
      '5442 sayılı Kanun m.3, m.27'
    ),
    q5442(14, 4, 'İleri',
      'İl İdare Kurulu ile İlçe İdare Kurulunun ortak özellikleri ve farkları nelerdir?',
      [
        'Her ikisi de mülki amirin başkanlığında toplanan, daire amirlerinden oluşan danışma ve idari/karar organlarıdır; biri ilde diğeri ilçededir.',
        'İkisi tamamen aynı kuruldur, fark yoktur.',
        'İlçe idare kurulu il idare kurulunu denetler.',
        'Kurulların üyeleri halk tarafından seçilir.',
        'Kurullar sadece yargı yetkisi kullanır.'
      ],
      0,
      'İl ve ilçe idare kurulları vali/kaymakam başkanlığındaki şube başkanlarından kurulan idari kurullardır.',
      '5442 sayılı Kanun m.7, m.35'
    ),
    q5442(14, 5, 'İleri',
      'İl encümeni ile il idare kurulu arasındaki temel fark nedir?',
      [
        'İl encümeni (5302) seçilmiş ve atanmış üyelerden oluşan il özel idaresi icra/ihale organıdır; il idare kurulu ise 5442’ye göre valinin başkanlığında daire amirlerinden oluşan idari kuruldur.',
        'İkisi tamamen aynı heyettir.',
        'İl idare kurulu bütçe yapar, encümen okul açar.',
        'Encümen merkezi idarenin taşrasıdır.',
        'Aralarında fark yoktur.'
      ],
      0,
      'İl encümeni mahalli idare (özel idare) organı, il idare kurulu ise merkezi idare (il idaresi) organıdır.',
      '5302 ve 5442 sayılı Kanunlar'
    ),
    q5442(14, 6, 'Orta',
      '5442 sayılı Kanun’a göre il genel meclisi ile valilik arasındaki hukuki nitelik nedir?',
      [
        'İl genel meclisi yerel yönetim organıdır; valilik ise merkezi idarenin taşra teşkilatıdır.',
        'İkisi de merkezi idaredir.',
        'Vali il genel meclisinin seçilmiş başkanıdır.',
        'Meclis valiyi denetleyemez.',
        'Aynı tüzel kişiliğe sahiptirler.'
      ],
      0,
      'İl genel meclisi yerel yönetim, vali ise merkezi idare temsilcisidir.',
      '5302 ve 5442 sayılı Kanunlar'
    ),
    q5442(14, 7, 'İleri',
      'Mülki amirlerin (vali ve kaymakamların) görev yaptıkları mülki sınırları içindeki genel asayiş ve güvenlik yetkileri hangi kanun maddelerine dayanır?',
      [
        '5442 sayılı Kanun m.11 (Vali) ve m.31 (Kaymakam)',
        'Belediye Kanunu m.1',
        'Köy Kanunu m.5',
        'Ticaret Kanunu m.10',
        'İş Kanunu m.20'
      ],
      0,
      'Vali için m.11, kaymakam için m.31 temel güvenlik ve kolluk maddeleridir.',
      '5442 sayılı Kanun m.11, m.31'
    ),
    q5442(14, 8, 'Orta',
      '5442 sayılı Kanun’da valilik kanalı kuralı hangi yazışmaları kapsar?',
      [
        'İldeki bakanlık kuruluşlarının merkez teşkilatları veya diğer illerle yapacağı resmi yazışmaların vali denetiminden/onayından geçmesini',
        'Sadece muhtarların mektuplarını',
        'Özel kişilerin dilekçelerini',
        'Yurtdışı seyahat biletlerini',
        'Hiçbir yazışmayı kapsamaz'
      ],
      0,
      'Valilik kanalı ildeki taşra birimlerinin yazışmalarının valilikten geçmesidir.',
      '5442 sayılı Kanun m.9, m.10'
    ),
    q5442(14, 9, 'İleri',
      'Mülki idare amirliği teminatının hukuk devletindeki asıl işlevi nedir?',
      [
        'Vali ve kaymakamların siyasi baskılara veya keyfi tasarruflara karşı korunarak kamu hizmetlerini tarafsız ve kanunlara uygun yürütmelerini güvence altına almak',
        'Mülki amirlere sınırsız dokunulmazlık kazandırmak',
        'Memurların maaşlarını artırmak',
        'Seçimleri ertelemek',
        'Belediyeleri kapatmak'
      ],
      0,
      'Teminat, mülki amirin tarafsızlığı ve hukuka bağlılığı içindir.',
      '5442 sayılı Kanun ve İdare Hukuku'
    ),
    q5442(14, 10, 'Orta',
      '5442 sayılı Kanun’a göre valinin ildeki diğer kamu kurum ve kuruluşlarını denetleme yetkisi neleri kapsamaz?',
      [
        'Adli yargı organları ve hâkim/savcılar ile askeri makamların yargısal/askeri operasyonel kararları',
        'Milli eğitim müdürlüğü',
        'Sağlık müdürlüğü',
        'Tarım il müdürlüğü',
        'Defterdarlık'
      ],
      0,
      'Adli yargı ve askeri makamlar valinin genel gözetiminde kanuni istisnalara tabidir.',
      '5442 sayılı Kanun m.9'
    ),
    q5442(14, 11, 'İleri',
      '4483 sayılı Kanun ile 5442 sayılı Kanun ilişkisi bakımından memur soruşturmalarında valinin rolü nedir?',
      [
        'Vali, memurlar hakkında ön inceleme yaptırarak soruşturma izni vermeye veya vermemeye yetkili mülki amirdir.',
        'Vali savcı yerine geçerek bizzat hapse atar.',
        'Valinin memur soruşturmasında yetkisi yoktur.',
        'Sadece mahkemeler soruşturma izni verir.',
        'Muhtarlar izin verir.'
      ],
      0,
      'Vali 4483 sayılı Kanun’a göre memurlar için soruşturma izni merciidir.',
      '4483 sayılı Kanun m.3, 5442 sayılı Kanun'
    ),
    q5442(14, 12, 'Orta',
      '5442 sayılı Kanun’da “Bucak” biriminin günümüzdeki hukuki ve fiili durumu nedir?',
      [
        'Kanunda yer almakla birlikte pratikte kaldırılmış veya işlevsizleşmiş mülki idare kademesidir.',
        'En aktif yerel yönetim birimidir.',
        'İllerden büyüktür.',
        'Belediyeler bucaktır.',
        'Bucak başbakanlığıdır.'
      ],
      0,
      'Bucaklar kanuni olarak durur ancak pratikte uygulanmaz.',
      '5442 sayılı Kanun m.12'
    ),
    q5442(14, 13, 'İleri',
      'Köy Kanunu ile 5442 sayılı Kanun ortaklaşa incelendiğinde köy muhtarı ile kaymakam arasındaki hukuki bağ nedir?',
      [
        'Köy muhtarı, köyde devletin ve merkezi idarenin temsilcisi sıfatıyla kaymakamın gözetimi ve idari vesayeti altındadır.',
        'Kaymakam köy muhtarının amiridir, muhtarı doğrudan atar.',
        'Muhtar kaymakamdan bağımsız bir cumhurbaşkanıdır.',
        'Aralarında hiçbir bağ yoktur.',
        'Muhtar kaymakamı görevden alabilir.'
      ],
      0,
      'Muhtar köyde idari vesayet denetimi altında kaymakama bağlıdır.',
      '442 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(14, 14, 'Orta',
      '5442 sayılı Kanun’a göre illerde bütçe ve yatırımların denetiminde Sayıştay ve mülki amir ilişkisi nasıldır?',
      [
        'Sayıştay merkezi denetim yapar; vali ise il genelindeki kamu kaynaklarının verimli kullanımı ve yatırımların koordinasyonunu sağlar.',
        'Vali sayıştayın başkanıdır.',
        'Sayıştay valiyi denetlemez.',
        'Bütçeyi muhtarlar denetler.',
        'İlişkileri yoktur.'
      ],
      0,
      'Sayıştay mali denetim, vali ise idari koordinasyon ve gözetim yapar.',
      '5442 sayılı Kanun, 6085 sayılı Kanun'
    ),
    q5442(14, 15, 'İleri',
      'Mülki amirlerin genel emir çıkarma yetkisi (m.11/C) hangi idare hukuku ilkesine dayanır?',
      [
        'İdari kolluk yetkisi ve kamu düzenini koruma ödevi',
        'Kanun çıkarma yetkisi (yasama yetkisi)',
        'Yargısal yetki',
        'Özel hukuk sözleşme serbestisi',
        'Uluslararası antlaşma yetkisi'
      ],
      0,
      'Genel emirler idari kolluk yetkisinin ürünüdür.',
      '5442 sayılı Kanun m.11/C'
    ),
    q5442(14, 16, 'Orta',
      '5442 sayılı Kanun’a göre bir ilin merkezinin başka bir ilçeye nakledilmesi hangi kanuni kararla olur?',
      [
        'Kanunla (TBMM kararıyla)',
        'Vali kararıyla',
        'Belediye encümeniyle',
        'Muhtarlar derneğiyle',
        'Danıştay kararıyla'
      ],
      0,
      'İl merkezlerinin nakli kanunla yapılır.',
      '5442 sayılı Kanun m.2'
    ),
    q5442(14, 17, 'İleri',
      'Mülki idare amirlerinin (kaymakam ve valilerin) siyasi tarafsızlık kuralı nerede düzenlenmiştir?',
      [
        'Anayasa, 657 sayılı Kanun ve 5442 sayılı Kanun temel ilkelerinde',
        'Sadece siyasi partiler tüzüğünde',
        'Belediye kanununda',
        'Tarafsızlık kuralı yoktur',
        'Dernekler kanununda'
      ],
      0,
      'Mülki amirler anayasa ve memuriyet kanunları gereği kesin tarafsızlığa tabidir.',
      '657 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(14, 18, 'Orta',
      '5442 sayılı Kanun’a göre il idare şube başkanları kadroları hangi bakanlıklara bağlıdır?',
      [
        'İlgili bakanlıkların merkez teşkilatlarına (İçişleri, Milli Eğitim, Sağlık, Tarım vb.)',
        'Sadece İçişleri Bakanlığına',
        'Doğrudan belediyelere',
        'Köy muhtarlıklarına',
        'Bağımsız şirketlere'
      ],
      0,
      'İl müdürleri ilgili bakanlıkların taşra birimleridir.',
      '5442 sayılı Kanun m.6'
    ),
    q5442(14, 19, 'İleri',
      '5442 sayılı İl İdaresi Kanunu’nun tamamı göz önüne alındığında, Türk idare hukukundaki “Merkezden Yönetim” (enkontralisasyon) sisteminin omurgasını oluşturan unsur nedir?',
      [
        'Vali ve kaymakamlar eliyle yürütülen mülki idare teşkilatı',
        'Belediyeler birliği',
        'Köy dernekleri',
        'Üniversiteler',
        'Kalkınma ajansları'
      ],
      0,
      'Merkezden yönetimin taşradaki omurgası mülki idare (vali ve kaymakamlık) sistemidir.',
      '5442 sayılı Kanun bütünü'
    ),
    q5442(14, 20, 'İleri',
      'Kaymakamlık sınavı adayı olarak 5442 sayılı Kanun’un ruhunu ve felsefesini kavramış bir meslektaşımızın sınavda ve meslekte göstereceği en temel refleks ne olmalıdır?',
      [
        'Kanunilik, kamu yararı, kamu düzeni ve hukukun üstünlüğü ilkelerinden sapmadan, devleti temsil yetkisini adalet ve tarafsızlıkla harmanlamak',
        'Herkesi cezalandırmak',
        'Merkezi idareyi tamamen kapatmak',
        'Sadece protokolde görünmek',
        'Köyde tarım yapmak'
      ],
      0,
      'Mülki amir adaletin, kanuniliğin ve kamu düzeninin teminatıdır.',
      '5442 sayılı Kanun ve İdari Etik'
    ),
  ],
};
