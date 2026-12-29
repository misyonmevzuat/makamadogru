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

export const LAW_5393_P13_14: AnayasaTestPack[] = [
  {
    id: 'kanun-5393-test-13',
    testNumber: 13,
    title: 'Test 13 · Belediye İmtiyazları, Zabıta-İtfaiye ve Haczedilmezlik İstisnaları',
    articleRange: 'm. 15, m. 51–53',
    focusSummary:
      'Su-toplu taşıma-katı atık imtiyaz ve devir yetkileri, belediye alacaklarında 6183 uygulaması, proje karşılığı borçlanma ve haczedilmezlik sınırı, zabıta ve itfaiye teşkilatının hukuki statüsü.',
    durationMinutes: 25,
    questions: [
      q(
        13,
        1,
        'İleri',
        'Olay: (K) Belediyesi, ilçe içi toplu taşıma hizmetinin özel bir işletmeciye gördürülmesi için imtiyaz sözleşmesi hazırlamıştır. Muhalefet meclis üyeleri, imtiyaz süresinin 55 yıl olarak belirlenmesinin ve Danıştay görüşüne gidilmemesinin hukuka aykırı olduğunu ileri sürmektedir.\n\n5393 sayılı Kanun m.15 çerçevesinde bu itirazların hukuki değerlendirmesi aşağıdakilerden hangisidir?',
        [
          'Belediye meclisi dilerse imtiyaz süresini 99 yıla kadar çıkarabilir; Danıştay incelemesi yalnızca merkezî idare sözleşmelerinde aranır.',
          'İmtiyaz süresi en fazla kırk dokuz yıl ile sınırlıdır ve imtiyaz şartlaşma ile sözleşmeleri hakkında Danıştayın (idari dairenin) görüşünün alınması anayasal ve yasal zorunluluktur.',
          'Toplu taşıma hizmeti hiçbir durumda imtiyaz veya kiralama yoluyla özel işletmeciye verilemez.',
          'İmtiyaz sözleşmeleri özel hukuk sözleşmesi niteliğinde olduğundan yalnızca noter onayı yeterlidir.',
          'Süre sınırı yalnız büyükşehir belediyelerinde 30 yıl olarak uygulanır.',
        ],
        1,
        '5393 sayılı Kanun m.15/e-f ve Anayasa m.155/2 uyarınca belediyelerin toplu taşıma, su veya atık tesisleri gibi hizmetler için kuracağı imtiyaz sözleşmeleri kırk dokuz yılı geçemez ve Danıştayın düşüncesi (görüşü) alınmak zorundadır.',
        '5393 s. K. m. 15 · Anayasa m. 155'
      ),
      q(
        13,
        2,
        'İleri',
        'Olay: (M) Belediyesine kesilen bir özel hukuk tazminatı alacağını tahsil etmek isteyen alacaklı vekili, belediyenin tahsil ettiği emlak vergisi hesaplarına ve belediyeye ait aktif hizmet aracı olan çöp kamyonlarına haciz konulmasını talep etmiştir.\n\n5393 sayılı Kanun m.15/son ve Danıştay/Yargıtay içtihatları ışığında icra dairesinin vereceği hukuki karar nasıl olmalıdır?',
        [
          'Belediyenin tüm taşınır malları ticari mal sayıldığı için çöp kamyonları derhâl haczedilir.',
          'Vergi, resim ve harç gelirleri ile fiilen kamu hizmetinde kullanılan mallar haczedilemez; ancak proje karşılığı borçlanma dışında kalan ve kamu hizmetine fiilen tahsis edilmemiş özel mallar hacze konu edilebilir.',
          'Belediye meclisinin onayı alınırsa emlak vergisi hesabı haczedilebilir.',
          'Alacaklı doğrudan belediye başkanının şahsi hesabına haciz koyabilir.',
          'Hiçbir belediye malı —ticari kiraya verilen dükkânlar dâhil— hiçbir şartta haczedilemez.',
        ],
        1,
        '5393 sayılı Kanun m.15/son uyarınca belediyenin proje karşılığı borçlanma dışında kamu hizmetinde fiilen kullanılan malları ile belediyece tahsil edilen vergi, resim ve harç gelirleri haczedilemez; buna karşılık fiilen kamu hizmetine özgülenmemiş gelir getirici özel mallar haczedilebilir.',
        '5393 s. K. m. 15/son'
      ),
      q(
        13,
        3,
        'İleri',
        'Olay: (B) Belediyesi bir içme suyu arıtma tesisi finansmanı için bankadan proje kredisi almış ve kredi sözleşmesinde proje kapsamında kurulan arıtma tesisi gelirlerini teminat göstermiştir. Kredi geri ödenmeyince banka haciz talebinde bulunmuştur.\n\n5393 sayılı Kanun m.15/son’daki haczedilmezlik istisnası dikkate alındığında bankanın bu talebi neden hukuken farklı değerlendirilir?',
        [
          'Belediye başkanının şahsi kefaleti geçersiz sayıldığından takip durdurulur.',
          'Kanun, "proje karşılığı borçlanma" kapsamındaki işlemler için haczedilmezlik kuralına istisna getirmiş olup proje sözleşmesine konu varlık/gelir teminatlarının takibi mümkündür.',
          'Belediye bankalardan proje kredisi kullanamaz.',
          'Proje borçları her yıl devlet bütçesinden doğrudan silinir.',
          'İcra takibi yerine mutlaka Sayıştayda iptal davası açılmalıdır.',
        ],
        1,
        '5393 sayılı Kanun m.15/son’da haczedilmezlik güvencesinin "proje karşılığı borçlanma" hariç olmak üzere kamu hizmetinde fiilen kullanılan mallar için geçerli olduğu açıkça belirtilmiştir.',
        '5393 s. K. m. 15/son'
      ),
      q(
        13,
        4,
        'İleri',
        'Olay: Bir ilçe belediyesi su tarifesini süresinde ödemeyen bir aboneye karşı icra takibi başlatmak isterken, diğer yandan zamanında ödenmeyen çevre temizlik vergisi alacağı için de takip başlatmıştır.\n\n5393 sayılı Kanun m.15/son ve 6183 sayılı Kanun arasındaki ilişki bakımından bu iki alacağın tahsil usulü aşağıdakilerden hangisinde doğru verilmiştir?',
        [
          'Her iki alacak da yalnızca noter ihtarıyla takip edilir.',
          'Su tüketim bedeli sözleşmeden doğan özel hukuk/ücret alacağı niteliğinde olup genel icra (İİK) hükümlerine göre takip edilirken; vergi, resim ve harç niteliğindeki kamu alacakları 6183 sayılı Amme Alacaklarının Tahsil Usulü Hakkında Kanun hükümlerine göre tahsil edilir.',
          'Su ücreti alacağı 6183’e, vergi alacağı İcra ve İflas Kanununa tabidir.',
          'Belediye kendi alacakları için hiçbir zaman 6183 sayılı Kanunu uygulayamaz.',
          'Vergi alacaklarının tahsil yetkisi yalnız kaymakamlığa aittir.',
        ],
        1,
        'Belediyenin vergi, resim, harç ve katılma payı niteliğindeki kamu alacakları 6183 sayılı Kanun uyarınca takip edilirken; özel hukuk sözleşmesinden veya abonelik tarifesinden doğan su/hizmet bedelleri İİK çerçevesinde tahsil edilir.',
        '5393 s. K. m. 15, m. 59 · 6183 s. K.'
      ),
      q(
        13,
        5,
        'Orta',
        '5393 sayılı Kanun m.51 uyarınca belediye zabıtasının görev ve yetki sınırlarıyla ilgili aşağıdaki değerlendirmelerden hangisi yanlıştır?',
        [
          'Zabıta, beldede esenlik, huzur, sağlık ve düzenin sağlanması amacıyla belediye meclisinin koyduğu emir ve yasakları uygular.',
          'Zabıta personeli belediye sınırları dışında kalan köylerde genel adli kolluk amiri sıfatıyla silahlı operasyon düzenlemekle görevlidir.',
          'Ruhsatsız iş yerlerinin denetimi ve mühürlenmesi işlemlerinde görev alır.',
          'Belediye zabıta hizmetleri kesintisiz biçimde yürütülür ve çalışma düzeni yönetmelikle belirlenir.',
          'Görev sırasında zabıta memurlarına karşı direnenler veya hakaret edenler hakkında genel kollukça adli işlem başlatılmasına esas tutanak düzenlenebilir.',
        ],
        1,
        'Belediye zabıtası belediye sınırları içinde görevli özel bir idari kolluktur; belediye sınırları dışında (köylerde) adli kolluk operasyonu yürütme yetkisine sahip değildir.',
        '5393 s. K. m. 51'
      ),
      q(
        13,
        6,
        'İleri',
        'Olay: (S) Belediyesi sınırları içinde gece saatlerinde çıkan bir fabrika yangınına belediye itfaiye teşkilatı müdahale etmekte zorlanmış ve komşu (Y) ilçesinden destek ekip istenmiştir. İtfaiye müdürü, belediye sınırları dışındaki yakın bir köyde çıkan orman sınırındaki anız yangınına da belediye başkanı onayıyla araç göndermiştir.\n\n5393 sayılı Kanun m.52 uyarınca belediye itfaiye teşkilatının komşu alanlara destek verebilme kuralı aşağıdakilerden hangisidir?',
        [
          'İtfaiye araçları hiçbir olağanüstü durumda belediye sınırından dışarı çıkamaz.',
          'Belediye itfaiye teşkilatı, acil durumlarda belediye sınırları dışındaki yangın, doğal afet ve kurtarma olaylarına da müdahale edebilir ve komşu yerleşimlerle yardımlaşma protokolü kurabilir.',
          'İtfaiye teşkilatı yalnızca belediye encümeni üçte iki oyuyla ilçe dışına çıkabilir.',
          'Sınır dışı müdahale yapıldığında yakıt ve personel giderleri itfaiye memurlarının maaşından kesilir.',
          'İtfaiye hizmetleri yalnızca özel güvenlik şirketlerince yürütülür.',
        ],
        1,
        '5393 sayılı Kanun m.52 ve m.53 gereğince belediye itfaiye ve acil durum teşkilatı, kendi sorumluluk alanı dışında meydana gelen yangın ve afet olaylarına da gerektiğinde müdahale ve yardım edebilir.',
        '5393 s. K. m. 52–53'
      ),
      q(
        13,
        7,
        'İleri',
        '5393 sayılı Kanun m.51–52 kapsamında zabıta ve itfaiye personelinin istihdamı ve çalışma rejimi ile diğer genel idare hizmetleri sınıfındaki belediye memurları arasındaki temel farklardan biri aşağıdakilerden hangisidir?',
        [
          'Zabıta ve itfaiye hizmetleri 24 saat devamlılık gösteren hizmetler olduğundan fazla çalışma ücretleri yerine her yıl meclisçe belirlenen maktu fazla çalışma ücreti ödenmesi rejimi uygulanır ve bu birimlerin kadro-unvan standartları özel yönetmelikle düzenlenir.',
          'Zabıta memurları 657 sayılı Kanuna tabi olmayıp işçi statüsünde çalışır.',
          'İtfaiye erlerinin disiplin amiri ilçe jandarma komutanıdır.',
          'Zabıta teşkilatı yalnızca büyükşehir belediyelerinde kurulabilir.',
          'İtfaiye personeli seçimle göreve gelir.',
        ],
        0,
        '5393 sayılı Kanun m.51 ve m.52 uyarınca zabıta ve itfaiye teşkilatı kesintisiz (vardiyalı) çalıştığından kendilerine bütçe kanunları çerçevesinde meclisçe tespit edilen maktu fazla mesai ücreti ödenir; çalışma usul ve atama koşulları bakanlıkça çıkarılan yönetmeliklerle düzenlenir.',
        '5393 s. K. m. 51–52'
      ),
      q(
        13,
        8,
        'İleri',
        'Olay: Bir ilçe belediyesi, mülkiyetindeki şehir içi otopark alanlarının işletmesini belediye şirketi dışındaki üçüncü bir özel şirkete devretmek istemektedir.\n\n5393 sayılı Kanun m.15 ve 2886 sayılı Devlet İhale Kanunu çerçevesinde bu işlemin hukuki niteliği hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Belediye başkanının doğrudan yazılı emriyle ihalesiz kiraya verilebilir.',
          'Belediyeye gelir getirici nitelikteki bu tür kiralama/işletme hakkı devri işlemleri, süreye göre meclis veya encümen kararı alındıktan sonra kural olarak 2886 sayılı Devlet İhale Kanunu usullerine göre ihale edilerek gerçekleştirilir.',
          '4734 sayılı Kamu İhale Kanunu kapsamındaki açık mal alımı usulü uygulanır.',
          'Yalnızca kaymakamlık ihale komisyonu yetkili kılınmıştır.',
          'Belediyenin otopark alanlarını üçüncü kişilere kiralaması kesinlikle yasaktır.',
        ],
        1,
        'Belediye taşınmazlarının ve gelir getirici tesislerin kiraya verilmesi ya da işletme hakkının devri idareye gelir sağlayan işlemler olduğundan 4734 değil 2886 sayılı Devlet İhale Kanunu hükümlerine (ve süreye göre 5393 m.18/e veya m.34/g yetki ayrımına) tabidir.',
        '5393 s. K. m. 15, m. 18, m. 34 · 2886 s. K.'
      ),
      q(
        13,
        9,
        'İleri',
        '5393 sayılı Kanun m.15/1-c uyarınca gerçek ve tüzel kişilerin faaliyetleri ile ilgili olarak kanunlarda belirtilen izin veya ruhsatı verme yetkisi kapsamında, belediyenin iş yeri açma ve çalışma ruhsatı düzenlerken gözetmesi gereken anayasal sınır nedir?',
        [
          'Belediye ruhsat şartlarını kanun ve yönetmeliklerde öngörülen sağlık, güvenlik ve imar kıstasları çerçevesinde nesnel ve eşit biçimde uygulamak zorundadır; kanunda dayanmayan keyfî ek engeller getiremez.',
          'Belediye başkanı hoşlanmadığı işletmelere gerekçesiz ruhsat vermeyebilir.',
          'Ruhsat verilmesi yalnızca belediye meclisinin gizli oylamasına tabidir.',
          'Sermaye şirketlerinin tüm ruhsatlarını köy ihtiyar meclisi onaylar.',
          'Ruhsat kararlarına karşı idari yargı yolu kapalıdır.',
        ],
        0,
        'Anayasa m.13 ve m.48 (teşebbüs hürriyeti) ile 5393 m.15/c gereğince belediye ruhsatlandırma yetkisini ilgili kanun ve İşyeri Açma ve Çalışma Ruhsatlarına İlişkin Yönetmelik hükümleri dahilinde bağlı yetki/nesnel ölçütler çerçevesinde kullanmak zorundadır.',
        '5393 s. K. m. 15/c · Anayasa m. 48'
      ),
      q(
        13,
        10,
        'Orta',
        '5393 sayılı Kanun m.15/1-d uyarınca özel kanunları gereğince belediyeye ait vergi, resim, harç, katkı ve katılma paylarının tarh, tahakkuk ve tahsilini yapma yetkisi çerçevesinde belediyeler hangi temel kanunla mali tahsilat yaparlar?',
        [
          '2464 sayılı Belediye Gelirleri Kanunu ve 213 sayılı Vergi Usul Kanunu ile 6183 sayılı Kanun çerçevesinde',
          'Yalnızca 442 sayılı Köy Kanunu salma cetveliyle',
          'Sadece Türk Ticaret Kanunu kambiyo senetleriyle',
          'İş Kanunu fazla mesai hükümleriyle',
          'Dernekler Kanunu aidat makbuzlarıyla',
        ],
        0,
        '5393 sayılı Kanun m.15/d ve m.59 uyarınca belediye vergi ve harçları 2464 sayılı Belediye Gelirleri Kanunu (ve 1319 sayılı Emlak Vergisi Kanunu) kapsamında tarh-tahakkuk ettirilip 213 sayılı VUK ve 6183 sayılı AATUHK kurallarıyla tahsil edilir.',
        '5393 s. K. m. 15/d, m. 59'
      ),
      q(
        13,
        11,
        'İleri',
        'Olay: (A) İlçesinde şiddetli yağışlar sonucu meydana gelen sel felaketi sırasında ilçe merkezindeki pek çok iş yeri ve konut sular altında kalmıştır. Belediye başkanı, ilçe dışındaki belediyelere ait araç-gereç desteği ve acil yardım ekiplerinin koordinasyonu için harekete geçmiştir.\n\n5393 sayılı Kanun m.53 çerçevesinde belediyenin afet ve acil durum planlamasına ilişkin yasal yükümlülüğü aşağıdakilerden hangisidir?',
        [
          'Belediye yalnızca deprem anında müdahale eder; sel ve heyelan için hiçbir plan yapmaz.',
          'Belediye, yangın, sanayi kazaları, deprem ve diğer doğal afetlerden korunmak veya bunların zararlarını azaltmak amacıyla beldenin özelliklerini dikkate alarak gerekli afet ve acil durum planlarını yapar; diğer ilçe ve il belediyeleriyle yardımlaşma sağlayabilir.',
          'Afet planları sadece kaymakamlık arşivinde tutulur, belediye görev üstlenmez.',
          'Acil durum ekiplerine yalnızca 18 yaş altı gönüllüler alınır.',
          'Afet anında belediye başkanı harcama yapabilmek için en az 30 gün meclis toplantısı beklemek zorundadır.',
        ],
        1,
        '5393 sayılı Kanun m.53 uyarınca belediye beldenin koşullarını gözeterek afet ve acil durum planlarını hazırlar, ekip ve donanım temin eder; gerektiğinde diğer belediye ve kamu kurumlarıyla yardımlaşır.',
        '5393 s. K. m. 53'
      ),
      q(
        13,
        12,
        'İleri',
        '5393 sayılı Kanun m.15/son’da yer alan belediye mallarının haczedilmezliği ilkesine yönelik Anayasa Mahkemesi ve Yargıtay içtihatları birlikte okunduğunda, icra aşamasında belediyenin "haczedilmezlik şikâyeti"nde bulunabilmesi için hangi ölçüt belirleyicidir?',
        [
          'Yalnızca belediye meclisinin geçmişte aldığı "bütün mallarımız kamu malıdır" biçimindeki soyut bir kararının varlığı yeterlidir.',
          'Belediyenin bir malının haczedilememesi için meclis kararının yanında o malın karar tarihinden itibaren fiilen kamu hizmetine tahsis edilmiş ve bilfiil kamu hizmetinde kullanılıyor olması şarttır.',
          'Belediye başkanının sözlü itirazı tüm hacizleri otomatik olarak kaldırır.',
          'Belediyenin banka hesapları hiçbir durumda icra mahkemesi denetimine tabi tutulamaz.',
          'Sadece 100 milyon TL altındaki borçlar için haczedilmezlik geçerlidir.',
        ],
        1,
        'Yargıtay’ın yerleşik içtihatlarına göre soyut bir meclis kamu tahsisi kararı tek başına haczi engellemez; taşınmazın veya varlığın fiilen kamu hizmetinde kullanılıyor olması ispatlanmalıdır.',
        '5393 s. K. m. 15/son · Yargıtay İçtihatları'
      ),
      q(
        13,
        13,
        'İleri',
        'Olay: (L) Belediyesi su ve kanalizasyon hizmetlerinin tahsilatını ve abonelik yönetimini özel hukuk sözleşmesiyle kurduğu bir mekanizma yerine doğrudan kendi bünyesinde "emanet usulü" ile yürütmekte, ancak atık su arıtma tesisinin işletmesini beş yıllık sözleşmeyle uzman bir firmaya ihale etmektedir.\n\n5393 sayılı Kanun m.15 çerçevesinde belediyenin aynı hizmet alanının farklı aşamalarını farklı kamu hizmeti görülüş usulleriyle yürütmesi mümkün müdür?',
        [
          'Evet; belediye mevzuatın çizdiği sınırlar ve yetkili organ kararları dahilinde bir hizmetin bir bölümünü bizzat emanet usulüyle, teknik işletme gerektiren başka bir aşamasını ise ihale/sözleşme yoluyla yürütebilir.',
          'Hayır; bir belediye ya tüm hizmetlerini imtiyaza vermeli ya da tümünü emanetle yürütmelidir.',
          'Atık su arıtma tesisleri hiçbir koşulda özel işletmeciye ihale edilemez.',
          'Emanet usulü yalnızca köy idarelerinde uygulanır.',
          'Belediyeler yalnızca büyükşehir belediyesi izniyle arıtma tesisi işletebilir.',
        ],
        0,
        'Belediyeler 5393 m.15 ve kamu ihale/imtiyaz mevzuatı çerçevesinde hizmetlerin farklı aşamalarını teknik ve mali verimlilik gereği emanet, hizmet alımı, kiralama veya imtiyaz usullerinden uygun olanıyla yürütebilirler.',
        '5393 s. K. m. 15'
      ),
      q(
        13,
        14,
        'İleri',
        '5393 sayılı Kanun m.15/1-g ve Katı Atık/Çevre mevzuatı uyarınca belediyenin beldede oluşan katı atıkların toplanması, taşınması, ayrıştırılması ve bertaraf edilmesi yetkisine sahip olması kapsamında, bu hizmetlerin finansmanı amacıyla tarh edebileceği yasal bedel ve vergi mekanizması aşağıdakilerden hangisidir?',
        [
          '2464 sayılı Kanun kapsamındaki Çevre Temizlik Vergisi ve çevre mevzuatına dayalı evsel katı atık tarife ücretleri',
          'Yalnızca gümrük giriş vergisi',
          'Kurumlar vergisi stopaj payı',
          'Köy Kanunu kapsamındaki salma yükümlülüğü',
          'Özel tüketim vergisi ilavesi',
        ],
        0,
        'Katı atıkların toplanması ve bertarafı karşılığında 2464 sayılı Kanun Mükerrer m.44 gereği Çevre Temizlik Vergisi ile 2872 sayılı Çevre Kanunu m.11 uyarınca katı atık bertaraf tarifeleri tahsil edilir.',
        '5393 s. K. m. 15/g · 2464 s. K. · 2872 s. K.'
      ),
      q(
        13,
        15,
        'Orta',
        '5393 sayılı Kanun m.51/3 uyarınca belediye zabıta teşkilatının kurulması, kadro ve rütbe düzeni ile kıyafet standartlarını belirleyen düzenleyici işlem hangi makam tarafından yürürlüğe konulur?',
        [
          'Belediye encümeni yönergesiyle',
          'Çevre, Şehircilik ve İklim Değişikliği Bakanlığı (ilgili bakanlık / müşterek yönetmelik düzeni) tarafından çıkarılan yönetmelikle',
          'Her ilçe kaymakamının ayrı ayrı çıkaracağı genelgeyle',
          'Türkiye Belediyeler Birliği tüzüğüyle',
          'İl özel idaresi genel sekreterliği kararıyla',
        ],
        1,
        '5393 sayılı Kanun m.51 ve m.52 uyarınca belediye zabıta ve itfaiye teşkilatının çalışma usul ve esasları, görevde yükselme, kıyafet ve standartları ilgili bakanlıkça çıkarılan yönetmeliklerle ülke genelinde yeknesak olarak düzenlenir.',
        '5393 s. K. m. 51–52'
      ),
      q(
        13,
        16,
        'İleri',
        'Olay: (K) Belediyesi zabıta ekipleri, belediye meclisince yayımlanan emir ve yasaklara aykırı olarak kaldırımı tamamen işgal eden bir işletme hakkında tutanak düzenlemiştir.\n\n1608 sayılı Kanun ve 5326 sayılı Kabahatler Kanunu ile bağlantılı olarak 5393 sayılı Kanun m.15/b ve m.34/e uyarınca belediyenin uygulayacağı idari para cezasına karar vermeye yetkili belediye organı aşağıdakilerden hangisidir?',
        [
          'Belediye meclisi',
          'Belediye encümeni',
          'İlçe tüketici hakem heyeti',
          'Kent konseyi yürütme kurulu',
          'Belediye mali hizmetler müdürü',
        ],
        1,
        '5393 sayılı Kanun m.34/e uyarınca kanunlarda öngörülen cezaları (belediye yasaklarına aykırılık sebebiyle uygulanan idari para cezalarını) verme görevi belediye encümenine aittir (zabıta tutanağı üzerine encümen karar verir).',
        '5393 s. K. m. 15/b, m. 34/e'
      ),
      q(
        13,
        17,
        'İleri',
        '5393 sayılı Kanun m.15/1-p uyarınca belediyenin belde sınırları içinde toplu taşıma hizmetlerini yürütmek için sahip olduğu yetkiler arasında aşağıdakilerden hangisi bulunmaz?',
        [
          'Bilet ve zaman tarifelerini belirlemek',
          'Hat ve güzergâhları tespit etmek',
          'Durak yerlerini belirlemek ve karayolu toplu taşıma araçlarının sayılarını düzenlemek',
          'Toplu taşıma hatlarını kiraya vermek veya imtiyaz suretiyle işlettirmek',
          'Şehirlerarası demiryolu seferlerinin ulusal tarifelerini tek başına değiştirmek',
        ],
        4,
        'Şehirlerarası demiryolu seferlerinin ulusal tarifeleri merkezî idare/TCDD alanındadır; belediye ise m.15/f-p uyarınca belde içi toplu taşıma hat, durak, tarife ve işletme yetkilerine sahiptir (büyükşehirlerde UKOME koordinasyonu saklıdır).',
        '5393 s. K. m. 15/f, p'
      ),
      q(
        13,
        18,
        'İleri',
        'Olay: (V) İlçe Belediyesi zabıta memuru, görevini ifa ettiği sırada bir iş yeri sahibi tarafından fiilî saldırıya uğramış ve yaralanmıştır.\n\n5393 sayılı Kanun m.51/4 çerçevesinde belediye zabıta personeline karşı işlenen suçların ceza hukuku bakımından hukuki niteliği nedir?',
        [
          'Özel güvenlik görevlilerine karşı işlenen basit kabahat sayılır.',
          'Belediye zabıta personeline karşı görevleri nedeniyle işlenen suçlar, Devlet memurlarına karşı işlenmiş suçlar gibi kovuşturulur ve cezalandırılır.',
          'Yalnızca tazminat davasına konu edilir, kamu davası açılamaz.',
          'Şikâyet edilmedikçe hiçbir adli işlem başlatılmaz.',
          'Sadece belediye encümenince para cezası kesilir.',
        ],
        1,
        '5393 sayılı Kanun m.51 (ve TCK m.6/1-c kamu görevlisi tanımı) uyarınca belediye zabıta personeline karşı görevleri sırasında veya görevlerinden dolayı işlenen suçlar kamu görevlisine/Devlet memuruna karşı işlenmiş suçlar hükmünde takibata uğrar.',
        '5393 s. K. m. 51 · TCK m. 6'
      ),
      q(
        13,
        19,
        'İleri',
        '5393 sayılı Kanun m.52/son ve 53. madde uyarınca belediye itfaiye teşkilatı bulunan bir ilçede itfaiye personelinin belediye başkanının talimatıyla sürekli olarak belediye bahçe temizliği veya evrak dağıtımında (asli görevi dışında) çalıştırılması hakkında aşağıdaki hukuki değerlendirmelerden hangisi doğrudur?',
        [
          '5393 sayılı Kanun gereğince zabıta ve itfaiye personeli, hizmetin niteliği ve acil müdahale hazır bulunuşluğu gözetilerek asli hizmetleri dışında keyfî biçimde başka işlerde görevlendirilemezler.',
          'Belediye başkanı itfaiye erlerini dilediği her birimde sınırsız süreyle sekreter olarak çalıştırabilir.',
          'İtfaiye memurları yalnızca yaz aylarında itfaiyecilik yapar.',
          'Zabıta memurları aynı zamanda belediye saymanı olarak imza atabilir.',
          'İtfaiye müdürlüğü belediye meclisi kararıyla muhtarlıklara devredilebilir.',
        ],
        0,
        'Zabıta ve itfaiye teşkilatları uzmanlık, vardiya ve acil hazır bulunuşluk gerektiren özel hizmet birimleri olduğundan bu personelin kadro ve görev unvanı dışında sürekli olarak çalıştırılması mevzuatla sınırlandırılmıştır.',
        '5393 s. K. m. 51–52'
      ),
      q(
        13,
        20,
        'İleri',
        'Olay: (N) Belediyesi, ilçe merkezindeki reklam panoları ve ilan yerlerinin belirlenmesi ile bu alanların vergilendirilmesi/kiraya verilmesi için bir düzenleme yapmaktadır.\n\n5393 sayılı Kanun m.15/1-n uyarınca belediyenin reklam ve ilan alanları üzerindeki yetkisi aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'İlan ve reklam panolarının yerlerini, boyutlarını ve esaslarını belirlemek belediye yetkisindedir; belediye kendi belirlediği yerler üzerinden ilan-reklam vergisi ve işgaliye/kira geliri elde edebilir.',
          'Belediyeler kendi sınırları içinde reklam panolarının konumunu belirleyemez.',
          'Reklam panoları yalnızca Ticaret Bakanlığı onayıyla asılabilir.',
          'İlan ve reklam vergisi tahsilatı belediye bütçesine değil köy derneğine aktarılır.',
          'Büyükşehir olmayan illerde belediyelerin reklam alanı kiralama yetkisi yoktur.',
        ],
        0,
        '5393 sayılı Kanun m.15/n uyarınca reklam panoları ve tanıtıcı tabelalar konusunda standartları koymak, izin vermek ve 2464 sayılı Kanun kapsamındaki ilan-reklam vergisi ile kira/işgaliye gelirlerini almak belediyenin yetkisindedir.',
        '5393 s. K. m. 15/n · 2464 s. K.'
      ),
    ],
  },
  {
    id: 'kanun-5393-test-14',
    testNumber: 14,
    title: 'Test 14 · Belediye Meclisinin Görevleri, Toplantı Düzeni, Gündem ve Denetim Komisyonu',
    articleRange: 'm. 18–25',
    focusSummary:
      'Meclisin devredilemez yetkileri, olağanüstü toplantı çağrısı, gündem belirleme, gizli oturum, ihtisas komisyonları, Denetim Komisyonu çalışma takvimi ve bilgi edinme araçları.',
    durationMinutes: 25,
    questions: [
      q(
        14,
        1,
        'İleri',
        'Olay: (F) İlçe Belediye Meclisi, iş yükünü hafifletmek amacıyla "imar planlarının onaylanması ve belediye vergi tarifelerinin belirlenmesi" yetkilerini bir meclis kararıyla süresiz olarak belediye encümenine devretmiştir.\n\n5393 sayılı Kanun m.18 ve idare hukuku yetki ilkeleri ışığında meclisin bu yetki devri kararının hukuki sonucu nedir?',
        [
          'Meclis kararıyla encümene devredildiği için geçerli ve bağlayıcıdır.',
          'Kanunların açıkça belediye meclisine verdiği asli karar yetkileri (bütçe, imar planı, borçlanma, tarife belirleme vb.) kanunda izin verilmedikçe encümene devredilemez; yapılan devir yetki yönünden hukuka aykırıdır.',
          'Yalnızca kaymakam onaylarsa encümen imar planını onaylayabilir.',
          'Vergi tarifesi devredilemez ancak imar planı onayı encümene devredilebilir.',
          'Encümen kararı ancak 30 gün sonra mecliste oylanırsa geçerli olur.',
        ],
        1,
        'İdare hukukunda yetki devrinin geçerli olabilmesi için kanunun buna açıkça izin vermesi şarttır; 5393 sayılı Kanun m.18’de belediye meclisine verilen imar planı onayı, bütçe, tarife ve borçlanma yetkileri encümene devredilemez.',
        '5393 s. K. m. 18'
      ),
      q(
        14,
        2,
        'İleri',
        '5393 sayılı Kanun m.18 uyarınca aşağıdakilerden hangisi belediye meclisinin görev ve yetkileri arasında YER ALMAZ?',
        [
          'Stratejik plan ile yatırım ve çalışma programlarını görüşüp kabul etmek',
          'Bütçe ve kesin hesabı kabul etmek, bütçede kurumsal kodlama yapılan birimler ile fonksiyonel sınıflandırmanın birinci düzeyleri arasında aktarma yapmak',
          'Şartsız bağışları kabul etmek',
          'Belediye adına imtiyaz verilmesine ve belediye yatırımlarının yap-işlet veya yap-işlet-devret modelleriyle yapılmasına karar vermek',
          'Norm kadro çerçevesinde belediyenin ve bağlı kuruluşlarının kadrolarının ihdas, iptal ve değiştirilmesine karar vermek',
        ],
        2,
        '5393 sayılı Kanun m.18/g uyarınca "şartlı bağışları" kabul etmek belediye meclisinin görevidir; "şartsız bağışları" kabul etmek ise m.38/l gereğince belediye başkanının görev ve yetkisidir.',
        '5393 s. K. m. 18, m. 38'
      ),
      q(
        14,
        3,
        'İleri',
        'Olay: (C) İlçe Belediye Meclisinin 24 üyesi bulunmaktadır. Kasım ayı bütçe görüşmesi sırasında meclis üyesi olan iki üye mazeretsiz toplantıya gelmemiş, belediye başkanı da il dışında görevli olduğu için toplantıya birinci başkan vekili başkanlık etmiştir. Oylamada bir madde için 6 kabul, 4 ret, 12 çekimser oy çıkmıştır.\n\n5393 sayılı Kanun m.22 toplantı ve karar yeter sayıları dikkate alındığında bu oylamanın hukuki sonucu aşağıdakilerden hangisidir?',
        [
          '6 kabul oyu 4 ret oyundan fazla olduğu için teklif kabul edilmiştir.',
          'Toplantıda 22 üye bulunduğu için karar yeter sayısı katılanların salt çoğunluğu olan 12 kabul oyudur (ve her hâlde üye tam sayısının dörtte biri olan 6’dan az olamaz); yalnızca 6 kabul oyu çıktığı için teklif kabul edilmemiştir.',
          'Çekimser oylar kabul oyu sayıldığından karar 18 oyla geçmiştir.',
          'Başkan vekili katıldığı oylamada çift oy kullanma hakkıyla teklifi geçirmiştir.',
          'Bütçe görüşmelerinde toplantı yeter sayısı aranmaz.',
        ],
        1,
        '5393 sayılı Kanun m.22 uyarınca meclis üye tam sayısının salt çoğunluğuyla toplanır (24 için 13; burada 22 üye mevcut) ve katılanların salt çoğunluğuyla karar verir (22 katılımcının salt çoğunluğu en az 12 kabul oyudur; çekimser oylar ret yönünde etki doğurur ve yalnızca eşitlik hâlinde başkanın tarafı çoğunluk sayılır). Dolayısıyla 6 kabul oyuyla karar alınamamıştır.',
        '5393 s. K. m. 22'
      ),
      q(
        14,
        4,
        'İleri',
        '5393 sayılı Kanun m.20 uyarınca belediye meclisinin "olağanüstü toplantıya" çağrılması süreciyle ilgili aşağıdaki kurallardan hangisi doğrudur?',
        [
          'Belediye başkanı acil durumlarda lüzum görmesi hâlinde meclisi bir defada üç gün süreyle veya meclis üyelerinin üçte birinin yazılı teklifiyle toplantıya çağırabilir; çağrı ve gündem en az üç gün önceden üyelere duyurulur ve bu toplantıda yalnız çağrıyı gerektiren konular görüşülür.',
          'Olağanüstü toplantı çağrısı yalnız İçişleri Bakanlığı tarafından yapılabilir ve 15 gün sürer.',
          'Olağanüstü toplantıda üyeler gündeme istedikleri her yeni maddeyi ekleyebilir.',
          'Olağanüstü toplantı çağrısı yalnızca ağustos tatil ayında yapılabilir.',
          'Belediye encümeni tek başına meclisi olağanüstü toplantıya çağırabilir.',
        ],
        0,
        '5393 sayılı Kanun m.20 uyarınca belediye başkanı acil durumlarda lüzum gördüğü hâllerde belediye meclisini bir defada üç gün süreyle toplantıya çağırabilir; çağrı en az üç gün önce üyelere yazılı/elektronik duyurulur ve bu toplantıda yalnız çağrıya konu acil işler görüşülür.',
        '5393 s. K. m. 20'
      ),
      q(
        14,
        5,
        'İleri',
        'Olay: Belediye meclisinin olağan aylık toplantısında 5 meclis üyesi ortak bir önerge vererek ilçedeki imar yolunun genişletilmesi konusunun aynı birleşimin gündemine alınmasını istemiştir. Belediye başkanı ise "gündemi sadece ben hazırlarım" diyerek önergenin oylamaya sunulmasına dahi izin vermemiştir.\n\n5393 sayılı Kanun m.21 çerçevesinde belediye başkanının bu tutumu hukuka uygun mudur?',
        [
          'Evet, gündem üzerinde başkanın mutlak veto yetkisi vardır.',
          'Hayır; meclis üyeleri de belediyeye ait işlerle ilgili konularda önerge vererek konunun gündeme alınmasını isteyebilirler ve bu önergeler toplantıya katılanların salt çoğunluğuyla kabul edilirse gündeme alınır.',
          'Önergeler yalnızca kaymakam tarafından gündeme eklenebilir.',
          'Meclis üyelerinin gündem önerisi verebilmesi için üye tam sayısının dörtte üçünün imzası gerekir.',
          'Gündeme madde eklenmesi yalnız bütçe toplantılarında mümkündür.',
        ],
        1,
        '5393 sayılı Kanun m.21/2 uyarınca belediye meclisi üyeleri de belediyeye ait işlerle ilgili konularda gündeme madde alınmasını önerebilirler; öneri meclise katılanların salt çoğunluğuyla kabul edilirse gündeme alınır. Başkanın bu öneriyi oylatmadan reddetmesi hukuka aykırıdır.',
        '5393 s. K. m. 21'
      ),
      q(
        14,
        6,
        'İleri',
        '5393 sayılı Kanun m.25 uyarınca belediyenin bir önceki yıl gelir ve giderleri ile bunlara ilişkin hesap kayıt ve işlemlerini incelemek üzere oluşturulan "Denetim Komisyonu" hakkında aşağıdaki kurallardan hangisi YANLIŞTIR?',
        [
          'Denetim komisyonu il ve ilçe belediyeleri ile nüfusu 10.000’in üzerindeki belediyelerde her ocak ayı toplantısında belediye meclisi tarafından gizli oyla seçilir.',
          'Komisyon en az üç, en fazla beş üyeden oluşur ve siyasi parti grupları ile bağımsız üyelerin meclisteki üye sayısına oranlanarak temsil edilmesi esasına dayanır.',
          'Komisyon çalışmaları kırk beş iş gününü geçmemek üzere mart ayı sonuna kadar tamamlanır ve raporunu mart ayı sonuna kadar meclis başkanlığına sunar.',
          'Denetim komisyonu belediye başkanı ve birim amirlerinden bilgi-belge isteyebilir, gerektiğinde kamu kuruluşları dışındaki uzman kişilerden de görüş alabilir.',
          'Denetim komisyonu raporunda suç teşkil eden hususlar tespit ederse belediye encümenine yargı yetkisi vererek doğrudan hapis cezası kararı çıkartır.',
        ],
        4,
        '5393 sayılı Kanun m.25 uyarınca Denetim Komisyonu denetim sonuçlarını mart ayı sonuna kadar meclis başkanlığına rapor olarak sunar; suç teşkil eden hususlarla ilgili olarak meclis başkanlığınca yetkili mercilere suç duyurusunda bulunulur (encümene yargı/ceza verme yetkisi devredilemez).',
        '5393 s. K. m. 25'
      ),
      q(
        14,
        7,
        'İleri',
        '5393 sayılı Kanun m.24 uyarınca belediye meclisinde oluşturulan "İhtisas Komisyonları"nın çalışma düzeni ve hukuki niteliği hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İhtisas komisyonları meclis üyeleri arasından en az üç en fazla beş kişiden (büyükşehirlerde 5–9) oluşturulur; il ve ilçe belediyeleri ile nüfusu 10.000’in üzerindeki belediyelerde plan ve bütçe ile imar komisyonlarının kurulması zorunludur.',
          'Komisyon üyelerinin tamamı belediye çalışanları arasından başkan tarafından atanır.',
          'İhtisas komisyonlarının hazırladığı raporlar mecliste görüşülmeden doğrudan yürürlüğe girer.',
          'İmar komisyonuna havale edilen işler en geç 6 ay içinde sonuçlandırılmak zorundadır.',
          'Bağımsız belediye meclis üyeleri ihtisas komisyonlarına hiçbir biçimde üye veremez.',
        ],
        0,
        '5393 sayılı Kanun m.24 gereğince ihtisas komisyonları bir yılı geçmemek üzere meclis üyelerinden en az 3 en fazla 5 kişi olarak kurulur; il/ilçe ve nüfusu 10.000 üzeri belediyelerde plan-bütçe ile imar komisyonu zorunludur. Komisyon raporları tavsiye niteliğinde olup karar yetkisi meclise aittir.',
        '5393 s. K. m. 24'
      ),
      q(
        14,
        8,
        'İleri',
        'Olay: Belediye meclisinin nisan ayı oturumunda, meclisin kendi içinden seçeceği bir ihtisas komisyonu ve encümen üyelikleri için seçim yapılmaktadır.\n\n5393 sayılı Kanun m.19 ve m.24 uyarınca belediye meclisi başkanlık divanının görev süresi ile encümen ve ihtisas komisyonu seçimlerindeki görev süreleri sırasıyla nasıldır?',
        [
          'Başkanlık divanı seçim sonuçlarından itibaren ilk iki yıl için (sonraki dönem kalan süreye kadar); encümen ve ihtisas komisyonu üyeleri ise bir yıl için seçilir.',
          'Tümü beş yıl boyunca değişmeksizin görev yapar.',
          'Başkanlık divanı her ay, encümen her beş yılda bir seçilir.',
          'Encümen üyeleri 2 yıl, ihtisas komisyonları 5 yıl için seçilir.',
          'Başkanlık divanını kaymakam her yıl yeniden atar.',
        ],
        0,
        '5393 sayılı Kanun m.19 gereğince meclis seçim sonuçlarının ilanını takip eden 5. gün toplanır ve ilk iki yıl için başkanlık divanını (ilk 2 yıldan sonra mahalli seçime kadar görev yapacak divanı) seçer; encümen üyeleri (m.33) ve ihtisas komisyonu üyeleri (m.24) ise bir yıl için seçilir.',
        '5393 s. K. m. 19, m. 24, m. 33'
      ),
      q(
        14,
        9,
        'İleri',
        '5393 sayılı Kanun m.26’da düzenlenen belediye meclisinin "bilgi edinme ve denetim yolları" arasında aşağıdakilerden hangisi YER ALIR?',
        [
          'Soru, genel görüşme, faaliyet raporunu değerlendirme ve denetim komisyonu',
          'Gensoru ve güvenoyu düşürme önergesi',
          'Meclis soruşturması ile Yüce Divana sevk',
          'Anayasa Mahkemesine iptal davası açma',
          'Cumhurbaşkanlığı kararnamesi çıkarma',
        ],
        0,
        '5393 sayılı Kanun m.26 uyarınca belediye meclisi bilgi edinme ve denetim yetkisini faaliyet raporunu değerlendirme, denetim komisyonu, soru ve genel görüşme yollarıyla kullanır (gensoru ve güvenoyu mekanizmaları 5393’te yer almaz).',
        '5393 s. K. m. 26'
      ),
      q(
        14,
        10,
        'İleri',
        '5393 sayılı Kanun m.26 kapsamında belediye meclis üyelerinin belediye başkanına "soru" yöneltme hakkı kullanıldığında, başkanın bu soruya cevap verme usul ve süresi nedir?',
        [
          'Meclis üyeleri meclis başkanlığına sözlü veya yazılı soru önergesi verebilir; soru, belediye başkanı veya görevlendireceği kişi tarafından sözlü veya yazılı olarak cevaplandırılır.',
          'Başkan yalnızca yıl sonunda yazılı cevap verebilir.',
          'Soru önergeleri yalnız meclisteki en büyük parti grubunca verilebilir.',
          'Sorular kaymakam aracılığıyla 60 gün içinde yanıtlanır.',
          'Bireysel meclis üyelerinin soru sorma hakkı yoktur.',
        ],
        0,
        '5393 sayılı Kanun m.26/2 uyarınca meclis üyeleri, meclis başkanlığına sözlü veya yazılı soru önergesi vererek belediye işleriyle ilgili bilgi isteyebilirler; soru belediye başkanı veya görevlendireceği kişi tarafından sözlü ya da yazılı olarak cevaplandırılır.',
        '5393 s. K. m. 26'
      ),
      q(
        14,
        11,
        'İleri',
        'Olay: (H) İlçe Belediye Meclisi toplantısında görüşülen bir ihtisas komisyonu konusu kapsamında meclis dışından, konusunda uzman bir şehir plancısı ile mahalle muhtarının komisyon toplantısına katılıp görüş bildirmesi kararlaştırılmıştır.\n\n5393 sayılı Kanun m.24/3 uyarınca ihtisas komisyonu toplantılarına dışarıdan katılabilen bu kişilerin statüsü aşağıdakilerin hangisinde doğru açıklanmıştır?',
        [
          'Oy hakları olmaksızın komisyon toplantılarına katılıp görüş bildirebilirler.',
          'Komisyon üyeleriyle eşit oy hakkına sahip olurlar.',
          'Dışarıdan uzman veya muhtar komisyon toplantısına kesinlikle alınamaz.',
          'Yalnızca kaymakamlık yazılı izniyle dinleyici locasında oturabilirler.',
          'Görüş bildirirlerse huzur hakkı ücreti ödenmesi zorunludur.',
        ],
        0,
        '5393 sayılı Kanun m.24/3 uyarınca ihtisas komisyonu toplantılarına mahalle muhtarları, ildeki kamu kuruluşlarının amirleri ile kamu kurumu niteliğindeki meslek kuruluşları, üniversiteler, sendikalar ve ilgili STK temsilcileri oy hakkı olmaksızın katılıp görüş bildirebilirler.',
        '5393 s. K. m. 24/3'
      ),
      q(
        14,
        12,
        'Orta',
        '5393 sayılı Kanun m.20 ve m.23 uyarınca belediye meclisi toplantı tutanakları ve alınan kesinleşmiş kararların kamuoyuna duyurulma usulü aşağıdakilerden hangisidir?',
        [
          'Kesinleşen meclis kararlarının özetleri, yedi gün içinde uygun araçlarla halka duyurulur.',
          'Kararlar yalnızca gizli arşivde saklanır, halka açıklanamaz.',
          'Bütün meclis kararlarının Resmî Gazete’de yayımlanması şarttır.',
          'Duyuru yalnızca yerel gazetede altı ay sonra yapılır.',
          'Meclis tutanakları üye olmayan vatandaşların incelemesine tamamen kapalıdır.',
        ],
        0,
        '5393 sayılı Kanun m.23/son uyarınca kesinleşen meclis kararlarının özetleri yedi gün içinde uygun araçlarla halka duyurulur.',
        '5393 s. K. m. 23/son'
      ),
      q(
        14,
        13,
        'İleri',
        '5393 sayılı Kanun m.19 ve m.20 çerçevesinde belediye meclisinin ilk toplantısını kim yönetir ve başkanlık divanında yer alan meclis kâtipleri ile başkan vekilleri nasıl seçilir?',
        [
          'Mahalli idareler genel seçiminin ardından meclis en yaşlı üyenin başkanlığında toplanır; ancak genel olarak belediye başkanı meclisin doğal başkanıdır. Seçim sonrası ilk toplantıda gizli oyla birinci ve ikinci başkan vekilleri ile en az iki kâtip üye seçilir.',
          'İlk toplantıyı ilçe jandarma komutanı yönetir.',
          'Başkan vekillerini belediye başkanı bizzat atar.',
          'Divan seçimleri açık oylamayla ve el kaldırılarak yapılır.',
          'Meclis kâtipleri belediyenin kadrolu memurları arasından seçilir.',
        ],
        0,
        '5393 sayılı Kanun m.19 uyarınca belediye başkanı meclisin başkanıdır; seçim sonuçlarının ilanını takip eden 5. gün toplanan meclis üyeleri kendi aralarından gizli oyla birinci ve ikinci başkan vekili ile en az iki kâtip üyeyi seçer.',
        '5393 s. K. m. 19'
      ),
      q(
        14,
        14,
        'İleri',
        'Olay: (K) İlçe Belediye Meclisi toplantısında imar komisyonuna havale edilen bir plan değişikliği teklifi üzerinden 20 gün geçmiş olmasına rağmen komisyon raporu henüz meclise sunulmamıştır.\n\n5393 sayılı Kanun m.24/2 uyarınca ihtisas komisyonlarının kendilerine havale edilen imar ve diğer işleri sonuçlandırma azami süreleri sırasıyla ne kadardır?',
        [
          'İmar işleri en çok on iş günü içinde, diğer işler en çok beş iş günü içinde sonuçlandırılır; aksi hâlde konu meclis başkanı tarafından doğrudan meclis gündemine alınır.',
          'Her iki iş türü için de süre 60 gündür.',
          'İmar komisyonu isterse dosyayı bir yıl bekletebilir.',
          'Süre aşılırsa dosya otomatik olarak reddedilmiş sayılır.',
          'İmar komisyonu karar veremezse dosyayı valiliğe devreder.',
        ],
        0,
        '5393 sayılı Kanun m.24 uyarınca ihtisas komisyonları kendilerine havale edilen işlerden imarla ilgili olanları en çok on iş günü, diğer konuları en çok beş iş günü içinde sonuçlandırır; bu sürelerin bitiminde rapor verilmezse konu meclis başkanınca doğrudan meclis gündemine alınır.',
        '5393 s. K. m. 24'
      ),
      q(
        14,
        15,
        'İleri',
        '5393 sayılı Kanun m.21 uyarınca belediye meclisi üyelerinin "gündem dışı konuşma" talepleri veya acil konuları gündeme aldırma imkânlarıyla ilgili aşağıdaki yargılardan hangisi doğrudur?',
        [
          'Gündem belediye başkanınca hazırlanıp üyelere en az üç gün önceden bildirilir; toplantı sırasında belediye başkanı ve üyelerce önerilip meclise katılanların salt çoğunluğuyla kabul edilen belediyeye ait işler gündeme alınır.',
          'Gündem yalnızca toplantı günü salonda dağıtılır.',
          'Gündeme madde eklenebilmesi için bütün siyasi partilerin oy birliği şarttır.',
          'Kaymakamlık onaylamadıkça meclis gündemindeki hiçbir madde görüşülemez.',
          'Bütçe görüşmelerinde gündeme sonradan madde eklenmesi halinde toplantı süresi 60 güne uzar.',
        ],
        0,
        '5393 sayılı Kanun m.21 uyarınca ilk toplantı günü dışındaki gündem en az 3 gün önce üyelere bildirilir; toplantıda başkan ve üyelerin teklifi üzerine katılanların salt çoğunluğunun kabulüyle yeni konular gündeme eklenebilir.',
        '5393 s. K. m. 21'
      ),
      q(
        14,
        16,
        'İleri',
        'Olay: (P) Belediyesi meclis toplantısı sırasında, iki meclis üyesi arasında kişisel ticari menfaat içeren bir taşınmaz takası oylamaya sunulmaktadır. Üyelerden biri söz konusu taşınmazın hissedarıdır.\n\n5393 sayılı Kanun m.27 uyarınca meclis başkan ve üyelerinin görüşmelere katılma yasağı nasıl uygulanır?',
        [
          'Üye, yalnızca kendi şahsıyla veya ikinci dereceye kadar (bu derece dâhil) kan ve kayın hısımlarıyla ilgili konuların görüşüldüğü meclis toplantılarına katılamaz ve oy kullanamaz.',
          'Üye kendi taşınmazı hakkında görüş bildirip sadece oylamada çekimser kalabilir.',
          'Üye yalnızca belediye başkanı isterse toplantıdan çıkarılır.',
          'Yalnızca birinci derece akrabalar için yasak vardır, kendi şahsı hariç tutulur.',
          'Üye toplantıya katılıp oy kullanırsa sadece huzur hakkı kesilir, karar geçerli kalır.',
        ],
        0,
        '5393 sayılı Kanun m.27 uyarınca belediye başkanı ve meclis üyeleri, münhasıran kendileriyle, ikinci derece dâhil kan ve kayın hısımlarıyla ve temsilcisi oldukları kuruluşlarla ilgili işlerin görüşüldüğü meclis toplantılarına katılamazlar.',
        '5393 s. K. m. 27'
      ),
      q(
        14,
        17,
        'İleri',
        '5393 sayılı Kanun m.20 ve m.32 uyarınca belediye meclis üyelerine katıldıkları toplantılar için ödenen "huzur hakkı" ile ilgili temel kanuni sınır aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Meclis başkanı ve üyelerine meclis ve komisyon toplantılarına katıldıkları her gün için, belediye başkanına ödenmekte olan aylık brüt ödeneğin günlük tutarının üçte birini geçmemek üzere meclis tarafından belirlenecek miktarda huzur hakkı ödenir (huzur hakkı ödenecek gün sayısı bütçe-ihtisas sınırlarına tabidir).',
          'Her meclis üyesine belediye başkanının tam maaşı kadar aylık sabit maaş ödenir.',
          'Huzur hakkı miktarını kaymakam her ay serbestçe belirler.',
          'İhtisas komisyonu toplantıları için hiçbir hâlde huzur hakkı ödenemez.',
          'Belediye başkanına kendi katıldığı her meclis toplantısı için ayrıca ek huzur hakkı ödenir.',
        ],
        0,
        '5393 sayılı Kanun m.32 uyarınca meclis başkanı (belediye başkanı hariç; meclis üyelerine!) ve üyelerine katıldıkları her birleşim/komisyon günü için belediye başkanı brüt aylık ödeneğinin günlük tutarının 1/3’ünü aşmamak kaydıyla huzur hakkı ödenir.',
        '5393 s. K. m. 32'
      ),
      q(
        14,
        18,
        'İleri',
        'Olay: Bir ilçe belediyesinin Denetim Komisyonu çalışmaları sırasında belediye yazı işleri müdürü, "encümen ihale dosyalarının gizli olduğunu" ileri sürerek belgeleri komisyona vermekten imtina etmiştir.\n\n5393 sayılı Kanun m.25 çerçevesinde bu tutumun hukuki değerlendirmesi nedir?',
        [
          'Encümen belgeleri yalnızca Sayıştaya gösterilebilir; Denetim Komisyonu isteyemez.',
          'Denetim komisyonu belediye birimleri ve bağlı kuruluşlarından her türlü bilgi ve belgeyi isteyebilir; bu istekler geciktirilmeksizin yerine getirilir.',
          'Yazı işleri müdürü kaymakam onayı olmadıkça hiçbir evrakı veremez.',
          'Komisyon yalnızca son 3 aylık banka dekontlarına bakabilir.',
          'Gizli ihale belgelerini yalnızca belediye başkanı inceleyebilir.',
        ],
        1,
        '5393 sayılı Kanun m.25/3 uyarınca Denetim Komisyonu belediye birimleri ve bağlı kuruluşlarından her türlü bilgi ve belgeyi isteyebilir; idare birimleri bu talepleri gecikmeksizin karşılamakla yükümlüdür.',
        '5393 s. K. m. 25'
      ),
      q(
        14,
        19,
        'Orta',
        '5393 sayılı Kanun m.22/son hükmü uyarınca belediye meclisinde yapılan oylamaların türü ve genel usulü aşağıdakilerden hangisidir?',
        [
          'Oylama her zaman gizlidir.',
          'Mecliste oylamalar kural olarak işaretle (açık) oyla yapılır; gizli oy veya ad okunarak açık oy ise meclisçe karar verilmesi veya kanunda özel olarak belirtilen seçim/oylamalar için uygulanır.',
          'Yalnızca elektronik oylama geçerlidir.',
          'Başkan hangi oylama şeklini seçerse meclisin reddetme imkânı yoktur.',
          'Ad okunarak oylama yalnızca olağanüstü toplantılarda yapılabilir.',
        ],
        1,
        '5393 sayılı Kanun m.22 ve Meclis Çalışma Yönetmeliği uyarınca oylama usulleri gizli, işaretle açık ve ad okunarak oylamadır; kanunda gizli oylama öngörülen seçimler (başkan vekili, encümen, denetim komisyonu vb.) dışında asıl kural işaretle oylamadır.',
        '5393 s. K. m. 22'
      ),
      q(
        14,
        20,
        'İleri',
        '5393 sayılı Kanun m.26 uyarınca belediye meclisinde "genel görüşme" açılabilmesi için en az hangi çoğunluk veya talep şartı aranmaktadır?',
        [
          'Meclis üyelerinden en az üçte birinin meclis başkanlığına vereceği önerge üzerine meclis kararıyla genel görüşme açılabilir.',
          'Tek bir vatandaşın dilekçe vermesiyle kendiliğinden açılır.',
          'Yalnızca kaymakamlık genelgesiyle açılır.',
          'Üye tam sayısının beşte dördünün imzası gerekir.',
          'Yalnızca ağustos ayında genel görüşme yapılabilir.',
        ],
        0,
        '5393 sayılı Kanun m.26/3 uyarınca meclis üyelerinin en az üçte biri, meclis başkanlığına istekte bulunarak belediyenin işleriyle ilgili bir konuda genel görüşme açılmasını isteyebilir.',
        '5393 s. K. m. 26'
      ),
    ],
  },
];
