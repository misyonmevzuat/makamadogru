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
) => qMahalliLaw('5216', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_5216_P11_12: AnayasaTestPack[] = [
  {
    id: 'kanun-5216-test-11',
    testNumber: 11,
    title: 'Test 11 · Büyükşehir Kuruluşu, Sınır Rejimi ve Tanımlar',
    articleRange: 'm. 1–6',
    focusSummary:
      '750.000 nüfus eşiği ve kanunla kuruluş şartı, büyükşehir sınırının il mülki sınırı olması, ilçe belediyesi ile ilk kademe kavramının dönüşümü, bağlı kuruluşlar ve büyükşehir-ilçe hizmet sınırı uyuşmazlıkları.',
    durationMinutes: 25,
    questions: [
      q(
        11,
        1,
        'İleri',
        'Olay: Toplam il nüfusu son adrese dayalı nüfus sayımında 795.000’e ulaşan (X) İlinde, il belediyesinin büyükşehir belediyesine dönüştürülmesi ve merkez ilçenin iki yeni ilçeye bölünmesi yönünde idari bir çalışma başlatılmıştır.\n\n5216 sayılı Büyükşehir Belediyesi Kanunu m.4 uyarınca bu dönüşümün gerçekleşebilmesi için aranan temel hukuki araç ve ölçüt aşağıdakilerden hangisidir?',
        [
          'Toplam nüfusu 750.000’den fazla olan illerin il belediyeleri, fiziki yerleşim durumları ve ekonomik gelişmişlik düzeyleri de dikkate alınarak ancak kanunla büyükşehir belediyesine dönüştürülebilir.',
          'Nüfus 750.000’i aştığında İçişleri Bakanlığının idari kararıyla büyükşehir statüsü kendiliğinden doğar.',
          'İl genel meclisinin üçte iki çoğunluk kararı ve Cumhurbaşkanı onayı büyükşehir kurulması için yeterlidir.',
          'Nüfusu 500.000’i aşan her il, belediye meclisinin teklifi üzerine Danıştay kararıyla büyükşehir olur.',
          'Büyükşehir kuruluşu için mutlaka il sınırları içinde en az beş belde belediyesinin birleşmesi şarttır.',
        ],
        0,
        '5216 sayılı Kanun m.4’ün açık hükmüne göre toplam nüfusu 750.000’den fazla olan illerin il belediyeleri, fiziki yerleşim durumları ve ekonomik gelişmişlik düzeyleri de dikkate alınarak kanunla büyükşehir belediyesine dönüştürülebilir. İdari kararla veya meclis teklifiyle büyükşehir kurulamaz.',
        '5216 s. K. m. 4'
      ),
      q(
        11,
        2,
        'Orta',
        '5216 sayılı Kanun m.5 uyarınca büyükşehir belediyelerinin ve büyükşehir ilçe belediyelerinin görev ve yetki sınırlarıyla ilgili temel kural aşağıdakilerden hangisidir?',
        [
          'Büyükşehir sınırları yalnızca merkez ilçe belediye mücavir alanını kapsar; diğer ilçeler dışarıda kalır.',
          'Büyükşehir belediyelerinin sınırları il mülki sınırlarıdır; büyükşehir ilçe belediyelerinin sınırları ise bu ilçelerin mülki sınırlarıdır.',
          'Büyükşehir belediye sınırları, her yıl büyükşehir belediye meclisinin kararıyla daraltılıp genişletilebilir.',
          'İlçe belediyeleri yalnızca kent merkezindeki mahallelerde görev yapar; kırsal alanlara hizmet götüremez.',
          'Büyükşehir sınırları il mülki sınırlarının yalnızca yüzde altmışını aşmamak üzere valilikçe belirlenir.',
        ],
        1,
        '5216 sayılı Kanun m.5 uyarınca büyükşehir belediyelerinin sınırları il mülki sınırlarıdır; büyükşehir kapsamındaki ilçe belediyelerinin sınırları da ilgili ilçelerin mülki sınırları olarak belirlenmiştir.',
        '5216 s. K. m. 5'
      ),
      q(
        11,
        3,
        'İleri',
        'Olay: (A) Büyükşehir Belediyesine komşu (B) İline bağlı (Y) İlçesinin bir köyü, idari bağlılık değişikliği yapılarak (A) İlinin (Z) İlçesine bağlanmıştır.\n\n5216 sayılı Kanun m.5 ve mülki idare sınırları çerçevesinde bu köyün yeni belediye statüsü nasıl olur?',
        [
          'Köy tüzel kişiliği (A) İli sınırları içinde de köy olarak varlığını sürdürür.',
          'Köy, ancak 5 yıl geçtikten sonra büyükşehir ilçe belediyesine katılabilir.',
          'Mülki sınır değişikliğiyle büyükşehir ili sınırına dâhil olan yerleşim, büyükşehir sınırı il mülki sınırı olduğundan (Z) İlçe Belediyesinin mahallesine dönüşür ve büyükşehir hizmet alanına girer.',
          'Köy doğrudan il özel idaresine bağlanır.',
          'Söz konusu yerleşim yeri büyükşehir belediyesinden bağımsız bir belde belediyesine dönüşür.',
        ],
        2,
        '5216 sayılı Kanun m.5 gereği büyükşehir belediyelerinin sınırları il mülki sınırları olduğundan ve büyükşehir ilçe sınırları da ilçe mülki sınırları olduğundan, büyükşehir iline bağlanan yerleşim alanı büyükşehir kapsamındaki ilgili ilçe belediyesinin sınırları içine girer.',
        '5216 s. K. m. 5'
      ),
      q(
        11,
        4,
        'İleri',
        'Olay: (K) Büyükşehir Belediyesi sınırları içindeki iki ilçe belediyesi arasında bir mesire alanı sınırında çöp toplama ve ara sokak bakım sorumluluğunun kime ait olduğu konusunda tereddüt doğmuştur.\n\n5216 sayılı Kanun m.3 ve genel yetki kuralları çerçevesinde büyükşehir belediyesi ile ilçe belediyelerinin tanım ve statüsü hakkında aşağıdakilerden hangisi yanlıştır?',
        [
          'Büyükşehir belediyesi, sınırları içindeki ilçe belediyeleri arasında koordinasyonu sağlayan kamu tüzel kişisidir.',
          'Büyükşehir ilçe belediyesi, büyükşehir belediyesi sınırları içinde kalan ve ayrı kamu tüzel kişiliğine sahip bulunan ilçe belediyesidir.',
          'Büyükşehir belediyesinin organları büyükşehir belediye meclisi, büyükşehir belediye encümeni ve büyükşehir belediye başkanıdır.',
          'Büyükşehir ilçe belediyeleri ayrı bir tüzel kişiliğe sahip olmayıp büyükşehir belediyesinin şubesi konumundadır.',
          'Büyükşehir belediyeleri idari ve mali özerkliğe sahip mahalli idare birimleridir.',
        ],
        3,
        '5216 sayılı Kanun m.3’te büyükşehir belediyesi gibi büyükşehir ilçe belediyelerinin de kanunla veya kanun çerçevesinde kurulmuş, kendi meclisi, encümeni ve başkanı bulunan ayrı birer kamu tüzel kişisi olduğu düzenlenmiştir; şube niteliğinde değildirler.',
        '5216 s. K. m. 3'
      ),
      q(
        11,
        5,
        'İleri',
        '5216 sayılı Kanun’un 6. maddesi ve genel yapısı uyarınca, büyükşehir belediyesi sınırları içinde hizmetlerin yürütülmesinde büyükşehir ile ilçe belediyeleri arasındaki görev dağılımında yaşanan uyuşmazlıklarla ilgili temel ilke aşağıdakilerden hangisidir?',
        [
          'Uyuşmazlık çıktığında kaymakamın kararı bağlayıcıdır.',
          'Görev uyuşmazlıklarında il özel idaresi devreye girer.',
          'Büyükşehir belediye başkanı ilçe meclisini feshederek hizmeti devralır.',
          'Tüm belediye hizmetlerini ilçe belediyesi yürütür; büyükşehir yalnızca denetler.',
          'Kanunda büyükşehir belediyesine açıkça verilen görevler dışındaki belediye görev ve yetkileri ilçe belediyelerine aittir; hizmetlerin bütünlüğü ve koordinasyonunda ise büyükşehir belediye meclisi yönlendirici ve düzenleyici kararlar alabilir.',
        ],
        4,
        '5216 sayılı Kanun sistematiğinde büyükşehir belediyesinin görevleri m.7’de sayılmış olup, büyükşehir kapsamındaki ilçe belediyelerinin görevleri ise büyükşehir belediyesine bırakılan görevler dışında kalan mahalli müşterek hizmetlerdir. İki kademe arasındaki görev ve koordinasyon düzenlemelerinde büyükşehir belediye meclisinin yönlendirici rolü vardır.',
        '5216 s. K. m. 7, m. 27'
      ),
      q(
        11,
        6,
        'İleri',
        'Olay: (M) İlinde büyükşehir statüsü kurulması üzerine büyükşehir belediye başkanı, ilçe belediyelerinin tüm zabıta ve temizlik birimlerini tek bir kararla kendi bünyesine almak istemektedir.\n\n5216 sayılı Kanun’da öngörülen kademeli yerel yönetim modeli uyarınca bu girişim neden hukuka aykırıdır?',
        [
          'Çünkü zabıta yetkisi yalnızca valiliğe aittir.',
          'Çünkü 5216 sayılı Kanun büyükşehir ve ilçe belediyeleri arasında kanuni görev paylaşımı öngörür; ilçe belediyelerinin kanunla sahip olduğu tüzel kişilik ve yerel görevler büyükşehir başkanının idari kararıyla kaldırılamaz veya tamamen merkeze alınamaz.',
          'Çünkü temizlik hizmetleri büyükşehir sınırlarında yalnızca özel şirketlerce yapılır.',
          'Çünkü zabıta devri için encümen kararı yerine ilçe halk oylaması gerekir.',
          'Çünkü büyükşehir başkanı yalnızca 3 yıl süreyle ilçe birimlerini devralabilir.',
        ],
        1,
        'Büyükşehir yönetim modeli iki kademeli bir yerel yönetim yapısıdır. İlçe belediyelerinin ayrı kamu tüzel kişilikleri, seçilmiş organları ve 5216 ile 5393 sayılı kanunlardan doğan görev alanları mevcuttur. Büyükşehir başkanı idari kararla ilçe belediyelerinin kanuni görevlerini ve teşkilatını kendi bünyesine aktaramaz.',
        '5216 s. K. m. 3, m. 7'
      ),
      q(
        11,
        7,
        'Orta',
        '5216 sayılı Kanun m.2 uyarınca bu Kanun’un kapsamı aşağıdakilerden hangisini içine alır?',
        [
          'Yalnızca büyükşehir belediye başkanlıklarını',
          'Yalnızca nüfusu 1 milyonu aşan illeri',
          'Büyükşehir belediyesini ve büyükşehir belediyesi sınırları içinde kalan ilçe belediyelerini',
          'Yalnızca il özel idareleri ile köyleri',
          'Büyükşehirlerdeki kaymakamlık yazı işleri müdürlüklerini',
        ],
        2,
        '5216 sayılı Kanun m.2 gereğince bu Kanun, büyükşehir belediyesi ile büyükşehir sınırları içindeki ilçe belediyelerini kapsar; bunların hukuki statüsünü, görev, yetki ve çalışma esaslarını düzenler.',
        '5216 s. K. m. 2'
      ),
      q(
        11,
        8,
        'İleri',
        'Olay: (T) Büyükşehir Belediyesinde yeni kurulan bir ilçenin belediye sınırları içindeki iki mahallenin birleştirilmesi ve yeni bir mahalle kurulması talep edilmektedir.\n\n5216 sayılı Kanun ve 5393 sayılı Kanun m.9 birlikte uygulandığında büyükşehir sınırları içinde mahalle kurulması ve birleştirilmesi yetkisi kime aittir?',
        [
          'Doğrudan büyükşehir belediye meclisine',
          'İl özel idaresi encümenine',
          'Yalnızca ilçe kaymakamına',
          'İlgili ilçe belediye meclisinin kararı ve kaymakamın görüşü üzerine valinin onayına',
          'Doğrudan Türkiye Büyük Millet Meclisine',
        ],
        3,
        '5216 sayılı Kanun’da hüküm bulunmayan hâllerde 5393 sayılı Belediye Kanunu uygulanır (m.28). 5393 m.9 gereği belediye sınırları içinde mahalle kurulması, kaldırılması veya birleştirilmesi ilgili ilçe belediye meclisinin kararı, kaymakamın görüşü üzerine valinin onayı ile gerçekleşir.',
        '5216 s. K. m. 28; 5393 s. K. m. 9'
      ),
      q(
        11,
        9,
        'İleri',
        'Olay: (S) Büyükşehir Belediyesinde büyükşehir sınırları dışına taşan bir su havzasının korunması amacıyla havzanın bulunduğu komşu il sınırındaki köylerde imar kısıtlaması getirilmek istenmektedir.\n\n5216 sayılı Kanun m.5 ve m.7 çerçevesinde büyükşehir belediyesinin bu komşu ildeki köyler üzerinde doğrudan planlama veya ruhsat yetkisi kullanabilmesi mümkün müdür?',
        [
          'Evet, büyükşehir belediye meclisi kararıyla komşu il sınırına da müdahale edebilir.',
          'Evet, valilik izni olmadan komşu il köylerini mücavir alan yapabilir.',
          'Evet, su havzası bulunan her yerde sınır kısıtlaması olmaksızın yetki kullanır.',
          'Hayır, büyükşehir belediyesinin doğrudan yetkisi yalnızca su ve kanalizasyon idaresi müdürünün onayıyla doğar.',
          'Hayır, büyükşehir belediyesinin yetki sınırı kendi il mülki sınırı ile sınırlıdır; komşu il sınırları içindeki su havzalarında ancak ilgili kurumlar ve komşu il idareleriyle iş birliği veya 2560/Çevre mevzuatı kapsamındaki özel hükümler uyarınca işlem yapılabilir.',
        ],
        4,
        '5216 sayılı Kanun m.5 uyarınca büyükşehir belediyesinin sınırı kendi ilinin mülki sınırıdır. Yerel yönetimlerin yer bakımından yetkisizliği ilkesi gereği büyükşehir belediyesi başka bir ilin mülki sınırları içinde doğrudan büyükşehir imar/ruhsat yetkisi kullanamaz; iş birliği veya merkezi kurum koordinasyonu gerekir.',
        '5216 s. K. m. 5'
      ),
      q(
        11,
        10,
        'İleri',
        '5216 sayılı Kanun m.1’de ifade edilen Kanun’un temel amacı aşağıdakilerden hangisidir?',
        [
          'Büyükşehir belediyesi yönetiminin hukuki statüsünü düzenlemek, hizmetlerin planlı, programlı, etkin, verimli ve uyum içinde yürütülmesini sağlamak',
          'Büyükşehirlerdeki tüm ilçe belediyelerini tek bir tüzel kişilik altında tamamen ilga etmek',
          'İl özel idarelerinin mali denetim usullerini belirlemek',
          'Köy muhtarlarının seçim usulünü düzenlemek',
          'Yalnızca büyükşehir şirketlerinin ticaret sicil işlemlerini düzenlemek',
        ],
        0,
        '5216 sayılı Kanun m.1, bu Kanun’un amacının büyükşehir belediyesi yönetiminin hukuki statüsünü düzenlemek, hizmetlerin planlı, programlı, etkin, verimli ve uyum içinde yürütülmesini sağlamak olduğunu açıkça ortaya koyar.',
        '5216 s. K. m. 1'
      ),
      q(
        11,
        11,
        'İleri',
        'Olay: (P) Büyükşehir Belediyesine bağlı (R) İlçesinde, büyükşehir sınırları içindeki bir organize sanayi bölgesinin (OSB) altyapı ve yapı ruhsatı işlemleri belediyelerle tartışma konusu olmuştur.\n\n4562 sayılı Kanun ve 5216 sayılı Kanun çerçevesinde OSB alanlarındaki imar ve ruhsat yetkisi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'OSB içindeki her yapıya mutlaka büyükşehir belediye meclisi ruhsat verir.',
          'OSB sınırları içinde özel kanunla OSB tüzel kişiliğine bırakılmış yapı ruhsatı ve iskan yetkileri saklıdır; ancak OSB dışı bağlantı yolları ve büyükşehir ölçeğindeki ana altyapıda büyükşehir yetkileri devam eder.',
          'OSB’ler büyükşehir il sınırına girdiği anda tüzel kişiliğini kaybeder.',
          'İlçe kaymakamı OSB içi ruhsatları doğrudan imzalar.',
          'Büyükşehir belediyesi OSB yönetim kurulunun tek üyeli başkanıdır.',
        ],
        1,
        '5216 sayılı Kanun genel belediye yetkilerini düzenlerken, 4562 sayılı OSB Kanunu gibi özel kanunlarla OSB organlarına bırakılan imar ve ruhsat yetkileri özel hüküm niteliği taşır; bununla birlikte il mülki sınırı içindeki ana ulaşım bağlantıları ve büyükşehir altyapısı büyükşehir koordinasyonundadır.',
        '5216 s. K. m. 5, m. 7'
      ),
      q(
        11,
        12,
        'Orta',
        '5216 sayılı Kanun m.3’teki tanımlar arasında aşağıdakilerden hangisi büyükşehir belediyesi kapsamındaki "bağlı kuruluş" niteliğine örnek gösterilebilir?',
        [
          'İlçe Kaymakamlığı Yazı İşleri Müdürlüğü',
          'Büyükşehir Belediyesi İmar Dairesi Başkanlığı',
          'Büyükşehir Belediye Kanunu ve özel kanunlarla kurulan, ayrı tüzel kişiliği ve bütçesi bulunan Su ve Kanalizasyon İdaresi (örneğin İSKİ/ASKİ)',
          'Mahalle muhtarlıkları',
          'İlçe belediye encümeni',
        ],
        2,
        '5216 sayılı Kanun sistematiğinde Su ve Kanalizasyon İdareleri (2560 sayılı Kanun’a tabi İSKİ/ASKİ vb.) büyükşehir belediyesine bağlı, ayrı kamu tüzel kişiliğine ve müstakil bütçeye sahip "bağlı kuruluş" niteliğindedir. Belediye daire başkanlıkları ise tüzel kişiliği olmayan iç hizmet birimleridir.',
        '5216 s. K. m. 3; 2560 s. K.'
      ),
      q(
        11,
        13,
        'İleri',
        'Olay: (B) Büyükşehir Belediyesinde 2004 sonrasında kanunla kaldırılan "ilk kademe belediyeleri" ve büyükşehir içinde kalan eski belde belediyelerinin hukuki dönüşümü incelenmektedir.\n\n5216 sayılı Kanun ve ardından yapılan yasal düzenlemeler neticesinde büyükşehir belediye sınırları içindeki yerleşim kademelenmesi hakkında doğru ifade hangisidir?',
        [
          'Büyükşehirlerde hâlâ ilçe belediyelerinden ayrı ilk kademe belediyeleri kurulmaktadır.',
          'Büyükşehir sınırları içinde köylerin tüzel kişiliği korunmuş, yalnızca belde belediyeleri kaldırılmıştır.',
          'Büyükşehir belediyesi doğrudan mahalle muhtarlığı tarafından yönetilir.',
          'Büyükşehir belediye sınırları içinde artık il özel idaresi, belde/ilk kademe belediyesi ve köy tüzel kişiliği bulunmamakta; iki kademeli mahalli idare yapısı büyükşehir belediyesi ve büyükşehir ilçe belediyelerinden oluşmaktadır.',
          'İlçe belediyeleri kaldırılarak yerlerine kaymakamlık belediyeleri kurulmuştur.',
        ],
        3,
        '5747 ve 6360 sayılı Kanunlarla birlikte yapılan dönüşüm sonucunda büyükşehir belediye sınırları içinde il özel idareleri, ilk kademe/belde belediyeleri ve köyler tüzel kişilik olarak sona ermiş; yerleşimler büyükşehir ilçe belediyelerinin mahallelerine dönüştürülerek iki kademeli (Büyükşehir + İlçe Belediyesi) yapı kurulmuştur.',
        '5216 s. K. m. 3, m. 5'
      ),
      q(
        11,
        14,
        'İleri',
        'Olay: Nüfusu 720.000 olan (C) İlinde bir sonraki yıl turizm ve öğrenci nüfusuyla birlikte fiili yaz nüfusunun 900.000’e çıktığı ileri sürülerek il belediye meclisi büyükşehir statüsüne geçiş kararı almıştır.\n\n5216 sayılı Kanun m.4 çerçevesinde bu belediye meclisi kararının hukuki sonucu nedir?',
        [
          'Fiili yaz nüfusu 750.000’i aştığı için büyükşehir belediyesi kurulmuş sayılır.',
          'Cumhurbaşkanı il belediye meclisi kararını onaylarsa kanuna gerek kalmaz.',
          'Belediye meclisi kararının yalnızca İçişleri Bakanlığınca yayımlanması yeterlidir.',
          'Fiili nüfus esas alınır; adrese dayalı nüfus kayıt sistemi dikkate alınmaz.',
          'Belediye meclisinin kararı büyükşehir statüsü kazandırmaz; çünkü büyükşehir belediyesi ancak toplam nüfusu 750.000’den fazla olan illerde kanunla kurulabilir ve fiili yaz nüfusu yerine resmi nüfus verileri esas alınır.',
        ],
        4,
        '5216 sayılı Kanun m.4 uyarınca büyükşehir belediyesi kurulması yalnızca kanunla mümkündür ve Kanun’da aranan 750.000 nüfus eşiği resmi nüfus verilerine (ADNKS) dayanır. İl belediye meclisinin kendi kendine büyükşehir olma kararı alması hukuken hüküm doğurmaz.',
        '5216 s. K. m. 4'
      ),
      q(
        11,
        15,
        'İleri',
        '5216 sayılı Kanun m.28’e göre bu Kanun’da hüküm bulunmayan hâllerde büyükşehir belediyeleri ve büyükşehir ilçe belediyeleri hakkında uygulanacak tamamlayıcı temel kanun aşağıdakilerden hangisidir?',
        [
          '5393 sayılı Belediye Kanunu ve diğer ilgili kanun hükümleri',
          '442 sayılı Köy Kanunu',
          '5302 sayılı İl Özel İdaresi Kanunu',
          '5355 sayılı Mahalli İdare Birlikleri Kanunu',
          '2886 sayılı Devlet İhale Kanunu’nun tek başına tamamı',
        ],
        0,
        '5216 sayılı Kanun m.28 gereğince bu Kanun’da hüküm bulunmayan hâllerde 5393 sayılı Belediye Kanunu ile diğer ilgili kanunların hükümleri büyükşehir ve ilçe belediyeleri hakkında uygulanır (ancak 5216’daki özel hüküm varsa öncelikle o uygulanır).',
        '5216 s. K. m. 28'
      ),
      q(
        11,
        16,
        'İleri',
        'Olay: (D) Büyükşehir Belediyesi ile aynı ildeki (E) İlçe Belediyesi arasında 5216 sayılı Kanun’da özel hüküm bulunan bir konu ile 5393 sayılı Kanun’daki genel hüküm çatışmaktadır (örneğin meclis kararının başkan tarafından iade süresi).\n\nHukukun genel ilkeleri ve 5216 m.28 uyarınca büyükşehir belediyesi açısından hangi hüküm uygulanır?',
        [
          '5393 sayılı Kanun daha sonra yürürlüğe girdiğinden her durumda 5393 uygulanır.',
          '5216 sayılı Kanun özel kanun niteliğinde olduğundan, 5216’da açıkça düzenlenen konularda (örneğin büyükşehir meclis kararının 7 gün içinde iadesi) 5216 hükümleri öncelikle uygulanır; yalnızca 5216’da hüküm yoksa 5393’e gidilir.',
          'İki kanundan hangisi başkanın lehineyse o seçilir.',
          'Uyuşmazlık halinde ilçe belediyesi her iki kanunu da uygulamaz.',
          'Büyükşehir encümeni hangi kanunun uygulanacağına karar verir.',
        ],
        1,
        '5216 sayılı Kanun büyükşehir yönetimleri bakımından özel kanundur; m.28 açıkça "Bu Kanunda hüküm bulunmayan hallerde Belediye Kanunu uygulanır" diyerek 5216 hükümlerinin önceliğini vurgular. Dolayısıyla büyükşehir meclisi iade süresinde 5393’teki 5 gün değil 5216 m.14’teki 7 gün uygulanır.',
        '5216 s. K. m. 14, m. 28'
      ),
      q(
        11,
        17,
        'Orta',
        'Büyükşehir belediyesi bulunmayan bir ilin büyükşehir belediyesine dönüştürülmesine ilişkin kanuni düzenleme kabul edildiğinde, o ilin il özel idaresinin hukuki varlığıyla ilgili temel sonuç nedir?',
        [
          'İl özel idaresi kırsal bölgelerde varlığını aynen sürdürür.',
          'İl özel idaresi yalnızca kaymakamlıkların denetimi altında devam eder.',
          'Büyükşehir belediyesinin sınırları il mülki sınırı olduğundan, büyükşehir kurulan illerde il özel idaresinin tüzel kişiliği kaldırılarak görev ve kaynakları ilgili kurumlar ile YİKOB ve belediyeler arasında paylaştırılır.',
          'İl özel idaresi büyükşehir belediyesinin özel bütçeli bir müdürlüğüne dönüşür.',
          'İl genel meclisi üyeleri doğrudan büyükşehir belediye meclisine aktarılır.',
        ],
        2,
        '6360 sayılı Kanun sonrası büyükşehir belediyesi bulunan 30 ilin tamamında il sınırı büyükşehir sınırı hâline getirildiği için il özel idarelerinin tüzel kişiliği kaldırılmıştır; yeni büyükşehir kuruluşunda da il mülki sınırı esası nedeniyle il özel idaresi varlığını sürdürmez.',
        '5216 s. K. m. 5; 6360 s. K. m. 1'
      ),
      q(
        11,
        18,
        'İleri',
        'Olay: (L) Büyükşehir Belediyesinin sınırları içinde yer alan bir ilçe belediyesi, büyükşehir belediyesinin kendi sınırları içindeki tarihi bir binayı restore etmesi için büyükşehir belediyesiyle ortak hizmet projesi protokolü yapmak istemektedir.\n\n5216 sayılı Kanun ve 5393 m.75 çerçevesinde bu ortak proje hakkında ne söylenebilir?',
        [
          'Büyükşehir ve ilçe belediyesi iki farklı bakanlığa bağlı olduğu için protokol yapamaz.',
          'Protokol yalnızca Sayıştay izniyle yapılabilir.',
          'İlçe belediyeleri büyükşehir belediyesinden hiçbir şekilde proje desteği alamaz.',
          'Aynı il içindeki büyükşehir belediyesi ile ilçe belediyeleri, görev alanlarına giren konularda meclis kararları üzerine yapacakları anlaşmalarla ortak hizmet projeleri gerçekleştirebilir ve birbirine yardım edebilir.',
          'Ortak proje yalnızca büyükşehir encümeninin tek taraflı kararıyla zorla yaptırılır.',
        ],
        3,
        '5216 sayılı Kanun m.7/m ve m.27 ile 5393 m.75 uyarınca büyükşehir belediyesi ile ilçe belediyeleri uyumlu hizmet yürütmek üzere görev alanlarında ortak hizmet projeleri geliştirebilir, yatırım ve teknik destek sağlayabilir.',
        '5216 s. K. m. 7, m. 27; 5393 s. K. m. 75'
      ),
      q(
        11,
        19,
        'İleri',
        'Olay: (N) Büyükşehir Belediyesinde büyükşehir belediye başkanı, il sınırları içindeki bir ilçe belediyesinin bütçe dışı yardım talebini reddetmekle kalmayıp o ilçe belediyesinin seçilmiş belediye başkanını görevden uzaklaştırmak için karar almıştır.\n\nİdare hukuku ve 5216 sayılı Kanun çerçevesinde bu işlemin hukuki niteliği nedir?',
        [
          'Büyükşehir belediye başkanı hiyerarşik üst olduğu için ilçe başkanını görevden uzaklaştırabilir.',
          'Büyükşehir belediye başkanı ilçe belediye başkanı üzerinde hiyerarşik amir değildir; görevden uzaklaştırma yetkisi Anayasa m.127 ve 5393 m.47 uyarınca yalnızca İçişleri Bakanına aittir. Büyükşehir başkanının bu işlemi ağır ve açık yetki gasbı nedeniyle yok hükmündedir/iptale tabidir.',
          'Encümen onaylarsa büyükşehir başkanı ilçe başkanını geçici olarak uzaklaştırabilir.',
          'Büyükşehir belediye meclisi 3/4 oyla ilçe başkanını görevden alabilir.',
          'İlçe belediye başkanı yalnızca valinin kararıyla uzaklaştırılır.',
        ],
        1,
        'Büyükşehir belediyesi ile ilçe belediyesi arasında hiyerarşik bir ast-üst ilişkisi yoktur; her ikisi de ayrı kamu tüzel kişisidir. Anayasa m.127 ve 5393 m.47 gereği hakkında soruşturma veya kovuşturma açılan bir belediye organını veya üyesini geçici tedbir olarak görevden uzaklaştırma yetkisi münhasıran İçişleri Bakanına aittir.',
        'Anayasa m. 127; 5216 s. K. m. 3; 5393 s. K. m. 47'
      ),
      q(
        11,
        20,
        'İleri',
        '5216 sayılı Kanun’da düzenlenen "büyükşehir belediyesi, büyükşehir ilçe belediyesi ve bağlı kuruluşlar" üçlüsünün ortak hukuki özelliği aşağıdakilerden hangisidir?',
        [
          'Üçünün de organları doğrudan halk tarafından seçilir.',
          'Üçü de merkezi idarenin taşra teşkilatı birimleridir.',
          'Üçü de 5018 sayılı Kanun kapsamında merkezi yönetim bütçesinden finanse edilir.',
          'Üçünün de bütçesi yalnızca Türkiye Büyük Millet Meclisi tarafından onaylanır.',
          'Üçü de ayrı kamu tüzel kişiliğine ve kendi bütçesine sahiptir; ancak büyükşehir ve ilçe belediyelerinin karar organları seçimle işbaşına gelirken bağlı kuruluşların yönetim ve karar organları mevzuatlarında gösterilen büyükşehir organlarıyla bütünleşik/atamalı yapıdadır.',
        ],
        4,
        'Büyükşehir belediyesi, büyükşehir ilçe belediyesi ve Su ve Kanalizasyon İdaresi gibi bağlı kuruluşların her biri ayrı kamu tüzel kişiliğine ve müstakil bütçeye sahiptir; ancak belediyelerin meclis ve başkanları doğrudan halk tarafından seçilirken, bağlı kuruluşların genel kurulu büyükşehir belediye meclisi, yönetim kurulu başkanı da büyükşehir belediye başkanıdır.',
        '5216 s. K. m. 3; 2560 s. K.'
      ),
    ],
  },
  {
    id: 'kanun-5216-test-12',
    testNumber: 12,
    title: 'Test 12 · İmar, Ruhsat, Çevre ve Zabıtada Kademeler Arası Yetki Paylaşımı',
    articleRange: 'm. 7, m. 11',
    focusSummary:
      'Nazım ve uygulama imar planı yetkileri, 1. sınıf ile 2.-3. sınıf GSM ruhsat ayrımı, büyükşehir denetiminde 3 aylık ihtar süresi, katı atık toplama ile bertaraf ayrımı, ana arter vs ara sokak ve itfaiye/mezarlık/hal yetkileri.',
    durationMinutes: 25,
    questions: [
      q(
        12,
        1,
        'İleri',
        'Olay: (A) Büyükşehir Belediyesinde büyükşehir belediyesi 1/5.000 ölçekli nazım imar planını onaylayarak yürürlüğe koymuştur. Ancak (B) İlçe Belediyesi, aradan 14 ay geçmesine rağmen bu nazım plana uygun 1/1.000 ölçekli uygulama imar planını hazırlayıp meclisine getirmemiştir.\n\n5216 sayılı Kanun m.7/b uyarınca büyükşehir belediyesinin bu durumda sahip olduğu yetki nedir?',
        [
          'Büyükşehir belediyesi nazım imar planının yürürlüğe girmesinden itibaren bir yıl içinde uygulama imar planını yapmayan ilçe belediyesinin yerine 1/1.000 ölçekli uygulama imar planını yapmaya veya yaptırmaya yetkilidir.',
          'Büyükşehir belediyesi ilçe belediyesinin uygulama planını hiçbir zaman yapamaz; ancak Danıştaya dava açabilir.',
          'İlçe belediyesine 5 yıl süre tanınır; bu süre dolmadan müdahale edilemez.',
          'Uygulama imar planını yalnızca ilçe kaymakamı hazırlayabilir.',
          'Nazım imar planı kendiliğinden uygulama imar planı yerine geçer; başka plana gerek kalmaz.',
        ],
        0,
        '5216 sayılı Kanun m.7/b uyarınca ilçe belediyelerinin nazım imar planına uygun olarak 1/1.000 ölçekli uygulama imar planlarını yapması asıldır; ancak nazım imar planının yürürlüğe girmesinden itibaren 1 yıl içinde uygulama imar planlarını yapmayan ilçe belediyelerinin yerine bu planları yapmak veya yaptırmak büyükşehir belediyesinin yetkisi kapsamındadır.',
        '5216 s. K. m. 7/b'
      ),
      q(
        12,
        2,
        'İleri',
        'Olay: (C) Büyükşehir Belediyesi sınırları içindeki (D) İlçesinde bir yatırımcı birinci sınıf gayrisıhhi müessese (1. sınıf GSM) niteliğinde bir kimya fabrikası kurmak için işyeri açma ve çalışma ruhsatı başvurusu yapacaktır.\n\n5216 sayılı Kanun m.7/d ve m.7/3. fıkra uyarınca bu tesise ruhsat vermeye yetkili idare hangisidir?',
        [
          'İkinci ve üçüncü sınıf GSM’leri ruhsatlandıran (D) İlçe Belediyesi',
          'Birinci sınıf gayrisıhhi müesseseleri ruhsatlandırma ve denetleme yetkisi doğrudan büyükşehir belediyesine aittir.',
          'İlçe kaymakamlığı ruhsat bürosu',
          'Çevre koruma vakfı',
          'Sanayi ve Teknoloji İl Müdürlüğü tek başına',
        ],
        1,
        '5216 sayılı Kanun m.7/d uyarınca büyükşehir belediyesi tarafından yapılan veya işletilen alanlardaki işyerleri ile büyükşehir belediyesinin sorumluluğundaki alanlarda bulunan işyerleri ve **1. sınıf gayrisıhhi müesseseleri** ruhsatlandırma ve denetleme yetkisi büyükşehir belediyesindedir. 2. ve 3. sınıf GSM’ler ile sıhhi müesseseler kural olarak ilçe belediyelerince ruhsatlandırılır.',
        '5216 s. K. m. 7/d'
      ),
      q(
        12,
        3,
        'İleri',
        'Olay: (E) İlçe Belediyesinin yapı ruhsatı verdiği bir binanın onaylı imar planına ve projeye aykırı yapıldığı büyükşehir belediyesinin teknik denetiminde tespit edilmiştir. Büyükşehir belediyesi ilçe belediyesine aykırılığın giderilmesi için yazılı bildirimde bulunmuştur.\n\n5216 sayılı Kanun m.11 uyarınca ilçe belediyesinin bu aykırılığı gidermek için sahip olduğu süre ve bu süre sonunda büyükşehir belediyesinin kullanabileceği yetki nedir?',
        [
          'İlçe belediyesine 15 gün verilir; giderilmezse büyükşehir belediye encümeni ilçe başkanına para cezası keser.',
          'İlçe belediyesine 6 ay süre verilir; süre sonunda yalnızca Bakanlığa şikâyet edilebilir.',
          'Büyükşehir belediyesi tespit ettiği eksiklik ve aykırılıkların giderilmesi için ilçe belediyesine 3 ay süre verir; bu süre içinde giderilmezse büyükşehir belediyesi bizzat gidermeye (yıkım dâhil imar mevzuatındaki yetkileri kullanmaya) yetkilidir.',
          'Büyükşehir belediyesi ilçe belediyesini hiç uyarmadan aynı gün doğrudan binayı mühürler.',
          'Büyükşehir belediyesinin ilçe belediyesinin imar uygulamalarını denetleme yetkisi yoktur.',
        ],
        2,
        '5216 sayılı Kanun m.11 uyarınca büyükşehir belediyesi, ilçe belediyelerinin imar uygulamalarını denetlemeye yetkilidir. Denetim sonucunda belirlenen eksiklik ve aykırılıkların giderilmesi için ilgili belediyeye **üç ayı geçmemek üzere** süre verilir. Bu süre içinde eksiklik ve aykırılıklar giderilmediği takdirde büyükşehir belediyesi eksiklik ve aykırılıkları gidermeye yetkilidir.',
        '5216 s. K. m. 11'
      ),
      q(
        12,
        4,
        'İleri',
        'Olay: (F) Büyükşehir Belediyesi sınırları içindeki (G) İlçesinde, mahalle sokaklarındaki evsel çöplerin toplanması hizmetinin aksadığı, ayrıca çöplerin düzenli depolama sahasına taşınıp bertaraf edilmesi konusunda da iki belediye arasında tartışma yaşandığı görülmüştür.\n\n5216 sayılı Kanun m.7 çerçevesinde katı atık yönetimindeki görev dağılımı aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Evsel atıkların sokaktan toplanmasından bertarafına kadar tüm süreç yalnızca büyükşehir belediyesine aittir.',
          'Hem toplama hem de düzenli depolama ve bertaraf tesisi kurma yetkisi tamamen ilçe belediyesine aittir.',
          'Katı atıkları toplama yetkisi büyükşehire, bertaraf tesisi kurma yetkisi ilçe belediyesine aittir.',
          'Katı atıkları kaynakta toplamak ve aktarma istasyonuna kadar taşımak ilçe belediyesinin; katı atıkların yeniden değerlendirilmesi, depolanması ve bertaraf edilmesine ilişkin hizmetleri yürütmek ve bu tesisleri kurmak/işletmek ise büyükşehir belediyesinin görevidir.',
          'Büyükşehir ilçelerinde katı atık hizmetlerini YİKOB yürütür.',
        ],
        3,
        '5216 sayılı Kanun m.7’de katı atık yönetimi iki kademe arasında net biçimde ayrılmıştır: Kaynağında toplama ve aktarma istasyonuna kadar taşıma işi **ilçe belediyesine**; katı atıkların ve hafriyatın yeniden değerlendirilmesi, depolanması ve bertaraf edilmesi ile bunlara ilişkin tesislerin kurulması, işletilmesi veya işlettirilmesi ise **büyükşehir belediyesine** aittir.',
        '5216 s. K. m. 7/i, m. 7/3-b'
      ),
      q(
        12,
        5,
        'Orta',
        'Olay: (H) Büyükşehir Belediyesinde bir mahalle arasındaki 7 metre genişliğindeki ara sokağın asfalt bakımı ve kaldırım temizliği işi ile kent ulaşımını bağlayan 35 metre genişliğindeki ana bulvarın kavşak düzenlemesi ve kar temizliği eş zamanlı olarak talep edilmektedir.\n\n5216 sayılı Kanun m.7’ye göre bu iki yol bakım sorumluluğu nasıl paylaşılır?',
        [
          'Her iki yol da büyükşehir belediyesinin sorumluluğundadır.',
          'Her iki yol da ilçe belediyesinin sorumluluğundadır.',
          'Ara sokağa büyükşehir, ana bulvara ilçe belediyesi bakar.',
          'Ana bulvara Karayolları Genel Müdürlüğü, ara sokağa YİKOB bakar.',
          'Büyükşehir belediyesi tarafından yapılan veya büyükşehire bırakılan meydan, bulvar, cadde ve ana yolların yapımı, bakımı ve temizliği büyükşehir belediyesine; bunlar dışında kalan ara cadde ve sokakların yapımı, bakımı ve temizliği ise ilçe belediyesine aittir.',
        ],
        4,
        '5216 sayılı Kanun m.7/g ve 7/3. fıkra uyarınca büyükşehir belediyesinin yetki ve sorumluluk alanındaki meydan, bulvar, cadde ve ana yolların yapımı, bakımı, onarımı, temizliği ve kar mücadelesi büyükşehir belediyesine; diğer sokak ve mahalle içi yolların yapımı, bakımı ve temizliği ilçe belediyelerine aittir.',
        '5216 s. K. m. 7/g'
      ),
      q(
        12,
        6,
        'İleri',
        'Olay: (J) Büyükşehir Belediyesinde büyükşehir belediye meclisi, sınırları içindeki tüm ilçe belediyelerinin kendi mahalle pazar yerlerinin işletmesini ve defin hizmetlerini ilçe belediyelerinden alarak büyükşehir belediyesine devretmeye karar vermiştir.\n\n5216 sayılı Kanun m.7 uyarınca mezarlık ve defin hizmetleri açısından yetki dağılımı nasıldır?',
        [
          'Mezarlık alanlarını tespit etmek, mezarlık tesis etmek ve işletmek büyükşehir belediyesinin; defin ile ilgili hizmetleri yürütmek ise ilçe belediyesinin görevidir.',
          'Hem mezarlık tesis etmek hem de defin hizmetlerini yürütmek tamamen ilçe belediyesine aittir.',
          'Mezarlık ve defin işlerinin tamamı yalnızca müftülüklere bırakılmıştır.',
          'Mezarlık tesis etme yetkisi ilçe belediyesine, defin işleri ise büyükşehire aittir.',
          'Büyükşehir belediyesi defin hizmetlerini meclis kararıyla doğrudan ilçe belediyesinden devralabilir.',
        ],
        0,
        '5216 sayılı Kanun m.7/s ve 7/3-d hükümleri uyarınca mezarlık alanlarını tespit etmek, mezarlıklar tesis etmek, işletmek, işlettirmek büyükşehir belediyesinin; defin ile ilgili hizmetleri yürütmek ise büyükşehir ilçe belediyelerinin görev ve yetkisi kapsamındadır.',
        '5216 s. K. m. 7/s'
      ),
      q(
        12,
        7,
        'İleri',
        'Olay: (L) Büyükşehir Belediyesi tarafından yaptırılarak işletilen büyük bir açık hava kent meydanı içindeki büfeye ruhsat verilmesi talep edilmiştir. Aynı ilçedeki bir mahalle sokağında ise sıhhi müessese statüsünde bir fırın açılmak istenmektedir.\n\n5216 sayılı Kanun m.7/d uyarınca bu iki işletmeye ruhsat verme yetkileri sırasıyla hangi belediyelere aittir?',
        [
          'Her ikisine de ilçe belediyesi ruhsat verir.',
          'Büyükşehir belediyesinin yaptığı veya işlettiği alandaki büfeye büyükşehir belediyesi; mahalle sokağındaki fırına (sıhhi/2-3. sınıf işyeri) ise ilçe belediyesi ruhsat verir.',
          'Her ikisine de büyükşehir belediyesi ruhsat verir.',
          'Büfeye ilçe belediyesi, fırına büyükşehir belediyesi ruhsat verir.',
          'Fırına Tarım İl Müdürlüğü, büfeye kaymakamlık ruhsat verir.',
        ],
        1,
        '5216 sayılı Kanun m.7/d uyarınca büyükşehir belediyesi tarafından yapılan veya işletilen alanlardaki işyerlerine büyükşehir belediyesi, bunların dışında kalan sıhhi işyerleri ile 2. ve 3. sınıf gayrisıhhi müesseselere ise ilçe belediyeleri işyeri açma ve çalışma ruhsatı verir.',
        '5216 s. K. m. 7/d'
      ),
      q(
        12,
        8,
        'İleri',
        '5216 sayılı Kanun m.7 kapsamında aşağıdakilerden hangisi büyükşehir belediyesinin görevlerinden biri olmayıp büyükşehir ilçe belediyelerinin görev ve yetki alanında yer alır?',
        [
          'İlçe sınırları içinde 1/5.000 ölçekli nazım imar planını hazırlamak',
          'Büyükşehir düzeyinde yolcu ve yük terminalleri kurmak ve işletmek',
          'Afet riski taşımayan mahalle içi binaların 1/1.000 ölçekli uygulama imar planına dayalı yapı ruhsatı ile yapı kullanma izinlerini vermek',
          'İtfaiye ve acil yardım hizmetlerini yürütmek',
          'Gıda ve yaş sebze-meyve toptancı halleri ile mezbahalar yapmak ve işletmek',
        ],
        2,
        '5216 sayılı Kanun m.7 gereği 1/5.000 nazım imar planı, yolcu/yük terminalleri, itfaiye hizmetleri ve toptancı halleri-mezbahalar büyükşehir belediyesinin görevidir. İlçe sınırları içindeki binalara yapı ruhsatı ve yapı kullanma izni (iskan) vermek ise kural olarak ilçe belediyesinin görevidir.',
        '5216 s. K. m. 7'
      ),
      q(
        12,
        9,
        'İleri',
        'Olay: (M) Büyükşehir Belediyesi, kendi sınırları içindeki bir ilçede bulunan 2. sınıf gayrisıhhi müessese niteliğindeki bir oto tamirhanesinin çevre ve toplum sağlığı açısından denetimi sırasında eksiklik tespit etmiştir.\n\n5216 sayılı Kanun m.7/3 ve ruhsat denetimi kuralları uyarınca bu işletmenin ruhsatlandırma yetkisi hangi idareye aittir?',
        [
          '1. sınıf GSM olduğu için büyükşehire',
          'Yalnızca kaymakamlığa',
          'Büyükşehir zabıta dairesine',
          '2. ve 3. sınıf gayrisıhhi müessese olduğu için ilgili ilçe belediyesine',
          'İl çevre müdürlüğüne',
        ],
        3,
        '5216 sayılı Kanun m.7/3-c uyarınca sıhhi işyerleri ile 2. ve 3. sınıf gayrisıhhi müesseseleri ruhsatlandırmak ve denetlemek büyükşehir ilçe belediyelerinin görevidir (büyükşehir belediyesinin yetkili olduğu özel alanlar dışındaysa).',
        '5216 s. K. m. 7/3-c'
      ),
      q(
        12,
        10,
        'Orta',
        '5216 sayılı Kanun m.7 uyarınca büyükşehir belediyesinin itfaiye ve acil yardım hizmetleri konusundaki yetkisi ilçe belediyeleri karşısında nasıl düzenlenmiştir?',
        [
          'Her ilçe belediyesi kendi bağımsız itfaiye teşkilatını kurar.',
          'İtfaiye teşkilatı yalnızca il merkezinde çalışır, ilçelere gitmez.',
          'İtfaiye hizmetlerini ilçe kaymakamlıkları yönetir.',
          'Büyükşehirde itfaiye görevleri tamamen gönüllü derneklere devredilmiştir.',
          'Büyükşehir sınırları içinde itfaiye ve acil yardım hizmetlerini yürütmek münhasıran büyükşehir belediyesinin görev ve yetkisindedir.',
        ],
        4,
        '5216 sayılı Kanun m.7/u uyarınca büyükşehir belediyesi sınırları içinde itfaiye ve acil yardım hizmetlerini yürütmek büyükşehir belediyesinin görevidir; ilçe belediyelerinin ayrı itfaiye teşkilatı bulunmaz.',
        '5216 s. K. m. 7/u'
      ),
      q(
        12,
        11,
        'İleri',
        'Olay: (N) Büyükşehir Belediyesi sınırları içinde yer alan bir ilçe belediyesi, kendi sınırları içindeki ana cadde üzerindeki reklam panolarının (ilan ve reklam vergisi dâhil) denetimini yapıp gelirlerini tahsil etmeye başlamıştır.\n\n5216 sayılı Kanun m.7/g ve m.23 uyarınca büyükşehir belediyesinin yetki alanındaki meydan, bulvar, cadde ve ana yollardaki ilan ve reklam alanlarıyla ilgili yetki ve gelir kime aittir?',
        [
          'Büyükşehir belediyesinin yetki alanındaki meydan, bulvar, cadde ve ana yollar ile bu yollara cephesi bulunan binalar üzerindeki her türlü ilan ve reklamların vergileri ile asma, tahsis ve bakım ücretleri büyükşehir belediyesine aittir.',
          'Büyükşehir içindeki tüm ilan ve reklam gelirleri yalnızca ilçe belediyesine aittir.',
          'Ana caddelerdeki reklam panolarından vergi alınması yasaktır.',
          'Bu gelirler merkezi bütçeye aktarılır ve yüzde onu ilçeye verilir.',
          'Reklam vergisi yetkisi mahalle muhtarlarına aittir.',
        ],
        0,
        '5216 sayılı Kanun m.7/g ile m.23/e uyarınca büyükşehir belediyesinin yetki alanındaki meydan, bulvar, cadde ve ana yolları temizlemek, buralara cephesi bulunan binalar üzerindeki her türlü ilan ve reklamların vergileri ile asma, tahsis ve bakım ücretlerini tahsil etmek ve bunlara ilişkin düzenlemeleri yapmak büyükşehir belediyesine aittir.',
        '5216 s. K. m. 7/g, m. 23/e'
      ),
      q(
        12,
        12,
        'İleri',
        'Olay: (O) Büyükşehir Belediyesinde büyükşehir belediye meclisi, çevre ilçedeki bir mahallede 1/1.000 ölçekli uygulama imar planında değişiklik yapan ilçe belediye meclisi kararını incelemek üzere gündemine almıştır.\n\n5216 sayılı Kanun m.7/b ve m.14 uyarınca büyükşehir belediye meclisinin bu ilçe imar planı kararı üzerindeki yetkisi nedir?',
        [
          'Büyükşehir belediye meclisi ilçe uygulama imar planına hiç müdahale edemez.',
          'Büyükşehir belediye meclisi, ilçe belediye meclislerinin imara ilişkin kararlarını nazım imar planına uygunluğu yönünden inceleyerek aynen veya değiştirerek kabul edebilir ya da reddedebilir (3 ay içinde görüşülür).',
          'Büyükşehir encümeni ilçe imar kararını doğrudan iptal edebilir.',
          'İlçe imar planı kararları kaymakamın onayı ile kesinleşir.',
          'Büyükşehir başkanı ilçe imar planı kararını tek başına değiştirir.',
        ],
        1,
        '5216 sayılı Kanun m.7/b ve m.14 gereğince büyükşehir belediyesi, ilçe belediyelerinin uygulama imar planlarını ve bunlarda yapılacak değişiklikleri nazım imar planına uygunluğu yönünden inceler; büyükşehir belediye meclisi bu kararları üç ay içinde görüşerek aynen veya değiştirerek kabul eder (ya da uygun görmezse iade/reddeder).',
        '5216 s. K. m. 7/b, m. 14'
      ),
      q(
        12,
        13,
        'İleri',
        'Olay: (P) Büyükşehir Belediyesinde büyükşehir belediye başkanı, trafik akışını düzenlemek amacıyla ilçe sınırları içinde kalan ve ilçe belediyesi yetkisindeki bir mahalleye ait ara sokağın tek yönlü hâle getirilmesini tek başına ilan etmiştir.\n\n5216 sayılı Kanun m.7/f ve m.9 uyarınca büyükşehir ulaşım ve trafik düzenleme yetkisi hangi organ eliyle yürütülür?',
        [
          'İlçe belediye encümeni tek başına',
          'İlçe emniyet müdürlüğü tek başına',
          'Büyükşehir ulaşım koordinasyon merkezi (UKOME) kararı ve büyükşehir belediye başkanının onayı ile',
          'Mahalle muhtarlığının teklifi üzerine kaymakam kararıyla',
          'Karayolları Bölge Müdürlüğü kararıyla',
        ],
        2,
        '5216 sayılı Kanun m.9 uyarınca büyükşehir içindeki kara, deniz, su, göl ve demiryolu üzerindeki her türlü taşımacılık hizmetlerinin koordinasyon içinde yürütülmesi ve trafik düzenlemeleri (tek yön, kavşak, durak, güzergâh vb.) UKOME tarafından karara bağlanır ve büyükşehir belediye başkanının onayı ile yürürlüğe girer.',
        '5216 s. K. m. 9'
      ),
      q(
        12,
        14,
        'İleri',
        '5216 sayılı Kanun m.7/z ve ilave görev hükümleri uyarınca, büyükşehir belediyesi ile ilçe belediyelerinin tarım ve hayvancılığı destekleme yetkisi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Büyükşehir ve ilçe belediyeleri hiçbir surette tarım ve hayvancılık desteği sağlayamaz.',
          'Yalnızca il özel idareleri tarım desteği verebilir.',
          'Tarım desteği yalnızca ilçe belediyelerinin yetkisinde olup büyükşehir karışamaz.',
          'Büyükşehir ve ilçe belediyeleri, tarım ve hayvancılığı desteklemek amacıyla her türlü faaliyet ve hizmette bulunabilirler.',
          'Tarım desteği yalnızca Cumhurbaşkanlığı genelgesiyle büyükşehir encümenince verilebilir.',
        ],
        3,
        '5216 sayılı Kanun m.7’nin son fıkrasına eklenen hüküm (6525/6360 sonrası düzenleme) uyarınca büyükşehir ve ilçe belediyeleri tarım ve hayvancılığı desteklemek amacıyla her türlü faaliyet ve hizmette bulunabilir.',
        '5216 s. K. m. 7/son'
      ),
      q(
        12,
        15,
        'İleri',
        'Olay: (R) Büyükşehir Belediyesi sınırları içinde ruhsatsız inşa edilen bir kaçak yapı hakkında (S) İlçe Belediyesi yıkım kararını süresinde uygulamamıştır. Büyükşehir belediyesi m.11 uyarınca 3 ay süre vermiş, süre dolmasına rağmen ilçe belediyesi yıkımı gerçekleştirmemiştir.\n\n5216 sayılı Kanun m.11’e göre büyükşehir belediyesi bu aşamada ne yapabilir ve yıkım masrafları nasıl karşılanır?',
        [
          'Büyükşehir belediyesi hiçbir işlem yapamaz, yalnızca Çevre Bakanlığına bildirir.',
          'Büyükşehir belediyesi yıkım işlemini yalnızca kaymakamlık aracılığıyla yaptırabilir.',
          'Büyükşehir belediyesi yalnızca ilçe belediyesine idari para cezası verebilir.',
          'İlçe belediyesine ikinci bir 3 aylık zorunlu ek süre verilmesi gerekir.',
          'Büyükşehir belediyesi, verilen 3 aylık süre içinde giderilmeyen imar aykırılığını kendisi gidermeye (yıkımı bizzat gerçekleştirmeye) yetkilidir ve yapılan harcamalar ilçe belediyesinden tahsil edilir.',
        ],
        4,
        '5216 sayılı Kanun m.11 gereğince büyükşehir belediyesi, denetim sonucunda tespit ettiği imar eksiklik ve aykırılıklarının giderilmesi için ilçe belediyesine 3 ayı geçmemek üzere süre verir; bu süre içinde aykırılık giderilmezse büyükşehir belediyesi aykırılığı kendisi gidermeye yetkilidir ve ilgili masrafı ilçe belediyesinden (genel bütçe payından/alacak yoluyla) tahsil eder.',
        '5216 s. K. m. 11'
      ),
      q(
        12,
        16,
        'Orta',
        '5216 sayılı Kanun m.7’ye göre aşağıdakilerden hangisi büyükşehir belediyesinin değil, büyükşehir ilçe belediyesinin görev alanındadır?',
        [
          'Çevre temizlik ve mahalle içi katı atıkların kaynakta toplanarak aktarma istasyonuna taşınması',
          'Büyükşehir ölçeğinde afet planlaması ve itfaiye teşkilatı işletilmesi',
          'Deniz ve iç sularda toplu taşıma hizmeti verilmesi',
          'Toptancı halleri ve mezbahalar yapılması',
          '1/25.000 ölçekli nazım imar planının hazırlanması',
        ],
        0,
        '5216 sayılı Kanun m.7 uyarınca itfaiye, toplu taşıma, toptancı halleri ve mezbahalar ile 1/5.000–1/25.000 nazım imar planları büyükşehir belediyesine aittir; katı atıkların toplanması ve aktarma istasyonuna taşınması ise ilçe belediyesinin görevidir.',
        '5216 s. K. m. 7'
      ),
      q(
        12,
        17,
        'İleri',
        'Olay: (T) Büyükşehir Belediyesinde büyükşehir belediye zabıtası, ilçe belediyesinin sorumluluğundaki bir ara sokakta faaliyet gösteren sıhhi bir bakkal dükkânının ruhsatını iptal etmiş ve işyerini mühürlemiştir.\n\n5216 sayılı Kanun m.7 ve zabıta görev paylaşımı bakımından bu işlem hakkında ne söylenebilir?',
        [
          'Ara sokaktaki sıhhi işyerlerini ruhsatlandırma ve denetleme yetkisi ilçe belediyesine ait olduğundan, büyükşehir zabıtasının ilçe belediyesi yetki alanındaki işyerinin ruhsatını tek taraflı iptal etmesi yetki yönünden hukuka aykırıdır (ancak büyükşehire ait alanlar veya kanuni istisnalar saklıdır).',
          'Büyükşehir zabıtası ildeki tüm bakkal ve manavları doğrudan kapatabilir.',
          'Ruhsat iptal yetkisi büyükşehir belediye meclisi başkanınındır.',
          'Ara sokaklardaki bakkallara ruhsatı büyükşehir, cezayı ilçe verir.',
          'Zabıta işlemleri hiçbir zaman idari yargı denetimine tabi değildir.',
        ],
        0,
        '5216 sayılı Kanun m.7/3-c uyarınca büyükşehir belediyesinin kendi sorumluluğundaki özel alanlar dışında kalan sıhhi işyerleri ile 2. ve 3. sınıf gayrisıhhi müesseseleri ruhsatlandırmak ve denetlemek büyükşehir ilçe belediyesinin görevidir; bu nedenle ilçe yetki alanındaki bir bakkal dükkânının ruhsatının büyükşehir zabıtasınca tek taraflı iptali yetki yönünden hukuka aykırıdır.',
        '5216 s. K. m. 7/3-c'
      ),
      q(
        12,
        18,
        'İleri',
        'Olay: (U) Büyükşehir Belediyesi, kendi sınırları içindeki bir ilçede bulunan tarihi ve kültürel bir taşınmazı koruma ve bakım amacıyla restore etmek istemektedir; ancak taşınmazın bulunduğu parsel ilçe belediyesinin uygulama imar planı sınırları içindedir.\n\n5216 sayılı Kanun m.7/o uyarınca büyükşehir belediyesinin kültür ve tabiat varlıklarıyla ilgili yetkisi nedir?',
        [
          'Büyükşehir belediyesi yalnızca kendi mülkiyetindeki tarihi eserleri restore edebilir.',
          'Kültür ve tabiat varlıkları ile tarihi dokunun ve kent tarihi bakımından önem taşıyan mekânların korunmasını sağlamak, bu amaçla bakım ve onarımını yapmak (korunması mümkün olmayanları aslına uygun yeniden inşa etmek) büyükşehir belediyesinin görevleri arasındadır.',
          'Tarihi eserlerin bakımı tamamen ilçe belediyesine yasaklanmış, sadece YİKOB’a bırakılmıştır.',
          'Büyükşehir belediyesi bu konuda yalnızca ilçe encümeni izin verirse çalışma yapabilir.',
          'Tarihi dokuyu koruma yetkisi belediyelere değil yalnızca vakıflara aittir.',
        ],
        1,
        '5216 sayılı Kanun m.7/o uyarınca kültür ve tabiat varlıkları ile tarihi dokunun ve kent tarihi bakımından önem taşıyan mekânların ve işlevlerinin korunmasını sağlamak, bu amaçla bakım ve onarımını yapmak, korunması mümkün olmayanları aslına uygun olarak yeniden inşa etmek büyükşehir belediyesinin (ve ilgili hükümler çerçevesinde ilçe belediyelerinin) görev ve yetkileri arasındadır.',
        '5216 s. K. m. 7/o'
      ),
      q(
        12,
        19,
        'İleri',
        'Olay: (V) Büyükşehir Belediyesi sınırları içindeki bir ilçede açık ve kapalı otopark yapılacaktır. İlçe belediyesi, büyükşehir ana bulvarına bitişik olmayan bir mahalle içi arsa üzerinde kendi imkânlarıyla otopark inşa etmek istemektedir.\n\n5216 sayılı Kanun m.7/l ve otopark yetkisi bakımından doğru değerlendirme hangisidir?',
        [
          'Büyükşehir sınırlarında yalnızca büyükşehir belediyesi otopark yapabilir.',
          'Otopark inşası yalnızca özel sektör şirketlerine bırakılmıştır.',
          'Büyükşehir belediyesi ve büyükşehir ilçe belediyeleri kendi görev alanları dâhilinde otopark yapmak, yaptırmak, işletmek veya işlettirmek yetkisine sahiptir; büyükşehir genelinde otopark koordinasyonu ve otopark hesabının yönetimi ise büyükşehir mevzuatına göre yürütülür.',
          'İlçe belediyeleri yalnızca açık otopark yapabilir, kapalı otopark yapamaz.',
          'Otopark yapabilmek için UKOME yerine valilikten inşaat izni alınmalıdır.',
        ],
        2,
        '5216 sayılı Kanun m.7/l ve m.7/3-a uyarınca otopark yapmak, yaptırmak, işletmek ve işlettirmek yetkisi büyükşehir belediyesine olduğu kadar (görev alanı içinde) ilçe belediyelerine de tanınmıştır; ancak Otopark Yönetmeliği gereği toplanan otopark bedellerinin büyükşehir tarafından yönetilmesi ve bölge otoparklarının planlanması büyükşehir koordinasyonundadır.',
        '5216 s. K. m. 7/l, m. 7/3'
      ),
      q(
        12,
        20,
        'İleri',
        '5216 sayılı Kanun m.7 uyarınca büyükşehir belediyesinin **kent bilgi sistemi** ve **coğrafi bilgi sistemi (CBS)** kurma görevinin hukuki durumu aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Bu sistemleri kurma görevi ilçe kaymakamlıklarına aittir.',
          'CBS kurmak tamamen ihtiyari olup kanunda yer almaz.',
          'Coğrafi ve kent bilgi sistemlerini yalnızca Türkiye İstatistik Kurumu kurar.',
          'Büyükşehir belediyesi yalnızca nüfusu 3 milyonu aşarsa CBS kurabilir.',
          'Coğrafi ve kent bilgi sistemlerini kurmak büyükşehir belediyesinin kanuni görevleri arasında açıkça sayılmıştır.',
        ],
        4,
        '5216 sayılı Kanun m.7/h uyarınca coğrafi ve kent bilgi sistemlerini kurmak büyükşehir belediyesinin açık kanuni görevlerinden biridir.',
        '5216 s. K. m. 7/h'
      ),
    ],
  },
];
