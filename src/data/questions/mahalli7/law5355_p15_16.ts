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

export const LAW_5355_P15_16: AnayasaTestPack[] = [
  {
    id: 'kanun-5355-test-15',
    testNumber: 15,
    title: 'Test 15 · Birlik Bütçesi, Katılma Paylarının Tahsili ve Personel Gider Sınırı',
    articleRange: 'm. 15–17',
    focusSummary:
      'Mahalli idare birliklerinin gelir ve gider kaynakları, bütçenin hazırlanması ve yürütülmesi, üye katılma paylarını ödemeyen mahalli idarelerin İller Bankası/vergi paylarından kesinti usulü, birlik personeli statüsü ve %30 yıllık personel gideri üst sınırı.',
    durationMinutes: 25,
    questions: [
      q(
        15,
        1,
        'İleri',
        'Olay: (A) ilinde faaliyet gösteren "Katı Atık ve Çevre Koruma Birliği"nin üyesi olan (B) ilçe belediyesi, birlik tüzüğü ve meclis kararıyla kesinleşen 2025 yılı katılma payı borcunu vadesi üzerinden 4 ay geçmesine rağmen ödememiştir. Birlik başkanı icra mahkemesine gitmeden bu alacağı idari/mali kanuni yoldan hızlıca tahsil etmek istemektedir.\n\n5355 sayılı Kanun m. 16 uyarınca birlik başkanının başvurabileceği özel tahsil mekanizması aşağıdakilerden hangisidir?',
        [
          'Birlik başkanı doğrudan (B) belediyesinin hizmet binasını mühürleyip belediyenin hesabına el koyar.',
          'Birlik başkanının talebi üzerine, borçlu belediyeye genel bütçe vergi gelirlerinden ayrılan paydan İller Bankası (veya ilgili dağıtım kurumu) aracılığıyla kesinti yapılarak doğrudan birliğe aktarılır.',
          'Birlik başkanı borcu ödenene kadar (B) belediye başkanını görevden uzaklaştırır.',
          'Alacak yalnızca 10 yıl bekledikten sonra İl Özel İdaresi encümenince ödenebilir.',
          'Birlik meclisi karar alarak (B) belediyesinin meclis üyelerinin şahsi maaşlarına doğrudan haciz koyar.'
        ],
        1,
        '5355 sayılı Kanun m. 16’nın açık hükmüne göre üye mahalli idarelerin ödemedikleri birlik katılma payları, birliğin talebi üzerine o idareye genel bütçe vergi gelirlerinden ayrılan paylardan (belediyeler ve il özel idareleri için İller Bankası/Hazine dağıtım mekanizması eliyle) kesilerek birliğe gönderilir.',
        '5355 s. MİBK m. 16'
      ),
      q(
        15,
        2,
        'İleri',
        'Olay: (X) Su ve Kanalizasyon/Altyapı Birliği’nin gerçekleşen en son yıl bütçe gelirleri toplamı yeniden değerleme oranıyla artırıldıktan sonra 20.000.000 TL olarak hesaplanmıştır. Yeni yıl bütçe taslağında birlik yönetimi, sözleşmeli mühendis, işçi ve memur kadroları için yıllık toplam 7.500.000 TL personel gideri öngörmüştür.\n\n5355 sayılı Kanun m. 17 uyarınca bu personel gideri bütçesinin hukuka uygunluğu hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Bütçe tamamen hukuka uygundur; birliklerde personel gideri için hiçbir oran sınırı yoktur.',
          'Birliklerde personel giderleri son yıl bütçe gelirlerinin en fazla %50’si olabildiğinden 7.500.000 TL sınırın altındadır.',
          'Personel gideri yalnızca birlik tüzüğünde gösterilirse bütçe gelirlerinin %100’üne kadar çıkabilir.',
          '7.500.000 TL uygundur, yeter ki ilçe kaymakamı personel alımına onay versin.',
          '5355 m. 17 uyarınca birliklerin yıllık toplam personel giderleri, gerçekleşen en son yıl bütçe gelirlerinin yeniden değerleme oranıyla artırılan miktarının %30’unu (20.000.000 × %30 = 6.000.000 TL) aşamayacağından bütçe teklifi kanuna aykırıdır.'
        ],
        4,
        '5355 sayılı Kanun m. 17 uyarınca (tıpkı 5393 m. 49’daki belediye kuralı gibi) birliklerin yıllık toplam personel giderleri, gerçekleşen en son yıl bütçe gelirlerinin 213 sayılı VUK’a göre belirlenen yeniden değerleme katsayısı ile çarpımı sonucu bulunacak miktarın %30’unu aşamaz. 20 milyon TL’nin %30’u 6 milyon TL olup 7,5 milyon TL kanuni tavanı aşmaktadır.',
        '5355 s. MİBK m. 17'
      ),
      q(
        15,
        3,
        'İleri',
        'Olay: (K) köyü, üyesi bulunduğu bir tarımsal kalkınma ve sulama birliğine (5355 kapsamlı normal birlik) yıllık katılma payını ödememiş; ayrıca köyün genel bütçe vergi gelirlerinden İller Bankası aracılığıyla aktarılan doğrudan bir belediye tipi payı da bulunmamaktadır.\n\n5355 sayılı Kanun m. 16’da köylerin katılma paylarını ödememesi durumunda öngörülen takip usulü aşağıdakilerden hangisidir?',
        [
          'Genel bütçe vergi gelirlerinden doğrudan pay almayan köyler ve diğer ödenmeyen hallerde birlik alacağı genel icra ve 6183/kamu alacağı tahsil usulleri ile valilik/il özel idaresi üzerinden aktarılan köy yardımlarından/ödeneklerinden kesinti mekanizmaları çerçevesinde takip edilir.',
          'Köy katılma payını ödemezse köy muhtarının evine otomatik olarak haciz konulur.',
          'Köylerin katılma payı borcu her yıl sonunda kanun gereği kendiliğinden affedilir.',
          'Birlik başkanı köy merasını satarak katılma payı alacağını tahsil eder.',
          'Köylerden hiçbir birlik tüzüğünde katılma payı talep edilemez.'
        ],
        0,
        '5355 sayılı Kanun m. 16 gereğince belediyeler ve il özel idarelerinin ödenmeyen payları genel bütçe vergi gelirleri payından kesilerek aktarılırken, 5779 sayılı Kanun kapsamında doğrudan vergi payı almayan köylerin ödenmeyen payları için genel takip/tahsil hükümleri ile köy adına il özel idaresi/kaymakamlıkça dağıtılan yardımlardan ve köy bütçesinden tahsil süreçleri işletilir.',
        '5355 s. MİBK m. 16'
      ),
      q(
        15,
        4,
        'İleri',
        'Olay: Birlik meclisi Kasım ayı bütçe görüşmelerinde gelir kalemlerini tahmin ederken, henüz Cumhurbaşkanı izniyle kurulacak olan bir başka projenin gelecekteki belirsiz hibe vaadini gelir olarak yazmış ve bu hayali gelire dayanarak yüksek tutarlı ihale taahhütlerine girişmiştir.\n\n5355 sayılı Kanun m. 15–16 ve 5018 sayılı Kanun bütçe ilkeleri açısından bu uygulama hangi temel kurallara aykırıdır?',
        [
          'Birlik bütçelerinde yalnızca denk bütçe değil mutlaka büyük açık verilmesi zorunludur.',
          'Birlik gelirlerini tahmin etme yetkisi birlik meclisine değil yalnızca ilçe mal müdürlüğüne aittir.',
          'Kamu bütçelerinde denklik, doğruluk ve gerçekçilik ilkeleri gereği gerçekleşmesi hukuken kesinleşmemiş farazi hibeler gelir gösterilerek ödeneksiz veya karşılıksız harcama/ihale yükümlülüğüne girilemez.',
          'Birlik bütçesi Kasım ayında değil yalnızca Şubat ayında görüşülebilir.',
          'Birlikler 5018 sayılı Kanun’daki tüm mali yönetim ilkelerinden tamamen muaftır.'
        ],
        2,
        '5355 sayılı Kanun m. 16 ve atıf yaptığı 5018 sayılı Kamu Mali Yönetimi ve Kontrol Kanunu ile 5393 sayılı Belediye Kanunu bütçe hükümleri uyarınca birlik bütçesi de mali yıl esasına, gerçekçi tahmin ve bütçe denkliği ilkelerine tabidir; karşılığı ve ödeneği olmayan taahhütlere girilemez.',
        '5355 s. MİBK m. 15–16; 5018 s. KMYKK m. 13'
      ),
      q(
        15,
        5,
        'İleri',
        'Olay: (M) Turizm Altyapı Birliği, kendi personel kadrosunda çalışacak tam zamanlı iki şehir plancısını istihdam etmek istemektedir. Birlik başkanı, "Biz mahalli idare birliğiyiz, tıpkı özel şirket gibi hiçbir norm kadro veya KPSS kuralına uymadan sözleşmeli personel alırız" diyerek ilansız ve sınavsız atama yapmıştır.\n\n5355 sayılı Kanun m. 17 ve 5393 m. 49 uyarınca birliklerin personel istihdam rejimi hakkında hangisi doğrudur?',
        [
          'Birlik başkanı haklıdır; birliklerde norm kadro ilkesi ve 657/5393 kuralları hiç uygulanmaz.',
          'Birliklerde yalnızca ilçe kaymakamının onayladığı gönüllü personel çalışabilir.',
          'Birlikler hiçbir şekilde memur veya işçi istihdam edemez; tüm işleri belediyelerden ödünç alır.',
          'Birlik personeli de norm kadro ilkesi ve esaslarına, 657 sayılı DMK’daki atama/sözleşmeli personel kurallarına ve 5393 sayılı Kanun m. 49’daki personel düzenlemelerine tabidir; keyfi sınavsız memur ataması yapılamaz.',
          'Birlik personelinin tamamı Çevre, Şehircilik ve İklim Değişikliği Bakanı tarafından atanır.'
        ],
        3,
        '5355 sayılı Kanun m. 17 uyarınca birlik personeli hakkında (KHGB’ler hariç genel birliklerde) norm kadro esasları, 5393 sayılı Belediye Kanunu m. 49’daki sözleşmeli/memur personel rejimi ve 657 sayılı DMK hükümleri kıyasen/doğrudan uygulanır; norm kadro ve yasal atama şartlarına uyulması zorunludur.',
        '5355 s. MİBK m. 17; 5393 s. Bel. K. m. 49'
      ),
      q(
        15,
        6,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu m. 15’e göre aşağıdakilerden hangisi mahalli idare birliklerinin gelirleri arasında sayılmaz?',
        [
          'Üye belediyelerin sınırları içindeki tüm vatandaşlardan doğrudan birlik adına tahsil edilen gelir ve kurumlar vergisi',
          'Üye mahalli idarelerin tüzük gereği ödeyecekleri katılma payları',
          'Birlik meclisi tarafından belirlenecek tarifelere göre tahsil edilecek hizmet karşılığı ücretler',
          'Diğer kamu kurum ve kuruluşlarından sağlanacak yardım ve ödenekler',
          'Birlik taşınır ve taşınmaz mallarının kira, satış ve işletme gelirleri'
        ],
        0,
        'Mahalli idare birliklerinin gelir ve kurumlar vergisi gibi merkezi devlet vergilerini doğrudan salma ve tahsil etme yetkisi (vergilendirme yetkisi Anayasa m. 73 gereği kanunla devlete aittir) bulunmaz. Birliğin başlıca gelirleri üye katılma payları, hizmet tarifeleri, malvarlığı gelirleri, bağışlar ve kamu yardımlarıdır.',
        '5355 s. MİBK m. 15; Anayasa m. 73'
      ),
      q(
        15,
        7,
        'İleri',
        'Olay: (P) Atık Yönetimi Birliği’nin önceki yıl personel giderleri toplamı 2024 bütçe gelirlerinin %30’unu aştığı için Sayıştay denetiminde uyarılmıştır. Buna rağmen birlik encümeni 2025 yılında da yeni bir kadro ihdası yapıp personel oranını %36’ya çıkarmak istemektedir.\n\n5355 sayılı Kanun m. 17 ve 5393 m. 49 çerçevesinde personel gider oranı %30 sınırını aşmış olan bir birliğin yapamayacağı işlem aşağıdakilerden hangisidir?',
        [
          'Mevcut kadrolu memurların kanuni yıllık maaş artışlarını ödemek',
          'Birliğin mevcut su ve çöp hizmetlerinin yürütülmesi için elektrik faturası ödemek',
          'Personel gider oranı kanuni %30 sınırının altına ininceye kadar yeni personel alımı (mevcut sayıyı aşacak şekilde ilave istihdam ve yeni kadro ihdasıyla personel artışına yol açan alımlar) yapmak',
          'Kasım ayında bir sonraki yılın bütçesini meclise sunmak',
          'Üye belediyelerden vadesi gelmiş katılma payı borçlarını talep etmek'
        ],
        2,
        '5355 m. 17 ve atıf/paralellik kurduğu 5393 m. 49 uyarınca yıllık toplam personel giderleri gerçekleşen en son yıl bütçe gelirlerinin yeniden değerleme oranıyla artırılan tutarının %30’unu aşan birliklerde, bu oran kanuni sınırın altına düşene kadar mevcut sayıyı artıracak şekilde ilave personel alımı yapılamaz (mevcut personelin kanuni zam hakları elbette korunur).',
        '5355 s. MİBK m. 17; 5393 s. Bel. K. m. 49'
      ),
      q(
        15,
        8,
        'İleri',
        'Olay: (R) Belediyeler Birliği, ortak bir katı atık enerji santrali kurmak üzere bir ticari bankadan birlik bütçe gelirlerinin %120’sine tekabül eden miktarda uzun vadeli borçlanmaya gitmek istemektedir. Birlik başkanı kendi imzasıyla kredi sözleşmesini imzalamıştır.\n\n5355 sayılı Kanun m. 16 ve kıyasen 5393 sayılı Kanun m. 68 çerçevesinde birliklerin borçlanma yetkisi ve sınırları hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Birlikler 5393 m. 68’deki borçlanma sınırlarından tamamen muaf olup sınırsız kredi çekebilir.',
          'Birlik başkanı kredi çekerken hiçbir birlik organından karar almak zorunda değildir.',
          'Birliklerin yalnızca Hazine ve Maliye Bakanından değil ilçe kaymakamından kredi izni alması yeterlidir.',
          'Birlikler kendi adlarına hiçbir şekilde borçlanma yapamazlar.',
          'Birliklerin borçlanmalarında 5393 m. 68’deki borçlanma sınırları ve usulü (birlik meclisi kararı, %10 sınırında Bakanlık onayı ve toplam borç stoku tavanı vb.) kıyasen uygulanır; başkan tek başına meclis/bakanlık sınırı olmadan borçlanamaz.'
        ],
        4,
        '5355 sayılı Kanun m. 16 gereğince birlik bütçesi, borçlanma, kesin hesap ve mali işlemlerde bu Kanunda hüküm bulunmayan hallerde Belediye Kanunu hükümleri kıyasen uygulanır. Dolayısıyla 5393 m. 68’deki toplam borç stoku ve yıllık gelirlerin %10’unu aşan iç borçlanmalarda meclis kararı ve ÇŞİDB onayı usulüne uyulması şarttır.',
        '5355 s. MİBK m. 16; 5393 s. Bel. K. m. 68'
      ),
      q(
        15,
        9,
        'İleri',
        'Olay: (T) ilindeki dört belediyenin kurduğu birliğin bütçesinde "üye mahalli idarelerin katılma payı" oranları belirlenirken, birlik meclisi tüzükte yazılı olan "nüfusa göre eşit oran" yerine yalnızca kendilerine muhalif gördükleri (Z) belediyesine diğerlerinin on katı katılma payı yükleyen tek yıllık bir meclis kararı almıştır.\n\n5355 sayılı Kanun m. 5, m. 15–16 ve idare hukuku ilkeleri ışığında bu karar hakkında hangisi doğrudur?',
        [
          'Katılma payı hesaplama esasları birlik tüzüğünde yer alır; meclis tüzüğe aykırı ve eşitlik ilkesini bozan keyfi bir kararla yalnızca muhalif bir üyeye orantısız mali yük yükleyemez, işlem hukuka aykırıdır.',
          'Birlik meclisi tüzüğü değiştirmese bile her yıl istediği belediyeye dilediği keyfi oranı kesebilir.',
          'Muhalif belediye payı ödemezse İller Bankası doğrudan belediyeyi birlikten çıkarır.',
          'Katılma payı oranlarını belirleme yetkisi yalnızca birlik genel sekreterine aittir.',
          'Tüzükteki katılma payı oranları yalnızca tavsiye niteliğinde olup meclisi bağlamaz.'
        ],
        1,
        '5355 sayılı Kanun m. 5/2 gereğince üyelerin katılma payı oranları veya belirleme esasları birlik tüzüğünde düzenlenir. Birlik meclisi tüzükteki objektif kuralları çiğneyerek ve eşitlik/ölçülülük ilkelerine aykırı biçimde belirli bir üyeyi cezalandırmaya dönük keyfi katılma payı belirleyemez; bu karar idari yargıda iptal edilir.',
        '5355 s. MİBK m. 5/2, 15–16; Anayasa m. 10'
      ),
      q(
        15,
        10,
        'İleri',
        'Olay: (G) Su Birliği, 15 belediyeye ortak içme suyu temin etmekte ve suyun toptan satış bedelini belirlemektedir. Birlik encümeni, üye belediyelerin su tarifelerini birlik meclisinin kararı olmaksızın kendi toplantısında %100 zamlı olarak belirleyip yürürlüğe koymuştur.\n\n5355 sayılı Kanun m. 10, 13 ve 15 uyarınca birlik hizmet tarifelerini belirleme yetkisi hangi organa aittir?',
        [
          'Birlik başkanının tek başına onayına',
          'Birlik muhasebe müdürüne',
          'İl valisinin şahsi genelgesine',
          'Birlik meclisine (dolayısıyla encümenin meclis kararı olmadan tarife belirlemesi yetki gaspıdır)',
          'Tüketici Hakem Heyetine'
        ],
        3,
        '5355 sayılı Kanun m. 15 ve kıyasen uygulanan 5393 m. 18/f gereğince birlik tarafından sunulacak hizmetlerin ücret ve tarifelerini belirleme yetkisi karar organı olan birlik meclisine aittir. Encümenin meclis yerine geçerek tek taraflı tarife koyması yetki yönünden hukuka aykırıdır.',
        '5355 s. MİBK m. 10, 13, 15; 5393 s. Bel. K. m. 18'
      ),
      q(
        15,
        11,
        'İleri',
        'Olay: (H) ilindeki bir turizm ve çevre birliğinde 657 sayılı Kanun’a tabi memurlar, 5393 m. 49 kapsamında tam zamanlı sözleşmeli personel ile sürekli işçiler çalışmaktadır. Birlik meclisi, "Biz kamu idaresi değil yalnızca işbirliği örgütüyüz, memur çalışanlarımıza da 657 sayılı Kanun yerine yalnızca Borçlar Kanunu’na göre yıllık sözleşme uygulayacağız" kararı almıştır.\n\n5355 sayılı Kanun m. 17 ışığında bu meclis kararının hukuki geçerliliği nedir?',
        [
          'Birlikler tamamen Borçlar Kanunu’na tabi özel işveren oldukları için karar geçerlidir.',
          'Birlik meclisi 657 sayılı Kanun hükümlerini kendi kararıyla askıya alabilir.',
          'Memurların statüsünü birlik encümeni belirler, meclis değil.',
          '657 sayılı Kanun yalnızca büyükşehir belediyelerinde uygulanır, birliklerde hiç uygulanmaz.',
          'Mahalli idare birlikleri kamu tüzel kişisi olup personeli 5355 m. 17 ve 5393 m. 49 kapsamındaki kamu personel rejimine (memurlar 657’ye, sözleşmeliler ve işçiler ilgili kanuni statülerine) tabidir; meclis kararıyla kanuni memuriyet güvencesi kaldırılamaz.'
        ],
        4,
        'Anayasa m. 128 ve 5355 sayılı Kanun m. 17 uyarınca mahalli idare birliklerinin asli ve sürekli kamu hizmetlerini yürüten memur kadrolarındaki personeli 657 sayılı Devlet Memurları Kanunu’na tabidir; sözleşmeli personel (5393 m. 49) ve işçilerin (4857 s. İş K.) statüleri de kanunla belirlenmiştir ve meclis kararıyla değiştirilemez.',
        '5355 s. MİBK m. 17; Anayasa m. 128'
      ),
      q(
        15,
        12,
        'İleri',
        'Olay: (Y) ilindeki bir çevre birliği, 5355 sayılı Kanun m. 16 çerçevesinde üye belediyelerin katılma payı borçları için İller Bankasından kesinti talep etmiştir. Ancak İller Bankası kesintiyi yaparken borçlu belediyenin aynı dönemdeki tüm İller Bankası payının tamamını tek seferde keserek belediyenin memur maaşlarını bile ödeyemez hâle gelmesine yol açmıştır.\n\n5779 sayılı Kanun ve kesinti/mahsup sınırları birlikte düşünüldüğünde uygulamada gözetilmesi gereken mali denge kuralı nedir?',
        [
          'Katılma payı kesintisi belediyenin tek bir aylık payının %100’ünü her hâlükârda aşabilir.',
          '5779 sayılı Kanun m. 7 ve ilgili mevzuat çerçevesinde mahalli idarelerin genel bütçe vergi gelirleri paylarından yapılacak borç kesintilerinin aylık oran sınırı ve sıralaması (personel maaşı ve zorunlu hizmet dengesi gözetilerek taksitli/oranlı kesinti) dikkate alınır.',
          'İller Bankası hiçbir birlik borcu için belediye payından kesinti yapamaz.',
          'Kesinti yalnızca belediye başkanının şahsi emekli maaşından yapılır.',
          'Kesinti tutarı belediye adına doğrudan Sayıştay bütçesine gelir kaydedilir.'
        ],
        1,
        '5355 m. 16 katılma payı borçlarının genel bütçe vergi gelirleri payından kesilerek aktarılmasını öngörürken, 5779 sayılı İl Özel İdarelerine ve Belediyelere Genel Bütçe Vergi Gelirlerinden Pay Verilmesi Hakkında Kanun m. 7 de belediyelerin paylarından yapılacak kesintilerin aylık azami oranını ve öncelik sırasını düzenleyerek belediyenin tamamen felç olmasını önler.',
        '5355 s. MİBK m. 16; 5779 s. K. m. 7'
      ),
      q(
        15,
        13,
        'İleri',
        'Olay: (D) Katı Atık Birliği’nin 2024 yılı kesin hesabı birlik başkanı tarafından hazırlanmış, encümende incelenmiş ve Mayıs 2025 olağan meclis toplantısında görüşülerek reddedilmiştir. Bunun üzerine birlik başkanı "Bütçe kesin hesabı reddedilse bile encümenden geçtiği için doğrudan geçerlidir" diyerek dosyayı kapatmıştır.\n\n5355 sayılı Kanun m. 16 ve 5018 / 5393 m. 64 çerçevesinde kesin hesabın reddedilmesinin hukuki ve mali sonucu nedir?',
        [
          'Kesin hesabın meclisce kabul edilmemesi/reddedilmesi durumunda konu mali denetim, sorumluluk ve usulsüzlük tespiti bakımından ilgili denetim/mülki makamlara ve Sayıştay incelemesine konu edilir; kesin hesap encümen görüşüyle tek başına kesinleşmiş sayılamaz.',
          'Kesin hesap reddedildiği anda birlik otomatik olarak feshedilir ve memurlar işten çıkarılır.',
          'Kesin hesabın onay mercii yalnızca birlik muhasebe yetkilisidir.',
          'Reddedilen kesin hesap 3 yıl sonra kendiliğinden onaylanmış sayılır.',
          'Başkan haklıdır; encümen incelemesi meclisin kesin hesap onayının yerini tutar.'
        ],
        0,
        '5355 m. 10, 13, 16 ve 5393 m. 64 gereğince kesin hesap birlik meclisince görüşülüp karara bağlanır; meclis encümen gibi yalnızca görüş vermez, kesin karar organıdır. Kesin hesabın reddedilmesi veya usulsüzlük tespiti Sayıştay ve mülki/idari denetim mekanizmalarını harekete geçirir.',
        '5355 s. MİBK m. 16; 5393 s. Bel. K. m. 64'
      ),
      q(
        15,
        14,
        'Orta',
        '5355 sayılı Kanun m. 17 uyarınca genel mahalli idare birliklerinin (norm kadroya tabi olanların) yıllık toplam personel giderlerinin, gerçekleşen en son yıl bütçe gelirlerinin yeniden değerleme oranıyla artırılan miktarına oranı en fazla yüzde kaç olabilir?',
        [
          '%10',
          '%20',
          '%30',
          '%40',
          '%50'
        ],
        2,
        '5355 sayılı Kanun m. 17 uyarınca birliklerin yıllık toplam personel giderleri, gerçekleşen en son yıl bütçe gelirlerinin 213 sayılı VUK’a göre belirlenen yeniden değerleme katsayısı ile çarpımı sonucu bulunacak miktarın %30’unu aşamaz.',
        '5355 s. MİBK m. 17'
      ),
      q(
        15,
        15,
        'İleri',
        'Olay: (V) ilindeki bir turizm birliği bütçesinin onaylanması sürecinde, Kasım ayı olağan toplantısında çoğunluk sağlanamadığı için bütçe oylanamamış ve yeni mali yıl olan 1 Ocak gelmesine rağmen birlik bütçesi henüz kabul edilmemiştir.\n\n5355 sayılı Kanun m. 16 ve kıyasen 5393 m. 62 ile 5018 sayılı Kanun uyarınca yeni mali yıl başında bütçesi henüz yürürlüğe girmemiş bir birlik nasıl harcama yapar?',
        [
          'Bütçe kabul edilene kadar birliğin bütün çalışanlarına maaş ödenmesi bile yasaktır, kapılar kilitlenir.',
          'Birlik başkanı bir önceki yılın bütçesini hiçbir kısıtlama olmadan %200 artırarak uygular.',
          'Valilik kendi özel bütçesinden süresiz olarak birliğe nakit gönderir.',
          'Yeni yıl bütçesi kesinleşinceye kadar bir önceki yıl bütçesinin yürürlükteki geçici bütçe / harcama esaslarına göre (5393 m. 62/63 ve 5018 geçici bütçe mantığı çerçevesinde) zorunlu personel ve cari harcamalar sürdürülür.',
          'Bütçe 1 Ocak’ta yetişmezse birlik meclisi kendiliğinden düşer.'
        ],
        3,
        '5355 sayılı Kanun m. 16’nın atıf yaptığı 5393 sayılı Belediye Kanunu ve 5018 sayılı Kanun uyarınca bütçesi zamanında yürürlüğe giremeyen idarelerde hizmetlerin ve personel ödemelerinin aksamaması için yeni bütçe kesinleşinceye kadar bir önceki yıl bütçesi esas alınarak geçici/zorunlu harcama kuralları uygulanır.',
        '5355 s. MİBK m. 16; 5393 s. Bel. K. m. 62'
      ),
      q(
        15,
        16,
        'İleri',
        'Olay: (N) Belediyeler Birliği, yıl içinde yeni ortaya çıkan bir sel hasarı onarımı için bütçesinde başlangıçta hiç öngörülmemiş olan bir projeye kaynak aktarmak istemektedir. Birlik başkanı "Encümen kararıyla bütçeye yeni harcama ödeneği ve ek bütçe ihdas ettik" diyerek ihaleye çıkmıştır.\n\n5355 sayılı Kanun ve 5018 / Mahalli İdareler Bütçe ve Muhasebe Yönetmeliği uyarınca ek ödenek ve bütçe aktarma yetkisi hakkında hangisi doğrudur?',
        [
          'Ek bütçe yapılmasına karar verme yetkisi münhasıran birlik meclisine aittir; birlik encümeni yalnızca bütçedeki yedek ödenekten ve mevzuatın izin verdiği alt düzey aktarmalardan belirli sınırlar içinde aktarma yapabilir, kendi başına ek bütçe yapamaz.',
          'Birlik encümeni bütçeyi %100 artıran ek bütçeyi her zaman tek başına onaylar.',
          'Birliklerde ek bütçe yapmak kanunen tamamen yasaktır.',
          'Ek bütçe yetkisi yalnızca birlik genel sekreterine aittir.',
          'Ek bütçeyi önce İl Seçim Kurulu onaylar, sonra encümen yürürlüğe koyar.'
        ],
        0,
        'Mahalli idarelerde (ve 5355 m. 10–16 uyarınca birliklerde) ek bütçe kabulü tamamen bütçeyi onaylama yetkisine sahip olan birlik meclisinin görevidir. Birlik encümeni ise meclis kararını ikame ederek ek bütçe koyamaz; yalnızca kanunun ve yönetmeliğin verdiği sınırda ödenekler arası aktarma/yedek ödenekten aktarma yetkisine sahiptir.',
        '5355 s. MİBK m. 10, 13, 16; 5393 s. Bel. K. m. 18, 34'
      ),
      q(
        15,
        17,
        'İleri',
        'Olay: (C) ilinde 5355 sayılı Kanun’a göre kurulmuş bir içme suyu birliğinde üye belediyeler dışında kalan bölgedeki özel bir organize sanayi bölgesi (OSB) yönetimine de sözleşmeyle su verilmektedir. OSB yönetimi "Biz birlik meclisinde oy hakkımız olmadığı için birlik tarifesinden %50 indirimli ve birlik bütçesi dışında özel ödeme yaparız" iddiasındadır.\n\n5355 sayılı Kanun m. 15 ve kamu maliyesi ilkeleri bakımından bu işlemin hukuki durumu nedir?',
        [
          'OSB üye olmasa da birlik meclisine zorunlu iki üye verir.',
          'Birlikler yalnızca kendi üyelerine hizmet verebilir, üçüncü kişilere veya OSB’lere hiçbir hizmet sunamaz.',
          'OSB bedelini doğrudan birlik başkanının şahsi hesabına ödeyebilir.',
          'Birlik meclisi tarife belirleyemez; fiyatı OSB yönetimi tek başına saptar.',
          'Üye olmayan kişi ve kurumlara (OSB gibi) birlik tüzüğünde ve görev alanında öngörülen hizmetlerin verilmesi hâlinde elde edilecek gelirler birlik bütçesine kaydedilir ve birlik meclisince belirlenen tarifelere tabi olur.'
        ],
        4,
        '5355 sayılı Kanun m. 15’e göre birlik hizmetlerinden yararlanan üye olmayan kurum/kişilerden alınacak bedeller de birlik meclisince belirlenen tarifelere göre tahsil edilerek birlik bütçesine gelir kaydedilir (bütçede gayrisafi ilke gereği tüm gelirler bütçede gösterilir).',
        '5355 s. MİBK m. 15; 5018 s. KMYKK m. 13'
      ),
      q(
        15,
        18,
        'İleri',
        'Olay: (L) ilçesindeki bir mahalli idare birliği, görev alanında kullanılmak üzere diğer üye belediyelerden birinin kendi kadrosunda bulunan bir inşaat mühendisini geçici olarak birlik hizmetlerinde görevlendirmek istemektedir.\n\n5355 sayılı Kanun m. 17/2 ve ilgili personel görevlendirme esasları dikkate alındığında üye idare personelinin birlikte görevlendirilmesi hakkında hangisi doğrudur?',
        [
          'Üye mahalli idarelerin personeli başka bir tüzel kişilik olan birlikte kesinlikle görevlendirilemez.',
          'Birlik hizmetlerinin yürütülmesi için üye mahalli idarelerin ve kamu kurumlarının personeli (657/5355/5393 çerçevesinde ilgili idarenin muvafakati ve kanuni usul dâhilinde) birlikte geçici olarak görevlendirilebilir.',
          'Birlik başkanı isterse üye belediyenin memurunu belediye başkanına sormadan zorla birliğe çekebilir.',
          'Geçici görevlendirilen personele aynı anda hem kendi belediyesinden hem birlikten iki tam maaş ödenir.',
          'Geçici görevlendirme en az 10 yıl olmak zorundadır.'
        ],
        1,
        '5355 sayılı Kanun m. 17 uyarınca birliklerde personel ihtiyacını karşılamak üzere kadro ihdası ve istihdam yapılabileceği gibi, üye mahalli idarelerden veya diğer kamu kurumlarından (ilgili idarelerin ve personelin mevzuat şartları dâhilinde) geçici görevlendirme usulüyle personel desteği de sağlanabilir.',
        '5355 s. MİBK m. 17; 657 s. DMK Ek m. 8'
      ),
      q(
        15,
        19,
        'İleri',
        'Olay: (E) Katı Atık Birliği’nin 2024 mali yılı harcamaları Sayıştay denetçileri tarafından denetlenirken, birliğin kendi bütçesinden üye belediyelerden birinin seçim dönemi asfalt borcunu doğrudan üstlenip ödediği görülmüştür. Oysa bu harcama birliğin kuruluş amacı ve katı atık hizmetiyle hiç ilgisi olmayan bir giderdir.\n\n5355 sayılı Kanun m. 3, m. 15–16 ve 5018 sayılı Kanun kapsamında bu harcamanın hukuki değerlendirmesi nedir?',
        [
          'Birlik kendi üyelerinin her türlü siyasi ve belediye borcunu kuruluş amacına bakmaksızın ödeyebilir.',
          'Üye belediye meclisi talep etmişse harcama tamamen hukuka uygundur.',
          'Birlikler kanunen belirli ortak hizmetleri görmek amacıyla kurulmuş ihtisas kamu tüzel kişileridir; birlik bütçesinden kuruluş amacının ve yetki sınırlarının tamamen dışındaki bir belediye harcamasının ödenmesi amaç/konu yönünden hukuka aykırı olup kamu zararı doğurabilir.',
          'Bu harcama yalnızca birlik meclisi salt çoğunluğuyla onaylanırsa Sayıştay denetiminden muaf tutulur.',
          'Sayıştay birliklerin mali hesaplarını denetleyemez, yalnızca İçişleri Bakanlığı bakar.'
        ],
        2,
        'Mahalli idare birlikleri genel yetkili bir mahalli idare değil, tüzüklerinde belirlenen belirli kamu hizmetlerini (örneğin katı atık) ortaklaşa görmek için kurulmuş kamu tüzel kişileridir. Birlik bütçesinin kuruluş amacına aykırı başka bir belediye işine aktarılması yetki ve amaç saptırması olup 5018 sayılı Kanun m. 71 uyarınca kamu zararı sorumluluğuna yol açar.',
        '5355 s. MİBK m. 3, 15–16; 5018 s. KMYKK m. 71'
      ),
      q(
        15,
        20,
        'İleri',
        'Olay: (Z) ilinde yeni kurulan bir Mahalli İdare Birliği’nde birlik meclisi tarafından bir yıl için geçerli olacak "bütçe" ve "norm kadro" kararları alınmış; ayrıca birliğin yıl sonu kesin hesabı görüşülmüştür.\n\n5355 sayılı Kanun m. 15–17’ye göre birliğin mali ve personel yönetimine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?',
        [
          'Birlik bütçesinin harcama yetkilisi birlik başkanıdır (gerekli hallerde yetki devri kuralları saklı kalmak üzere).',
          'Birlik bütçesinde üye mahalli idarelerin katılma payları temel gelir kalemlerindendir.',
          'Birlikler mali işlemlerinde ve bütçe uygulamasında 5018 ve 5393 sayılı Kanunlardaki ilgili ilke ve usullere tabidir.',
          'Birlik personeli hiçbir koşulda 657 sayılı Devlet Memurları Kanunu’na tabi memur statüsünde çalıştırılamaz.',
          'Ödenmeyen üye katılma payları genel bütçe vergi gelirleri paylarından kesilerek tahsil edilebilir.'
        ],
        3,
        '5355 sayılı Kanun m. 17 uyarınca birliklerde norm kadro çerçevesinde 657 sayılı DMK’ya tabi memur, 5393 m. 49 kapsamındaki sözleşmeli personel ve 4857’ye tabi sürekli işçi istihdam edilebilmektedir; memur çalıştırılamayacağı iddiası yanlıştır.',
        '5355 s. MİBK m. 15–17'
      )
    ]
  },
  {
    id: 'kanun-5355-test-16',
    testNumber: 16,
    title: 'Test 16 · Köylere Hizmet Götürme Birlikleri (KHGB) Tam Rejimi',
    articleRange: 'm. 18',
    focusSummary:
      'Köylere Hizmet Götürme Birliklerinin ilçede Kaymakam / merkez ilçede Vali (veya vali yardımcısı) başkanlığında kuruluşu; birlik meclisi üyeleri (il genel meclisi üyeleri + köy muhtarları); 5 kişilik encümen (başkan + 2 İGM üyesi + 2 köy muhtarı); başkanın ücret almaması; 4734 KİK istisnası ve özel İçişleri Bakanlığı ihale yönetmeliği.',
    durationMinutes: 25,
    questions: [
      q(
        16,
        1,
        'İleri',
        'Olay: Büyükşehir statüsünde olmayan (A) ilinin (B) ilçesinde 42 köy ve o ilçeden seçilmiş 4 il genel meclisi üyesi bulunmaktadır. İlçedeki Köylere Hizmet Götürme Birliği (KHGB) encümeninin oluşturulması amacıyla birlik meclisi toplanmıştır. Birlik tüzüğünde "Encümen toplam 7 üyeden oluşur: Kaymakam, 3 il genel meclisi üyesi ve 3 köy muhtarı" yazılması önerilmiştir.\n\n5355 sayılı Kanun m. 18 uyarınca KHGB encümeninin zorunlu kanuni bileşimi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Öneri uygundur; KHGB encümeni diğer birlikler gibi tüzükle 7 kişiye kadar çıkarılabilir.',
          'KHGB encümeni yalnızca kaymakam ve köy muhtarlarından oluşur; il genel meclisi üyeleri encümene giremez.',
          'KHGB encümenine mutlaka ilçedeki belde belediye başkanlarından biri de dâhil edilmelidir.',
          '5355 m. 18’e göre KHGB encümeni; birlik başkanının (kaymakam) başkanlığında, birlik meclisinin kendi üyeleri arasından bir yıl için seçeceği 2 il genel meclisi üyesi ve 2 köy muhtarından olmak üzere toplam 5 üyeden oluşur; 7 üyeye çıkarılamaz.',
          'KHGB encümen üyeleri 1 yıl için değil 5 yıl için seçilir.'
        ],
        3,
        '5355 sayılı Kanun m. 18’de genel mahalli idare birliklerinden (m. 12: en fazla 7 üye) farklı ve özel bir encümen yapısı emredilmiştir: KHGB encümeni, birlik başkanının başkanlığında, birlik meclisinin kendi üyeleri arasından "bir yıl için" seçeceği **2 il genel meclisi üyesi ve 2 köy muhtarı** olmak üzere toplam **5 üyeden** oluşur.',
        '5355 s. MİBK m. 18/3'
      ),
      q(
        16,
        2,
        'İleri',
        'Olay: (K) ilinin (merkez ilçe dâhil olmak üzere büyükşehir olmayan bir il) merkez ilçesindeki köyler için kurulan Merkez Köylere Hizmet Götürme Birliği’nin başkanı ile bir ilçe KHGB başkanının kim olacağı ve bu görevi yürütürken birlik bütçesinden aylık ödenek alıp alamayacakları sorulmaktadır.\n\n5355 sayılı Kanun m. 18’in açık hükümleri uyarınca aşağıdakilerden hangisi doğrudur?',
        [
          'Birliğin başkanı ilçelerde kaymakam, merkez ilçelerde vali veya görevlendireceği vali yardımcısıdır; KHGB başkanına bu görevinden dolayı birlik bütçesinden herhangi bir ücret veya ödenek ödenmez.',
          'Merkez ilçede başkan merkez belediye başkanı, ilçelerde kaymakamdır ve her ikisi de asgari ücret tutarında aylık ödenek alır.',
          'KHGB başkanı birlik meclisince köy muhtarları arasından seçilir ve tüzükle belirlenen ödeneği alır.',
          'İlçelerde kaymakam başkandır ancak aylık ödenek yerine her ihale bedelinden %2 komisyon alır.',
          'Merkez ilçede birlik başkanlığını İl Özel İdaresi Genel Sekreteri yürütür.'
        ],
        0,
        '5355 sayılı Kanun m. 18 uyarınca Köylere Hizmet Götürme Birliklerinin başkanı "ilçelerde kaymakam, illerde (merkez ilçede) vali veya görevlendireceği vali yardımcısıdır." Ayrıca m. 14’teki genel birlik başkanlarının aksine, KHGB başkanlarına (kaymakam/vali) bu görevlerinden dolayı ayrıca herhangi bir ücret, huzur hakkı veya ödenek ödenmez.',
        '5355 s. MİBK m. 18'
      ),
      q(
        16,
        3,
        'İleri',
        'Olay: (T) ilçesi Köylere Hizmet Götürme Birliği, KÖYDES programı kapsamında aldığı ödenekle 6 köyün grup yolunu sıcak asfaltla kaplamak için yapım işi ihalesine çıkacaktır. İhale ilanının süresinden şikâyetçi olan bir müteahhit, "İhaleyi 4734 sayılı Kamu İhale Kanunu m. 21 ve açık ihale ilan sürelerine göre yapmadınız" diyerek Kamu İhale Kurumuna (KİK) itirazen şikâyet başvurusunda bulunmuştur.\n\n5355 sayılı Kanun m. 18 uyarınca KHGB ihalelerinin hukuki rejimi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Müteahhit haklıdır; KHGB’ler istisnasız 4734 sayılı Kanun’a ve KİK denetimine tabidir.',
          'KHGB’ler 2886 sayılı Devlet İhale Kanunu’na tabidir, 4734’e değil.',
          '5355 m. 18 uyarınca Köylere Hizmet Götürme Birlikleri 4734 sayılı Kamu İhale Kanunu’na tabi değildir; yapacakları ihaleler İçişleri Bakanlığınca çıkarılan özel yönetmeliğe (KHGB İhale Yönetmeliği) göre yürütülür.',
          'KHGB’ler hiçbir yönetmeliğe veya rekabet kuralına uymadan sözlü pazarlıkla ihale yapar.',
          'KHGB ihalelerini kaymakamlık yerine ilçedeki belde belediye encümeni sonuçlandırır.'
        ],
        2,
        '5355 sayılı Kanun m. 18’in en kritik sınav bilgilerinden biri: Köylere Hizmet Götürme Birlikleri **4734 sayılı Kamu İhale Kanunu’na tabi değildir**; yapacakları mal, hizmet ve yapım ihaleleri İçişleri Bakanlığınca çıkarılan **Köylere Hizmet Götürme Birliği İhale Yönetmeliği** hükümlerine göre yapılır. Dolayısıyla KİK’e itirazen şikâyet yolu uygulanmaz (idari yargı denetimi saklıdır).',
        '5355 s. MİBK m. 18'
      ),
      q(
        16,
        4,
        'İleri',
        'Olay: (S) ilçesi Köylere Hizmet Götürme Birliği meclisinin toplantısına ilçedeki 30 köyün muhtarı ile o ilçeden seçilen 3 il genel meclisi üyesi katılmıştır. Ayrıca ilçedeki 2 belde belediye başkanı ile ilçe belediye başkanı da "Bizim ilçemizdeki köylerin birliği, biz de doğal üyeyiz" diyerek toplantıya katılıp oy kullanmak istemişlerdir.\n\n5355 sayılı Kanun m. 18/2 uyarınca KHGB meclisinin bileşimi hakkında hangisi doğrudur?',
        [
          'İlçe belediye başkanı ve belde belediye başkanları da KHGB meclisinin doğal üyesidir.',
          'Sadece o ilçeden seçilen il genel meclisi üyeleri değil ildeki bütün il genel meclisi üyeleri katılır.',
          'KHGB meclisinde köy muhtarları oy kullanamaz, yalnızca il genel meclisi üyeleri oy kullanır.',
          'KHGB meclisine ilçe jandarma komutanı ve ilçe müftüsü de doğal üye olarak katılır.',
          'KHGB meclisi, birlik başkanının (kaymakam/vali) başkanlığında üyeleri arasında bulunan (o ilçeden seçilen) il genel meclisi üyeleri ile köy muhtarlarından oluşur; belediye başkanları KHGB meclisi üyesi değildir.'
        ],
        4,
        '5355 sayılı Kanun m. 18/2 uyarınca Köylere Hizmet Götürme Birliğinin meclisi, birlik başkanının (kaymakam veya vali/vali yardımcısı) başkanlığında, birliğin faaliyet alanındaki o ilçeden seçilen il genel meclisi üyeleri ile köy muhtarlarından oluşur. İlçe ve belde belediyeleri KHGB kapsamı dışındadır.',
        '5355 s. MİBK m. 18/2'
      ),
      q(
        16,
        5,
        'İleri',
        'Olay: (R) ilçesindeki Köylere Hizmet Götürme Birliği’nde, il genel meclisi üyesi olan (V) encümen üyesi seçilmiş; ancak 6 ay sonra il genel meclisi üyeliğinden istifa etmiştir. Buna rağmen "Birlik encümenine 1 yıl için seçildim, kalan 6 ayımı da tamamlarım" demektedir. Aynı dönemde birlik üyesi köylerden birinin muhtarı olan diğer encümen üyesi (M) ise 442 m. 41 uyarınca görevden çıkarılmıştır.\n\n5355 sayılı Kanun m. 18 çerçevesinde bu iki encümen üyesinin durumları nedir?',
        [
          'Her ikisi de 1 yıllık süreleri dolana kadar encümen üyesi olarak kalırlar.',
          'Encümen üyeliği, birlik meclisi üyesi olma sıfatına (il genel meclisi üyeliği veya köy muhtarlığı sıfatına) bağlı olduğundan her ikisinin de asıl sıfatları sona erdiği anda birlik meclisi ve encümen üyelikleri sona erer.',
          'Yalnızca muhtarın encümen üyeliği düşer, il genel meclisi istifa etse de devam eder.',
          'Her ikisi de düşerse yerlerine kaymakamlık yazı işleri müdürü ile mal müdürü encümene girer.',
          'Encümen üyeliği düşen kişilerin yerine köy dernekleri ara seçim yapar.'
        ],
        1,
        'KHGB meclisi o ilçeden seçilen il genel meclisi üyeleri ile köy muhtarlarından oluşur; encümen üyeleri de birlik meclisi üyeleri arasından seçilir (2 İGM üyesi + 2 köy muhtarı). Kişinin il genel meclisi üyeliği veya muhtarlık sıfatı sona erdiğinde birlik meclisi üyeliği ve dolayısıyla encümen üyeliği de sona erer; meclis yeni üye seçer.',
        '5355 s. MİBK m. 18'
      ),
      q(
        16,
        6,
        'İleri',
        'Olay: (D) ilçesi Köylere Hizmet Götürme Birliği encümeni; kaymakam (birlik başkanı), 2 il genel meclisi üyesi ve 2 köy muhtarı olmak üzere 5 kişiden oluşmaktadır. Acil bir içme suyu pompası arızası ihalesi için kaymakam encümeni toplantıya çağırmış; toplantıya kaymakam ile birlikte 1 il genel meclisi üyesi ve 1 köy muhtarı (toplam 3 üye) katılmıştır.\n\nToplantı yeter sayısı bakımından bu encümen oturumunun hukuki geçerliliği hakkında hangisi doğrudur?',
        [
          'Encümende mutlaka her iki kesimden ikişer üyenin (toplam 5 kişinin) eksiksiz hazır bulunması şarttır.',
          'Kaymakam tek başına her encümen kararını üyesiz alabilir.',
          '5 üyeli encümende üye tam sayısının salt çoğunluğu (3 üye) sağlandığından toplantı yeter sayısı oluşmuştur ve katılanların salt çoğunluğuyla (en az 2 oyla) geçerli karar alınabilir.',
          'En az 4 üye katılmadıkça toplantı yapılamaz.',
          'Encümen toplantısı yapılabilmesi için o ilçedeki bütün köy muhtarlarının izni gerekir.'
        ],
        2,
        '5355 sayılı Kanun’da KHGB encümeni için özel bir toplantı nisabı istisnası konulmadığından genel encümen toplantı ve karar yeter sayısı kuralı (üye tam sayısının salt çoğunluğu ile toplanma ve katılanların salt çoğunluğu ile karar alma) uygulanır. 5 kişilik encümende 3 üye salt çoğunluğu sağlar.',
        '5355 s. MİBK m. 13, 18'
      ),
      q(
        16,
        7,
        'İleri',
        'Olay: (P) ilçesi Köylere Hizmet Götürme Birliği sınırları içindeki iki köyün muhtarı, "Bizim köylerimiz zaten suyu kendisi sağlıyor, biz bu yıl Köylere Hizmet Götürme Birliği’nden tamamen ayrılıyoruz" diyerek birlikten çıkmak için köy ihtiyar meclisi kararı almışlardır.\n\n5355 sayılı Kanun m. 18 kapsamında köylerin bulunduğu ilçedeki Köylere Hizmet Götürme Birliği’ne üyelik ve ayrılma rejimi nasıldır?',
        [
          'Köyler istedikleri gün ihtiyar meclisi kararıyla KHGB’den kolayca ayrılabilirler.',
          'Mali yıl sonunda her köy KHGB’den otomatik ayrılma hakkına sahiptir.',
          'Köyler KHGB’den ayrılmak için yalnızca kaymakamın sözlü onayını almalıdır.',
          'KHGB’den ayrılan köylerin yerine ilçe belediyesi otomatik üye olur.',
          'Köylere Hizmet Götürme Birlikleri ilçe köylerinin ortak altyapı hizmetlerini görmek üzere kanunla öngörülen zorunlu/kapsayıcı yapıdadır; 5355 m. 18 gereği ilçedeki köyler birliğin kapsamına dâhil olup tek taraflı ihtiyar meclisi kararıyla KHGB üyeliğinden ayrılamazlar.'
        ],
        4,
        '5355 sayılı Kanun m. 18 ile düzenlenen Köylere Hizmet Götürme Birlikleri, ilçedeki tüm köylere yönelik KÖYDES ve il özel idaresi/kamu destekli kırsal altyapı yatırımlarını yürütmek üzere yapılandırılmış özel statülü birliklerdir; isteğe bağlı birliklerdeki m. 6/2 ayrılma rejimi KHGB’ler bakımından serbest çekilme imkânı vermez.',
        '5355 s. MİBK m. 6, 18'
      ),
      q(
        16,
        8,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu m. 18 uyarınca Köylere Hizmet Götürme Birliklerinin ihalelerini düzenleyen mevzuat ve ihale usulü bakımından aşağıdakilerden hangisi doğrudur?',
        [
          '4734 sayılı Kamu İhale Kanunu’na tabi değillerdir; İçişleri Bakanlığınca çıkarılan yönetmelik esaslarına göre ihale yaparlar.',
          '4734 sayılı Kanun’un bütün açık ihale ilan sürelerine ve KİK şikâyet usulüne tabidirler.',
          '2886 sayılı Devlet İhale Kanunu’na göre yalnızca kapalı teklifle ihale yaparlar.',
          'Ticaret Bakanlığınca çıkarılan serbest piyasa ihale yönergesine tabidirler.',
          'Yalnızca Cumhurbaşkanlığı Strateji ve Bütçe Başkanlığının doğrudan ihalesiyle alım yaparlar.'
        ],
        0,
        '5355 sayılı Kanun m. 18’in açık düzenlemesine göre Köylere Hizmet Götürme Birlikleri 4734 sayılı Kamu İhale Kanunu’na tabi değildir; bu birliklerin yapacakları ihalelere ilişkin esas ve usuller İçişleri Bakanlığınca çıkarılan yönetmelikle (KHGB İhale Yönetmeliği) düzenlenir.',
        '5355 s. MİBK m. 18'
      ),
      q(
        16,
        9,
        'İleri',
        'Olay: (N) ilçesinde iki ayrı belde belediyesi ve 25 köy vardır. İlçede faaliyet gösteren Köylere Hizmet Götürme Birliği (KHGB) encümeni, kendi bütçesinde yeterli ödenek olduğunu gerekçe göstererek ilçedeki belde belediyesinin merkez mahallesindeki bir parkı ve belediye binasının dış cephesini yapım ihalesine çıkarmıştır.\n\n5355 sayılı Kanun m. 18’de KHGB’lerin görev alanı dikkate alındığında bu işlemin hukuki durumu nedir?',
        [
          'KHGB kaynakları ilçedeki belde belediyelerinin kendi binaları için de serbestçe harcanabilir.',
          'Kaymakam birlik başkanı olduğu için ilçe merkezindeki her kuruma bina yapabilir.',
          'Belde belediyesi köye yakın ise ihale tamamen hukuka uygundur.',
          'KHGB’ler esas itibarıyla köylerin altyapı (yol, su, kanalizasyon, tarımsal sulama vb.) ve ortak ihtiyaçlarını karşılamak amacıyla kurulmuştur; üyesi dahi olmayan bir belediyenin merkez mahallesindeki belediye görevine giren yapıyı üstlenmesi görev ve amaç saptırmasıdır (5355 m. 18’e aykırıdır).',
          'KHGB encümeni isterse komşu büyükşehir belediyesinin tramvay hattını da ihale edebilir.'
        ],
        3,
        '5355 sayılı Kanun m. 18 ve KHGB mevzuatı uyarınca Köylere Hizmet Götürme Birliklerinin amacı kırsal alandaki köylerin yol, içme suyu, kanalizasyon ve ortak hizmet ihtiyaçlarını gidermektir (köy ile ortak altyapı/zorunlu bağlantı halleri hariç). Kendi tüzel kişiliği ve bütçesi bulunan belediyelerin şehir içi park/bina harcamalarının KHGB’ce üstlenilmesi yetki ve amaç dışıdır.',
        '5355 s. MİBK m. 3, 18'
      ),
      q(
        16,
        10,
        'İleri',
        'Olay: (F) ilinde (büyükşehir olmayan il) merkez ilçede kurulu olan Merkez Köylere Hizmet Götürme Birliği’nin başkanı olan Vali, yoğun mesai nedeniyle merkez ilçedeki KHGB’nin meclis ve encümen başkanlığını yürütmek üzere bir mülki idare amirini görevlendirmek istemektedir.\n\n5355 sayılı Kanun m. 18/1 uyarınca Valinin merkez ilçe KHGB başkanlığı konusunda görevlendirebileceği yetkili kimdir?',
        [
          'Merkez ilçe belediye başkanı',
          'Görevlendireceği bir vali yardımcısı',
          'İl özel idaresi genel sekreteri',
          'İl genel meclisi başkanı',
          'En kıdemli merkez köy muhtarı'
        ],
        1,
        '5355 sayılı Kanun m. 18’e göre Köylere Hizmet Götürme Birliği başkanı ilçelerde kaymakam, illerde (merkez ilçelerde) ise **vali veya görevlendireceği vali yardımcısıdır**. Vali bu yetkiyi başka bir yerel yönetim organına değil yalnızca vali yardımcısına devredebilir.',
        '5355 s. MİBK m. 18/1'
      ),
      q(
        16,
        11,
        'İleri',
        'Olay: (C) ilçesi Köylere Hizmet Götürme Birliği’nin ihalelerinde uygulanacak olan KHGB İhale Yönetmeliği kapsamında düzenlenen ihale komisyonunun üyeleri belirlenmektedir. Kaymakam (birlik başkanı), komisyona başkanlık etmek üzere kendi yardımcısı yerine birlik encümeninin dışında kalan başka bir memuru görevlendirmiş; ancak encümen üyeleri ihalenin mutlaka birlik encümeni tarafından veya yönetmelikte sayılan komisyonca yürütülmesi gerektiğini savunmuştur.\n\n5355 m. 18 ve Köylere Hizmet Götürme Birliği İhale Yönetmeliği uyarınca ihale yetkilisi ve komisyon yapısı hakkında hangisi doğrudur?',
        [
          'KHGB İhale Yönetmeliği uyarınca ihale yetkilisi birlik başkanıdır (kaymakam/vali yardımcısı) ve ihale komisyonu birlik başkanının görevlendireceği üyeler ile encümen/ilgili teknik-mali görevlilerin katılımıyla yönetmelikte belirtilen usule göre (genellikle encümen veya en az 3/5 kişilik komisyon yapısıyla) oluşturulur; kurallara aykırı komisyon ihale kararını usulden sakatlar.',
          'KHGB ihalelerinde komisyon kurulamaz; bütün ihaleleri köy muhtarları kura ile verir.',
          'KHGB ihale yetkilisi birlik başkanı değil o ilçedeki en kıdemli il genel meclisi üyesidir.',
          'KHGB ihale kararları ancak Kamu İhale Kurulunun yazılı izniyle geçerli olur.',
          'KHGB ihalelerinde yalnızca fiyat kıyaslaması yasaktır, en yüksek fiyatı veren kazanır.'
        ],
        0,
        'KHGB İhale Yönetmeliği’ne göre birliğin ihale yetkilisi birlik başkanıdır (kaymakam/vali veya vali yardımcısı). Yönetmelikte belirlenen usul ve esaslar çerçevesinde ihale komisyonu oluşturulur (birlik encümeni veya başkanın görevlendirdiği teknik/mali uzmanların katıldığı yönetmelikteki komisyon); saydamlık, rekabet ve eşit muamele ilkelerine uyulması zorunludur.',
        '5355 s. MİBK m. 18; KHGB İhale Yön.'
      ),
      q(
        16,
        12,
        'İleri',
        'Olay: (G) ilçesi Köylere Hizmet Götürme Birliği meclisi olağan toplantısında birlik bütçesini kabul etmiş, ancak üye köylerden bazılarının köyler arası içme suyu yatırımına hiç katılma payı ayırmadığı görülmüştür. Bunun üzerine KHGB meclisi, üye köylerin bütçelerinden ödenmesi gereken katılma payını köy bütçe gelirlerinin %5’i olarak belirlemiştir.\n\n5355 sayılı Kanun m. 18’de köylerin KHGB’ye ödeyecekleri katılma payı oranı ve üst sınırı hakkında hangisi doğrudur?',
        [
          'Köylerden hiçbir hâlde katılma payı istenemez.',
          'Köyler bütçe gelirlerinin %50’sini her yıl KHGB’ye vermek zorundadır.',
          'Katılma payını köy derneği tek başına belirler, birlik meclisi karar veremez.',
          '5355 m. 18 çerçevesinde köylerin ve il özel idaresinin KHGB’ye katılma payı esasları birlik tüzüğünde ve kanunun öngördüğü sınırlar (köylerin bir önceki yıl kesinleşmiş bütçe gelirlerinin %5’ini geçmemek üzere vb. tüzükle/kararla belirlenen oranlar) içinde belirlenir.',
          'Katılma payı yerine her köylüden yılda 30 gün zorunlu imece çalışması alınır.'
        ],
        3,
        '5355 sayılı Kanun m. 18 uyarınca birlik üyesi köylerin birliğe katılma payları, bir önceki yıl bütçe gelirlerinin kanunda öngörülen azami oranı aşmamak üzere (bir önceki yıl gerçekleşen bütçe gelirlerinin %5’ini geçmemek şartıyla) birlik meclisince/tüzüğünce belirlenir; ayrıca il özel idaresinin bütçesinden ve merkezi bütçeden (KÖYDES) ödenek aktarılır.',
        '5355 s. MİBK m. 18'
      ),
      q(
        16,
        13,
        'İleri',
        'Olay: (E) ilçesi Köylere Hizmet Götürme Birliği, yürüttüğü KÖYDES köy yolu ve sulama projelerinde kullanılmak üzere sürekli kadrolu 12 adet 657 sayılı Kanun’a tabi memur mühendis almak istemektedir. Ancak kaymakam 5355 m. 18’deki personel ve kadro sınırlamasını hatırlatmıştır.\n\n5355 sayılı Kanun m. 18 uyarınca KHGB’lerin personel ve teşkilat yapısı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'KHGB’ler tıpkı büyükşehir belediyeleri gibi sınırsız sayıda memur daire başkanı atar.',
          'KHGB’lerde yalnızca 657 sayılı memurlar çalışabilir, işçi çalıştırılamaz.',
          'KHGB’lerde personel çalıştırılması tamamen yasaktır, yalnızca gönüllü muhtarlar çalışır.',
          'KHGB’lerin memur kadroları doğrudan Cumhurbaşkanlığı Kararnamesiyle her köy için ayrı açılır.',
          'KHGB’ler kural olarak geniş memur bürokrasisi kurmak yerine il özel idaresi ve diğer kamu kurumlarından geçici görevlendirme veya 5355 m. 17–18’deki sıkı norm/sözleşmeli-işçi sınırları çerçevesinde (özel kanuni izin/sınırlar dâhilinde, yüksek genel giderlere sapmadan) hizmet yürütür.'
        ],
        4,
        'Köylere Hizmet Götürme Birliklerinin varlık amacı bütçe kaynaklarını idari/personel maaşlarına harcamak değil, köylere altyapı hizmeti götürmektir. Bu nedenle KHGB’lerde personel ve cari giderler sıkı kontrol altındadır; hizmetler genellikle il özel idaresi, kaymakamlık teknik elemanları veya belirli sınırlar içindeki birlik müdürü/sözleşmeli-işçi kadrolarıyla yürütülür.',
        '5355 s. MİBK m. 17–18'
      ),
      q(
        16,
        14,
        'İleri',
        'Olay: (V) ilinde büyükşehir statüsü bulunmadığı için 51 il içinde yer almakta ve ilçelerinde KHGB’ler faaliyet göstermektedir. Ancak (V) ilinin (M) ilçesinde yeni bir köprü yapımı işinde il özel idaresi genel sekreterliği, "KHGB bizim alt birimimizdir, bizim iznimiz olmadan hiçbir sözleşme yapamaz" diyerek KHGB encümeninin kararını iptal ettiğini bildirmiştir.\n\n5355 sayılı Kanun m. 3 ve m. 18 açısından İl Özel İdaresi Genel Sekreterinin bu işlemi neden hukuka aykırıdır?',
        [
          'KHGB il özel idaresinin değil ilçe belediyesinin alt birimidir.',
          'İl özel idaresi genel sekreteri ancak 100 milyon TL üzerindeki ihaleleri iptal edebilir.',
          'KHGB, 5355 sayılı Kanun’a göre ayrı bir kamu tüzel kişiliğine sahip mahalli idare birliğidir; il özel idaresi genel sekreterliğinin hiyerarşik alt birimi olmadığından genel sekreter KHGB encümeninin kararını iptal edemez.',
          'KHGB’ler özel hukuk dernekler kanununa tabi olduğu için hiçbir kamu kurumunun denetiminde değildir.',
          'Genel sekreterin iptal yetkisi yalnızca büyükşehirlerdeki KHGB’lerde geçerlidir.'
        ],
        2,
        'Köylere Hizmet Götürme Birlikleri 5355 sayılı Kanun kapsamında ayrı bir kamu tüzel kişiliğine sahip mahalli idare birlikleridir; İl Özel İdaresinin hiyerarşik bir şubesi veya alt müdürlüğü değillerdir. Dolayısıyla İl Özel İdaresi Genel Sekreterinin KHGB organlarının kararlarını tek taraflı iptal etme yetkisi bulunmamaktadır.',
        '5355 s. MİBK m. 3, 18'
      ),
      q(
        16,
        15,
        'İleri',
        'Olay: (L) ilçesi Köylere Hizmet Götürme Birliği’nin başkanı olan Kaymakam, birliğin 5 üyeli encümenini toplamış ve bir köyün içme suyu ihalesini görüşmüştür. Yapılan oylamada 2 il genel meclisi üyesi ret oyu, 2 köy muhtarı kabul oyu vermiş, Kaymakam ise kabul oyu kullanmıştır.\n\n5355 sayılı Kanun m. 18 ve kurul karar yeter sayısı dikkate alındığında bu encümen kararının hukuki durumu nedir?',
        [
          'İl genel meclisi üyeleri kabul etmedikçe muhtarların ve kaymakamın oyuyla karar alınamaz.',
          'Kaymakam KHGB encümeninin doğal başkanı ve oy sahibi üyesi olduğundan toplam 5 üyede 3 kabul oyu (salt çoğunluk) sağlanmış ve ihale/encümen kararı hukuken geçerli şekilde kabul edilmiştir.',
          'Oylamada il genel meclisi üyeleri veto hakkına sahip olduğu için karar düşmüştür.',
          'Muhtarların encümendeki oyları yalnızca danışma niteliğinde sayılır.',
          'Kaymakamın oy kullanma hakkı yoktur, eşitlik çıkınca kura çekilmeliydi.'
        ],
        1,
        '5355 sayılı Kanun m. 18 uyarınca KHGB encümeni birlik başkanı (kaymakam) ile 2 il genel meclisi üyesi ve 2 köy muhtarından oluşan 5 kişilik eşit oy hakkına sahip bir kuruldur. Hiçbir grubun özel veto hakkı yoktur; 3 kabul oyu 5 kişilik encümende salt çoğunluğu sağladığı için karar geçerlidir.',
        '5355 s. MİBK m. 13, 18'
      ),
      q(
        16,
        16,
        'İleri',
        'Olay: (H) ilçesindeki Köylere Hizmet Götürme Birliği’nin meclisi Mayıs ayı toplantısında yeni dönem encümen üyelerini seçecektir. İlçeden seçilmiş 2 adet il genel meclisi üyesi bulunmaktadır. Ancak bu 2 il genel meclisi üyesinden biri encümene aday olmak istemediğini açıklamıştır.\n\n5355 sayılı Kanun m. 18’de KHGB encümenine il genel meclisi üyesi seçilebilme şartı dikkate alındığında bu durumda nasıl hareket edilir?',
        [
          'İl genel meclisi üyesi yerine bir belde belediye meclisi üyesi encümene seçilir.',
          'Encümen yalnızca 3 köy muhtarından oluşturulur.',
          'Kaymakamlık kendi yazı işlerinden bir memuru il genel meclisi üyesi kontenjanına atar.',
          'İl genel meclisi üyeleri encümene girmek istemezse KHGB tüzel kişiliği tasfiye edilir.',
          '5355 m. 18’de o ilçeden seçilen il genel meclisi üyesi sayısı ikiden azsa veya seçilebilecek yeterli il genel meclisi üyesi bulunmadığında kalan encümen üyeliklerinin köy muhtarları arasından tamamlanması (veya ilçedeki mevcut üye yapısının kanuna uygun değerlendirilmesi) esası uygulanır.'
        ],
        4,
        '5355 sayılı Kanun m. 18 gereği ilçedeki il genel meclisi üye sayısının 2 olması genellikle 2’sinin de encümene girmesini gerektirir; ancak kanun ve uygulama ilkesi olarak ilçeden seçilen il genel meclisi üyesi sayısının ikiden az olması veya boşluk doğması hâlinde eksik kalan encümen üyeliğinin köy muhtarları arasından seçilerek encümenin 5’e tamamlanması öngörülmüştür.',
        '5355 s. MİBK m. 18/3'
      ),
      q(
        16,
        17,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu m. 18’e göre Köylere Hizmet Götürme Birliğinin encümeninde görev yapan 2 il genel meclisi üyesi ve 2 köy muhtarının görev süresi kaç yıldır?',
        [
          '1 yıl',
          '2 yıl',
          '3 yıl',
          '4 yıl',
          '5 yıl'
        ],
        0,
        '5355 sayılı Kanun m. 18 uyarınca KHGB encümeninin seçimle gelen üyeleri (2 il genel meclisi üyesi ve 2 köy muhtarı) birlik meclisi tarafından kendi üyeleri arasından **1 yıl için** seçilirler.',
        '5355 s. MİBK m. 18/3'
      ),
      q(
        16,
        18,
        'İleri',
        'Olay: (Z) ilinde yeni kurulan bir büyükşehir belediyesi sonrasında 6360 sayılı Kanun yürürlüğe girmiştir. Bu ilin (Y) ilçesindeki Köylere Hizmet Götürme Birliği yöneticileri, "Köyler mahalleye dönüşse de kırsal mahalleler hâlâ köy gibi, bizim KHGB’miz görevine devam etmelidir" demektedir.\n\n6360 sayılı Kanun ve 5355 sayılı Kanun m. 18 ışığında büyükşehir statüsü kazanan illerde KHGB’lerin hukuki durumu nedir?',
        [
          'Büyükşehir belediyesi olan 30 ildeki KHGB’ler belediye başkanının yönetimine geçerek süresiz devam eder.',
          '6360 yalnızca merkez ilçedeki KHGB’yi kaldırır, diğer ilçelerdeki KHGB’ler devam eder.',
          '6360 sayılı Kanun ile 30 büyükşehir ilindeki il özel idareleri ve tüm köylerin tüzel kişiliği kaldırıldığından, bu illerdeki KHGB’lerin hukuki varlığı da sona ermiştir; dolayısıyla KHGB’ler yalnızca büyükşehir olmayan 51 ilde faaliyet göstermektedir.',
          'KHGB’ler büyükşehir illerinde YİKOB’ların şubesi adı altında eski muhtarlarla tüzel kişiliğini korur.',
          'KHGB’ler 5216 Ek m. 3 kırsal mahalle kararıyla yeniden köy statüsüne dönüp tekrar kurulur.'
        ],
        2,
        '6360 sayılı Kanun ile büyükşehir statüsündeki 30 ilde il özel idarelerinin ve köylerin tüzel kişiliği sona erdirildiğinden buralardaki KHGB’lerin de tüzel kişiliği kalmamıştır. Günümüzde KHGB’ler yalnızca büyükşehir belediyesi bulunmayan 51 ilin ilçe ve merkez ilçelerinde faaliyetlerini sürdürmektedir.',
        '5355 s. MİBK m. 18; 6360 s. K. m. 1, Geçici m. 1'
      ),
      q(
        16,
        19,
        'İleri',
        'Olay: (B) ilçesi Köylere Hizmet Götürme Birliği tarafından 5355 m. 18 ve KHGB İhale Yönetmeliği çerçevesinde yapılan bir köy içme suyu yapım ihalesinde ihaleye katılan firmalardan biri, ihale sürecinde mevzuata aykırı değerlendirme yapıldığı iddiasıyla doğrudan idare mahkemesinde iptal davası açmıştır. Birlik vekili ise "Biz 4734’e tabi değiliz, bu yüzden ihalemize karşı yargı yolu da kapalıdır" savunmasını yapmıştır.\n\nAnayasa m. 125 ve idari yargı denetimi ilkeleri açısından birlik vekilinin bu savunması hakkında hangisi doğrudur?',
        [
          'Savunma yerindedir; 4734’e tabi olmayan ihalelere karşı hiçbir mahkemeye başvurulamaz.',
          'Savunma tamamen yanlıştır; 4734 sayılı Kanun’dan istisna tutulmak yalnızca ihale prosedürünün özel yönetmeliğe tabi olmasını ifade eder, yoksa idari işlem niteliğindeki ihale kararlarına karşı Anayasa m. 125 uyarınca idari yargıda iptal davası açma hakkını ortadan kaldırmaz.',
          'İhaleye karşı yalnızca ilçe kaymakamına değil köy derneğine itiraz edilebilir.',
          'Uyuşmazlık kamu ihalesi olmadığı için yalnızca tüketici mahkemesinde görülür.',
          'Yargı denetimi yalnızca 10 milyon TL üzerindeki KHGB ihalelerinde açıktır.'
        ],
        1,
        'Anayasa m. 125 gereğince idarenin her türlü eylem ve işlemlerine karşı yargı yolu açıktır. KHGB’lerin 4734 sayılı Kamu İhale Kanunu’ndan muaf olması, KİK’e itirazen şikâyet yolunun uygulanmamasını ve özel KHGB İhale Yönetmeliği kurallarının işlemesini ifade eder; yoksa KHGB ihale kararlarını yargı denetimi dışına çıkarmaz (idare mahkemesinde dava açılabilir).',
        '5355 s. MİBK m. 18; Anayasa m. 125'
      ),
      q(
        16,
        20,
        'İleri',
        '5355 sayılı Kanun m. 18 kapsamında düzenlenen Köylere Hizmet Götürme Birlikleri (KHGB) ile aynı Kanunun m. 7–14 arasında düzenlenen genel mahalli idare birlikleri karşılaştırıldığında aşağıdaki farklardan hangisi yanlıştır?',
        [
          'Genel birliklerde birlik başkanı birlik meclisince kendi üyeleri arasından seçilirken, KHGB’lerde başkan ilçede kaymakam, merkez ilçede vali veya görevlendireceği vali yardımcısıdır.',
          'Genel birliklerde encümen üye sayısı başkan dâhil en fazla 7 kişi olabilirken, KHGB encümeni başkan + 2 il genel meclisi üyesi + 2 köy muhtarı olmak üzere sabit 5 kişidir.',
          'Genel birlik başkanlarına tüzükle ödenek verilebilirken, KHGB başkanına bu görevinden dolayı ücret veya ödenek ödenmez.',
          'Genel birlikler 4734 sayılı Kamu İhale Kanunu’na tabi değilken, KHGB’ler 4734 sayılı Kanun’un en ağır ihale usullerine istisnasız tabidir.',
          'Genel birliklere belediyeler de katılabilirken, KHGB’lerde belediyeler üye değildir.'
        ],
        3,
        'Tam tersidir: Genel mahalli idare birlikleri kamu kurum/kuruluşu olarak mal, hizmet ve yapım alımlarında kural olarak 4734 sayılı Kamu İhale Kanunu’na tabidir; buna karşılık Köylere Hizmet Götürme Birlikleri (KHGB) 5355 m. 18 gereği 4734 sayılı Kanun’dan istisna tutulmuş olup İçişleri Bakanlığınca çıkarılan özel yönetmeliğe göre ihale yaparlar.',
        '5355 s. MİBK m. 7–18; 4734 s. KİK m. 2'
      )
    ]
  }
];
