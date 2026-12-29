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

export const LAW_3194_P13_16: AnayasaTestPack[] = [
  {
    id: 'kanun-3194-test-13',
    testNumber: 13,
    title: 'Test 13 · İdari Müeyyideler I: Metrekare Tarifeleri, Artırım Oranları ve Arsa Değeri Cezası',
    articleRange: '3194 s. K. m. 42/1–2 (7579 s. K. dahil)',
    focusSummary: '10 iş günü içinde encümen kararı, her sorumluluk için ayrı ayrı ceza, 1.000 TL taban ve YDO artışı, I–V. sınıf metrekare bedelleri ve 7579 yeni grup kuralı, alan hesaplanamayan imalatlarda %20 birim fiyat cezası, 13 artırım oranı (c bendi) ve ç bendi emlak değeri ilavesi ile 1 ay içinde giderim muafiyeti.',
    durationMinutes: 25,
    questions: [
      q(13, 1, 'Temel',
        '3194 sayılı Kanun m.42/1’e göre imar mevzuatına aykırılık teşkil eden fiil ve hallerin tespit edildiği tarihten itibaren kaç iş günü içinde ve hangi organca sorumlular hakkında idari müeyyide uygulanır?',
        [
          '7 iş günü içinde belediye başkanınca',
          '10 iş günü içinde ilgili idare encümenince, üstlenilen her bir sorumluluk için ayrı ayrı',
          '15 gün içinde belediye meclisince tek bir müşterek ceza olarak',
          '30 gün içinde Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğünce',
          '5 iş günü içinde zabıta müdürlüğünce'
        ],
        1,
        'm.42/1 uyarınca imar mevzuatına aykırılık teşkil eden fiil ve hallerin tespit edildiği tarihten itibaren on (10) iş günü içinde ilgili idare encümenince sorumlular hakkında, üstlenilen her bir sorumluluk için ayrı ayrı idari müeyyideler uygulanır.',
        '3194 s. K. m. 42/1'
      ),
      q(13, 2, 'Temel',
        '3194 sayılı Kanun m.42/2’ye göre ruhsat alınmaksızın veya ruhsata/mevzuata aykırı olarak yapılan yapılar ile 27 nci madde koşulları sağlanmadan yapılan yapılarda idari para cezası muhatapları ve asgari ceza tutarı hakkında hangisi doğrudur?',
        [
          'Yalnızca yapı sahibine uygulanır; asgari tutar 500 TL’dir',
          'Yapının sahibine, yapı müteahhidine ve aykırılığı 6 iş günü içinde idareye bildirmeyen ilgili fenni mesullere ayrı ayrı uygulanır; ceza bin Türk lirasından (1.000 TL) az olamaz',
          'Yalnızca müteahhite uygulanır; asgari tutar 2.000 TL’dir',
          'Yapı sahibi ile şantiye şefine yarı yarıya bölüştürülür; alt sınır yoktur',
          'Sadece ruhsatlı yapılarda uygulanır, 27 nci madde yapılarında uygulanmaz'
        ],
        1,
        'm.42/2 giriş cümlesine göre ceza; yapının sahibine, yapı müteahhidine ve aykırılığı 6 iş günü içinde idareye bildirmeyen ilgili fenni mesullere uygulanır ve 1.000 Türk lirasından az olamaz.',
        '3194 s. K. m. 42/2'
      ),
      q(13, 3, 'Orta',
        '3194 sayılı Kanun m.42/2-(a) bendindeki yapı sınıf ve gruplarına göre her bir metrekare aykırılık için öngörülen temel Türk Lirası tarifelerinden hangisi yanlıştır?',
        [
          'I. sınıf A grubu yapılara 3 TL, B grubu yapılara 5 TL',
          'II. sınıf A grubu yapılara 8 TL, B grubu yapılara 11 TL',
          'III. sınıf A grubu yapılara 18 TL, B grubu yapılara 20 TL',
          'IV. sınıf A grubu 23 TL, B grubu 25 TL, C grubu 31 TL',
          'V. sınıf A grubu 35 TL, B grubu 45 TL, C grubu 50 TL, D grubu 60 TL'
        ],
        4,
        'm.42/2-(a)/5’e göre V. sınıf A grubu yapılara 38 TL, B grubuna 46 TL, C grubuna 52 TL, D grubu yapılara 63 TL temel idari para cezası öngörülmüştür.',
        '3194 s. K. m. 42/2-(a)'
      ),
      q(13, 4, 'İleri',
        '7/5/2026 tarihli ve 7579 sayılı Kanunun 14 üncü maddesiyle 3194 sayılı Kanun m.42/2-(a) bendinin sonuna eklenen hükme göre Bakanlıkça yapı sınıflarına yeni bir grup eklenmesi halinde ceza hesabı nasıl yapılır?',
        [
          'Yeni grup için m.42/2-(b) bendindeki %20 birim fiyat yöntemi uygulanır',
          'Eklenen grup için ilgili sınıftaki mevcut en üst grup esas alınarak işlem tesis edilir',
          'Kanun değişikliği yapılana kadar yalnızca 1.000 TL taban ceza uygulanır',
          'İlgili sınıftaki en düşük grubun iki katı esas alınır',
          'Encümen tarafından emsal rayiç bedel takdir edilir'
        ],
        1,
        '7579/14 md. ile eklenen hükme göre Bakanlıkça yapı sınıflarına yeni grup eklenmesi halinde, eklenen grup için ilgili sınıftaki mevcut en üst grup esas alınarak işlem tesis edilir.',
        '3194 s. K. m. 42/2-(a) (7579/14 md.)'
      ),
      q(13, 5, 'Orta',
        '3194 sayılı Kanun m.42/2-(a) bendindeki tutarlar her takvim yılı başından geçerli olmak üzere nasıl güncellenir?',
        [
          'TÜFE’nin yarısı oranında, 100 TL’nin küsuru atılarak',
          '213 sayılı Vergi Usul Kanununun mükerrer 298 inci maddesi uyarınca tespit ve ilan edilen yeniden değerleme oranında, bir Türk Lirasının küsuru da dikkate alınmak suretiyle artırılarak',
          'Belediye meclisinin belirlediği rayiç artış oranında',
          'Yalnızca Cumhurbaşkanı kararıyla beş yılda bir',
          'Memur maaş katsayısına göre'
        ],
        1,
        'm.42/2-(a) uyarınca bu miktarlar her takvim yılı başından geçerli olmak üzere 213 sayılı VUK mükerrer m.298 uyarınca tespit ve ilan edilen yeniden değerleme oranında bir Türk Lirasının küsuru da dikkate alınmak suretiyle artırılarak uygulanır.',
        '3194 s. K. m. 42/2-(a)'
      ),
      q(13, 6, 'Temel',
        '3194 sayılı Kanun m.42/2-(b) bendine göre mevzuata aykırılığı yapı inşaat alanı üzerinden hesaplanması mümkün olmayan, yapının cephelerini ve diğer yapı elemanlarını değiştiren veya yapı malzemesi için öngörülen gereklere aykırı bulunan uygulamalar için nasıl para cezası verilir?',
        [
          'Sabit 2.000 TL idari para cezası',
          'Bakanlıkça yayımlanan ve aykırılığa konu imalatın tespiti tarihinde yürürlükte bulunan birim fiyat listesine göre ilgili idarece belirlenen bedelin %20’si kadar',
          'Arsa emlak vergi değerinin %10’u kadar',
          'Birim fiyat listesi bedelinin tamamı (%100’ü) kadar',
          'Yapı yaklaşık maliyetinin %5’i kadar'
        ],
        1,
        'm.42/2-(b) gereği inşaat alanı üzerinden hesaplanamayan cephe/yapı elemanı/malzeme aykırılıklarında, Bakanlıkça yayımlanan yürürlükteki birim fiyat listesine göre ilgili idarece belirlenen bedelin %20’si kadar idari para cezası verilir.',
        '3194 s. K. m. 42/2-(b)'
      ),
      q(13, 7, 'Orta',
        '3194 sayılı Kanun m.42/2-(c) bendindeki artırım oranlarından hangisi en yüksek artırım oranına sahiptir?',
        [
          'Kamuya veya başkasına ait bir parselde yapılmış olması (%40)',
          'Yapılaşmaya yasaklanmış bir alanda yapılmış olması (%80)',
          'Ruhsatsız olması (%180)',
          'Can ve mal emniyetini tehdit ediyor olması (%100)',
          'Uygulama imar planında Kamu Tesisi Alanı veya Umumi Hizmet Alanında yapılmış olması (%60)'
        ],
        2,
        'm.42/2-(c)/8 bendi uyarınca yapının ruhsatsız olması halinde temel cezanın %180’i oranında artırım uygulanır; bu bentler içindeki en yüksek artırım oranıdır.',
        '3194 s. K. m. 42/2-(c)/8'
      ),
      q(13, 8, 'Orta',
        '3194 sayılı Kanun m.42/2-(c) bendinde yer alan mülkiyet ve alan niteliğine bağlı artırım oranlarından hangisi yanlıştır?',
        [
          'Hisseli parselde diğer maliklerin muvafakati alınmaksızın yapılmış ise cezanın %30’u',
          'Kamuya veya başkasına ait bir parselde yapılmış ise cezanın %40’ı',
          'Uygulama imar planında veya parselasyon planında "Kamu Tesisi Alanı veya Umumi Hizmet Alanı" olarak belirlenmiş alanda yapılmış ise cezanın %60’ı',
          'Uygulama imar planı bulunan bir alanda yapılmış ise cezanın %20’si',
          'Özel kanunlar ile belirlenmiş özel imar rejimine tabi bir alanda yapılmış ise cezanın %75’i'
        ],
        4,
        'm.42/2-(c)/7 bendine göre özel kanunlar ile belirlenmiş özel imar rejimine tabi bir alanda yapılmış ise cezanın %50’si (%75 değil) oranında artırım uygulanır.',
        '3194 s. K. m. 42/2-(c)/1–7'
      ),
      q(13, 9, 'İleri',
        '3194 sayılı Kanun m.42/2-(c) bendindeki ruhsat durumu ve kullanım haline ilişkin artırım oranları bakımından aşağıdaki eşleştirmelerden hangisi doğrudur?',
        [
          'Ruhsatı hükümsüz hale gelmesine rağmen inşaatı sürdürülüyor: %50; yapı kullanma izin belgesi alınmış olmakla birlikte ruhsat alınmaksızın yeni inşai faaliyete konu: %100',
          'Ruhsatı hükümsüz hale gelmesine rağmen sürdürülüyor: %100; iskanlı ama ruhsatsız yeni inşai faaliyet: %50',
          'İnşai faaliyetleri tamamlanmış ve kullanılmıyor: %20; kullanılıyor: %40',
          'Çevre ve görüntü kirliliğine sebebiyet veriyor: %50',
          'Mevcut haliyle veya öngörülen afet tehlikesi karşısında can ve mal emniyetini tehdit ediyor: %80'
        ],
        0,
        'm.42/2-(c) uyarınca ruhsat hükümsüzken sürdürülmesi %50 (c/9), iskanlı ama ruhsatsız yeni inşai faaliyet %100 (c/10), afet/can-mal tehdidi %100 (c/4), bitmiş-kullanılmıyor %10 (c/11), bitmiş-kullanılıyor %20 (c/12), çevre/görüntü kirliliği %20 (c/13) oranında artırılır.',
        '3194 s. K. m. 42/2-(c)/4, 9–13'
      ),
      q(13, 10, 'Orta',
        '3194 sayılı Kanun m.42/2-(c) bendinin son cümlesine göre para cezalarına konu olan alanın hesaplanmasında hangi alan esas alınır?',
        [
          'Parselin toplam yüzölçümü',
          'Aykırılıktan etkilenen alan',
          'Yalnızca yapı taban alanı',
          'Tüm bağımsız bölümlerin brüt alanları toplamı',
          'İmar adasının tamamı'
        ],
        1,
        'm.42/2-(c) son paragrafa göre (a) ve (b) bentlerinde belirtilen şekilde tespit edilen para cezalarının miktarına göre ayrı ayrı hesap edilerek ilave olunur ve para cezalarına konu olan alanın hesaplanmasında aykırılıktan etkilenen alan dikkate alınır.',
        '3194 s. K. m. 42/2-(c)'
      ),
      q(13, 11, 'İleri',
        '3194 sayılı Kanun m.42/2-(ç) bendine (7226 ve 7410 sayılı Kanun değişiklikleri dahil) göre arsa/arazinin emlak vergisine esas asgari metrekare birim değeri üzerinden hesaplanan ilave idari para cezası hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Bu ilave ceza yalnızca fenni mesule kesilir ve hiçbir şartta kaldırılmaz',
          'Aykırılığa konu alan ile bu alanın bulunduğu arsa/arazinin emlak vergisine esas asgari metrekare birim değerinin çarpımı ile bulunan bedel kadar ceza, aykırılıktan sorumlu yapı sahibine ve yapı müteahhidine ayrıca ilave edilir; tebliğden itibaren 1 ay içinde aykırılık giderilip yapı mevzuata uygun hale getirilirse bu ilave ceza tahsil edilmez',
          'İki ay içinde giderilirse tahsil edilmez; müteahhite değil yalnızca şantiye şefine uygulanır',
          'Sadece büyükşehir belediyelerinde uygulanır',
          'Çarpım sonucunun yalnızca %20’si ceza olarak eklenir'
        ],
        1,
        'm.42/2-(ç) uyarınca aykırılığa konu alan × arsa/arazi emlak vergisi asgari m² birim değeri kadar ceza, aykırılıktan sorumlu yapı sahibine ve yapı müteahhidine verilen cezalara ilave edilir; tebliğinden itibaren bir (1) ay içinde aykırılığın giderilmesi ve yapının mevzuata uygun hale getirilmesi halinde tahsil edilmez.',
        '3194 s. K. m. 42/2-(ç) (7226/39, 7410/11 md.)'
      ),
      q(13, 12, 'Orta',
        '3194 sayılı Kanun m.42/2-(c) bendine göre inşai faaliyetleri tamamlanmış olan aykırı bir yapının "kullanılmıyor" olması ile "kullanılıyor" olması hallerindeki artırım oranları sırasıyla yüzde kaçtır?',
        [
          'Kullanılmıyor %5 – Kullanılıyor %15',
          'Kullanılmıyor %10 – Kullanılıyor %20',
          'Kullanılmıyor %15 – Kullanılıyor %30',
          'Kullanılmıyor %20 – Kullanılıyor %40',
          'Kullanılmıyor %0 – Kullanılıyor %50'
        ],
        1,
        'm.42/2-(c)/11 ve 12 bentlerine göre inşai faaliyetleri tamamlanmış ve kullanılmıyor ise cezanın %10’u, tamamlanmış ve kullanılıyor ise cezanın %20’si ilave olunur.',
        '3194 s. K. m. 42/2-(c)/11–12'
      ),
      q(13, 13, 'Orta',
        '3194 sayılı Kanun m.42/2-(c)/6 bendi uyarınca "yapılaşmaya yasaklanmış bir alanda" yapılan aykırı yapı için temel cezaya uygulanacak ilave artırım oranı yüzde kaçtır?',
        [
          '%40',
          '%50',
          '%60',
          '%80',
          '%100'
        ],
        3,
        'm.42/2-(c)/6 bendine göre yapılaşmaya yasaklanmış bir alanda yapılmış ise cezanın %80’i ilave olunur.',
        '3194 s. K. m. 42/2-(c)/6'
      ),
      q(13, 14, 'Orta',
        '3194 sayılı Kanun m.42/2-(ç) bendindeki emlak vergisi değerine dayalı ilave cezanın, yalnızca "aykırılıktan sorumlu olan yapı sahibine ve yapı müteahhidine" uygulanacağı ibaresi hangi kanunla açıklığa kavuşturulmuştur?',
        [
          '7181 sayılı Kanun',
          '7221 sayılı Kanun',
          '7226 sayılı Kanun',
          '7410 sayılı Kanun',
          '7534 sayılı Kanun'
        ],
        3,
        '10/6/2022 tarihli ve 7410 sayılı Kanunun 11 inci maddesiyle m.42/2-(ç)’nin birinci cümlesine "aykırılıktan sorumlu olan yapı sahibine ve yapı müteahhidine" ibaresi eklenerek fenni mesuller bu ilave cezanın dışında bırakılmıştır.',
        '3194 s. K. m. 42/2-(ç) (7410/11 md.)'
      ),
      q(13, 15, 'Orta',
        '3194 sayılı Kanun m.42/2’ye göre bir yapıda hem III. sınıf B grubu nitelikte inşaat alanından hesaplanabilen metrekare aykırılığı hem de cephe malzemesinde m² üzerinden hesaplanamayan aykırılık varsa c bendindeki artırım oranları nasıl uygulanır?',
        [
          'Sadece (a) bendine uygulanır, (b) bendine uygulanmaz',
          '(a) ve (b) bentlerinde belirtilen şekilde tespit edilen para cezalarının miktarına göre ayrı ayrı hesap edilerek ilave olunur',
          'Hangisi yüksekse yalnızca ona bir kez uygulanır',
          'Cezaların ortalaması alınıp yarısı oranında uygulanır',
          'Yalnızca %180 ruhsatsızlık artırımı uygulanır, diğer bentler uygulanmaz'
        ],
        1,
        'm.42/2-(c) son paragrafına göre (c) bendindeki artırımlar, (a) ve (b) bentlerinde belirtilen şekilde tespit edilen para cezalarının miktarına göre ayrı ayrı hesap edilerek ilave olunur.',
        '3194 s. K. m. 42/2-(c)'
      ),
      q(13, 16, 'Temel',
        '3194 sayılı Kanun m.42/2-(c)/13 bendine göre aykırılığa konu yapının "çevre ve görüntü kirliliğine sebebiyet vermesi" halinde uygulanacak artırım oranı yüzde kaçtır?',
        [
          '%10',
          '%20',
          '%30',
          '%40',
          '%50'
        ],
        1,
        'm.42/2-(c)/13 bendine göre çevre ve görüntü kirliliğine sebebiyet veriyor ise cezanın %20’si ilave olunur.',
        '3194 s. K. m. 42/2-(c)/13'
      ),
      q(13, 17, 'İleri',
        'Bir yapıda birden fazla sorumluluk (örneğin yapı sahibi ve yapı müteahhidi sıfatının aynı kişide birleşmesi gibi) üstlenilmiş ise m.42/1 uyarınca idari para cezası nasıl uygulanır?',
        [
          'Tek bir sıfat üzerinden tek ceza verilir, diğer sıfatlar ihmal edilir',
          'Üstlenilen her bir sorumluluk için ayrı ayrı idari müeyyide uygulanır',
          'Yalnızca en ağır sorumluluk cezası %50 artırılarak uygulanır',
          'İki ceza toplanıp yarısı oranında indirim yapılır',
          'Sadece yapı müteahhidi sıfatı dikkate alınır'
        ],
        1,
        'm.42/1 açık hükmüne göre ilgili idare encümenince sorumlular hakkında "üstlenilen her bir sorumluluk için ayrı ayrı olarak" bu maddede belirtilen idari müeyyideler uygulanır.',
        '3194 s. K. m. 42/1'
      ),
      q(13, 18, 'Orta',
        '3194 sayılı Kanun m.42/2-(c)/10 bendi hangi duruma %100 artırım oranı öngörmektedir?',
        [
          'Ruhsatsız olarak tarım arazisine başlanması',
          'Yapı kullanma izin belgesi alınmış olmakla birlikte, ruhsat alınmaksızın yeni inşaî faaliyete konu olması',
          'Ruhsatın 2 yıllık başlama süresini geçirmesi',
          'Kamuya ait bir parselde izinsiz tel örgü çekilmesi',
          'Beş yıllık imar programına alınmayan yerde muvakkat yapı yapılması'
        ],
        1,
        'm.42/2-(c)/10 bendine göre yapı kullanma izin belgesi alınmış olmakla birlikte, ruhsat alınmaksızın yeni inşaî faaliyete konu ise cezanın %100’ü oranında artırım yapılır.',
        '3194 s. K. m. 42/2-(c)/10'
      ),
      q(13, 19, 'Orta',
        '3194 sayılı Kanun m.42/2-(c)/3 bendine göre uygulama imar planında veya parselasyon planında "Kamu Tesisi Alanı veya Umumî Hizmet Alanı" olarak belirlenmiş bir alanda aykırı yapı yapılmış ise temel cezaya yüzde kaç oranında artırım uygulanır?',
        [
          '%30',
          '%40',
          '%50',
          '%60',
          '%80'
        ],
        3,
        'm.42/2-(c)/3 bendine göre bu alanda yapılmış ise cezanın %60’ı ilave olunur.',
        '3194 s. K. m. 42/2-(c)/3'
      ),
      q(13, 20, 'İleri',
        '3194 sayılı Kanun m.42/2’ye göre bir köy yerleşik alanında m.27 koşullarını sağlamadan ruhsatsız yapılan bir yapının aykırılığı 6 iş günü içinde bildirilmezse fenni mesulün durumu ve alt sınır cezası hakkında hangisi doğrudur?',
        [
          '27 nci madde yapılarında fenni mesul bulunmadığından ceza yalnızca muhtara kesilir',
          'Fenni mesuliyeti gerektiren tarım/hayvancılık yapısı veya m.27 aykırılıklarında 6 iş günü içinde bildirmeyen ilgili fenni mesuller de m.42/2 sorumlusu sayılır ve verilecek ceza bin Türk lirasından az olamaz',
          'Sadece uyarı verilir, para cezası uygulanmaz',
          'Asgari ceza 500 TL’dir ve YDO artışı uygulanmaz',
          'Bildirim süresi 15 gündür'
        ],
        1,
        'm.42/2 giriş cümlesi 7221/11 md. ile "...ya da 27 nci madde kapsamında ruhsat alınmadan yapılabilen yapılardan aynı maddede belirtilen koşullar sağlanmadan yapılanların sahibine, yapı müteahhidine ve aykırılığı altı iş günü içinde idareye bildirmeyen ilgili fenni mesullere... bin Türk lirasından az olmamak üzere..." şeklinde düzenlenmiştir.',
        '3194 s. K. m. 42/2'
      ),
    ],
  },
  {
    id: 'kanun-3194-test-14',
    testNumber: 14,
    title: 'Test 14 · İdari Müeyyideler II: Sabit Cezalar, Yetki Belgesi İptali ve Hazır Beton Cezası',
    articleRange: '3194 s. K. m. 42/3–son (7579 s. K. dahil)',
    focusSummary: '2.000/4.000/6.000 TL sabit cezalar (7579 enerji & yangın güvenlik uzmanı dahil), 10.000 TL afet/yangın tehlikesi cezası, m.27 1.000 TL köy yapısı cezası, 1 kat tekrar artırımı, TCK 184 faizsiz iade, mühür bozma istisnası, yetki belgesi 5/10/1/vergi-SGK iptali, sahte belgede 5 yıl belge numarası iptali (7579) ve ruhsatsız/izinsiz yapıya hazır beton arzına 500.000 TL ceza (7579).',
    durationMinutes: 25,
    questions: [
      q(14, 1, 'Temel',
        '3194 sayılı Kanun m.42/3’e göre Kanunun 18, 28, 32, 33, 34, 35, 36, 37, 40 ve 41 inci maddelerinde belirtilen mükellefiyetleri yerine getirmeyen veya bu maddelere aykırı davrananlara ilgisine göre ayrı ayrı uygulanacak temel, çevre/sağlık aykırılığı ve can/mal emniyeti tehdidi cezaları sırasıyla kaçar TL’dir?',
        [
          '1.000 TL – 2.000 TL – 4.000 TL',
          '2.000 TL – 4.000 TL – 6.000 TL',
          '2.500 TL – 5.000 TL – 10.000 TL',
          '3.000 TL – 6.000 TL – 9.000 TL',
          '5.000 TL – 10.000 TL – 15.000 TL'
        ],
        1,
        'm.42/3 gereği bu maddelerdeki mükellefiyetlere aykırı davrananlara ilgisine göre ayrı ayrı 2.000 TL, fiillerin çevre ve sağlık şartlarına aykırı olması halinde 4.000 TL, can ve mal emniyetini tehdit etmesi halinde 6.000 TL idari para cezası verilir.',
        '3194 s. K. m. 42/3'
      ),
      q(14, 2, 'İleri',
        '7/5/2026 tarihli ve 7579 sayılı Kanunun 14 üncü maddesiyle 3194 sayılı Kanun m.42/3’te sayılan idari para cezası muhatapları arasına hangi iki uzman grubu eklenmiştir?',
        [
          'Şehir plancıları ve tapu fen memurları',
          'Enerji kimlik belgesi uzmanına ve yangın güvenlik uzmanına',
          'Çevre görevlileri ve iş güvenliği uzmanlarına',
          'Akustik proje müellifleri ve yapı denetçilerine',
          'Harita teknikerleri ve değerleme uzmanlarına'
        ],
        1,
        '7579/14 md. ile m.42/3’te yer alan "ve şantiye şefine," ibaresi ", şantiye şefine, enerji kimlik belgesi uzmanına ve yangın güvenlik uzmanına," şeklinde değiştirilmiştir.',
        '3194 s. K. m. 42/3 (7579/14 md.)'
      ),
      q(14, 3, 'İleri',
        '3194 sayılı Kanun m.42/4’e (7579/14 md. değişikliği dahil) göre yapıldığı tarih itibarıyla plana ve mevzuata uygun olmakla beraber, mevcut haliyle veya öngörülen bir afet veya yangın tehlikesi karşısında can ve mal emniyetini tehdit ettiği tespit olunan yapılarda yazılı ikaza rağmen sürede eksiklikleri gidermeyen, takviyede bulunmayan veya m.39 uyarınca yıkmayan yapı sahibine ne kadar idari para cezası verilir?',
        [
          '4.000 Türk Lirası',
          '6.000 Türk Lirası',
          '10.000 Türk Lirası',
          '50.000 Türk Lirası',
          '500.000 Türk Lirası'
        ],
        2,
        'm.42/4 (7579/14 ile "veya yangın" ve "eksiklikleri gidermeyen," ibareleri eklendi) uyarınca ilgili idarenin yazılı ikazına rağmen idarece tanınan süre içinde eksiklikleri gidermeyen, takviyede bulunmayan veya m.39 uyarınca yıkmayan yapı sahibine 10.000 Türk Lirası idari para cezası verilir.',
        '3194 s. K. m. 42/4 (7579/14 md.)'
      ),
      q(14, 4, 'Orta',
        '3194 sayılı Kanun m.42/5’e göre 27 nci maddeye göre belirlenmiş köy yerleşik alanı ve civarı sınırları içinde köyün nüfusuna kayıtlı olan ve köyde sürekli oturanlar tarafından, projeleri fen, sanat ve sağlık şartlarına uygun olmasına rağmen valilik onayı alınmadan ve muhtarlığa bildirim yapılmadan konut ve zatî maksatlı tarım ve hayvancılık yapısı inşa edilmesi halinde yapı sahibine verilecek ceza nedir?',
        [
          '500 TL idari para cezası',
          '1.000 TL idari para cezası',
          '2.000 TL idari para cezası',
          'İkinci fıkraya göre hesaplanan cezanın beşte biri',
          'Ceza verilmez, yalnızca 1 ay içinde bildirim istenir'
        ],
        1,
        'm.42/5’e (7221/11 md. değişikliği) göre söz konusu şartlarla valilik onayı alınmadan ve muhtarlığa bildirim yapılmadan konut ve zati maksatlı tarım ve hayvancılık yapısı inşa edilmesi halinde yapı sahibine bin (1.000) Türk Lirası idari para cezası verilir; diğer aykırılıklarda ve ruhsata tabi tarım-hayvancılık yapılarında ise 1.000 TL’den az olmamak üzere 2. fıkra toplam cezası uygulanır.',
        '3194 s. K. m. 42/5'
      ),
      q(14, 5, 'İleri',
        '7/5/2026 tarihli ve 7579 sayılı Kanunun 14 üncü maddesiyle değiştirilen 3194 sayılı Kanun m.42/6’ya göre yukarıdaki fıkralarda belirtilen fiil ve hallerin hangi süreçler içinde tekrarı halinde idari para cezaları bir kat artırılarak uygulanır?',
        [
          'Yalnızca yapının inşa edilmesi süreci içinde',
          'Yapının inşa edilmesi veya yangın güvenliği açısından kullanım süreci içinde tekrarı halinde',
          'Ruhsat tarihinden sonraki 1 yıl içinde',
          'Yapı kullanma izni alındıktan sonraki 10 yıl içinde',
          'Sadece yıkım kararının tebliğinden sonraki 30 gün içinde'
        ],
        1,
        '7579/14 md. ile m.42/6’ya "yapının inşa edilmesi" ibaresinden sonra gelmek üzere "veya yangın güvenliği açısından kullanım" ibaresi eklenmiştir; bu süreçlerde tekrarda idari para cezaları bir kat artırılarak uygulanır.',
        '3194 s. K. m. 42/6 (7579/14 md.)'
      ),
      q(14, 6, 'Temel',
        '3194 sayılı Kanun m.42/7’ye göre tahsil olunan idari para cezaları, aynı fiil nedeniyle 5237 sayılı Türk Ceza Kanununun 184 üncü maddesine (imar kirliliğine neden olma) göre mahkûm olanlara nasıl iade edilir?',
        [
          'Yasal faiziyle birlikte iade edilir',
          'Faizsiz olarak iade edilir',
          'Yalnızca %50’si iade edilir',
          'İade edilmez, yargı giderine mahsup edilir',
          'Vergi borçlarına takas edilir, nakden iade edilmez'
        ],
        1,
        'm.42/7 açık hükmü uyarınca tahsil olunan idari para cezaları, aynı fiil nedeniyle 5237 sayılı TCK’nın 184 üncü maddesine göre mahkûm olanlara faizsiz olarak iade edilir.',
        '3194 s. K. m. 42/7'
      ),
      q(14, 7, 'Temel',
        '3194 sayılı Kanun m.42/8’e göre mühürlenmiş bir yapının bu Kanuna, plana, ruhsata ve ruhsat eki etüt ve projelere uygun hale getirilmesi için hangi şartla yapılan iş ve işlemler mühür bozma suçu teşkil etmez?',
        [
          'Müteahhidin noterden taahhütname vermesiyle',
          'İdarenin yazılı izni dahilinde yapılan iş ve işlemler',
          'Muhtarın sözlü izniyle yapılan iş ve işlemler',
          'Fenni mesulün şantiye defterine şerh düşmesiyle',
          'Yapı sahibinin savcılığa bilgi dilekçesi vermesiyle'
        ],
        1,
        'm.42/8 uyarınca yapının bu Kanuna, ilgili diğer mevzuata, plana, ruhsata, ruhsat eki etüt ve projelere uygun hale getirilmesi için idarenin yazılı izni dahilinde yapılan iş ve işlemler mühür bozma suçu teşkil etmez.',
        '3194 s. K. m. 42/8'
      ),
      q(14, 8, 'Orta',
        '3194 sayılı Kanun m.42/9’a göre müelliflerin, fenni mesul mimar ve mühendislerin, yapı müteahhitlerinin ve şantiye şefi mimar ve mühendislerin imar mevzuatına aykırı fiillerinden dolayı verilen cezaları ve kesinleşmiş mahkeme kararları nerelere bildirilir ve bu kişiler ceza süresi içinde ne yapamazlar?',
        [
          'Yalnızca vergi dairesine bildirilir; başka ilçede iş üstlenebilirler',
          'Üyesi bulundukları meslek odasına ve Bakanlığa ilgili idarece bildirilir; bu kişiler verilen ceza süresi içinde yeni bir iş üstlenemez',
          'Sadece valiliğe bildirilir; mevcut işleri de derhal durdurulur',
          'Ticaret siciline bildirilir; ceza süresince meslekten tamamen ihraç edilirler',
          'Yalnızca ilgili belediyenin arşivinde saklanır'
        ],
        1,
        'm.42/9’a göre verilen cezalar ve haklarındaki kesinleşmiş mahkeme kararları kendi kayıtlarına işlenmek ve cezai işlem yapılmak üzere üyesi bulundukları meslek odasına ve Bakanlığa ilgili idarece bildirilir; bu kişiler verilen ceza süresi içinde yeni bir iş üstlenemez.',
        '3194 s. K. m. 42/9'
      ),
      q(14, 9, 'Orta',
        '3194 sayılı Kanun m.42/10’a göre yapı müteahhidinin yetki belgesinin iptal sürelerine ilişkin aşağıdaki eşleştirmelerden hangisi yanlıştır?',
        [
          'Yapım işinin ruhsata ve projelere aykırı gerçekleştirilmesi ve m.32 süresinde giderilmemesi halinde: 5 yıl',
          'Yapım işinde ruhsat eki etüt ve projelere aykırı imalatın can ve mal güvenliğini tehdit etmesi halinde: 10 yıl',
          'Bakanlıkça olumsuz kayıt değerlendirmesi yapılan hallerde: 1 yıl',
          'Yapım işlerinden doğan vergi ve sigorta primi borçlarını ödememesi halinde: bir yıldan az olmamak üzere sorumluluklarını yerine getirinceye kadar',
          'Yapım işinin m.32 süresinde giderilmemesi halinde yetki belgesi: 2 yıl iptal edilir'
        ],
        4,
        'm.42/10’a göre m.32 süresinde aykırılığın giderilmemesi halinde 5 yıl (a), can ve mal güvenliğini tehdit halinde 10 yıl (b), olumsuz kayıt değerlendirmesinde 1 yıl (c) ve vergi/SGK borçlarını ödememede 1 yıldan az olmamak üzere sorumluluk yerine getirilene kadar yetki belgesi iptal edilir.',
        '3194 s. K. m. 42/10'
      ),
      q(14, 10, 'İleri',
        '7/5/2026 tarihli ve 7579 sayılı Kanunun 14 üncü maddesiyle 3194 sayılı Kanun m.42/10’da yapılan değişiklikle, yetki belgeli yapı müteahhidi olmaksızın ya da sahte veya gerçeğe aykırı belge kullanılarak temin edilen müteahhitlik sınıflandırma belgesi ile başlanılan yapı hakkında uygulanacak yaptırım aşağıdakilerden hangisidir?',
        [
          'Yalnızca müteahhite 10.000 TL para cezası kesilir ve inşaata devam edilir',
          'Yapının ruhsatı iptal edilir, yapı mühürlenir ve beş yıl süre ile belge numarası iptal edilir',
          'Ruhsat askıya alınır ve belge numarası 1 yıl süreyle dondurulur',
          'Sadece yapı mühürlenir, ruhsat iptal edilmez ve belge numarası geçerliliğini korur',
          'Yapı sahibine 3 ay içinde yeni müteahhit bulma hakkı verilir, belge numarasına dokunulmaz'
        ],
        1,
        'm.42/10 son cümleye 7579/14 md. ile "ya da sahte veya gerçeğe aykırı belge kullanılarak temin edilen müteahhitlik sınıflandırma belgesi ile" ve "ve beş yıl süre ile belge numarası iptal edilir" ibareleri eklenmiştir; dolayısıyla ruhsat iptal edilir, yapı mühürlenir ve 5 yıl süre ile belge numarası iptal edilir.',
        '3194 s. K. m. 42/10 (7579/14 md.)'
      ),
      q(14, 11, 'İleri',
        '7/5/2026 tarihli ve 7579 sayılı Kanunun 14 üncü maddesiyle 3194 sayılı Kanun m.42’nin sonuna eklenen fıkraya göre ruhsata tabi olup ruhsat alınmaksızın veya 27 nci madde kapsamında izin alınmaksızın yapılacak yapılarda kullanılmak amacıyla hazır betonu piyasaya arz eden ya da piyasada bulunduran kişiler hakkında uygulanacak yaptırım nedir?',
        [
          'İlgili idare tarafından 50.000 Türk lirası idari para cezası',
          'İlgili idare tarafından 100.000 Türk lirası idari para cezası',
          'İlgili idare tarafından 250.000 Türk lirası idari para cezası',
          'İlgili idare tarafından 500.000 (beşyüzbin) Türk lirası idari para cezası',
          'Bakanlıkça beton santralinin 6 ay süreyle kapatılması'
        ],
        3,
        '7579/14 md. ile eklenen fıkra uyarınca ruhsata tabi olup ruhsat alınmaksızın veya 27 nci madde kapsamında izin alınmaksızın yapılacak yapılarda kullanılmak amacıyla hazır betonu piyasaya arz eden ya da piyasada bulunduran kişiler ilgili idare tarafından beşyüzbin (500.000) Türk lirası idari para cezası ile cezalandırılır.',
        '3194 s. K. m. 42/11 (7579/14 md.)'
      ),
      q(14, 12, 'Orta',
        '3194 sayılı Kanun m.42/10’a göre yetki belgesi iptal edilen yapı müteahhidinin mevcut işleri ve yeni iş üstlenme yasağı konusundaki hukuki durumu nasıldır?',
        [
          'Hem yeni iş üstlenemez hem de mevcut işlerini derhal başkasına devretmek zorundadır',
          'Yeni yetki belgesi düzenleninceye kadar yeni iş üstlenemez, ancak mevcut işlerini tamamlar',
          'Sadece kendi adına yaptığı işleri tamamlar, taahhüt işlerini bırakır',
          'İptal kararından itibaren 6 ay daha yeni iş üstlenebilir',
          'Yalnızca kamu ihalelerine giremez, özel sektör işlerini alabilir'
        ],
        1,
        'm.42/10 uyarınca yetki belgesi iptal edilen yapı müteahhidi yeni yetki belgesi düzenleninceye kadar yeni iş üstlenemez, ancak mevcut işlerini tamamlar.',
        '3194 s. K. m. 42/10'
      ),
      q(14, 13, 'Orta',
        '7579 sayılı Kanunun 14 üncü maddesiyle 3194 sayılı Kanun m.42/10’da yapılan bir diğer değişiklikle, yapı müteahhidinin yapım işlerinden doğan vergi ve sigorta primi borçlarını ödememesi halinde yetki belgesini iptal etme yetkisi Bakanlık yanında hangi idareye de tanınmıştır?',
        [
          'Hazine ve Maliye Bakanlığı taşra teşkilatına',
          'Bakanlıkça yetkilendirilmiş idareye',
          'Ticaret ve Sanayi Odalarına',
          'Sosyal Güvenlik Kurumu il müdürlüklerine',
          'Türkiye Müteahhitler Birliğine'
        ],
        1,
        '7579/14 md. ile m.42/10’da "Bakanlıkça" ibaresinden sonra gelmek üzere "veya Bakanlıkça yetkilendirilmiş idare tarafından" ibaresi eklenmiştir (aynı değişiklikle "ve diğer sorumluluklarını yerine getirmemesi hallerinde" ibaresi "halinde" şeklinde sadeleştirilmiştir).',
        '3194 s. K. m. 42/10 (7579/14 md.)'
      ),
      q(14, 14, 'Orta',
        '3194 sayılı Kanun m.42/3 uyarınca 18, 28, 32, 33, 34, 35, 36, 37, 40 ve 41 inci maddelerdeki mükellefiyetlere aykırı davranılması halinde, 2.000 TL’lik ceza uygulanabilecek sorumlular arasında aşağıdakilerden hangisi yoktur?',
        [
          'Yapı veya parsel sahibi',
          'Harita, plan, etüt ve proje müellifleri ve gözetmenleri',
          'Fenni mesuller, yapı müteahhidi ve şantiye şefi',
          'Enerji kimlik belgesi uzmanı ve yangın güvenlik uzmanı',
          'Belediye encümeni üyeleri ve imar müdürlüğü memurları'
        ],
        4,
        'm.42/3 sorumluları yapı/parsel sahibi, harita/plan/etüt/proje müellifleri ve gözetmenleri, fenni mesuller, yapı müteahhidi, şantiye şefi, enerji kimlik belgesi uzmanı ve yangın güvenlik uzmanı olarak sayılmıştır; idare personeli bu kapsamda değildir.',
        '3194 s. K. m. 42/3'
      ),
      q(14, 15, 'İleri',
        '3194 sayılı Kanun m.42/3’te 14/2/2020 tarihli ve 7221 sayılı Kanunun 11 inci maddesiyle yapılan eklemeyle "müelliflerine" ibaresinden sonra ceza kapsamına alınan aktörler kimlerdir?',
        [
          'Müteahhit taşeronları',
          'Gözetmenler ("ve gözetmenlerine")',
          'Gayrimenkul değerleme uzmanları',
          'Yapı kooperatif başkanları',
          'Emlak komisyoncuları'
        ],
        1,
        '7221/11 md. ile m.42/3’te "müelliflerine" ibaresinden sonra gelmek üzere "ve gözetmenlerine" ibaresi eklenmiştir (m.28/2’deki ileri tasarım yöntemlerinde gözetim yapan uzman mühendislere paralel olarak).',
        '3194 s. K. m. 42/3 (7221/11 md.)'
      ),
      q(14, 16, 'Orta',
        '3194 sayılı Kanun m.42/5’e göre 27 nci madde kapsamında ruhsata tabi olmayan bir köy yapısında valilik onayı ve muhtarlık bildirimi olmaması dışındaki diğer aykırılıklar ile ruhsata tabi tarım ve hayvancılık yapılarındaki aykırılıklar için nasıl ceza uygulanır?',
        [
          'Sabit 1.000 TL uygulanır',
          'Bin Türk lirasından az olmamak üzere, ikinci fıkraya göre hesaplanan toplam ceza miktarı uygulanır',
          'İkinci fıkraya göre hesaplanan cezanın beşte biri uygulanır',
          'Yalnızca 2.000 TL sabit ceza uygulanır',
          'Üçüncü fıkradaki 4.000 TL ceza uygulanır'
        ],
        1,
        'm.42/5 ikinci cümleye (7221/11 md. değişikliği) göre bu yapılardaki diğer aykırılıklar ve ruhsata tabi tarım ve hayvancılık maksatlı yapılardaki aykırılıklar için verilecek idari para cezası, bin Türk lirasından az olmamak üzere ikinci fıkraya göre hesaplanan toplam ceza miktarı olarak uygulanır.',
        '3194 s. K. m. 42/5'
      ),
      q(14, 17, 'Orta',
        '3194 sayılı Kanun m.42 kapsamında verilen idari para cezalarında 28 inci maddenin 12 nci fıkrası ile bağlantılı olarak 7579 sayılı Kanunun 14 üncü maddesiyle hem muhatap kapsamına alınan hem de tekrar halinde bir kat artırım hükmüyle ilişkilendirilen alan aşağıdakilerden hangisidir?',
        [
          'Sığınak ve otopark kullanımı',
          'Yangın güvenliği ve yangın güvenlik uzmanlığı',
          'Asansör bakım ve onarımı',
          'Reklam panoları ve tabela düzeni',
          'Kırsal alanlardaki seraların ısıtma sistemleri'
        ],
        1,
        '7579 sayılı Kanunla m.42/3’e yangın güvenlik uzmanı (ve enerji kimlik belgesi uzmanı), m.42/4’e yangın tehlikesi ve eksiklikleri gidermeme hali, m.42/6’ya "yangın güvenliği açısından kullanım" sürecinde tekrar halinde 1 kat artırım hükmü eklenmiştir.',
        '3194 s. K. m. 42/3, 4, 6 (7579/14 md.)'
      ),
      q(14, 18, 'İleri',
        '3194 sayılı Kanun m.42/11 (7579/14 md.) uyarınca ruhsatsız veya m.27 izinsiz yapılarda kullanılmak amacıyla hazır betonu piyasaya arz eden ya da piyasada bulunduran kişilere 500.000 TL idari para cezasını hangi merci verir?',
        [
          'Ticaret Bakanlığı Piyasa Gözetimi ve Denetimi Genel Müdürlüğü',
          'İlgili idare (belediye ve mücavir alan içinde belediye, dışında valilik)',
          'Çevre, Şehircilik ve İklim Değişikliği Bakanı bizzat',
          'Cumhuriyet savcılığı',
          'İl özel idaresi genel sekreteri tek başına'
        ],
        1,
        'm.42/11 (7579/14 md.) gereğince söz konusu fiilleri işleyen kişiler "ilgili idare tarafından" beşyüzbin Türk lirası idari para cezası ile cezalandırılır.',
        '3194 s. K. m. 42/11 (7579/14 md.)'
      ),
      q(14, 19, 'Orta',
        '3194 sayılı Kanun m.42’ye göre TCK 184 kapsamında mahkûmiyet halinde tahsil edilen idari para cezalarının faizsiz iade edilmesi kuralı hangi hukuki ilkenin bir görünümüdür?',
        [
          'Kazanılmış hakların korunması ilkesi',
          'Aynı fiilden dolayı çifte cezalandırmayı önleme (ne bis in idem / idari ve adli cezanın içtimaı sınırı)',
          'Yetki paralelliği ilkesi',
          'Ölçüsüzlük karinesi',
          'İdarenin kanuniliği ilkesi'
        ],
        1,
        'Aynı fiil nedeniyle TCK m.184 (imar kirliliğine neden olma suçu) uyarınca adli mahkûmiyet verilmesi halinde idari para cezasının faizsiz iadesi, aynı fiilden dolayı mükerrer cezalandırmayı önlemeye yönelik düzenlemedir.',
        '3194 s. K. m. 42/7'
      ),
      q(14, 20, 'Temel',
        '3194 sayılı Kanun m.42/10’a göre yapı müteahhidinin yapım işinde ruhsat eki etüt ve projelere aykırı olarak gerçekleştirdiği imalatın can ve mal güvenliğini tehdit etmesi halinde yetki belgesi Bakanlıkça kaç yıl süreyle iptal edilir?',
        [
          '1 yıl',
          '3 yıl',
          '5 yıl',
          '10 yıl',
          'Süresiz olarak'
        ],
        3,
        'm.42/10-(b) bendine göre yapım işinde ruhsat eki etüt ve projelere aykırı olarak gerçekleştirilen imalatın can ve mal güvenliğini tehdit etmesi halinde yetki belgesi on (10) yıl süreyle Bakanlıkça iptal edilir.',
        '3194 s. K. m. 42/10-(b)'
      ),
    ],
  },
  {
    id: 'kanun-3194-test-15',
    testNumber: 15,
    title: 'Test 15 · Mülga Hükümler, Yönetmelikler, Mücavir Alan ve Boğaziçi Yetki Paylaşımı',
    articleRange: '3194 s. K. m. 43–48 (7579 s. K. dahil)',
    focusSummary: 'm.43 yürürlükten kaldırılan kanunlar (6785, 141, 1351, 3196, 710), m.44 yönetmelik konuları ile 7579/2026 k ve l bentleri, m.44/II fen adamları ortak yönetmeliği (Bakanlık + MEB), m.45 mücavir alan (bitişiklik gerekmemesi, köy ihtiva edebilmesi, Bakanlığın resen yetkisi) ve m.46 Boğaziçi İBB–İlçe Belediyesi yetki dağılımı.',
    durationMinutes: 25,
    questions: [
      q(15, 1, 'Temel',
        '3194 sayılı Kanun m.43 ile yürürlükten kaldırılan kanunlar arasında aşağıdakilerden hangisi yer almaz?',
        [
          '9/7/1956 tarih ve 6785 sayılı İmar Kanunu ve 1605 sayılı Kanun',
          '11 Ocak 1963 tarih ve 141 sayılı Bursa Merkez İlçesindeki Gedik ve Zeminlerin Tasfiyesine Dair Kanun',
          '28/5/1928 tarih ve 1351 sayılı Kanun',
          '3/6/1937 tarih ve 3196 sayılı Kanun ile 18/1/1966 tarih ve 710 sayılı Kanun',
          '18/11/1983 tarih ve 2960 sayılı Boğaziçi Kanunu’nun tamamı'
        ],
        4,
        'm.43 ile 6785 (+1605), 141, 1351, 3196 ve 710 sayılı Kanunlar yürürlükten kaldırılmıştır; 2960 sayılı Boğaziçi Kanunu yürürlükten kaldırılmamış, m.4 ve m.46–48 ile kısmi uyum/yetki düzenlemesi yapılmıştır.',
        '3194 s. K. m. 43'
      ),
      q(15, 2, 'Orta',
        '3194 sayılı Kanun m.44/I-(e) bendinde sayılan müteahhit yetki belgelendirmesi, şantiye şefi, fen adamları ve yetki belgeli ustalara ilişkin yönetmelik Bakanlıkça çıkarılırken aşağıdaki kurum/kuruluşlardan hangisinin görüşünün alınması sayılmamıştır?',
        [
          'Milli Eğitim Bakanlığı ve Çalışma ve Sosyal Güvenlik Bakanlığı',
          'Mesleki Yeterlilik Kurumu',
          'Türkiye Odalar ve Borsalar Birliği ve Türkiye Esnaf ve Sanatkarlar Konfederasyonu',
          'Türk Mühendis ve Mimar Odaları Birliği',
          'Danıştay Birinci Dairesi'
        ],
        4,
        'm.44/I-(e) bendinde MEB, ÇSGB, MYK, TOBB, TESK ve TMMOB’un görüşlerinin alınacağı sayılmış; Danıştay sayılmamıştır.',
        '3194 s. K. m. 44/I-(e)'
      ),
      q(15, 3, 'İleri',
        '7/5/2026 tarihli ve 7579 sayılı Kanunun 15 inci maddesiyle 3194 sayılı Kanun m.44/I’e eklenen (k) bendi Bakanlıkça çıkarılacak yönetmelikte hangi alanın usul ve esaslarının düzenlenmesini öngörmektedir?',
        [
          'Kentsel tasarım yarışmalarının bütçelendirilmesi',
          'Yangın güvenliğine yönelik periyodik kontroller, kontrole tabi yapılar ve kontrollerin süresi, alınacak ücretler, yangın güvenlik uzmanlarının nitelikleri, görev ve sorumlulukları',
          'Belediye imar harçlarının yıllık artış katsayıları',
          'Köy tasarım rehberlerinin ihale usulleri',
          'Yapı kooperatiflerinin tasfiye şartları'
        ],
        1,
        '7579/15 md. ile eklenen m.44/I-(k) bendi; yangın güvenliğine yönelik periyodik kontroller, kontrole tabi yapılar ve kontrollerin süresi, alınacak ücretler, yangın güvenlik uzmanlarının nitelikleri, görev ve sorumluluklarına ilişkin usul ve esasların Bakanlık yönetmeliğiyle belirlenmesini öngörür.',
        '3194 s. K. m. 44/I-(k) (7579/15 md.)'
      ),
      q(15, 4, 'İleri',
        '7/5/2026 tarihli ve 7579 sayılı Kanunun 15 inci maddesiyle 3194 sayılı Kanun m.44/I’e eklenen (l) bendi kapsamında çıkarılacak yönetmelikte hangi özel çalışma konularına ilişkin mimarlık ve mühendislik uzmanlarının nitelik ve belgelendirilmesi düzenlenir?',
        [
          'Yalnızca tarihi eser restorasyonu ve arkeolojik kazılar',
          'Özellik arz eden yapıların tasarımı ile yapılarda sürdürülebilirliğin sağlanması, enerji verimliliği, yangından ve gürültüden korunma gibi özel çalışma konuları',
          'Sadece kara yolu tünel ve köprü inşaatları',
          'Yalnızca nükleer enerji santralleri',
          'Sadece kıyı dolgu ve liman projeleri'
        ],
        1,
        '7579/15 md. ile eklenen m.44/I-(l) bendi; özellik arz eden yapıların tasarımı ile yapılarda sürdürülebilirliğin sağlanması, enerji verimliliği, yangından ve gürültüden korunma gibi özel çalışma konularına ilişkin mimarlık ve mühendislik hizmetlerini yürütecek uzmanların nitelikleri ve belgelendirilmesine ilişkin usul ve esasları düzenler.',
        '3194 s. K. m. 44/I-(l) (7579/15 md.)'
      ),
      q(15, 5, 'Orta',
        '3194 sayılı Kanun m.44/II’ye göre m.38’de sayılan mühendisler, mimarlar ve şehir plancıları dışında kalan fen adamlarının görev, yetki ve sorumluluklarına ilişkin yönetmelik hangi kurumlar tarafından birlikte çıkarılır ve kimlerin görüşü alınır?',
        [
          'Yalnızca Bakanlıkça çıkarılır; belediyelerin görüşü alınır',
          'İlgili Bakanlıklar ile T.M.M.O.B. ve Yüksek Öğrenim Kurumunun görüşleri alınarak Bakanlık ve Milli Eğitim Bakanlığınca birlikte çıkarılır',
          'İçişleri Bakanlığı ile ÇSGB tarafından TESK görüşüyle çıkarılır',
          'Cumhurbaşkanlığı Strateji ve Bütçe Başkanlığınca çıkarılır',
          'Sanayi ve Teknoloji Bakanlığı ile MYK tarafından çıkarılır'
        ],
        1,
        'm.44/II’ye göre fen adamlarının görev, yetki ve sorumlulukları, ilgili Bakanlıklar ile T.M.M.O.B. ve Yüksek Öğrenim Kurumunun görüşleri alınarak Bakanlık ve Milli Eğitim Bakanlığınca birlikte çıkarılacak yönetmelik ile tespit edilir.',
        '3194 s. K. m. 44/II'
      ),
      q(15, 6, 'Temel',
        '3194 sayılı Kanun m.44/III’e göre otopark ayrılması gereken bina ve tesislerin neler olduğu, otopark ihtiyacının miktar, ölçü ve diğer şartları ile bu ihtiyacın nasıl tespit olunup giderileceği hangi düzenlemeyle tespit edilir?',
        [
          'Belediye meclislerinin çıkaracağı yerel tarifelerle',
          'Bakanlıkça çıkarılacak yönetmelikte',
          'Karayolları Trafik Kanununa ekli cetvelle',
          'İl trafik komisyonu genelgeleriyle',
          'Cumhurbaşkanı yardımcısı talimatıyla'
        ],
        1,
        'm.44/III uyarınca otopark ayrılması gereken bina ve tesisler ile miktar, ölçü ve diğer şartlar ve ihtiyacın tespit/giderilme usulü Bakanlıkça çıkarılacak yönetmelikte tespit edilir.',
        '3194 s. K. m. 44/III'
      ),
      q(15, 7, 'Temel',
        '3194 sayılı Kanun m.45/1’e göre mücavir alan sınırlarının onaylanma usulü hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Belediye meclisi kararıyla doğrudan kesinleşir, Bakanlık onayı gerekmez',
          'Belediye meclisi ve il idare kurulu kararına dayanarak vilayetlerce Bakanlığa gönderilir; Bakanlık bunları inceleyerek aynen veya değiştirerek tasdik etmeye veya değiştirilmek üzere iadeye yetkilidir',
          'İl genel meclisinin teklifi üzerine İçişleri Bakanlığınca onaylanır',
          'Kaymakam onayıyla kesinleşir ve tapu müdürlüğüne bildirilir',
          'Bölge idare mahkemesinin uygunluk görüşü üzerine vali tarafından onaylanır'
        ],
        1,
        'm.45/1 uyarınca mücavir alan sınırları belediye meclisi ve il idare kurulu kararına dayanarak vilayetlerce Bakanlığa gönderilir; Bakanlık bunları inceleyerek aynen veya değiştirerek tasdik etmeye veya değiştirilmek üzere iadeye yetkilidir.',
        '3194 s. K. m. 45/1'
      ),
      q(15, 8, 'Temel',
        '3194 sayılı Kanun m.45/2’ye göre mücavir alanların sınır özellikleri, köyleri kapsayıp kapsayamayacağı ve Bakanlığın resen yetkisi bakımından aşağıdakilerden hangisi yanlıştır?',
        [
          'Mücavir alanın ilgili belediye sınırına bitişik olması gerekmez',
          'Mücavir alanlar köyleri de ihtiva edebilir',
          'Mücavir alandan çıkarılma da alma usulüne tabidir',
          'Bakanlık gerekli gördüğü hallerde mücavir alana alma ve çıkarma hususunda resen karar verebilir',
          'Mücavir alanların mutlaka belediye mücavir sınırı ile kesintisiz fiziksel bitişikliği olması zorunludur'
        ],
        4,
        'm.45/2 açıkça "Mücavir alanın ilgili belediye sınırına bitişik olması gerekmez. Ayrıca, bu alanlar köyleri de ihtiva edebilir. Mücavir alandan çıkarılma da aynı usule tabidir. Bakanlık gerekli gördüğü hallerde mücavir alana alma ve çıkarma hususunda resen karar verebilir." hükmünü taşır.',
        '3194 s. K. m. 45/2'
      ),
      q(15, 9, 'Temel',
        '3194 sayılı Kanun m.46’ya göre 2960 sayılı Boğaziçi Kanunu alanında yürütülen görev ve sorumlulukların İstanbul Büyükşehir Belediye Başkanlığı ile ilgili İlçe Belediye Başkanlıkları arasındaki paylaşımı nasıldır?',
        [
          'Tamamı İstanbul Büyükşehir Belediye Başkanlığına aittir',
          'Boğaziçi Sahil Şeridi ve Öngörünüm bölgelerindeki uygulamalar İstanbul Büyükşehir Belediye Başkanlığınca; gerigörünüm ve etkilenme bölgelerindeki uygulamalar ilgili İlçe Belediye Başkanlıklarınca yapılır',
          'Sahil Şeridi ilçe belediyesine, gerigörünüm ve etkilenme bölgeleri İBB’ye aittir',
          'Öngörünüm ve gerigörünüm bölgeleri İBB’ye, sahil şeridi ÇŞİB’e aittir',
          'Dört bölgenin tamamında uygulamalar ortak encümen tarafından yürütülür'
        ],
        1,
        'm.46 uyarınca "Boğaziçi Sahil Şeridi" ve "Öngörünüm" bölgelerindeki uygulamalar İstanbul Büyükşehir Belediye Başkanlığınca, "gerigörünüm" ve "etkilenme" bölgelerindeki uygulamalar da ilgili İlçe Belediye Başkanlıklarınca yapılır.',
        '3194 s. K. m. 46'
      ),
      q(15, 10, 'Orta',
        '3194 sayılı Kanun m.46’ya göre 2960 sayılı Boğaziçi Kanununun hangi maddesiyle kurulan organlar kaldırılmış ve Boğaziçi bölgelerinin gösterildiği hangi tarihli plana atıf yapılmıştır?',
        [
          'm.6 ile kurulan organlar kaldırılmıştır; 22/7/1983 onay tarihli plana atıf yapılmıştır',
          'm.10 ile kurulan organlar kaldırılmıştır; 9/5/1985 tarihli plana atıf yapılmıştır',
          'm.3 ile kurulan organlar kaldırılmıştır; 18/11/1983 tarihli plana atıf yapılmıştır',
          'm.12 ile kurulan organlar kaldırılmıştır; 1/1/1984 tarihli plana atıf yapılmıştır',
          'Hiçbir organ kaldırılmamış, yalnızca yetki devri yapılmıştır'
        ],
        0,
        'm.46’ya göre 2960 sayılı Boğaziçi Kanununun 6 ncı maddesine göre kurulan organlar kaldırılmış ve 2960 sayılı Kanunun 2 nci maddesinde belirlenen 22/7/1983 onay tarihli plana göre belirlenen bölgeler esas alınmıştır.',
        '3194 s. K. m. 46'
      ),
      q(15, 11, 'Orta',
        '3194 sayılı Kanun m.44/I’in hangi bendi Anayasa Mahkemesinin 11/12/1986 tarihli ve E. 1985/11, K. 1986/29 sayılı Kararı ile iptal edilmiştir?',
        [
          'a bendi',
          'c bendi',
          'e bendi',
          'h bendi',
          'j bendi'
        ],
        3,
        'm.44/I-(h) bendi AYM’nin 11/12/1986 tarihli ve E.1985/11, K.1986/29 sayılı Kararı ile iptal edilmiştir.',
        '3194 s. K. m. 44/I-(h)'
      ),
      q(15, 12, 'Orta',
        '3194 sayılı Kanun m.43-(c) bendi ile 28/5/1928 tarih ve 1351 sayılı Kanun yürürlükten kaldırılırken, mülga edilen kurumun menkul ve gayrimenkulleri, bütçesi, gelirleri ve personelin özlük hakları hangi idareye bağlanmıştır?',
        [
          'Bayındırlık ve İskan Bakanlığına',
          'Ankara Büyükşehir Belediye Başkanlığına',
          'Hazine Müsteşarlığına',
          'Ankara Valiliğine',
          'İller Bankası Genel Müdürlüğüne'
        ],
        1,
        'm.43-(c) parantez içi hükmüyle 1351 sayılı Kanun yürürlükten kaldırılarak menkul ve gayrimenkulleri, varsa iştirakleri, bütçesi, gelirler ve personelin özlük hakları ile birlikte Ankara Büyükşehir Belediye Başkanlığına bağlanmıştır.',
        '3194 s. K. m. 43-(c)'
      ),
      q(15, 13, 'Orta',
        '3194 sayılı Kanun m.44/I kapsamında Bakanlıkça çıkarılacak yönetmelikle düzenlenecek konular arasında aşağıdakilerden hangisi yer almaz?',
        [
          'Enerji, sulama, tabii kaynaklar, ulaştırma ve benzeri hizmetlerle ilgili tesisler ve müştemilatından hangileri için ruhsat alınmayacağı',
          'İmar planlarında okul, ibadet yeri, sağlık, spor, sosyal ve kültürel tesisler ile kamu kuruluşlarının yapıları için ayrılacak yerler',
          'Arazi ve arsa düzenlemesinin uygulanma şekil ve şartları',
          'Halihazır harita alımı ve imar planlarının yapımını yükümlenecek müelliflerin ehliyet durumları',
          'Belediye zabıta personelinin aylık fazla çalışma ücretlerinin belirlenmesi'
        ],
        4,
        'Zabıta personelinin fazla çalışma ücretleri 3194 sayılı Kanun m.44 yönetmelik konuları arasında değildir; 5393 sayılı Belediye Kanunu ve bütçe mevzuatı kapsamındadır.',
        '3194 s. K. m. 44/I'
      ),
      q(15, 14, 'İleri',
        '3194 sayılı Kanun m.47 ve m.48 hangi kanunun maddelerinde değişiklik yapan hükümlerdir?',
        [
          '2942 sayılı Kamulaştırma Kanununun',
          '2960 sayılı Boğaziçi Kanununun (m.3/f-g ve m.10)',
          '2981 sayılı İmar Affı Kanununun',
          '5393 sayılı Belediye Kanununun',
          '4708 sayılı Yapı Denetimi Kanununun'
        ],
        1,
        'm.47 ve m.48, 18/11/1983 tarih ve 2960 sayılı Boğaziçi Kanununun 3 üncü maddesinin (f) ve (g) bentleri ile 10 uncu maddesinin değiştirilmesi ile ilgili olup mezkur kanundaki yerlerine işlenmişlerdir.',
        '3194 s. K. m. 47–48'
      ),
      q(15, 15, 'Orta',
        '3194 sayılı Kanun m.45 ile m.5 birlikte değerlendirildiğinde "mücavir alan" kavramının tanımı ve kapsamı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İmar mevzuatı bakımından yalnızca valiliklerin kontrolüne verilen alanlardır',
          'İmar mevzuatı bakımından belediyelerin kontrol ve mesuliyeti altına verilmiş olan alanlardır; köy içerebilir ve belediye sınırına bitişik olması gerekmez',
          'Yalnızca belediye meclisi kararıyla ilan edilir, Bakanlığın resen çıkarma yetkisi yoktur',
          'Köyler hiçbir koşulda mücavir alana dahil edilemez',
          'Büyükşehir olmayan illerde mücavir alan ilan edilemez'
        ],
        1,
        'm.5’e göre mücavir alan, imar mevzuatı bakımından belediyelerin kontrol ve mesuliyeti altına verilmiş olan alanlardır; m.45’e göre bitişik olması gerekmez, köyleri ihtiva edebilir ve Bakanlık resen mücavir alana alma/çıkarma kararı verebilir.',
        '3194 s. K. m. 5, m. 45'
      ),
      q(15, 16, 'Orta',
        '3194 sayılı Kanun m.44/I-(g) bendine göre "imar planlarında parsel cepheleri tayin edilmeyen yerlerde yapılacak ifrazların asgari cephe genişlikleri ve büyüklükleri" ne ile belirlenir?',
        [
          'Tapu müdürlüğünün genelgesiyle',
          'Bakanlıkça çıkarılacak yönetmelikle',
          'Muhtarlık ihtiyar meclisi kararıyla',
          'İl idare kurulu talimatıyla',
          '2942 sayılı Kanun komisyonunca'
        ],
        1,
        'm.44/I-(g) uyarınca imar planlarında parsel cepheleri tayin edilmeyen yerlerde yapılacak ifrazların asgari cephe genişlikleri ve büyüklükleri Bakanlıkça çıkarılacak yönetmelikle belirlenir.',
        '3194 s. K. m. 44/I-(g)'
      ),
      q(15, 17, 'Orta',
        '3194 sayılı Kanun m.44/I-(e) bendinde yer alan düzenlemeye göre aşağıdaki yapılardan hangisine ilişkin usul ve esasların Bakanlıkça çıkarılacak yönetmelikte belirleneceği öngörülmüştür?',
        [
          'Mimar ve mühendis unvanlı şantiye şefi çalıştırılması mecburi ve yapı müteahhidi olmaksızın da yapılması mümkün olan yapılara',
          'Yalnızca 10 katın üzerindeki ticari gökdelenlere',
          'Sadece belediyelere ait hizmet binalarına',
          'Yalnızca askeri yasak bölgelerdeki tesislere',
          'Sadece kıyı dolgusu üzerine yapılan iskelelere'
        ],
        0,
        'm.44/I-(e) bendi (5940/3 md. değişikliği) mimar ve mühendis unvanlı şantiye şefi çalıştırılması mecburi ve yapı müteahhidi olmaksızın da yapılması mümkün olan yapılara, şantiye şeflerine, fen adamlarına ve yetki belgeli ustalara ilişkin usul ve esasların yönetmelikle belirleneceğini hükme bağlar.',
        '3194 s. K. m. 44/I-(e)'
      ),
      q(15, 18, 'İleri',
        '3194 sayılı Kanun m.45 uyarınca bir yerin mücavir alana alınması ile mücavir alandan çıkarılması arasındaki usul ilişkisi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Mücavir alana alma Bakanlık onayına, çıkarma ise yalnızca belediye meclisi kararına tabidir',
          'Mücavir alandan çıkarılma da alma usulüne tabidir; ayrıca Bakanlık gerekli gördüğü hallerde mücavir alana alma ve çıkarma hususunda resen karar verebilir',
          'Mücavir alandan çıkarma ancak Cumhurbaşkanı kararnamesiyle mümkündür',
          'Belediye encümeni tek başına mücavir alandan çıkarma kararı alabilir',
          'Bir kez mücavir alana alınan alan 10 yıl geçmeden çıkarılamaz'
        ],
        1,
        'm.45/2 gereği mücavir alandan çıkarılma da aynı usule tabidir ve Bakanlık gerekli gördüğü hallerde mücavir alana alma ve çıkarma hususunda resen karar verebilir.',
        '3194 s. K. m. 45/2'
      ),
      q(15, 19, 'Orta',
        '3194 sayılı Kanun m.44/I-(d) bendi uyarınca ruhsata tabi olmayan yapılarda uyulacak esasları belirleyen düzenleyici işlem hangi makam tarafından çıkarılır?',
        [
          'İçişleri Bakanlığı',
          'Çevre, Şehircilik ve İklim Değişikliği Bakanlığı',
          'Tarım ve Orman Bakanlığı',
          'İl genel meclisleri',
          'Büyükşehir belediye meclisleri'
        ],
        1,
        'm.44/I-(d) bendi gereği ruhsata tabi olmayan yapılarda uyulacak esaslar Bakanlıkça (Çevre, Şehircilik ve İklim Değişikliği Bakanlığı) çıkarılacak yönetmelikle belirlenir.',
        '3194 s. K. m. 44/I-(d)'
      ),
      q(15, 20, 'İleri',
        '3194 sayılı Kanunun 43 üncü maddesinin son cümlesinin hukuki işlevi aşağıdakilerden hangisidir?',
        [
          'Yalnızca büyükşehir belediyelerine ait imar yönetmeliklerini yürürlükten kaldırmak',
          'Sayılan beş kanunun yanında, diğer kanunların 3194 sayılı Kanuna aykırı hükümlerini de yürürlükten kaldırmak (zımni ilga teyidi)',
          '2960 sayılı Kanunu tümüyle ilga etmek',
          'Tüm imar planlarını 6 ay içinde iptal etmek',
          'Belediyelerin kamulaştırma yetkilerini Hazineye devretmek'
        ],
        1,
        'm.43-(e) bendinden sonra yer alan "İle diğer kanunların bu Kanuna aykırı hükümleri yürürlükten kaldırılmıştır." hükmü, açıkça sayılan beş kanunun dışında kalan diğer kanunların 3194’e aykırı hükümlerinin de ilga edildiğini belirtir.',
        '3194 s. K. m. 43/son'
      ),
    ],
  },
  {
    id: 'kanun-3194-test-16',
    testNumber: 16,
    title: 'Test 16 · Ek Maddeler I: Engelliler, İbadet Yeri, Özelleştirme, Bisiklet Yolu ve Ek m.7',
    articleRange: '3194 s. K. Ek m. 1–7',
    focusSummary: 'Ek m.1 TSE engelli standardı, Ek m.2 ibadet yeri (mülki idare amiri izni), Ek m.3 özelleştirme alanları (5 yıl değişmezlik, 15 gün görüş, 2863 m.17-a istisnası ve AYM askı muafiyeti iptali), Ek m.4 AYM iptali, Ek m.5 ÇŞİB yönetmelik onayı, Ek m.6 1/6/2019 bisiklet yolu/istasyonu ve Ek m.7 zemin-sicil uyumsuzluğu CB sınırı ve Bakanlık resen yetkisi.',
    durationMinutes: 25,
    questions: [
      q(16, 1, 'Temel',
        '3194 sayılı Kanun Ek m.1’e göre fiziksel çevrenin engelliler için ulaşılabilir ve yaşanılabilir kılınması amacıyla imar planları ile kentsel, sosyal, teknik altyapı alanlarında ve yapılarda hangi kuruma ait ilgili standarda uyulması zorunludur?',
        [
          'Uluslararası Standardizasyon Örgütü (ISO)',
          'Türk Standartları Enstitüsü (TSE)',
          'Türk Mühendis ve Mimar Odaları Birliği',
          'Mesleki Yeterlilik Kurumu',
          'Belediye İmar Standartları Komisyonu'
        ],
        1,
        'Ek m.1 (572 sayılı KHK ile ek, 6462 sayılı Kanunla "özürlüler" ibaresi "engelliler" olarak değiştirildi) uyarınca imar planları ile kentsel, sosyal, teknik altyapı alanlarında ve yapılarda Türk Standartları Enstitüsünün ilgili standardına uyulması zorunludur.',
        '3194 s. K. Ek m. 1'
      ),
      q(16, 2, 'Temel',
        '3194 sayılı Kanun Ek m.2’ye göre il, ilçe ve kasabalarda ibadethane yapılabilmesi için imar mevzuatına uygun olmanın yanında hangi makamın izni alınmalıdır ve ibadet yeri başka maksatlara tahsis edilebilir mi?',
        [
          'Belediye başkanının izni; meclis kararıyla başka maksada tahsis edilebilir',
          'Mülkî idare amirinin izni alınmak şartıyla yapılabilir; ibadet yeri imar mevzuatına aykırı olarak başka maksatlara tahsis edilemez',
          'Diyanet İşleri Başkanlığının izni; encümen kararıyla ticari alana çevrilebilir',
          'ÇŞİB il müdürlüğünün izni; 5 yıl sonra başka maksada tahsis edilebilir',
          'Müftülüğün sözlü onayı yeterlidir; tahsis yasağı yoktur'
        ],
        1,
        'Ek m.2’ye göre imar planlarının tanziminde lüzumlu ibadet yerleri ayrılır; il, ilçe ve kasabalarda mülkî idare amirinin izni alınmak ve imar mevzuatına uygun olmak şartıyla ibadethane yapılabilir. İbadet yeri, imar mevzuatına aykırı olarak başka maksatlara tahsis edilemez.',
        '3194 s. K. Ek m. 2'
      ),
      q(16, 3, 'Orta',
        '3194 sayılı Kanun Ek m.3’e göre özelleştirme programındaki kuruluşlara ait arsa ve arazilerin imar planları ve değişiklikleri kim tarafından hazırlanır, hangi organca onaylanır ve ilgili kuruluşlar devir tarihinden itibaren kaç yıl süreyle değiştiremezler?',
        [
          'Belediyece hazırlanır, ÇŞİB’ce onaylanır ve 3 yıl değiştirilemez',
          'Müellifi şehir plancısı olmak üzere Özelleştirme İdaresi Başkanlığınca yapılarak/yaptırılarak Özelleştirme Yüksek Kurulunca onaylanır ve Resmi Gazetede yayımlanmakla kesinleşir; ilgili kuruluşlar devir tarihinden itibaren 5 yıl süreyle değiştiremez',
          'Valilikçe hazırlanır, il genel meclisince onaylanır ve 10 yıl değiştirilemez',
          'TOKİ’ce hazırlanır, belediye meclisince onaylanır ve 2 yıl değiştirilemez',
          'Bakanlıkça hazırlanır, Danıştayca onaylanır ve süresiz değiştirilemez'
        ],
        1,
        'Ek m.3 uyarınca planlar müellifi şehir plancısı olmak üzere Özelleştirme İdaresi Başkanlığınca yapılıp/yaptırılarak Özelleştirme Yüksek Kurulunca onaylanıp Resmi Gazetede yayımlanmakla kesinleşir ve yürürlüğe girer; ilgili kuruluşlar devir tarihinden itibaren beş (5) yıl süreyle değiştiremez.',
        '3194 s. K. Ek m. 3'
      ),
      q(16, 4, 'İleri',
        '3194 sayılı Kanun Ek m.3’te özelleştirme planlarına ilişkin olarak aşağıdakilerden hangisi yanlıştır?',
        [
          'İlgili kurum ve kuruluşlar görüşlerini 15 gün içinde bildirirler',
          'Bu madde kapsamında yapılan planlarda 2863 sayılı Kültür ve Tabiat Varlıklarını Koruma Kanununun 17 nci maddesinin (a) bendinin ikinci ve sekizinci paragrafındaki hükümler uygulanmaz',
          'Bu planlara göre yapılacak yapılarda her türlü ruhsat ve izinler ilgili mevzuat çerçevesinde yetkili kurum ve kuruluşlarca verilir',
          'Anayasa Mahkemesinin 9/6/2011 tarihli ve E.:2008/87, K.:2011/95 sayılı kararıyla bu maddedeki 8 inci ve 19 uncu maddelerdeki ilan ve askıya dair hükümlerden muafiyet ibareleri iptal edilmiştir',
          'Parselasyon planları da dahil tüm yapı ruhsatlarını Özelleştirme İdaresi Başkanlığı bizzat düzenler, belediyelerin ruhsat yetkisi yoktur'
        ],
        4,
        'Ek m.3’e göre ihtiyaç duyulması halinde parselasyon planları Özelleştirme İdaresi Başkanlığınca yapılıp onaylanır; ancak "Bu planlara göre yapılacak yapılarda her türlü ruhsat ve diğer belgeler ile izinler, ilgili mevzuat çerçevesinde yetkili kurum ve kuruluşlarca verilir."',
        '3194 s. K. Ek m. 3'
      ),
      q(16, 5, 'Orta',
        '3194 sayılı Kanun Ek m.4’ün mevcut hukuki durumu hakkında aşağıdakilerden hangisi doğrudur?',
        [
          '2024 yılında 7534 sayılı Kanunla yürürlüğe girmiştir',
          'Anayasa Mahkemesinin 4/12/2014 tarihli ve E.:2013/114, K.:2014/184 sayılı Kararı ile iptal edilmiştir',
          'Özelleştirme Yüksek Kurulunun yetkilerini artıran yürürlükteki maddedir',
          'Yalnızca büyükşehirlerdeki kentsel tasarım projelerine uygulanır',
          'Belediyelerin harç muafiyetlerini düzenlemektedir'
        ],
        1,
        'Ek m.4, Anayasa Mahkemesinin 4/12/2014 tarihli ve E.:2013/114, K.:2014/184 sayılı Kararı ile (16/7/2015 tarihinde yürürlüğe girmek üzere) iptal edilmiştir.',
        '3194 s. K. Ek m. 4'
      ),
      q(16, 6, 'Orta',
        '3194 sayılı Kanun Ek m.5’e göre 5393 sayılı Belediye Kanunu ve bu Kanuna göre belediyelerce çıkarılacak yönetmeliklerden imar uygulamalarına ilişkin olanların yürürlüğe girebilmesi için hangi şartın gerçekleşmesi gerekir?',
        [
          'Yalnızca belediye meclisinde kabul edilip belediye ilan panosuna asılması',
          'Çevre, Şehircilik ve İklim Değişikliği Bakanlığı tarafından onaylandıktan sonra Resmî Gazetede yayımlanması',
          'İçişleri Bakanlığına bilgi verilip il özel idaresince onaylanması',
          'Danıştayın görüşü alınarak mahalli gazetede yayımlanması',
          'Vali tarafından onaylanıp muhtarlıklara gönderilmesi'
        ],
        1,
        'Ek m.5 (6306/14 md. eki) gereğince belediyelerce çıkarılacak yönetmeliklerden imar uygulamalarına ilişkin olanlar, 3194 sayılı Kanun ve yönetmelikleri ile beldenin şartları gözetilerek Çevre ve Şehircilik Bakanlığı tarafından onaylandıktan sonra Resmî Gazetede yayımlanarak yürürlüğe girer.',
        '3194 s. K. Ek m. 5'
      ),
      q(16, 7, 'Temel',
        '3194 sayılı Kanun Ek m.6’ya göre hangi tarihten itibaren, imar uygulaması görmemiş alanlar için hazırlanıp onaylanacak yeni imar planlarında plan bütününde ulaşım amaçlı bisiklet yolları ve bisiklet park istasyonları bulunması zorunludur?',
        [
          '1/1/2018 tarihinden itibaren',
          '1/6/2019 tarihinden itibaren',
          '1/1/2020 tarihinden itibaren',
          '1/7/2021 tarihinden itibaren',
          '1/1/2024 tarihinden itibaren'
        ],
        1,
        'Ek m.6 (7153/16 md. eki) uyarınca 1/6/2019 tarihinden itibaren, imar uygulaması görmemiş alanlar için hazırlanıp onaylanacak yeni imar planlarında, Bakanlıkça belirlenen usul ve esaslara uygun şekilde ve plan bütününde ulaşım amaçlı bisiklet yolları ve bisiklet park istasyonları bulunması zorunludur.',
        '3194 s. K. Ek m. 6'
      ),
      q(16, 8, 'Orta',
        '3194 sayılı Kanun Ek m.6’ya göre topoğrafya ve arazi eğimi nedeniyle bisiklet yolu yapılamayan yerlerde ne düzenlenmesi gerekir?',
        [
          'Taşıt yolu genişletilir',
          'Yaya yolları düzenlenir',
          'Otopark alanı ayrılır',
          'Tramvay hattı planlanır',
          'Hiçbir ulaşım düzenlemesi yapılmaz'
        ],
        1,
        'Ek m.6 son cümleye göre topoğrafya ve arazi eğimi nedeni ile bisiklet yolu yapılamayan yerlerde ise yaya yolları düzenlenir.',
        '3194 s. K. Ek m. 6'
      ),
      q(16, 9, 'Orta',
        '3194 sayılı Kanun Ek m.7’ye (7181/13 md. eki) göre zamanla sicili ile zemini uyumsuz hale gelen, imar uygulama hataları düzeltilemeyen, haricî bölünmeye tabi tutulup tescili sağlanamayan ve münferit davalar ile çözümü mümkün olmayan taşınmazlarda uygulama yapılması gereken alanların sınır ve koordinatlarını belirleme yetkisi kime aittir?',
        [
          'Belediye meclisinin teklifi üzerine valiye',
          'Bakanlığın teklifi üzerine Cumhurbaşkanına',
          'Tapu ve Kadastro Genel Müdürlüğüne',
          'İl idare kuruluna',
          'Büyükşehir belediye başkanına'
        ],
        1,
        'Ek m.7/1 uyarınca konu çeşitliliği ve taraf fazlalığı bulunan ve münferit davalarla çözümü mümkün olmayan taşınmazlardan bu madde kapsamında uygulama yapılması gerekenlerin sınır ve koordinatları Bakanlığın teklifi üzerine Cumhurbaşkanınca belirlenir.',
        '3194 s. K. Ek m. 7/1'
      ),
      q(16, 10, 'İleri',
        '3194 sayılı Kanun Ek m.7/2 kapsamında Cumhurbaşkanınca sınır ve koordinatları belirlenen alanlarda mülkiyete ilişkin hisse hatalarını, yüz ölçümü/sınır düzenlemelerini ve dağıtım hatalarını doğru miktar üzerinden resen düzeltme ve her tür ölçekteki imar planı/uygulamasını yapma yetkisi hangi makama verilmiştir?',
        [
          'İlgili ilçe belediyesine',
          'Çevre, Şehircilik ve İklim Değişikliği Bakanlığına',
          'Tapu Kadastro Bölge Müdürlüğüne',
          'Asliye Hukuk Mahkemesine',
          'İl Özel İdaresi Encümenine'
        ],
        1,
        'Ek m.7/2’ye göre belirlenen alanlarda ilgililere tebliğ edilmek üzere hisse/yüz ölçümü/sınır/dağıtım ve alan hatalarının doğru miktar üzerinden resen düzeltilmesi, Hazine taşınmazlarının temini/devri ve her tür ölçekteki imar planı ve imar uygulamaları ile hak sahibine devir işlemlerinde Bakanlık yetkilidir.',
        '3194 s. K. Ek m. 7/2'
      ),
      q(16, 11, 'Orta',
        '3194 sayılı Kanun Ek m.3 kapsamındaki özelleştirme alanlarına ilişkin planlama yetkisi aşağıdaki özel kanun alanlarından hangilerini de kapsayacak şekilde düzenlenmiştir?',
        [
          '3621 sayılı Kıyı Kanunu ve 2634 sayılı Turizmi Teşvik Kanunu kapsamında kalan yerler dahil genel ve özel kanun hükümleri kapsamındaki tüm alanları',
          'Yalnızca imar planı dışındaki köy yerleşik alanlarını',
          'Sadece belediye mücavir alanı dışındaki tarım arazilerini',
          'Yalnızca organize sanayi bölgelerini',
          'Sadece 2960 sayılı Boğaziçi Kanunu öngörünüm bölgesini'
        ],
        0,
        'Ek m.3’e göre özelleştirme programındaki kuruluşlara ait arsa ve arazilerin "3621 sayılı Kıyı Kanunu veya 2634 sayılı Turizmi Teşvik Kanunu kapsamında kalan yerler dahil olmak üzere genel ve özel kanun hükümleri kapsamında yer alan tüm alanlarda" imar planları Özelleştirme İdaresi Başkanlığınca yapılıp/yaptırılıp ÖYK’ca onaylanır.',
        '3194 s. K. Ek m. 3'
      ),
      q(16, 12, 'Orta',
        '3194 sayılı Kanun Ek m.3’e göre özelleştirme sürecinde devir tarihinden itibaren beş yıl içinde verilecek mahkeme kararlarının gereklerinin yerine getirilmesi için yapılacak imar planı değişikliklerini hangi kurum gerçekleştirir?',
        [
          'İlgili büyükşehir belediyesi',
          'Özelleştirme İdaresi Başkanlığı (maddede belirtilen usul ve esaslara göre)',
          'İl idare kurulu',
          'İdare mahkemesi bilirkişi heyeti',
          'İl özel idaresi'
        ],
        1,
        'Ek m.3 gereğince beş yıllık süre içerisinde imar planlarına ilişkin olarak verilecek mahkeme kararlarının gereklerinin yerine getirilmesini teminen yapılacak imar planı değişikliğine ilişkin iş ve işlemler Özelleştirme İdaresi Başkanlığınca maddede belirtilen usul ve esaslara göre gerçekleştirilir.',
        '3194 s. K. Ek m. 3'
      ),
      q(16, 13, 'İleri',
        '3194 sayılı Kanun Ek m.7’de belirtilen alanlarda ihtiyaç duyulması halinde belirlenen alanın dışında olup Hazine’nin özel mülkiyetindeki taşınmazların trampa yoluyla yapılacak kamulaştırmalarda kullanılmak üzere tespitinde ve temininde yetkili organ aşağıdakilerden hangisidir?',
        [
          'İl defterdarlığı',
          'Çevre, Şehircilik ve İklim Değişikliği Bakanlığı',
          'Belediye encümeni',
          'İl genel meclisi',
          'Millî Emlak Genel Müdürlüğü adına kaymakamlık'
        ],
        1,
        'Ek m.7/2 uyarınca ihtiyaç duyulması hâlinde belirlenen alan dışında olup Hazinenin özel mülkiyetindeki taşınmazların uygulamalar kapsamında değerlendirilmek ve trampa yoluyla yapılacak kamulaştırmalarda kullanılmak üzere tespitinde, temininde ve üçüncü kişilere devir/temlikinde Bakanlık yetkilidir.',
        '3194 s. K. Ek m. 7/2'
      ),
      q(16, 14, 'Orta',
        '3194 sayılı Kanun Ek m.1’deki "özürlüler" ibaresi 25/4/2013 tarihli ve 6462 sayılı Kanunla hangi ibare ile değiştirilmiştir?',
        [
          'Özel gereksinimli bireyler',
          'Engelliler',
          'Hareket kısıtlılığı bulunanlar',
          'Maluller',
          'Dezavantajlı bireyler'
        ],
        1,
        '6462 sayılı Kanunun 1 inci maddesiyle Ek m.1’de yer alan "özürlüler" ibaresi "engelliler" şeklinde değiştirilmiştir.',
        '3194 s. K. Ek m. 1'
      ),
      q(16, 15, 'Orta',
        '3194 sayılı Kanunun metninde 15/7/2003 tarihli ve 4928 sayılı Kanunla "cami" ibareleri hangi ibareyle değiştirilmiştir ve aynı değişiklik Ek m.2’ye nasıl yansımıştır?',
        [
          'Mabet; yalnızca müftülük iznine bağlanmıştır',
          'İbadet yeri; il, ilçe ve kasabalarda mülkî idare amirinin izni ve imar mevzuatına uygunluk şartıyla ibadethane yapılabileceği hükme bağlanmıştır',
          'Dinî tesis alanı; yalnızca büyükşehirlerde izin şartına bağlanmıştır',
          'Sosyal tesis; belediye meclisi iznine bağlanmıştır',
          'Külliye alanı; valilik encümenine bağlanmıştır'
        ],
        1,
        '4928 sayılı Kanunun 9 uncu maddesiyle Kanundaki "cami" ibareleri "ibadet yeri" olarak değiştirilmiş ve Ek m.2 yeniden düzenlenerek mülki idare amirinin izni ve imar mevzuatına uygunluk şartıyla ibadethane yapılabileceği hüküm altına alınmıştır.',
        '3194 s. K. m. 1 dipnot 3, Ek m. 2'
      ),
      q(16, 16, 'İleri',
        'Anayasa Mahkemesinin 9/6/2011 tarihli ve E.:2008/87, K.:2011/95 sayılı Kararı ile 3194 sayılı Kanun Ek m.3’ten hangi hükümler iptal edilmiştir?',
        [
          'Özelleştirme Yüksek Kurulunun plan onay yetkisinin tamamı',
          'Plan ve parselasyon planlarının 8 inci ve 19 uncu maddelerde belirtilen ilan ve askıya dair hükümlerden muaf olduğuna dair ibareler',
          'Müellifin şehir plancısı olma zorunluluğu',
          'Beş yıllık plan değiştirememe süresi',
          '2634 sayılı Kanuna ilişkin atıf'
        ],
        1,
        'AYM 9/6/2011 tarihli E.:2008/87, K.:2011/95 sayılı kararıyla Ek m.3’ün birinci ve yedinci cümlelerindeki Kanunun 8 inci ve 19 uncu maddelerinde yer alan ilan ve askıya dair hükümlerden muafiyet ibarelerini iptal etmiştir.',
        '3194 s. K. Ek m. 3 (AYM K.2011/95)'
      ),
      q(16, 17, 'Orta',
        '3194 sayılı Kanun Ek m.6 kapsamındaki bisiklet yolu ve bisiklet park istasyonu zorunluluğu hangi nitelikteki alanlarda uygulanır?',
        [
          'Yalnızca daha önce imar uygulaması tamamlanmış tarihi kent merkezlerinde',
          '1/6/2019 tarihinden itibaren, imar uygulaması görmemiş alanlar için hazırlanıp onaylanacak yeni imar planlarında',
          'Sadece köy yerleşik alanlarında',
          'Yalnızca organize sanayi bölgelerinde',
          'Sadece büyükşehir belediyelerinin ana arterlerinde'
        ],
        1,
        'Ek m.6 uyarınca 1/6/2019 tarihinden itibaren "imar uygulaması görmemiş alanlar için hazırlanıp onaylanacak yeni imar planlarında" plan bütününde ulaşım amaçlı bisiklet yolları ve bisiklet park istasyonları bulunması zorunludur.',
        '3194 s. K. Ek m. 6'
      ),
      q(16, 18, 'Orta',
        '3194 sayılı Kanun Ek m.5’te geçen belediye imar yönetmeliklerinin onay sürecinde Bakanlığın gözeteceği ölçütler arasında hangisi yer alır?',
        [
          'Yalnızca belediye meclisinin siyasi iradesi',
          '3194 sayılı Kanun ile bu Kanun uyarınca yürürlüğe konulan yönetmelikler ve beldenin şartları',
          'Sadece müteahhit derneklerinin talepleri',
          'Komşu belediyelerin emlak vergi oranları',
          'Yalnızca 5302 sayılı Kanun hükümleri'
        ],
        1,
        'Ek m.5’e göre 5393 sayılı Kanun ve 3194’e göre çıkarılacak imar uygulamalarına ilişkin yönetmelikler, 3194 sayılı Kanun ile bu Kanun uyarınca yürürlüğe konulan yönetmelikler ve beldenin şartları da gözetilerek Çevre ve Şehircilik Bakanlığı tarafından onaylandıktan sonra Resmî Gazetede yayımlanır.',
        '3194 s. K. Ek m. 5'
      ),
      q(16, 19, 'Temel',
        '3194 sayılı Kanun Ek m.7’de sayılan uygulama yapılması gereken uyumsuz taşınmaz halleri arasında aşağıdakilerden hangisi bulunmaz?',
        [
          'Alan, sınır, hisse düzeltimi yapılamaması nedeniyle zamanla sicili ile zemini uyumsuz hâle gelen taşınmazlar',
          'İmar uygulama hatalarının varlığı tespit edilmesine rağmen bu hataların düzeltilemediği taşınmazlar',
          'Haricî bölünmeye tabi tutulup tescili sağlanamayan taşınmazlar',
          'Zamanla farklı nedenlerle fiilî kullanıcısı ile maliki farklılaşmış ve münferit davalarla çözümü mümkün olmayan parseller',
          'İmar planı kesinleştiği halde henüz 5 yıllık programa alınmamış boş belediye arsaları'
        ],
        4,
        'Ek m.7/1; sicil-zemin uyumsuzluğu, düzeltilemeyen imar uygulama hatası, haricî bölünme sonucu tescil eksikliği ve fiilî kullanıcısı-maliki farklılaşmış taraf fazlalığı olan münferit davalarla çözümü imkansız parselleri kapsar.',
        '3194 s. K. Ek m. 7/1'
      ),
      q(16, 20, 'Orta',
        '3194 sayılı Kanun Ek m.1–7 bütün olarak değerlendirildiğinde aşağıdakilerden hangisi yanlıştır?',
        [
          'Ek m.1 engelliler için TSE standardına uyumu zorunlu kılar',
          'Ek m.2 ibadet yerinin başka maksada tahsisini yasaklar',
          'Ek m.3 özelleştirme planlarında ilgili kuruluşlara görüş için 15 gün süre tanır',
          'Ek m.6 imar uygulaması görmüş tarihi merkezlerde her sokağa bisiklet yolu açılmasını zorunlu kılar',
          'Ek m.7’de uygulama alanı sınır ve koordinatları Bakanlığın teklifi üzerine Cumhurbaşkanınca belirlenir'
        ],
        3,
        'Ek m.6 yalnızca 1/6/2019’dan itibaren "imar uygulaması görmemiş alanlar için hazırlanıp onaylanacak yeni imar planlarında" bisiklet yolu ve park istasyonu zorunluluğu getirir; topoğrafya ve eğim nedeniyle yapılamayan yerlerde yaya yolları düzenlenir.',
        '3194 s. K. Ek m. 1–7'
      ),
    ],
  },
];
