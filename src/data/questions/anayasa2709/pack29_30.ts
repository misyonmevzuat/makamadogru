import { AnayasaTestPack } from '../../../types/exam';
import { q2709 } from './helpers';

export const PACK_29: AnayasaTestPack = {
  id: 'anayasa-2709-test-29',
  testNumber: 29,
  title: 'Test 29 · Başlangıç Hükümleri, Genel Esaslar ve Anayasanın Bağlayıcılığı',
  articleRange: '2709 s. Anayasa Başlangıç ve m. 1–12',
  focusSummary: 'Anayasa’nın Başlangıç Kısmının Hukuki Niteliği, Türkiye Devletinin Şekli, Cumhuriyetin Nitelikleri (m.2), Devletin Ülkesi, Milleti, Dili, Bayrağı, Milli Marşı ve Başkenti (m.3), Egemenlik ve Kullanılması (m.6), Kanun Önünde Eşitlik (m.10).',
  durationMinutes: 25,
  questions: [
    q2709(29, 1, 'Temel',
      '1982 Anayasası’nın "Başlangıç" kısmı metne dahil midir ve hukuki bağlayıcılığı nedir?',
      [
        'Başlangıç kısmı sadece siyasi bir beyanname olup hukuki bağlayıcılığı yoktur',
        'Başlangıç kısmı Anayasa metnine dahildir ve Anayasa maddeleri gibi bağlayıcı hukuki niteliğe sahiptir',
        'Başlangıç kısmı sadece mahkemeler için tavsiye niteliğindedir',
        'Yalnızca Anayasa Mahkemesi kararlarında gerekçe olarak kullanılabilir, kanunlarda kullanılamaz',
        'Başlangıç kısmı 2017 değişikliğiyle metinden çıkarılmıştır'
      ],
      1,
      'Anayasa Mahkemesi içtihatlarına ve anayasa teorisine göre 1982 Anayasası’nın Başlangıç kısmı Anayasa metnine dahildir ve Anayasa maddeleri gibi tam hukuki bağlayıcılığa sahiptir.',
      '2709 s. Anayasa Başlangıç'
    ),
    q2709(29, 2, 'Orta',
      '1982 Anayasası m.1 gereğince Türkiye Devletinin şekli nedir?',
      [
        'Federal bir cumhuriyettir',
        'Türkiye Devleti bir Cumhuriyettir',
        'Parlamenter monarşidir',
        'Konfederasyon devletidir',
        'Başkanlık rejimiyle yönetilen federasyondur'
      ],
      1,
      'Anayasa m.1 hükmü şöyledir: "Türkiye Devleti bir Cumhuriyettir."',
      '2709 s. Anayasa m. 1'
    ),
    q2709(29, 3, 'İleri',
      '1982 Anayasası m.4 gereğince Anayasa’nın hangi maddelerinin değiştirilmesi ve değiştirilmesinin teklif edilmesi dahi yasaklanmıştır?',
      [
        'Yalnızca m.1 (Devletin şekli)',
        'm.1, m.2 ve m.3 maddeleri',
        'm.1’den m.10’a kadar olan tüm maddeler',
        'Yalnızca m.2’de yer alan laiklik ilkesi',
        'Hiçbir madde değiştirilemezlik koruması altında değildir'
      ],
      1,
      'Anayasa m.4 uyarınca Anayasa’nın 1 inci maddesindeki Devletin şeklinin Cumhuriyet olduğu hakkındaki hüküm ile 2 nci maddesindeki Cumhuriyetin nitelikleri ve 3 üncü maddesi hükümleri değiştirilemez ve değiştirilmesi teklif edilemez.',
      '2709 s. Anayasa m. 4'
    ),
    q2709(29, 4, 'Temel',
      '1982 Anayasası m.6 uyarınca "Egemenlik" kime aittir ve nasıl kullanılır?',
      [
        'Egemenlik kayıtsız şartsız Cumhurbaşkanına aittir',
        'Egemenlik kayıtsız şartsız Milletindir; Türk Milleti, egemenliğini, Anayasanın koyduğu esaslara göre, yetkili organları eliyle kullanır',
        'Egemenlik uluslararası kuruluşlara devredilebilir',
        'Egemenlik doğrudan ordu komutanlarına aittir',
        'Egemenlik mahkemeler eliyle kullanılır'
      ],
      1,
      'Anayasa m.6 uyarınca egemenlik kayıtsız şartsız Milletindir.',
      '2709 s. Anayasa m. 6'
    ),
    q2709(29, 5, 'İleri',
      '1982 Anayasası m.10 uyarınca "Kanun Önünde Eşitlik" ilkesi ve "Pozitif Ayrımcılık" kuralı ile ilgili aşağıdakilerden hangisi doğrudur?',
      [
        'Hiç kimseye hiçbir şekilde ayrıcalık tanınamaz, pozitif ayrımcılık anayasaya aykırıdır',
        'Herkes, dil, ırk, renk, cinsiyet, siyasi düşünce vb. sebeplerle ayrım gözetilmeksizin kanun önünde eşittir; ancak çocuklar, yaşlılar, engelliler, harp ve vazife şehitlerinin dul ve yetimleri ile malul ve gaziler için alınacak tedbirler eşitlik ilkesine aykırı sayılmaz',
        'Kadınlar ve erkekler arasında pozitif ayrımcılık sadece özel hukuk sözleşmelerinde uygulanabilir',
        'Eşitlik ilkesi sadece Türk vatandaşları için geçerlidir',
        'Devlet memurları kanun önünde vatandaşlardan üstün statüdedir'
      ],
      1,
      'Anayasa m.10 gereğince herkes kanun önünde eşittir; çocuklar, yaşlılar, engelliler, harp ve vazife şehitlerinin dul ve yetimleri ile malul ve gaziler için alınacak tedbirler eşitlik ilkesine aykırı sayılmaz.',
      '2709 s. Anayasa m. 10'
    ),
    q2709(29, 6, 'Orta',
      '1982 Anayasası m.11 uyarınca "Anayasanın Bağlayıcılığı ve Üstünlüğü" ilkesi hangi organları ve kişileri bağlar?',
      [
        'Yalnızca mahkemeleri ve savcıları bağlar',
        'Anayasa hükümleri, yasama, yürütme ve yargı organlarını, idare makamlarını ve diğer kuruluş ve kişileri bağlayan temel kanundur',
        'Yalnızca idari makamların uyması zorunludur',
        'Cumhurbaşkanlığı kararnamesi anayasadan üstündür',
        'Anayasa hükümleri tavsiye niteliğindedir'
      ],
      1,
      'Anayasa m.11 uyarınca Anayasa hükümleri, yasama, yürütme ve yargı organlarını, idare makamlarını ve diğer kuruluş ve kişileri bağlayan temel hukuk kurallarıdır.',
      '2709 s. Anayasa m. 11'
    ),
    q2709(29, 7, 'İleri',
      '1982 Anayasası m.3 uyarınca Türkiye Devletinin bayrağı, milli marşı, dili ve başkentiyle ilgili anayasal hüküm nasıldır?',
      [
        'Bayrağı, şekli kanununda belirtilen, beyaz ay yıldızlı al bayraktır; milli marşı İstiklal Marşıdır; dili Türkçedir; başkenti Ankara’dır',
        'Bayrağı kırmızı zemin üzerine beyaz ay yıldızlı bayraktır, başkenti İstanbul’dur',
        'Milli marşı her 10 yılda bir yenilenir',
        'Devletin dili Türkçe olmakla birlikte bölgelerde ikinci resmi dil kullanılabilir',
        'Başkentin Ankara olduğu kanunla değiştirilebilir'
      ],
      0,
      'Anayasa m.3 uyarınca Türkiye Devletinin ülkesi ve milletiyle bölünmez bütünlüğü, dili Türkçe, bayrağı şekli kanununda belirtilen beyaz ay yıldızlı al bayrak, millî marşı "İstiklal Marşı", başkenti Ankara’dır.',
      '2709 s. Anayasa m. 3'
    ),
    q2709(29, 8, 'Orta',
      '1982 Anayasası m.5 gereğince "Devletin Temel Amaç ve Görevleri" arasında aşağıdakilerden hangisi yer almaz?',
      [
        'Türk milletinin bağımsızlığını ve bütünlüğünü korumak',
        'Cumhuriyeti ve demokrasiyi korumak',
        'Kişilerin ve toplumun refah, huzur ve mutluluğunu sağlamak',
        'Devletin ekonomik alanda tüm ticari işletmeleri tek başına işletmesini zorunlu kılmak',
        'Kişinin temel hak ve hürriyetlerini, sosyal hukuk devleti ve adalet ilkeleriyle bağdaşmayacak surette sınırlayan engelleri kaldırmak'
      ],
      3,
      'Anayasa m.5 uyarınca devletin temel amaç ve görevleri arasında özel ticari işletmelerin yasaklanması yer almaz.',
      '2709 s. Anayasa m. 5'
    ),
    q2709(29, 9, 'İleri',
      '1982 Anayasası m.7 uyarınca "Yasama Yetkisi" nasıl kullanılır ve devredilebilir mi?',
      [
        'Yasama yetkisi Türk Milleti adına TBMM’nindir ve devredilemez',
        'Yasama yetkisi Cumhurbaşkanlığı kararnamesiyle yürütme organına devredilebilir',
        'Yasama yetkisi Bakanlar Kurulu ile ortaklaşa kullanılır',
        'Yargı organları da kanun çıkarma yetkisine sahiptir',
        'Yasama yetkisi valiliklere devredilebilir'
      ],
      0,
      'Anayasa m.7 gereğince yasama yetkisi Türk Milleti adına TBMM’nindir ve devredilemez.',
      '2709 s. Anayasa m. 7'
    ),
    q2709(29, 10, 'Orta',
      '1982 Anayasası m.8 uyarınca "Yürütme Yetkisi ve Görevi" hangi makam tarafından, nasıl kullanılır ve yerine getirilir?',
      [
        'Yürütme yetkisi ve görevi, Başbakan ve Bakanlar Kurulu tarafından kullanılır',
        'Yürütme yetkisi ve görevi, Cumhurbaşkanı tarafından Anayasaya ve kanunlara uygun olarak kullanılır ve yerine getirilir',
        'Yürütme yetkisi TBMM tarafından doğrudan kullanılır',
        'Yürütme yetkisi Yargıtay başsavcısının denetiminde valiliklerce yürütülür',
        'Yürütme yetkisi özerk kurullar tarafından kullanılır'
      ],
      1,
      'Anayasa m.8 uyarınca yürütme yetkisi ve görevi, Cumhurbaşkanı tarafından Anayasaya ve kanunlara uygun olarak kullanılır ve yerine getirilir.',
      '2709 s. Anayasa m. 8'
    ),
    q2709(29, 11, 'İleri',
      '1982 Anayasası m.9 uyarınca "Yargı Yetkisi" Türk Milleti adına hangi organlar tarafından kullanılır?',
      [
        'Bağımsız ve tarafsız mahkemeler tarafından kullanılır',
        'Cumhurbaşkanı ve Adalet Bakanlığı tarafından kullanılır',
        'TBMM ve Anayasa Mahkemesi tarafından kullanılır',
        'Yalnızca Yargıtay ve Danıştay genel kurullarınca kullanılır',
        'Askeri mahkemeler ve idari kurullarca kullanılır'
      ],
      0,
      'Anayasa m.9 uyarınca yargı yetkisi, Türk Milleti adına bağımsız ve tarafsız mahkemeler tarafından kullanılır.',
      '2709 s. Anayasa m. 9'
    ),
    q2709(29, 12, 'Temel',
      '1982 Anayasası m.6/3 hükmüne göre hiçbir kimse veya organ kaynağını Anayasadan almayan bir devlet yetkisi kullanamaz; bu ilke anayasa hukukunda hangi temel esasla ifade edilir?',
      [
        'Sınırsız takdir yetkisi ilkesi',
        'Yetki paralelliği ilkesi',
        'Anayasal yetki ilkesi (Kaynağını Anayasadan almayan yetki yasağı)',
        'İdari vesayet ilkesi',
        'Merkezden yönetim ilkesi'
      ],
      2,
      'Anayasa m.6/3 gereğince hiçbir kimse veya organ, kaynağını Anayasadan almayan bir devlet yetkisi kullanamaz (Anayasal yetki / sınırlı yetki ilkesi).',
      '2709 s. Anayasa m. 6/3'
    ),
    q2709(29, 13, 'Orta',
      '1982 Anayasası m.2’de yer alan "Atatürk Milliyetçiliğine Bağlılık" kavramı hangi anayasal koruma rejimine tabidir?',
      [
        'Sadece geçici bir maddedir',
        'Cumhuriyetin nitelikleri arasında m.2’de yer alır ve m.4 gereğince değiştirilmesi teklif dahi edilemez',
        'Yalnızca dış politika belgelerinde geçerlidir',
        'Bakanlar kurulu kararıyla kaldırılabilir',
        'Anayasa mahkemesince değiştirilebilir'
      ],
      1,
      'Atatürk milliyetçiliğine bağlı devlet anlayışı Anayasa m.2’de yer alır ve m.4 uyarınca değiştirilemezlik koruması altındadır.',
      '2709 s. Anayasa m. 2, 4'
    ),
    q2709(29, 14, 'İleri',
      '1982 Anayasası m.10 uyarınca kadınlar ve erkekler eşit haklara sahiptir hükmüne 2004 yılında eklenen cümlenin özü nedir?',
      [
        'Devlet, bu eşitliğin yaşama geçmesini sağlamakla yükümlüdür. Bu maksatla alınacak tedbirler eşitlik ilkesine aykırı olarak yorumlanamaz',
        'Kadınlar çalışma hayatından tamamen men edilebilir',
        'Erkekler her alanda üstün haklara sahiptir',
        'Eşitlik ilkesi sadece siyasi haklarda geçerlidir',
        'Kadınların seçme seçilme hakkı eşlerinin iznine bağlıdır'
      ],
      0,
      '2004 yılında Anayasa m.10’a eklenen fıkra ile pozitif ayrımcılığın eşitlik ilkesine aykırı olmayacağı hükme bağlanmıştır.',
      '2709 s. Anayasa m. 10'
    ),
    q2709(29, 15, 'Orta',
      '1982 Anayasası Başlangıç kısmında belirtilen "Milli Egemenlik" anlayışı ve temel felsefe ile ilgili aşağıdakilerden hangisi yanlıştır?',
      [
        'Milli egemenliğin yansıması olarak hiç kimseye imtiyaz tanınamaz',
        'Atatürk’ün belirlediği milliyetçilik anlayışı ve medeniyetçilik hedefi esastır',
        'Egemenlik hakkı ilahi bir kaynağa dayanır',
        'Hürriyetçi demokrasi ve insan haklarına saygı esastır',
        'Vatandaşların hak ve hürriyetlerinin korunması vurgulanır'
      ],
      2,
      '1982 Anayasası laik ve demokratik bir anayasa olup egemenlik ilahi bir kaynağa değil, kayıtsız şartsız Millete dayanır.',
      '2709 s. Anayasa Başlangıç'
    ),
    q2709(29, 16, 'İleri',
      '1982 Anayasası m.12 gereğince temel hak ve hürriyetlerin niteliği ve kötüye kullanılamaması bakımından bireyin hakları ne anlama gelir?',
      [
        'Herkes, kişiliğine bağlı, dokunulmaz, devredilmez, vazgeçilmez temel hak ve hürriyetlere sahiptir',
        'Temel haklar devlet tarafından bireylere bağışlanmış geçici lütuflardır',
        'Temel haklar dilediği zaman devlet başkanı tarafından askıya alınabilir',
        'Birey temel haklarından dilediği gibi sözleşmeyle tamamen vazgeçebilir',
        'Haklar sadece vergi ödeyenler için geçerlidir'
      ],
      0,
      'Anayasa m.12 uyarınca herkes, kişiliğine bağlı, dokunulmaz, devredilmez, vazgeçilmez temel hak ve hürriyetlere sahiptir.',
      '2709 s. Anayasa m. 12'
    ),
    q2709(29, 17, 'Orta',
      '1982 Anayasası m.2’de belirtilen "Demokratik Devlet" ilkesinin kurumsal gerekleri arasında aşağıdakilerden hangisi yer almaz?',
      [
        'Serbest ve adil seçimler',
        'Siyasi pluralizm',
        'Temel hak ve özgürlüklerin güvence altında olması',
        'Siyasi iktidarın tek bir kişi tarafından denetlenmeden ömür boyu kullanılması',
        'Yargı bağımsızlığı ve kuvvetler ayrılığı'
      ],
      3,
      'Demokratik devlet ilkesi, iktidarın serbest seçimlerle, kuvvetler ayrılığı ve denetlenebilirlik ilkeleri içinde kullanılmasını zorunlu kılar.',
      '2709 s. Anayasa m. 2'
    ),
    q2709(29, 18, 'İleri',
      '1982 Anayasası m.3’ün koruduğu başkent, bayrak ve milli marş gibi kurumsal unsurların değiştirilmesi teklif edilebilir mi?',
      [
        'Evet, referandumla değiştirilebilir',
        'Hayır, m.4 gereğince m.3’te yer alan başkent, bayrak, milli marş ve dil hükümleri değiştirilemez ve değiştirilmesi teklif dahi edilemez',
        'Sadece TBMM üçte iki çoğunlukla değiştirebilir',
        'Bakanlar kurulu kararıyla başkent başka şehre taşınabilir',
        'Anayasa Mahkemesinin izniyle mümkündür'
      ],
      1,
      'Anayasa m.4 uyarınca m.3’te yer alan hükümler değiştirilemez ve değiştirilmesi teklif dahi edilemez.',
      '2709 s. Anayasa m. 3, 4'
    ),
    q2709(29, 19, 'Orta',
      '1982 Anayasası m.6/2 gereğince egemenliğin kullanılması hususunda anayasal kural nasıldır?',
      [
        'Egemenlik hiçbir surette hiçbir kişiye, zümreye veya sınıfa devredilemez; hiçbir kimse veya organ kaynağını Anayasadan almayan bir devlet yetkisi kullanamaz',
        'Egemenlik padişah soyundan gelenlere devredilebilir',
        'Egemenlik hakkı uluslararası şirketlere ihale edilebilir',
        'Meclis başkanı dilediği zaman egemenlik yetkisini tek başına kullanabilir',
        'Egemenlik askeri konsey tarafından kullanılır'
      ],
      0,
      'Anayasa m.6/2 uyarınca egemenlik, hiçbir surette hiçbir kişiye, zümreye veya sınıfa devredilemez.',
      '2709 s. Anayasa m. 6/2'
    ),
    q2709(29, 20, 'İleri',
      '1982 Anayasası m.2’de sayılan "İnsan Haklarına Dayanan Devlet" kavramı ile ilgili anayasal felsefe nedir?',
      [
        'Devletin temel amacının insan haklarını korumak, kollamak ve haklara saygılı bir hukuk düzeni kurmak olduğu esasıdır',
        'İnsan hakları sadece yabancılara tanınan bir haktır',
        'Devlet dilediği zaman insan haklarını tamamen kaldırabilir',
        'İnsan hakları anayasal metinlerde yer almaz',
        'İnsan hakları sadece ekonomik alanda geçerlidir'
      ],
      0,
      'Anayasa m.2 uyarınca Türkiye Cumhuriyeti insan haklarına dayanan bir hukuk devletidir.',
      '2709 s. Anayasa m. 2'
    ),
  ],
};

export const PACK_30: AnayasaTestPack = {
  id: 'anayasa-2709-test-30',
  testNumber: 30,
  title: 'Test 30 · 1982 Anayasası Kaymakamlık Sınavı Büyük Sentez ve Genel Tekrar',
  articleRange: '2709 s. Anayasa Tamamı (Kapsamlı Sentez)',
  focusSummary: 'Yasama, Yürütme, Yargı, Temel Haklar, Mali Hükümler ve Anayasal Rejimin Tamamını Kapsayan Üst Düzey Kaymakamlık Akademik Soru Sentezi.',
  durationMinutes: 30,
  questions: [
    q2709(30, 1, 'İleri',
      '1982 Anayasası sistematiği bütün olarak ele alındığında, yasama dokunulmazlığı, Cumhurbaşkanı cezai sorumluluğu ve Anayasa Mahkemesi üyelik süreleri bakımından aşağıdakilerden hangisi doğrudur?',
      [
        'Milletvekili dokunulmazlığı süresizdir; Cumhurbaşkanı Yüce Divanda yargılanamaz; AYM üyeleri ömür boyu görev yapar',
        'Milletvekili dokunulmazlığı geçici olup Meclis kararıyla kaldırılabilir; Cumhurbaşkanı hakkında üye tam sayısının 2/3 oyuyla Yüce Divan kararı alınabilir; AYM üyeleri 12 yıl için seçilir',
        'Cumhurbaşkanı sadece Anayasa Mahkemesi kararıyla görevden alınabilir; AYM üyeleri her 4 yılda bir yenilenir',
        'Yasama dokunulmazlığı sadece bakanlar için geçerlidir',
        'AYM kararlarına karşı AİHS nezdinde itiraz edilemez'
      ],
      1,
      'Genel sentez: Yasama dokunulmazlığı geçici ve kaldırılabilir niteliktedir; Cumhurbaşkanı cezai sorumluluğunda Yüce Divana sevk 400 (2/3) oyla olur; AYM üyeleri 12 yıl için seçilir ve yeniden seçilemezler.',
      '2709 s. Anayasa m. 83, 105, 147'
    ),
    q2709(30, 2, 'İleri',
      '1982 Anayasası uyarınca normlar hiyerarşisinde "Kanun, Cumhurbaşkanlığı Kararnamesi, Milletlerarası Andlaşma ve Yönetmelik" arasındaki ilişki dikkate alındığında aşağıdakilerden hangisi yanlıştır?',
      [
        'Yönetmelikler kanunlara ve CBK’lere aykırı olamaz',
        'Usulüne göre yürürlüğe konulmuş temel haklara ilişkin milletlerarası andlaşmalar ile kanunların çatışmasında milletlerarası andlaşma hükümleri esas alınır',
        'Olağan Cumhurbaşkanlığı kararnameleri kanunlarda açıkça düzenlenen konularda çıkarılabilir',
        'Kanun ile olağan CBK aynı konuyu farklı düzenlediğinde kanun hükümleri uygulanır',
        'Anayasa değişiklikleri normlar hiyerarşisinin en tepesinde yer alan Anayasa hükümlerine tabidir'
      ],
      2,
      'Olağan Cumhurbaşkanlığı kararnameleri "kanunda açıkça düzenlenen konularda çıkarılamaz" (m.104); dolayısıyla bu ifade yanlıştır.',
      '2709 s. Anayasa m. 104, 90'
    ),
    q2709(30, 3, 'İleri',
      '1982 Anayasası uyarınca Anayasa Mahkemesinin denetim yetkileri ve başvuru yolları (Soyut norm denetimi, somut norm denetimi ve bireysel başvuru) bakımından aşağıdakilerden hangisi doğrudur?',
      [
        'Bireysel başvuru yoluyla kanunların iptali doğrudan istenebilir',
        'Somut norm denetimi (itiraz yolu) sadece Yargıtay başsavcısının başvurusuyla yapılabilir',
        'Soyut norm denetiminde (iptal davası) Cumhurbaşkanı, en çok üyeye sahip iki siyasi parti grubu ve üye tam sayısının en az beşte biri milletvekili dava açabilir',
        'Anayasa Mahkemesi ilk derece mahkemesi sıfatıyla tüm ceza davalarına bakabilir',
        'AYM kararları sadece idari makamları bağlar, mahkemeleri bağlamaz'
      ],
      2,
      'Soyut norm denetiminde (iptal davası) yetkili özneler m.148/150’de sınırlı olarak sayılmıştır.',
      '2709 s. Anayasa m. 148, 150'
    ),
    q2709(30, 4, 'İleri',
      '1982 Anayasası m.119 ve m.15 uyarınca Olağanüstü Hal (OHAL) rejiminde çıkarılan kararnameler ve temel hakların durdurulması rejimiyle ilgili aşağıdakilerden hangisi doğrudur?',
      [
        'OHAL döneminde çıkarılan kararnameler anayasa mahkemesince esastan ve şekilden denetlenebilir',
        'OHAL kararnameleriyle kişinin maddi ve manevi varlığının bütünlüğü tamamen askıya alınabilir',
        'OHAL döneminde çekirdek haklara (yaşama hakkı, maddi/manevi bütünlük, din vicdan hürriyeti, suç ve cezaların geriye yürümezliği) dokunulamaz ve milletlerarası hukuki yükümlülükler ihlal edilemez',
        'OHAL kararnamelerinin TBMM onayına sunulması zorunlu değildir',
        'OHAL ilan etme yetkisi TBMM’ye aittir'
      ],
      2,
      'Anayasa m.15 ve m.119 uyarınca OHAL döneminde çıkarılan kararnamelerde çekirdek haklara dokunulamaz.',
      '2709 s. Anayasa m. 15, 119'
    ),
    q2709(30, 5, 'İleri',
      '1982 Anayasası m.159 uyarınca Hâkimler ve Savcılar Kurulu (HSK) ile ilgili aşağıdakilerden hangisi doğrudur?',
      [
        'Kurulun başkanı Yargıtay Birinci Başkanıdır ve üyeleri ömür boyu görev yapar',
        'Kurul 13 üyeden oluşur, Adalet Bakanı doğal başkandır, iki daire halinde çalışır ve meslekten çıkarma dışındaki kararlarına karşı yargı yolu kapalıdır',
        'HSK kararlarına karşı Anayasa Mahkemesine bireysel başvuru yapılamaz, tüm kararları yargı denetimine açıktır',
        'Kurul üyelerinin tamamı TBMM tarafından seçilir',
        'Kurul doğrudan başbakana bağlı olarak çalışır'
      ],
      1,
      'HSK 13 üyeli, Adalet Bakanı başkanlığında iki daireli anayasal kuruldur; meslekten çıkarma dışındaki kararları yargı denetimi dışındadır.',
      '2709 s. Anayasa m. 159'
    ),
    q2709(30, 6, 'İleri',
      '1982 Anayasası m.161 ve m.162 uyarınca bütçe ve kesinhesap süreçlerinde Cumhurbaşkanı ile TBMM’nin yetkileri bakımından aşağıdakilerden hangisi doğrudur?',
      [
        'Bütçe kanun teklifini TBMM hazırlar, Cumhurbaşkanı onaylar',
        'Bütçe kanun teklifi malî yıl başından en az 75 gün önce Cumhurbaşkanınca TBMM’ye sunulur; kesinhesap kanun teklifi ise mali yılın sonundan başlayarak en geç 6 ay sonra sunulur',
        'Kesinhesap raporunu Sayıştay değil, doğrudan Maliye Bakanlığı hazırlar ve TBMM’ye sunar',
        'Bütçe komisyonunda milletvekilleri harcama artırıcı ödenek teklif edebilirler',
        'Bütçenin süresinde kabul edilememesi durumunda hükümet düşer'
      ],
      1,
      'Anayasa m.161 ve m.162 uyarınca bütçe teklifi 75 gün önce sunulur; kesinhesap teklifi mali yıl sonundan itibaren en geç 6 ay sonra Cumhurbaşkanınca verilir.',
      '2709 s. Anayasa m. 161, 162'
    ),
    q2709(30, 7, 'İleri',
      '1982 Anayasası m.175 uyarınca Anayasa Değişikliği kanunlarının kabulü ve halkoylaması (referandum) nisapları açısından aşağıdakilerden hangisi doğrudur?',
      [
        '300 milletvekilinin oyuyla anayasa değiştirilebilir',
        '360 ile 400 arasında kabul edilen anayasa değişiklikleri Cumhurbaşkanınca halkoylamasına sunulur; 400 ve üzerinde kabul edilenler ise Cumhurbaşkanınca onaylanabilir veya isterse halkoylamasına sunulabilir',
        'Tüm anayasa değişikliklerinde halkoylaması zorunludur',
        'Anayasa değişiklikleri referandumda %30 oyla kabul edilir',
        'Cumhurbaşkanı anayasa değişikliği teklifini TBMM’ye sunabilir'
      ],
      1,
      'Anayasa m.175 uyarınca 360–400 arası kabul zorunlu referandum; 400 ve üstü ise Cumhurbaşkanının takdirine bağlı (veya onaya) tabidir.',
      '2709 s. Anayasa m. 175'
    ),
    q2709(30, 8, 'İleri',
      '1982 Anayasası m.2 ve m.4 hükümleri dikkate alındığında, Cumhuriyetin temel nitelikleri ve değiştirilemezlik ilkesiyle ilgili aşağıdakilerden hangisi doğrudur?',
      [
        'm.1, m.2 ve m.3 maddeleri değiştirilemez ve değiştirilmesi teklif dahi edilemez',
        'Anayasa Mahkemesi kararıyla m.2’deki laiklik ilkesi değiştirilebilir',
        'TBMM üye tam sayısının dörtte üçüyle anayasanın değiştirilemez maddeleri değiştirilebilir',
        'Sadece 1. madde değiştirilemez koruma altındadır',
        'İnkılap kanunları anayasanın değiştirilemez maddeleriyle aynı statüdedir'
      ],
      0,
      'Anayasa m.4 gereğince m.1, m.2 ve m.3 maddeleri değiştirilemez ve değiştirilmesi teklif dahi edilemez.',
      '2709 s. Anayasa m. 4'
    ),
    q2709(30, 9, 'İleri',
      '1982 Anayasası m.127 kapsamında mahalli idarelerin (il özel idaresi, belediye, köy) statüsü ve merkezi idare ile ilişkileri bakımından aşağıdakilerden hangisi yanlıştır?',
      [
        'Mahalli idarelerin karar organları seçmenler tarafından seçilerek oluşturulur',
        'Merkezi idare, mahalli idareler üzerinde idari vesayet yetkisine sahiptir',
        'Mahalli idarelerin seçilmiş organlarının organlık sıfatını kaybetmesi kesin mahkeme kararıyla gerçekleşir',
        'Mahalli idarelerin kurulması ancak Cumhurbaşkanlığı kararnamesiyle olur, kanun gerekmez',
        'Mahalli idarelerin görev ve yetkileri kanunla düzenlenir'
      ],
      3,
      'Anayasa m.127 uyarınca mahalli idareler ancak "kanunla" kurulan kamu tüzel kişileridir.',
      '2709 s. Anayasa m. 127'
    ),
    q2709(30, 10, 'İleri',
      '1982 Anayasası m.135 kapsamında kamu kurumu niteliğindeki meslek kuruluşları ile ilgili aşağıdakilerden hangisi doğrudur?',
      [
        'Bu kuruluşlar siyasi partiler kurabilir ve seçimlerde aday gösterebilirler',
        'Kanunla kurulan, organları üyelerince yargı gözetimi altında seçilen kamu tüzel kişileridir; amaçları dışındaki faaliyetlerde bulunamazlar',
        'Üyelik zorunlu olmayıp tamamen isteğe bağlıdır',
        'Denetimleri doğrudan Sayıştay tarafından bütçe hesabı şeklinde yapılır',
        'Bu kuruluşların başkanı Adalet Bakanınca atanır'
      ],
      1,
      'Anayasa m.135 gereğince kamu kurumu niteliğindeki meslek kuruluşları kanunla kurulur, organları yargı gözetiminde seçilir ve amaçları dışındaki siyasi faaliyetlerde bulunamazlar.',
      '2709 s. Anayasa m. 135'
    ),
    q2709(30, 11, 'İleri',
      '1982 Anayasası m.130 ve m.131 uyarınca üniversiteler ve Yükseköğretim Kurulu (YÖK) ile ilgili aşağıdakilerden hangisi doğrudur?',
      [
        'Üniversiteler devlet idaresine tam bağımlı olup bilimsel özerkliğe sahip değildir',
        'YÖK anayasal bir kurul olup, yükseköğretim kurumlarını planlamak ve koordine etmekle görevlidir; üniversiteler ise bilimsel özerkliğe haiz kamu tüzel kişileridir',
        'Rektörler üniversite öğrencilerinin oylarıyla doğrudan seçilir',
        'YÖK üyelerinin tamamı Yargıtay tarafından seçilir',
        'Üniversiteler kanunla değil, yönetmelikle kurulur'
      ],
      1,
      'Anayasa m.130 ve m.131 uyarınca üniversiteler bilimsel ve idari özerkliğe sahip kamu tüzel kişileridir; YÖK ise yükseköğretim sistemini planlayan anayasal üst kuruldur.',
      '2709 s. Anayasa m. 130, 131'
    ),
    q2709(30, 12, 'İleri',
      '1982 Anayasası m.79 uyarınca Yüksek Seçim Kurulu (YSK) ile ilgili aşağıdakilerden hangisi doğrudur?',
      [
        'YSK kararlarına karşı Anayasa Mahkemesine bireysel başvuru yapılabilir',
        'YSK, Yargıtay ve Danıştay genel kurullarınca kendi üyeleri arasından gizli oyla seçilen üyelerden oluşur; kararları kesindir, aleyhine başka bir merciye başvurulamaz',
        'YSK üyelerini doğrudan Cumhurbaşkanı atar',
        'YSK kararları TBMM tarafından veto edilebilir',
        'YSK bir idari kurul olup kararlarına karşı Danıştayda iptal davası açılabilir'
      ],
      1,
      'Anayasa m.79 uyarınca YSK, Yargıtay ve Danıştay üyeleri arasından seçilen üyelerden oluşur; kararları kesindir, aleyhine hiçbir mercie başvurulamaz.',
      '2709 s. Anayasa m. 79'
    ),
    q2709(30, 13, 'İleri',
      '1982 Anayasası m.160 uyarınca Sayıştay’ın anayasal konumu ve işlevi nedir?',
      [
        'Sayıştay, adli yargı alanında temyiz incelemesi yapan yüksek mahkemedir',
        'Sayıştay, merkezi yönetim bütçesini TBMM adına denetleyen ve mahalli idare hesaplarını kesin hükme bağlayan yüksek denetim organıdır',
        'Sayıştay üyelerini Cumhurbaşkanı seçer',
        'Sayıştay raporları doğrudan bağlayıcı olmayıp tavsiye niteliğindedir',
        'Sayıştay sadece siyasi partilerin mali denetimini yapar'
      ],
      1,
      'Anayasa m.160 uyarınca Sayıştay, merkezi yönetim bütçesini TBMM adına denetler ve hesapları kesin hükme bağlar.',
      '2709 s. Anayasa m. 160'
    ),
    q2709(30, 14, 'İleri',
      '1982 Anayasası m.158 uyarınca Uyuşmazlık Mahkemesi hangi yargı kollarındaki görev ve hüküm uyuşmazlıklarını kesin olarak çözer?',
      [
        'Yalnızca ceza ve hukuk mahkemeleri arasındakileri',
        'Adli ve idari yargı mercileri arasındaki görev ve hüküm uyuşmazlıklarını',
        'Sayıştay ile Danıştay arasındakileri',
        'Yüksek Seçim Kurulu ile Anayasa Mahkemesi arasındakileri',
        'Sadece iş mahkemeleri ile vergi mahkemeleri arasındakileri'
      ],
      1,
      'Anayasa m.158 uyarınca Uyuşmazlık Mahkemesi, adli ve idari yargı mercileri arasındaki görev ve hüküm uyuşmazlıklarını kesin olarak çözer.',
      '2709 s. Anayasa m. 158'
    ),
    q2709(30, 15, 'İleri',
      '1982 Anayasası m.148 uyarınca Anayasa Mahkemesinin Yüce Divan sıfatıyla yargıladığı kişiler arasında aşağıdakilerden hangisi YER ALMAZ?',
      [
        'Cumhurbaşkanı ve Cumhurbaşkanı yardımcıları',
        'Bakanlar ve TBMM Başkanı',
        'Genelkurmay Başkanı ve Kuvvet Komutanları',
        'Belediye başkanları ve büyükşehir belediye başkanları',
        'Yargıtay Birinci Başkanı'
      ],
      3,
      'Belediye başkanları Yüce Divanda yargılanmazlar.',
      '2709 s. Anayasa m. 148'
    ),
    q2709(30, 16, 'İleri',
      '1982 Anayasası m.148/3 uyarınca bireysel başvuru (anayasa şikayeti) müessesesi Türk hukukuna hangi yıl ve hangi yöntemle girmiştir?',
      [
        '1982 orijinal anayasa metninde vardı',
        '2010 Anayasa Değişikliği ile m.148’e eklenmiştir',
        '2017 Anayasa Değişikliği ile eklenmiştir',
        '1995 Anayasa Değişikliği ile eklenmiştir',
        '2001 Anayasa Değişikliği ile eklenmiştir'
      ],
      1,
      'Bireysel başvuru 2010 Anayasa Değişikliği ile m.148’e eklenmiştir.',
      '2709 s. Anayasa m. 148/3'
    ),
    q2709(30, 17, 'İleri',
      '1982 Anayasası m.13 gereğince temel hak ve hürriyetlerin sınırlanmasında temel ölçütlerden biri olan "Ölçülülük İlkesi" hangi unsurları ihtiva eder?',
      [
        'Elverişlilik, gereklilik ve orantılılık',
        'Süreklilik, aleniyet ve eşitlik',
        'Kanunilik, idari vesayet ve kesinlik',
        'Geriye yürümezlik ve kazanılmış hak',
        'Mutlaklık ve takdir yetkisi'
      ],
      0,
      'Ölçülülük ilkesi elverişlilik, gereklilik ve orantılılık unsurlarından oluşur.',
      '2709 s. Anayasa m. 13'
    ),
    q2709(30, 18, 'İleri',
      '1982 Anayasası m.74 uyarınca "Kamu Denetçiliği Kurumu" (Ombudsmanlık) hangi yüksek organa bağlı olarak görev yapar?',
      [
        'Cumhurbaşkanlığına bağlıdır',
        'Türkiye Büyük Millet Meclisine (TBMM) bağlı olarak çalışır',
        'Adalet Bakanlığına bağlıdır',
        'Anayasa Mahkemesine bağlıdır',
        'Başbakanlığa bağlıdır'
      ],
      1,
      'Anayasa m.74 gereğince Kamu Denetçiliği Kurumu Türkiye Büyük Millet Meclisine bağlı olarak kurulan bir denetim kurumudur.',
      '2709 s. Anayasa m. 74'
    ),
    q2709(30, 19, 'İleri',
      '1982 Anayasası m.152 uyarınca somut norm denetimi (itiraz yolu) sürecinde mahkemenin AYM’ye başvurması durumunda en çok ne kadar süre içinde karar verilmezse mahkeme davasını yürürlükteki kanuna göre sonuçlandırır?',
      [
        '1 ay içinde',
        '3 ay içinde',
        '5 ay içinde',
        '6 ay içinde',
        '1 yıl içinde'
      ],
      2,
      'Anayasa m.152 gereğince AYM, işin kendisine gelişinden başlamak üzere beş (5) ay içinde karar vermezse mahkeme davayı yürürlükteki kanun hükümlerine göre sonuçlandırır.',
      '2709 s. Anayasa m. 152'
    ),
    q2709(30, 20, 'İleri',
      '1982 Anayasası bütünüyle değerlendirildiğinde, "Hukuk Devleti" ilkesinin en yetkin ve somut anayasal güvenceleri arasında aşağıdakilerden hangisi yer almaz?',
      [
        'İdarenin her türlü eylem ve işlemine karşı yargı yolunun açık olması',
        'Hakimlik teminatı ve mahkemelerin bağımsızlığı',
        'Suç ve cezaların kanuniliği ile masumiyet karinesi',
        'İdari makamların yargı kararlarını geciktirerek veya değiştirerek uygulama yetkisi',
        'Anayasa Mahkemesi tarafından yapılan soyut ve somut norm denetimi'
      ],
      3,
      'Hukuk devletinde idari makamların yargı kararlarını değiştirme veya geciktirme yetkisi kesinlikle yoktur; aksine m.138/son gereği kararlara aynen uymak zorundadırlar.',
      '2709 s. Anayasa m. 2, 11, 125, 138'
    ),
  ],
};
