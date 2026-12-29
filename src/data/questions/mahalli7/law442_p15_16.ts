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

export const LAW_442_P15_16: AnayasaTestPack[] = [
  {
    id: 'kanun-442-test-15',
    testNumber: 15,
    title: 'Test 15 · Muhtar ve İhtiyar Meclisi Üzerindeki İdari Vesayet Rejimi',
    articleRange: 'm. 40–46',
    focusSummary:
      'Köy muhtarının köylü faydasına olmayan kararlarının kaymakam veya vali tarafından bozulması, idari vesayette ikame yasağı, görevini yapmayan muhtara yazılı ihtar, ilçe/il idare kurulu kararıyla görevden alma usulü ve muhtarın devlet görevleriyle köy görevleri ayrımı.',
    durationMinutes: 25,
    questions: [
      q(
        15,
        1,
        'İleri',
        'Olay: (A) ilçesine bağlı (K) köyünün muhtarı, köy halkının içme suyu hattını besleyen kaynağın bakım bütçesini ihmal ederek köy bütçesinden tamamen lüks ve köylünün ortak ihtiyacına hizmet etmeyen bir harcama kararı almış; köylülerden bir kısmı durumu ilçe kaymakamlığına şikâyet etmiştir. Kaymakam, muhtarın bu kararının köyün faydasına olmadığı kanaatine varmıştır.\n\n442 sayılı Köy Kanunu’nun 40. maddesi uyarınca kaymakamın bu durumda izleyebileceği hukuka uygun yetki sınırı aşağıdakilerden hangisidir?',
        [
          'Muhtarın kararını bozup aynı anda muhtar yerine geçerek yeni bir bakım ihalesi kararı alabilir.',
          'Muhtarı doğrudan tek taraflı kararıyla görevden uzaklaştırıp yerine birinci azayı muhtar atayabilir.',
          'Muhtarın aldığı kararı bozabilir; ancak muhtarın yerine geçip kendisi bizzat yeni karar veremez.',
          'Kararı bozmadan önce mutlaka il genel meclisinin üçte iki çoğunlukla onayını almak zorundadır.',
          'Köy muhtarının kararları üzerinde yalnızca adli yargı yerlerinin iptal yetkisi bulunduğundan işlem tesis edemez.'
        ],
        2,
        '442 sayılı Köy Kanunu m. 40 gereğince muhtarın köylünün faydasına olmayan kararlarını kaymakam (merkez ilçede vali) bozabilir. Ancak idari vesayetin temel ilkesi olan ikame yasağı m. 40’ta açıkça somutlaşmıştır: Vesayet makamı muhtarın yerine geçip bizzat karar alamaz; kararın tekrar köy organlarınca alınması gerekir.',
        '442 s. Köy K. m. 40'
      ),
      q(
        15,
        2,
        'İleri',
        'Olay: İl merkezine doğrudan bağlı (M) köyünün muhtarı, kanunen yapmakla yükümlü olduğu salgın hastalık ihbarını ve köy yolunun güvenliğiyle ilgili zorunlu işleri kasten yerine getirmemektedir. Merkez ilçe köyleriyle doğrudan ilgilenen idari makam, muhtara yazılı ikazda bulunmasına rağmen muhtar aynı ihmalkâr tutumu sürdürmüştür.\n\n442 sayılı Kanun’un 41. maddesine göre il merkezine bağlı köylerde görevini yapmayan muhtarın işten çıkarılma yetkisi kime ve hangi usule tabidir?',
        [
          'Valinin yazılı uyarısından sonra görev savsaklanması sürerse il idare kurulu kararıyla muhtarlıktan çıkarılır.',
          'Merkez ilçe kaymakamının tek taraflı onayıyla doğrudan görevden alınır ve 5 yıl seçme hakkı kısıtlanır.',
          'İçişleri Bakanının teklifi ve Danıştay Birinci Dairesinin uygun görüşüyle görevine son verilir.',
          'İl encümeninin gizli oyla alacağı üçte iki çoğunluk kararı ve belediye başkanının tasdikiyle azledilir.',
          'Köy derneğinin olağanüstü toplanarak salt çoğunlukla alacağı güvensizlik oyu ile doğrudan düşürülür.'
        ],
        0,
        '442 sayılı Kanun m. 41 uyarınca görevini yapmayan muhtara ilçede kaymakam, il merkezinde vali tarafından yazılı ihtarda bulunulur. İhtara rağmen iş görmeyen muhtar, ilçelerde ilçe idare kurulu, il merkezine bağlı köylerde ise il idare kurulu kararıyla muhtarlıktan çıkarılır.',
        '442 s. Köy K. m. 41'
      ),
      q(
        15,
        3,
        'İleri',
        'Olay: (B) ilçesi (D) köyünde muhtarın, köy ortak merasının korunması konusunda görevini savsakladığı tespit edilmiştir. Kaymakam herhangi bir ön yazılı uyarı yapmaksızın dosyayı doğrudan ilçe idare kuruluna sevk etmiş ve kurul aynı gün muhtarın görevine son verilmesine karar vermiştir.\n\nİdare hukuku ve 442 sayılı Kanun m. 41 çerçevesinde bu işlemin hukuki geçerliliği hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İlçe idare kurulu kararı kesin vesayet işlemi olduğundan ihtar şartı aranmaksızın geçerlidir.',
          'Köy işleri acele hallerden sayıldığından kaymakamın sözlü uyarısı yazılı ihtar yerine geçer.',
          'Muhtar hakkında yalnızca adli soruşturma açılabilmesi için ihtar zorunlu olup idari azilde aranmaz.',
          'Görevden alma yetkisi kaymakamın bizzat kendisine ait olduğundan kurul kararı yetki gaspıdır.',
          'Kanun açıkça önce kaymakam veya valinin yazılı ihtarda bulunmasını öngördüğünden şekil ve usul yönünden sakattır.'
        ],
        4,
        '442 sayılı Kanun m. 41, görevini yapmayan muhtara önce kaymakam veya vali tarafından yazılı şekilde ihtar edilmesini (söyleyip yazdırmasını) zorunlu bir ön aşama olarak öngörmüştür. Yazılı uyarı yapılmadan ve buna rağmen aykırılığın sürdüğü saptanmadan ilçe idare kurulunca görevden alma kararı tesis edilmesi şekil/usul unsurundan hukuka aykırıdır.',
        '442 s. Köy K. m. 41'
      ),
      q(
        15,
        4,
        'İleri',
        '442 sayılı Köy Kanunu’nun 40–42. maddeleri çerçevesinde köy muhtarının hukuki statüsü ve gördüğü işlerin ikili niteliği dikkate alındığında, aşağıdakilerden hangisi köy muhtarının "devlet işleri" kapsamındaki görev ve sorumluluk rejimine özgü bir sonuçtur?',
        [
          'Muhtar devlet işlerini yürütürken yalnızca ihtiyar meclisinin ön onayına bağlı hareket eder.',
          'Muhtar devlet işlerinde merkezi idarenin taşra temsilcisi gibi hareket edip hiyerarşiye yakın bir denetime ve devlet görevi kaynaklı özel sorumluluk rejimine tabi olur.',
          'Muhtarın devlet işleri kapsamında düzenlediği resmî belgelerdeki sahtecilik yalnızca köy uzlaştırma kurulunca incelenir.',
          'Devlet işlerine ilişkin tebligat ve nüfus bildirimi görevlerini yapmaktan ihtiyar meclisi kararıyla tamamen muaf tutulabilir.',
          'Muhtarın devlet adına yaptığı işlemlere karşı açılacak tam yargı davalarında husumet her hâlükârda köy tüzel kişiliğine yöneltilir.'
        ],
        1,
        'Köy muhtarı bir yandan köy tüzel kişiliğinin yürütme organı olarak özerk yerel görevleri (köy işleri) yerine getirir ve burada idari vesayete tabidir; diğer yandan m. 35 ve devamı uyarınca devletin köydeki temsilcisi olarak kolluk, askerlik, tebligat ve nüfus gibi devlet işlerini görür ve bu alanda merkezi idarenin emir/talimatlarına bağlıdır.',
        '442 s. Köy K. m. 35, 40–42'
      ),
      q(
        15,
        5,
        'İleri',
        'Olay: (T) ilçesine bağlı (Y) köyünde muhtar, köylüye ağır mali yük getiren ve köy yararına açıkça aykırı olan bir kiralama kararı almış; kaymakam da m. 40 uyarınca bu kararı bozmuştur. Muhtar, "Kaymakam kararımı bozduysa bu konuda yeni bir çözüm üretme yetkisi de artık kaymakamlığa geçmiştir" diyerek yeni bir işlem yapmaktan kaçınmaktadır.\n\nMuhtarın bu savunmasının hukuken geçersiz olmasının temel anayasal ve kanuni dayanağı nedir?',
        [
          'İdari vesayet yetkisi yerel yönetimin kararını iptal edip yenisini doğrudan koymayı yasaklamaz; muhtar yanlış bilgi vermiştir.',
          'Kaymakam bozma kararını aldıktan sonra yeni kararı ancak İl Özel İdaresi Encümeni yerine geçerek tesis edebilir.',
          'Köy tüzel kişiliği Anayasa m. 127 kapsamında yalnızca ilçe belediyesine devredilmiş bir hizmet birimidir.',
          'Kaymakamın bozma yetkisi bir idari vesayet işlemidir; vesayet makamı yerel organın yerine geçerek (ikame) işlem tesis edemez, yeniden karar alma yetkisi köy organında kalır.',
          'Muhtarın bozulan kararının yerine geçecek işlemi köy derneğinin yılda bir kez yaptığı zorunlu bütçe oturumu belirler.'
        ],
        3,
        '442 sayılı Kanun m. 40’ta "köylünün faydasına olmayan kararları kaymakam bozar. Fakat onun yerine kendisi doğrudan doğruya karar veremez" hükmü yer alır. Bu düzenleme, Anayasa m. 127’deki idari vesayet sınırlarının (yerindelik/hukukilik denetimi sırasında ikame yasağının) kanundaki en net ifadelerinden biridir.',
        '442 s. Köy K. m. 40; Anayasa m. 127'
      ),
      q(
        15,
        6,
        'Orta',
        'Olay: (S) ilçesinde bulunan (E) köyü ihtiyar meclisi, köy korusundaki kuru ağaçların kesilip satılmasına karar vermiş; ancak ilçe kaymakamı bu kararın orman mevzuatına ve köyün uzun vadeli çıkarına aykırı olduğu gerekçesiyle bozulmasına karar vermiştir.\n\n442 sayılı Kanun’un 40. maddesine göre kaymakam tarafından verilen bu bozma kararından sonra sürecin hukuka uygun şekilde devamı nasıl sağlanır?',
        [
          'Kaymakam bozma kararının içine kendi belirlediği yeni satış bedelini ekleyerek kararı resen yürürlüğe koyar.',
          'Karar, köy ihtiyar meclisi veya muhtarınca yeniden görüşülüp hukuka ve köy menfaatine uygun yeni bir karar alınması için köy organına bırakılır.',
          'Bozma kararı üzerine ağaçların satışı yetkisi kendiliğinden Köylere Hizmet Götürme Birliği encümenine geçer.',
          'Bozma kararı doğrudan köy derneğinin referandumuna sunulur ve üçte iki çoğunluk çıkarsa kaymakamın işlemi düşer.',
          'İhtiyar meclisi aynı kararı sayıca değişiklik yapmadan ikinci kez alırsa kaymakamın onayı gerekmeksizin kesinleşir.'
        ],
        1,
        'Vesayet denetiminde kaymakam yalnızca muhtarın (veya köy organının) köylünün faydasına olmayan kararını bozar; m. 40 gereği yeniden karar alınması köy organlarının yetkisindedir. Vesayet makamı ısrarla bozulan metni kendisi ikame edemez.',
        '442 s. Köy K. m. 40'
      ),
      q(
        15,
        7,
        'İleri',
        'Olay: (P) ilçesi (R) köyü muhtarı hakkında görevini sürekli ihmal ettiği gerekçesiyle kaymakam tarafından yazılı ihtar çekilmiş, ihtara rağmen muhtarın köy bütçesini ve zorunlu sağlık/temizlik tedbirlerini yerine getirmediği tutanakla sabit olmuştur. Bunun üzerine ilçe idare kurulu muhtarı görevden almıştır.\n\nGörevden alınan muhtarın bu karara karşı idari yargı yoluna başvurması durumunda yetkili yargı yeri ve hukuki nitelik hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İlçe idare kurulu kararı yargı denetimi dışındadır; yalnızca İçişleri Bakanlığına hiyerarşik itiraz yapılabilir.',
          'Muhtarlık görevi özel hukuk statüsünde olduğundan uyuşmazlık köyün bağlı bulunduğu asliye hukuk mahkemesinde görülür.',
          'Görevden alma kararı ancak Yüce Divan sıfatıyla Anayasa Mahkemesinde iptal davasına konu edilebilir.',
          'Muhtar seçilmiş bir organ olduğu için kararın iptali yalnızca Yüksek Seçim Kurulu tarafından incelenir.',
          'İlçe idare kurulunun görevden alma kararı kesin ve yürütülebilir bir idari işlem olduğundan idare mahkemesinde iptal davasına konu edilebilir.'
        ],
        4,
        'İlçe veya il idare kurulunun 442 sayılı Kanun m. 41 uyarınca verdiği muhtarlıktan çıkarma kararı, seçilmiş bir yerel yönetim organının statüsüne son veren kesin ve yürütülebilir bir idari vesayet işlemidir. Anayasa m. 125 gereğince idarenin her türlü eylem ve işlemlerine karşı yargı yolu açık olduğundan görevli idare mahkemesinde iptal davası açılabilir.',
        '442 s. Köy K. m. 41; Anayasa m. 125'
      ),
      q(
        15,
        8,
        'İleri',
        '442 sayılı Köy Kanunu’nda köy muhtarının görevini yapmaması hâlinde uygulanacak "yazılı ihtar ve ardından ilçe/il idare kurulu kararıyla görevden alma" usulü ile 5393 sayılı Belediye Kanunu’nda belediye başkanının görevden uzaklaştırılması/düşürülmesi rejimleri karşılaştırıldığında aşağıdakilerden hangisi doğrudur?',
        [
          'Her iki kanunda da seçilmiş yöneticinin görevine son verme yetkisi münhasıran ilçe idare kuruluna aittir.',
          '5393’te de belediye başkanına kaymakamın yazılı ihtarından sonra belediye meclisi kararıyla görevden alma uygulanır.',
          '442 m. 41’de görevi savsaklayan muhtarı yazılı ihtar sonrası ilçe/il idare kurulu görevden alabilirken; 5393’te belediye başkanının organlık sıfatını kaybetmesi kural olarak Danıştay kararıyla olur.',
          '442’de muhtar görevden alınınca yerine kaymakam belediye meclisinden bir üye atar; 5393’te ise vali belediyeyi yönetir.',
          'Anayasa m. 127 uyarınca Danıştay dışındaki hiçbir kurul hiçbir yerel yöneticinin görevine son veremez; 442 m. 41 zımnen mülga sayılır.'
        ],
        2,
        '442 sayılı Köy Kanunu m. 41 hâlen yürürlükte olan özel hüküm olup, görevini yapmayan köy muhtarının yazılı ihtar sonrasında ilçede ilçe idare kurulu, merkezde il idare kurulu kararıyla muhtarlıktan çıkarılmasını öngörür. Buna karşılık 5393 sayılı Belediye Kanunu m. 44 ve 46’da belediye başkanının görevden düşürülmesi Danıştay kararına, geçici uzaklaştırma ise m. 47 uyarınca İçişleri Bakanına bağlanmıştır.',
        '442 s. Köy K. m. 41; 5393 s. Bel. K. m. 44–47'
      ),
      q(
        15,
        9,
        'İleri',
        'Olay: (Z) köyü ihtiyar meclisi, köy tüzel kişiliğine ait bir tarlanın 3 yıllığına kiraya verilmesi kararını almıştır. Ancak bu karar köy halkının yararına açıkça aykırı düşük bir bedel içerdiğinden ilçe kaymakamı m. 40’a dayanarak kararı bozmuştur. Köyden bir yatırımcı ise "Madem karar bozuldu, köy adına ben dava açıp kaymakamın bozma kararını iptal ettireyim" iddiasıyla mahkemeye başvurmuştur.\n\nİdare hukukundaki "menfaat ihlali" ve 442 m. 40 rejimi bakımından mahkemenin yaklaşımı nasıl olmalıdır?',
        [
          'Sözleşme henüz kurulmamış ihale öncesi bir karar aşamasında yalnızca köy tüzel kişiliğinin iç iradesine dönük vesayet bozması söz konusuysa, doğrudan hukuki menfaati bulunmayan üçüncü kişinin dava ehliyeti kabul edilmez.',
          'Köydeki her seçmen, muhtarın yerine geçerek vesayet kararlarına karşı otomatik olarak köy tüzel kişiliği adına dava açma ehliyetine sahiptir.',
          'Kaymakamın bozma kararı idari işlem sayılmadığından hiç kimse tarafından yargıya taşınamaz.',
          'Yatırımcı doğrudan İlçe İdare Kuruluna başvurursa kurul kaymakamın bozma kararını kaldırıp sözleşmeyi imzalar.',
          '442 m. 40 uyarınca bozma kararlarına karşı itiraz mercii yalnızca İl Özel İdaresi Genel Sekreterliğidir.'
        ],
        0,
        'İdari yargıda iptal davası açabilmek için güncel, kişisel ve meşru bir menfaat ihlali gerekir. Köy tüzel kişiliğinin organı olan muhtar/ihtiyar meclisinin aldığı kararın kaymakamca m. 40 kapsamında bozulması işlemine karşı dava ehliyeti öncelikle köy tüzel kişiliğine aittir; henüz kesinleşmiş sözleşme hakkı doğmayan üçüncü kişinin soyut ehliyeti kabul edilmez.',
        '442 s. Köy K. m. 40; 2577 s. İYUK m. 2'
      ),
      q(
        15,
        10,
        'İleri',
        '442 sayılı Köy Kanunu’nda köy muhtarının yasakları ve sorumlulukları arasında sayılan kurallar incelendiğinde, muhtarın hem köy bütçesi hem de köylünün ortak hakları bakımından uyması gereken sınırlamalarla ilgili aşağıdakilerden hangisi yanlıştır?',
        [
          'Muhtar, köy işlerini görürken köylülerin faydalarına zarar verecek şahsi tasarruflarda bulunamaz.',
          'Muhtarın görevini savsaklaması hâlinde ilçe idare kurulunca görevden alınabilmesi için önceden yazılı ihtar şarttır.',
          'Muhtar, ihtiyar meclisinin kanuna uygun biçimde aldığı kararları yürütmekle yükümlüdür.',
          'Muhtar, acil gördüğü durumlarda ihtiyar meclisini hiç toplamadan köyün bütün taşınmazlarını satabilir ve bu işlem kaymakamın bozma yetkisi dışındadır.',
          'Kaymakam, muhtarın köylü faydasına aykırı kararlarını bozabilir ancak onun yerine geçerek karar alamaz.'
        ],
        3,
        '442 sayılı Kanun kapsamında köy taşınmazlarının satışı, kamulaştırma veya mali yükümlülük kararları muhtarın tek başına keyfi tasarrufuna bırakılmamıştır; ihtiyar meclisi kararı ve vesayet denetimi (kaymakam/vali denetimi) esastır. Muhtarın köylü faydasına olmayan her türlü kararı m. 40 kapsamında bozmaya tabidir.',
        '442 s. Köy K. m. 40, 44'
      ),
      q(
        15,
        11,
        'İleri',
        'Olay: (H) ilçesine bağlı (N) köyü muhtarı, görev süresi içinde köy adına tahsil ettiği bazı meblağları köy sandığına yatırmadığı gibi kaymakamın verdiği yazılı tebligata ve uyarılara rağmen eksiklikleri gidermemiştir. Kaymakam dosyayı ilçe idare kuruluna sunmuştur.\n\nBu olayda 442 sayılı Kanun ve genel ceza/idare hukuku ilkeleri birlikte değerlendirildiğinde aşağıdakilerden hangisi geçerlidir?',
        [
          'İlçe idare kurulu muhtarı görevden aldığı anda adli ceza soruşturması kendiliğinden düşer.',
          'Muhtara önce 5393 sayılı Kanun’a göre belediye encümeninden disiplin cezası verilmesi zorunludur.',
          'İlçe idare kurulu yalnızca para cezası kesebilir; muhtarlıktan çıkarma yetkisi sadece YSK’ya aittir.',
          'Köy muhtarı kamu görevlisi sayılmadığından parayı köy sandığına yatırmaması sadece özel hukuk alacağı doğurur.',
          'İlçe idare kurulunun m. 41 uyarınca muhtarlıktan çıkarma işlemi idari bir yaptırımdır; ayrıca suç şüphesi varsa 4483 sayılı Kanun/TCK kapsamında adli süreç de yürütülür.'
        ],
        4,
        '442 sayılı Kanun m. 41 kapsamındaki görevden çıkarma işlemi idari nitelikte bir organlık kaybıdır. Muhtarın köy parasını zimmetine geçirmesi veya görevi kötüye kullanması ise ayrıca ceza hukuku sorumluluğunu (TCK ve görev suçları bakımından 4483 sayılı Kanun usulünü) gündeme getirir; idari görevden alma cezai takibata engel değildir.',
        '442 s. Köy K. m. 41; 4483 s. K.'
      ),
      q(
        15,
        12,
        'İleri',
        'Olay: Kaymakam, (V) köyü muhtarının köy içi bir parselin imar ve yerleşim düzenine aykırı biçimde işgaline göz yuman kararını 442 sayılı Kanun m. 40 uyarınca bozmuştur. Muhtar, bozma kararına uymakla birlikte kaymakamdan "Bozduğunuz kararın yerine ne yapmamız gerektiğini yazılı bir karar olarak gönderin, biz sadece imzalayalım" talebinde bulunmuştur.\n\nKaymakamın bu talebe vereceği hukuken en doğru yanıt hangisi olmalıdır?',
        [
          'Kaymakam, m. 40 uyarınca muhtarın yerine geçerek bağlayıcı bir karar metni gönderir ve muhtarı imzaya zorlar.',
          'Kaymakam, il özel idaresi adına doğrudan köy parseli hakkında satış kararı düzenler.',
          'Kaymakamlık makamı yalnızca kanuna ve köy menfaatine aykırı kararı bozma yetkisine sahiptir; muhtarın yerine geçip yeni karar ihdas edemez, yeni karar köy organlarınca alınmalıdır.',
          'Kaymakam, köy muhtarının bu talebini köy derneğini feshetme gerekçesi olarak kullanır.',
          'Kaymakamlık karar yerine geçemese de ilçe belediye meclisini görevlendirerek köy adına karar aldırır.'
        ],
        2,
        'İdari vesayetin ikame yasağı kuralı (442 m. 40: "Fakat onun yerine kendisi doğrudan doğruya karar veremez") uyarınca kaymakam, köy organının iradesinin yerine geçecek bağlayıcı bir karar inşa edemez. Vesayet makamı hukuki/menfaat aykırılığı gerekçesini göstererek kararı bozar; yeni irade yine köy organları tarafından oluşturulur.',
        '442 s. Köy K. m. 40'
      ),
      q(
        15,
        13,
        'Orta',
        '442 sayılı Köy Kanunu’nda köy muhtarının ve ihtiyar meclisinin görev alanları incelendiğinde, muhtarın köy tüzel kişiliği adına yaptığı işlemlerde vesayet makamının kim olduğu il merkezi ve ilçeler ayrımına göre nasıl belirlenmiştir?',
        [
          'İl merkezine bağlı köylerde Vali; ilçelere bağlı köylerde Kaymakamdır.',
          'Tüm köylerde il veya ilçe ayrımı olmaksızın münhasıran İl Özel İdaresi Genel Sekreteridir.',
          'Büyükşehir olmayan illerde Belediye Başkanı; ilçelerde İlçe İdare Kurulu Başkanıdır.',
          'Tüm köylerde doğrudan Çevre, Şehircilik ve İklim Değişikliği İl Müdürüdür.',
          'İl merkezinde Vali Yardımcısı veya Belediye Encümeni; ilçelerde Köylere Hizmet Götürme Birliği Müdürüdür.'
        ],
        0,
        '442 sayılı Köy Kanunu sistematiğinde köy üzerindeki mülki idare ve vesayet makamı, ilçelere bağlı köylerde Kaymakam, il merkezine doğrudan bağlı köylerde (büyükşehir olmayan 51 ilin merkez ilçelerinde) ise Vali olarak düzenlenmiştir.',
        '442 s. Köy K. m. 40–41'
      ),
      q(
        15,
        14,
        'İleri',
        'Olay: (C) ilçesine bağlı (L) köyü muhtarı hakkında görevini sürekli ihmal ettiği gerekçesiyle kaymakam tarafından yazılı ihtar verilmiştir. İhtar tarihinden sonra muhtar görevinin başına dönmüş, tüm zorunlu köy işlerini ve devlet tebligatlarını eksiksiz yerine getirmeye başlamıştır. Buna rağmen 6 ay sonra eski ihmal tutanakları gerekçe gösterilerek ilçe idare kurulunca görevden alınmıştır.\n\nBu görevden alma işleminin hukuki durumu nedir?',
        [
          'Bir kez yazılı ihtar alan muhtar görev süresi boyunca her an gerekçesiz olarak kurul kararıyla azledilebilir.',
          '6 aylık süre geçtikten sonra görevden alma yetkisi kaymakamdan alınıp il genel meclisine geçmiştir.',
          'İhtiyar meclisinin olumlu görüşü alınmadıkça hiçbir durumda muhtar görevden çıkarılamaz.',
          'Kanun, yazılı ihtara rağmen görevi yapmama halinin devam etmesini şart koştuğundan, ihtar sonrası görevini düzelten muhtarın eski olaylara dayanılarak çıkarılması sebep unsuru bakımından sakattır.',
          'Muhtar yazılı ihtara karşı 7 gün içinde ilçe seçim kuruluna itiraz etmediği için görevden alma kendiliğinden kesinleşmiştir.'
        ],
        3,
        '442 sayılı Kanun m. 41’e göre muhtara yazılı ihtar verilmesi bir düzeltme ve uyarı mekanizmasıdır; görevden alma yaptırımı ancak "yapılan ihtara rağmen iş görmeyen" yani aykırılığı sürdüren muhtar hakkında uygulanabilir. İhtar üzerine görevini eksiksiz ifaya başlayan muhtar hakkında önceki ihmal sebebiyle azil kararı verilmesi sebep unsuru yönünden hukuka aykırı olur.',
        '442 s. Köy K. m. 41'
      ),
      q(
        15,
        15,
        'İleri',
        'Olay: (K) köyü ihtiyar meclisi, köyün içme suyu şebekesinin bakımına ilişkin bir harcama kararı almış ancak muhtar bu kararı uygulamayı reddetmektedir. İhtiyar meclisinin dört seçilmiş üyesi, muhtarın kanuna aykırı biçimde meclis kararını uygulamadığını bildirerek kaymakamlığa başvurmuştur.\n\n442 sayılı Köy Kanunu çerçevesinde kaymakamlığın izleyeceği hukuki yol aşağıdakilerden hangisidir?',
        [
          'Kaymakamlık, muhtarın yerine geçip köy sandığından kendisi doğrudan para çekerek işi yaptırır.',
          'Kaymakamlık m. 41 kapsamında görevini yapmayan muhtara yazılı ihtarda bulunur; direnç sürerse ilçe idare kurulu kararıyla muhtarlıktan çıkarılması yoluna gidilir.',
          'Kaymakamlık, ihtiyar meclisini feshederek köy derneğini yeni meclis seçimi için sandığa çağırır.',
          'Kaymakamlık, uyuşmazlığı çözmek üzere ihtiyar meclisi ile muhtarı zorunlu arabuluculuk komisyonuna sevk eder.',
          'İhtiyar meclisi kararları yalnızca tavsiye niteliğinde olduğundan kaymakamlık muhtara herhangi bir uyarıda bulunamaz.'
        ],
        1,
        'Köy muhtarı, ihtiyar meclisinin kanuna ve köy menfaatine uygun kararlarını icra etmekle yükümlü köy yürütme organıdır. Bu görevini yerine getirmeyen muhtar hakkında kaymakam 442 sayılı Kanun m. 41 çerçevesinde yazılı ihtarda bulunur; ihtara rağmen görevini yapmazsa ilçe idare kurulu kararıyla görevden alınır.',
        '442 s. Köy K. m. 36, 41'
      ),
      q(
        15,
        16,
        'İleri',
        'Olay: (G) ilçesi (F) köyünün muhtarı, ilçe idare kurulu kararıyla görevinden çıkarılmıştır. Yeni bir muhtar seçilinceye veya kanuni vekâlet süreci işleyinceye kadar köy işlerinin ve devlet tebligatlarının aksamaması gerekmektedir.\n\n2972 sayılı Kanun ve 442 sayılı Kanun birlikte değerlendirildiğinde muhtarlığın boşalması hâlinde ara seçim ve geçici vekâlet süreci nasıl işler?',
        [
          'Boşalan muhtarlık için ihtiyar meclisi birinci üyesi seçim yapılıncaya kadar muhtarlığa vekâlet eder; kalan süre ve seçim takvimine göre kanunda öngörülen tarihte ara seçim yapılır.',
          'Muhtarlık boşalınca köy tüzel kişiliği sona erer ve köy en yakın belediyeye mahalle olarak bağlanır.',
          'Kaymakam, köy halkı arasından istediği bir memuru kalan görev süresinin tamamı için asaleten muhtar atar.',
          'Köy derneği kaymakamlık izni olmadan 3 gün içinde toplanıp ömür boyu görev yapacak yeni bir muhtar seçer.',
          'İhtiyar meclisi tamamen düşer ve köyü 5 yıl boyunca doğrudan ilçe özel idare müdürü yönetir.'
        ],
        0,
        '2972 sayılı Kanun m. 33 ve ilgili mevzuat uyarınca muhtarlığın herhangi bir sebeple boşalması hâlinde durum mülki idare amirince seçim kuruluna bildirilir ve belirlenen usulde (Haziran ayının ilk pazar günü veya ilgili takvimde) yeni muhtar seçimi yapılır; bu süre zarfında muhtarlık görevini ihtiyar meclisi birinci üyesi vekâleten yürütür.',
        '442 s. Köy K. m. 41; 2972 s. K. m. 33'
      ),
      q(
        15,
        17,
        'İleri',
        'Olay: Bir idari yargı sınavında sorulan vakada; kaymakamın (X) köyü muhtarının aldığı ve köylünün zararına olan kararı m. 40 uyarınca bozduğu, bununla da yetinmeyip "yerine şu firma ile sözleşme imzalanacaktır" şeklinde yeni bir karar metni oluşturarak köye gönderdiği belirtilmiştir.\n\nKaymakamın ikinci işleminin hukuka aykırılığı idare hukukunun hangi ilkesi kapsamında sakatlık doğurur?',
        [
          'Hiyerarşik denetimde astın amire itaat yükümlülüğünün ihlali',
          'Yerel yönetimlerin mali özerkliğinin yalnızca uluslararası antlaşmalara aykırılığı',
          'Kanunsuz emir yasağının yalnızca askeri personeli bağlaması',
          'İdari vesayet yetkisinin sınırlarının aşılması (ikame yasağı) ve yetki unsuru yönünden sakatlık',
          'Adli yargı ile askeri yargı arasındaki görev uyuşmazlığı'
        ],
        3,
        'Vesayet makamının yerel yönetim organının kararını bozma/iptal etme yetkisi bulunmasına karşın, onun yerine geçerek yeni bir işlem tesis etmesi (ikame) hukuka aykırıdır. 442 m. 40 açıkça "onun yerine kendisi doğrudan doğruya karar veremez" diyerek bu sınırı çizmiştir; aşılması yetki yönünden sakatlık oluşturur.',
        '442 s. Köy K. m. 40; Anayasa m. 127'
      ),
      q(
        15,
        18,
        'İleri',
        'Olay: 442 sayılı Kanun m. 45–46 bağlamında köy bütçesinin ve köy sandığının harcamalarında usulsüzlük yaptığı ileri sürülen bir muhtar, "Ben köy derneğince seçilmiş serbest bir yerel temsilciyim, harcamalarım üzerindeki tek denetimi seçim sandığında köylü yapar" savunmasını yapmaktadır.\n\n442 sayılı Köy Kanunu ve kamu mali yönetimi ilkeleri ışığında bu savunma neden reddedilmelidir?',
        [
          'Köy muhtarı yalnızca İçişleri Bakanlığının kadrolu memuru olduğu için seçmen denetimi hiç yoktur.',
          'Köy tüzel kişiliği Anayasa m. 127 uyarınca merkezi idarenin idari vesayetine ve kanuni mali denetime tabidir; köy işleri ile bütçe harcamaları mülki amirlerin ve denetim makamlarının gözetimindedir.',
          'Köy muhtarının harcamalarını yalnızca köy imamı ve köy öğretmeni onaylarsa denetimden muaf tutulur.',
          'Köy bütçesi yalnızca özel hukuk dernekler kanununa göre tutulduğundan kamu denetimine girmez.',
          'Köy sandığındaki paralar Hazineye değil muhtarın şahsi emanet hesabına ait sayılır.'
        ],
        1,
        'Köy, Anayasa m. 127’de sayılan üç yerel yönetim biriminden biridir ve kendi kamu tüzel kişiliğine sahip olsa da sınırsız bir bağımsızlığa değil, kanunla sınırları çizilmiş idari vesayet ve mali denetime tabidir. 442 sayılı Kanun m. 40–46 ve diğer mali hükümler mülki amirin denetim yetkisini açıkça düzenler.',
        '442 s. Köy K. m. 40–46; Anayasa m. 127'
      ),
      q(
        15,
        19,
        'Orta',
        '442 sayılı Köy Kanunu’nun 41. maddesine göre ilçeye bağlı bir köyde görevini yapmayan muhtar hakkında izlenen aşamaların doğru kronolojik sırası aşağıdakilerden hangisidir?',
        [
          'İl idare kurulu kararı → Kaymakam ihtarı → İçişleri Bakanı onayı',
          'Köy derneği oylaması → İlçe idare kurulu ihtarı → Vali onayı',
          'Kaymakamın yazılı ihtarı → İhtara rağmen görevi yapmama halinin sürmesi → İlçe idare kurulu kararıyla görevden çıkarma',
          'İhtiyar meclisi önerisi → Asliye hukuk mahkemesi kararı → Kaymakamlığın tebliği',
          'Valinin sözlü uyarısı → İl genel meclisinin feshi → YSK kararı'
        ],
        2,
        '442 sayılı Kanun m. 41’e göre süreç; (1) Kaymakamın (merkezde valinin) yazılı ihtarda bulunması, (2) Buna rağmen muhtarın iş görmemeyi sürdürmesi ve (3) İlçe idare kurulunun (merkezde il idare kurulunun) kararıyla muhtarlıktan çıkarılması şeklinde ilerler.',
        '442 s. Köy K. m. 41'
      ),
      q(
        15,
        20,
        'İleri',
        'Olay: (M) köyü ihtiyar meclisinin seçilmiş iki üyesi ile muhtar arasında köy yolunun güzergâhı hakkında görüş ayrılığı doğmuştur. İhtiyar meclisinin çoğunluğu mevcut yolu genişletme kararı almış, muhtar ise tek başına bu karara uymayarak başka bir tarladan yol açmaya kalkışmıştır. Köylülerin şikâyeti üzerine kaymakam duruma müdahale etmiştir.\n\n442 sayılı Kanun çerçevesinde kaymakamın değerlendirmesinde aşağıdakilerden hangisi isabetlidir?',
        [
          'Muhtar kendi başına ihtiyar meclisinin çoğunluk kararını her zaman iptal etme yetkisine sahiptir.',
          'Yol açma kararı yalnızca belediye meclislerinin yetkisinde olduğundan her iki tarafın kararı da yok hükmündedir.',
          'Köylü şikâyetçi olsa bile kaymakam muhtarın şahsi işlemlerini m. 40 kapsamında inceleyemez.',
          'Kaymakam uyuşmazlığı çözmek için ihtiyar meclisi üyelerini doğrudan görevden alıp yeni üyeler atar.',
          'İhtiyar meclisinin görev alanındaki konularda muhtar çoğunluk kararına uymak zorundadır; tek başına ve köylünün zararına tesis ettiği işlem kaymakamca m. 40 gereği bozulabilir ve ihtar prosedürü işletilebilir.'
        ],
        4,
        'İhtiyar meclisinin yetkisine giren konularda kararlar meclis çoğunluğu ile alınır ve muhtar bu kararları uygulamakla yükümlüdür. Muhtarın tek başına meclis iradesini yok sayarak aldığı ve köylü yararına aykırı sonuç doğuran işlemler kaymakam tarafından 442 m. 40 uyarınca bozulabilir; görevini savsaklaması hâlinde m. 41 işletilir.',
        '442 s. Köy K. m. 36, 40, 41'
      )
    ]
  },
  {
    id: 'kanun-442-test-16',
    testNumber: 16,
    title: 'Test 16 · İhtiyar Meclisinin Uzlaştırma Görevi, Cezalar ve Kamulaştırma',
    articleRange: 'm. 47–67',
    focusSummary:
      'İhtiyar meclisinin köylüler arasındaki küçük ihtilaflarda uzlaştırma ve karar yetkisi, köy işlerini yapmayanlar veya yasaklara uymayanlara uygulanan idari para cezaları, köy adına kamulaştırma usulü (ihtiyar meclisi kararı ve kaymakam/vali onayı), köy alacaklarının tahsili ve orta malları.',
    durationMinutes: 25,
    questions: [
      q(
        16,
        1,
        'İleri',
        'Olay: (B) köyünde ikamet eden iki komşu arasında bahçe sınırındaki sulama arkının temizlenmemesi nedeniyle 442 sayılı Kanun kapsamına giren bir köy içi ihtilaf doğmuştur. Taraflar uyuşmazlığı köy ihtiyar meclisine götürmüştür.\n\n442 sayılı Köy Kanunu’nun ihtiyar meclisinin uzlaştırma ve karar yetkisini düzenleyen hükümleri uyarınca aşağıdaki ifadelerden hangisi doğrudur?',
        [
          'İhtiyar meclisi, her türlü ağır ceza davasında ve taşınmaz mülkiyetinin devrinde kesin hüküm kurabilir.',
          'İhtiyar meclisinin uzlaştırma yetkisi yalnızca köye yeni yerleşen yabancılar için zorunlu tahkim niteliğindedir.',
          'İhtiyar meclisi yalnızca belediye sınırları içindeki komşuluk uyuşmazlıklarını çözmekle görevlidir.',
          'İhtiyar meclisi, köylüler arasındaki ihtilaflarda önce tarafları uzlaştırmaya (barıştırmaya) çalışır; uzlaşma sağlanamazsa görev sınırları içindeki konularda karar verir.',
          'İhtiyar meclisinin uzlaştırma tutanakları noterlikçe onaylanmadığı takdirde hiçbir idari değer taşımaz.'
        ],
        3,
        '442 sayılı Köy Kanunu m. 47 ve devamında ihtiyar meclisinin önde gelen toplumsal ve idari işlevlerinden biri, köylüler arasında çıkan küçük çaplı ihtilaflarda tarafları uzlaştırmak (barıştırmak), uzlaşma mümkün olmazsa kanunun tanıdığı sınırlı idari/mali yetki çerçevesinde karar vermektir.',
        '442 s. Köy K. m. 47–52'
      ),
      q(
        16,
        2,
        'İleri',
        'Olay: (K) köyü ihtiyar meclisi, köyün ortak dere yatağına katı atık dökülmesini yasaklayan kararını köyde ilan etmiş olmasına rağmen köy sakinlerinden (T), uyarılara aldırış etmeyerek dere yatağına atık dökmeye devam etmiştir. İhtiyar meclisi (T) hakkında para cezası uygulanmasına karar vermiştir.\n\n442 sayılı Kanun’un ceza hükümleri ve 5326 sayılı Kabahatler Kanunu uyumu dikkate alındığında bu cezanın hukuki niteliği hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Köy ihtiyar meclisi para cezasını ödemeyen köylüyü doğrudan 15 güne kadar hapisle tazyik edebilir.',
          'Köy ihtiyar meclisinin verdiği bu yaptırım hapis cezasına dönüştürülemeyen idari nitelikte bir para cezası olup Kabahatler Kanunu kapsamındaki yargı denetimine tabidir.',
          'İhtiyar meclisinin verdiği para cezalarına karşı yalnızca köy derneğine itiraz edilebilir, mahkemeye gidilemez.',
          'Para cezası tahsil edildikten sonra köy sandığına değil, doğrudan merkezdeki İller Bankası hesabına yatırılır.',
          'İhtiyar meclisinin idari para cezası verebilmesi için önceden Yargıtay Ceza Genel Kurulundan izin alması gerekir.'
        ],
        1,
        '442 sayılı Kanun’da yer alan ve eski dönemlerde "hafif para cezası" olarak anılan köy cezaları, 5326 sayılı Kabahatler Kanunu ve 5728 sayılı Kanun uyumlaştırması neticesinde idari para cezasına dönüşmüştür. İdari makamların verdiği para cezaları özgürlüğü bağlayıcı cezaya çevrilemez ve yargı denetimine (sulh ceza hâkimliği) tabidir.',
        '442 s. Köy K. m. 54–56; 5326 s. Kabahatler K.'
      ),
      q(
        16,
        3,
        'İleri',
        'Olay: (S) köyünde köy içi yolların genişletilmesi amacıyla gerçek kişi (M)’ye ait bir bahçenin köy tüzel kişiliği tarafından satın alınması istenmiş, ancak malik (M) satışa yanaşmamıştır. Köy ihtiyar meclisi, bu taşınmazın kamu yararı amacıyla köy adına kamulaştırılmasına karar vermiştir.\n\n442 sayılı Köy Kanunu ve 2942 sayılı Kamulaştırma Kanunu birlikte değerlendirildiğinde kamulaştırma sürecinin kamu yararı kararı ve onay mercii bakımından doğru işleyişi hangisidir?',
        [
          'Kamulaştırma kararını köy ihtiyar meclisi alır; karar ilçede kaymakamın, il merkezinde valinin onayı ile tamamlanır.',
          'Köy tüzel kişiliğinin kamulaştırma ehliyeti yoktur; kamulaştırmayı yalnızca il özel idaresi yapabilir.',
          'Köy muhtarı tek başına karar alır ve ilçe belediye başkanının onayıyla taşınmazın mülkiyeti köye geçer.',
          'Kamu yararı kararını köy derneği alır ve Danıştay İdari Dava Daireleri Kurulu onaylar.',
          'Bedel tespiti ihtiyar meclisi tarafından kesin olarak belirlenir; malikin asliye hukuk mahkemesine itiraz hakkı yoktur.'
        ],
        0,
        '2942 sayılı Kamulaştırma Kanunu m. 5 ve 6 ile 442 sayılı Kanun hükümleri uyarınca köy lehine kamulaştırmalarda kamu yararı kararı köy ihtiyar meclisince alınır ve bu karar ilçelerde kaymakamın, il merkezlerinde valinin onayıyla kesinleşir. Bedel tespiti ve tescil ise 2942 sayılı Kanun uyarınca asliye hukuk mahkemesinde görülür.',
        '442 s. Köy K. m. 44; 2942 s. Kamulaştırma K. m. 5–6'
      ),
      q(
        16,
        4,
        'İleri',
        'Olay: (D) köyünde köy tüzel kişiliğine ait tarım arazisinin kira bedelini ödemeyen kiracı (R) hakkında köy muhtarlığı alacağın tahsili yoluna gitmek istemektedir. Ayrıca köylülerin ödenmemiş salma borçları da bulunmaktadır.\n\n442 sayılı Kanun m. 66 ve genel kamu alacakları rejimi çerçevesinde köy alacaklarının tahsil usulü hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Köy tüzel kişiliğinin bütün alacakları istisnasız biçimde yalnızca 6183 sayılı Kanunla tahsil edilir.',
          'Köy muhtarı borcunu ödemeyen köylünün taşınmazına mahkeme kararı olmaksızın doğrudan el koyup açık artırmayla satar.',
          'Köy alacakları yalnızca il özel idaresi encümeninin kararıyla silinebilir ve cebri icraya konu edilemez.',
          'Borcunu ödemeyen kiracı hakkında ilçe idare kurulu doğrudan hapis cezası uygular.',
          '442 sayılı Kanun’daki köy paralarının ve ödenmemiş köy alacaklarının tahsili özel kanuni usullere ve İcra ve İflas Kanunu / 6183 sayılı Kanun ayrımına (kamu alacağı–özel hukuk alacağı niteliğine) göre yürütülür.'
        ],
        4,
        'Köyün özel hukuk sözleşmesinden doğan kira gibi alacakları ile kamu gücüne dayalı salma/idari para cezası alacakları hukuki niteliğine göre ayrılır. 442 sayılı Kanun m. 66 ve sonraki düzenlemeler çerçevesinde köy alacaklarının icra/tahsil daireleri ve ilgili kanun hükümlerine göre takip edilmesi gerekir; muhtarın kendiliğinden haczetme/el koyma yetkisi yoktur.',
        '442 s. Köy K. m. 66; 6183 s. K.; 2004 s. İİK'
      ),
      q(
        16,
        5,
        'İleri',
        'Olay: (A) köyünün ortak kullanımında bulunan ve köy sınırları içindeki hayvanların otlatılmasına ayrılmış olan mera ve yaylak alanına, komşu köy sakinlerinden biri izinsiz şekilde tel örgü çekip tarım yapmaya başlamıştır. Köy muhtarı ve ihtiyar meclisi bu işgale karşı hemen müdahale etmek istemektedir.\n\n442 sayılı Kanun, 3091 sayılı Kanun ve 4342 sayılı Mera Kanunu birlikte değerlendirildiğinde başvurulacak en etkili idari koruma yolu hangisidir?',
        [
          'Muhtar kendi başına traktörle tel örgüleri yıkıp şahsın tarlasına süresiz haciz koyar.',
          'İhtiyar meclisi şahsa 3 ay hapis cezası verip jandarmaya infaz yazısı gönderir.',
          'Köy orta mallarına ve taşınmaz zilyetliğine yönelik tecavüzün önlenmesi için kaymakamlığa (il merkezinde valiliğe) 3091 sayılı Kanun kapsamında müracaat edilip 4342 sayılı Mera Kanunu uyarınca tahliye/ecrimisil süreçleri işletilir.',
          'Köy derneği toplanarak işgalci şahsı köy nüfusundan ihraç kararı alır.',
          'Orta malları köyün özel mülkü olduğundan kaymakamlık hiçbir aşamada idari müdahalede bulunamaz.'
        ],
        2,
        'Mera, yaylak, kışlak ve köy orta malları devletin hüküm ve tasarrufu altında olup köy halkının ortak kullanımına tahsislidir (4342 s. Mera K. ve 442 s. Köy K.). Bu alanlara yönelik tecavüzlerde mülki amire (kaymakam/vali) 3091 sayılı Taşınmaz Mal Zilyedliğine Yapılan Tecavüzlerin Önlenmesi Hakkında Kanun uyarınca başvurularak idari yoldan men ve tahliye sağlanır.',
        '442 s. Köy K. m. 13–14; 3091 s. K.; 4342 s. Mera K.'
      ),
      q(
        16,
        6,
        'İleri',
        'Olay: (Y) köyünde ihtiyar meclisi, köy içinde çıkan bir sınır/ark temizliği anlaşmazlığında iki köylüyü uzlaştırmış ve tarafların rızasıyla bir uzlaşma tutanağı düzenlenmiştir. Ancak taraflardan biri bir ay sonra bu uzlaşmadan caydığını ileri sürerek ihtiyar meclisinin hiç yetkisi olmadığını savunmuştur.\n\n442 sayılı Kanun’un ihtiyar meclisinin uzlaştırma fonksiyonuna dair hükümleri uyarınca aşağıdaki değerlendirmelerden hangisi doğrudur?',
        [
          'İhtiyar meclisinin köy içi küçük ihtilaflarda kanundan doğan uzlaştırma yetkisi vardır; tarafların rızasıyla düzenlenen uzlaşma tutanağı hukuki ihtilafın barışçıl çözümüne esas teşkil eden geçerli bir belgedir.',
          'İhtiyar meclisinin uzlaştırma yetkisi 1982 Anayasası’yla tamamen kaldırıldığı için tutanak mutlak butlanla batıldır.',
          'Uzlaşma tutanağının geçerli olması için mutlaka İl Genel Meclisinin bir sonraki oturumda onaylaması gerekir.',
          'İhtiyar meclisi yalnızca boşanma ve miras paylaşımı davalarında uzlaştırma yapabilir.',
          'Taraflar uzlaştırma tutanağını imzaladıktan sonra 24 saat içinde jandarma karakoluna tescil ettirmezlerse tutanak yanar.'
        ],
        0,
        '442 sayılı Köy Kanunu m. 47 ve devamında ihtiyar meclisinin köylüler arasındaki uyuşmazlıkları barıştırma (uzlaştırma) yetkisi açıkça tanınmıştır. Meclis huzurunda tarafların özgür iradesiyle yapılan ve tutanağa bağlanan uzlaşma geçerlidir.',
        '442 s. Köy K. m. 47–50'
      ),
      q(
        16,
        7,
        'İleri',
        'Olay: (N) köyü ihtiyar meclisi, köy okulunun ve sağlık evinin yapımı için köy merkezindeki özel mülkiyete konu bir arsanın kamulaştırılmasına karar vermiş, ilçe kaymakamı da kamu yararı kararını onaylamıştır. Ancak malik, köyün ekonomik gücü olmadığı için bu kamulaştırmanın doğrudan iptalini istemektedir.\n\nKamulaştırma hukuku ve 442 sayılı Kanun çerçevesinde aşağıdakilerden hangisi doğrudur?',
        [
          'Köylerin kamulaştırma yapabilmesi için en az 1.500 nüfusa sahip olmaları şarttır.',
          'Kamulaştırma bedeli köylüden zorla imece yoluyla toplanacağından nakit bütçe şartı aranmaz.',
          'Kaymakam kamu yararı kararını onayladıktan sonra malikin idari yargıda iptal davası açma hakkı tamamen kapanır.',
          'Köy tüzel kişiliğinin kamu yararı amacı taşıyan tesisler için kamulaştırma yetkisi vardır; ancak 2942 sayılı Kanun uyarınca yeterli ödenek temin edilmeden kamulaştırma işlemine başlanamaması ve malikin iptal davası açma hakkı saklıdır.',
          'Kamulaştırma bedelini kaymakamlık takdir edip tapuya tek taraflı yazı göndererek tescili sağlar.'
        ],
        3,
        '2942 sayılı Kamulaştırma Kanunu m. 3 uyarınca idareler yeterli ödenek temin etmeden kamulaştırma işlemlerine başlayamazlar. Köy tüzel kişiliği ihtiyar meclisi kararı ve kaymakam/vali onayıyla kamu yararı kararı alabilirse de hem bütçe/ödenek şartına uymak zorundadır hem de taşınmaz malikinin idari yargıda iptal davası açma hakkı Anayasa m. 125 gereği saklıdır.',
        '442 s. Köy K. m. 44; 2942 s. Kamulaştırma K. m. 3, 14'
      ),
      q(
        16,
        8,
        'Orta',
        '442 sayılı Köy Kanunu’nun 47–67. maddeleri arasındaki kurumsal yapı dikkate alındığında, köy bütçesinin ve köy sandığının başlıca gelirleri ve mali denetim mekanizmasıyla ilgili aşağıdakilerden hangisi yanlıştır?',
        [
          'Köy bütçesi gelirleri arasında salma, köy mallarından elde edilen gelirler ve kanuni bağış/yardımlar bulunur.',
          'Köy işlerinin görülmesi için ihtiyar meclisince kararlaştırılan salma, köylünün ödeme gücüne göre paylaştırılır.',
          'Köy paralarının usulsüz harcanmasını önlemek amacıyla hesaplar muhtar ve ihtiyar meclisi sorumluluğu ile mülki amir denetimine tabidir.',
          'Köy tüzel kişiliğine ait taşınmaz malların kiralanması veya satışı köy yararına uygun olmalıdır.',
          'Köy sandığındaki gelirler köyün hiçbir ihtiyacında kullanılmadan her yıl sonunda Hazineye devredilir.'
        ],
        4,
        'Köy tüzel kişiliği ayrı bir kamu tüzel kişisi ve ayrı bütçeli bir yerel yönetim birimidir; köy sandığındaki gelirler köyün zorunlu ve isteğe bağlı yerel kamu hizmetlerinin finansmanında kullanılır, yıl sonunda Hazineye devredilmez.',
        '442 s. Köy K. m. 15–19, 44–46'
      ),
      q(
        16,
        9,
        'İleri',
        'Olay: (E) köyü ihtiyar meclisi, köy tüzel kişiliğine ait ve tarımsal amaçla kullanılan bir taşınmazı 3 yıllığına kiraya vermiştir. Kira sözleşmesi yapılırken 2886 sayılı Devlet İhale Kanunu’nun köy tüzel kişiliklerine uygulanıp uygulanmayacağı konusunda muhtar ile kaymakam arasında tereddüt oluşmuştur.\n\n2886 sayılı Devlet İhale Kanunu’nun kapsamı (m. 1) ve 442 sayılı Köy Kanunu birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?',
        [
          '2886 sayılı Kanun tüm köylerin 1 TL’lik kırtasiye alımında dahi merkezi bakanlık ihale komisyonunu zorunlu kılar.',
          '2886 sayılı Devlet İhale Kanunu m. 1 kapsamı genel bütçeli daireler, katma bütçeli idareler, özel idareler ve belediyeleri sayar; köyler 2886 sayılı Kanun kapsamında doğrudan sayılmadığından kendi özel mevzuatına ve saydamlık/rekabet ilkelerine tabi olarak işlem yaparlar.',
          'Köyler hem 4734 hem 2886 sayılı Kanunlardan tamamen muaf olup hiçbir rekabet ilkesine uymadan gizli satış yapabilirler.',
          'Köylerin taşınır ve taşınmaz satışlarını yalnızca ilçe belediye encümeni ihale edebilir.',
          'Köy taşınmazlarının kiralanması 442 sayılı Kanun gereği yalnızca Kamu İhale Kurumu başkanının izniyle yapılır.'
        ],
        1,
        '2886 sayılı Devlet İhale Kanunu’nun 1. maddesi kapsamına genel bütçeye dâhil dairelerle katma bütçeli idareler, özel idareler ve belediyeler girmektedir; köy tüzel kişilikleri m. 1’de sayılmamıştır. Buna karşılık köylerin taşınmaz kiralama ve satış işlemleri köy yararına (m. 40) ve saydamlık/usul ilkelerine uygun yürütülür; kaymakam köy menfaatine aykırı işlemleri bozabilir.',
        '442 s. Köy K. m. 40; 2886 s. DİK m. 1'
      ),
      q(
        16,
        10,
        'İleri',
        'Olay: (R) köyü ihtiyar meclisi, köy içinde zorunlu bir su kanalının açılması için yapılan imece çağrısına haklı bir mazereti olmaksızın katılmayan ve bedelini de ödemeyen köy sakini (Z) hakkında 442 sayılı Kanun’daki para cezasının uygulanmasına karar vermiştir.\n\n442 sayılı Kanun’da köyün mecburi işlerine katılmama veya kararlara uymama hâlinde öngörülen yaptırım mekanizmasıyla ilgili aşağıdakilerden hangisi yanlıştır?',
        [
          'Karar, köy ihtiyar meclisi tarafından alınır ve karar defterine yazılır.',
          'Verilen para cezası idari nitelikte olup tahsil edilen tutar köy gelirleri arasına kaydedilir.',
          'İhtiyar meclisi, para cezası yerine köylünün tapulu evine doğrudan haciz memuru sıfatıyla el koyup satabilir.',
          'Kişi cezanın hukuka aykırı olduğunu düşünüyorsa kanuni süresi içinde yetkili yargı merciine başvurabilir.',
          'Köy ihtiyar meclisinin idari para cezası verebilmesi için fiilin kanunda veya kanuna dayalı zorunlu kararda öngörülmüş olması (kanunilik) gerekir.'
        ],
        2,
        'Köy ihtiyar meclisi cebri icra ve taşınmaz satışı yapma yetkisine sahip bir icra dairesi değildir. Kanuni şartlar altında karar verilen idari para cezasının ödenmemesi hâlinde genel tahsil/icra yollarına başvurulur; muhtar veya ihtiyar meclisi kendiliğinden köylünün evine el koyup satamaz.',
        '442 s. Köy K. m. 54–56, 66'
      ),
      q(
        16,
        11,
        'İleri',
        'Olay: (C) köyünde köy tüzel kişiliğine ait cami ve köy konağı dışındaki tapulu bir mera/otlak alanının özel kişi (U) adına yolsuz tescil edildiği tespit edilmiştir. Köy muhtarı tapu iptali ve tescil davası açmak istemektedir.\n\n442 sayılı Köy Kanunu ve 4342 sayılı Mera Kanunu bağlamında köy orta mallarının hukuki rejimi dikkate alındığında aşağıdakilerden hangisi doğrudur?',
        [
          'Köy orta malları 30 yıllık zilyetlikle özel kişiler tarafından olağanüstü zamanaşımıyla iktisap edilebilir.',
          'Mera, yaylak ve kışlak gibi orta malları kamu malı niteliğinde olduğundan zamanaşımıyla kazanılamaz, haczedilemez ve tahsis amacı değiştirilmedikçe özel mülkiyete konu edilemez.',
          'Muhtar tek başına ihtiyar meclisi kararıyla merayı arsa olarak imara açıp kat karşılığı verebilir.',
          'Mera üzerindeki davaları yalnızca o köyün en yaşlı üç seçmeni ortaklaşa açabilir.',
          'Orta mallarının mülkiyeti il merkezindeki büyükşehir belediyesine değil ilçe belediye meclisinin özel mülküne aittir.'
        ],
        1,
        'Mera, yaylak, kışlak, harman yeri ve pınar gibi köy orta malları devletin hüküm ve tasarrufu altında kamu malıdır (4342 s. Mera K. m. 4). Bu mallar özel mülkiyete geçirilemez, zamanaşımı ile iktisap edilemez, haczedilemez ve tahsis amacı kanuni usulünce değiştirilmedikçe başka amaçla kullanılamaz.',
        '442 s. Köy K. m. 13–14; 4342 s. Mera K. m. 4'
      ),
      q(
        16,
        12,
        'İleri',
        'Olay: (F) köyü ihtiyar meclisi, köy tüzel kişiliğinin borcu nedeniyle köy halkının kullanımında olan köy mezarlığı ile köy içme suyu deposunun bir alacaklı tarafından haczedilmek istendiğini öğrenmiştir. Alacaklı ise köyün bütün mallarının borçtan sorumlu olduğunu iddia etmektedir.\n\n442 sayılı Köy Kanunu ve 2004 sayılı İcra ve İflas Kanunu çerçevesinde bu haciz girişiminin hukuki sonucu nedir?',
        [
          'Köy kamu tüzel kişisi sayılmadığından tüm malları tıpkı anonim şirket malları gibi haczedilebilir.',
          'Mezarlık haczedilemese bile içme suyu deposu gelir getirici tesis sayılarak mutlaka satılır.',
          'Alacaklı köy muhtarının şahsi traktörünü köy borcu nedeniyle doğrudan haczettirebilir.',
          'Haciz işleminin geçerliliği için köy derneğinin üçte iki çoğunlukla icra dairesine izin vermesi gerekir.',
          'Köyün mezarlık ve içme suyu deposu gibi fiilen kamu hizmetine tahsis edilmiş orta/kamu malları haczedilemez.'
        ],
        4,
        'İcra hukuku ve kamu malları rejimi uyarınca devlet malları ile yerel yönetimlerin (belediye, il özel idaresi ve köy) fiilen kamu hizmetine tahsis edilmiş kamu malları (mezarlık, okul, su deposu, mera vb.) haczedilemez. Köy tüzel kişiliğinin yalnızca kamu hizmetine tahsisli olmayan özel malları/gelirleri açısından takip imkânı tartışılabilir.',
        '442 s. Köy K.; 2004 s. İİK m. 82'
      ),
      q(
        16,
        13,
        'İleri',
        'Olay: (V) köyü ihtiyar meclisi, köyde ortak kullanım alanlarını kirletenler hakkında 442 sayılı Kanun kapsamında idari para cezası kararı vermiştir. Ancak kararda cezanın gerekçesi, tutanağın tarihi ve muhatabın savunma/itiraz yolları hiç gösterilmemiş, yalnızca muhtarın imzasıyla tek satırlık bir yazı çıkarılmıştır.\n\nİdare hukukunun genel ilkeleri ve 5326 sayılı Kabahatler Kanunu ışığında bu işlemde hangi hukuki sakatlıklar söz konusudur?',
        [
          'Hiçbir sakatlık yoktur; köyde şekil şartı hiç aranmaz.',
          'Yalnızca kararın Resmî Gazete’de yayımlanmamış olması eksiktir.',
          'Yetkili kurul (ihtiyar meclisi) kararı yerine tek imzalı işlem tesis edilmesi yetki/şekil yönünden, gerekçe ve başvuru yollarının gösterilmemesi ise Anayasa m. 40 ve Kabahatler Kanunu m. 25 uyarınca usul yönünden hukuka aykırıdır.',
          'Cezanın tutarı Hazine ve Maliye Bakanlığınca onaylanmadığı için sadece zamanaşımı doğar.',
          'Köy muhtarının imza yetkisi yalnızca ilçe kaymakamının hazır bulunduğu toplantılarda geçerlidir.'
        ],
        2,
        '442 sayılı Kanun uyarınca ceza kararı ihtiyar meclisinin kurul iradesini gerektirir; muhtarın tek başına meclis iradesi olmaksızın ceza kesmesi yetki/şekil sakatlığıdır. Ayrıca Anayasa m. 40 ve Kabahatler Kanunu m. 25 gereğince idari yaptırım kararlarında fiil, deliller, gerekçe ile başvurulabilecek kanun yolu ve süresinin gösterilmesi zorunludur.',
        '442 s. Köy K. m. 54–56; 5326 s. K. m. 25; Anayasa m. 40'
      ),
      q(
        16,
        14,
        'İleri',
        'Olay: İl merkezine doğrudan bağlı (O) köyünde köy meydanı ve sağlık ocağı yapımı için özel mülkiyete konu bir taşınmazın kamulaştırılması planlanmaktadır. Köy ihtiyar meclisi kamu yararı kararını almıştır.\n\n2942 sayılı Kanun m. 6 uyarınca bu köy merkez ilçeye (il merkezine) bağlı olduğundan kamu yararı kararının onay makamı aşağıdakilerden hangisidir?',
        [
          'İl valisi',
          'Merkez ilçe belediye başkanı',
          'İl genel meclisi başkanı',
          'Köylere Hizmet Götürme Birliği müdürü',
          'Çevre, Şehircilik ve İklim Değişikliği Bakanı'
        ],
        0,
        '2942 sayılı Kamulaştırma Kanunu m. 6 uyarınca köy ihtiyar meclislerinin aldığı kamu yararı kararları, ilçelerde kaymakamın, il merkezlerinde ise valinin onayı ile tamamlanır. Olaydaki köy il merkezine bağlı olduğundan onay makamı il valisidir.',
        '2942 s. Kamulaştırma K. m. 5–6; 442 s. Köy K. m. 44'
      ),
      q(
        16,
        15,
        'Orta',
        '442 sayılı Köy Kanunu çerçevesinde ihtiyar meclisinin köyü temsilen aldığı ve hem mali sonuç hem de mülkiyet değişikliği doğuran kamulaştırma, taşınmaz alım-satımı veya uzun süreli kiralama gibi kararların geçerliliği bakımından aşağıdakilerden hangisi temel kuraldır?',
        [
          'İhtiyar meclisi kararlarını muhtarın yalnızca sözlü olarak kahvehanede açıklaması yeterlidir.',
          'Köy tüzel kişiliği taşınmaz edinemez; tüm köy binaları il özel idaresi adına tescil edilir.',
          'Bu kararlar mutlaka köy derneğinin tüm seçmenlerinin birebir imzasıyla tapuya gönderilir.',
          'Kararların ihtiyar meclisi kararı olarak yazılı kayda geçirilmesi, köy yararına olması ve kanunun öngördüğü hâllerde mülki amir (kaymakam/vali) onayına/vesayetine tabi tutulması gerekir.',
          'Köy adına yapılan tüm taşınmaz işlemleri yalnızca Yargıtay Hukuk Genel Kurulunun izniyle yürürlüğe girer.'
        ],
        3,
        'Köy tüzel kişiliği kendi adına taşınır ve taşınmaz edinebilir. Ancak ihtiyar meclisinin bu kapsamdaki kararlarının usulüne uygun şekilde yazılı/deftere kayıtlı olması, köy yararına aykırı olmaması (m. 40) ve kamulaştırma gibi işlemlerde mülki amirin onayından geçmesi şarttır.',
        '442 s. Köy K. m. 36, 40, 44'
      ),
      q(
        16,
        16,
        'İleri',
        'Olay: (B) köyü ile komşu (G) köyü arasında köy sınırını oluşturan dağ eteğindeki bir meranın hangi köye ait olduğu ve sınır taşlarının yeri konusunda ihtilaf çıkmıştır. Her iki köy muhtarı birbirine dava açmaya hazırlanırken kaymakamlık konunun idari usulle incelenmesini istemiştir.\n\n442 sayılı Köy Kanunu ve 5442 sayılı İl İdaresi Kanunu birlikte değerlendirildiğinde iki köy arasındaki mülki sınır uyuşmazlığının çözüm usulü hakkında hangisi doğrudur?',
        [
          'İki köyün muhtarı kendi aralarında noter sözleşmesi yaparak mülki idare sınırını kesin olarak değiştirir.',
          'Köy sınır ihtilaflarını çözme yetkisi münhasıran köy derneklerinin ortak toplantısına aittir.',
          'Köyler arasındaki sınır uyuşmazlıkları idari makamların (5442 ve 442 kapsamındaki ilçe/il idare kurulları ve mülki makamlar/İçişleri Bakanlığı usulü) incelemesiyle idari karara bağlanır; mera tahsis uyuşmazlıklarında 4342 sayılı Mera Kanunu komisyonları da görev yapar.',
          'İki köy arasındaki sınır ihtilafları yalnızca Anayasa Mahkemesinde yüce divan sıfatıyla çözülür.',
          'İhtilaf çıkınca iki köyün tüzel kişiliği kendiliğinden birleşir ve yeni bir ilçe belediyesi kurulur.'
        ],
        2,
        'Köyler arasındaki sınırların tespiti ve anlaşmazlıkların çözümü mülki sınır düzenlemeleri (5442 sayılı İl İdaresi Kanunu m. 2 ve 442 sayılı Köy Kanunu m. 3–5) çerçevesinde idare kurulları ve ilgili bakanlık/mülki makamlarca yürütülür; mera tahsis ve sınırlandırma ihtilafları ise ayrıca 4342 sayılı Mera Kanunu kapsamındaki mera komisyonlarının görev alanına girer.',
        '442 s. Köy K. m. 3–5; 5442 s. İİK m. 2; 4342 s. Mera K.'
      ),
      q(
        16,
        17,
        'İleri',
        'Olay: (P) köyünün bütçesindeki gelir kalemleri incelenirken; önceki yıl salmasından kalan tahsil edilmemiş borçlar, köy tarlasının kira gelirleri ve köy ihtiyar meclisince verilen kesinleşmiş idari para cezalarının tahsil edilmediği görülmüştür. Yeni seçilen muhtar bu alacakları tahsil etmek için harekete geçmiştir.\n\nKamu maliyesi ve 442 sayılı Kanun m. 66 bakımından yeni muhtarın yetki ve sorumluluğuyla ilgili hangisi doğrudur?',
        [
          'Eski muhtar döneminde doğan köy alacakları yeni muhtar seçildiği gün kendiliğinden zamanaşımına uğrar.',
          'Yeni muhtar köy alacaklarını hiç takip etmeden kendi şahsi bütçesinden kapatmak zorundadır.',
          'Köy alacaklarının yalnızca %50’si tahsil edilebilir; kalanı zorunlu olarak silinir.',
          'Muhtar alacakları tahsil etmeden önce ilçe belediye meclisinden af kararı çıkarmak zorundadır.',
          'Tüzel kişilikte devamlılık ilkesi gereği önceki dönemde doğan köy alacakları köy sandığına ait kalmaya devam eder; muhtar kanuni tahsil yollarıyla bu alacakları takip etmekle yükümlüdür.'
        ],
        4,
        'Kamu tüzel kişiliğinin sürekliliği ilkesi gereği muhtar değişse de köy tüzel kişiliğinin hak, alacak ve borçları devam eder. Yeni muhtar ve ihtiyar meclisi önceki dönemden devreden salma, kira ve kesinleşmiş ceza alacaklarını kanuni süresi içinde takip ve tahsil etmekle yükümlüdür.',
        '442 s. Köy K. m. 36, 66'
      ),
      q(
        16,
        18,
        'İleri',
        'Olay: (L) köyünde ihtiyar meclisi, köy içinde oturanlardan toplanan salmanın miktarını köyün fiili ihtiyacının çok üzerinde belirlemiş ve üstelik salmayı köydeki yalnızca tek bir aileye ağır şekilde yükleyerek diğer zengin hanelere hiç pay çıkarmamıştır. Mağdur aile kaymakamlığa başvurmuştur.\n\n442 sayılı Köy Kanunu çerçevesinde bu işlem hakkında verilecek hukuki karar nasıl olmalıdır?',
        [
          'Salma miktarı köy ihtiyacına göre belirlenmediği ve ailelerin ödeme gücüne (mali gücüne) göre adil dağıtılmadığı için işlem köylü yararına/kanuna aykırı olup kaymakamlıkça m. 40 kapsamında bozulmalıdır.',
          'İhtiyar meclisinin salma dağıtımında hiçbir adalet veya ölçü sınırı yoktur; işlem hukuken geçerlidir.',
          'Mağdur aile ancak köy korucusu kadrosuna geçerse salma borcundan muaf sayılır.',
          'Salmayı ödeme gücü yüksek olanlardan değil yalnızca köye yeni taşınanlardan alma zorunluluğu vardır.',
          'Salma yalnızca belediyelere özgü bir vergi olduğundan köyde salma kararı hiç alınamaz.'
        ],
        0,
        '442 sayılı Kanun m. 16 ve devamı uyarınca salma, köyün zorunlu ve isteğe bağlı bütçe giderlerini karşılamak için köydeki ailelerden ödeme güçlerine (hal ve vakitlerine) göre adil ölçüler içinde alınır. Tek bir aileye keyfi ve orantısız yük yükleyen karar hem kanuni ölçüye hem köy yararına aykırı olduğundan m. 40 uyarınca bozulur ve idari yargıda iptale tabidir.',
        '442 s. Köy K. m. 16–18, 40'
      ),
      q(
        16,
        19,
        'İleri',
        'Olay: (T) köyünde iki komşu arasında bahçe duvarı yüzünden çıkan ihtilafı çözmek üzere ihtiyar meclisi toplanmıştır. Ancak ihtiyar meclisinin seçilmiş üyelerinden biri taraflardan birinin birinci dereceden akrabası (babası) olduğu hâlde oturuma katılıp akrabası lehine oy kullanmıştır.\n\n442 sayılı Kanun m. 28 ve tarafsızlık ilkesi bakımından bu meclis kararının hukuki niteliği nedir?',
        [
          'Köy küçük bir yer olduğundan ihtiyar meclisinde akrabalık sebebiyle toplantıya katılma yasağı uygulanmaz.',
          'Akrabası lehine oy kullanan üyenin oyu iki oy sayılır ve karar kesinleşir.',
          'Üyenin yakınına ilişkin karar sadece ilçe kaymakamı da o köyde oturuyorsa geçersiz olur.',
          'Kendisi veya yakın akrabasıyla ilgili konularda üyenin oylamaya katılması tarafsızlık ve kanuni menfaat/hısımlık yasağına aykırı olduğundan karar şekil ve usul yönünden sakattır.',
          'Bu durumda karar iptal edilmez, ancak akrabası lehine oy veren üyeye köy imamınca ihtar verilir.'
        ],
        3,
        'İdare hukukunun temel tarafsızlık ilkesi ve 442 sayılı Kanun’daki hısımlık/menfaat bağdaşmazlığı kuralları uyarınca, ihtiyar meclisi üyesi kendisini veya birinci/yakın dereceden hısımlarını doğrudan ilgilendiren bir uyuşmazlık ya da kararda görüşmeye ve oylamaya katılamaz. Katılımı halinde tesis edilen karar usul yönünden sakat hale gelir.',
        '442 s. Köy K. m. 28, 47'
      ),
      q(
        16,
        20,
        'İleri',
        '442 sayılı Köy Kanunu’nun 47–67. maddelerinde düzenlenen ihtiyar meclisi yetkileri, köy cezaları, kamulaştırma ve mali hükümler bir bütün olarak değerlendirildiğinde aşağıdakilerden hangisi söylenemez?',
        [
          'İhtiyar meclisi köy içi küçük ihtilaflarda öncelikle barıştırma ve uzlaştırma işlevi görür.',
          'Köy tüzel kişiliği, Anayasa m. 127 uyarınca doğrudan kendi adına mahkeme açma veya kamulaştırma yapma ehliyetine sahip olmayan bir dernek statüsündedir.',
          'Köy adına yapılacak kamulaştırmalarda kamu yararı kararını ihtiyar meclisi alır; ilçe kaymakamı veya il valisi onaylar.',
          'Köyün orta malları ve kamu hizmetine ayrılmış tesisleri hacizden korunur ve özel mülkiyete geçirilemez.',
          'Köy bütçesinin harcanmasında ve alacaklarının takibinde muhtar ile ihtiyar meclisi kanuni usul ve vesayet denetimine tabidir.'
        ],
        1,
        'Köy, Anayasa m. 127’de açıkça sayılmış bağımsız bir mahalli idare (yerel yönetim) kamu tüzel kişisidir; dernek statüsünde değildir. Kendi adına dava açabilir, taşınır/taşınmaz edinebilir, bütçe yapabilir ve mülki amirin onayıyla kamulaştırma gerçekleştirebilir.',
        '442 s. Köy K. m. 7, 44, 47–67; Anayasa m. 127'
      )
    ]
  }
];
