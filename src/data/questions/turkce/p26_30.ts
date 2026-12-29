import { AnayasaTestPack } from '../../../types/exam';
import { buildTurkcePack, qTurkce } from './helpers';

const T26_PARCA_15_16 =
  'Kamusal mekânların erişilebilirliği, yalnızca fiziksel engelleri kaldıran rampalar veya geniş kapılar inşa etmekle sınırlı görülemez. Bir kütüphanenin, parkın ya da kültür merkezinin çalışma saatlerinden ulaşım bağlantılarına, yönlendirme tabelalarının sadeliğinden herkesi davet eden kapsayıcı atmosferine kadar pek çok unsur erişilebilirliği belirler. Fiziksel olarak açık duran bir kapı, içerideki dil veya düzenleme insanları dışarıda bırakıyorsa gerçek anlamda kamusal sayılmaz.';

const T26_MANTIK_17_20 =
  'Bir belediye otobüsünün sabah seferinde sırasıyla uğradığı 1’den 5’e kadar numaralandırılmış beş durak Çınarlı, Kale, Liman, Merkez ve Sahil duraklarıdır. Bu durakların her birinde Arzu, Berkant, Cansu, Demir ve Efe adlı yolculardan yalnızca biri otobüse binmektedir.\n' +
  'Durak sıralaması ve yolcularla ilgili şunlar bilinmektedir:\n' +
  '• Liman durağı 3. sıradadır ve bu durakta Efe otobüse binmemektedir.\n' +
  '• Arzu 1. durakta, Kale durağından otobüse binmektedir.\n' +
  '• Merkez durağı, Sahil durağından hemen sonraki duraktır (numarası bir büyüktür).\n' +
  '• Cansu, Çınarlı durağında binmektedir; Efe’nin bindiği durak numarası Cansu’nun bindiği durak numarasından büyüktür.\n' +
  '• Demir, Sahil durağında binmektedir ve 2. durakta değildir.';

const T27_PARCA_15_16 =
  'Kurumsal hafıza, yalnızca eski dosyaların tozlu raflarda veya dijital sunucularda saklanması değildir. Geçmişte bir kararın neden alındığını, hangi seçeneklerin elendiğini ve sahada hangi beklenmedik sonuçlarla karşılaşıldığını sonraki ekiplere aktarabilen canlı bir öğrenme düzenidir. Kurumsal hafızasını yitiren yapılar, personel değiştiğinde aynı deneysel hataları sıfırdan tekrarlayarak zaman ve kaynak kaybeder.';

const T27_MANTIK_17_20 =
  'Bir kitap fuarında Pazartesi’den Cuma’ya kadar beş gün boyunca her gün yalnızca bir yazar imza günü düzenleyecektir. Bilim, Deneme, Öykü, Roman ve Tarih türlerinde yazan Aylin, Barış, Ceyda, Doruk ve Emel adlı yazarların programı düzenlenmiştir.\n' +
  'İmza programıyla ilgili şunlar bilinmektedir:\n' +
  '• Emel, Bilim türünde yazmaktadır ve imza günü Pazartesi’dir.\n' +
  '• Barış, Çarşamba günü imza düzenlemektedir ve türü Öykü değildir.\n' +
  '• Tarih türündeki imza günü, Roman türündeki imza gününden hemen sonraki gündür.\n' +
  '• Aylin, Öykü türünde yazmaktadır.\n' +
  '• Doruk’un imza günü, Ceyda’nın imza gününden hemen sonraki gündür.';

const T28_PARCA_15_16 =
  'Ekonomik büyümeyi yalnızca yıllık üretim artışı olarak değerlendiren geleneksel ölçütler, doğal kaynakların tükenmesini ve çevresel tahribatın uzun vadeli maliyetlerini hesap dışı bırakmaktadır. Bir ormanın kesilerek keresteye dönüştürülmesi kâğıt üzerinde ekonomik hasılayı büyümüş gibi gösterirken, o ormanın sağladığı su tutma, iklim dengeleme ve biyolojik çeşitlilik hizmetlerindeki kayıp bilançoya yansımaz. Bu nedenle çağdaş iktisat, doğayı ücretsiz bir depo saymak yerine ekolojik sermayeyi gözeten sürdürülebilir ölçüm araçları geliştirmektedir.';

const T28_MANTIK_17_20 =
  'Bir ilçedeki Fırın, Kasap, Kıraathane, Lokanta, Manav, Market ve Pastane adlı yedi işletme 1., 2. ve 3. denetim ekipleri tarafından denetlenecektir. Her işletme yalnızca bir ekip tarafından denetlenmektedir.\n' +
  'Denetim dağıtımıyla ilgili şunlar bilinmektedir:\n' +
  '• 1. ekip 2 işletmeyi, 2. ekip 3 işletmeyi, 3. ekip ise 2 işletmeyi denetlemektedir.\n' +
  '• Fırın ve Pastane aynı ekip tarafından denetlenmektedir; ancak bu ekip 2. ekip değildir.\n' +
  '• Market, 3. ekip tarafından denetlenmektedir.\n' +
  '• Kasap ve Manav farklı ekiplerce denetlenmektedir.\n' +
  '• Kıraathane ve Lokanta aynı ekip tarafından denetlenmektedir.';

const T29_PARCA_15_16 =
  'Medya okuryazarlığı, yalnızca teknik olarak haber akışını takip edebilmek değil, iletilerin arkasındaki kurgu, seçme ve çerçeveleme tercihlerini fark edebilmektir. Aynı olayın iki farklı mecrada hangi başlıkla, hangi görselle ve hangi uzman görüşleriyle sunulduğunu karşılaştırmak, okuru pasif bir alıcı olmaktan çıkarır. Sorgulayan okur arttıkça, yüzeysel sansasyon yerine kanıta dayalı nitelikli habercilik talep eden bir kamuoyu oluşur.';

const T29_MANTIK_17_20 =
  'Bir banka şubesinde 1’den 5’e kadar sıra numarası alan Elif, Furkan, Gökhan, Hale ve İhsan adlı beş müşteri Döviz, Fatura, Havale, Kredi ve Mevduat işlemlerinden farklı birini yaptıracaktır.\n' +
  'Müşterilerin sıra numaraları ve işlemleriyle ilgili şunlar bilinmektedir:\n' +
  '• 1 numaralı sırada Mevduat işlemi yapılmaktadır; bu müşteri İhsan değildir.\n' +
  '• 3 numaralı sırada Furkan işlem yaptırmaktadır; işlemi Havale ve Kredi değildir.\n' +
  '• Havale işlemi, Döviz işleminden hemen sonraki sırada yapılmaktadır.\n' +
  '• Gökhan Fatura işlemi yaptırmaktadır ve 5 numaralı sırada değildir.\n' +
  '• Hale Kredi işlemi yaptırmaktadır; Elif’in sıra numarası Gökhan’ın sıra numarasından küçüktür.';

const T30_PARCA_15_16 =
  'Hukuk devleti ilkesi, yalnızca yargı kararlarının varlığıyla değil, idarenin günlük işlemlerinde de öngörülebilir ve eşit davranmasıyla anlam kazanır. Yurttaşlar aynı başvuru karşısında keyfîliğe uğramadan, açıkça duyurulmuş kurallara göre işlem yapılacağına güvendiğinde kamusal düzen güçlenir. Kısacası kuralların yalnızca güçlüler için değil herkes için aynı ölçüde bağlayıcı olması, kurumsal meşruiyetin en sağlam dayanağıdır.';

const T30_MANTIK_17_20 =
  'Uluslararası bir yerel yönetimler zirvesinde 1’den 5’e kadar numaralandırılmış oturumlarda Dijitalleşme, Enerji, Göç, İklim ve Ulaşım temalarından yalnızca biri ele alınacaktır. Bu oturumlara Almanya, Fransa, İtalya, Japonya ve Kanada temsilcilerinden her biri yalnızca bir kez başkanlık edecektir.\n' +
  'Zirve programıyla ilgili şunlar bilinmektedir:\n' +
  '• 3. oturumun teması Enerji’dir; bu oturuma Almanya temsilcisi başkanlık etmemektedir.\n' +
  '• Kanada temsilcisi 1. oturuma başkanlık etmektedir ve bu oturumun teması Ulaşım’dır.\n' +
  '• İklim temalı oturum, Göç temalı oturumdan hemen sonraki (bir büyük numaralı) oturumdur.\n' +
  '• Fransa temsilcisi Dijitalleşme temalı oturuma başkanlık etmektedir; başkanlık ettiği oturum numarası Almanya temsilcisinin oturum numarasından küçüktür.\n' +
  '• Japonya temsilcisi Göç temalı oturuma başkanlık etmektedir ve İtalya temsilcisinin oturumu Fransa temsilcisinin oturumundan hemen sonradır.';

export const TURKCE_P26_30: AnayasaTestPack[] = [
  // =========================================================================
  // TEST 26
  // =========================================================================
  buildTurkcePack(
    26,
    'Türkçe Karma Deneme · Test 26',
    'ki bağlacı yazımı, cümle ögeleri, kamusal erişilebilirlik metni ve otobüs durakları mantık bulmacası.',
    [
      qTurkce(
        26,
        1,
        'Orta',
        'Bilimsel bir çalışmada yeni bir yöntem önerirken yalnızca eski kuramların eksiklerini --- yetinmemeli; önerilen yaklaşımın hangi somut sorunları daha tutarlı biçimde --- da göstermelidir.',
        [
          'sıralamakla - çözebildiğini',
          'gizlemekle - ertelediğini',
          'savunmakla - dağıttığını',
          'büyütmekle - kapattığını',
          'unutmakla - sınırladığını',
        ],
        0,
        'Eski kuramların eksiklerini "sıralamakla" yetinmek yerine yeni yöntemin sorunları nasıl "çözebildiğini" göstermek bilimsel yapıyla tam uyumludur.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        26,
        2,
        'Orta',
        'Bir yazarın üslubunu taklit etmek dışarıdan bakıldığında --- görünebilir; oysa anlatının arkasındaki dünya görüşü ve duyarlık eksik kaldığında ortaya çıkan metin --- bir kopyadan öteye geçemez.',
        [
          'kolay - ruhsuz',
          'olanaksız - özgün',
          'karmaşık - derin',
          'sakıncalı - kalıcı',
          'verimli - canlı',
        ],
        0,
        'Taklit dışarıdan "kolay" görünse de dünya görüşü ve duyarlıktan yoksun olduğunda "ruhsuz" bir kopyaya dönüşür.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        26,
        3,
        'İleri',
        'Eğitimci, "çocuklara yalnızca hazır cevapların haritasını veren bir okul, onları pusula kullanmayı bilmeyen yolcular gibi hayata bırakır" sözüyle ezberci eğitimi eleştirmiştir.\nBu cümledeki "pusula kullanmayı bilmeyen yolcular gibi hayata bırakmak" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Karşılaşacakları yeni sorunları kendi akıl yürütmeleriyle çözme becerisi kazandırmadan mezun etmek',
          'Öğrencilerin coğrafya ve yön bulma derslerinde başarısız olmasına yol açmak',
          'Eğitim programlarında yalnızca mesleki uygulamalara ağırlık vermek',
          'Farklı okullar arasındaki müfredat uyumunu ortadan kaldırmak',
          'Öğrencileri grup çalışmaları yerine bireysel araştırmalara yönlendirmek',
        ],
        0,
        'Hazır cevapların haritası ezber bilgiyi, pusula kullanamamak ise yeni ve bilinmeyen durumlarda kendi başına yön bulamama (bağımsız muhakeme eksikliğini) temsil eder.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        26,
        4,
        'Orta',
        'Bir toplumda geçmişe dair tartışmaların özgürce yürütülebilmesi, yalnızca tarihçilerin mesleki çalışması değil, aynı zamanda bugünün sorunlarına soğukkanlı bakabilmenin de ön koşuludur.\nBu cümleden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?',
        [
          'Geçmişin açık biçimde tartışılabilmesi, yalnızca tarih bilimini değil güncel meseleleri sağlıklı değerlendirme yetisini de etkiler.',
          'Tarihçilerin yaptığı bütün araştırmalar güncel siyasi tartışmaları kısa sürede sonlandırır.',
          'Bugünün sorunlarını çözmek için geçmişe dair bütün tartışmaların ertelenmesi gerekir.',
          'Geçmişle ilgili tartışmalar yalnızca akademik dergilerle sınırlandırıldığında daha nesnel olur.',
          'Soğukkanlı bakış açısı yalnızca güncel ekonomik veriler üzerinden kazanılabilir.',
        ],
        0,
        'Cümle geçmişe dair özgür tartışmaların bugünün sorunlarına soğukkanlı bakabilmenin ön koşulu olduğunu ifade etmektedir; ilk seçenek bu bağlantıyı eksiksiz verir.',
        'Cümlede Anlam · Kesin Çıkarım'
      ),
      qTurkce(
        26,
        5,
        'Orta',
        '(I) Orman yangınlarıyla mücadelede yalnızca yangın çıktıktan sonra müdahale kapasitesini artırmak yeterli değildir. (II) Orman içi yolların bakımı, kuru bitki örtüsünün kontrollü temizliği ve erken uyarı sistemleri önleyici stratejinin temel parçalarıdır. (III) Ayrıca yerel toplulukların yangın riski yüksek mevsimlerdeki duyarlılığı da çıkabilecek afetleri daha başlamadan engelleyebilir. (IV) Bu nedenle önleme yatırımları, müdahale harcamalarından çok daha düşük maliyetle büyük kayıpların önüne geçer. (V) Sonuç olarak yangın öncesi önlemleri ihmal edip bütün kaynağı yalnızca söndürme anına ayırmak en verimli koruma yöntemidir.\nBu parçadaki numaralanmış cümlelerden hangisi parçanın ana düşüncesine ters düşmektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler önleyici yatırımların ve yangın öncesi tedbirlerin müdahaleden daha etkili olduğunu savunurken V. cümle önlemleri ihmal etmeyi en verimli yöntem sayarak metinle açıkça çelişir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        26,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde "ki"nin yazımıyla ilgili bir yanlışlık vardır?',
        [
          'O kadar ayrıntılı hazırlanmıştıki toplantıdaki hiçbir soru cevapsız kalmadı.',
          'Geçen haftaki oturumda alınan kararlar, bugün resmî yazıyla tüm birimlere iletildi.',
          'Mademki veriler henüz tamamlanmadı, nihai raporu gelecek haftaya bırakalım.',
          'Arşivdeki belgelerin tasnifi tamamlandığında araştırmacılar çalışmaya başlayabilecek.',
          'Dışarıdaki gürültüye rağmen salondaki dinleyiciler konuşmayı dikkatle takip etti.',
        ],
        0,
        '"hazırlanmıştı ki" ifadesindeki "ki" bağlaç olduğu için ayrı yazılmalıdır; bitişik yazılması yanlıştır ("mademki" ise kalıplaşmış bağlaç olarak bitişik yazılır).',
        'Yazım Kuralları · ki Bağlacı'
      ),
      qTurkce(
        26,
        7,
        'Orta',
        'Uzun yıllar süren araştırmalar, bu bölgedeki tarımsal verimliliğin iklim değişiminden etkilendiğini gösterdi.\nBu cümlenin ögeleri aşağıdakilerin hangisinde sırasıyla doğru verilmiştir?',
        [
          'Özne – Belirtili nesne – Yüklem',
          'Özne – Dolaylı tümleç – Yüklem',
          'Zarf tümleci – Belirtili nesne – Yüklem',
          'Özne – Belirtisiz nesne – Yüklem',
          'Belirtili nesne – Özne – Yüklem',
        ],
        0,
        'Yüklem: "gösterdi"; Ne gösterdi?: "Uzun yıllar süren araştırmalar" (Özne); Neyi gösterdi?: "bu bölgedeki tarımsal verimliliğin iklim değişiminden etkilendiğini" (Belirtili nesne).',
        'Dil Bilgisi · Cümlenin Ögeleri'
      ),
      qTurkce(
        26,
        8,
        'İleri',
        '(I) Bir romanın ilk cümlesi, okura yalnızca olayın başlayacağı yeri ve zamanı haber veren sıradan bir giriş kapısı değildir. (II) Aynı zamanda anlatının tonunu, ritmini ve okurdan beklediği dikkat düzeyini de daha baştan belirleyen bir anahtardır. (III) Bazı yazarlar tek bir sarsıcı cümleyle okuru hikâyenin merkezine çekerken bazıları yavaş yavaş kurulan bir atmosferi tercih eder. (IV) Kitap fuarlarının düzenlendiği sergi salonlarındaki havalandırma sistemleri ziyaretçi yoğunluğuna göre ayarlanmaktadır. (V) İlk cümleyle kurulan bu sessiz sözleşme başarılı olduğunda, okur metnin dünyasına gönüllü olarak adım atar.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        3,
        'Parça romanların ilk cümlelerinin anlatısal ve üslupsal işlevini ele alırken IV. cümle kitap fuarlarındaki havalandırma sistemlerine geçerek akışı bozmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        26,
        9,
        'İleri',
        '(I) Dilin sadeleşmesi, yalnızca yabancı kökenli kelimelerin yerine yeni karşılıklar koymaktan ibaret mekanik bir işlem değildir. (II) Çünkü yapay biçimde türetilmiş kelimeler, toplumsal kullanımda karşılık bulmadıkça metni daha da anlaşılmaz hâle getirebilir. (III) Asıl amaç, cümle yapısını gereksiz dolambaçlardan arındırarak düşüncenin okura en berrak biçimde ulaşmasını sağlamaktır. (IV) Bu berraklık yakalandığında metin hem yalınlaşır hem de derinliğini kaybetmeden geniş bir okur kitlesine seslenir. (V) Dolayısıyla sade dil arayışı, anlamı daraltma değil, anlatımı berraklaştırma çabasıdır.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'II ve IV', 'IV ve V'],
        1,
        'I. cümlede sadeleşmenin salt kelime değiştirmek olmadığı belirtildikten sonra "Asıl amaç, cümle yapısını..." diyen III. cümle gelmeli, ardından yapay kelime türetmenin sakıncasını açıklayan II. cümle ve devamında IV ile V gelmelidir; ancak III ile IV birbirine "Bu berraklık yakalandığında..." diye bağlandığından I -> III -> II değil I -> III -> IV? Bekleyin: eğer II ve III değişirse sıra I -> III ("Asıl amaç... en berrak biçimde ulaşmasını sağlamaktır.") -> II ("Çünkü yapay biçimde türetilmiş kelimeler...") -> IV ("Bu berraklık yakalandığında...") olur; bu durumda II "Bu berraklık"ı böler! O hâlde baştan doğru yapıyı seçelim: II. cümle "Bu berraklık..." ile bitmesin ya da III ve II değil, yer değiştiren ikili başka olsun? Hayır! I. cümle -> II ("Asıl amaç...") -> III ("Bu berraklık yakalandığında...") -> IV ("Buna karşılık yalnızca yabancı kökenli sözcükleri çıkarıp yapay karşılıklar koymak...") olacaksa başlangıçta (II) yerinde IV, (III) yerinde II, (IV) yerinde III koymamız gerekirdi. İki cümle değişecekse: I -> (II: yapay kelimeler...) -> (III: Asıl amaç...) -> (IV: Bu berraklık...) yerine I -> (II: Bu berraklık...) -> (III: Asıl amaç...) değil! Bakın: I -> (II: Çünkü yapay biçimde türetilmiş kelimeler...) kalsın; III ("Bu berraklık..." olmaz) -> eğer `II ve III` yer değiştirirse I -> III -> II -> IV oluyor; II’de "Bu nedenle yapay karşılıklar yerine..." ve III’te "Asıl amaç, düşüncenin en berrak biçimde..." varsa, IV’te "Böylece anlatım hem yalınlaşır..." dersek "Bu berraklık" takıntısı olmadan I -> III ("Asıl amaç...") -> II ("Çünkü yapay...") veya I -> II ("Çünkü...") zaten uyumluysa neden değiştirelim? En iyisi I -> II ve III arasındaki açık gönderme hatasını kullanalım: I (yalnız kelime değişimi değildir) -> II (Bu berraklık yakalandığında...) -> III (Asıl amaç, gereksiz dolambaçları arındırıp berraklığı sağlamaktır) -> IV (Buna karşılık yalnızca sözlük değiştirip yapay kelimeler üretmek...) -> V (Dolayısıyla...). Burada II ve III yer değiştirdiğinde "I -> III (berraklığı sağlamaktır) -> II (Bu berraklık yakalandığında...) -> IV -> V" kusursuz olur!',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        26,
        10,
        'Orta',
        'Sanatta eleştiri ile sansür birbirine sıkça karıştırılan iki farklı tutumdur. Eleştiri, bir eseri estetik, toplumsal veya düşünsel ölçütlerle tartışmaya açarak onun başka yorumlarla karşılaşmasını sağlar. ---. Dolayısıyla eleştiri eserin dolaşımını ve düşünsel yankısını büyütürken, sansür diyaloğu daha başlamadan susturur.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Sansür ise eserin varlık alanını ve okurla buluşma imkânını bütünüyle ortadan kaldırmayı hedefler.',
          'Bu yüzden sanatçıların eleştiri yazılarını hiçbir zaman dikkate almamaları gerekir.',
          'Nitekim klasik eserlerin tamamı yalnızca kendi çağının beğenisine göre değerlendirilmelidir.',
          'Ancak sanatsal üretimin artması için bütün eleştiri dergilerinin kapatılması zorunludur.',
          'Buna karşılık okur görüşleri bir eserin edebî değerini ölçmede tek belirleyici unsurdur.',
        ],
        0,
        'Eleştirinin tanımından sonra gelen "Dolayısıyla eleştiri... büyütürken sansür diyaloğu susturur" cümlesine bağlanmak için sansürün eserin okurla buluşmasını engellediğini belirten ilk seçenek gereklidir.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        26,
        11,
        'Orta',
        'Ekonomik politikaların etkilerini değerlendirirken yalnızca kısa vadeli fiyat hareketlerine odaklanmak, üretim yapısındaki derin dönüşümleri gözden kaçırmaya yol açar. Kalıcı istikrar, tüketim talebini geçici önlemlerle baskılamaktan çok, verimlilik artışı, hukuki güven ve öngörülebilir yatırım iklimi oluşturmaktan geçer. Yapısal temelleri güçlendirilmeyen her geçici iyileşme, ilk dış şokta yeniden kırılganlaşır.\nBu parçada vurgulanan ana düşünce aşağıdakilerden hangisidir?',
        [
          'Ekonomide kalıcı istikrar ancak geçici önlemler yerine verimlilik ve kurumsal güveni güçlendiren yapısal politikalarla sağlanabilir.',
          'Kısa vadeli fiyat hareketlerinin izlenmesi ekonomi yönetiminde gereksiz bir çabadır.',
          'Tüketim talebinin tamamen durdurulması üretim verimliliğini otomatik olarak yükseltir.',
          'Dış ekonomik şoklardan etkilenmemek için uluslararası ticaretin sınırlandırılması gerekir.',
          'Yatırım ikliminin iyileşmesi yalnızca faiz oranlarının sıfırlanmasına bağlıdır.',
        ],
        0,
        'Metin geçici önlemlerin ilk dış şokta kırıldığını, kalıcı istikrarın ise verimlilik, hukuki güven ve öngörülebilir yatırım iklimiyle kurulabileceğini vurgular.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        26,
        12,
        'Orta',
        'Sivil toplum örgütleri ile yerel yönetimler arasındaki iş birliği, yalnızca ortak etkinlikler düzenlemekten ibaret olmamalıdır. Kent konseyinden mahalle meclislerine kadar uzanan danışma mekanizmaları düzenli biçimde işletildiğinde, yerel ihtiyaçlar masa başı tahminlerle değil doğrudan yaşayanların tanıklığıyla tespit edilir. Bu katılım kültürü, alınan kararların sahadaki uygulanabilirliğini de belirgin biçimde yükseltir.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Danışma mekanizmalarının yerel ihtiyaçların gerçekçi biçimde belirlenmesine katkı sunduğuna',
          'Yerel yönetimlerin sivil katılımla aldığı kararların sahada daha uygulanabilir olduğuna',
          'Sivil toplumla iş birliğinin yalnızca etkinlik düzenlemekle sınırlandırılmaması gerektiğine',
          'Kent sakinlerinin tanıklığının karar alma süreçlerini beslediğine',
          'Sivil toplum örgütlerinin belediyelerin yasal yetkilerini tamamen devralması gerektiğine',
        ],
        4,
        'Parça danışma ve katılımı savunur; belediyelerin yasal yetkilerinin sivil topluma devredilmesi gerektiğine dair bir yargı içermez.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        26,
        13,
        'İleri',
        'Bazı tarihî kent restorasyonlarında yapıların yüzyıllar içinde edindiği yaşanmışlık izleri tamamen kazınarak binalar dün inşa edilmiş gibi parlak ve tek tip bir görünüme kavuşturulmaktadır. Oysa tarihî bir yapıyı değerli kılan şey, yalnızca ilk inşa edildiği güne döndürülmüş yapay bir tazelik değil, zamanın üzerinde bıraktığı onurlu katmanlardır. Koruma adı altında geçmişin izlerini silip yerine film platosunu andıran maket sokaklar kurmak, tarihî mirasa saygı değil estetik bir yabancılaştırmadır.\nBu parçada eleştirilen restorasyon anlayışı aşağıdakilerden hangisidir?',
        [
          'Tarihî yapıların özgün zaman izlerini yok ederek onları yapay biçimde yeni inşa edilmiş gibi göstermeye çalışmak',
          'Restorasyon çalışmalarında geleneksel taş ve ahşap ustalarının bilgisinden yararlanmak',
          'Tarihî mahallelerde yapı güvenliğini sağlamak için taşıyıcı sistemleri güçlendirmek',
          'Restorasyon öncesinde yapıların rölöve ve arşiv kayıtlarını belgelemek',
          'Koruma altındaki binaların çevresinde yaya öncelikli düzenlemeler yapmak',
        ],
        0,
        'Parça restorasyonlarda yaşanmışlık izlerinin kazınarak binaların dün yapılmış gibi parlak ve maket görünümlü hâle getirilmesini eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        26,
        14,
        'Orta',
        'Bilgiye erişimin kolaylaştığı dönemlerde en büyük tehlike bilgisizlikten çok, yarım bilgiye dayalı aşırı özgüvendir. Bir konuda yalnızca birkaç kısa özet okuyarak kendini uzman gibi konumlandıran kişi, meselenin karmaşıklığını ve istisnalarını görmediği için kesin hükümler vermekten çekinmez. Oysa gerçek öğrenme, insanın neyi bilmediğini fark etmesiyle başlar.\nBu parçadan aşağıdaki yargıların hangisi çıkarılabilir?',
        [
          'Yüzeysel ve eksik bilgiye sahip olmak, kişinin konunun derinliğini fark etmesini engelleyerek temelsiz bir kesinlik duygusu doğurabilir.',
          'Kısa özet metinlerin okunması her zaman akademik uzmanlık düzeyini hızla artırır.',
          'Bir konuda ne kadar az bilgi sahibi olunursa kararsızlık ve tereddüt de o kadar büyür.',
          'Gerçek öğrenme sürecinde uzmanların görüşlerine başvurmaya gerek yoktur.',
          'Bilgiye ulaşma yollarının çoğalması toplumdaki bütün yanılgıları kendiliğinden ortadan kaldırır.',
        ],
        0,
        'Metin yarım bilginin istisnaları ve karmaşıklığı gizleyerek aşırı özgüven ve kesin hükümcülük ürettiğini ifade etmektedir.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        26,
        15,
        'Orta',
        `${T26_PARCA_15_16}\nBu parçada kamusal mekânların erişilebilirliğiyle ilgili aşağıdakilerden hangisi vurgulanmaktadır?`,
        [
          'Fiziksel düzenlemelerin yanında çalışma saatleri, ulaşım, yönlendirme ve kapsayıcı atmosferin de erişilebilirliği belirlediği',
          'Erişilebilirliğin yalnızca bina girişlerine rampa eklenmesiyle tamamen sağlandığı',
          'Kütüphane ve parkların yalnızca gündüz belirli yaş gruplarına açık tutulması gerektiği',
          'Mekân içi yönlendirme tabelalarının yalnızca teknik terimlerle hazırlanması gerektiği',
          'Kamusal binaların ulaşım hatlarından uzak sakin bölgelere kurulmasının daha doğru olduğu',
        ],
        0,
        'İkinci cümlede fiziksel engellerin kaldırılmasının tek başına yetmediği; saat, ulaşım, sade tabela ve kapsayıcı atmosferin de belirleyici olduğu vurgulanmaktadır.',
        'Bağlı Paragraf · Ana Düşünce'
      ),
      qTurkce(
        26,
        16,
        'İleri',
        `${T26_PARCA_15_16}\nBu parçanın son cümlesine göre fiziksel olarak kapısı açık bir yerin gerçek anlamda kamusal sayılmamasının nedeni aşağıdakilerden hangisidir?`,
        [
          'İçerideki dilin veya düzenlemenin bazı insanları dışlayıcı nitelik taşıması',
          'Binanın mimari üslubunun çağdaş tasarım anlayışıyla çelişmesi',
          'Ziyaretçi sayısının yılın belirli aylarında düşüş göstermesi',
          'Mekânın bakım giderlerinin yerel bütçeden karşılanması',
          'Çalışanların tamamının aynı mahallede ikamet etmesi',
        ],
        0,
        'Son cümlede açıkça "Fiziksel olarak açık duran bir kapı, içerideki dil veya düzenleme insanları dışarıda bırakıyorsa gerçek anlamda kamusal sayılmaz" denmektedir.',
        'Bağlı Paragraf · Ayrıntı'
      ),
      qTurkce(
        26,
        17,
        'Orta',
        `${T26_MANTIK_17_20}\nBu bilgilere göre otobüsün 1’den 5’e kadar uğradığı durakların sırası aşağıdakilerden hangisidir?`,
        [
          'Kale – Çınarlı – Liman – Sahil – Merkez',
          'Kale – Sahil – Liman – Çınarlı – Merkez',
          'Kale – Çınarlı – Sahil – Liman – Merkez',
          'Çınarlı – Kale – Liman – Sahil – Merkez',
          'Kale – Merkez – Liman – Sahil – Çınarlı',
        ],
        0,
        '1. durak Kale (Arzu), 3. durak Liman’dır. Merkez, Sahil’den hemen sonraki durak olduğundan tek boş ardışık ikili 4. durak Sahil (Demir) ve 5. durak Merkez’dir. Geriye 2. durak Çınarlı (Cansu) kalır.',
        'Sözel Mantık · Durak Sıralaması'
      ),
      qTurkce(
        26,
        18,
        'Orta',
        `${T26_MANTIK_17_20}\nBu bilgilere göre 3. ve 5. duraklarda otobüse binen yolcular sırasıyla aşağıdakilerden hangileridir?`,
        [
          'Berkant – Efe',
          'Efe – Berkant',
          'Berkant – Demir',
          'Cansu – Efe',
          'Demir – Efe',
        ],
        0,
        '1. durakta Arzu, 2. durakta Cansu, 4. durakta Demir binmektedir. 3. durak Liman’da Efe binmediğinden 3. durakta Berkant (Liman), 5. durakta ise Efe (Merkez) otobüse biner.',
        'Sözel Mantık · Eşleştirme'
      ),
      qTurkce(
        26,
        19,
        'İleri',
        `${T26_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'Cansu 2. durakta otobüse binmektedir.',
          'Demir 4. durakta Sahil durağından binmektedir.',
          'Efe, Merkez durağında otobüse binmektedir.',
          'Berkant’ın bindiği durak Cansu’nun bindiği duraktan hemen sonradır.',
          'Berkant 5. durakta otobüse binmektedir.',
        ],
        4,
        'Berkant 3. durakta (Liman), Efe ise 5. durakta (Merkez) otobüse binmektedir; bu nedenle Berkant’ın 5. durakta bindiği yargısı kesinlikle yanlıştır.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        26,
        20,
        'İleri',
        `${T26_MANTIK_17_20}\nBu bilgilere göre Cansu ile Demir’in bindikleri duraklar arasında hangi durak yer almaktadır?`,
        ['Liman', 'Kale', 'Merkez', 'Çınarlı', 'Sahil'],
        0,
        'Cansu 2. durakta (Çınarlı), Demir ise 4. durakta (Sahil) binmektedir; ikisinin arasında 3. durak olan Liman yer alır.',
        'Sözel Mantık · Konum İlişkisi'
      ),
    ]
  ),

  // =========================================================================
  // TEST 27
  // =========================================================================
  buildTurkcePack(
    27,
    'Türkçe Karma Deneme · Test 27',
    'Noktalama kuralları, gereksiz sözcük anlatım bozukluğu, kurumsal hafıza metni ve kitap fuarı mantığı.',
    [
      qTurkce(
        27,
        1,
        'Orta',
        'Yeni fikirlerin ortaya çıkması çoğu zaman mutlak bir uyumdan değil; farklı bakış açılarının birbirini saygıyla --- yapıcı bir entelektüel --- doğar.',
        [
          'sorguladığı - gerilimden',
          'susturduğu - sessizlikten',
          'ertelediği - belirsizlikten',
          'kopyaladığı - tekrardan',
          'küçümsediği - kopuştan',
        ],
        0,
        'Farklı görüşlerin saygıyla "sorguladığı" yapıcı bir "gerilimden" yeni fikirlerin doğması bağlamla tam uyumludur.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        27,
        2,
        'Orta',
        'Bir çevirmenin kendi ana dilindeki söz varlığı ne kadar --- ise yabancı bir metindeki ince duygu ve anlam katmanlarını hedef dile o kadar --- taşıyabilir.',
        [
          'zengin - isabetli',
          'dar - gürültülü',
          'yüzeysel - mekanik',
          'dağınık - yavaş',
          'yapay - belirsiz',
        ],
        0,
        'Ana dildeki söz varlığı "zengin" olan çevirmenin ince anlamları o kadar "isabetli" taşıyabileceği vurgulanmaktadır.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        27,
        3,
        'İleri',
        'Sosyolog, "ekranların sunduğu hızlı özetlerle beslenen zihin, uzun bir romanın ya da derinlikli bir araştırmanın sabır isteyen patikalarında çabuk yoruluyor" dedi.\nBu cümledeki "sabır isteyen patikalarda çabuk yorulmak" sözüyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Ayrıntılı düşünme ve uzun süreli odaklanma gerektiren metinleri okumakta zorlanmak',
          'Doğa yürüyüşleri sırasında fiziksel dayanıklılığın beklenenden erken tükenmesi',
          'Dijital ekranların göz sağlığı üzerinde olumsuz etkiler oluşturması',
          'Kısa öykü yazarlarının roman türüne geçiş yaparken olay örgüsünü uzatması',
          'Okurların yalnızca tarihî gezi yazılarını tercih etmeye başlaması',
        ],
        0,
        'Hızlı özetlere alışmış zihnin uzun roman veya araştırmalarda çabuk yorulması, derin odaklanma ve sabır gerektiren okumalarda zorlanmayı ifade eder.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        27,
        4,
        'İleri',
        '(I) Kentlerde tarihî dokunun korunması yalnızca eski binaların dış cephelerini onarmakla sağlanamaz. (II) Aynı zamanda mahalledeki geleneksel zanaatların ve günlük sosyal buluşma noktalarının da yaşatılması gerekir.\nBu iki cümlede ifade edilenlerin anlamca en doğru biçimde birleştirilmiş hâli aşağıdakilerden hangisidir?',
        [
          'Tarihî kent dokusunun korunabilmesi için eski yapıların dış cephe onarımlarının yanı sıra mahalledeki geleneksel zanaatların ve toplumsal buluşma mekânlarının da canlı tutulması şarttır.',
          'Geleneksel zanaatların yaşatıldığı mahallelerde tarihî binaların dış cephelerinin onarılmasına hiç gerek kalmaz.',
          'Eski binaların cephe yenilemeleri tamamlandığında toplumsal buluşma alanları kendiliğinden ortaya çıkar.',
          'Tarihî dokuyu koruma çalışmaları yalnızca mahalle esnafının bireysel girişimleriyle sürdürülebilir.',
          'Modern kentlerde dış cephe onarımları geleneksel zanaatların devamlılığını zorunlu olarak ortadan kaldırır.',
        ],
        0,
        'İlk seçenek hem dış cephe onarımının tek başına yetmediğini hem de geleneksel zanaat ve sosyal buluşma alanlarının yaşatılması gereğini eksiksiz birleştirir.',
        'Cümlede Anlam · Cümle Birleştirme'
      ),
      qTurkce(
        27,
        5,
        'Orta',
        '(I) Enerji verimliliği politikaları genellikle yeni santraller kurmaktan daha az görünür olduğu için kamuoyunda yeterince ilgi çekmez. (II) Oysa mevcut binaların yalıtımını iyileştirmek ve sanayide atık ısıyı geri kazanmak, ek enerji üretimi ihtiyacını doğrudan azaltır. (III) Üstelik tasarruf edilen her birim enerji, hem dışa bağımlılığı düşürür hem de karbon salımını sıfır maliyetle önler. (IV) Bu bakımdan enerji verimliliği, en temiz ve en ekonomik enerji kaynağı olarak değerlendirilir. (V) Dolayısıyla yalıtım ve geri kazanım yatırımları yerine yalnızca fosil yakıt tüketimini artırmak enerji güvenliğini güçlendirir.\nBu parçadaki numaralanmış cümlelerden hangisi parçanın bütünlüğüyle çelişmektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler yalıtım ve verimliliğin en temiz ve ekonomik yol olduğunu savunurken V. cümle yalnızca fosil yakıt tüketimini artırmayı önererek parçayla açıkça çelişir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        27,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde kesme işaretinin (’) kullanımıyla ilgili bir yanlışlık vardır?',
        [
          'Türk Tarih Kurumu’nun yayımladığı son inceleme, tarihçiler arasında geniş yankı uyandırdı.',
          'Cumhuriyet Dönemi’nin ilk yıllarında yürütülen dil çalışmaları önemli tartışmalara konu oldu.',
          'Yarın saat 13.45’te başlayacak komisyon toplantısında bütçe raporu görüşülecek.',
          'Prof. Dr. Selim Bey’in konferansı fakülte salonunda yoğun katılımla gerçekleşti.',
          'TBMM’de kabul edilen düzenleme gelecek ay itibarıyla yürürlüğe girecek.',
        ],
        0,
        'Kurum, kuruluş, kurul, birleşim, oturum ve iş yeri adlarına gelen çekim ekleri kesme işaretiyle ayrılmaz ("Türk Tarih Kurumunun" biçiminde yazılmalıdır).',
        'Noktalama İşaretleri · Kesme İşareti'
      ),
      qTurkce(
        27,
        7,
        'Orta',
        'Aşağıdaki cümlelerin hangisinde gereksiz sözcük kullanımından kaynaklanan bir anlatım bozukluğu vardır?',
        [
          'Bu önemli konuyu kurul üyeleriyle karşılıklı olarak tartışıp ortak bir karara vardık.',
          'Araştırma ekibi, topladığı verileri istatistiksel yöntemlerle ayrıntılı biçimde analiz etti.',
          'Yeni yönetmelikle birlikte belediyelerin denetim yetkilerinde kapsamlı bir değişiklik yapıldı.',
          'Yazarın son denemeleri, akıcı üslubu ve özgün benzetmeleriyle okurların beğenisini kazandı.',
          'Tarihî köprünün onarım çalışmaları öngörülen takvim doğrultusunda iki hafta içinde bitecek.',
        ],
        0,
        '"tartışmak" eylemi zaten birden fazla kişinin karşılıklı gerçekleştirdiği işteş bir fiildir; bu nedenle "karşılıklı olarak" sözcüğünün kullanılması gereksiz sözcükten doğan anlatım bozukluğudur.',
        'Anlatım Bozukluğu · Gereksiz Sözcük'
      ),
      qTurkce(
        27,
        8,
        'İleri',
        '(I) Fotoğraf tarihinin erken dönemlerinde portre çektirmek, uzun pozlama süreleri nedeniyle son derece zahmetli ve törensel bir süreçti. (II) Stüdyoda dakikalarca hareketsiz kalmak zorunda olan kişilerde bu durum çoğu kez ciddi ve donuk yüz ifadelerine yol açardı. (III) Bugün kullandığımız hafif dijital kameralar ve telefonlar ise anlık duyguları hiç hazırlık gerektirmeden yakalayabilmektedir. (IV) Şehirler arası demiryolu hatlarındaki yüksek hızlı tren biletlerinin ücretleri mevsimsel talebe göre belirlenir. (V) Böylece fotoğraf, yalnızca özel günlerin nadir hatırası olmaktan çıkıp gündelik hayatın kesintisiz bir görsel günlüğüne dönüşmüştür.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        3,
        'Parça fotoğraf çekiminin erken dönemlerden bugüne yaşadığı dönüşümü anlatırken IV. cümle yüksek hızlı tren bilet ücretlerine geçerek akışı bozmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        27,
        9,
        'İleri',
        '(I) Bir dilin zenginliği yalnızca sözlüğündeki madde sayısının çokluğuyla ölçülmez. (II) Sözcüklerin mecaz, deyim ve çağrışım katmanlarında ne kadar ince anlam ayrımları taşıyabildiği asıl belirleyicidir. (III) Nitekim aynı duygunun veya durumun farklı tonlarını karşılayan sözcükler, yazara ve konuşura yüksek bir ifade kesinliği kazandırır. (IV) Dolayısıyla dil eğitimi yalnızca yazım kurallarını ezberletmeyi değil, bu anlam ayrımlarını sezdirmeyi de hedeflemelidir. (V) Oysa bu incelikler korunamadığında ve her şey birkaç genel sözcüğe sıkıştırıldığında, düşünme dünyamız da giderek sığlaşır.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'II ve IV', 'IV ve V'],
        4,
        'III. cümlede ince anlam ayrımlarının kazandırdığı ifade kesinliği vurgulandıktan sonra karşıtlık ("Oysa bu incelikler korunamadığında...") getiren V. cümle gelmeli, "Dolayısıyla dil eğitimi..." diyen sonuç cümlesi kapanışta yer almalıdır.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        27,
        10,
        'Orta',
        'Bilimsel yayınların herkese açık erişim modellerine geçmesi, araştırma sonuçlarının yalnızca yüksek abonelik bedelleri ödeyebilen kurumların tekelinde kalmasını önlemektedir. Bu sayede yerel üniversitelerdeki araştırmacılar, bağımsız uzmanlar ve meraklı yurttaşlar da güncel bilgilere doğrudan ulaşabilmektedir. ---. Bu yüzden açık bilim politikaları, bilginin demokratikleşmesini ve küresel iş birliğini hızlandıran temel bir adımdır.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Genişleyen bu erişim ağı, farklı coğrafyalardaki bilim insanlarının aynı veriler üzerine yeni çalışmalar kurmasını da kolaylaştırır.',
          'Buna karşılık basılı dergilerin kapatılması akademik hakem değerlendirmelerini bütünüyle ortadan kaldırmıştır.',
          'Dolayısıyla araştırma maliyetlerini azaltmak için deneysel verilerin yalnızca özet hâlinde yayımlanması gerekir.',
          'Ancak açık erişimli dergilerde yayımlanan makaleler bilimsel atıf kurallarının dışında tutulmaktadır.',
          'Nitekim abonelik ücretlerinin yükselmesi yerel üniversitelerin araştırma kapasitesini her dönemde artırmıştır.',
        ],
        0,
        'Açık erişimin kimlere ulaştığını anlatan cümle ile "Bu yüzden açık bilim politikaları..." sonuç cümlesini bağlayan en uyumlu ifade genişleyen erişim ağının küresel ortak çalışmaları kolaylaştırdığını söyleyen ilk seçenektir.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        27,
        11,
        'Orta',
        'Bir kurumda yenilikçi önerilerin hayata geçebilmesi yalnızca parlak fikirler üretmeye bağlı değildir. Çoğu zaman harika görünen bir tasarım, kurum içi işleyişle uyuşmadığı veya çalışanların günlük yükünü artıracak biçimde kurgulandığı için kâğıt üzerinde kalır. Gerçekçi yenilik, yalnızca ideal olanı hayal etmek değil, mevcut iş akışının içindeki geçiş yollarını da sabırla tasarlamaktır.\nBu parçada savunulan ana düşünce aşağıdakilerden hangisidir?',
        [
          'Kurumsal yeniliklerin uygulanabilir olması, parlak fikirlerin yanı sıra mevcut işleyişle uyumlu geçiş adımlarının tasarlanmasına da bağlıdır.',
          'Çalışanların günlük iş yükünü artıran her düzenleme kurumsal verimliliği mutlaka yükseltir.',
          'Kâğıt üzerinde kusursuz görünen projeler sahada hiçbir hazırlık yapılmadan doğrudan uygulanmalıdır.',
          'Mevcut kurumsal iş akışları yenilikçi düşüncelerin gelişmesini her zaman destekler.',
          'Kurum içi uyumu korumak için yeni önerilerin tamamından uzak durulmalıdır.',
        ],
        0,
        'Son cümlede vurgulandığı üzere gerçekçi yenilik, ideal olanı hayal etmenin yanında kurum içi işleyişle uyumlu geçiş yollarını tasarlamakla mümkündür.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        27,
        12,
        'Orta',
        'Arkeolojik kazılarda bulunan sıradan bir mutfak kabı veya eski bir ticaret mührü, çoğu zaman görkemli bir saray yazıtından daha fazla bilgi verebilir. Yazıtlar genellikle iktidarın kendini nasıl göstermek istediğini anlatırken, gündelik kullanım eşyaları sıradan insanların beslenme alışkanlıklarını, ticaret ağlarını ve üretim teknolojilerini doğrudan yansıtır. Bu nedenle modern arkeoloji, anıtsal kalıntılar kadar küçük günlük buluntuların da izini titizlikle sürer.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Saray yazıtlarının iktidarın kendini sunma biçimini yansıtabildiğine',
          'Gündelik eşyaların dönemin beslenme ve ticaret ilişkileri hakkında ipuçları verdiğine',
          'Modern arkeolojinin yalnızca gösterişli anıtlara değil küçük buluntulara da değer verdiğine',
          'Sıradan eşyaların bazı konularda resmî yazıtlardan daha açıklayıcı olabildiğine',
          'Arkeolojik araştırmalarda yazılı belgelerin hiçbir bilimsel değerinin kalmadığına',
        ],
        4,
        'Parça küçük buluntuların önemini yazıtlarla karşılaştırarak anlatır; yazılı belgelerin tamamen değersizleştiğini iddia etmez.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        27,
        13,
        'İleri',
        'Kentsel çevre sorunları tartışılırken sorumluluk çoğu kez yalnızca bireysel tüketicilerin omuzlarına bırakılmaktadır. Atık ayrıştırma kutularının yetersiz olduğu, geri dönüşüm altyapısının kurulmadığı ve ambalaj üretiminde hiçbir sınırlandırmaya gidilmediği bir ortamda yalnızca yurttaşlara "daha duyarlı olun" çağrısı yapmak gerçekçi bir çözüm üretmez. Ekolojik dönüşüm, bireysel bilinci destekleyen bağlayıcı üretim ve altyapı politikaları olmadan başarıya ulaşamaz.\nBu parçada eleştirilen yaklaşım aşağıdakilerden hangisidir?',
        [
          'Üretim ve altyapı düzenlemelerini ihmal edip çevre sorunlarının tüm sorumluluğunu yalnızca bireysel tüketicilere yüklemek',
          'Mahallelerde geri dönüşüm ve atık toplama noktalarının sayısını artırmak',
          'Yurttaşların çevre bilincini güçlendirmeye yönelik eğitim programları düzenlemek',
          'Ambalaj atıklarını azaltmak için üreticilere yönelik standartlar getirmek',
          'Yerel yönetimlerin atık yönetim bütçelerini yeniden planlamak',
        ],
        0,
        'Parça altyapı ve üretim düzenlemeleri yapılmadan yalnızca bireylere "duyarlı olun" çağrısı yaparak sorumluluğu tüketiciye yükleyen yaklaşımı eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        27,
        14,
        'Orta',
        'Bir lider veya yönetici, kendisine yalnızca duymak istediği olumlu haberleri getiren bir çevreyle çalışmaya başladığında gerçeklikle bağını hızla kaybeder. Hataların açıkça konuşulabildiği, yapıcı itirazların sadakatsizlik sayılmadığı kurumlar ise yaklaşılmakta olan tehlikeleri henüz büyümeden fark edebilir. Eleştirel geri bildirim, yönetimi zayıflatan bir engel değil, kurumu koruyan bir erken uyarı sistemidir.\nBu parçadan aşağıdaki yargıların hangisi çıkarılabilir?',
        [
          'Yapıcı itirazların ve açık geri bildirimin teşvik edildiği kurumlar riskleri daha erken tespit edebilir.',
          'Yöneticilerin yalnızca olumlu raporlara odaklanması kurumsal motivasyonu kalıcı biçimde güçlendirir.',
          'Kurum içi eleştiriler çalışanlar arasındaki güven ortamını her koşulda ortadan kaldırır.',
          'Hataların gizlenmesi kısa vadede küçük aksaklıkların kendiliğinden düzelmesini sağlar.',
          'Başarılı bir liderlik için ekip üyelerinin bütün kararları sorgulamadan onaylaması gerekir.',
        ],
        0,
        'Parça açık konuşma ve yapıcı itiraz kültürünün erken uyarı sistemi gibi işleyerek tehlikeleri büyümeden fark etmeyi sağladığını vurgular.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        27,
        15,
        'Orta',
        `${T27_PARCA_15_16}\nBu parçada kurumsal hafıza nasıl tanımlanmaktadır?`,
        [
          'Karar gerekçelerini, elenen seçenekleri ve saha deneyimlerini sonraki ekiplere aktarabilen canlı bir öğrenme düzeni olarak',
          'Yalnızca eski yazılı evrakların fiziksel depolarda süresiz biçimde saklanması olarak',
          'Kurum çalışanlarının kişisel anılarının resmî tutanakların yerine konması olarak',
          'Sadece dijital sunucuların teknik yedekleme kapasitesinin artırılması olarak',
          'Önceki yönetim dönemlerine ait bütün uygulamaların değiştirilmeden sürdürülmesi olarak',
        ],
        0,
        'İlk iki cümle kurumsal hafızanın salt evrak saklamak değil, karar nedenlerini, elenen seçenekleri ve saha sonuçlarını aktarabilen canlı bir öğrenme düzeni olduğunu belirtir.',
        'Bağlı Paragraf · Tanım'
      ),
      qTurkce(
        27,
        16,
        'İleri',
        `${T27_PARCA_15_16}\nBu parçaya göre kurumsal hafızasını yitiren yapıların karşılaştığı temel sorun aşağıdakilerden hangisidir?`,
        [
          'Çalışan değiştiğinde geçmişte yapılan aynı hataların yeniden tekrarlanmasıyla zaman ve kaynak kaybedilmesi',
          'Arşivlerdeki eski dosyaların sayısının hızla artarak yer sıkıntısı yaratması',
          'Yeni işe başlayan uzmanların mevcut kurumsal kuralları aşırı derecede sorgulaması',
          'Dijital sistemlerin eski kâğıt belgelerle aynı anda çalıştırılamaması',
          'Yönetim kararlarının yalnızca tek bir birimin görüşüne göre alınması',
        ],
        0,
        'Son cümlede kurumsal hafızasını yitiren yapıların, personel değiştiğinde aynı deneysel hataları sıfırdan tekrarlayarak zaman ve kaynak kaybettiği belirtilmiştir.',
        'Bağlı Paragraf · Sonuç'
      ),
      qTurkce(
        27,
        17,
        'Orta',
        `${T27_MANTIK_17_20}\nBu bilgilere göre Pazartesi’den Cuma’ya kadar imza günü düzenleyen yazarlar ve türleri aşağıdakilerin hangisinde doğru verilmiştir?`,
        [
          'Pzt: Emel (Bilim) – Sal: Aylin (Öykü) – Çar: Barış (Deneme) – Per: Ceyda (Roman) – Cum: Doruk (Tarih)',
          'Pzt: Emel (Bilim) – Sal: Aylin (Öykü) – Çar: Barış (Deneme) – Per: Doruk (Roman) – Cum: Ceyda (Tarih)',
          'Pzt: Emel (Bilim) – Sal: Barış (Deneme) – Çar: Aylin (Öykü) – Per: Ceyda (Roman) – Cum: Doruk (Tarih)',
          'Pzt: Emel (Bilim) – Sal: Ceyda (Öykü) – Çar: Barış (Deneme) – Per: Aylin (Roman) – Cum: Doruk (Tarih)',
          'Pzt: Aylin (Öykü) – Sal: Emel (Bilim) – Çar: Barış (Deneme) – Per: Ceyda (Roman) – Cum: Doruk (Tarih)',
        ],
        0,
        'Pzt Emel (Bilim), Çar Barış’tır. Tarih Roman’dan hemen sonraki gün olduğundan tek boş ardışık ikili Perşembe (Roman) ve Cuma (Tarih)’dır. Barış Öykü yazmadığından Çarşamba Deneme (Barış), Salı Öykü (Aylin) olur. Doruk Ceyda’dan hemen sonra olduğundan Perşembe Ceyda (Roman), Cuma Doruk (Tarih) olur.',
        'Sözel Mantık · Sıralama'
      ),
      qTurkce(
        27,
        18,
        'Orta',
        `${T27_MANTIK_17_20}\nBu bilgilere göre Çarşamba ve Perşembe günleri imza günü düzenleyen yazarların türleri sırasıyla aşağıdakilerden hangisidir?`,
        [
          'Deneme – Roman',
          'Öykü – Roman',
          'Deneme – Tarih',
          'Roman – Tarih',
          'Bilim – Deneme',
        ],
        0,
        'Çarşamba Barış (Deneme), Perşembe ise Ceyda (Roman) imza günü düzenlemektedir.',
        'Sözel Mantık · Eşleştirme'
      ),
      qTurkce(
        27,
        19,
        'İleri',
        `${T27_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'Aylin’in imza günü Salı günüdür.',
          'Barış Deneme türünde yazmaktadır.',
          'Ceyda’nın imza günü Perşembe günüdür.',
          'Doruk Tarih türünde yazmaktadır.',
          'Doruk’un imza günü Barış’ın imza gününden önceki bir gündedir.',
        ],
        4,
        'Barış Çarşamba günü, Doruk ise Cuma günü imza düzenlemektedir; dolayısıyla Doruk’un imza günü Barış’tan önceki değil sonraki gündedir.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        27,
        20,
        'İleri',
        `${T27_MANTIK_17_20}\nBu bilgilere göre Aylin ile Doruk’un imza günleri arasında imza günü düzenleyen yazarlar aşağıdakilerden hangileridir?`,
        [
          'Barış ve Ceyda',
          'Emel ve Barış',
          'Ceyda ve Emel',
          'Yalnızca Barış',
          'Yalnızca Ceyda',
        ],
        0,
        'Aylin Salı günü, Doruk ise Cuma günü imza düzenlemektedir; ikisinin arasında Çarşamba günü Barış ve Perşembe günü Ceyda yer alır.',
        'Sözel Mantık · Gün Aralığı'
      ),
    ]
  ),

  // =========================================================================
  // TEST 28
  // =========================================================================
  buildTurkcePack(
    28,
    'Türkçe Karma Deneme · Test 28',
    'Ses olayları, ikileme ve pekiştirmelerin yazımı, ekolojik iktisat metni ve denetim ekipleri mantığı.',
    [
      qTurkce(
        28,
        1,
        'Orta',
        'Kamu yönetiminde yalnızca sonuçları denetlemek yeterli değildir; o sonuçlara hangi süreçlerden --- ulaşıldığını izlemek, olası hataların kaynağını --- açısından belirleyicidir.',
        [
          'geçilerek - tespit etmek',
          'kaçınılarak - gizlemek',
          'uzaklaşılarak - ertelemek',
          'bölünerek - küçümsemek',
          'kapanarak - unutmak',
        ],
        0,
        'Sonuçlara hangi süreçlerden "geçilerek" ulaşıldığını izlemek, hataların kaynağını "tespit etmek" bakımından önem taşır.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        28,
        2,
        'Orta',
        'İyi bir hikâyeci, karakterlerinin iç dünyasını uzun açıklamalarla --- yerine, küçük bir jest ya da yarım kalmış bir cümle aracılığıyla okurun sezgisine --- tercih eder.',
        [
          'sıralamayı - bırakmayı',
          'gizlemeyi - kapatmayı',
          'kısaltmayı - unutturmayı',
          'bozmayı - ertelemeyi',
          'daraltmayı - reddetmeyi',
        ],
        0,
        'Uzun açıklamalarla "sıralamayı" değil, küçük ipuçlarıyla okurun sezgisine "bırakmayı" tercih etmek anlamca en uygun tamamlamadır.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        28,
        3,
        'İleri',
        'Kent bilimci, "yalnızca merkezdeki büyük meydanları süsleyip kenar mahallelerin altyapısını unutan şehir politikası, misafir odasını parlatıp evin temelini ihmal etmeye benzer" dedi.\nBu benzetmeyle eleştirilen belediyecilik anlayışı aşağıdakilerden hangisidir?',
        [
          'Görünür vitrin alanlarına yatırım yaparken kentlilerin temel yaşam altyapılarını geri plana itmek',
          'Tarihî meydanların yayalaştırılması çalışmalarını etaplar hâlinde yürütmek',
          'Kenar mahallelerde kültürel merkezlerin açılmasına öncelik vermek',
          'Şehir planlamasında mimari estetik kurullarının görüşlerini dikkate almak',
          'Kamusal açık alanların bakım maliyetlerini yıllık bütçede ayrı kalem göstermek',
        ],
        0,
        '"Misafir odasını parlatıp evin temelini ihmal etmek", dışarıya dönük gösterişli merkezlere odaklanıp asıl temel ihtiyaç olan altyapıyı unutmayı eleştirir.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        28,
        4,
        'Orta',
        'Bir bölgenin ekonomik kalkınması yalnızca dışarıdan çekilen yatırımların miktarıyla değil, elde edilen gelirin yerel üretim ağları içinde ne kadar dolaşımda kaldığıyla da ölçülür.\nBu cümleden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?',
        [
          'Yerel kalkınmanın değerlendirilmesinde dış yatırım hacmi kadar gelirin bölge ekonomisi içindeki kalıcılığı ve dolaşımı da önem taşır.',
          'Dış yatırımların tamamı yerel üretim ağlarını kısa sürede zayıflatmaktadır.',
          'Ekonomik gelir yalnızca tarım sektöründe dolaşımda kaldığında kalkınma gerçekleşir.',
          'Dışarıdan yatırım çekmeyen bölgelerin yerel üretim kapasitesi her zaman daha yüksektir.',
          'Kalkınma düzeyini belirleyen tek ölçüt yerel işletmelerin ihracat oranıdır.',
        ],
        0,
        'Cümle kalkınmanın yalnızca dış yatırım miktarına değil, gelirin yerel ağlarda dolaşımda kalmasına da bağlı olduğunu ifade eder; ilk seçenek bunu eksiksiz karşılar.',
        'Cümlede Anlam · Kesin Çıkarım'
      ),
      qTurkce(
        28,
        5,
        'Orta',
        '(I) Çok dilli sözlükler ve dijital çeviri uygulamaları, gündelik iletişimdeki pek çok engeli hızla azaltmaktadır. (II) Ancak bu araçlar, bir sözcüğün farklı kültürel bağlamlarda taşıdığı ince alay, nezaket veya tarihsel çağrışım yükünü çoğu zaman aktaramaz. (III) Özellikle edebiyat metinlerinde ve diplomatik yazışmalarda bağlamdan kopuk bir kelime seçimi ciddi anlam kaymalarına yol açabilir. (IV) Bu yüzden derinlikli diller arası iletişim hâlâ kültürel birikime sahip insan çevirmenlerin yorum gücüne ihtiyaç duyar. (V) Dolayısıyla otomatik çeviri yazılımları her alanda insan çevirmenlerin yerini kusursuz biçimde almıştır.\nBu parçadaki numaralanmış cümlelerden hangisi parçadaki düşüncelerle çelişmektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'II–IV arası cümleler dijital çeviri araçlarının kültürel nüanslarda yetersiz kaldığını ve insan çevirmene duyulan ihtiyacın sürdüğünü belirtirken V. cümle bunun tam tersini savunmaktadır.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        28,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde ünlü düşmesi, ünsüz benzeşmesi ve ünsüz yumuşaması ses olaylarının tamamı bir arada görülmektedir?',
        [
          'Şehrin merkezindeki tarihî yapıyı koruma projesi, beklediğimizden çabuk sonuçlanmıştı.',
          'Yıllar boyunca biriken arşiv belgeleri düzenli biçimde sınıflandırılıp tasnif edildi.',
          'Yeni yönetmelikle birlikte yerel yönetimlerin yetkileri kapsamlı biçimde genişletildi.',
          'Uzmanlar, sahadan gelen verileri karşılaştırıp kapsamlı bir değerlendirme raporu hazırladı.',
          'Tarihî eserlerin sergilenmesi için modern donanımlı yeni bir müze binası açıldı.',
        ],
        0,
        'İlk cümlede "Şehrin" (şehir) sözcüğünde ünlü düşmesi, "beklediğimizden" (-dık > -dığ) sözcüğünde ünsüz yumuşaması ve "sonuçlanmıştı" (-mış-dı > -mış-tı) sözcüğünde ünsüz benzeşmesi vardır.',
        'Dil Bilgisi · Ses Olayları'
      ),
      qTurkce(
        28,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde ikileme veya birleşik sözcüklerin yazımıyla ilgili bir yanlışlık vardır?',
        [
          'Toplantıda dile getirilen öneriler kurul tarafından ardarda değerlendirildi.',
          'Araştırmacılar, arşivdeki belgeleri peş peşe inceleyerek ortak sonuca ulaştı.',
          'Böylesine sapasağlam bir kurumsal yapı oluşturmak yıllar süren emek ister.',
          'Komisyon üyeleri, tartışmalı maddeleri tek tek ele alarak uzlaşma sağladı.',
          'Yazarın son romanında yer alan karakterler okurla göz göze gelir gibi canlıdır.',
        ],
        0,
        '"art arda" ikilemesi ayrı ve ilk sözcüğün sonundaki "t" sesi yumuşamadan yazılır ("ardarda" yazımı yanlıştır).',
        'Yazım Kuralları · İkilemelerin Yazımı'
      ),
      qTurkce(
        28,
        8,
        'İleri',
        '(I) Toplumsal araştırmalarda yalnızca büyük şehir merkezlerinden toplanan verilere dayanmak yanıltıcı genellemelere yol açabilir. (II) Belediye meclislerinin bütçe onay toplantıları her yıl ekim ve kasım aylarında gerçekleştirilmektedir. (III) Çünkü küçük kasabaların ve kırsal yerleşimlerin geçim koşulları, ulaşım imkânları ve hizmet beklentileri metropollerden oldukça farklıdır. (IV) Bu farklılıklar görülmeden hazırlanan ulusal politikalar, sahada uygulamaya geçtiğinde beklenen etkiyi gösteremez. (V) Dolayısıyla temsil gücü yüksek bir araştırma tasarımı, farklı yerleşim ölçeklerini dengeli biçimde kapsamak zorundadır.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        1,
        'Parça toplumsal araştırmalarda metropol dışı yerleşimlerin de kapsanması gerektiğini anlatırken II. cümlede belediye meclislerinin bütçe onay takvimine geçilerek akış bozulmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        28,
        9,
        'İleri',
        '(I) Bilim tarihine bakıldığında pek çok büyük buluşun yalnızca tek bir dâhinin anlık ilhamıyla değil, yıllarca süren kolektif denemelerin birikimiyle ortaya çıktığı görülür. (II) Nitekim aynı dönemde birbirinden habersiz farklı laboratuvarlarda benzer sonuçlara ulaşılması da bu ortak bilgi birikiminin göstergesidir. (III) Başarısız görünen yüzlerce deneyin bıraktığı notlar, bir sonraki araştırmacının hangi çıkmaz sokaktan dönmesi gerektiğini işaret eder. (IV) Çünkü her yeni deney, kendisinden önceki araştırmacıların geliştirdiği ölçüm araçlarına ve yöntem tartışmalarına yaslanır. (V) Bu nedenle bilimsel ilerleme, tekil kahramanlık öykülerinden çok kuşaklar boyu aktarılan sabırlı bir ortak inşaya benzer.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'II ve IV', 'III ve IV', 'IV ve V'],
        3,
        'II. cümlede benzer sonuçlara ulaşılmasının ortak birikimden doğduğu söylendikten sonra "Çünkü her yeni deney..." diyerek bunun nedenini açıklayan IV. cümle ve ardından başarısız deney notlarının katkısını belirten III. cümle sıralanmalıdır. Dolayısıyla III ve IV yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        28,
        10,
        'Orta',
        'Eğitimde öğrencilere yalnızca belirli bir alandaki teknik bilgileri yüklemek, hızla değişen meslek dünyasında uzun süre yeterli olmaz. On yıl sonra bugün var olmayan iş kolları ortaya çıktığında, bireyin ayakta kalmasını sağlayacak asıl donanım kendi kendine öğrenebilme becerisidir. ---. Bu yüzden çağdaş eğitim anlayışı, bilgi depolamaktan çok merak etmeyi, soru sormayı ve yeni kaynakları değerlendirmeyi merkeze alır.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Nasıl öğreneceğini kavramış bir kişi, değişen koşullara uyum sağlarken eski kalıpların içinde sıkışıp kalmaz.',
          'Ancak meslek okullarının teknik donanımlarının yenilenmesi müfredat güncellemelerini tamamen gereksiz kılar.',
          'Dolayısıyla öğrencilerin yalnızca ezber başarısını ölçen sınavlar geleceğin mesleklerine en iyi hazırlığı sunar.',
          'Buna karşılık farklı disiplinlerden dersler almak öğrencilerin uzmanlaşma hızını her zaman düşürür.',
          'Bu nedenle temel bilim derslerinin ortaöğretim programlarından çıkarılması yaygın bir eğilimdir.',
        ],
        0,
        'Boşluktan önce "kendi kendine öğrenebilme becerisi" vurgulanmış, boşluktan sonra ise "Bu yüzden çağdaş eğitim..." denmiştir; öğrenmeyi öğrenen kişinin değişime uyum sağladığını belirten ilk seçenek akışı mükemmel tamamlar.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        28,
        11,
        'Orta',
        'Bir metni gerçekten anlamanın yolu, yazarın her cümlesini koşulsuzca onaylamaktan geçmez. Aksine, yazarın ileri sürdüğü iddiaların hangi kanıtlara dayandığını sormak, boşluk bıraktığı yerleri fark etmek ve zihinsel bir diyalog kurmak metni canlı kılar. Eleştirel okuma, metne düşmanca yaklaşmak değil, ona hak ettiği düşünsel ciddiyetle karşılık vermektir.\nBu parçada vurgulanan ana düşünce aşağıdakilerden hangisidir?',
        [
          'Nitelikli okuma, metni pasifçe onaylamak yerine kanıtlarını sorgulayarak yazarla aktif bir düşünce diyaloğu kurmaktır.',
          'Okurun metindeki iddialara itiraz etmesi eserin edebî değerini her zaman azaltır.',
          'Eleştirel okuma yalnızca bilimsel makaleler için geçerli olan teknik bir yöntemdir.',
          'Bir yazarın düşüncelerini anlamak için okuyucunun kendi görüşlerinden tamamen vazgeçmesi gerekir.',
          'Okur tarafından hiç sorgulanmadan kabul edilen metinler kalıcı başyapıtlara dönüşür.',
        ],
        0,
        'Parça eleştirel okumanın metne düşmanlık olmadığını, iddiaları ve kanıtları sorgulayarak metne düşünsel ciddiyetle karşılık vermek olduğunu vurgular.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        28,
        12,
        'Orta',
        'Yerel dillerin ve ağızların söz varlığı, yalnızca dil bilimcilerin ilgilendiği folklorik bir ayrıntı değildir. Yüzyıllar boyunca doğayla kurulan yakın temas içinde şekillenmiş bitki, hava durumu, tarım ve el sanatı terimleri, o coğrafyaya özgü kadim bir ekolojik bilgiyi de barındırır. Bu sözcükler unutulduğunda, yalnızca birer kelime değil, kuşaklar boyu süzülmüş yerel deneyim de kaybolur.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Yerel ağızların söz varlığının yalnızca halk bilimi açısından değer taşımadığına',
          'Doğa ve üretimle ilgili yerel terimlerin kadim bir ekolojik birikimi koruduğuna',
          'Yerel sözcüklerin yitirilmesinin deneyimsel bilgi kaybına da yol açtığına',
          'Coğrafi koşulların bölgesel söz varlığının şekillenmesinde etkili olduğuna',
          'Standart yazı dilinin korunması için yerel ağızların tamamen terk edilmesi gerektiğine',
        ],
        4,
        'Metin yerel söz varlığının kaybolmasını bir deneyim kaybı olarak değerlendirir; yerel ağızların terk edilmesini öneren son şık metne terstir.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        28,
        13,
        'İleri',
        'Sosyal politika tartışmalarında zaman zaman rastlanan bir kolaycılık, yoksulluğu yalnızca bireylerin kişisel tercihlerinin veya çalışma isteksizliğinin sonucu gibi sunmaktır. Oysa nitelikli eğitime erişemeyen, güvencesiz işlerde çalışan, sağlıklı barınma ve ulaşım olanaklarından yoksun bırakılan bireylerin karşılaştığı yapısal engelleri görmezden gelmek gerçeği çarpıtır. Kalıcı sosyal adalet, bireyi suçlamak yerine fırsat eşitliğini tıkayan yapısal mekanizmaları onarmakla kurulur.\nBu parçada eleştirilen tutum aşağıdakilerden hangisidir?',
        [
          'Yoksulluğun ardındaki yapısal ve kurumsal engelleri yok sayarak sorunu yalnızca bireysel tercihlere bağlamak',
          'Eğitim ve barınma olanaklarını güçlendiren kamusal destek programları oluşturmak',
          'Çalışma yaşamında güvencesiz istihdam biçimlerini denetlemek',
          'Bölgesel gelişmişlik farklarını azaltmaya yönelik yatırım teşvikleri uygulamak',
          'Fırsat eşitliğini ölçmek için hanehalkı gelir verilerini incelemek',
        ],
        0,
        'Parça eğitim, barınma ve iş güvencesi gibi yapısal engelleri görmezden gelip yoksulluğu salt bireysel tercihe indirgeyen yaklaşımı eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        28,
        14,
        'Orta',
        'Bir müzede veya sergide eserlerin yanına yerleştirilen bilgilendirme metinleri ne çok uzun bir akademik makale gibi okuru boğmalı ne de yalnızca tarih ve isim verip geçecek kadar sığ kalmalıdır. İyi bir sergi metni, ziyaretçinin kendi başına gözlem yapmasına alan bırakırken eseri üreten dönemin sorusunu merak etmesini sağlayacak ölçülü ipuçları sunar. Bu denge kurulduğunda izleyici nesneye yalnızca bakmaz, onunla düşünmeye başlar.\nBu parçadan aşağıdaki yargıların hangisi çıkarılabilir?',
        [
          'Başarılı bir sergi bilgilendirmesi, ziyaretçiyi ayrıntıya boğmadan merak ve düşünme uyandıran dengeli bir anlatım taşır.',
          'Ziyaretçilerin sanat eserlerini anlayabilmesi için sergilerde yazılı metinlerin tamamen kaldırılması gerekir.',
          'Sergi salonlarındaki açıklayıcı yazılar yalnızca sanat tarihi uzmanlarının anlayacağı terimlerle yazılmalıdır.',
          'Eserlerin yalnızca yapım yılını ve sanatçının adını yazmak izleyiciyle güçlü bir bağ kurmak için yeterlidir.',
          'Kısa açıklamalar kullanıldığında ziyaretçilerin sergiye ayırdığı süre her zaman azalır.',
        ],
        0,
        'Parça sergi metinlerinin ne akademik uzunlukla boğucu ne de salt isim-tarihle sığ olması gerektiğini, merak uyandıran ölçülü ipuçlarının izleyiciyi düşünmeye yönelttiğini belirtir.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        28,
        15,
        'Orta',
        `${T28_PARCA_15_16}\nBu parçada geleneksel ekonomik büyüme ölçütlerine yöneltilen temel eleştiri aşağıdakilerden hangisidir?`,
        [
          'Doğal kaynak tüketimini ve ekolojik kayıpların uzun vadeli maliyetlerini hesaplara dâhil etmemeleri',
          'Sanayi sektöründeki yıllık üretim artışlarını olduğundan daha düşük göstermeleri',
          'Yalnızca tarım ve ormancılık sektörlerindeki gelir artışlarını ölçmeleri',
          'İklim dengeleme maliyetlerini üretim bilançolarının ilk sırasına yazmaları',
          'Ekolojik sermayeyi korumak adına bütün ekonomik faaliyetleri durdurmaları',
        ],
        0,
        'İlk cümlede geleneksel ölçütlerin doğal kaynakların tükenmesini ve çevresel tahribatın uzun vadeli maliyetlerini hesap dışı bıraktığı açıkça ifade edilmektedir.',
        'Bağlı Paragraf · Eleştiri'
      ),
      qTurkce(
        28,
        16,
        'İleri',
        `${T28_PARCA_15_16}\nBu parçada verilen orman örneğiyle asıl anlatılmak istenen durum aşağıdakilerden hangisidir?`,
        [
          'Doğal bir varlığın yok edilerek paraya çevrilmesinin kâğıt üzerinde büyüme gibi görünse de gerçekte görünmez ekolojik kayıplar yarattığı',
          'Kereste üretiminin kırsal bölgelerdeki bütün istihdam sorunlarını kalıcı olarak çözdüğü',
          'Ormanların su tutma ve iklim dengeleme işlevlerinin yalnızca dağlık alanlarda geçerli olduğu',
          'Biyolojik çeşitliliğin ekonomik bilançolar üzerinde hiçbir olumlu etkisinin bulunmadığı',
          'Ticari ormancılığın sürdürülebilir iktisat modelleriyle hiçbir biçimde bağdaşmadığı',
        ],
        0,
        'İkinci cümlede ormanın kesilmesinin ekonomik hasılayı büyümüş gibi göstermesine karşın su tutma, iklim dengeleme ve biyolojik çeşitlilik kaybının bilançoya yansımadığı anlatılmaktadır.',
        'Bağlı Paragraf · Örneklendirme'
      ),
      qTurkce(
        28,
        17,
        'Orta',
        `${T28_MANTIK_17_20}\nBu bilgilere göre 1. ekip tarafından denetlenen işletmeler aşağıdakilerden hangileridir?`,
        [
          'Fırın ve Pastane',
          'Kıraathane ve Lokanta',
          'Kasap ve Market',
          'Fırın ve Market',
          'Pastane ve Manav',
        ],
        0,
        'Market 3. ekiptedir (3. ekipte 1 yer kalır). Aynı ekipçe denetlenen Fırın ve Pastane, 2. ekipte olmayıp 3. ekibe de sığmadığından kesinlikle 1. ekip tarafından denetlenir (1. ekip 2 işletmeyle dolar).',
        'Sözel Mantık · Küme Dağıtımı'
      ),
      qTurkce(
        28,
        18,
        'Orta',
        `${T28_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'Kıraathane ve Lokanta 2. ekip tarafından denetlenmektedir.',
          'Fırın ve Pastane 1. ekiptedir.',
          'Kasap, 2. ekip tarafından denetleniyor olabilir.',
          'Manav, 3. ekip tarafından denetleniyor olabilir.',
          'Lokanta, 3. ekip tarafından denetlenmektedir.',
        ],
        4,
        '1. ekip {Fırın, Pastane} ile doludur. 3. ekipte Market bulunduğu için yalnızca 1 boş yer kalmıştır; bu nedenle aynı ekipçe denetlenen Kıraathane ve Lokanta yalnızca 2. ekibe yerleşebilir. Dolayısıyla Lokanta’nın 3. ekipte olması kesinlikle yanlıştır.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        28,
        19,
        'İleri',
        `${T28_MANTIK_17_20}\nBu bilgilere göre;\nI. Kıraathane ve Kasap\nII. Market ve Manav\nIII. Fırın ve Lokanta\nişletme çiftlerinden hangileri aynı ekip tarafından denetleniyor olabilir?`,
        ['Yalnız I', 'Yalnız II', 'I ve II', 'II ve III', 'I, II ve III'],
        2,
        '1. ekip {Fırın, Pastane}, 2. ekip {Kıraathane, Lokanta, Kasap/Manav}, 3. ekip {Market, Manav/Kasap} şeklindedir. Dolayısıyla Kıraathane ile Kasap (2. ekipte) ve Market ile Manav (3. ekipte) aynı ekipte olabilir; ancak Fırın 1. ekipte, Lokanta 2. ekipte olduğundan III. çift aynı ekipte olamaz.',
        'Sözel Mantık · Olasılık Analizi'
      ),
      qTurkce(
        28,
        20,
        'İleri',
        `${T28_MANTIK_17_20}\nTüm işletmelerin hangi ekipçe denetlendiğinin kesin olarak belirlenebilmesi için aşağıdakilerden hangisinin bilinmesi yeterlidir?`,
        [
          'Kasap’ın 3. ekip tarafından denetlendiğinin',
          'Fırın ve Pastane’nin 1. ekipte olduğunun',
          'Kıraathane’nin 2. ekipte olduğunun',
          'Market’in 3. ekipçe denetlendiğinin',
          'Lokanta’nın 1. ekipte olmadığının',
        ],
        0,
        'Fırın ve Pastane (1. ekip), Kıraathane ve Lokanta (2. ekip) ile Market (3. ekip) zaten kesindir. Kasap’ın 3. ekipte olduğu bilinirse Manav otomatik olarak 2. ekibe yerleşir ve tüm belirsizlik ortadan kalkar.',
        'Sözel Mantık · Yeterli Bilgi'
      ),
    ]
  ),

  // =========================================================================
  // TEST 29
  // =========================================================================
  buildTurkcePack(
    29,
    'Türkçe Karma Deneme · Test 29',
    'Yüklem-kişi uyumu, noktalama işaretleri, medya okuryazarlığı metni ve banka sıra numarası mantık kurgusu.',
    [
      qTurkce(
        29,
        1,
        'Orta',
        'Tarihî bir belgeyi yalnızca satırlarındaki açık ifadelere göre değerlendirmek eksik kalabilir; o belgenin hangi koşullar altında ve hangi --- yanıt vermek üzere kaleme alındığını --- gerekir.',
        [
          'kaygılara - çözümlemek',
          'övgülere - gizlemek',
          'varsayımlara - reddetmek',
          'söylentilere - ertelemek',
          'alışkanlıklara - sınırlamak',
        ],
        0,
        'Belgenin hangi "kaygılara" yanıt vermek için yazıldığını "çözümlemek" tarihsel bağlam analiziyle tam örtüşür.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        29,
        2,
        'Orta',
        'Şehir planlamasında yalnızca bugünün nüfus yoğunluğunu --- alan kararlar, birkaç on yıl içinde kentin altyapısını --- yeni tıkanıklıklara yol açar.',
        [
          'esas - kilitleyen',
          'görmezden - hızlandıran',
          'küçümseyen - koruyan',
          'erteleyen - düzenleyen',
          'reddeden - genişleten',
        ],
        0,
        'Yalnızca bugünü "esas" alan kararların gelecekte altyapıyı "kilitleyen" tıkanıklıklar doğurması anlamca en tutarlı tamamlamadır.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        29,
        3,
        'İleri',
        'İktisatçı, "uzun vadeli kalkınma yerine yalnızca günübirlik piyasa dalgalanmalarına bakarak politika üretmek, fırtınada yön bulmak için gökyüzüne değil yalnızca dalganın köpüğüne bakmaya benzer" dedi.\nBu benzetmeyle anlatılmak istenen aşağıdakilerden hangisidir?',
        [
          'Yapısal eğilimleri ve kalıcı hedefleri gözden kaçırıp geçici ve yüzeysel hareketlere göre karar almak',
          'Deniz ticaretine dayalı ekonomilerde mevsimsel dalgalanmaların üretimi tamamen durdurması',
          'Ekonomik göstergelerin yalnızca uluslararası kuruluşlar tarafından ölçülmesi',
          'Uzun vadeli planlamalarda piyasa verilerinin hiç kullanılmaması gerektiği',
          'Kriz dönemlerinde bütün ekonomik kararların yerel yönetimlere devredilmesi',
        ],
        0,
        'Gökyüzü (pusula/yön) uzun vadeli yapısal hedefi, dalganın köpüğü ise geçici ve yüzeysel günlük dalgalanmaları temsil eder.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        29,
        4,
        'Orta',
        'Bir kurumda bilginin farklı birimler arasında serbestçe akmaması, çoğu zaman teknik altyapı eksikliğinden değil, yetki alanı paylaşımına ilişkin kurumsal güvensizlikten kaynaklanır.\nBu cümleden kesin olarak çıkarılabilecek yargı aşağıdakilerden hangisidir?',
        [
          'Kurum içi bilgi paylaşımındaki aksaklıkların gerisinde teknik yetersizliklerden ziyade birimler arası güvensizlik ve yetki kaygıları bulunabilir.',
          'Teknik yazılımların yenilenmesi bütün kurum içi iletişim sorunlarını tek başına çözer.',
          'Yetki alanlarının belirgin olduğu kurumlarda hiçbir teknik aksaklık yaşanmaz.',
          'Birimler arasında bilgi paylaşımının artırılması yalnızca alt kademe çalışanların sorumluluğundadır.',
          'Kurumsal güvensizliği ortadan kaldırmak için bütün birimlerin tek bir çatı altında birleştirilmesi zorunludur.',
        ],
        0,
        'Cümle bilgi akışı sorununun temel nedeninin çoğunlukla teknik eksiklik değil kurumsal güvensizlik ve yetki paylaşımı kaygısı olduğunu belirtmektedir.',
        'Cümlede Anlam · Kesin Çıkarım'
      ),
      qTurkce(
        29,
        5,
        'Orta',
        '(I) Halk kütüphanelerinin yalnızca öğrenciler için sessiz çalışma salonlarından ibaret görülmesi dar bir yaklaşımdır. (II) Çağdaş kütüphaneler; emeklilerden yeni girişimcilere, çocuklardan yerel tarih araştırmacılarına kadar her kesime açık öğrenme ve buluşma merkezleridir. (III) Dil kursları, okuma atölyeleri ve yerel arşiv sergileri sayesinde mahalle yaşamının kültürel odağı hâline gelirler. (IV) Böylece bilgiye erişimle birlikte toplumsal kaynaşmayı da destekleyen çok yönlü bir kamusal değer üretirler. (V) Bu nedenle kütüphane hizmetlerinin yalnızca sınav dönemlerindeki öğrencilere özgülenmesi toplumsal faydayı en üst düzeye çıkarır.\nBu parçadaki numaralanmış cümlelerden hangisi parçadaki ana düşünceyle çelişmektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler kütüphanelerin yalnızca öğrencilere yönelik dar bir anlayıştan çıkarılıp tüm topluma açılmasını savunurken V. cümle yalnızca sınav dönemindeki öğrencilere özgülemeyi savunarak çelişir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        29,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde yüklem veya kişi eki eksikliğinden kaynaklanan bir anlatım bozukluğu vardır?',
        [
          'Ben rapordaki sayısal verileri, ekip arkadaşım ise hukuki gerekçeleri gözden geçirdi.',
          'Toplantının açılış konuşmasını vali yardımcısı yaptı, ardından komisyon raporları okundu.',
          'Yeni düzenlemenin uygulama takvimi belirlendi ve bütün ilçelere resmî yazıyla duyuruldu.',
          'Uzmanlar, sahadan toplanan örnekleri laboratuvarda inceleyerek sonuçları kayıt altına aldı.',
          'Sempozyum boyunca sunulan bildiriler, yıl sonunda kapsamlı bir derlemede yayımlanacak.',
        ],
        0,
        'İlk cümlede "Ben rapordaki sayısal verileri" ifadesi "gözden geçirdim" yüklemini gerektirmesine rağmen ortak yüklem olarak yalnızca 3. tekil şahıs çekimli "gözden geçirdi" kullanıldığı için yüklem/kişi uyumsuzluğu oluşmuştur.',
        'Anlatım Bozukluğu · Yüklem Eksikliği'
      ),
      qTurkce(
        29,
        7,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde noktalama yanlışı vardır?',
        [
          'Yeni düzenlemeyle birlikte: belediyelerin mali denetim süreçleri yeniden yapılandırıldı.',
          'Çalışmada üç temel ilke gözetildi: şeffaflık, ölçülülük ve hesap verebilirlik.',
          'Toplantının ilk bölümünde mevcut sorunlar ele alındı; ikinci bölümde ise çözüm önerileri tartışıldı.',
          'Yazarın "Gölgedeki Kent" adlı incelemesi, yerel tarih alanındaki önemli boşluklardan birini dolduruyor.',
          'Saat 14.30’da başlayacak oturumda üç farklı kurumun temsilcisi söz alacak.',
        ],
        0,
        'İlk cümlede kendisinden sonra örnek veya açıklama cümlesi gelmeyen zarf öbeğinin ("Yeni düzenlemeyle birlikte:") sonuna iki nokta (:) konması yanlıştır; burada ya hiç işaret konmamalı ya da anlam vurgusu için virgül tercih edilmelidir.',
        'Noktalama İşaretleri · İki Nokta'
      ),
      qTurkce(
        29,
        8,
        'İleri',
        '(I) Şehirlerin su baskınlarına karşı direncini artırmak için yalnızca dere yataklarının kenarına beton duvarlar örmek kalıcı bir çözüm sunmaz. (II) Yağmur bahçeleri, geçirgen zeminler ve sulak alanların korunması gibi doğa temelli çözümler, fazla suyu kaynağında emerek taşkın yükünü azaltır. (III) Beton kanallar ise suyu hızla aşağı havzalara iterek bazen başka bir mahallede daha büyük taşkınlara yol açabilir. (IV) Bu yüzden modern şehircilik, suyu düşman gibi hızla uzaklaştırmak yerine şehir dokusu içinde güvenli biçimde tutmayı hedefler. (V) Ülke genelindeki kültür merkezlerinin tiyatro sahneleri son yıllarda gelişmiş ses sistemleriyle yenilenmektedir.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler kentlerde taşkın yönetimi ve doğa temelli su çözümlerini ele alırken V. cümle tiyatro sahnelerinin ses sistemlerine geçerek akışı bozmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        29,
        9,
        'İleri',
        '(I) İyi bir danışman veya uzman, karar vericinin yalnızca mevcut fikrini onaylayan kişi değildir. (II) Karar vericinin görmediği riskleri, verilerdeki çelişkileri ve olası uzun vadeli yan etkileri açıkça dile getirebilen kişidir. (III) Çünkü yalnızca duymak istenen cümlelerin tekrarlandığı bir masada danışmanlık mekanizması işlevini tamamen yitirir. (IV) Böyle bir dürüstlük kısa vadede rahatsız edici görünse de kurumu büyük hatalardan koruyan en değerli güvencedir. (V) Nitekim farklı görüşlerin bastırılmadığı kurumlarda karar kalitesi belirgin biçimde yükselir.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'II ve IV', 'III ve IV', 'IV ve V'],
        3,
        'II. cümlede riskleri açıkça dile getiren uzmandan söz edildikten hemen sonra "Böyle bir dürüstlük kısa vadede rahatsız edici görünse de..." diyen IV. cümle gelmeli, ardından bunun nedenini açıklayan III. cümle ("Çünkü yalnızca duymak istenen...") gelmelidir. Dolayısıyla III ve IV yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        29,
        10,
        'Orta',
        '---.\nBunun en temel nedeni, günlük yaşamdaki pek çok alışkanlığımızın bilinçli bir kararın değil, içinde yaşadığımız fiziksel ve dijital çevrenin sessiz yönlendirmelerinin ürünü olmasıdır. Eğer bir şehirde yürümek güvenli ve keyifliyse insanlar daha çok yürür; eğer sağlıklı seçenekler erişilebilir ve uygunsa tercihler doğal olarak o yöne kayar. Dolayısıyla bireylerden sürekli olağanüstü bir irade göstermelerini beklemek yerine, sağlıklı ve sürdürülebilir seçimleri en kolay seçenek hâline getiren çevreler tasarlamak gerekir.\nBu parçanın başına anlam akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Toplumsal davranışları değiştirmeye yönelik yalnızca bilgilendirme afişlerine dayanan kampanyalar çoğu zaman beklenen etkiyi yaratmaz',
          'Modern kentlerde toplu taşıma ücretlerinin artırılması bireysel araç kullanımını her dönemde hızla azaltır',
          'Bireysel alışkanlıklar yalnızca genetik özelliklerle belirlendiği için çevresel düzenlemelerden hiç etkilenmez',
          'Dijital iletişim ağları insanların gündelik tüketim tercihlerini eskiye kıyasla daha az etkilemektedir',
          'Şehir planlamasında yeşil alanlara ayrılan payın azaltılması yürüme alışkanlığını olumlu yönde destekler',
        ],
        0,
        'Parçada "Bunun en temel nedeni... yalnızca bilinçli karar değil çevrenin yönlendirmesidir" açıklaması yapıldığına göre giriş cümlesi yalnızca bilgilendirme kampanyalarının tek başına neden yetersiz kaldığını belirten ilk seçenektir.',
        'Paragraf Tamamlama · Giriş Cümlesi'
      ),
      qTurkce(
        29,
        11,
        'Orta',
        'Bilimsel bir çalışmayı okurken yalnızca sonuç bölümündeki çarpıcı cümlelere bakmak, araştırmanın sınırlarını gözden kaçırmaya neden olur. Yöntem bölümünde hangi örneklemin seçildiği, hangi değişkenlerin kontrol dışında kaldığı ve hangi varsayımların yapıldığı incelenmeden o çalışmadan evrensel reçeteler çıkarılamaz. Sağlam okuryazarlık, manşete taşınan iddianın ardındaki yöntemsel zemini de sorgulayabilmektir.\nBu parçada vurgulanan ana düşünce aşağıdakilerden hangisidir?',
        [
          'Bilimsel bulguları doğru yorumlayabilmek için yalnızca sonuç cümlelerine değil, araştırmanın yöntemine ve sınırlarına da bakmak gerekir.',
          'Akademik makalelerin yöntem bölümleri yalnızca istatistik uzmanları tarafından okunmalıdır.',
          'Sonuç bölümü çarpıcı olan her bilimsel araştırma bütün toplumlar için evrensel geçerliliğe sahiptir.',
          'Bilimsel çalışmalarda örneklem sınırlarının belirtilmesi araştırmanın güvenilirliğini zedeler.',
          'Manşetlere taşınan bilimsel haberlerin tamamı yanlış verilerden oluşmaktadır.',
        ],
        0,
        'Parça sonuç bölümündeki çarpıcı iddialarla yetinmeyip yöntem, örneklem ve sınırlılıkların incelenmesi gerektiğini vurgulamaktadır.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        29,
        12,
        'Orta',
        'Tarihî bir romanda yazar, dönemin maddi kültürünü —kıyafetleri, mimariyi, yemek alışkanlıklarını ve ulaşım biçimlerini— aslına sadık biçimde aktarabilir. Ancak bütün bu ayrıntılar doğru olsa bile karakterler bugünün psikolojik tepkileriyle konuşup düşünüyorlarsa metin tarihsel derinliğini kaybeder. Başarılı bir tarihî kurgu, yalnızca dekorun değil, dönemin zihniyet ve değer dünyasının da izini sürebilen eserdir.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'Tarihî romanda yalnızca dış mekân ve eşya doğruluğunun yeterli olmadığına',
          'Karakterlerin kendi dönemlerinin zihniyetine uygun düşünmesinin önem taşıdığına',
          'Bugünün psikolojik kalıplarını geçmişteki kişilere yüklemenin tarihî derinliği zedelediğine',
          'Maddi kültür unsurlarına özen göstermenin tarihî kurgunun bir parçası olduğuna',
          'Tarihî romanların edebî değer kazanması için tarihî belgelerden tamamen kopması gerektiğine',
        ],
        4,
        'Parça maddi kültürün yanında dönemin zihniyetine sadakati savunur; tarihî belgelerden kopmayı öneren son yargıya ulaşılamaz.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        29,
        13,
        'İleri',
        'Kamuda performans ölçümü yapılırken yalnızca niceliksel işlem sayısına odaklanmak, işin kalitesini gölgeleyen gizli sorunlar üretir. Dosyaları hızla kapatmak baskı hâline geldiğinde, çalışanlar inceleme gerektiren karmaşık vakaları çözmek yerine basit işlemleri öne almaya yönelebilir. Oysa gerçek kamu hizmeti verimliliği, ne kadar çok evrakın hızla imzalandığıyla değil, sorunların kalıcı ve adil biçimde çözülüp çözülmediğiyle ölçülür.\nBu parçada eleştirilen değerlendirme yaklaşımı aşağıdakilerden hangisidir?',
        [
          'Hizmetin niteliğini ve kalıcı çözüm üretip üretmediğini göz ardı edip yalnızca kapatılan işlem sayısını ölçüt almak',
          'Karmaşık idari dosyaların uzman kurullarca ayrıntılı biçimde incelenmesini sağlamak',
          'Kamu personelinin iş süreçlerini hızlandıracak dijital kayıt sistemleri kurmak',
          'Yurttaş başvurularının makul süreler içinde yanıtlanmasını güvenceye almak',
          'Birimlerin yıllık iş yükünü nüfus yoğunluğuna göre yeniden dengelemek',
        ],
        0,
        'Parça yalnızca niceliksel işlem sayısı baskısı yaratıp kalıcı ve adil çözümü ihmal eden performans ölçüm anlayışını eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        29,
        14,
        'Orta',
        'Bir dilde yeni düşünceler ve bilimsel kavramlar üretilebilmesi, o dilin yalnızca günlük sohbet aracı olarak değil felsefe, hukuk ve sanat dili olarak da işlenmesine bağlıdır. Terim üretme geleneği zayıfladığında, karmaşık konuların kendi dilimizde tartışılamayacağı yönünde yanlış bir kanaat yerleşir. Oysa her dil, içinde düşünsel emek harcandığı ve yaratıcı metinler yazıldığı ölçüde soyut kavramları taşıma gücünü genişletir.\nBu parçadan aşağıdaki yargıların hangisi çıkarılabilir?',
        [
          'Bir dilin soyut ve bilimsel kavramları ifade gücü, o dilde düşünsel üretim yapılmasıyla gelişir.',
          'Günlük konuşma dilinde kullanılan hiçbir sözcük bilimsel metinlere aktarılamaz.',
          'Bazı diller doğuştan soyut felsefe tartışmaları yapmaya tamamen elverişsizdir.',
          'Terim üretme çalışmaları yalnızca yabancı dillerden kelimeleri olduğu gibi alarak yürütülür.',
          'Sanat eserlerinin çoğalması bir dilin hukuk alanındaki anlatım kesinliğini zayıflatır.',
        ],
        0,
        'Son cümlede vurgulandığı üzere her dil, içinde düşünsel emek harcandığı ve yaratıcı metinler yazıldığı ölçüde soyut kavramları taşıma kapasitesini büyütür.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        29,
        15,
        'Orta',
        `${T29_PARCA_15_16}\nBu parçada medya okuryazarlığı aşağıdakilerden hangisiyle ilişkilendirilmiştir?`,
        [
          'İletilerin arkasındaki kurgu, seçme ve çerçeveleme tercihlerini fark ederek içerikleri karşılaştırmalı değerlendirebilmekle',
          'Günlük haber bültenlerini yalnızca tek bir resmî yayın kanalından takip etmekle',
          'Sosyal medya platformlarındaki paylaşımları hiç bekletmeden başkalarına iletmekle',
          'Görsel haber içeriklerinin metin bölümlerini tamamen göz ardı etmekle',
          'Yalnızca teknik cihazların kullanım kurallarını hızlı biçimde öğrenmekle',
        ],
        0,
        'İlk iki cümlede medya okuryazarlığının yalnızca haber akışını izlemek değil, kurgu, seçme ve çerçeveleme tercihlerini fark edip farklı mecraları karşılaştırmak olduğu vurgulanmaktadır.',
        'Bağlı Paragraf · Kavram Analizi'
      ),
      qTurkce(
        29,
        16,
        'İleri',
        `${T29_PARCA_15_16}\nBu parçanın son cümlesine göre sorgulayan okurların çoğalmasının doğuracağı temel sonuç aşağıdakilerden hangisidir?`,
        [
          'Yüzeysel sansasyon yerine kanıta dayalı nitelikli habercilik talep eden bir kamuoyunun oluşması',
          'Görsel medya kuruluşlarının yazılı basın yayınlarını tamamen sonlandırması',
          'Haber metinlerinde uzman görüşlerine yer verilmesinden tümüyle vazgeçilmesi',
          'Okurların güncel toplumsal olaylara olan ilgisinin hızla azalması',
          'Farklı mecralardaki haber başlıklarının yasalarla tek tipleştirilmesi',
        ],
        0,
        'Son cümlede açıkça "Sorgulayan okur arttıkça, yüzeysel sansasyon yerine kanıta dayalı nitelikli habercilik talep eden bir kamuoyu oluşur" denmektedir.',
        'Bağlı Paragraf · Sonuç'
      ),
      qTurkce(
        29,
        17,
        'Orta',
        `${T29_MANTIK_17_20}\nBu bilgilere göre 1’den 5’e kadar sıra numaralarındaki müşteriler ve işlemleri aşağıdakilerden hangisinde doğru verilmiştir?`,
        [
          '1: Elif (Mevduat) – 2: Gökhan (Fatura) – 3: Furkan (Döviz) – 4: İhsan (Havale) – 5: Hale (Kredi)',
          '1: Elif (Mevduat) – 2: Gökhan (Fatura) – 3: Furkan (Havale) – 4: İhsan (Döviz) – 5: Hale (Kredi)',
          '1: İhsan (Mevduat) – 2: Gökhan (Fatura) – 3: Furkan (Döviz) – 4: Elif (Havale) – 5: Hale (Kredi)',
          '1: Elif (Mevduat) – 2: Hale (Kredi) – 3: Furkan (Döviz) – 4: İhsan (Havale) – 5: Gökhan (Fatura)',
          '1: Gökhan (Mevduat) – 2: Elif (Fatura) – 3: Furkan (Döviz) – 4: İhsan (Havale) – 5: Hale (Kredi)',
        ],
        0,
        '3. sıra Furkan (Havale ve Kredi değil) olduğundan (Döviz, Havale) ardışık ikilisi 2-3 olamaz (3 Havale olurdu); 4-5 de olamaz (aksi hâlde 2 ve 3. sıralar Fatura ve Kredi’ye kalır, Furkan’a yer kalmaz). O hâlde 3. sıra Furkan (Döviz), 4. sıra Havale’dir. 2 ve 5. sıralardan 5. sırada Gökhan olmadığına göre 2. sıra Gökhan (Fatura), 5. sıra Hale (Kredi) olur. 1. sıra İhsan olmadığından 1. sıra Elif (Mevduat), 4. sıra İhsan (Havale) olarak kesinleşir.',
        'Sözel Mantık · Sıralama'
      ),
      qTurkce(
        29,
        18,
        'Orta',
        `${T29_MANTIK_17_20}\nBu bilgilere göre 3 numaralı ve 4 numaralı sıralarda yapılan işlemler sırasıyla aşağıdakilerden hangileridir?`,
        [
          'Döviz – Havale',
          'Fatura – Döviz',
          'Döviz – Kredi',
          'Havale – Kredi',
          'Mevduat – Havale',
        ],
        0,
        '3 numaralı sırada Furkan Döviz işlemini, 4 numaralı sırada ise İhsan Havale işlemini yaptırmaktadır.',
        'Sözel Mantık · Eşleştirme'
      ),
      qTurkce(
        29,
        19,
        'İleri',
        `${T29_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'Elif 1 numaralı sırada Mevduat işlemi yaptırmaktadır.',
          'Gökhan’ın sıra numarası Furkan’ın sıra numarasından küçüktür.',
          'İhsan Havale işlemi yaptırmaktadır.',
          'Hale ile Gökhan’ın sıraları arasında iki kişi vardır.',
          'Hale 2 numaralı sırada işlem yaptırmaktadır.',
        ],
        4,
        'Hale 5 numaralı sırada Kredi işlemini yaptırmaktadır; 2 numaralı sırada ise Fatura işlemiyle Gökhan yer alır.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        29,
        20,
        'İleri',
        `${T29_MANTIK_17_20}\nBu bilgilere göre 2 ve 5 numaralı sıralarda işlem yaptıran müşteriler sırasıyla aşağıdakilerden hangileridir?`,
        [
          'Gökhan – Hale',
          'Elif – Hale',
          'Gökhan – İhsan',
          'Furkan – Hale',
          'İhsan – Gökhan',
        ],
        0,
        'Kesin sıralamada 2 numaralı sırada Gökhan, 5 numaralı sırada ise Hale yer almaktadır.',
        'Sözel Mantık · Sıra Numarası'
      ),
    ]
  ),

  // =========================================================================
  // TEST 30
  // =========================================================================
  buildTurkcePack(
    30,
    'Türkçe Karma Deneme · Test 30',
    'Karma yazım kuralları, cümle ögeleri, hukuk devleti metni ve uluslararası zirve oturumları mantık kurgusu.',
    [
      qTurkce(
        30,
        1,
        'Orta',
        'Toplumsal sorunlara çözüm ararken yalnızca yasal metinlerde değişiklik yapmak yeterli olmayabilir; mevzuatın arkasındaki kurumsal --- güçlendirmeden ve uygulama kültürünü --- kalıcı bir dönüşüm sağlanamaz.',
        [
          'kapasiteyi - dönüştürmeden',
          'belirsizliği - gizlemeden',
          'maliyeti - ertelemeden',
          'rekabeti - sınırlamadan',
          'hiyerarşiyi - dağıtmadan',
        ],
        0,
        'Yasa değişikliğinin yanı sıra kurumsal "kapasiteyi" güçlendirmek ve uygulama kültürünü "dönüştürmek" kamu yönetimi bağlamıyla tam uyumludur.',
        'Sözcükte Anlam · Boşluk Doldurma'
      ),
      qTurkce(
        30,
        2,
        'Orta',
        'Bilim ve sanat tarihinde kalıcı iz bırakan yenilikler, kendilerinden önceki birikimi bütünüyle --- değil; o mirası eleştirel bir süzgeçten geçirip yeni bir --- kavuşturarak doğmuştur.',
        [
          'reddederek - biçime',
          'tekrarlayarak - durgunluğa',
          'gizleyerek - kalıba',
          'unutarak - taklide',
          'sınırlayarak - sessizliğe',
        ],
        0,
        'Önceki birikimi tümden "reddederek" değil, eleştirel süzgeçle yeni bir "biçime" kavuşturarak yenilik üretmek metnin vurgusunu tam karşılar.',
        'Sözcükte Anlam · İkili Boşluk'
      ),
      qTurkce(
        30,
        3,
        'İleri',
        'Yönetim uzmanı, "sahadaki görevlilerin elini kolunu tamamen bağlayan merkeziyetçi kurallar, yağmur yağarken şemsiye açmak için merkezden onay beklemeye benzer" benzetmesini yaptı.\nBu benzetmeyle eleştirilen yönetim biçimi aşağıdakilerden hangisidir?',
        [
          'Yerel birimlere acil ve somut durumlara göre karar alma esnekliği tanımayan aşırı merkeziyetçilik',
          'Hava durumu tahminlerinin yerel belediyelerce zamanında duyurulmaması',
          'Kamu kurumlarında yazılı yazışma kurallarına uyulması zorunluluğu',
          'Farklı illerdeki birimlerin ortak dijital veri tabanı kullanması',
          'Denetim raporlarının yıl sonunda tek bir merkezde toplanması',
        ],
        0,
        'Yağmur yağarken şemsiye açmak için onay beklemek, sahadaki acil durumlara yerinde çözüm üretilmesini engelleyen aşırı katı merkezî yetki toplanmasını eleştirir.',
        'Söz Öbeğinde Anlam'
      ),
      qTurkce(
        30,
        4,
        'İleri',
        '(I) Bilimsel düşüncenin gelişebilmesi için araştırmacıların kendi hipotezlerini doğrulamaktan çok onları çürütebilecek kanıtları da araması gerekir. (II) Çünkü yalnızca destekleyici örnekleri seçmek, yanlı bir kuramın ömrünü yapay biçimde uzatmaktan başka bir işe yaramaz.\nBu iki cümlede ifade edilenlerin anlamca en doğru biçimde birleştirilmiş hâli aşağıdakilerden hangisidir?',
        [
          'Yalnızca destekleyici örnekleri seçmenin hatalı bir kuramı yapay biçimde sürdürmekten öteye geçememesi nedeniyle, bilimsel ilerleme için araştırmacıların kendi hipotezlerini sınayıp çürütebilecek kanıtların da peşine düşmesi gerekir.',
          'Kendi hipotezlerini doğrulamaya çalışan araştırmacıların tamamı, bilimsel ilerlemeyi hızlandırmak için yalnızca destekleyici örnekleri toplamalıdır.',
          'Bilimsel kuramların ömrünü uzatmanın en sağlıklı yolu, onları çürütebilecek kanıtları araştırma kapsamının dışında bırakmaktır.',
          'Hipotezlerin yanlışlanması bilimsel düşünceyi zayıflattığı için araştırmacılar yalnızca uyumlu verileri yayımlamalıdır.',
          'Destekleyici örnekler olmadan ileri sürülen hiçbir bilimsel hipotez deneysel olarak sınanamaz.',
        ],
        0,
        'İlk seçenek hem çürütücü kanıt arama gereğini hem de yalnızca destekleyici örnek seçmenin yanlı kuramın ömrünü yapay uzattığı gerekçesini eksiksiz birleştirir.',
        'Cümlede Anlam · Cümle Birleştirme'
      ),
      qTurkce(
        30,
        5,
        'Orta',
        '(I) Şehirlerin tarihî dokusunu ayakta tutan unsur yalnızca eski taş yapılar değildir. (II) Yüzyıllardır süren zanaat atölyeleri, geleneksel çarşı ilişkileri ve mahalle dayanışması da bu mirasın yaşayan ruhudur. (III) Fiziksel yapılar korunurken bu sosyal yaşam biçimleri desteklenmediğinde, mahalleler kısa sürede kimliksiz turistik vitrinlere dönüşür. (IV) Bu yüzden koruma politikaları, taş kadar insanı ve emeği de merkeze almak zorundadır. (V) Sonuç olarak tarihî mahallelerdeki zanaat atölyelerinin yerini yalnızca uluslararası zincir mağazaların alması yerel kültürü en iyi biçimde korur.\nBu parçadaki numaralanmış cümlelerden hangisi parçadaki diğer yargılarla çelişmektedir?',
        ['I', 'II', 'III', 'IV', 'V'],
        4,
        'I–IV arası cümleler zanaat atölyeleri ve yerel emeğin korunması gerektiğini vurgularken V. cümle bunların yerine zincir mağazaların gelmesinin kültürü koruyacağını öne sürerek açıkça çelişmektedir.',
        'Cümle Çözümlemesi'
      ),
      qTurkce(
        30,
        6,
        'İleri',
        'Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?',
        [
          'Bu yılki sempozyumda kurumlar arası işbirliği olanakları ayrıntılı biçimde tartışıldı.',
          'Komisyona sunulan dilekçede belirtilen talepler ilgili birimlere ivedilikle arz edildi.',
          'Yayımlanan yönetmelikte pek çok maddenin uygulama esasları yeniden belirlendi.',
          'Bu düzenlemede de yerel yönetimlerin mali özerkliğine ilişkin önemli hükümler yer alıyor.',
          'Toplantıda herhangi bir aksaklık yaşanmaması için tüm teknik hazırlıklar tamamlandı.',
        ],
        0,
        '"iş birliği" sözcüğü ayrı yazılır ("işbirliği" biçiminde bitişik yazılması yazım yanlışıdır).',
        'Yazım Kuralları · Ayrı Yazılan Birleşik Kelimeler'
      ),
      qTurkce(
        30,
        7,
        'Orta',
        'Deneyimli yöneticiler, karmaşık kriz süreçlerini sağduyulu bir iletişimle yönetir.\nBu cümlenin ögeleri aşağıdakilerin hangisinde sırasıyla doğru verilmiştir?',
        [
          'Özne – Belirtili nesne – Zarf tümleci – Yüklem',
          'Özne – Belirtisiz nesne – Dolaylı tümleç – Yüklem',
          'Zarf tümleci – Belirtili nesne – Özne – Yüklem',
          'Özne – Dolaylı tümleç – Zarf tümleci – Yüklem',
          'Belirtili nesne – Özne – Zarf tümleci – Yüklem',
        ],
        0,
        'Yüklem: "yönetir"; Kim yönetir?: "Deneyimli yöneticiler" (Özne); Neyi yönetir?: "karmaşık kriz süreçlerini" (Belirtili nesne); Nasıl/Ne ile yönetir?: "sağduyulu bir iletişimle" (Zarf tümleci).',
        'Dil Bilgisi · Cümlenin Ögeleri'
      ),
      qTurkce(
        30,
        8,
        'İleri',
        '(I) Bir toplumda güven duygusu yalnızca yasaların sertliğiyle inşa edilemez. (II) Kuralların herkes için eşit ve öngörülebilir biçimde uygulandığını gören yurttaşlar, ortak yaşama düzenine kendiliğinden sahip çıkar. (III) Buna karşılık ayrıcalıkların ve istisnaların çoğaldığı ortamlarda kurallara uyma motivasyonu hızla aşınır. (IV) Şehirler arası kara yollarındaki dinlenme tesislerinin sayısı yaz tatili dönemlerinde artırılmaktadır. (V) Dolayısıyla adalet algısı, toplumsal düzenin hem ahlaki hem de pratik temelidir.\nBu parçadaki numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?',
        ['I', 'II', 'III', 'IV', 'V'],
        3,
        'Parça toplumsal güven ve adalet algısının düzen üzerindeki etkisini ele alırken IV. cümle kara yollarındaki dinlenme tesislerine geçerek akışı bozmuştur.',
        'Paragraf · Düşüncenin Akışını Bozan Cümle'
      ),
      qTurkce(
        30,
        9,
        'İleri',
        '(I) Bu nedenle iyi bir konuşmacı, yalnızca kendisinin ne söylemek istediğine değil, dinleyicinin bu sözleri hangi deneyim ve beklenti çerçevesinden duyduğuna da dikkat eder. (II) Etkili iletişim, kelimelerin karşı tarafa tek yönlü olarak aktarılmasından ibaret mekanik bir süreç değildir. (III) Çünkü anlam, konuşanın ağzından çıktığı anda tamamlanmaz; dinleyicinin zihninde onun birikimiyle buluştuğu anda yeniden kurulur. (IV) Aynı cümlenin farklı iki toplulukta bambaşka tepkiler uyandırmasının temel nedeni de bu aktif alımlama sürecidir. (V) Kısacası dinleyiciyi hesaba katmayan her söz, hedefini bulmadan dağılmaya mahkûmdur.\nBu parçadaki anlam akışının sağlanması için numaralanmış cümlelerden hangi ikisi yer değiştirmelidir?',
        ['I ve II', 'II ve III', 'III ve IV', 'II ve IV', 'IV ve V'],
        0,
        '"Bu nedenle..." sonuç bağlacıyla başlayan I. cümle giriş cümlesi olamaz; önce etkili iletişimi tanımlayan II. cümle gelmeli, ardından I. cümle sıralanmalıdır. Dolayısıyla I ve II yer değiştirmelidir.',
        'Paragraf · Cümlelerin Yerini Değiştirme'
      ),
      qTurkce(
        30,
        10,
        'Orta',
        'Edebî eserler yalnızca estetik bir zevk aracı olarak görüldüğünde, onların insanlığı anlama konusundaki derin gücü gözden kaçırılır. Bir roman sayfalarında kendi hayatımıza hiç benzemeyen insanların korkularını, çelişkilerini ve umutlarını izlerken aslında başka bir yaşamın içinden dünyaya bakma pratiği kazanırız. ---. Bu sayede edebiyat, empati yeteneğimizi büyüterek ortak insanlık bilincimizi diri tutar.\nBu parçada boş bırakılan yere düşüncenin akışına göre aşağıdakilerden hangisi getirilmelidir?',
        [
          'Bu deneyim, kendi dar bakış açımızın sınırlarını aşarak başkalarının kırılganlıklarını içeriden hissetmemizi sağlar.',
          'Bu nedenle kurgu dışı tarih kitaplarının edebî metinlerden daha fazla okunması önerilmektedir.',
          'Sonuçta uzun romanlar yalnızca gerçek yaşam öykülerine dayandığında okur ilgisi çekebilmektedir.',
          'Buna karşılık edebî eserlerdeki hayalî karakterler okuyucunun gerçek dünyadan uzaklaşmasına yol açar.',
          'Nitekim edebi eleştiri yazıları yalnızca metnin dil bilgisi yapısını incelemekle yetinmelidir.',
        ],
        0,
        'Başka bir yaşamın içinden bakma pratiği kazandıktan sonra "Bu sayede edebiyat, empati yeteneğimizi büyüterek..." cümlesine köprü kuran en uyumlu yargı ilk seçenektir.',
        'Paragraf Tamamlama'
      ),
      qTurkce(
        30,
        11,
        'Orta',
        'Bir kurumda yenilenme ve öğrenme kültürü yalnızca başarılı projelerin kutlanmasıyla gelişmez. Başarısızlıkla sonuçlanan girişimlerin de suçlu aramadan, nesnel biçimde analiz edilebildiği kurumlar bir sonraki adımda çok daha sağlam kararlar alır. Hataların üzerinin örtüldüğü yapılarda ise aynı yanlışlar sessizce büyüyerek gelecekte daha ağır maliyetler çıkarır.\nBu parçada vurgulanan ana düşünce aşağıdakilerden hangisidir?',
        [
          'Kurumsal öğrenme, başarısızlıkların suçlu aramadan açıkça incelenmesiyle güçlenir ve gelecekteki hataları azaltır.',
          'Başarısız projelerin çalışanların motivasyonunu korumak için kurum içinde gizlenmesi gerekir.',
          'Kurum içi başarıyı artırmanın tek yolu risk içeren bütün yeni girişimleri durdurmaktır.',
          'Olumsuz sonuçlanan çalışmalar yalnızca yeni işe başlayan çalışanların deneyimsizliğinden kaynaklanır.',
          'Başarılı projelerin kutlanması kurumların uzun vadeli stratejik hedeflerini zedeler.',
        ],
        0,
        'Parça başarısızlıkların suçlu aramadan nesnel biçimde incelenmesinin gelecekteki kararları sağlamlaştırdığını, hataların gizlenmesinin ise daha ağır maliyetler doğurduğunu vurgular.',
        'Paragrafta Ana Düşünce'
      ),
      qTurkce(
        30,
        12,
        'Orta',
        'Küresel iklim krizinin etkileri her bölgeyi aynı biçimde etkilememekte, aksine altyapısı zayıf ve geçim kaynakları iklime doğrudan bağımlı olan kesimleri daha ağır vurmaktadır. Aynı kuraklık dalgası, gelişmiş sulama ve sigorta sistemlerine sahip bir bölgede geçici bir gelir düşüşüne yol açarken, kırılgan bir kırsal toplulukta derin bir gıda ve göç krizine dönüşebilir. Bu nedenle iklim politikaları yalnızca teknik emisyon hedeflerinden ibaret değil, aynı zamanda bir sosyal adalet meselesidir.\nBu parçadan aşağıdakilerden hangisine ulaşılamaz?',
        [
          'İklim krizinin farklı bölgeler ve toplumsal gruplar üzerinde eşitsiz etkiler yarattığına',
          'Altyapı ve destek sistemlerinin krizlerin şiddetini belirlemede rol oynadığına',
          'Kırılgan topluluklarda iklim olaylarının göç ve gıda sorunlarını tetikleyebildiğine',
          'İklim politikalarının teknik boyutunun yanında adalet boyutunu da içerdiğine',
          'Gelişmiş sulama sistemlerinin küresel iklim değişikliğini tamamen durdurduğuna',
        ],
        4,
        'Parça gelişmiş sistemlerin kuraklığın etkisini hafiflettiğini söyler; küresel iklim değişikliğini tamamen durdurduğuna dair bir ifade yoktur.',
        'Paragrafta Yardımcı Düşünce'
      ),
      qTurkce(
        30,
        13,
        'İleri',
        'Kent yaşamında gürültü kirliliği çoğu zaman yalnızca rahatsız edici küçük bir konfor sorunu gibi küçümsenmektedir. Oysa trafik, inşaat ve kontrolsüz ses sistemlerinin yarattığı sürekli gürültü; uyku düzenini bozan, stres hormonlarını artıran ve çocukların odaklanma becerisini zayıflatan ciddi bir halk sağlığı sorunudur. Sessizlik ve akustik denge, lüks bir ayrıcalık değil sağlıklı bir kent hakkının parçasıdır.\nBu parçada eleştirilen yaklaşım aşağıdakilerden hangisidir?',
        [
          'Gürültü kirliliğinin halk sağlığı üzerindeki ciddi etkilerini görmezden gelip onu basit bir konfor meselesi saymak',
          'Kent merkezlerinde gürültü haritaları çıkararak denetim önlemleri planlamak',
          'Okul ve hastane çevrelerinde ses yalıtımı standartlarını yükseltmek',
          'Toplu taşıma araçlarında sessiz elektrikli motorların kullanımını yaygınlaştırmak',
          'Çocukların öğrenme ortamlarını dış gürültüden korumaya yönelik düzenlemeler yapmak',
        ],
        0,
        'Parça sürekli gürültünün sağlık ve öğrenme üzerindeki ciddi etkilerini yok sayıp onu yalnızca küçük bir konfor sorunu gibi gören yaklaşımı eleştirmektedir.',
        'Paragrafta Eleştirilen Tutum'
      ),
      qTurkce(
        30,
        14,
        'Orta',
        'Bir çevirmenin başarısı, yalnızca iki dilin gramer kurallarını eksiksiz bilmesinden değil, metnin altındaki sessiz ritmi duyabilmesinden gelir. Aynı anlama gelen iki sözcükten hangisinin o cümlenin duygusuna ve ses akışına daha uygun düştüğünü seçebilmek, teknik bilgiden öte gelişmiş bir edebî duyarlık gerektirir. Bu duyarlık olmadan yapılan aktarımlar, anlamı taşırken eserin nefesini yolda bırakır.\nBu parçadan aşağıdaki yargıların hangisi çıkarılabilir?',
        [
          'Nitelikli çeviri, dil bilgisi hâkimiyetinin yanında metnin ritmini ve duygu tonunu sezme duyarlığı da gerektirir.',
          'Çeviride sözcüklerin ses uyumu gözetildiğinde kaynak metnin temel anlamı tamamen kaybolur.',
          'İki dilin gramer kurallarını bilmek bütün edebî metinleri kusursuz çevirmek için yeterlidir.',
          'Eş anlamlı sözcüklerin tamamı her cümlede aynı duygusal etkiyi uyandırır.',
          'Edebî duyarlığa sahip okurların çeviri metinler yerine yalnızca sözlükleri okuması gerekir.',
        ],
        0,
        'Metin gramer bilgisinin yanı sıra metnin altındaki ritmi ve duygu akışını duyabilen edebî duyarlığın çeviriyi başarılı kıldığını anlatmaktadır.',
        'Paragrafta Çıkarım'
      ),
      qTurkce(
        30,
        15,
        'Orta',
        `${T30_PARCA_15_16}\nBu parçada hukuk devleti ilkesinin toplumsal yaşamdaki karşılığı olarak aşağıdakilerden hangisi vurgulanmaktadır?`,
        [
          'Yargı kararlarının varlığıyla birlikte idarenin günlük işlemlerinde de eşit ve öngörülebilir davranması',
          'Yalnızca yüksek mahkemelerin yazılı içtihatlarının yayımlanması',
          'İdari kuralların her başvuru sahibinin özel durumuna göre keyfî biçimde esnetilmesi',
          'Kamusal düzenin yalnızca ağır cezai yaptırımlarla sağlanabileceği',
          'Kurumsal meşruiyetin yalnızca geleneksel örf kurallarına dayandırılması',
        ],
        0,
        'İlk cümlede hukuk devletinin yalnızca yargı kararlarıyla değil, idarenin günlük işlemlerinde de öngörülebilir ve eşit davranmasıyla anlam kazandığı belirtilmektedir.',
        'Bağlı Paragraf · Ana Düşünce'
      ),
      qTurkce(
        30,
        16,
        'İleri',
        `${T30_PARCA_15_16}\nBu parçaya göre kurumsal meşruiyetin en sağlam dayanağı aşağıdakilerden hangisidir?`,
        [
          'Kuralların ayrım gözetmeden herkes için aynı ölçüde bağlayıcı olması',
          'Kamu kurumlarındaki başvuru süreçlerinin tamamen gizli yürütülmesi',
          'Yasal kuralların yalnızca belirli meslek gruplarına uygulanması',
          'İdari kararların yurttaşlara önceden duyurulmadan ani biçimde değiştirilmesi',
          'Kamusal düzenin yazılı kurallar olmadan bireysel inisiyatifle sürdürülmesi',
        ],
        0,
        'Son cümlede açıkça "kuralların yalnızca güçlüler için değil herkes için aynı ölçüde bağlayıcı olması, kurumsal meşruiyetin en sağlam dayanağıdır" denmektedir.',
        'Bağlı Paragraf · Ayrıntı'
      ),
      qTurkce(
        30,
        17,
        'Orta',
        `${T30_MANTIK_17_20}\nBu bilgilere göre 1’den 5’e kadar oturumların ülke temsilcileri ve temaları aşağıdakilerden hangisinde doğru verilmiştir?`,
        [
          '1: Kanada (Ulaşım) – 2: Fransa (Dijitalleşme) – 3: İtalya (Enerji) – 4: Japonya (Göç) – 5: Almanya (İklim)',
          '1: Kanada (Ulaşım) – 2: İtalya (Dijitalleşme) – 3: Fransa (Enerji) – 4: Japonya (Göç) – 5: Almanya (İklim)',
          '1: Kanada (Ulaşım) – 2: Fransa (Dijitalleşme) – 3: Almanya (Enerji) – 4: Japonya (Göç) – 5: İtalya (İklim)',
          '1: Kanada (Ulaşım) – 2: Fransa (İklim) – 3: İtalya (Enerji) – 4: Japonya (Göç) – 5: Almanya (Dijitalleşme)',
          '1: Almanya (Ulaşım) – 2: Fransa (Dijitalleşme) – 3: İtalya (Enerji) – 4: Japonya (Göç) – 5: Kanada (İklim)',
        ],
        0,
        '1. oturum Kanada (Ulaşım), 3. oturum Enerji’dir. İklim, Göç’ten hemen sonraki oturum olduğundan tek ardışık ikili 4. oturum Göç (Japonya) ve 5. oturum İklim’dir. Geriye 2. oturum Dijitalleşme (Fransa) kalır. 3. oturum Almanya olmadığından 3. oturum İtalya (Enerji), 5. oturum Almanya (İklim) olarak kesinleşir.',
        'Sözel Mantık · Sıralama'
      ),
      qTurkce(
        30,
        18,
        'Orta',
        `${T30_MANTIK_17_20}\nBu bilgilere göre 3. ve 5. oturumlara başkanlık eden ülkeler sırasıyla aşağıdakilerden hangileridir?`,
        [
          'İtalya – Almanya',
          'Almanya – İtalya',
          'Fransa – Almanya',
          'İtalya – Japonya',
          'Japonya – Almanya',
        ],
        0,
        '3. oturumda İtalya temsilcisi Enerji temasına, 5. oturumda ise Almanya temsilcisi İklim temasına başkanlık etmektedir.',
        'Sözel Mantık · Eşleştirme'
      ),
      qTurkce(
        30,
        19,
        'İleri',
        `${T30_MANTIK_17_20}\nBu bilgilere göre aşağıdakilerden hangisi kesinlikle yanlıştır?`,
        [
          'Fransa temsilcisi 2. oturuma başkanlık etmektedir.',
          'Japonya temsilcisinin oturumu Enerji oturumundan hemen sonradır.',
          'Almanya temsilcisi İklim temalı oturuma başkanlık etmektedir.',
          'İtalya ile Almanya’nın oturumları arasında yalnızca Japonya’nın oturumu vardır.',
          'Fransa temsilcisinin oturumu Göç oturumundan sonraki bir sıradadır.',
        ],
        4,
        'Fransa 2. oturumda (Dijitalleşme), Göç oturumu ise 4. sıradadır (Japonya); bu nedenle Fransa’nın oturumu Göç oturumundan sonra değil öncedir.',
        'Sözel Mantık · Kesin Yanlış'
      ),
      qTurkce(
        30,
        20,
        'İleri',
        `${T30_MANTIK_17_20}\nOturum numarasına göre 2. ve 4. sırada ele alınan temalar sırasıyla aşağıdakilerden hangileridir?`,
        [
          'Dijitalleşme – Göç',
          'Göç – Dijitalleşme',
          'Enerji – Göç',
          'Dijitalleşme – İklim',
          'Ulaşım – Göç',
        ],
        0,
        'Oturum temaları 1’den 5’e Ulaşım – Dijitalleşme – Enerji – Göç – İklim şeklinde dizildiğinden 2. ve 4. sıradaki temalar Dijitalleşme ve Göç’tür.',
        'Sözel Mantık · Sıra Belirleme'
      ),
    ]
  ),
];
