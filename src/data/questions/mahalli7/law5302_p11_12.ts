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
) => qMahalliLaw('5302', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_5302_P11_12: AnayasaTestPack[] = [
  {
    id: 'kanun-5302-test-11',
    testNumber: 11,
    title: 'Test 11 · Kuruluş, Belediye Sınırı İçi-Dışı Görev Ayrımı ve Çevre Düzeni Planı',
    articleRange: 'm. 1–8',
    focusSummary:
      'İl özel idaresinin kanunla kuruluşu ve tüzel kişiliği, ilin tamamını kapsayan görevler ile belediye sınırları dışında yürütülen görevlerin ayrımı, il çevre düzeni planı onay prosedürü, OSB yetki sınırı ve belediye-il özel idaresi ortak hizmet ilişkileri.',
    durationMinutes: 25,
    questions: [
      q(
        11,
        1,
        'İleri',
        'Olay: Büyükşehir statüsünde olmayan (A) İlinde il özel idaresi bütçesinden yapılacak yatırımlar planlanmaktadır. Gündeme şu dört hizmet getirilmiştir: (I) İl merkezindeki bir devlet ilkokulunun ek bina inşaatı; (II) İl merkezindeki belediye sınırları içinde kalan bir mahalle sokağının asfaltlanması; (III) İl merkezinde bulunan bir devlet hastanesine ek poliklinik binası yapılması; (IV) Belediye sınırları dışında kalan bir köyün içme suyu isale hattının yenilenmesi.\n\n5302 sayılı Kanun m.6 uyarınca (A) İl Özel İdaresinin bu dört hizmetten hangilerini yerine getirmesi Kanun’a uygundur?',
        [
          'I, III ve IV numaralı hizmetler il özel idaresinin görev alanına girer; II numaralı belediye sınırları içindeki mahalle sokağının asfaltlanması ise belediye sınırları dışına özgülenen görevlerden olduğundan il özel idaresince yapılamaz.',
          'Yalnızca IV numaralı hizmet yapılabilir; belediye sınırı içinde kalan hiçbir okul veya sağlık tesisi yapılamaz.',
          'Dört hizmetin tamamı il özel idaresince doğrudan yapılır.',
          'Yalnızca I ve II yapılabilir; sağlık ve içme suyu hizmetleri kapsam dışındadır.',
          'Belediye sınırları içindeki tüm hizmetler valilik emriyle il özel idaresince yapılır.',
        ],
        0,
        '5302 sayılı Kanun m.6’da görevler iki gruba ayrılmıştır: (a) bendinde sayılan gençlik-spor, sağlık, tarım, ilk ve ortaöğretim kurumlarının arsa temini, bina yapım-bakım-onarımı gibi hizmetler ilin tüm sınırları içinde (belediye içi dâhil) yürütülür (I ve III uygundur). (b) bendinde sayılan imar, yol, su, kanalizasyon, katı atık, çevre, park-bahçe hizmetleri ise yalnızca **belediye sınırları dışında** yürütülür (IV uygun, II ise belediye sınırı içi mahalle yolu olduğundan belediyenin görevidir).',
        '5302 s. K. m. 6'
      ),
      q(
        11,
        2,
        'İleri',
        'Olay: (B) İlinde (büyükşehir belediyesi bulunmamaktadır) ilin gelecek 25 yıllık mekânsal gelişimini yönlendirecek **İl Çevre Düzeni Planı** hazırlanacaktır.\n\n5302 sayılı Kanun m.6 uyarınca il çevre düzeni planının hazırlanma koordinasyonu ve onay usulü aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Planı yalnızca il genel meclisi hazırlar ve valinin onayıyla kesinleşir.',
          'Valinin koordinasyonunda büyükşehir olmayan illerde il belediyesi ve il özel idaresi ile birlikte yapılır; belediye meclisi ile il genel meclisi tarafından ayrı ayrı onaylanır.',
          'Planı yalnızca Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğü tek başına onaylar.',
          'Planı il encümeni hazırlar ve belediye encümeni onaylar.',
          'Plan il genelindeki tüm köy muhtarlarının imzasıyla yürürlüğe girer.',
        ],
        1,
        '5302 sayılı Kanun m.6 uyarınca il çevre düzeni planı; valinin koordinasyonunda, büyükşehirlerde büyükşehir belediyeleri, diğer illerde il belediyesi ve il özel idaresi ile birlikte yapılır; il çevre düzeni planı belediye meclisi ile il genel meclisi tarafından onaylanır (Bakanlığın yetkili olduğu alanlar ve üst ölçekli plan hükümleri saklıdır).',
        '5302 s. K. m. 6'
      ),
      q(
        11,
        3,
        'Orta',
        '5302 sayılı Kanun m.4’e göre bir il özel idaresinin hukuki kuruluşu ve tüzel kişiliğinin sona ermesiyle ilgili temel kural nedir?',
        [
          'Cumhurbaşkanı kararıyla kurulur, İçişleri Bakanlığı kararıyla sona erer.',
          'İl genel meclisinin ilk toplantı kararıyla kurulur.',
          'İl özel idaresi, ilin kurulmasına dair kanunla kurulur ve ilin kaldırılmasıyla tüzel kişiliği sona erer.',
          'Nüfusu 100.000’i aşan her ilçede ayrı bir il özel idaresi kurulur.',
          'Valilik kararnamesiyle kurulup il encümeni kararıyla kapatılır.',
        ],
        2,
        '5302 sayılı Kanun m.4 uyarınca il özel idaresi, ilin kurulmasına dair **kanunla** kurulur ve ilin kaldırılmasıyla (ya da büyükşehir belediyesi kurulan illerde olduğu gibi kanunla kaldırılmasıyla) tüzel kişiliği sona erer.',
        '5302 s. K. m. 4'
      ),
      q(
        11,
        4,
        'İleri',
        'Olay: (C) İlinde büyükşehir belediyesi bulunmamaktadır. İl sınırları içindeki belediye sınırları dışında kalan bir bölgede kurulu bulunan Organize Sanayi Bölgesinin (OSB) kendi sınırları içindeki yeni bir fabrika binasına il özel idaresi yapı ruhsatı ve iskan vermeye çalışmıştır.\n\n5302 sayılı Kanun m.6/son ve 4562 sayılı OSB Kanunu birlikte değerlendirildiğinde bu işlem hukuka uygun mudur?',
        [
          'Evet, belediye sınırları dışındaki her bina için ruhsatı il özel idaresi verir.',
          'Evet, OSB yönetim kurulu yalnızca fabrika açma ruhsatı verir, yapı ruhsatını veremez.',
          'Evet, vali izin verirse il özel idaresi OSB içinde ruhsat keser.',
          'Hayır, 4562 sayılı OSB Kanunu ile OSB’lere verilen yetkiler 5302 m.6/son uyarınca saklı tutulduğundan, OSB sınırları içindeki imar ve yapı ruhsatı/iskan yetkisi il özel idaresine değil OSB tüzel kişiliğine aittir.',
          'Hayır, ruhsat yetkisi ilçe kaymakamına aittir.',
        ],
        3,
        '5302 sayılı Kanun m.6’nın son cümlesi ve m.7/son kapsamında 4562 sayılı Organize Sanayi Bölgeleri Kanunu ile OSB’lere tanınan yetkiler saklıdır. Dolayısıyla OSB sınırları içindeki yapı ruhsatı, yapı kullanma izni ve işyeri açma ruhsatı yetkileri OSB yönetimindedir.',
        '5302 s. K. m. 6; 4562 s. K.'
      ),
      q(
        11,
        5,
        'İleri',
        'Olay: (D) İl Özel İdaresi, il merkezindeki yoksul vatandaşlara yönelik gelir getirici küçük işletme projeleri için "mikro kredi" programı başlatmak istemektedir. Bazı encümen üyeleri "bu hizmetin il merkezindeki belediye sınırları içinde kaldığı için il özel idaresince verilemeyeceğini" öne sürmüştür.\n\n5302 sayılı Kanun m.6/a uyarınca bu itiraz haklı mıdır?',
        [
          'Evet, mikro kredi yalnızca belediyelerce verilebilir.',
          'Evet, il özel idaresi yalnızca köylerde mikro kredi verebilir.',
          'Evet, mikro kredi verme yetkisi yalnızca ilçe kaymakamlıklarına aittir.',
          'Evet, il özel idaresi bütçesinden sosyal yardım yapılamaz.',
          'Hayır; yoksullara mikro kredi verilmesi, sosyal hizmet ve yardımlar ile kültür-sanat-sağlık hizmetleri 5302 m.6/a kapsamında sayıldığından il özel idaresi tarafından il sınırları içinde (belediye sınırları içi dâhil) yürütülebilir.',
        ],
        4,
        '5302 sayılı Kanun m.6/a gereğince sosyal hizmet ve yardımlar ile **yoksullara mikro kredi verilmesi**, il özel idaresinin belediye sınırları içine de giren tüm il sınırları kapsamındaki görevleri arasında sayılmıştır.',
        '5302 s. K. m. 6/a'
      ),
      q(
        11,
        6,
        'İleri',
        'Olay: (E) İl Özel İdaresi, kendi il sınırları içindeki bir ilçe belediyesinin sınırları içinde kalan ve aynı zamanda ilin kültür mirası sayılan tarihî bir lisenin restorasyonunu üstlenmek istemektedir. Ayrıca belediyeye ait bir iş makinesini de belediye sınırları dışındaki köy yollarında ortak kullanmak için anlaşma yapacaktır.\n\n5302 sayılı Kanun m.6 ve m.64 çerçevesinde bu iş birlikleri nasıl değerlendirilir?',
        [
          'İl özel idaresi, il genel meclisi kararı üzerine yapılacak anlaşmaya göre diğer mahalli idareler ve kamu kurumlarıyla ortak hizmet projeleri yürütebilir; ilk ve ortaöğretim kurumlarının yapım, bakım ve onarımı da zaten 5302 m.6/a gereği tüm il sınırları içinde il özel idaresinin görevidir.',
          'İl özel idaresi ile belediye hiçbir koşulda ortak protokol imzalayamaz.',
          'İlçe belediye sınırları içindeki lise binası onarımı il özel idaresinin görev alanına girmez.',
          'Ortak proje yapmak için mutlaka Danıştay izni alınmalıdır.',
          'İş makinesi anlaşmasını yalnızca il encümeni meclise sormadan yapar.',
        ],
        0,
        '5302 sayılı Kanun m.6/a uyarınca ilk ve ortaöğretim kurumlarının arsa temini, binalarının yapım, bakım ve onarımı tüm il sınırları içinde il özel idaresinin görevidir. Ayrıca m.64 (diğer kuruluşlarla ilişkiler) uyarınca il özel idaresi il genel meclisinin kararı üzerine yapacağı anlaşmaya göre belediyelerle ortak hizmet projeleri gerçekleştirebilir.',
        '5302 s. K. m. 6/a, m. 64'
      ),
      q(
        11,
        7,
        'Orta',
        '5302 sayılı Kanun m.5 ve m.6’ya göre aşağıdakilerden hangisi il özel idaresinin yalnızca **belediye sınırları dışında** yerine getirebileceği görevlerden biridir?',
        [
          'İl çapında kültür, sanat ve turizm etkinlikleri düzenlemek',
          'Katı atık toplama-bertaraf, imar, yol, su ve kanalizasyon hizmetleri',
          'Yetiştirme yurtları ve çocuk yuvaları kurmak',
          'Erozyonun önlenmesi ve toprağın korunması çalışmaları yapmak',
          'İlk ve ortaöğretim binalarının bakım ve onarımını gerçekleştirmek',
        ],
        1,
        '5302 sayılı Kanun m.6/b’ye göre imar, yol, su, kanalizasyon, katı atık, çevre, acil yardım ve kurtarma, orman köylerinin desteklenmesi, ağaçlandırma, park ve bahçe tesisine ilişkin hizmetler **belediye sınırları dışında** yürütülür. Diğer şıklardakiler m.6/a gereği ilin tamamında yürütülen görevlerdir.',
        '5302 s. K. m. 6/a-b'
      ),
      q(
        11,
        8,
        'İleri',
        'Olay: (F) İlinde büyükşehir belediyesi bulunmamaktadır. İlin (K) İlçesinin köy yerleşim bölgesinde yer alan ve belediye sınırları dışındaki bir arsada akaryakıt istasyonu açılması için yatırımcı başvurmuştur.\n\n5302 sayılı Kanun m.7/c uyarınca belediye sınırları dışındaki bu gayrisıhhi müesseseye işyeri açma ve çalışma ruhsatı verme yetkisi kime aittir?',
        [
          'En yakın ilçe belediye başkanlığına',
          'Köy muhtarı ve ihtiyar meclisine',
          'İl özel idaresine',
          'Ticaret ve Sanayi Odasına',
          'İlçe emniyet müdürlüğüne',
        ],
        2,
        '5302 sayılı Kanun m.7/c uyarınca belediye sınırları dışındaki gayrisıhhi müesseseler ile umuma açık istirahat ve eğlence yerlerine ruhsat vermek ve bunları denetlemek il özel idaresinin yetki ve imtiyazları arasındadır.',
        '5302 s. K. m. 7/c'
      ),
      q(
        11,
        9,
        'İleri',
        'Olay: (G) İl Özel İdaresi bütçesinden bir yatırım yapılırken il genel meclisi, kamu kurumlarına ait olup belediye sınırları içinde kalan bir hizmet binasının (örneğin bir adliye veya emniyet ek hizmet binasının) yapımını herhangi bir anlaşma olmadan tek başına üstlenmek istemiştir.\n\n5302 sayılı Kanun m.6 ve m.64 çerçevesinde değerlendirme nedir?',
        [
          'İl özel idaresi her kamu kurumunun binasını meclis kararı olmadan doğrudan yapabilir.',
          'Adliye binası yapmak il özel idaresinin asli m.6 görevidir.',
          'Kamu kurumlarına ait yapım işleri ancak encümen emriyle yapılır.',
          'Adliye veya emniyet binası yapımı m.6/a kapsamında il özel idaresinin doğrudan asli görevi değildir (ilköğretim/ortaöğretim/sağlık gibi sayılanlar dışındadır); ancak m.64/a uyarınca il genel meclisi kararı üzerine ilgili kamu kurumuyla yapılacak anlaşmaya uygun olarak yapım-bakım işi üstlenilebilir.',
          'Diğer kamu kurumlarına hiçbir şekilde yapım işi desteği verilemez.',
        ],
        3,
        '5302 sayılı Kanun m.6/a’da il ve ortaöğretim binaları açıkça asli görev sayılırken, diğer kamu kurumlarına ait yapım, bakım, onarım ve taşıma işleri m.64/a gereği il genel meclisinin kararı üzerine yapılacak anlaşma ile bedelli veya bedelsiz üstlenilebilir.',
        '5302 s. K. m. 6/a, m. 64/a'
      ),
      q(
        11,
        10,
        'İleri',
        '5302 sayılı Kanun m.7’de sayılan il özel idaresinin yetki ve imtiyazları arasında **yer almayan** husus aşağıdakilerden hangisidir?',
        [
          'Kanunların verdiği yetki çerçevesinde yönetmelik çıkarmak, emir vermek, yasak koymak ve uygulamak',
          'İl sınırları dışındaki köylerde mahalli müşterek ihtiyaçlar için imar ve altyapı ruhsatları düzenlemek',
          'Taşınır ve taşınmaz malları almak, satmak, kiralamak, takas etmek ve sınırlı ayni hak tesis etmek',
          'Özel kanunlarla kendisine verilen vergi, resim ve harçları tarh, tahakkuk ve tahsil etmek',
          'Belediye sınırları içindeki tüm binaların inşaat yapı ruhsatlarını belediyelere bırakmaksızın doğrudan düzenlemek',
        ],
        4,
        'Belediye sınırları içindeki binalara yapı ruhsatı ve iskan vermek 3194 ve 5393 sayılı Kanunlar gereğince ilgili belediyeye aittir; 5302 m.6–7 uyarınca il özel idaresinin imar ve yapı ruhsatı yetkisi **belediye sınırları dışındaki** alanlarla sınırlıdır.',
        '5302 s. K. m. 6, m. 7'
      ),
      q(
        11,
        11,
        'İleri',
        'Olay: (H) İlinde il özel idaresi tarafından belediye sınırları dışında yapılacak bir katı atık bertaraf tesisi için özel bir şahsa ait tarla satın alınmak istenmiş, ancak malik satışa yanaşmamıştır.\n\n5302 sayılı Kanun m.7 ve m.26/d uyarınca il özel idaresinin kamulaştırma yetkisi hangi usulle işletilir?',
        [
          'İl encümeni karar alır (imar/hizmet programlarına uygun kamulaştırma kararlarını almak ve uygulamak il encümeninin görevidir) ve 2942 sayılı Kamulaştırma Kanunu hükümlerine göre işlem yapılır.',
          'İl özel idarelerinin hiçbir kamulaştırma yetkisi yoktur.',
          'Kamulaştırma kararını yalnızca köy ihtiyar meclisi alır.',
          'Vali tek başına tapu kaydını il özel idaresine geçirir.',
          'Kamulaştırma kararı yalnızca TBMM tarafından çıkarılır.',
        ],
        0,
        '5302 sayılı Kanun m.7/d ve m.26/d uyarınca il özel idaresi hizmetlerinin gerektirdiği kamulaştırma işlemlerini yapabilir; imar programlarına ve hizmet gereksinimlerine uygun kamulaştırma kararlarını almak ve uygulamak **il encümeninin** görev ve yetkileri arasındadır.',
        '5302 s. K. m. 7/d, m. 26/d'
      ),
      q(
        11,
        12,
        'İleri',
        'Olay: (I) İl Özel İdaresi, ilin tamamını ilgilendiren bir hizmetin yerine getirilmesi için belediye sınırları içinde de görev yapabildiği bir alanda çalışma yürütmektedir; ancak bu hizmetin planlanması sırasında il merkezindeki belediye ile yetki çatışması çıkmıştır.\n\n5302 sayılı Kanun m.6’daki hizmet önceliği ve sınır ilkelerine göre aşağıdakilerden hangisi doğrudur?',
        [
          'İl özel idaresi hizmetlerin yerine getirilmesinde öncelik sırasını mali durumu ve hizmetin ivediliği dikkate alarak belirler; belediye sınırları içindeki imar/altyapı dışı ortak konularda (sağlık, eğitim, kültür, sosyal hizmet vb.) belediyelerle çakışma olmaması için koordinasyon ve ortak proje esasları işletilir.',
          'Belediye ile çatışma çıkarsa il özel idaresi belediyeyi fesheder.',
          'İl özel idaresi hizmet önceliğini yalnızca ilçe kaymakamlarının oylamasıyla belirler.',
          'Hizmet önceliği her yıl Sayıştay tarafından belirlenir.',
          'Belediye sınırları içinde il özel idaresi hiçbir şekilde eğitim yatırımı yapamaz.',
        ],
        0,
        '5302 sayılı Kanun m.6/2. fıkra uyarınca hizmetlerin yerine getirilmesinde öncelik sırası, il özel idaresinin mali durumu ve hizmetin ivediliği dikkate alınarak belirlenir. m.6/a kapsamındaki tüm il geneli görevlerde de belediyelerle koordinasyon gözetilir.',
        '5302 s. K. m. 6'
      ),
      q(
        11,
        13,
        'Orta',
        '5302 sayılı Kanun m.8 uyarınca il özel idaresi bütçesinden bir yatırımın yapılabilmesi veya il özel idaresince herhangi bir yeni hizmet üstlenilebilmesi bakımından aranan **hizmet sunumu** esası aşağıdakilerden hangisidir?',
        [
          'Hizmetlerin yalnızca il merkezinde yoğunlaştırılması',
          'İl özel idaresi hizmetlerinin vatandaşlara en yakın yerlerde ve en uygun yöntemlerle sunulması; hizmetlerin yürütülmesinde engelli, yaşlı, düşkün ve dar gelirlilerin durumuna uygun yöntemler uygulanması',
          'Hizmetlerin tamamen özel sektöre devredilip idarenin çekilmesi',
          'Hizmetlerin yalnızca köy derneklerince yürütülmesi',
          'Vatandaşların yalnızca dilekçe ile merkeze başvurması zorunluluğu',
        ],
        1,
        '5302 sayılı Kanun m.6/3. fıkra (ve hizmet sunum ilkeleri) uyarınca il özel idaresi hizmetleri, vatandaşlara en yakın yerlerde ve en uygun yöntemlerle sunulur; hizmet sunumunda engelli, yaşlı, düşkün ve dar gelirlilerin durumuna uygun yöntemler uygulanır.',
        '5302 s. K. m. 6'
      ),
      q(
        11,
        14,
        'İleri',
        'Olay: (J) İl Özel İdaresi, il genelindeki bir devlet üniversitesinin kampüsü içinde bulunan fakülte binalarının bakım ve onarımını herhangi bir anlaşma yapmaksızın doğrudan m.6/a kapsamında "eğitim görevi" olarak yapmaya karar vermiştir.\n\n5302 sayılı Kanun m.6/a ve m.64 hükümlerine göre bu kararın hukuka uygunluğu nedir?',
        [
          'Üniversiteler de m.6/a kapsamındadır; doğrudan yapılabilir.',
          'İl özel idaresi üniversite binalarını hiçbir yolla onaramaz.',
          '5302 m.6/a’daki doğrudan eğitim görevi "ilk ve orta öğretim kurumları" ile sınırlıdır; yükseköğretim kurumlarına (üniversitelere) ait yapım veya onarım işleri ancak m.64/a kapsamında il genel meclisi kararı üzerine yapılacak anlaşma ile üstlenilebilir.',
          'Üniversite binalarını yalnızca belediye encümeni onarır.',
          'Bu konuda karar yetkisi ilçe kaymakamındadır.',
        ],
        2,
        '5302 sayılı Kanun m.6/a açıkça "**ilk ve orta öğretim kurumlarının** arsa temini, binalarının yapım, bakım ve onarımı ile diğer ihtiyaçlarının karşılanması"nı doğrudan görev saymıştır. Üniversiteler gibi diğer kamu kurumlarına ait yapım-onarım işleri ise ancak m.64/a çerçevesinde meclis kararı üzerine yapılacak anlaşma ile üstlenilebilir.',
        '5302 s. K. m. 6/a, m. 64/a'
      ),
      q(
        11,
        15,
        'İleri',
        'Olay: (K) İl Özel İdaresinin yeni seçilen il genel meclisi, "il sınırları içindeki belediye sınırları dışında yer alan tüm taşınmazların imar planı yetkisini" çevre ve şehircilik il müdürlüğüne devreden genel bir karar almıştır.\n\n5302 sayılı Kanun m.6 ve idare hukukundaki yetki devri ilkeleri açısından bu kararın geçerliliği nedir?',
        [
          'İl genel meclisi kanunla verilen imar yetkisini istediği kuruma tamamen devredebilir.',
          'Vali onaylarsa devir kesinleşir.',
          'Yetki devri ancak encümen kararıyla yapılabilir.',
          'Kanunla il özel idaresine verilmiş olan asli görev ve yetki (belediye sınırları dışında imar yetkisi) meclis kararıyla başka bir idareye tamamen terk edilemez/devredilemez; böyle bir devir yetki saptırması ve kanuna aykırılık nedeniyle geçersizdir.',
          'Belediye sınırları dışındaki imar yetkisi zaten valiliğe değil muhtarlara aittir.',
        ],
        3,
        'İdare hukukunda yetki, kanundan kaynaklanır ve kanunda açıkça izin verilmedikçe asli kamu tüzel kişisinin görev alanı başka bir kuruma toptan devredilemez. 5302 m.6/b ve m.10/c ile il özel idaresine verilen belediye sınırları dışı imar planı yetkisi meclis kararıyla terk edilemez.',
        '5302 s. K. m. 6/b, m. 10/c'
      ),
      q(
        11,
        16,
        'İleri',
        '5302 sayılı Kanun m.7/e ve m.7/son uyarınca il özel idaresinin kendi görev alanındaki mallarına ve borçlarına karşı uygulanan **haciz ve vergi muafiyeti** güvencesi aşağıdakilerin hangisinde doğru ifade edilmiştir?',
        [
          'İl özel idaresinin yalnızca makam araçları haczedilemez, diğer tüm malları haczedilir.',
          'İl özel idaresinin kamu hizmetine fiilen tahsis edilen malları ile özel kanunlarla getirilen vergi, resim ve harç muafiyetleri korunur; devlet mallarına karşı işlenen suçlarla ilgili ceza hükümleri bu mallar hakkında da uygulanır (5302 m.7/son ve 5393 m.15 paraleli).',
          'İl özel idaresi hiçbir vergiden muaf değildir.',
          'İl özel idaresinin tüm banka hesapları her borç için doğrudan haczedilebilir.',
          'Bu güvence yalnızca büyükşehir belediyelerine tanınmıştır.',
        ],
        1,
        '5302 sayılı Kanun m.7 uyarınca il özel idaresinin kamu hizmetine tahsisli malları, vergi, resim ve harçları ile proje karşılığı tahsisli kredileri haczedilemez; il özel idaresi kamulaştırma ve kamu yararı işlemlerinde damga vergisi ve harç istisnalarından yararlanır ve il özel idaresinin mallarına karşı işlenen suçlar Devlet malına karşı işlenmiş sayılır.',
        '5302 s. K. m. 7'
      ),
      q(
        11,
        17,
        'İleri',
        'Olay: (L) İl Özel İdaresinde il sınırları içinde bir köyün kırsal yol yapım ihalesini yapan il encümeni yerine, il genel meclisi tüm ihale dosyasını kendi gündemine alıp müteahhidi bizzat seçmeye kalkışmıştır.\n\n5302 sayılı Kanun m.10 ve m.26 uyarınca bu durum nasıl değerlendirilir?',
        [
          'İl genel meclisi üst karar organı olduğundan ihaleleri de doğrudan yapabilir.',
          'Müteahhit seçimi valinin yazılı onayıyla meclise devredilebilir.',
          'İhale yapma yetkisi yalnızca genel sekreterin şahsi yetkisindedir.',
          'İl genel meclisi genel politika, plan, bütçe ve karar organıdır; bütçede öngörülen hizmet ve işlerin ihalesi ile taşınmaz kiralama/satım ihalelerini 2886 ve 4734 sayılı kanunlar çerçevesinde yürütme yetkisi il encümenine ve harcama birimlerine ait olduğundan meclisin doğrudan ihale komisyonu gibi müteahhit seçmesi yetki tecavüzüdür.',
          'Köy yolları ihalesini yalnızca Köylere Hizmet Götürme Birliği meclisi yapar.',
        ],
        3,
        '5302 sayılı Kanun’da organlar arası görev ayrımı esastır: il genel meclisi stratejik plan, bütçe, taşınmaz alım-satım kararı ve yönetmelik gibi düzenleyici/genel kararları alır (m.10); kanunlarda öngörülen ihale, ceza ve 3 yıla kadar kiralama gibi icrai/yürütme kararları ise il encümenine aittir (m.26).',
        '5302 s. K. m. 10, m. 26'
      ),
      q(
        11,
        18,
        'Orta',
        '5302 sayılı Kanun m.2 ve m.3 uyarınca il özel idaresinin tanımlanan organları aşağıdakilerin hangisinde eksiksiz ve doğru olarak verilmiştir?',
        [
          'İl Genel Meclisi, İl Encümeni ve Vali',
          'İl Genel Meclisi, İl İdare Kurulu ve Kaymakamlar',
          'İl Genel Meclisi, İl Encümeni ve Genel Sekreter',
          'Vali, Belediye Başkanı ve Genel Sekreter',
          'İl Encümeni, YİKOB ve İl Özel İdare Başkanı',
        ],
        0,
        '5302 sayılı Kanun m.3’te "İl özel idaresinin organları: İl genel meclisi, il encümeni ve validir" denilmektedir. Genel sekreter ise organ değil, il özel idaresi idari teşkilatının (m.35) en üst memur yöneticisidir.',
        '5302 s. K. m. 3'
      ),
      q(
        11,
        19,
        'İleri',
        'Olay: (M) İlinde, 5302 sayılı Kanun m.7/a uyarınca belediye sınırları dışında kalan bir kırsal alana yönelik olarak gürültü ve çevre kirliliğini önleyici yeni idari kurallar ve idari yaptırımlar öngören bir yönetmelik çıkarılmak istenmektedir.\n\n5302 sayılı Kanun m.10/k ve m.55 çerçevesinde yönetmelik çıkarma ve idari ceza uygulama yetkileri sırasıyla hangi organlara aittir?',
        [
          'Yönetmeliği vali çıkarır, cezayı genel sekreter verir.',
          'Yönetmeliği il encümeni çıkarır, cezayı meclis verir.',
          'Yönetmeliği il genel meclisi çıkarır (m.10/k); emir ve yasaklara aykırı davrananlara 5326 sayılı Kabahatler Kanunu uyarınca idari para cezası verme yetkisi ise il encümenine aittir (m.26/e, m.55).',
          'Her iki yetki de yalnızca İçişleri Bakanlığındadır.',
          'Yönetmeliği kaymakamlar ortaklaşa çıkarır.',
        ],
        2,
        '5302 sayılı Kanun m.10/k gereğince il özel idaresi tarafından çıkarılacak yönetmelikleri kabul etmek **il genel meclisinin** görevidir; m.26/e ve m.55 uyarınca kanunlarda ve il genel meclisi kararlarında öngörülen idari cezaları vermek ise **il encümeninin** görev ve yetkisindedir.',
        '5302 s. K. m. 10/k, m. 26/e, m. 55'
      ),
      q(
        11,
        20,
        'İleri',
        'Olay: (N) İl Özel İdaresinde il genel meclisi, il çevre düzeni planını kabul etmiş; ancak aynı ildeki il merkez belediyesinin meclisi bu planı reddetmiştir.\n\n5302 sayılı Kanun m.6 uyarınca il çevre düzeni planının hukuki akıbeti nedir?',
        [
          'İl genel meclisi tek başına onayladığı için plan derhal yürürlüğe girer.',
          'Belediye meclisi reddetse bile vali tek başına planı onaylayıp kesinleştirir.',
          'İl çevre düzeni planı yalnızca belediye sınırları dışında yürürlüğe girer.',
          'Planı onaylama yetkisi il encümenine geçer.',
          '5302 m.6’da büyükşehir olmayan illerde il çevre düzeni planının il belediyesi ve il özel idaresince birlikte yapılıp belediye meclisi ile il genel meclisi tarafından onaylanması öngörüldüğünden, il belediye meclisinin onayı olmadan plan ortak onay şartını tamamlamış sayılmaz (üst ölçekli plan/Bakanlık yetkileri saklıdır).',
        ],
        4,
        '5302 sayılı Kanun m.6 uyarınca büyükşehir dışındaki illerde il çevre düzeni planı valinin koordinasyonunda il belediyesi ve il özel idaresi ile birlikte yapılır ve **belediye meclisi ile il genel meclisi tarafından onaylanır**. İki meclisin eş zamanlı/paralel onayı aranır.',
        '5302 s. K. m. 6'
      ),
    ],
  },
  {
    id: 'kanun-5302-test-12',
    testNumber: 12,
    title: 'Test 12 · İl Genel Meclisi, Başkanlık Divanı Seçimi ve Toplantı Düzeni',
    articleRange: 'm. 9–14',
    focusSummary:
      'İl genel meclisinin oluşumu, seçim sonrası 5. gün ilk toplanma ve başkanlık divanı seçimi (ilk 2 yıl / kalan süre ve oylama turları), valinin meclis başkanı olmaması, aylık toplantı haftası, bütçe 20 gün / diğer 5 gün süresi, olağanüstü çağrı ve gizli oturum usulü.',
    durationMinutes: 25,
    questions: [
      q(
        12,
        1,
        'İleri',
        'Olay: (A) İlinde mahalli idareler genel seçimleri yapılmış ve seçim sonuçları kesinleşerek ilan edilmiştir. Yeni seçilen il genel meclisi üyeleri ilk toplantıyı yapmak ve başkanlık divanını seçmek üzere bir araya gelecektir.\n\n5302 sayılı Kanun m.11 uyarınca il genel meclisinin ilk toplantı günü, geçici başkanlık divanı ve yeni başkanlık divanı üyelerinin görev süresi aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Seçim sonuçlarının ilanını takip eden 5. gün kendiliğinden toplanır; en yaşlı üyenin başkanlığında en genç iki üye kâtip olur; gizli oyla seçilecek başkanlık divanı ilk dönem için 2 yıl görev yapmak üzere seçilir (sonraki dönem kalan süre içindir).',
          'Valinin çağrısıyla 15 gün içinde toplanır; vali divana kalıcı olarak başkanlık eder.',
          'Seçimden 30 gün sonra toplanır; başkanlık divanı 5 yıl süreyle bir kez seçilir.',
          'İlk toplantıda en genç üye başkan olur; oylama açık yapılır ve divan 1 yıl görev yapar.',
          'İlk toplantıya il encümeni genel sekreteri başkanlık eder; divan 3 yıl için seçilir.',
        ],
        0,
        '5302 sayılı Kanun m.11 gereğince il genel meclisi seçim sonuçlarının ilanını takip eden **beşinci gün** kendiliğinden toplanır; en yaşlı üyenin başkanlığında en genç iki üye kâtiplik yapar. Meclis, kendi üyeleri arasından gizli oyla **iki yıl** görev yapmak üzere meclis başkanı, birinci ve ikinci başkan vekilleri ile ikisi yedek dört kâtip üye seçer (ilk iki yıldan sonra seçilenler kalan süre için görev yapar).',
        '5302 s. K. m. 11'
      ),
      q(
        12,
        2,
        'İleri',
        'Olay: 40 üyeli (B) İl Genel Meclisinde meclis başkanı seçimi yapılmaktadır. İlk iki oylama turunda adaylardan hiçbiri gerekli çoğunluğu sağlayamamıştır. Üçüncü turda tüm 40 üye oylamaya katılmış ve aday (X) 20 oy, aday (Y) 18 oy almış, 2 oy da boş çıkmıştır.\n\n5302 sayılı Kanun m.11’deki seçim turları kuralına göre üçüncü turda başkan seçilmiş sayılır mı ve gerekçesi nedir?',
        [
          'Evet, en çok oyu alan (X) 20 oyla üçüncü turda seçilmiştir.',
          'Hayır; 5302 m.11 uyarınca meclis başkanı seçiminin ilk iki oylamasında üye tam sayısının üçte iki çoğunluğu (27 oy), üçüncü oylamada ise üye tam sayısının salt çoğunluğu (40 üyede en az 21 oy) aranır; 20 oy salt çoğunluğu sağlamadığından dördüncü oylamaya geçilir ve en çok oy alan iki aday yarışır.',
          'Evet, üçüncü turda basit çoğunluk yeterlidir.',
          'Hayır, boş oylar geçerli kabul edilip (X)’e eklenerek 22 oyla seçilir.',
          'Üçüncü turda seçilemezse meclis başkanı olarak vali atanır.',
        ],
        1,
        '5302 sayılı Kanun m.11 gereğince Başkanlık Divanı seçiminde: 1. ve 2. oylamalarda üye tam sayısının **üçte iki** çoğunluğu, 3. oylamada üye tam sayısının **salt çoğunluğu** (40 üyede 21 oy) aranır. 20 oy salt çoğunluğu sağlamadığından 3. oylamada en çok oy alan iki aday (X ve Y) için **dördüncü oylama** yapılır ve burada en fazla oy alan üye seçilir.',
        '5302 s. K. m. 11'
      ),
      q(
        12,
        3,
        'İleri',
        'Olay: (C) İl Genel Meclisi Kasım ayı bütçe toplantısında bütçe tasarısını görüşürken 20. gün dolmasına rağmen bütçe oylaması tamamlanamamıştır. Meclis başkanı toplantıyı 5 gün daha uzatmaya karar vermiştir.\n\n5302 sayılı Kanun m.12 uyarınca il genel meclisinin olağan toplantı haftası ve toplantı süresi sınırları hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Meclis her ayın ikinci haftası toplanır; bütçe görüşmesi 30 güne kadar uzatılabilir.',
          'Meclis yalnızca üç ayda bir toplanır; bütçe toplantısı sınırsızdır.',
          'İl genel meclisi her ayın ilk haftası toplanır; bütçe görüşmesine rastlayan toplantı süresi en çok 20 gün, diğer toplantıların süresi en çok 5 gün olup meclis başkanınca kanuni azami 20 günlük bütçe toplantı süresi uzatılamaz.',
          'Bütçe toplantılarını yalnızca vali uzatabilir.',
          'İl genel meclisi toplantı süreleri belediyelerden farklı olarak en az 15 gün sürmek zorundadır.',
        ],
        2,
        '5302 sayılı Kanun m.12’ye göre il genel meclisi, her ayın **ilk haftası** önceden belirlediği günde toplanır; bütçe görüşmesine rastlayan toplantı süresi **en çok yirmi gün**, diğer toplantıların süresi ise **en çok beş gündür**. Bu azami yasal süre meclis başkanı kararıyla aşılamaz.',
        '5302 s. K. m. 12'
      ),
      q(
        12,
        4,
        'İleri',
        'Olay: (D) İlinde Kasım ayında bütçe görüşmeleri devam ederken komşu ilçede meydana gelen ciddi bir sel afeti nedeniyle acil ödenek aktarımı gerekmiş ve meclis tatil dönemindeyken olağanüstü toplanması gündeme gelmiştir.\n\n5302 sayılı Kanun m.12’ye göre il genel meclisini **olağanüstü toplantıya** çağırma yetkisi ve usulü aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Yalnızca vali meclisi tek başına olağanüstü toplantıya çağırıp yönetir.',
          'Yalnızca il encümeni çağrı yapabilir.',
          'Üyelerin en az yarısı istemedikçe olağanüstü toplantı yapılamaz.',
          'İl genel meclisi başkanı; valinin talebi veya meclis üyelerinin üçte birinin gerekçeli teklifi üzerine ya da acil durumlarda doğrudan lüzum görmesi hâlinde yılda 3 defadan fazla olmamak ve her toplantı bir birleşimi geçmemek üzere en az 3 gün önceden üyelere duyurarak meclisi olağanüstü toplantıya çağırır.',
          'Olağanüstü toplantı çağrısını İçişleri Bakanı yapar.',
        ],
        3,
        '5302 sayılı Kanun m.12’de olağanüstü toplantı usulü özenle düzenlenmiştir: Meclis başkanı, **valinin veya meclis üyelerinin üçte birinin gerekçeli teklifi üzerine ya da acil durumlarda** kendisi lüzum görmesi hâlinde (yılda 3 defayı ve her biri 1 birleşimi geçmemek üzere) en az 3 gün önceden duyuruyla meclisi olağanüstü toplantıya çağırır.',
        '5302 s. K. m. 12'
      ),
      q(
        12,
        5,
        'Orta',
        '5302 sayılı Kanun m.11’e göre **valinin** il genel meclisi başkanlığı ve meclis üyeliği karşısındaki hukuki konumu nedir?',
        [
          'Vali il genel meclisinin doğal başkanıdır.',
          'Vali yalnızca bütçe ayı toplantılarına başkanlık eder.',
          'Vali meclis başkanı olamaz ama meclis başkanının yokluğunda vekâlet eder.',
          'Vali, mecliste eşitlik çıkarsa çift oy kullanır.',
          '5302 sayılı Kanun ile valinin il genel meclisi başkanlığı sona ermiştir; il genel meclisi başkanı meclis tarafından kendi üyeleri arasından seçilir.',
        ],
        4,
        '2005 tarihli 5302 sayılı İl Özel İdaresi Kanunu’nun getirdiği en köklü reformlardan biri, valinin il genel meclisi başkanlığından çıkarılmasıdır; m.11 uyarınca meclis başkanı meclisin kendi üyeleri arasından gizli oyla seçilir.',
        '5302 s. K. m. 11'
      ),
      q(
        12,
        6,
        'İleri',
        'Olay: 36 üyeli (E) İl Genel Meclisinin Haziran ayı olağan toplantısına 19 üye katılmış ve bir taşınmazın 5 yıl süreyle kiraya verilmesi teklifi oylanmıştır. Oylamada 10 kabul, 7 ret ve 2 çekimser oy çıkmıştır.\n\n5302 sayılı Kanun m.13 uyarınca bu kararın toplantı ve karar yeter sayıları bakımından geçerliliği nedir?',
        [
          'Meclis üye tam sayısının salt çoğunluğu (19 üye) ile toplanmış ve toplantıya katılanların salt çoğunluğu (en az 10 oy) sağlandığından karar geçerlidir (ancak 5302 m.13’teki özel salt çoğunluk aranan hâller saklı kalmak üzere ve çekimser oyların toplam oyda sayıldığı kabulüyle).',
          '36 üyeli mecliste toplantı yeter sayısı 24’tür; toplantı açılamaz.',
          'Karar yeter sayısı en az 19 oy olduğu için karar reddedilmiştir.',
          'İl genel meclisinde çekimser oy kullanılması yasaktır.',
          'Kabul oyu katılanların salt çoğunluğunu (19/2 +1 = 10) geçemediğinden, yani 10 > 9,5 olduğundan karar geçersizdir.',
        ],
        0,
        '5302 sayılı Kanun m.13 uyarınca il genel meclisi **üye tam sayısının salt çoğunluğuyla** (36 üyede 19) toplanır ve **katılanların salt çoğunluğuyla** karar verir (ancak karar yeter sayısı üye tam sayısının dörtte birinden az olamaz: 36/4 = 9’dan az olamaz). Katılan 19 kişinin yarısından fazlası (9,5’tan büyük = 10) ve en az 1/4 şartı (10 >= 9) sağlandığı için oylama yeter sayısı oluşmuştur (not: mecliste çekimser oy kullanılabilir; encümende kullanılamaz!).',
        '5302 s. K. m. 13'
      ),
      q(
        12,
        7,
        'İleri',
        'Olay: 40 üyeli (F) İl Genel Meclisi toplantısına tam 21 üye katılmış; oylamada ise 8 kabul, 4 ret, 9 çekimser oy kullanılmıştır.\n\n5302 sayılı Kanun m.13 uyarınca ortaya çıkan sonuç hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Kabul oyu ret oyundan fazla olduğu için önerge kabul edilmiştir.',
          'Katılanların salt çoğunluğu (21’in yarısından fazlası = 11 oy) ve ayrıca meclis üye tam sayısının dörtte birinden az olmama şartı (40/4 = 10 oy) sağlanamadığından önerge kabul edilmemiştir.',
          'Çekimser oylar kabul oyu sayıldığı için 17 oyla kabul edilmiştir.',
          '21 üye ile toplantı yeter sayısı sağlanamamıştır.',
          'Oylama iptal edilip encümene gönderilir.',
        ],
        1,
        '5302 sayılı Kanun m.13’te iki temel kural vardır: (1) Katılanların salt çoğunluğu (21 üyede en az 11 oy), (2) Karar yeter sayısı hiçbir şekilde üye tam sayısının **dörtte birinden** (40/4 = 10) az olamaz. 8 kabul oyu her iki ölçütün de altında kaldığından karar kabul edilmemiştir.',
        '5302 s. K. m. 13'
      ),
      q(
        12,
        8,
        'İleri',
        'Olay: (G) İl Genel Meclisinde, meclis başkanı ile aynı anda birinci ve ikinci başkan vekilleri de mazeretli olduğu için birleşime katılamamışlardır.\n\n5302 sayılı Kanun m.11’in son fıkrası gereğince başkan ve başkan vekillerinin tamamının katılamadığı meclis birleşimine kim başkanlık eder?',
        [
          'İl valisi',
          'Genel sekreter',
          'Meclise katılan en yaşlı meclis üyesi',
          'En genç kâtip üye',
          'İl encümeninin en kıdemli birim amiri üyesi',
        ],
        2,
        '5302 sayılı Kanun m.11’e göre meclise meclis başkanı, bulunmaması durumunda birinci başkan vekili, onun da bulunmaması durumunda ikinci başkan vekili başkanlık eder; bunların da bulunmaması durumunda **en yaşlı meclis üyesi** meclise başkanlık eder.',
        '5302 s. K. m. 11'
      ),
      q(
        12,
        9,
        'İleri',
        'Olay: (H) İl Genel Meclisinin bir birleşiminde gizlilik gerektiren bir konu görüşülmek istenmiştir. Meclis başkanı, katılan üyelerin görüşünü almadan tek taraflı kararıyla salonu boşalttırıp kapalı oturum başlatmıştır.\n\n5302 sayılı Kanun m.14 uyarınca il genel meclisi toplantılarının aleniyeti ve kapalı oturum kararı alma usulü nedir?',
        [
          'İl genel meclisi toplantıları her zaman halka kapalıdır.',
          'Meclis başkanı tek başına kapalı oturum başlatabilir.',
          'Kapalı oturum kararı yalnızca valinin yazılı emriyle alınır.',
          'İl genel meclisi toplantıları kural olarak açıktır; ancak meclis başkanının veya üyelerden herhangi birinin gerekçeli önerisi üzerine, toplantıya katılanların salt çoğunluğuyla kapalı oturum yapılmasına karar verilebilir.',
          'Hiçbir koşulda kapalı oturum yapılamaz.',
        ],
        3,
        '5302 sayılı Kanun m.14 uyarınca il genel meclisi toplantıları açıktır. Meclis başkanının veya üyelerden herhangi birinin gerekçeli önerisi üzerine, **toplantıya katılanların salt çoğunluğuyla** kapalı oturum yapılmasına karar verilebilir.',
        '5302 s. K. m. 14'
      ),
      q(
        12,
        10,
        'Orta',
        '5302 sayılı Kanun m.12 uyarınca il genel meclisi her yıl en fazla ne kadar süreyle tatil kararı alabilir?',
        [
          'En fazla 15 gün',
          'En fazla 2 ay',
          'En fazla 3 ay',
          'Tatil kararı alamaz, yılın 12 ayı toplanır',
          'En fazla 1 ay tatil kararı alabilir',
        ],
        4,
        '5302 sayılı Kanun m.12’de il genel meclisinin her yıl **bir ay** tatil kararı alabileceği (belediye meclisleriyle aynı olarak 1 ay) düzenlenmiştir.',
        '5302 s. K. m. 12'
      ),
      q(
        12,
        11,
        'İleri',
        'Olay: (I) İl Genel Meclisi toplantısının gündemine valinin sunduğu iki teklif ile meclis üyelerinden birinin verdiği önerge alınacaktır. Ancak meclis başkanı "valinin gündem önerme hakkı yoktur, gündemi sadece ben belirlerim" diyerek valinin tekliflerini gündeme almayı reddetmiştir.\n\n5302 sayılı Kanun m.12 uyarınca valinin ve meclis üyelerinin gündem belirleme hakkı nasıl düzenlenmiştir?',
        [
          'Her ayın ilk toplantısında gündem meclis başkanı tarafından belirlenip üyelere bildirilir; ancak vali ve meclis üyeleri de gündeme konu eklenmesini önerebilirler ve valinin önerdiği hususlar meclisin ilk toplantısında gündeme alınır (üyelerin önerileri ise toplantıya katılanların salt çoğunluğuyla kabul edilirse gündeme alınır).',
          'Gündemi yalnızca vali belirler, meclis başkanı belirleyemez.',
          'Valinin hiçbir şekilde meclis gündemine konu önerme yetkisi yoktur.',
          'Meclis gündemine yeni madde eklenmesi için üye tam sayısının 2/3 oyu şarttır.',
          'Gündemi il encümeni hazırlar.',
        ],
        0,
        '5302 sayılı Kanun m.12 uyarınca gündem meclis başkanı tarafından belirlenir; ancak **valinin önerdiği hususlar meclisin ilk toplantısında gündeme alınır**! Meclis üyelerinin tekliflerinin gündeme alınması ise toplantıya katılanların salt çoğunluğuyla kabul edilmesine bağlıdır.',
        '5302 s. K. m. 12'
      ),
      q(
        12,
        12,
        'İleri',
        'Olay: (J) İl Genel Meclisinin seçilen kâtip üyelerinden biri görevinden istifa etmiş, yerine yedeklerden üye geçeceği sırada başka bir parti grubu bu boşluğun yeniden seçim yapılarak doldurulmasını istemiştir.\n\n5302 sayılı Kanun m.11’e göre başkanlık divanında boşalma olması hâlinde nasıl bir usul izlenir?',
        [
          'Başkanlık divanında boşalma olması durumunda kalan süreyi tamamlamak üzere yeni üye seçilir (ancak 5302 m.11’de kâtiplerde ikisi yedek dört kâtip seçildiğinden, kâtip yedekleri dışındaki divan boşalmalarında kalan süreyi tamamlamak üzere yeni seçim yapılır).',
          'Divanda tek bir boşalma olursa tüm meclis seçimleri yenilenir.',
          'Boşalan göreve vali atama yapar.',
          'Kalan süreyi en yaşlı üye kalıcı olarak devralır.',
          'Yeni seçim yapılana kadar il encümeni meclisi yönetir.',
        ],
        0,
        '5302 sayılı Kanun m.11 uyarınca Başkanlık Divanında bir başkan, iki başkan vekili ve ikisi yedek dört kâtip üye seçilir; divanda boşalma olması hâlinde (yedeklerin dışındaki boşalmalarda veya yedek kalmaması durumunda) **kalan süreyi tamamlamak üzere** yeni üye seçimi yapılır.',
        '5302 s. K. m. 11'
      ),
      q(
        12,
        13,
        'İleri',
        'Olay: (K) İl Genel Meclisinde yapılan bir oylamada oylar eşit çıkmış ve meclis başkanı "encümende olduğu gibi benim oyumun bulunduğu taraf çoğunluk sayılır" diyerek teklifi kabul edilmiş ilan etmiştir.\n\n5302 sayılı Kanun m.13 ve m.27 karşılaştırıldığında meclisteki oylama eşitliğinin sonucu nedir?',
        [
          'Başkanın bulunduğu taraf çoğunluk sayılır ve karar kabul edilir.',
          'Meclisteki oylamada gizli oy değilse oyların eşitliği hâlinde meclis başkanının bulunduğu taraf çoğunluk sayılır (m.13/2); ancak gizli oylamada eşitlik olursa oylama tekrarlanır ve yine eşitlik çıkarsa kura çekilir.',
          'Mecliste eşitlik çıkarsa karar her zaman reddedilir.',
          'Eşitlik hâlinde vali gelip oy kullanarak eşitliği bozar.',
          'Konu doğrudan İçişleri Bakanlığına sorulur.',
        ],
        1,
        '5302 sayılı Kanun m.13 uyarınca açık oylamada oyların eşitliği hâlinde meclis başkanının bulunduğu taraf çoğunluk sayılır (5393 m.22 ve 5302 m.13); buna karşılık gizli oylamalarda eşitlik çıkması hâlinde oylama tekrarlanır, eşitliğin bozulmaması durumunda meclis başkanı tarafından kura çekilir.',
        '5302 s. K. m. 13'
      ),
      q(
        12,
        14,
        'İleri',
        'Olay: (L) İl Genel Meclisinde meclisin bütçe dışındaki olağan aylık bir toplantısında üyelerin isteğiyle oylama yönteminin nasıl yapılacağı tartışılmıştır.\n\n5302 sayılı Kanun m.13 uyarınca il genel meclisinde geçerli olan **genel oylama usulü** ve kanunda açıkça öngörülen istisnaları nelerdir?',
        [
          'Kural gizli oylamadır; açık oylama sadece bütçede yapılır.',
          'Tüm oylamalar işari (el kaldırma) usulüyle yapılır; gizli oylama hiçbir yerde yoktur.',
          'Oylama usulü her toplantı başında kurayla belirlenir.',
          'Kural açık (işari veya ad okunarak) oylamadır; ancak başkanlık divanı seçimi, encümen seçimi ve denetim komisyonu seçimi gibi Kanun’da öngörülen seçimlerde gizli oylama yapılması zorunludur.',
          'Yalnızca vali isterse gizli oylama yapılır.',
        ],
        3,
        '5302 sayılı Kanun m.13, m.11, m.17 ve m.25 uyarınca meclis kararlarında genel kural açık (işari veya ad okunarak) oylamadır; buna karşın başkanlık divanı (m.11), denetim komisyonu (m.17) ve encümen seçimleri (m.25) gibi kişi seçimlerinde gizli oylama uygulanır (ayrıca gizli oylamaya meclis kararıyla da geçilebilir).',
        '5302 s. K. m. 11, m. 13, m. 17, m. 25'
      ),
      q(
        12,
        15,
        'İleri',
        'Olay: (M) İl Genel Meclisinin ilk iki yıllık görev süresi sona eren Başkanlık Divanı için yeni seçim yapılacaktır. Meclis üyelerinden bazıları "ilk seçilen divanın görev süresinin 5 yıllık seçim döneminin tamamını kapsadığını, ikinci kez seçim yapılamayacağını" ileri sürmüştür.\n\n5302 sayılı Kanun m.11’e göre bu iddianın hukuki geçerliliği nedir?',
        [
          'İddia doğrudur; divan 5 yıl için seçilir.',
          'İddia doğrudur; ikinci kez seçim sadece vali isterse yapılır.',
          'İddia yalnızca kâtip üyeler için doğrudur.',
          'İddia yanlıştır; ikinci dönem için yeni meclis başkanını encümen seçer.',
          'İddia yanlıştır; 5302 m.11 uyarınca ilk seçilen başkanlık divanı iki yıl görev yapar ve iki yılın sonunda ilk mahalli idareler genel seçimine kadar kalan süreyi tamamlamak üzere yeniden başkanlık divanı seçimi yapılır (ilk divandaki kişiler tekrar seçilebilir).',
        ],
        4,
        '5302 sayılı Kanun m.11 gereğince il genel meclisi başkanlık divanı ilk dönem için **iki yıl** görev yapmak üzere seçilir; bu süre dolunca kalan süreyi (mahalli idareler genel seçimine kadar yaklaşık 3 yılı) tamamlamak üzere yeniden seçilir (mevcut üyeler tekrar seçilebilir).',
        '5302 s. K. m. 11'
      ),
      q(
        12,
        16,
        'Orta',
        '5302 sayılı Kanun m.14 uyarınca il genel meclisi görüşmelerinin ses ve görüntü kaydı, tutanak düzeni ve meclis görüşmelerinin basılıp dağıtılmasıyla ilgili kural aşağıdakilerden hangisidir?',
        [
          'Görüşmeler görevlilerce tutanağa geçirilir ve başkan ile kâtip üyeler tarafından imzalanır; ayrıca toplantılar ses ve görüntü cihazlarıyla kaydedilebilir.',
          'Meclis görüşmelerinin tutanağa bağlanması yasaktır.',
          'Tutanakları yalnızca il valisi imzalar.',
          'Toplantıların halka açık bölümlerinde dahi kayıt tutulmaz.',
          'Meclis kararları yalnızca sözlü duyurulur, yazılı belge düzenlenmez.',
        ],
        0,
        '5302 sayılı Kanun m.14’ün son fıkrası gereğince il genel meclisi görüşmeleri görevlilerce tutanağa geçirilir, başkan ve kâtip üyeler tarafından imzalanır; ayrıca toplantılar meclisin kararıyla ses ve görüntü cihazlarıyla da kaydedilebilir.',
        '5302 s. K. m. 14'
      ),
      q(
        12,
        17,
        'İleri',
        'Olay: (N) İl Genel Meclisinin bütçe toplantısı olmayan olağan bir aylık toplantısında, meclis toplantı çağrısı üyelere toplantıdan 1 gün önce gönderilmiş; toplantıda da gündem dışı bir konu üyelerin dörtte birinin oyuyla gündeme eklenmiştir.\n\n5302 sayılı Kanun m.12’ye göre bu işlemlerdeki hukuki aykırılıklar nelerdir?',
        [
          'Olağan ve olağanüstü toplantı çağrıları üyelere en az 3 gün önceden (gündemle birlikte) duyurulmalıdır; ayrıca üyelerin sunduğu bir konunun gündeme eklenebilmesi için dörtte bir değil toplantıya katılanların salt çoğunluğunun kabul oyu şarttır.',
          'Çağrı süresi 1 gün yeterlidir; yalnızca gündem ekleme oranı yanlıştır.',
          'Üyelerin teklifinin gündeme alınması için dörtte bir oy yeterlidir.',
          'Olağan toplantılarda gündem üyelere hiç önceden bildirilmez.',
          'Gündeme ekleme yetkisi sadece valiye aittir.',
        ],
        0,
        '5302 sayılı Kanun m.12 uyarınca toplantı yeri ve zamanı/gündemi en az **üç gün önce** üyelere bildirilir; meclis üyelerinin gündeme eklenmesini istediği konular ise **toplantıya katılanların salt çoğunluğunca** kabul edildiği takdirde gündeme alınır.',
        '5302 s. K. m. 12'
      ),
      q(
        12,
        18,
        'İleri',
        'Olay: (O) İl Genel Meclisinde bir üye, il özel idaresine ait bir taşınmazın kiralanması ihalesiyle ilgili meclis kararında kendisinin yakın akrabası kiracı olacağı hâlde görüşmelere katılıp lehte oy kullanmıştır.\n\n5302 sayılı Kanun m.20 ve m.21 (görüşmelere katılma yasağı) uyarınca bu durumun hukuki sonucu nedir?',
        [
          'Üye kendisi değil akrabası taraf olduğu için oy kullanabilir.',
          'İl genel meclisi başkanı ve üyeleri, münhasıran kendileriyle, ikinci derece dâhil kan ve kayın hısımlarıyla veya temsilcisi oldukları kuruluşlarla ilgili işlerin görüşüldüğü meclis toplantılarına katılamazlar (m.20); bu yasağa aykırı katılım kararın hukuka aykırılığına yol açar.',
          'Sadece birinci derece akrabalar yasak kapsamındadır.',
          'Yalnızca bütçe görüşmelerinde katılma yasağı vardır.',
          'Üye görüşmeye katılamaz ama oy kullanabilir.',
        ],
        1,
        '5302 sayılı Kanun m.20 uyarınca il genel meclisi başkanı ve üyeleri; münhasıran kendileri, ikinci derece dâhil kan ve kayın hısımları ve evlatlıkları ile temsilcisi oldukları kuruluşlarla ilgili işlerin görüşüldüğü meclis toplantılarına katılamazlar (aynı kural 5393 m.27’de de yer alır).',
        '5302 s. K. m. 20'
      ),
      q(
        12,
        19,
        'İleri',
        'Olay: (P) İl Genel Meclisinde muhalefet üyeleri, il özel idaresinin yürüttüğü bir köy yolu ihalesiyle ilgili olarak il özel idaresi hizmetlerinin denetimi kapsamında valiye yazılı soru yöneltmek istemiş; meclis başkanı ise "5302 sayılı Kanun’da meclisin denetim yolları arasında soru sorma yoktur" gerekçesiyle talebi reddetmiştir.\n\n5302 sayılı Kanun m.18 uyarınca il genel meclisinin bilgi edinme ve denetim yolları arasında hangileri yer alır?',
        [
          'Yalnızca gensoru ve meclis soruşturması',
          'Yalnızca denetim komisyonu; meclisin soru ve genel görüşme yetkisi yoktur.',
          'İl genel meclisi, bilgi edinme ve denetim yetkisini **soru**, **genel görüşme** ve **faaliyet raporunu değerlendirme** yollarıyla kullanır (meclis üyeleri meclis başkanlığı aracılığıyla valiye veya genel sekretere soru yöneltebilir).',
          'İl genel meclisi yalnızca Sayıştaya yazı yazabilir.',
          'Gensoru yoluyla meclis doğrudan valiyi görevden alabilir.',
        ],
        2,
        '5302 sayılı Kanun m.18 gereğince il genel meclisi; **soru**, **genel görüşme** ve **faaliyet raporunu değerlendirme** yollarıyla bilgi edinme ve denetim yetkisini kullanır (5393 m.26’daki belediyelerden farklı olarak 5302’de "gensoru" bulunmaz!). Meclis üyeleri meclis başkanlığına verecekleri önergelerle il özel idaresi işleriyle ilgili soru sorabilir.',
        '5302 s. K. m. 18'
      ),
      q(
        12,
        20,
        'İleri',
        '5302 sayılı Kanun m.9’da il genel meclisinin yapısı ve üyelerinin seçim esasları hakkında atıf yapılan temel seçim mevzuatı ve üyelik niteliği aşağıdakilerden hangisidir?',
        [
          'İl genel meclisi ilçelerden belediye meclisi üyelerinin 1/5 oranında aktarılmasıyla oluşur.',
          'İl genel meclisi üyeleri valinin teklifi üzerine İçişleri Bakanınca atanır.',
          'İl genel meclisi her köyden bir muhtarın katılımıyla oluşur.',
          'İl genel meclisi, il özel idaresinin karar organıdır ve 2972 sayılı Mahalli İdareler İle Mahalle Muhtarlıkları ve İhtiyar Heyetleri Seçimi Hakkında Kanun hükümlerine göre ilçelerdeki seçmenlerce doğrudan seçilen üyelerden oluşur.',
          'İl genel meclisi üyeleri yalnızca il merkezindeki seçmenler tarafından seçilir.',
        ],
        3,
        '5302 sayılı Kanun m.9 uyarınca il genel meclisi il özel idaresinin karar organıdır ve 2972 sayılı Kanun’da gösterilen esas ve usullere göre ildeki her ilçeden ilçe nüfusuna göre doğrudan seçilen üyelerden oluşur (büyükşehir olmayan illerde).',
        '5302 s. K. m. 9; 2972 s. K. m. 5'
      ),
    ],
  },
];
