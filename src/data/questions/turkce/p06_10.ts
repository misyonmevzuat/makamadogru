import { AnayasaTestPack } from '../../../types/exam';
import { buildTurkcePack, qTurkce } from './helpers';

const T6_PARCA_15_16 =
  'Metin: Bir kentin kültür hayatını canlı tutan unsur, yalnızca büyük bütçeli festivallerin art arda düzenlenmesi değildir. Asıl kalıcılığı sağlayan; mahalle kütüphanelerinin ışığının geç saatlere kadar yanması, genç sanatçıların deneme yapabileceği bağımsız atölyelerin ayakta kalması ve sıradan günlerin sanatla temas edebilmesidir. Gösterişli etkinlikler gelip geçtiğinde geriye yalnızca gündelik hayatın içine kök salmış bu mütevazı kültür damarları kalır.';

const T6_MANTIK_17_20 =
  'Bilgiler: Arda, Banu, Cem, Didem ve Efe adlı beş aday; pazartesiden cumaya kadar beş gün boyunca her gün yalnızca bir kişi olacak biçimde Nüfus, Tapu, Yazı İşleri, Sosyal Yardım ve Tarım birimlerinden birinde nöbet tutacaktır.\n• Cem, perşembe günü Tarım biriminde nöbetçidir.\n• Didem, Efe’den hemen önceki gün nöbet tutacaktır.\n• Banu, Yazı İşleri birimindedir ve salı veya cuma günü nöbetçidir.\n• Arda, çarşamba günü nöbetçidir ve Sosyal Yardım biriminde değildir.\n• Tapu nöbeti, Nüfus nöbetinden hemen sonraki gün tutulacaktır.';

const T7_PARCA_15_16 =
  'Metin: Bilim kurgu edebiyatı çoğu kez uzak galaksileri ve gelecekteki makineleri hayal eden bir kaçış alanı sanılır. Oysa bu türün en nitelikli örnekleri, geleceği anlatıyormuş gibi görünürken gerçekte bugünün etik çıkmazlarını, güç ilişkilerini ve insanın teknoloji karşısındaki kırılganlığını mercek altına alır. Uzay gemileri ve yapay zekâ imgeleri, aslında çağımızın toplumsal kaygılarını daha çıplak görmemizi sağlayan birer aynadan ibarettir.';

const T7_MANTIK_17_20 =
  'Bilgiler: K, L ve M adlı üç dağıtım aracı toplam altı adet olan A, B, C, D, E ve F paketlerini adreslere ulaştıracaktır.\n• K aracı 1, L aracı 2, M aracı ise 3 paket taşımaktadır.\n• A ve D paketleri aynı araçtadır.\n• B paketi M aracında taşınmaktadır.\n• C paketi M aracında değildir ve F paketiyle aynı araçtadır.';

const T8_PARCA_15_16 =
  'Metin: Arşiv belgeleri geçmişin sessiz tanıklarıdır; ancak bu tanıklar kendiliğinden konuşmaz. Tarihçi onlara doğru soruları yönelttiğinde, belgelerdeki eksik satırları başka kaynaklarla çapraz okumaya tabi tuttuğunda anlamlı bir tablo ortaya çıkar. Bu nedenle belge fetişizmi, yani her yazılı kaydı mutlak ve tartışmasız gerçek saymak, tarihçiyi dönemin resmî önyargılarını tekrarlama tuzağına düşürebilir.';

const T8_MANTIK_17_20 =
  'Bilgiler: Bir film festivalinde Belgesel, Dram, Komedi, Kurgu, Polisiye ve Tarih türlerinden altı film 1’den 6’ya kadar art arda gösterilecektir.\n• Tarih filmi 1. veya 6. sırada değildir.\n• Komedi filmi, Belgesel filminden hemen önce gösterilecektir.\n• Polisiye ile Dram filmi arasında tam iki film vardır.\n• Kurgu filmi 4. sırada gösterilecektir.\n• Polisiye filmi, Tarih filminden hemen sonra gösterilecektir.';

const T9_PARCA_15_16 =
  'Metin: Başarı öyküleri anlatılırken genellikle zirveye ulaşılan son an parlatılır; oysa karakteri ve ustalığı asıl inşa eden, kimsenin görmediği hazırlık evresindeki tekrar ve sabır dönemidir. Görünürdeki ani yükselişlerin gerisinde, çoğu kez yıllar süren sessiz denemeler, düzeltilen hatalar ve vazgeçilmeyen bir çalışma disiplini bulunur. Sonucu görüp süreci gözden kaçırmak, emeğin yerine şansı koyan yüzeysel bir hayranlık üretir.';

const T9_MANTIK_17_20 =
  'Bilgiler: Adana, Bursa, Edirne, İzmir ve Konya illerinden katılan Fatih, Gökhan, Hakan, İrem ve Jale adlı beş sporcunun katıldığı bir yarışmada herkes farklı bir derece elde etmiştir (1. en yüksek, 5. en düşük).\n• Bursa’dan katılan sporcu 2. olmuştur.\n• Hakan, Edirne’den katılan Jale’den bir sıra yukarıda yer almıştır.\n• İrem 4. sıradadır ve Adana’dan katılmamıştır.\n• Fatih 1. olmamıştır ve Konya’dan katılmaktadır.\n• Adana’dan katılan sporcu yarışmayı 1. sırada tamamlamıştır.';

const T10_PARCA_15_16 =
  'Metin: İyi bir öğretmen yalnızca bilgisini aktaran değil, öğrencide merak duygusunu uyandırıp o bilgiyi arama cesareti veren kişidir. Ezbere dayalı bir öğretim modeli öğrencinin zihnini geçici tanımlarla doldururken, soru sormayı teşvik eden bir yaklaşım ona ömür boyu kullanabileceği bir düşünme pusulası kazandırır. Bu yüzden eğitimin asıl başarısı sınav akşamı değil, öğrenci kendi başına yeni bir sorunla karşılaştığında ortaya çıkar.';

const T10_MANTIK_17_20 =
  'Bilgiler: Mert, Nisa, Onur, Pelin ve Rüzgar adlı beş kursiyer; Sabah (2 kişi) veya Öğleden Sonra (3 kişi) gruplarından birinde Resim (2 kişi), Müzik (2 kişi) ve Tiyatro (1 kişi) kurslarından yalnızca birine kayıtlıdır.\n• Onur, Öğleden Sonra grubunda ve Tiyatro kursundadır.\n• Mert ile Nisa aynı kursta ancak farklı zaman gruplarındadır.\n• Pelin Sabah grubundadır ve Müzik kursunda değildir.\n• Rüzgar Öğleden Sonra grubundadır ve Müzik kursunda değildir.\n• Mert ile Onur aynı zaman grubunda yer almamaktadır.';

export const TURKCE_PACKS_06_10: AnayasaTestPack[] = [
  buildTurkcePack(
    6,
    'Türkçe Test 06: Akademik Anlam, Yapı, Paragraf ve Sözel Mantık VI',
    'ÖSYM Kaymakamlık standardında cümle anlamı, yazım-noktalama, paragraf ve nöbet çizelgesi mantığı',
    [
      qTurkce(
        6,
        1,
        'Orta',
        'Yönetimde şeffaflık yalnızca bilgiyi kamuoyuyla ---- ibaret değildir; aynı zamanda yurttaşların o bilgiyi anlayıp ---- olanak verecek açık bir dil kullanmayı da gerektirir.',
        [
          'paylaşmaktan — denetlemesine',
          'saklamaktan — yorumlamasına',
          'sıralamaktan — unutmasına',
          'sınırlamaktan — benimsemesine',
          'değiştirmekten — savunmasına',
        ],
        0,
        'Şeffaflık bilgiyi "paylaşmaktan" ibaret olmayıp yurttaşın bilgiyi "denetlemesine" imkân sunacak açıklıkta olmalıdır.',
        'Boşluk Doldurma — Kamu Yönetimi'
      ),
      qTurkce(
        6,
        2,
        'İleri',
        'Kimi eleştirmenler bir yazarın üslubunu yalnızca cümle uzunluğuyla ölçmeye kalkışarak metnin içindeki ---- ritmi ve anlam katmanlarını ---- düşmektedir.',
        [
          'ince — ıskalama hatasına',
          'sert — yüceltme eğilimine',
          'karmaşık — kanıtlama çabasına',
          'belirgin — savunma yarışına',
          'sıradan — geliştirme yoluna',
        ],
        0,
        'Metni salt cümle uzunluğuna indirgemek, ince ritmi ve anlam katmanlarını gözden kaçırma ("ıskalama") hatasına yol açar.',
        'Boşluk Doldurma — Edebiyat Eleştirisi'
      ),
      qTurkce(
        6,
        3,
        'Orta',
        '"Kendi gölgesinden ürken bir düşünce, aydınlık bir tartışma meydanında ayakta kalamaz." cümlesindeki "kendi gölgesinden ürkmek" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Özeleştiriden ve en küçük karşıt sorudan bile çekinerek savunmaya kapanmak',
          'Akşam saatlerinde yapılan açık oturumlara katılmayı reddetmek',
          'Başka düşünürlerin görüşlerini kaynak göstermeden kullanmak',
          'Soyut kavramları somut örneklerle açıklamaktan kaçınmak',
          'Felsefi metinleri yalnızca tek bir kaynaktan okumak',
        ],
        0,
        'Kendi gölgesinden ürkmek, en ufak eleştiriden veya sorgulanmaktan bile korkan kırılgan ve özgüvensiz düşünce tutumunu anlatır.',
        'Söz Öbeği Anlamı'
      ),
      qTurkce(
        6,
        4,
        'İleri',
        '(I) Sanatçının yaşadığı çağa tanıklık etmesi, mutlaka güncel siyasi sloganları eserine taşıması anlamına gelmez. (II) İnsan ruhundaki kırılmaları derinlemesine işleyen bir anlatı da en az açık bildiriler kadar güçlü bir dönem tanıklığı sunar.\nBu iki cümlenin anlamca doğru birleştirilmiş biçimi aşağıdakilerden hangisidir?',
        [
          'Sanatçının çağına tanıklık etmesi günlük siyasi sloganları doğrudan yinelemesini gerektirmez; çünkü insanın iç dünyasındaki sarsıntıları derinden anlatan bir yapıt da dönemine güçlü biçimde tanıklık eder.',
          'Güncel siyasi sloganlara yer vermeyen sanat eserleri yaşadığı dönemin sorunlarından tamamen kopuktur.',
          'İnsan ruhundaki kırılmaları anlatan eserler ancak açık bildiriler içerdiğinde sanatsal değer kazanır.',
          'Sanatçının toplumsal tanıklığı yalnızca siyasi metinler aracılığıyla gelecek kuşaklara aktarılır.',
          'Dönem tanıklığı yapmak isteyen bütün yazarlar bireysel temalardan tamamen uzak durmalıdır.',
        ],
        0,
        'Siyasi slogan şartı olmaksızın iç dünyadaki sarsıntıların da güçlü dönem tanıklığı sunduğu A seçeneğinde eksiksiz birleştirilmiştir.',
        'İki Cümleyi Birleştirme'
      ),
      qTurkce(
        6,
        5,
        'Orta',
        '(I) Bir dilin zenginliği yalnızca sözlükteki madde başı sayısının çokluğuyla ölçülemez. (II) Sözcüklerin mecaz kazanma esnekliği, yeni kavram türetme gücü ve ince duygu ayrımlarını karşılama becerisi de en az sayısal veri kadar önemlidir. (III) Nitekim aynı kökten türetilmiş sözcük aileleri, konuşurlara düşüncelerini berrak biçimde ifade etme imkânı verir. (IV) Bu bakımdan yaşayan bir dil, sürekli yeni çağrışımlar üreten dinamik bir organizma gibidir. (V) İlk Türkçe sözlüklerden Divanü Lügati’t-Türk on birinci yüzyılda kaleme alınmıştır.\nNumaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'Parça dil zenginliğinin niteliksel ölçütlerini işlerken V. cümle tarihî bir sözlüğün yazım yüzyılına geçerek konudan ayrılmaktadır.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        6,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde birleşik sözcüklerin yazımıyla ilgili bir YANLIŞLIK vardır?',
        [
          'Görüşmeler sırasında ortaya çıkan pürüzler yöneticilerin sağ duyulu tutumuyla giderildi.',
          'Bölgedeki tarihî eserlerin korunması için bir dizi önlem art arda uygulamaya konuldu.',
          'Uzun süredir beklenen gelişme, akşamüstü yayımlanan duyuruyla resmen açıklandı.',
          'Araştırma ekibi, elde ettiği bütün verileri bilgisayar ortamında tek tek inceledi.',
          'Yeni düzenleme yürürlüğe girer girmez vatandaşların başvuruları kabul edilmeye başlandı.',
        ],
        0,
        'Anlam kaymasına ve kalıplaşmaya uğrayan "sağduyu" sözcüğü bitişik yazılır ("sağ duyulu" ayrı yazımı yanlıştır).',
        'Yazım Kuralları — Bitişik Yazılan Birleşik Sözcükler'
      ),
      qTurkce(
        6,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde zarf-fiil kullanılmıştır?',
        [
          'Yağmur dinince bütün ekip arazi incelemesini sürdürmek üzere yola çıktı.',
          'Toplantıya katılan uzmanların hazırladığı rapor kurula sunuldu.',
          'Kitap okumayı seven öğrenciler kütüphanede uzun saatler geçiriyordu.',
          'Geçmiş yıllarda yapılan hatalardan ders çıkarmak kurumu güçlendirir.',
          'Kıyıda bekleyen tekneler güneşin batışıyla birlikte limana döndü.',
        ],
        0,
        'İlk seçenekte "dinince" (-ınca/-ince) zarf-fiil görevindedir; diğer dört seçenekte yalnızca isim-fiil ve sıfat-fiil yer almaktadır.',
        'Dil Bilgisi — Fiilimsiler'
      ),
      qTurkce(
        6,
        8,
        'Orta',
        '(I) Toplumsal güven, ekonomik işlemlerin maliyetini görünmez biçimde düşüren en önemli sermayedir. (II) Sözleşmelere ve birbirinin sözüne güvenen bireyler, her adımda uzun ve masraflı denetim süreçlerine ihtiyaç duymaz. (III) Avrupa Merkez Bankası faiz kararlarını altı haftalık dönemler hâlinde kamuoyuna duyurmaktadır. (IV) Güven düzeyi düştüğünde ise her işlem yoğun bürokratik güvencelere bağlanır ve ekonomi yavaşlar. (V) Bu yüzden hukuki istikrar ve dürüstlük kültürü doğrudan maddi refahı da besler.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        2,
        'Parça toplumsal güvenin işlem maliyetlerine etkisini anlatırken III. cümlede Avrupa Merkez Bankasının toplantı takvimine geçilerek akış bozulmuştur.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        6,
        9,
        'İleri',
        '(I) İyi bir röportaj yalnızca ünlü kişilere önceden hazırlanmış sıradan soruları sormak değildir. (II) Bu yüzden gazeteci söyleşi öncesinde muhatabının dünyasını ve geçmiş çalışmalarını derinlemesine araştırmalıdır. (III) Tersine muhatabın ezber cümlelerinin ardındaki gerçek insanı ve düşünceyi ortaya çıkaran bir diyalogdur. (IV) Hazırlıklı gelen bir gazeteci, doğru anda sorduğu tek bir soruyla söyleşinin bütün akışını derinleştirebilir. (V) Sonuçta okur da yüzeysel bir tanıtım metni yerine sahici bir portreyle karşılaşır.\nBu parçada anlam akışını sağlamak için hangi iki cümle yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'IV ve V', 'I ve V'],
        1,
        'I. cümledeki "yalnızca... değildir" yargısını doğrudan "Tersine..." (III) tamamlamalıdır; ardından "Bu yüzden gazeteci..." (II) gelir. II ve III yer değiştirmelidir.',
        'Paragraf Yapısı — Yer Değiştirme'
      ),
      qTurkce(
        6,
        10,
        'Orta',
        'Tarihî roman yazmak, ansiklopedik bilgiyi kurguya boca etmek anlamına gelmez. Yazar dönemin giyim kuşamını, mimarisini ve siyasal olaylarını elbette titizlikle araştırmalıdır; ancak ----. Aksi takdirde eser, canlı insan hikâyeleri anlatan bir roman olmaktan çıkıp dipnotsuz bir tarih ders kitabına dönüşür.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'tüm bu tarihsel dekoru kahramanların iç çatışmalarının ve insani dramının önüne geçirmemelidir',
          'tarihî kişiliklerin gerçek adlarını hiçbir zaman metinde geçirmemelidir',
          'yalnızca kendi yaşadığı yüzyıldan sonraki dönemleri konu edinmelidir',
          'okurlara her bölümün sonunda uzun kaynakça listeleri sunmalıdır',
          'olay örgüsünü bütünüyle gerçek dışı masalsı ögeler üzerine kurmalıdır',
        ],
        0,
        'Boşluktan önce tarihsel araştırmanın gerekliliği, sonrasında ise ders kitabına dönüşme uyarısı yer aldığından tarihsel dekorun insani dramın önüne geçmemesi gerektiğini belirten yargı boşluğu tamamlar.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        6,
        11,
        'Orta',
        'Bir düşünceye gerçekten sahip olmak, onu ilk duyduğumuz anda coşkuyla tekrarlamak değil; ona yöneltilen en güçlü itirazlarla yüzleşebilmektir. Karşı argümanları hiç duymadan savunulan kanaatler, fırtına görmemiş sığ kökler gibi ilk ciddi sorgulamada sarsılır. Oysa kendi düşüncesini eleştirel sınavdan geçiren zihin, neyi neden savunduğunu bilerek konuşur.\nBu parçadan çıkarılabilecek en kapsamlı yargı aşağıdakilerden hangisidir?',
        [
          'Bir görüşün sağlamlığı ve içselleştirilmesi, karşıt düşüncelerle sınanıp eleştirel süzgeçten geçirilmesiyle mümkündür.',
          'Karşıt görüşlere kulak vermek kişinin kendi ilkelerine olan bağlılığını her zaman azaltır.',
          'Tartışmalarda coşkulu bir üslup kullanmak mantıksal kanıtlardan daha ikna edicidir.',
          'İnsanlar yalnızca çevrelerinden duydukları kalıp fikirleri savunmayı tercih eder.',
          'Bilimsel kuramların hiçbiri ilk ortaya atıldığı anda eleştiriye maruz kalmaz.',
        ],
        0,
        'Parçada karşıt itirazlarla sınanmayan fikirlerin sığ kalacağı, eleştirel sınavın düşünceyi sağlamlaştırdığı vurgulanmaktadır.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        6,
        12,
        'İleri',
        'Kırsaldan kente göç yalnızca nüfusun mekânsal yer değiştirmesi olarak okunduğunda meselenin en önemli boyutu gözden kaçar. Bu süreçte insan, alıştığı dayanışma ağlarından, mevsimsel zaman algısından ve komşuluk hukukundan da koparak yeni kent yaşamının anonim kurallarıyla baş başa kalır. Dolayısıyla göç olgusu, konut ve istihdam planlamasının yanında sosyal uyum ve aidiyet politikalarını da zorunlu kılar.\nBu parçada aşağıdakilerden hangisine değinilmemiştir?',
        [
          'Kente göç eden nüfusun tamamının birkaç yıl içinde tekrar köylerine geri döndüğüne',
          'Göçün salt mekânsal bir yer değiştirmeden ibaret olmadığına',
          'Kırsal yaşamdan ayrılan bireyin geleneksel dayanışma ağlarından koptuğuna',
          'Kent yaşamının bireyi daha anonim bir kurallar düzeniyle karşılaştırdığına',
          'Göç yönetiminde fiziksel altyapının yanında sosyal uyum politikalarına da ihtiyaç bulunduğuna',
        ],
        0,
        'Göç edenlerin köylerine geri döndüğüne ilişkin hiçbir bilgi metinde yer almamaktadır.',
        'Paragrafta Değinilmeyen Düşünce'
      ),
      qTurkce(
        6,
        13,
        'Orta',
        'Kimi okurlar çok sayfalı hacimli kitapları bitirmeyi, içerikten bağımsız olarak başlı başına bir entelektüel üstünlük sayarlar. Oysa okuma eyleminin değeri sayfaları ne kadar hızlı çevirdiğimizle değil, metinle girdiğimiz düşünsel hesaplaşmanın derinliğiyle ölçülür. Üzerinde düşünülerek, notlar alınarak ve sorular sorularak okunan elli sayfalık bir metin, aceleyle tüketilmiş bin sayfalık bir yığından çok daha kalıcı iz bırakır.\nBu parçada yazarın eleştirdiği okuma alışkanlığı aşağıdakilerden hangisidir?',
        [
          'Okumayı nitelikli kavrayış yerine sayfa ve kitap sayısı yarışına indirgemek',
          'Kitap okurken önemli görülen satırların altını çizip kenar notu almak',
          'Farklı türlerdeki eserleri karşılaştırarak okumayı tercih etmek',
          'Hacimli dünya klasiklerini uzun zaman dilimine yayarak okumak',
          'Okunan bir metin üzerinde arkadaş çevresiyle fikir alışverişi yapmak',
        ],
        0,
        'Yazar sayfa ve nicelik yarışını ("aceleyle tüketilmiş bin sayfalık yığın") eleştirip derinlikli, sorgulayıcı okumayı savunmaktadır.',
        'Eleştirilen Tutum'
      ),
      qTurkce(
        6,
        14,
        'İleri',
        'Bir toplumun hukuka olan güveni yalnızca ağır suçlara verilen cezaların yüksekliğiyle inşa edilemez. Yurttaş gündelik hayatta küçük bir hakkını ararken bile işlemlerin eşit, öngörülebilir ve makul sürede sonuçlandığını görmek ister. Büyük davalarda gösterişli kararlar verilirken günlük idari işlerde kayırmacılık ve gecikme yaşanıyorsa adalet duygusu içeriden zedelenir.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Ceza miktarları artırıldığında günlük idari işlemler kendiliğinden hızlanır.',
          'Adalet duygusunun güçlenmesinde gündelik hak arama süreçlerinin işleyişi etkilidir.',
          'İşlemlerde gecikme ve kayırmacılık toplumun hukuka güvenini sarsar.',
          'Hukuki güvenin ölçütü yalnızca büyük ve ağır davalardaki kararlarla sınırlı değildir.',
          'Eşit ve öngörülebilir işleyiş yurttaşların hukuk düzenine bağlılığını pekiştirir.',
        ],
        0,
        'Parça tam tersine yüksek cezaların tek başına güveni kuramadığını, günlük idari adaletin asıl belirleyici olduğunu belirtmektedir.',
        'Paragraftan Çıkarılamayacak Yargı'
      ),
      qTurkce(
        6,
        15,
        'Orta',
        T6_PARCA_15_16 +
          '\n\nBu parçaya göre bir kentin kültür yaşamında kalıcılığı sağlayan asıl etken aşağıdakilerden hangisidir?',
        [
          'Günlük hayatın içine yayılan sürekli kültür mekânlarının ve bağımsız üretim alanlarının varlığı',
          'Yalnızca uluslararası büyük festivallere yüksek bütçeler ayrılması',
          'Tüm kütüphanelerin şehir merkezindeki tek bir büyük yapıda toplanması',
          'Sanat etkinliklerinin yılda yalnızca belirli tatil günlerine sıkıştırılması',
          'Genç sanatçıların yalnız geleneksel formları tekrarlaması',
        ],
        0,
        'Metin geçici ve gösterişli festivallerden ziyade mahalle kütüphaneleri, bağımsız atölyeler gibi gündelik hayata kök salan yapıları kalıcılığın temeli saymaktadır.',
        'Çoklu Paragraf Analizi — Kültür Politikası'
      ),
      qTurkce(
        6,
        16,
        'İleri',
        T6_PARCA_15_16 +
          '\n\nBu parçada geçen "mütevazı kültür damarları" sözüyle kastedilen aşağıdakilerden hangisidir?',
        [
          'Gösterişten uzak ancak toplumun gündelik yaşamını sürekli besleyen yerel kültür ve sanat odakları',
          'Şehrin altyapı suyunu taşıyan tarihî taş kanallar',
          'Yalnızca resmî törenlerde sahnelenen klasik eserler',
          'Büyük sermaye gruplarının açtığı ticari sergi salonları',
          'Yurt dışından davet edilen konuk sanatçı toplulukları',
        ],
        0,
        '"Mütevazı kültür damarları" cümlede mahalle kütüphaneleri ve bağımsız atölyeler gibi gündelik hayatı besleyen sade ama sürekli kültür yapılarını anlatmaktadır.',
        'Çoklu Paragraf Analizi — Söz Öbeği'
      ),
      qTurkce(
        6,
        17,
        'Orta',
        T6_MANTIK_17_20 +
          '\n\nBuna göre pazartesiden cumaya kadar nöbet tutacak kişiler ve birimleri aşağıdakilerin hangisinde doğru sıralanmıştır?',
        [
          'Pazartesi: Didem (Sosyal Yardım) — Salı: Efe (Nüfus) — Çarşamba: Arda (Tapu) — Perşembe: Cem (Tarım) — Cuma: Banu (Yazı İşleri)',
          'Pazartesi: Efe (Nüfus) — Salı: Banu (Yazı İşleri) — Çarşamba: Arda (Tapu) — Perşembe: Cem (Tarım) — Cuma: Didem (Sosyal Yardım)',
          'Pazartesi: Didem (Nüfus) — Salı: Efe (Tapu) — Çarşamba: Arda (Sosyal Yardım) — Perşembe: Cem (Tarım) — Cuma: Banu (Yazı İşleri)',
          'Pazartesi: Didem (Sosyal Yardım) — Salı: Efe (Tapu) — Çarşamba: Arda (Nüfus) — Perşembe: Cem (Tarım) — Cuma: Banu (Yazı İşleri)',
          'Pazartesi: Banu (Yazı İşleri) — Salı: Didem (Sosyal Yardım) — Çarşamba: Arda (Tapu) — Perşembe: Cem (Tarım) — Cuma: Efe (Nüfus)',
        ],
        0,
        'Çarşamba=Arda, Perşembe=Cem(Tarım). Bitişik Didem->Efe ikilisi boş {Pzt, Salı, Cuma} günlerinden yalnızca Pzt–Salı olabilir: Pzt=Didem, Salı=Efe. Cuma=Banu(Yazı İşleri). Kalan Nüfus->Tapu ardışıklığı Arda Sosyal Yardım’da olmadığından Salı=Efe(Nüfus), Çarşamba=Arda(Tapu) ve Pazartesi=Didem(Sosyal Yardım) şeklinde kesinleşir.',
        'Sözel Mantık — Gün ve Birim Sıralaması'
      ),
      qTurkce(
        6,
        18,
        'İleri',
        T6_MANTIK_17_20 + '\n\nBuna göre Arda hangi birimde nöbet tutacaktır?',
        ['Tapu', 'Nüfus', 'Sosyal Yardım', 'Tarım', 'Yazı İşleri'],
        0,
        'Arda çarşamba günü Tapu biriminde nöbet tutacaktır.',
        'Sözel Mantık — Doğrudan Çıkarım'
      ),
      qTurkce(
        6,
        19,
        'Orta',
        T6_MANTIK_17_20 + '\n\nBuna göre pazartesi günü nöbet tutacak aday ve birimi aşağıdakilerden hangisidir?',
        [
          'Didem — Sosyal Yardım',
          'Didem — Nüfus',
          'Efe — Nüfus',
          'Banu — Yazı İşleri',
          'Efe — Sosyal Yardım',
        ],
        0,
        'Haftanın ilk günü Didem Sosyal Yardım biriminde nöbetçidir.',
        'Sözel Mantık — Başlangıç Günü'
      ),
      qTurkce(
        6,
        20,
        'İleri',
        T6_MANTIK_17_20 + '\n\nVerilen bilgilere göre aşağıdakilerden hangisi YANLIŞTIR?',
        [
          'Banu, Efe’den önceki gün nöbet tutacaktır.',
          'Nüfus nöbeti salı günü tutulacaktır.',
          'Didem haftanın ilk günü nöbetçidir.',
          'Tarım nöbeti Tapu nöbetinden hemen sonraki gün tutulacaktır.',
          'Sosyal Yardım nöbeti Yazı İşleri nöbetinden dört gün öncedir.',
        ],
        0,
        'Banu cuma günü (5. gün), Efe ise salı günü (2. gün) nöbetçidir; Banu Efe’den önce değil sonradır.',
        'Sözel Mantık — Yanlış İfade'
      ),
    ]
  ),
  buildTurkcePack(
    7,
    'Türkçe Test 07: Akademik Anlam, Yapı, Paragraf ve Sözel Mantık VII',
    'ÖSYM Kaymakamlık formatında söz öbekleri, yazım-öge, paragraf ve kargo aracı dağıtım mantığı',
    [
      qTurkce(
        7,
        1,
        'Orta',
        'Toplumsal olayları yalnızca görünen sonuçlarıyla açıklamak, suyun yüzeyindeki dalgalara bakıp alttaki güçlü akıntıyı ---- benzer; kalıcı çözüm üretmek için yüzeyin altındaki yapısal nedenleri ---- gerekir.',
        [
          'görmezden gelmeye — çözümlemek',
          'desteklemeye — gizlemek',
          'taklit etmeye — çoğaltmak',
          'yansıtmaya — ertelemek',
          'abartmaya — sınırlamak',
        ],
        0,
        'Alttaki güçlü akıntıyı "görmezden gelmeye" benzer ve kalıcı çözüm için yapısal nedenleri "çözümlemek" gerekir.',
        'Boşluk Doldurma — Benzetmeli Anlatım'
      ),
      qTurkce(
        7,
        2,
        'İleri',
        'Kültür politikalarında yerelliği korumak, dış dünyadan gelen yeniliklere kapıları ---- değil; kendi birikimini evrensel ölçekle ---- yeniden üretmektir.',
        [
          'kilitlemek — harmanlayarak',
          'aralamak — dışlayarak',
          'sürgülemek — reddederek',
          'açmak — küçümseyerek',
          'çevirmek — dondurarak',
        ],
        0,
        '"Kapıları kilitlemek değil; evrensel ölçekle harmanlayarak yeniden üretmek" anlamca doğru bütünlüğü kurar.',
        'Boşluk Doldurma — Yerellik ve Evrensellik'
      ),
      qTurkce(
        7,
        3,
        'Orta',
        '"Başkalarının çizdiği haritalarla yola çıkanlar, kendi coğrafyalarının gizli geçitlerini keşfedemezler." cümlesiyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Dışarıdan hazır alınan kalıplara bağımlı kalmak, özgün koşullara uygun yaratıcı çözümler geliştirmeyi engeller.',
          'Coğrafya araştırmalarında eski haritalardan hiç yararlanılmamalıdır.',
          'Uluslararası ulaşım ağları yerel ticaret yollarını tamamen ortadan kaldırmıştır.',
          'Kendi bölgesini tanımak isteyen araştırmacılar yalnız sözlü kaynaklara başvurmalıdır.',
          'Taklit yöntemi başlangıçta özgün yöntemlerden daha yüksek başarı getirir.',
        ],
        0,
        '"Başkalarının çizdiği harita" hazır şablonları, "kendi coğrafyasının gizli geçitleri" ise yerel gerçekliğe uygun özgün keşifleri simgeler.',
        'Cümle Yorumu — Mecaz'
      ),
      qTurkce(
        7,
        4,
        'İleri',
        '"İyi bir yönetim yalnızca kararların hızıyla değil, o kararların doğuracağı uzun erimli sonuçların önceden tartılmasıyla da ölçülür." cümlesinden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?',
        [
          'Nitelikli idari kararlar, çabukluğun yanında ileriye dönük öngörü ve etki değerlendirmesi gerektirir.',
          'Yavaş alınan bütün kararlar her zaman daha adil sonuçlar verir.',
          'Yöneticiler yalnızca günlük krizleri çözmekle yükümlüdür.',
          'Uzun erimli planlamalar karar alma hızını bütünüyle yok eder.',
          'İyi yönetim anlayışında kamuoyu tepkisi dikkate alınmaz.',
        ],
        0,
        'Cümle kararın hızı kadar uzun vadeli sonuçlarının önceden tartılmasının da iyi yönetimin ölçütü olduğunu kesin biçimde söylemektedir.',
        'Cümleden Kesin Çıkarım'
      ),
      qTurkce(
        7,
        5,
        'Orta',
        '(I) Edebiyatımızda seyahatname geleneği yalnızca coğrafi mekânların fiziksel tasvirinden ibaret değildir. (II) Gezgin yazarlar uğradıkları kentlerin mimarisini anlatırken halkın yaşayış biçimini, mutfağını ve konuşma dilini de kayda geçirirler. (III) Bu yönüyle gezi yazıları, tarih ve sosyoloji araştırmacıları için zengin birer kültür hazinesi sayılır. (IV) Nitekim Evliya Çelebi’nin Seyahatname’si bu çok katmanlı gözlem gücünün en parlak örneğidir. (V) Son yıllarda şehirler arası hızlı tren hatlarının açılması yolcu sayısını artırmıştır.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'Parça seyahatname geleneğinin kültürel tanıklığını işlerken V. cümle güncel hızlı tren yatırımlarına geçmektedir.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        7,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde sayıların veya tarihlerin yazımında bir YANLIŞLIK yapılmıştır?',
        [
          'Toplantı 15 Mayıs 2026 cuma günü saat 14:30’da büyük salonda başlayacaktır.',
          'Cumhuriyetin ilanının yüzüncü yılı dolayısıyla çeşitli akademik sempozyumlar düzenlendi.',
          'Yazar, on beşinci yüzyıl Anadolu şiiri üzerine hazırladığı kapsamlı çalışmasını tamamladı.',
          'Bölgeye ayrılan ödeneğin yüzde yirmi beşi kırsal altyapı yatırımlarına aktarıldı.',
          'Araştırmaya katılan üç yüz elli kişinin yanıtları iki ayrı grupta değerlendirildi.',
        ],
        0,
        'Saat ve dakikaların arasına iki nokta (14:30) değil, nokta (14.30) konur; ayrıca belirli bir tarihle birlikte kullanılan gün adı büyük harfle ("Cuma") yazılır.',
        'Yazım Kuralları — Saat ve Gün Adı'
      ),
      qTurkce(
        7,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde "özne–yüklem uyumsuzluğu"ndan kaynaklanan bir anlatım bozukluğu vardır?',
        [
          'Sınava giren adayların birçoğu soruları dikkatle okuyarak zamanında teslim ettiler.',
          'Dağların zirvesindeki karlar baharın gelmesiyle birlikte yavaş yavaş erimeye başladı.',
          'Kütüphane raflarındaki eski gazeteler dijital ortama aktarılarak okurların erişimine sunuldu.',
          'Kurul üyeleri gündemdeki bütün dosyaları inceledikten sonra kararını açıkladı.',
          'Sokak lambaları akşamın ilk saatlerinden itibaren mahalle aralarını aydınlatıyordu.',
        ],
        0,
        'Öznesi belgisiz tamlama ("adayların birçoğu") olan cümlelerde yüklem tekil olmalıdır ("teslim etti" olmalı; "teslim ettiler" uyumsuzdur).',
        'Anlatım Bozukluğu — Özne-Yüklem Uyumu'
      ),
      qTurkce(
        7,
        8,
        'Orta',
        '(I) İnsan zihni belirsizlik ortamlarında doğası gereği düzen ve anlam arar. (II) Karmaşık veriler arasında hızlı bağlantılar kurmak, gündelik hayatta hayatta kalmamızı kolaylaştırır. (III) Ancak bu hız arayışı yeterli kanıt toplanmadan kesin hükümlere varmamıza da neden olabilir. (IV) İlk çağlardan beri insanlar yıldızların konumuna bakarak yön tayini yapmıştır. (V) Bu yüzden bilimsel kuşkuculuk, zihnin aceleci genelleme eğilimini dengeleyen vazgeçilmez bir disiplindir.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        3,
        'Parça insan zihninin aceleci genelleme eğilimi ve bilimsel kuşkuculuğu anlatırken IV. cümle yıldızlarla yön tayinine atlayarak akışı bozmaktadır.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        7,
        9,
        'İleri',
        '(I) Sivil mimarimizde ahşap evler yalnızca estetik bir tercih değil, iklimle ve deprem gerçeğiyle uyumlu bir mühendislik çözümüdür. (II) Nitekim esnek ahşap iskelet, sarsıntı enerjisini emerek yapının bir bütün olarak ayakta kalmasına yardımcı olur. (III) Buna karşılık betonarme yapılaşmanın yaygınlaşmasıyla geleneksel ahşap işçiliği giderek unutulmaya yüz tutmuştur. (IV) Ayrıca ahşabın nefes alan doğal dokusu yazın serinliği, kışın ise ısı yalıtımını dengeler. (V) Dolayısıyla eski konakları korumak, geçmişe duyulan özlemden öte yerel ekolojik aklı yaşatmaktır.\nBu parçada düşüncenin akışını sağlamak için hangi iki cümle yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'IV ve V', 'I ve V'],
        2,
        'Ahşabın teknik üstünlükleri (II deprem dayanımı ve IV iklim dengesi) art arda gelmeli, ardından "Buna karşılık betonarme..." (III) gelip V. sonuç cümlesine bağlanmalıdır; yani III ve IV yer değiştirmelidir.',
        'Paragraf Yapısı — Yer Değiştirme'
      ),
      qTurkce(
        7,
        10,
        'Orta',
        'Bir sözlüğe bakıldığında aynı kelimenin birden çok anlam taşıdığı görülür; fakat o kelimenin gerçek değerini belirleyen şey, cümlenin içinde kurduğu komşuluk ilişkileridir. ----. Dolayısıyla dili yalnızca tek tek sözcüklerin toplamı sanmak, bir orkestrayı ayrı ayrı duran enstrüman yığınıyla karıştırmaya benzer.\nBu parçada boş bırakılan yere anlam akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Bir sözcük ancak içine yerleştiği bağlam ve diğer kelimelerle kurduğu uyumla kesin anlamını kazanır',
          'Sözlüklerin hacmi küçüldükçe o dildeki edebî eserlerin sayısı hızla artar',
          'Eş anlamlı sözcüklerin tamamı her cümlede hiçbir anlam farkı olmadan kullanılabilir',
          'Yabancı kökenli kelimeler cümle içinde başka kelimelerle bağ kuramaz',
          'Konuşma dilindeki deyimler yazı dilinde kesinlikle yer almamalıdır',
        ],
        0,
        'Boşluktan önce kelimenin cümledeki komşuluğu, sonrasında ise orkestra benzetmesi yer aldığından bağlam vurgusu tam uyum sağlar.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        7,
        11,
        'Orta',
        'İyi bir dinleyici olmak, karşıdakinin sözünü kesmeden sırasını beklemekten ibaret değildir. Asıl dinleme, karşımızdaki kişinin söylediklerini kendi zihnimizdeki hazır yanıtı kurgulamak için fırsat bilmeden, onun neyi niçin söylediğini gerçekten anlamaya çalışmaktır. Konuşurken değil, tam anlamıyla dinlerken yeni bir şey öğrenme imkânı doğar.\nBu parçada asıl anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Gerçek dinleme, konuşma sırası beklemek değil, karşıdakinin bakış açısını önyargısız kavramaya açık olmaktır.',
          'İletişim sorunlarının tamamı konuşmacıların ses tonunu ayarlayamamasından kaynaklanır.',
          'Başarılı tartışmalarda katılımcılar önceden hazırladıkları yanıtları eksiksiz okumalıdır.',
          'Susmak her zaman karşı tarafın bütün düşüncelerini onaylamak anlamına gelir.',
          'İnsanlar yalnızca kendi ilgi alanlarına giren konularda dikkatle dinleyebilir.',
        ],
        0,
        'Parçada gerçek dinlemenin edilgen bir sıra bekleme değil, zihni hazır yanıtlardan arındırıp anlamaya yönelme olduğu anlatılmaktadır.',
        'Ana Düşünce — İletişim'
      ),
      qTurkce(
        7,
        12,
        'İleri',
        'Bilginin demokratikleşmesi herkesin her konuda eşit uzmanlık derecesine ulaştığı anlamına gelmez. Çevrim içi kaynakların çoğalması, bilgiye ulaşma engelini ortadan kaldırsa da veriyi süzme, yöntemi sorgulama ve disiplinler arası bağ kurma becerisi hâlâ uzun süreli eğitim gerektirmektedir. Ham bilgiye kolay erişim ile derin uzmanlık arasındaki fark göz ardı edildiğinde, yüzeysel kanaatler bilimsel yargıların yerini almaya başlar.\nBu parçada aşağıdakilerden hangisine değinilmemiştir?',
        [
          'Uzmanlık eğitiminin gelecekte tamamen çevrim içi ortamlara taşınacağının kesinleştiğine',
          'Bilgiye erişimin kolaylaşmasının herkesi kendiliğinden uzman yapmadığına',
          'Bilimsel veriyi süzme ve yöntem sorgulamanın uzun süreli yetişme gerektirdiğine',
          'Uzmanlık ile yüzeysel bilgi arasındaki sınırın silikleşmesinin sakıncalarına',
          'Çevrim içi ortamların bilgiye ulaşma bariyerlerini azalttığına',
        ],
        0,
        'Uzmanlık eğitiminin tamamen çevrim içi ortama taşınacağına dair bir öngörü metinde yoktur.',
        'Paragrafta Değinilmeyen Yargı'
      ),
      qTurkce(
        7,
        13,
        'Orta',
        'Kimi yöneticiler, bir sorunun çözümü için düzenlenen toplantıların süresini uzatarak çok çalıştıkları izlenimi yaratırlar. Oysa gündemi netleştirilmemiş, somut karar sorumlularının belirlenmediği uzun oturumlar, iş üretmek yerine yalnızca karar alma süreçlerini geciktirir. Etkili bir çalışma kültürü harcanan saatlerin uzunluğuyla değil, çözüme kavuşturulan somut meselelerle ölçülür.\nBu parçada yazarın eleştirdiği durum aşağıdakilerden hangisidir?',
        [
          'Net bir gündem ve somut sonuç olmaksızın uzun toplantılarla verimli çalışıldığı yanılsaması oluşturmak',
          'Toplantı öncesinde katılımcılara gündem maddelerini yazılı olarak bildirmek',
          'Kurum içindeki farklı birimlerin yılda bir kez ortak değerlendirme yapması',
          'Alınan kararların kim tarafından ve ne zaman uygulanacağını tutanağa geçirmek',
          'Karmaşık sorunlarda ilgili uzmanların görüşlerine başvurmak',
        ],
        0,
        'Gündemsiz ve sonuçsuz uzun toplantıların çalışma verimliliği sanılması açıkça eleştirilmektedir.',
        'Eleştirilen Tutum — Yönetim'
      ),
      qTurkce(
        7,
        14,
        'İleri',
        'Çocukluk döneminde kurulan oyun dünyası, yetişkinlerin sandığı gibi yalnızca boş vakti dolduran amaçsız bir eğlence değildir. Çocuk oyun sırasında kurallara uymayı, rol paylaşmayı, yenilgiyle baş etmeyi ve hayal gücüyle yeni durumlara uyum sağlamayı deneyimler. Yani oyun, yaşamın gerçek sorumluluklarına hazırlanılan güvenli bir provadır.\nBu parçadan aşağıdakilerden hangisi çıkarılabilir?',
        [
          'Oyun, çocuğun toplumsal kuralları, empatiyi ve esnek problem çözmeyi öğrendiği temel bir gelişim alanıdır.',
          'Yetişkinlerin oyun süreçlerine doğrudan müdahale ederek kuralları belirlemesi gerekir.',
          'Okul öncesi dönemde kurallı oyunlar çocukların yaratıcılığını sınırlandırır.',
          'Oyun yalnızca fiziksel enerjinin atılmasına yarayan bir etkinliktir.',
          'Tek başına oynanan oyunlar grup oyunlarından her zaman daha faydalıdır.',
        ],
        0,
        'Parça oyunun boş vakit eğlencesi değil, kurallara uyma, rol paylaşımı ve uyum becerilerinin kazanıldığı güvenli bir yaşam provası olduğunu ortaya koyar.',
        'Paragraftan Çıkarılacak Yargı'
      ),
      qTurkce(
        7,
        15,
        'Orta',
        T7_PARCA_15_16 +
          '\n\nBu parçaya göre nitelikli bilim kurgu eserlerinin asıl işlevi aşağıdakilerden hangisidir?',
        [
          'Gelecek imgeleri üzerinden bugünün etik, toplumsal ve insani sorunlarını görünür kılmak',
          'Okurlara yalnızca bilimsel fizik formüllerini ezberletmek',
          'Gerçek dünya sorunlarından tamamen koparak hayalî kaçış alanları yaratmak',
          'Edebiyatta geleneksel gerçekçi roman türünü bütünüyle geçersiz kılmak',
          'Gelecekte icat edilecek makinelerin teknik çizimlerini ortaya koymak',
        ],
        0,
        'Metin bilim kurgunun uzak gelecek anlatısı aracılığıyla aslında bugünün etik çıkmazlarını, güç ilişkilerini ve toplumsal kaygılarını yansıttığını belirtmektedir.',
        'Çoklu Paragraf Analizi — Bilim Kurgu'
      ),
      qTurkce(
        7,
        16,
        'İleri',
        T7_PARCA_15_16 +
          '\n\nBu parçada geçen "çağımızın toplumsal kaygılarını daha çıplak görmemizi sağlayan birer aynadan ibarettir" sözüyle uzay gemileri ve yapay zekâ imgelerinin hangi yönü vurgulanmaktadır?',
        [
          'Güncel insanlık endişelerini yabancılaştırılmış bir dekor içinde netleştirip görünür hâle getirmeleri',
          'Gerçekçi edebiyatta hiçbir biçimde kullanılamayan süsleme ögeleri olmaları',
          'Yalnızca mühendislik öğrencilerine seslenen teknik simgeler taşımaları',
          'Geçmiş yüzyıllardaki masal kahramanlarının birebir kopyası olmaları',
          'Okurlarda geleceğe karşı mutlak bir karamsarlık uyandırmayı amaçlamaları',
        ],
        0,
        'Metaforik olarak bu imgelerin amaç değil araç olduğu, bugünün toplumsal kaygılarını daha net ("çıplak") yansıtan aynalar olduğu vurgulanmıştır.',
        'Çoklu Paragraf Analizi — Metafor Yorumu'
      ),
      qTurkce(
        7,
        17,
        'Orta',
        T7_MANTIK_17_20 +
          '\n\nVerilen bilgilere göre K, L ve M araçlarının taşıdığı paket dağılımı aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'K: E — L: C, F — M: A, B, D',
          'K: B — L: C, F — M: A, D, E',
          'K: E — L: A, D — M: B, C, F',
          'K: F — L: C, E — M: A, B, D',
          'K: A — L: C, F — M: B, D, E',
        ],
        0,
        'K 1 paket, L 2 paket, M 3 paket taşır. C paketi F ile aynı araçtadır ve M’de değildir; K yalnız 1 paket taşıdığından {C, F} çifti kesinlikle L aracındadır (L doldu). B paketi M aracındadır (1/3). A ve D aynı araçta olduğundan K’ye (1) sığamaz; dolayısıyla {A, D} M aracındadır (M: A, B, D ile doldu). Kalan tek paket E, K aracındadır.',
        'Sözel Mantık — Dağıtım Kapasitesi'
      ),
      qTurkce(
        7,
        18,
        'İleri',
        T7_MANTIK_17_20 + '\n\nBuna göre K aracının tek başına taşıdığı paket aşağıdakilerden hangisidir?',
        ['E', 'A', 'B', 'C', 'F'],
        0,
        'L aracı {C, F}, M aracı {A, B, D} paketlerini taşıdığına göre K aracına E paketi kalır.',
        'Sözel Mantık — Tekil Eşleştirme'
      ),
      qTurkce(
        7,
        19,
        'Orta',
        T7_MANTIK_17_20 + '\n\nBuna göre M aracında B paketiyle birlikte taşınan diğer iki paket aşağıdakilerden hangisidir?',
        ['A ve D', 'C ve F', 'A ve E', 'D ve E', 'C ve D'],
        0,
        'M aracı toplam 3 paket taşır ve bunlar A, B ve D paketleridir.',
        'Sözel Mantık — Araç İçeriği'
      ),
      qTurkce(
        7,
        20,
        'İleri',
        T7_MANTIK_17_20 + '\n\nAşağıdaki ifadelerden hangisi verilen bilgilere göre kesinlikle YANLIŞTIR?',
        [
          'E ve F paketleri aynı araçla dağıtılmıştır.',
          'A paketi ile B paketi aynı araçtadır.',
          'C paketi L aracıyla taşınmaktadır.',
          'D paketi M aracıyla dağıtılmıştır.',
          'K aracı F paketini taşımamaktadır.',
        ],
        0,
        'E paketi K aracında, F paketi ise L aracındadır; dolayısıyla aynı araçta bulunmaları olanaksızdır.',
        'Sözel Mantık — Yanlış Yargı'
      ),
    ]
  ),
  buildTurkcePack(
    8,
    'Türkçe Test 08: Akademik Anlam, Yapı, Paragraf ve Sözel Mantık VIII',
    'ÖSYM Kaymakamlık düzeyinde cümle anlamı, noktalama-anlatım, paragraf ve festival sırası mantığı',
    [
      qTurkce(
        8,
        1,
        'Orta',
        'Bilimsel bir tartışmada karşıt görüşü çürütmenin yolu, onu söyleyen kişinin niyetini ---- değil; öne sürülen kanıtların mantıksal tutarlılığını nesnel biçimde ---- geçer.',
        [
          'sorgulamaktan — sınamaktan',
          'desteklemekten — gizlemekten',
          'yüceltmekten — ertelemekten',
          'savunmaktan — çoğaltmaktan',
          'onaylamaktan — uyarlamaktan',
        ],
        0,
        'Bilimsel yöntemde kişinin niyetini "sorgulamak" değil, kanıtların tutarlılığını "sınamak" esastır.',
        'Boşluk Doldurma — Tartışma Etiği'
      ),
      qTurkce(
        8,
        2,
        'İleri',
        'Edebî bir metin ilk okunuşta bütün anlam kapılarını ----; okur her dönüşünde o satırların arasında daha önce fark etmediği yeni ---- rastlar.',
        [
          'aralamaz — ayrıntılara',
          'kapatmaz — engellere',
          'aydınlatır — boşluklara',
          'doldurur — yanılgılara',
          'gizler — kurallara',
        ],
        0,
        'İlk okunuşta tüm kapıları "aralamaz"; her dönüşte yeni "ayrıntılara" rastlanır anlamı edebî derinlikle tam örtüşür.',
        'Boşluk Doldurma — Okuma Katmanları'
      ),
      qTurkce(
        8,
        3,
        'Orta',
        '"Kökleri toprağın derinliklerine inmeyen bir ağacın rüzgârda yapraklarıyla övünmesi uzun sürmez." cümlesiyle anlatılmak istenen temel düşünce aşağıdakilerden hangisidir?',
        [
          'Sağlam bilgi ve emek temeline dayanmayan yüzeysel başarılar, ilk ciddi zorlukta kalıcılığını yitirir.',
          'Doğa olayları karşısında büyük yapılar küçük yapılardan daha dayanıksızdır.',
          'Başarılı kişilerin çalışmalarını çevreleriyle paylaşması doğru değildir.',
          'Bilgi birikimi zamanla artmadıkça iletişim becerisi de gelişmez.',
          'Güçlü rüzgârların bulunduğu bölgelerde tarımsal verim her zaman düşüktür.',
        ],
        0,
        '"Derin kökler" sağlam birikim ve emeği, "yapraklarla övünmek" ise temelsiz gösterişi simgelemektedir.',
        'Cümle Yorumu — Özdeyiş Çözümleme'
      ),
      qTurkce(
        8,
        4,
        'İleri',
        '"Hiçbir kurum yalnızca kurucularının iyi niyetiyle sonsuza dek ayakta kalamaz; kuşaklar değişse de ilkeleri koruyacak kurallı bir hafıza gerekir." yargısından kesin olarak çıkarılabilecek sonuç aşağıdakilerden hangisidir?',
        [
          'Kurumsal süreklilik, kişilerin öznel iyi niyetinden ziyade yerleşik kural ve hafıza mekanizmalarına bağlıdır.',
          'Kurucular görevden ayrıldığında bütün kurumların kapanması kaçınılmazdır.',
          'İyi niyetli yöneticilerin bulunduğu kurumlarda yazılı kurallara gerek yoktur.',
          'Kuşak değişimleri her zaman kurum içi çatışmalara yol açar.',
          'Kurumsal hafıza yalnızca arşivlerdeki kâğıt belgelerden ibarettir.',
        ],
        0,
        'Cümle iyi niyetin geçici olduğunu, kalıcılık için kurallı kurumsal hafızanın şart olduğunu kesin olarak vurgulamaktadır.',
        'Cümleden Kesin Çıkarım'
      ),
      qTurkce(
        8,
        5,
        'Orta',
        '(I) Şehirlerin meydanları tarih boyunca yurttaşların bir araya geldiği demokratik buluşma alanları olmuştur. (II) İnsanlar bu açık mekânlarda yalnızca alışveriş yapmaz, aynı zamanda ortak sorunlar üzerine konuşup kamusal bir bilinç geliştirir. (III) Ne var ki büyük alışveriş merkezlerinin yaygınlaşması kamusal sosyalleşmeyi kapalı ve tüketim odaklı mekânlara çekmiştir. (IV) Böylece yurttaş kimliğinin yerini giderek yalnızca müşteri kimliği almaya başlamıştır. (V) Son yıllarda mimarlık fakültelerine giriş puanlarında belirgin bir artış yaşanmaktadır.\nNumaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası meydanların kamusal bilinci ve AVM’lerin bunu dönüştürmesini işlerken V. cümle fakülte taban puanlarına geçmektedir.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        8,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde virgülün kullanımıyla ilgili bir YANLIŞLIK yapılmıştır?',
        [
          'Bu öneriyi dikkatle değerlendirirsen, gelecek yılki bütçede önemli bir tasarruf sağlayabilirsin.',
          'Yazar; romanlarında yalnızlık, yabancılaşma ve bellek temalarını sıkça işlemektedir.',
          'Sabahın ilk ışıklarıyla yola çıkan ekip, öğleye doğru vadiye ulaştı.',
          'Tarih, yalnızca geçmişi bilmek değil, bugünü daha sağlıklı yorumlayabilmek için de gereklidir.',
          'Uzun, yorucu ve bir o kadar da verimli geçen sempozyum akşam saatlerinde sona erdi.',
        ],
        0,
        'Türkçe noktalama kurallarına göre şart ekinden (-sa/-se) sonra virgül konmaz ("değerlendirirsen, gelecek" hatalıdır).',
        'Noktalama Kuralları — Şart Eki Sonrası Virgül'
      ),
      qTurkce(
        8,
        7,
        'Orta',
        'Aşağıdaki cümlelerin hangisinde bir anlatım bozukluğu vardır?',
        [
          'Müdürlükten yapılan açıklamada hem çalışanların hem de vatandaşların şikâyetlerini dinlediğini bildirdi.',
          'Tarihî köprünün onarımı tamamlanınca bölgedeki ulaşım yeniden normale döndü.',
          'Deneyimli editör, genç yazarların ilk metinlerindeki anlatım pürüzlerini sabırla düzeltti.',
          'Yeni kütüphanenin açılmasıyla birlikte mahalledeki öğrencilerin kitap okuma alışkanlığı arttı.',
          'Ekonomistler, enflasyon beklentilerinin düşmesi için mali disiplinin şart olduğunu belirtti.',
        ],
        0,
        '"Müdürlükten yapılan açıklamada ... dinlediğini" ifadesinde özne eksikliği vardır ("Müdürlüğün ... dinlediği" veya özne eklenmelidir).',
        'Anlatım Bozukluğu — Özne Eksikliği'
      ),
      qTurkce(
        8,
        8,
        'Orta',
        '(I) Bir toplumda mizahın düzeyi, o toplumun kendi hatalarıyla yüzleşebilme olgunluğunun önemli bir göstergesidir. (II) İnce bir zekâya dayanan eleştirel mizah, kırıcı olmadan aksaklıkları görünür kılar. (III) Mizah dergilerinin baskı maliyetleri kâğıt fiyatlarındaki dalgalanmalardan doğrudan etkilenmektedir. (IV) Buna karşılık yalnızca başkalarının fiziksel kusurlarıyla alay eden kaba şakalar düşünce üretmez. (V) Sağlıklı bir kültür ortamı, sert yasaklar yerine zekice gülebilen hoşgörü iklimiyle beslenir.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        2,
        'Parça mizahın kültürel olgunluk ve eleştirel zekâ boyutunu ele alırken III. cümle baskı maliyetlerinden söz ederek akışı kesmektedir.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        8,
        9,
        'İleri',
        '(I) Ekonomik göstergeler yalnızca soğuk rakamlardan ibaret değildir; her oranın ardında gerçek insanların geçim mücadelesi vardır. (II) Önemli olan ortalama rakamların yüksekliği değil, o refahın toplumun geniş kesimlerine ne ölçüde yayıldığıdır. (III) Örneğin büyüme verilerinin yüksek çıktığı bir yılda bile temel gıda ve barınma giderleri hızla artıyorsa hane halkı refah hissetmez. (IV) Bu yüzden istatistiklere bakarken yalnızca toplam üretim hacmini değil, gelir dağılımını ve satın alma gücünü birlikte değerlendirmek gerekir. (V) Kısacası kâğıt üzerindeki büyümeyi gerçek toplumsal iyileşmeden ayıran temel ölçü kapsayıcılıktır.\nBu parçadaki anlam bütünlüğünü sağlamak için hangi iki cümle yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'IV ve V', 'I ve III'],
        1,
        'I. cümleden sonra bu yargıyı somutlayan III. cümle ("Örneğin büyüme verilerinin...") gelmeli, ardından örnekten çıkarılan ilke olan II. cümle ("Önemli olan ortalama rakamların yüksekliği değil...") yer almalıdır; bu nedenle II ve III yer değiştirmelidir.',
        'Paragraf Yapısı — Yer Değiştirme'
      ),
      qTurkce(
        8,
        10,
        'Orta',
        'İnsanlar yeni bir kente taşındıklarında yalnızca adres değiştirmiş olmazlar; alışkın oldukları sosyal çevreyi, sesleri ve gündelik güven duygusunu da geride bırakırlar. ----. Bu nedenle yerel yönetimlerin yeni gelenlere yönelik sosyal uyum ve rehberlik programları geliştirmesi en az fiziksel konut üretimi kadar önemlidir.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Bu yeni ortamda yalnızlık ve yabancılık hissini aşabilmek için zamana ve toplumsal desteğe gereksinim duyarlar',
          'Çünkü kentsel dönüşüm projeleri yalnızca tarihi yarımadada yürütülmelidir',
          'Buna karşılık kırsal bölgelerde komşuluk ilişkileri giderek zayıflamaktadır',
          'Dolayısıyla yeni binaların tamamı aynı mimari renge boyanmalıdır',
          'Oysa büyük şehirlerdeki ulaşım sorunları yalnızca yeni köprülerle çözülür',
        ],
        0,
        'Boşluktan önce göç edenlerin güven duygusunu geride bıraktığı, sonrasında ise sosyal uyum desteği gereği anlatıldığı için A seçeneği iki cümleyi kusursuz bağlar.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        8,
        11,
        'Orta',
        'Bilgeliğin ilk adımı her soruya hazır bir yanıt yetiştirmek değil, henüz bilmediğimiz alanların sınırını dürüstçe çizebilmektir. Bilgiçlik taslayan kişi kendi eksiklerini görmemek için yüksek sesle konuşurken, gerçekten öğrenmeye açık insan "bilmiyorum" diyebilme cesaretini gösterir. Çünkü hakiki merak, kusursuz görünme kaygısının bittiği yerde başlar.\nBu parçada vurgulanmak istenen temel düşünce aşağıdakilerden hangisidir?',
        [
          'Öğrenme ve bilgelik, kişinin kendi bilgisizliğinin sınırlarını dürüstçe kabul etmesiyle mümkün olur.',
          'Toplum önünde "bilmiyorum" demek kişinin mesleki saygınlığını her zaman zedeler.',
          'En çok kitap okuyan bireyler tartışmalarda genellikle sessiz kalmayı seçer.',
          'Merak duygusu yalnızca çocukluk döneminde ortaya çıkan geçici bir özelliktir.',
          'İyi bir konuşmacı karşılaştığı her soruyu tereddütsüz yanıtlamalıdır.',
        ],
        0,
        'Metin "bilmiyorum" diyebilme cesaretinin ve bilmediğinin sınırını dürüstçe çizmenin gerçek öğrenme ve bilgeliğin başlangıcı olduğunu savunmaktadır.',
        'Ana Düşünce'
      ),
      qTurkce(
        8,
        12,
        'İleri',
        'Kamusal kaynakların yönetiminde yalnızca bugünün acil taleplerine göre hareket eden bir yaklaşım, görünürdeki kısa süreli memnuniyetin bedelini gelecek kuşaklara ödetir. Su havzalarının korunması, toprak verimliliğinin sürdürülmesi ve eğitim altyapısının güçlendirilmesi bugünden hemen alkış toplamasa bile uzun vadede bir ülkenin ayakta kalma sigortasıdır. Gerçek devlet aklı, gelecek seçimlerin takviminden önce gelecek kuşakların yaşam koşullarını hesaba katar.\nBu parçada aşağıdakilerden hangisine değinilmemiştir?',
        [
          'Uzun vadeli yatırımların finansmanının yalnızca uluslararası kredilerle karşılandığına',
          'Günübirlik politikaların gelecek kuşakların maliyetini artırabildiğine',
          'Eğitim ve çevre yatırımlarının etkisinin hemen görünmese de kalıcı güvence oluşturduğuna',
          'Uzun erimli yönetim anlayışının seçim takviminden daha geniş bir ufuk gerektirdiğine',
          'Su ve toprak kaynaklarının korunmasının stratejik önemine',
        ],
        0,
        'Finansman yöntemine ya da uluslararası kredilere parçada hiçbir şekilde değinilmemiştir.',
        'Paragrafta Değinilmeyen Düşünce'
      ),
      qTurkce(
        8,
        13,
        'Orta',
        'Bazı tarih anlatıları geçmişi yalnızca kahramanlık menkıbelerinden veya mutlak yenilgilerden ibaret siyah-beyaz bir sahne gibi sunar. Oysa tarihsel gerçeklik zaferlerin arkasındaki çelişkileri, sıradan insanların tereddütlerini ve hatalardan çıkarılan dersleri de içerir. Geçmişle sağlıklı bir bağ kurmak, onu kusursuzlaştırmakla değil, tüm insani boyutlarıyla anlamakla mümkündür.\nBu parçada yazarın eleştirdiği tarih yaklaşımı aşağıdakilerden hangisidir?',
        [
          'Geçmişi çelişkilerinden ve insani gerçekliğinden arındırıp tek yanlı uçlara sıkıştıran yaklaşım',
          'Tarih araştırmalarında arşiv belgelerinin yanında sözlü tanıklıklara da yer veren yaklaşım',
          'Farklı ülkelerin tarihî olaylarını aynı dönem içinde karşılaştıran yöntem',
          'Tarihsel hataların nedenlerini çok yönlü analiz ederek geleceğe ışık tutan bakış',
          'Toplumsal ve ekonomik verileri siyasal olaylarla birlikte inceleyen tarihçilik',
        ],
        0,
        'Yazar tarihi "siyah-beyaz bir sahne gibi" sunan ve çelişkileri gizleyip kusursuzlaştıran tek yanlı anlayışı eleştirmektedir.',
        'Eleştirilen Tarih Anlayışı'
      ),
      qTurkce(
        8,
        14,
        'İleri',
        'Sanatçıların çoğu başlangıçta ustalarının izinden yürüyerek teknik donanım kazanır; ancak gerçek sanatçı, öğrendiği teknikleri ustasından farklı bir soruyu sormak için kullanabildiği gün kendi sesine kavuşur. Tekniği kopyalamakta kalan bir öğrenci ise ne kadar kusursuz çizgi çekerse çeksin başkasının gölgesinde kalmaktan kurtulamaz.\nBu parçadan aşağıdakilerden hangisi çıkarılabilir?',
        [
          'Ustalardan öğrenilen teknik birikim, ancak özgün bir arayış ve farklı sorularla birleştiğinde sanatsal kimliğe dönüşür.',
          'Sanat eğitiminde usta–çırak ilişkisi günümüzde tamamen işlevini yitirmiştir.',
          'Teknik becerisi yüksek olan her sanatçı özgün eserler üretmeyi başarır.',
          'Genç sanatçılar geleneksel yöntemleri öğrenmeden doğrudan deneysel çalışmalara başlamalıdır.',
          'Aynı atölyede yetişen sanatçıların üslupları ömür boyu birbirinin aynısı olarak kalır.',
        ],
        0,
        'Parça teknik eğitimin ustadan alınmasının doğal olduğunu, ancak sanatçının kendi sesini o tekniği özgün bir soru için kullandığında bulduğunu belirtmektedir.',
        'Paragraftan Çıkarılacak Yargı'
      ),
      qTurkce(
        8,
        15,
        'Orta',
        T8_PARCA_15_16 +
          '\n\nBu parçada tarihçinin arşiv belgelerine yaklaşımıyla ilgili olarak aşağıdakilerden hangisi vurgulanmaktadır?',
        [
          'Belgelerin tek başına mutlak gerçek olarak kabul edilmemesi, sorgulayıcı sorularla ve karşılaştırmalı okumayla değerlendirilmesi gerektiği',
          'Resmî arşiv belgelerinin tarih araştırmalarında tamamen güvenilmez olduğu',
          'Eksik satırların tarihçinin kendi hayal gücüne göre tamamlanmasının zorunlu olduğu',
          'Tarih araştırmalarında yazılı belgelerden ziyade yalnızca söylencelere dayanılması gerektiği',
          'Arşivlerdeki belgelerin halka kapatılıp yalnız uzmanlarca okunması gerektiği',
        ],
        0,
        'Metin belgelerin kendiliğinden konuşmadığını, çapraz okuma ve doğru sorularla değerlendirilmesi gerektiğini vurgular.',
        'Çoklu Paragraf Analizi — Tarih Yöntemi'
      ),
      qTurkce(
        8,
        16,
        'İleri',
        T8_PARCA_15_16 +
          '\n\nBu parçada geçen "belge fetişizmi" kavramıyla anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Yazılı her arşiv kaydını eleştirel süzgeçten geçirmeden tartışmasız ve eksiksiz gerçek sayma tutumu',
          'Eski el yazması eserleri koruma altına alan müzecilik anlayışı',
          'Tarihçilerin birden fazla arşiv merkezinde araştırma yapma alışkanlığı',
          'Resmî evrakların kronolojik sıraya göre tasnif edilmesi yöntemi',
          'Tarihî belgelerin yabancı dillere çevrilmesi faaliyeti',
        ],
        0,
        'Metin "belge fetişizmi" terimini bizzat tanımlamıştır: "yani her yazılı kaydı mutlak ve tartışmasız gerçek saymak".',
        'Çoklu Paragraf Analizi — Kavram Tanımı'
      ),
      qTurkce(
        8,
        17,
        'Orta',
        T8_MANTIK_17_20 +
          '\n\nVerilen bilgilere göre filmlerin 1. sıradan 6. sıraya kadar gösterim düzeni aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          '1: Komedi — 2: Belgesel — 3: Dram — 4: Kurgu — 5: Tarih — 6: Polisiye',
          '1: Belgesel — 2: Komedi — 3: Dram — 4: Kurgu — 5: Tarih — 6: Polisiye',
          '1: Komedi — 2: Belgesel — 3: Tarih — 4: Kurgu — 5: Dram — 6: Polisiye',
          '1: Dram — 2: Komedi — 3: Belgesel — 4: Kurgu — 5: Tarih — 6: Polisiye',
          '1: Komedi — 2: Tarih — 3: Polisiye — 4: Kurgu — 5: Belgesel — 6: Dram',
        ],
        0,
        '4=Kurgu sabittir. Polisiye, Tarih’ten hemen sonradır ve Tarih 1 veya 6 değildir; Kurgu 4’te olduğuna göre (Tarih, Polisiye) ikilisi yalnız (2,3) veya (5,6) olabilir. Eğer (2,3) olursa Polisiye=3 olur ve arada 2 film olması için Dram=6 olur; ancak bu durumda kalan {1,5} sıralarında (Komedi -> Belgesel) yan yana gelemez! Dolayısıyla kesinlikle 5=Tarih, 6=Polisiye olur. Arada 2 film şartıyla Dram=3 olur ve kalan (1,2) sıralarına 1=Komedi, 2=Belgesel yerleşir.',
        'Sözel Mantık — Sıralama Bulmacası'
      ),
      qTurkce(
        8,
        18,
        'İleri',
        T8_MANTIK_17_20 + '\n\nBuna göre 3. sırada gösterilecek olan film türü aşağıdakilerden hangisidir?',
        ['Dram', 'Tarih', 'Belgesel', 'Polisiye', 'Komedi'],
        0,
        '3. sırada Dram filmi gösterilecektir.',
        'Sözel Mantık — Sıra Tespiti'
      ),
      qTurkce(
        8,
        19,
        'Orta',
        T8_MANTIK_17_20 + '\n\nBuna göre festivalin açılışını yapan (1. sıra) ve kapanışını yapan (6. sıra) film türleri sırasıyla hangileridir?',
        [
          'Komedi — Polisiye',
          'Belgesel — Tarih',
          'Dram — Polisiye',
          'Komedi — Dram',
          'Tarih — Belgesel',
        ],
        0,
        'Festival 1. sırada Komedi ile açılır, 6. sırada Polisiye ile kapanır.',
        'Sözel Mantık — Uç Sıralar'
      ),
      qTurkce(
        8,
        20,
        'İleri',
        T8_MANTIK_17_20 + '\n\nAşağıdaki ifadelerden hangisi verilen bilgilere göre YANLIŞTIR?',
        [
          'Tarih filmi Kurgu filminden hemen önceki sırada gösterilmiştir.',
          'Komedi filmi festivalin ilk filmidir.',
          'Belgesel filmi Dram filminden hemen önce gösterilmiştir.',
          'Polisiye filmi son sırada gösterilmiştir.',
          'Kurgu ve Polisiye filmleri arasında yalnızca Tarih filmi vardır.',
        ],
        0,
        'Kurgu 4., Tarih ise 5. sıradadır; dolayısıyla Tarih Kurgu’dan önce değil hemen sonradır.',
        'Sözel Mantık — Yanlış İfade'
      ),
    ]
  ),
  buildTurkcePack(
    9,
    'Türkçe Test 09: Akademik Anlam, Yapı, Paragraf ve Sözel Mantık IX',
    'ÖSYM Kaymakamlık formatında söz öbekleri, dil bilgisi, paragraf ve puan-şehir sıralama mantığı',
    [
      qTurkce(
        9,
        1,
        'Orta',
        'Bir düşünce akımını yalnızca kurucusunun metinleriyle sınırlı sanmak, o düşüncenin farklı coğrafyalarda geçirdiği ---- gözden kaçırmaya ve tekdüze bir ---- saplanmaya yol açar.',
        [
          'dönüşümleri — kalıba',
          'zaferleri — tutarlılığa',
          'örnekleri — özgürlüğe',
          'ilkeleri — çoğulculuğa',
          'tartışmaları — derinliğe',
        ],
        0,
        'Farklı coğrafyalarda geçirilen "dönüşümleri" gözden kaçırmak, tekdüze bir "kalıba" saplanmaya yol açar.',
        'Boşluk Doldurma — Düşünce Tarihi'
      ),
      qTurkce(
        9,
        2,
        'İleri',
        'Bilimsel yayınların sayısındaki hızlı artış bilgi üretiminin göstergesi sayılsa da ---- denetimden yoksun bir nicelik yarışı, araştırmaların ---- zedeleyebilmektedir.',
        [
          'nitelikli — özgünlüğünü',
          'resmî — maliyetini',
          'geleneksel — hızını',
          'kapsamlı — erişimini',
          'kurumsal — hacmini',
        ],
        0,
        '"Nitelikli" denetimden yoksun nicelik yarışı, araştırmaların "özgünlüğünü" zedeler.',
        'Boşluk Doldurma — Akademik Yayın Etiği'
      ),
      qTurkce(
        9,
        3,
        'Orta',
        '"Fikirlerini pamuklara sarıp eleştiri rüzgârından saklayanlar, onların gerçek hayattaki dayanıklılığını asla test edemezler." cümlesindeki "pamuklara sarıp eleştiri rüzgârından saklamak" sözüyle anlatılmak istenen nedir?',
        [
          'Düşünceleri tartışmaya ve karşıt sorgulamalara kapalı tutup aşırı korumacı davranmak',
          'Yazılı eserlerin cilt ve baskı kalitesine büyük özen göstermek',
          'Yalnızca kendi alanındaki uzmanlarla bilimsel toplantılar düzenlemek',
          'Eleştiri yazılarını yumuşak ve kibar bir üslupla kaleme almak',
          'Toplumsal konularda fikir beyan etmekten bütünüyle vazgeçmek',
        ],
        0,
        'Fikirleri eleştiriye açmaktan kaçınıp tartışmadan korumak, gerçek dünyadaki sağlamlıklarını sınamayı engeller.',
        'Söz Öbeği Anlamı'
      ),
      qTurkce(
        9,
        4,
        'İleri',
        '(I) Ekonomik kalkınma yalnızca yeni fabrikalar kurmakla sağlanamaz. (II) Üretilen değeri adil biçimde paylaşacak hukuki ve sosyal kurumlar inşa edilmedikçe toplumsal gerilimler artar.\nBu iki cümlenin anlamca en doğru biçimde birleştirilmiş hâli aşağıdakilerden hangisidir?',
        [
          'Yeni sanayi tesisleri kurmak tek başına ekonomik kalkınma için yeterli olmadığından, üretilen değerin adil paylaşımını güvenceleyen hukuki ve sosyal kurumlar oluşturulmadığında toplumsal gerginlikler yükselir.',
          'Hukuki ve sosyal kurumların güçlü olduğu ülkelerde yeni fabrika yatırımlarına ihtiyaç kalmaz.',
          'Ekonomik kalkınma sağlandığı anda bütün toplumsal gerilimler kendiliğinden sona erer.',
          'Adil paylaşım politikaları yalnızca sanayi üretiminin düşük olduğu toplumlarda uygulanır.',
          'Yeni fabrikaların sayısı arttıkça gelir dağılımı her zaman daha adil hâle gelir.',
        ],
        0,
        'A seçeneği hem fiziksel üretim tesislerinin tek başına yetmediğini hem de adil paylaşım kurumları eksikse toplumsal gerilimin artacağını eksiksiz birleştirmektedir.',
        'Cümle Birleştirme'
      ),
      qTurkce(
        9,
        5,
        'Orta',
        '(I) Çocuklara erken yaşta kitap sevgisi kazandırmanın en etkili yolu onlara okuma zorunluluğu dayatmak değildir. (II) Evde kitapların doğal bir yaşam parçası olduğunu gören çocuk, okumayı bir ödev değil keyifli bir keşif alanı olarak benimser. (III) Ebeveynlerin akşamları telefon yerine kitapla vakit geçirmesi bu anlamda sözlü öğütlerden çok daha inandırıcıdır. (IV) Böylece çocuk, taklit yoluyla kendiliğinden güçlü bir okuma merakı geliştirir. (V) Türkiye’de ilk çocuk dergisi Mümeyyiz adıyla on dokuzuncu yüzyılda yayımlanmıştır.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'Parçada çocuklarda okuma alışkanlığının aile içi rol modelliğiyle nasıl gelişeceği anlatılırken V. cümle ilk çocuk dergisi tarihine geçerek akışı bozmuştur.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        9,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?',
        [
          'Yapılan inceleme sonunda belgenin hiç bir hukuki geçerliliği olmadığı anlaşıldı.',
          'Söz konusu rapor, ilgili komisyon üyelerinin tamamı tarafından onaylandı.',
          'Bölgede yıllardır süregelen gelenekler yeni kuşaklara aktarılmaya devam ediyor.',
          'Toplantı salonuna giren davetliler, program kitapçıklarını girişteki masadan aldı.',
          'Araştırmacı, konuyla ilgili birçok kaynağa ulaşarak kapsamlı bir değerlendirme yaptı.',
        ],
        0,
        '"Hiçbir" sözcüğü bitişik yazılır ("hiç bir" ayrı yazımı yanlıştır).',
        'Yazım Kuralları — Belgisiz Sıfatlar'
      ),
      qTurkce(
        9,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde yapıca birleşik bir fiil kullanılmamıştır?',
        [
          'Müzedeki nadide el yazması eserler özenle korunan cam bölmelerde sergileniyordu.',
          'Yaşanan beklenmedik aksaklıklara rağmen ekip çalışmayı zamanında bitirebildi.',
          'Yönetim, uzun süren görüşmelerin ardından çalışanların haklı talebini kabul etti.',
          'Okurlar yazarın son kitabındaki yalın anlatımı kısa sürede gözden geçirdi.',
          'Kurul üyeleri toplantıda dile getirilen teknik uyarıları kesinlikle göz ardı etmedi.',
        ],
        0,
        '"Sergileniyordu" türemiş fiildir (sergi-le-n-); diğer seçeneklerde "bitirebildi" (kurallı birleşik), "kabul etti" (yardımcı fiilli), "gözden geçirdi" ve "göz ardı etmedi" (anlamca kaynaşmış) birleşik fiillerdir.',
        'Dil Bilgisi — Fiilde Yapı'
      ),
      qTurkce(
        9,
        8,
        'Orta',
        '(I) Halk müziği ezgileri yalnızca eğlence amacıyla yakılmış melodiler değildir. (II) Sözlü kültür geleneğinin güçlü olduğu dönemlerde göçler, kıtlıklar, ayrılıklar ve toplumsal değişimler bu ezgilerin dizelerinde saklanmıştır. (III) Modern konservatuvar binalarının akustik tasarımı ses mühendisleri tarafından hesaplanmaktadır. (IV) Bu yönüyle halk türküleri toplumun duygusal tarihini bugüne taşıyan canlı bir bellek gibidir. (V) Onları dinlemek, geçmiş kuşakların sevinç ve acılarına içeriden kulak vermektir.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        2,
        'Parçada türkülerin toplumsal hafıza işlevi anlatılırken III. cümlede modern binaların akustik tasarımına geçilmiştir.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        9,
        9,
        'İleri',
        '(I) Bir yöneticinin yetki devri yapabilmesi, sorumluluktan kaçtığı anlamına gelmez. (II) Böylece yönetici de günlük ayrıntılar içinde boğulmak yerine stratejik hedeflere odaklanma imkânı bulur. (III) Tersine ekip arkadaşlarının uzmanlığına güvendiğini ve kurumsal kapasiteyi büyütmek istediğini gösterir. (IV) Yetki verilen çalışanlar karar süreçlerine katıldıkça kuruma olan sahiplenme duyguları da güçlenir. (V) Bu yüzden sağlıklı işleyen bütün büyük yapılarda merkez ile birimler arasında dengeli bir yetki paylaşımı vardır.\nBu parçada anlam akışını sağlamak için hangi iki cümle yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'II ve IV', 'III ve IV', 'IV ve V'],
        1,
        'I’deki "...anlamına gelmez" ifadesini doğrudan III’teki "Tersine..." tamamlamalıdır; ardından IV ve II gelerek V. sonuç cümlesine bağlanır. II ve III yer değiştirmelidir.',
        'Paragraf Yapısı — Yer Değiştirme'
      ),
      qTurkce(
        9,
        10,
        'Orta',
        'Sözlü iletişimde yalnızca seçtiğimiz kelimeler değil, sesimizin tonu, duraklamalarımız ve beden dilimiz de mesajın anlamını kurar. Hatta kimi zaman aynı cümle, söyleniş biçimine göre sıcak bir destek ya da soğuk bir mesafe anlamına gelebilir. ----.\nBu parçanın sonuna anlam akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Dolayısıyla iletişimin etkisini belirleyen şey, söylenen söz kadar onun nasıl sunulduğudur',
          'Bu yüzden yazılı metinlerde noktalama işaretlerinin hiçbir önemi kalmamıştır',
          'Buna göre insanlar yalnızca aynı ses tonuna sahip kişilerle anlaşabilir',
          'Sonuçta beden dili bütün kültürlerde her zaman aynı anlama gelir',
          'Öyle ki kelimelerin sözlük anlamı konuşma sırasında tamamen geçersizleşir',
        ],
        0,
        'Parça sözün yanında sunuluş biçiminin (ton, duraklama, beden dili) anlamı belirlediğini anlattığından A seçeneği sonucu özetler.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        9,
        11,
        'Orta',
        'Kriz dönemlerinde alınan olağanüstü kararlar kısa vadede düzeni koruyabilir; ancak o geçici tedbirler kriz geçtikten sonra da kalıcı kurala dönüştürülürse sistemin doğal esnekliği kaybolur. Sağlıklı bir hukuk ve yönetim düzeni, istisnai dönem araçlarını olağan dönemin yerine koymama basiretini gösterebilmelidir.\nBu parçada asıl anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Olağanüstü koşullar için başvurulan geçici tedbirlerin normal dönemlerin kalıcı düzenine dönüştürülmesi sakıncalıdır.',
          'Kriz anlarında hiçbir olağanüstü idari karar alınmaması gerekir.',
          'Yönetim sistemleri ancak kalıcı yasaklarla düzenli biçimde işleyebilir.',
          'İstisnai tedbirler her zaman toplumun bütün kesimlerince aynı anda talep edilir.',
          'Olağan dönem kuralları kriz zamanlarında bütünüyle yürürlükten kaldırılmalıdır.',
        ],
        0,
        'Parça istisnai önlemlerin kalıcı hâle getirilmesinin düzenin esnekliğini bozacağını vurgulamaktadır.',
        'Ana Düşünce'
      ),
      qTurkce(
        9,
        12,
        'İleri',
        'Büyük şehirlerde tarihi yapıların çevresini yüksek gökdelenlerle sarmalamak, eski eserleri fiziksel olarak yıkmadan görünmez kılmanın modern yoludur. Bir anıt yalnızca kendi taşlarından ibaret değildir; çevresindeki gökyüzü payı, yaklaşım sokakları ve silüetiyle birlikte anlam kazanır. Yapının ölçeğini ezen bir çevre yapılaşması, tarihin nefes alma alanını daraltarak onu ruhsuz bir dekor nesnesine dönüştürür.\nBu parçada aşağıdakilerden hangisine değinilmemiştir?',
        [
          'Tarihî eserlerin yalnızca giriş ücretlerinin yüksek olması nedeniyle az ziyaret edildiğine',
          'Anıtların çevresindeki mekânsal silüetle bir bütün oluşturduğuna',
          'Aşırı yüksek yapılaşmanın tarihî dokunun görünürlüğünü gölgelediğine',
          'Fiziksel korumanın çevre ölçeği gözetilmediğinde yetersiz kaldığına',
          'Ölçek uyumsuzluğunun tarihî yapıyı anlamından koparıp sıradanlaştırdığına',
        ],
        0,
        'Ziyaret ücretleri veya ziyaretçi sayısına ilişkin bir ifade metinde yoktur.',
        'Paragrafta Değinilmeyen Düşünce'
      ),
      qTurkce(
        9,
        13,
        'Orta',
        'Kimi yazarlar düşüncelerini süslü ve ağır yabancı tamlamaların arkasına gizleyerek metinlerine bilimsel bir derinlik kattıklarını sanırlar. Oysa düşüncesi gerçekten berrak olan bir kalem, en karmaşık kavramları bile duru, anlaşılır ve ölçülü bir Türkçeyle ifade edebilir. Anlaşılması güç bir dil çoğu zaman düşüncenin yüksekliğinden değil, kavrayışın bulanıklığından kaynaklanır.\nBu parçada yazarın eleştirdiği tutum aşağıdakilerden hangisidir?',
        [
          'Düşünsel yetersizliği ağır ve yapay bir söz kalabalığıyla örtmeye çalışmak',
          'Bilimsel metinlerde yabancı dildeki terimlerin Türkçe karşılıklarını üretmek',
          'Karmaşık konuları okurun anlayabileceği sade cümlelerle açıklamak',
          'Yazma sürecinde cümlelerin anlam açıklığını tekrar tekrar gözden geçirmek',
          'Farklı bilim dallarından ortak kavramlar kullanarak metin kaleme almak',
        ],
        0,
        'Yazar süslü ve anlaşılmaz dilin derinlik değil kavrayış bulanıklığı işareti olduğunu söyleyerek yapay ağdalı anlatımı eleştirmektedir.',
        'Eleştirilen Anlatım Tutumu'
      ),
      qTurkce(
        9,
        14,
        'İleri',
        'Bir konuda uzmanlaşmak bireye kendi alanında keskin bir görüş kazandırırken, aynı zamanda diğer disiplinlerin sorularına karşı bir körlük de doğurabilir. Sorunları yalnızca kendi mesleki merceğinden okuyan uzman, bütünü oluşturan diğer parçaları tali ayrıntı gibi görür. Bu nedenle çağdaş problemlerin çözümü, uzmanlık derinliğini disiplinler arası merakla birleştirebilen zihinlere ihtiyaç duyar.\nBu parçadan aşağıdakilerden hangisi çıkarılabilir?',
        [
          'Tek bir alandaki derin bilgi, farklı disiplinlerle diyalog kurulmadığında karmaşık sorunları kavramada yetersiz kalabilir.',
          'Akademik eğitimde uzmanlaşma programları tamamen kaldırılmalıdır.',
          'Disiplinler arası çalışma yapan araştırmacılar kendi alanlarında derinleşemezler.',
          'Her uzman bütün meslek dallarında aynı düzeyde uygulama deneyimine sahip olmalıdır.',
          'Karmaşık toplumsal sorunların yalnızca tek bir teknik yanıtı vardır.',
        ],
        0,
        'Parçada uzmanlaşmanın tek başına "körlük" üretebildiği ve disiplinler arası merakla dengelenmesi gerektiği anlatılmaktadır.',
        'Paragraftan Çıkarılacak Yargı'
      ),
      qTurkce(
        9,
        15,
        'Orta',
        T9_PARCA_15_16 +
          '\n\nBu parçaya göre başarı hikâyelerinin anlatımında sıkça yapılan temel hata aşağıdakilerden hangisidir?',
        [
          'Sonuç anını parlatırken başarıyı hazırlayan uzun emek, tekrar ve disiplin sürecini gözden kaçırmak',
          'Başarılı kişilerin çocukluk yıllarını gereğinden fazla ayrıntıyla anlatmak',
          'Çalışma disiplininin doğuştan gelen şans faktöründen daha az etkili olduğunu savunmak',
          'Sadece takım sporlarındaki kolektif başarıları bireysel çabalardan üstün tutmak',
          'Hazırlık aşamasındaki hataları gizleyip yalnızca istatistiksel verileri sunmak',
        ],
        0,
        'Metin zirveye ulaşılan son anın parlatılıp arka plandaki hazırlık, sabır ve tekrar disiplininin göz ardı edilmesini eleştirir.',
        'Çoklu Paragraf Analizi — Süreç ve Sonuç'
      ),
      qTurkce(
        9,
        16,
        'İleri',
        T9_PARCA_15_16 +
          '\n\nBu parçada geçen "emeğin yerine şansı koyan yüzeysel bir hayranlık" ifadesiyle anlatılmak istenen durum aşağıdakilerden hangisidir?',
        [
          'Uzun süreli çabayı görmeyip başarıyı anlık bir rastlantı veya mucize gibi değerlendirmek',
          'Yetenekli bireylerin başarılarını şans oyunlarına benzetmek',
          'Başarıya ulaşan kişilerin çalışma yöntemlerini herkesle paylaşmaması',
          'Sınav sistemlerinde tesadüfi soruların belirleyici rol oynaması',
          'Rekabet ortamında çalışanların birbirinin başarısını küçümsemesi',
        ],
        0,
        'Süreçteki emeği göremeyen bakış, ani yükselişi bir birikim sonucu değil rastlantısal şans olarak görüp yüzeysel bir hayranlığa kapılır.',
        'Çoklu Paragraf Analizi — Kavram Yorumu'
      ),
      qTurkce(
        9,
        17,
        'Orta',
        T9_MANTIK_17_20 +
          '\n\nVerilen bilgilere göre sporcuların 1. sıradan 5. sıraya kadar derece ve il dağılımı aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          '1: Gökhan (Adana) — 2: Hakan (Bursa) — 3: Jale (Edirne) — 4: İrem (İzmir) — 5: Fatih (Konya)',
          '1: Hakan (Adana) — 2: Jale (Bursa) — 3: Gökhan (Edirne) — 4: İrem (İzmir) — 5: Fatih (Konya)',
          '1: Gökhan (Adana) — 2: Fatih (Bursa) — 3: Hakan (Edirne) — 4: İrem (İzmir) — 5: Jale (Konya)',
          '1: Gökhan (Adana) — 2: Hakan (Bursa) — 3: İrem (İzmir) — 4: Jale (Edirne) — 5: Fatih (Konya)',
          '1: Fatih (Konya) — 2: Hakan (Bursa) — 3: Jale (Edirne) — 4: İrem (İzmir) — 5: Gökhan (Adana)',
        ],
        0,
        '1=Adana, 2=Bursa, 4=İrem’dir. Hakan, Edirne’den katılan Jale’den bir sıra yukarıda (bitişik Hakan->Jale) olduğuna göre boş sıralar {1,2,3,5} içinden bitişik (1,2) veya (2,3) olabilir. Eğer (1,2) olsaydı 2=Jale(Edirne) olurdu ki 2=Bursa ile çelişir! Öyleyse 2=Hakan(Bursa), 3=Jale(Edirne)’dir. 1. sırada Adana olduğundan ve Fatih(Konya) 1. olamadığından 5=Fatih(Konya), 1=Gökhan(Adana) ve 4=İrem(İzmir) olur.',
        'Sözel Mantık — Derece ve Şehir Sıralaması'
      ),
      qTurkce(
        9,
        18,
        'İleri',
        T9_MANTIK_17_20 + '\n\nBuna göre 1. olan sporcu ve 4. olan İrem’in katıldığı il sırasıyla aşağıdakilerden hangisidir?',
        [
          'Gökhan — İzmir',
          'Hakan — İzmir',
          'Gökhan — Konya',
          'Fatih — İzmir',
          'Gökhan — Edirne',
        ],
        0,
        'Yarışmada 1. Gökhan (Adana) olurken, 4. olan İrem İzmir’den katılmaktadır.',
        'Sözel Mantık — İkili Tespiti'
      ),
      qTurkce(
        9,
        19,
        'Orta',
        T9_MANTIK_17_20 + '\n\nBuna göre Fatih yarışmayı kaçıncı sırada tamamlamıştır?',
        ['5.', '1.', '2.', '3.', '4.'],
        0,
        'Fatih Konya’dan katılıp yarışmayı 5. sırada tamamlamıştır.',
        'Sözel Mantık — Sıra Bulma'
      ),
      qTurkce(
        9,
        20,
        'İleri',
        T9_MANTIK_17_20 + '\n\nVerilen bilgilere göre aşağıdakilerden hangisi YANLIŞTIR?',
        [
          'Jale Bursa ilinden katılmış ve 3. olmuştur.',
          'Hakan, Edirne’den katılan Jale’nin hemen üstündedir.',
          'Gökhan en yüksek puanı alarak 1. olmuştur.',
          'İrem, Fatih’ten daha yüksek bir derece elde etmiştir.',
          'Bursa’dan katılan sporcu 2. sırada yer almıştır.',
        ],
        0,
        'Jale 3. olmuştur ancak Bursa’dan değil Edirne’den katılmıştır; Bursa’dan katılan Hakan 2. sıradadır.',
        'Sözel Mantık — Yanlış İfade'
      ),
    ]
  ),
  buildTurkcePack(
    10,
    'Türkçe Test 10: Akademik Anlam, Yapı, Paragraf ve Sözel Mantık X',
    'ÖSYM Kaymakamlık düzeyinde anlam bütünlüğü, yazım-anlatım, paragraf ve kursiyer-zaman mantığı',
    [
      qTurkce(
        10,
        1,
        'Orta',
        'Bir metnin anlaşılır olması, yalnızca basit cümlelerden oluşmasıyla değil; düşünceler arasındaki geçişlerin ---- biçimde kurulması ve gereksiz yinelemelerden ---- sağlanır.',
        [
          'tutarlı — arındırılmasıyla',
          'karmaşık — beslenmesiyle',
          'rastgele — uzaklaşmasıyla',
          'kopuk — yararlanılmasıyla',
          'örtük — çoğaltılmasıyla',
        ],
        0,
        'Anlaşılırlık düşünceler arası geçişlerin "tutarlı" kurulması ve gereksiz tekrarlardan "arındırılmasıyla" sağlanır.',
        'Boşluk Doldurma — Metin Tutarlılığı'
      ),
      qTurkce(
        10,
        2,
        'İleri',
        'Kamu yönetiminde yalnızca kurallara harfiyen uymak bazen yeterli olmaz; yöneticinin beklenmedik kriz anlarında mevzuatın ruhunu gözeterek ---- inisiyatif alabilmesi de kamu yararını ---- temel bir koşuldur.',
        [
          'ölçülü — korumanın',
          'keyfî — sınırlandırmanın',
          'kapsamsız — ertelemenin',
          'katı — değiştirmenin',
          'düzensiz — zedelemenin',
        ],
        0,
        'Krizde mevzuatın ruhunu gözeterek "ölçülü" inisiyatif almak kamu yararını "korumanın" koşuludur.',
        'Boşluk Doldurma — Kamu Yararı'
      ),
      qTurkce(
        10,
        3,
        'Orta',
        '"Kelimeleri tartmadan konuşanlar, sonradan özür dileseler bile sözün bıraktığı izi silemezler." cümlesindeki "kelimeleri tartmadan konuşmak" sözüyle anlatılmak istenen nedir?',
        [
          'Sözlerin muhatapta uyandıracağı etkiyi ve olası sonuçları önceden düşünmeden aceleyle konuşmak',
          'Konuşma sırasında ses düzeyini kalabalığa göre ayarlayamamak',
          'Cümlelerde yabancı kökenli kelimeleri gereğinden fazla kullanmak',
          'Topluluk karşısında hazırlıksız biçimde kısa bir teşekkür konuşması yapmak',
          'Aynı düşünceyi farklı örneklerle yeniden ifade etmek',
        ],
        0,
        'Kelimeleri tartmak, söylemeden önce sözün anlam ağırlığını ve karşı tarafta doğuracağı etkiyi ölçüp biçmek demektir.',
        'Söz Öbeği Anlamı'
      ),
      qTurkce(
        10,
        4,
        'İleri',
        '"Doğayı yalnızca ekonomik bir hammadde deposu gibi gören bakış, kısa vadede üretim artışı sağlasa da uzun vadede kendi yaşam temelini tüketir." cümlesinden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?',
        [
          'Doğal kaynakların sınırsız tüketimine dayalı üretim anlayışı uzun dönemde sürdürülebilir değildir.',
          'Ekonomik üretim faaliyetlerinin tamamı doğayı bütünüyle yok eder.',
          'Doğayı koruma politikaları sanayi üretimini her zaman tamamen durdurur.',
          'Kısa vadede verimli olan bütün yatırımlar gelecek kuşaklara kalıcı refah bırakır.',
          'Tarımsal üretim yalnızca hammadde ithalatıyla artırılabilir.',
        ],
        0,
        'Cümle doğayı salt hammadde deposu sayan anlayışın uzun vadede kendi yaşam temelini tükettiğini, yani sürdürülemez olduğunu kesin biçimde belirtmektedir.',
        'Cümleden Kesin Çıkarım'
      ),
      qTurkce(
        10,
        5,
        'Orta',
        '(I) Bir toplumda güven duygusu yalnızca bireysel ahlakla açıklanamaz. (II) Kuralların herkese eşit uygulandığı ve sözleşmelerin korunduğu hukuki ortam da bu güvenin temel direğidir. (III) İnsanlar adaletin işlediğine inandığında risk almaktan ve uzun vadeli iş birliği kurmaktan çekinmezler. (IV) Böylece kurumsal güven, hem toplumsal barışı hem de ekonomik girişimciliği birlikte besler. (V) Üstelik son yıllarda şehirler arası otoyollarda elektronik ücret toplama sistemleri yaygınlaşmıştır.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası kurumsal ve hukuki güvenin toplumsal/ekonomik etkisini incelerken V. cümle otoyol ücret sistemine geçmektedir.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        10,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde yazım veya noktalama açısından bir YANLIŞLIK yapılmıştır?',
        [
          'Yeni yayımlanan yönetmeliğin 5’inci maddesin de başvuru süreleri ayrıntılı biçimde düzenlenmiş.',
          'Araştırma ekibi, saha çalışmalarını tamamladıktan sonra bulguları rapor hâlinde sundu.',
          'Yazar; şiir, deneme ve eleştiri türlerinde kaleme aldığı metinlerle tanınıyordu.',
          'Türkiye’nin pek çok bölgesinde kırsal kalkınmayı destekleyen projeler uygulanıyor.',
          'Toplantıda söz alan temsilciler, ortak karar metni üzerinde uzlaştıklarını bildirdi.',
        ],
        0,
        '"maddesin de" ifadesinde bulunma durumu eki (-de) sözcüğe bitişik yazılmalıdır ("maddesinde").',
        'Yazım Kuralları — Bulunma Hâli Eki'
      ),
      qTurkce(
        10,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde "gereksiz sözcük kullanımından" kaynaklanan bir anlatım bozukluğu vardır?',
        [
          'Toplantıda alınan kararların mutlaka kesinlikle bütün birimlerce uygulanması istendi.',
          'Uzun süren bekleyişin ardından beklenen resmî açıklama nihayet kamuoyuna duyuruldu.',
          'Kütüphane arşivindeki eski dergiler uzman ekiplerce tek tek tasnif edildi.',
          'Bölgedeki tarımsal üretimi artırmak için modern sulama kanalları inşa edildi.',
          'Sanatçı, son sergisinde doğa ve insan ilişkisini çarpıcı renklerle yorumladı.',
        ],
        0,
        '"Mutlaka" ve "kesinlikle" sözcükleri aynı anlamı taşıdığından bir arada kullanılması gereksiz sözcük (duruluk ilkesine aykırılık) bozukluğudur.',
        'Anlatım Bozukluğu — Gereksiz Sözcük'
      ),
      qTurkce(
        10,
        8,
        'Orta',
        '(I) Şiir çevirisi, düzyazı çevirisine kıyasla çok daha hassas bir denge gerektirir. (II) Çünkü şiirde anlam yalnızca sözcüklerin sözlük karşılıklarında değil, ses tekrarlarında, ölçüde ve dizelerin sessiz boşluklarında da gizlidir. (III) Günümüzde dijital kitap platformları okurlara binlerce esere aynı anda ulaşma imkânı tanımaktadır. (IV) Çevirmen yalnızca anlamı aktarıp ritmi feda ettiğinde, ortaya çıkan metin şiir olma niteliğini yitirir. (V) Bu yüzden pek çok şair, iyi bir şiir çevirisinin neredeyse yeni bir şiir yazmak kadar yaratıcı bir çaba olduğunu savunur.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        2,
        'Parça şiir çevirisinin zorluklarını ve ses-anlam dengesini anlatırken III. cümlede dijital kitap platformlarına geçilmiştir.',
        'Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        10,
        9,
        'İleri',
        '(I) Bir araştırmaya başlarken önceden kesin bir sonuca varmış olmak nesnelliği tehlikeye atar. (II) Böylece başlangıçta gözden kaçan küçük veriler bile araştırmacıyı daha sağlam bir açıklamaya götürebilir. (III) Çünkü peşin hükümle yola çıkan kişi yalnızca kendi tezini destekleyen kanıtları görme eğilimine girer. (IV) Oysa bilimsel merak, kanıtlar bizi nereye götürüyorsa oraya gitmeye hazır açık bir zihin gerektirir. (V) Gerçek keşifler de çoğu zaman beklenmedik sonuçları reddetmeyen bu açık zihin sayesinde doğar.\nBu parçada anlam akışını sağlamak için hangi iki cümle yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'II ve IV', 'III ve IV', 'IV ve V'],
        2,
        'I. cümleden sonra "Çünkü peşin hükümle..." (III) ve "Oysa bilimsel merak..." (IV) gelmeli, ardından "Böylece başlangıçta gözden kaçan..." (II) cümlesi IV’ü açıklamalı ve V ile bitmelidir; yani II ve IV yer değiştirmelidir.',
        'Paragraf Yapısı — Yer Değiştirme'
      ),
      qTurkce(
        10,
        10,
        'Orta',
        '----. Çünkü bir mesleğin yalnızca teknik kurallarını öğrenmek, beklenmedik durumlar karşısında doğru karar verebilmek için yeterli değildir. Meslek etiği ise kuralların suskun kaldığı gri alanlarda çalışana neyin hakkaniyetli, neyin sorumluluk bilinciyle uyumlu olduğunu gösteren iç pusula işlevi görür.\nBu parçanın başına düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Mesleki donanım, etik değerlerle desteklenmediğinde zorlu karar anlarında eksik kalır',
          'Teknolojik gelişmeler bütün mesleklerde etik kurallara duyulan ihtiyacı ortadan kaldırmıştır',
          'Yalnızca yazılı kurallara uymak çalışanları her türlü mesleki hatadan korur',
          'Meslek seçimi yaparken bireylerin yalnızca gelir beklentisini dikkate alması doğaldır',
          'Gri alanların bulunduğu bütün işlerde karar yetkisi tek bir kişiye devredilmelidir',
        ],
        0,
        'Giriş cümlesinden hemen sonraki "Çünkü..." açıklaması teknik bilginin tek başına yetmediğini ve meslek etiğinin gerekliliğini anlattığı için A seçeneği parçanın en uygun giriş cümlesidir.',
        'Paragraf Girişi Tamamlama'
      ),
      qTurkce(
        10,
        11,
        'Orta',
        'Kalabalıkların beğenisini kazanmak uğruna kendi özgün sesinden ödün veren bir sanatçı, kısa süreli bir görünürlük elde etse de uzun vadede kimliğini yitirir. Çünkü popüler beklentiler rüzgâr gibi sürekli yön değiştirirken, sanatçıyı ayakta tutan asıl dayanak kendi iç tutarlılığı ve samimi arayışıdır.\nBu parçadan çıkarılabilecek temel düşünce aşağıdakilerden hangisidir?',
        [
          'Sanatçının kalıcılığı, geçici popüler beklentilere göre şekil değiştirmesinde değil kendi özgün çizgisine sadık kalmasındadır.',
          'Geniş kitleler tarafından sevilen eserlerin hiçbiri sanatsal nitelik taşımaz.',
          'Sanatçılar yapıtlarını yayımlamadan önce mutlaka halk oylamasına sunmalıdır.',
          'Zamanla okur beğenileri değişse bile sanatçının üslubu hiçbir şekilde gelişmemelidir.',
          'Yalnızca çok az kişi tarafından anlaşılan eserler gelecek kuşaklara kalabilir.',
        ],
        0,
        'Parça geçici popülerlik uğruna özgünlükten vazgeçmemeyi, kalıcılığın iç tutarlılığa bağlı olduğunu vurgulamaktadır.',
        'Ana Düşünce'
      ),
      qTurkce(
        10,
        12,
        'İleri',
        'Sürdürülebilir tarım yalnızca kimyasal ilaç kullanımını azaltmaktan ibaret değildir; toprağın biyolojik canlılığını korumayı, su döngüsünü gözetmeyi ve yerel tohum çeşitliliğini yaşatmayı da kapsar. Tek tip ürüne dayalı yoğun tarım kısa dönemde yüksek verim sağlasa bile toprağı yorarak ekosistemi hastalıklara karşı savunmasız bırakır. Bu yüzden tarımsal politikalar bugünün rekoltesiyle birlikte gelecek on yılların toprak sağlığını da hesaba katmalıdır.\nBu parçada aşağıdakilerden hangisine değinilmemiştir?',
        [
          'Sürdürülebilir tarım ürünlerinin ihracat fiyatlarının diğer ürünlerden her zaman düşük olduğuna',
          'Sürdürülebilir tarımın çok boyutlu bir doğa koruma anlayışı içerdiğine',
          'Tek ürünlü yoğun tarımın kısa vadede yüksek verim verse de toprağı yıprattığına',
          'Yerel tohum çeşitliliğinin korunmasının önemine',
          'Tarım politikalarının uzun dönemli toprak sağlığını gözetmesi gerektiğine',
        ],
        0,
        'İhracat fiyatlarıyla ilgili herhangi bir karşılaştırma parçada bulunmamaktadır.',
        'Paragrafta Değinilmeyen Yargı'
      ),
      qTurkce(
        10,
        13,
        'Orta',
        'Okullar yalnızca sınavlarda sorulan çoktan seçmeli sorulara hızlı yanıt yetiştirme becerisi kazandırdığında, genç zihinler bilgiyi merakla keşfetmek yerine elenecek bir engel gibi görmeye başlar. Oysa eğitimin asıl amacı doğru seçeneği işaretleme hızı değil, karşılaşılan yeni bir sorunu nedenleriyle kavrayıp çözüm üretebilme yetkinliğidir.\nBu parçada yazarın eleştirdiği eğitim anlayışı aşağıdakilerden hangisidir?',
        [
          'Anlamaya ve problem çözmeye dayalı öğrenme yerine salt test hızına odaklanan sınavcı anlayış',
          'Öğrencilerin araştırma yaparken farklı kaynakları karşılaştırmasını isteyen yöntem',
          'Sınıflarda grup tartışmaları ve proje çalışmalarına yer veren eğitim modeli',
          'Bilimsel deneylerin uygulamalı laboratuvar ortamında yapılmasını savunan yaklaşım',
          'Değerlendirme süreçlerinde öğrencilerin yorum gücünü ölçen açık uçlu sorular kullanmak',
        ],
        0,
        'Yazar test tekniğine ve hızlı şık işaretlemeye sıkışan ezberci yaklaşımı eleştirip kavrama ve problem çözme yetkinliğini savunmaktadır.',
        'Eleştirilen Eğitim Anlayışı'
      ),
      qTurkce(
        10,
        14,
        'İleri',
        'Bir liderin gerçek gücü, her görüşüne tereddütsüz alkış tutan bir çevre kurmasında değil, hatalı bir kararın eşiğindeyken kendisine çekinmeden itiraz edebilen dürüst çalışma arkadaşlarına alan açmasında görülür. Yalnızca onay sözcükleri duymak isteyen yönetici, kendi yanlışlarını görme fırsatını elinden kaçırır; oysa yapıcı eleştiriye kulak veren yönetim kendini sürekli onarabilir.\nBu parçadan aşağıdakilerden hangisi çıkarılabilir?',
        [
          'Eleştirel geri bildirime açık yönetim kültürü, hataların erken fark edilmesini ve kurumsal düzeltmeyi sağlar.',
          'Çalışanların yöneticilerine her konuda koşulsuz onay vermesi ekip uyumunu güçlendirir.',
          'Yapıcı eleştirilerin bulunduğu kurumlarda karar alma süreçleri daima kilitlenir.',
          'İyi bir lider tüm kararları ekip arkadaşlarına danışmadan tek başına almalıdır.',
          'Kurum içi uyumu korumanın tek yolu hataları çalışanlardan gizlemektir.',
        ],
        0,
        'Parça dürüst itiraza ve yapıcı eleştiriye açık liderliğin kendini onarma ve hataları görme fırsatı yarattığını ifade etmektedir.',
        'Paragraftan Çıkarılacak Yargı'
      ),
      qTurkce(
        10,
        15,
        'Orta',
        T10_PARCA_15_16 +
          '\n\nBu parçaya göre ezbere dayalı öğretim ile soru sormayı teşvik eden öğretim arasındaki temel fark nedir?',
        [
          'Ezberci model geçici bilgi yüklerken, soru sormayı teşvik eden yaklaşım bağımsız düşünme ve problem çözme becerisi kazandırır',
          'Ezberci öğretim yalnız sayısal derslerde, sorgulayıcı öğretim yalnız sözel derslerde uygulanır',
          'Soru sormaya dayalı eğitim öğrencilerin sınav başarısını her koşulda düşürür',
          'Ezbere dayalı model öğrencilere ömür boyu kullanabilecekleri kalıcı yöntemler sunar',
          'Her iki yöntem de yalnızca öğretmenin aktif olduğu tek yönlü bir aktarıma dayanır',
        ],
        0,
        'Metin ezberci modelin geçici tanımlarla zihni doldurduğunu, soru sorma kültürünün ise ömür boyu sürecek "düşünme pusulası" kazandırdığını karşılaştırmaktadır.',
        'Çoklu Paragraf Analizi — Eğitim Yaklaşımları'
      ),
      qTurkce(
        10,
        16,
        'İleri',
        T10_PARCA_15_16 +
          '\n\nBu parçanın son cümlesindeki "eğitimin asıl başarısı sınav akşamı değil, öğrenci kendi başına yeni bir sorunla karşılaştığında ortaya çıkar" yargısıyla aşağıdakilerden hangisi vurgulanmaktadır?',
        [
          'Öğrenmenin gerçek ölçütünün kalıpları hatırlamak değil, kazanılan bilgiyi yeni ve özgün durumlara aktarabilmek olduğu',
          'Sınavların tamamen kaldırılarak öğrencilere hiçbir ölçme yapılmaması gerektiği',
          'Öğrencilerin okul yıllarında mutlaka bireysel çalışma odalarına sahip olması gerektiği',
          'Akşam saatlerinde yapılan sınavların gündüz yapılanlara göre daha zor olduğu',
          'Öğretmenlerin öğrencilere yeni sorunlar çözmede kesinlikle yardımcı olmaması gerektiği',
        ],
        0,
        'Gerçek eğitimin sınav anındaki geçici tekrarla değil, yeni ve alışılmadık durumlarda bağımsız problem çözme becerisiyle ölçüldüğü vurgulanmaktadır.',
        'Çoklu Paragraf Analizi — Yargı Yorumu'
      ),
      qTurkce(
        10,
        17,
        'Orta',
        T10_MANTIK_17_20 +
          '\n\nVerilen bilgilere göre kursiyerlerin zaman grupları ve kurs dağılımı aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Sabah: Pelin (Resim), Mert (Müzik) — Öğleden Sonra: Onur (Tiyatro), Nisa (Müzik), Rüzgar (Resim)',
          'Sabah: Pelin (Müzik), Mert (Resim) — Öğleden Sonra: Onur (Tiyatro), Nisa (Resim), Rüzgar (Müzik)',
          'Sabah: Nisa (Müzik), Pelin (Resim) — Öğleden Sonra: Onur (Tiyatro), Mert (Müzik), Rüzgar (Resim)',
          'Sabah: Pelin (Resim), Rüzgar (Müzik) — Öğleden Sonra: Onur (Tiyatro), Mert (Müzik), Nisa (Resim)',
          'Sabah: Onur (Tiyatro), Pelin (Resim) — Öğleden Sonra: Mert (Müzik), Nisa (Müzik), Rüzgar (Resim)',
        ],
        0,
        'Onur=Öğleden Sonra(Tiyatro — Tiyatro doldu). Pelin=Sabah, Müzik değil -> Pelin=Sabah(Resim). Resim’de 1 yer kaldığı için aynı kursta olan Mert ve Nisa kesinlikle Müzik kursundadır; biri Sabah biri Öğleden Sonra grubundadır. Rüzgar Öğleden Sonra grubunda ve Müzik’te değildir -> Rüzgar=Öğleden Sonra(Resim). Mert, Onur(Öğleden Sonra) ile aynı grupta olmadığından Mert=Sabah(Müzik), Nisa=Öğleden Sonra(Müzik) olarak kesinleşir.',
        'Sözel Mantık — Zaman ve Kurs Gruplama'
      ),
      qTurkce(
        10,
        18,
        'İleri',
        T10_MANTIK_17_20 + '\n\nBuna göre Pelin ve Rüzgar hangi kursa kayıtlıdırlar?',
        [
          'Her ikisi de Resim kursundadır.',
          'Her ikisi de Müzik kursundadır.',
          'Pelin Resim, Rüzgar Müzik kursundadır.',
          'Pelin Müzik, Rüzgar Tiyatro kursundadır.',
          'Pelin Tiyatro, Rüzgar Resim kursundadır.',
        ],
        0,
        'Pelin Sabah grubunda Resim, Rüzgar ise Öğleden Sonra grubunda Resim kursundadır.',
        'Sözel Mantık — Ortak Kurs Tespiti'
      ),
      qTurkce(
        10,
        19,
        'Orta',
        T10_MANTIK_17_20 + '\n\nBuna göre Öğleden Sonra grubunda yer alan üç kursiyer kimlerdir?',
        [
          'Onur, Nisa ve Rüzgar',
          'Mert, Onur ve Pelin',
          'Pelin, Nisa ve Rüzgar',
          'Mert, Nisa ve Onur',
          'Mert, Pelin ve Rüzgar',
        ],
        0,
        'Sabah grubunda Pelin ve Mert; Öğleden Sonra grubunda ise Onur, Nisa ve Rüzgar yer almaktadır.',
        'Sözel Mantık — Zaman Grubu Üyeleri'
      ),
      qTurkce(
        10,
        20,
        'İleri',
        T10_MANTIK_17_20 + '\n\nAşağıdaki ifadelerden hangisi verilen bilgilere göre YANLIŞTIR?',
        [
          'Mert ve Rüzgar aynı zaman grubunda yer almaktadır.',
          'Mert ile Nisa Müzik kursuna kayıtlıdır.',
          'Sabah grubunda Resim ve Müzik kurslarından birer kişi vardır.',
          'Nisa ve Onur Öğleden Sonra grubundadır.',
          'Pelin, Nisa’dan farklı bir zaman grubunda eğitim almaktadır.',
        ],
        0,
        'Mert Sabah grubunda, Rüzgar ise Öğleden Sonra grubundadır; dolayısıyla aynı zaman grubunda değillerdir.',
        'Sözel Mantık — Yanlış İfade'
      ),
    ]
  ),
];
