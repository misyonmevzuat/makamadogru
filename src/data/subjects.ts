import { SubjectId, SubjectSpec } from '../types/exam';

export const EXAM_TOTALS = {
  GYGK: 38,
  ALAN: 82,
  TOTAL: 120,
  FULL_DURATION_MINUTES: 150,
  GYGK_DURATION_MINUTES: 50,
  ALAN_DURATION_MINUTES: 100,
} as const;

export const SUBJECTS: SubjectSpec[] = [
  {
    id: 'turkce',
    name: 'Türkçe',
    shortName: 'Türkçe',
    category: 'GYGK',
    categoryLabel: 'Genel Yetenek ve Genel Kültür',
    questionCount: 20,
    weightPercent: 16.7,
    recommendedMinutes: 25,
    description:
      'Sözcükte ve cümlede anlam, paragraf yorumlama, sözel mantık çıkarımları, ses-yazım-noktalama kuralları ve anlatım bozuklukları.',
    primaryLaws: ['TDK Güncel Yazım Kılavuzu', 'ÖSYM Sözel Mantık Metodolojisi'],
    topics: [
      'Sözcükte Anlam ve Deyim/Atasözü Yorumu',
      'Cümlede Anlam İlişkileri (Neden-Sonuç, Amaç, Koşul)',
      'Paragrafta Ana Düşünce, Yardımcı Düşünce ve Yapı',
      'Ses Bilgisi, Yazım Kuralları ve Noktalama İşaretleri',
      'Cümlenin Ögeleri, Fiilimsiler ve Anlatım Bozuklukları',
    ],
    lessons: [
      {
        title: '01. Paragraf Yapısı ve Çıkarım Teknikleri',
        summary:
          'Kaymakamlık sınavında Türkçe testinin yarısından fazlasını oluşturan paragraf soruları, akademik ve bürokratik metinleri hızlı ve hatasız çözümleme becerisini ölçer.',
        keyPoints: [
          'Önce soru kökünü okuyarak metne hangi odakla bakılacağını belirleyin (olumsuz soru köklerinde anahtar kelimeleri eşleştirin).',
          'Paragrafın giriş cümlesi kendinden önceki yargıya gönderme yapan bağlaçlarla ("bu yüzden", "nitekim", "oysa") başlayamaz.',
          '"Değinilmemiştir" sorularında metinde doğrudan yer almayan aşırı genellemeler ("her zaman", "yalnızca", "kesinlikle") çeldirici olarak kullanılır.',
        ],
      },
      {
        title: '02. Yazım Kuralları ve Noktalama İşaretleri',
        summary:
          'Resmi yazışma ve mevzuat diliyle doğrudan ilişkili olan yazım ve noktalama kuralları, her sınavda belirleyici puan getirir.',
        keyPoints: [
          'Kurum, kuruluş, kurul, birleşim, oturum ve iş yeri adlarına gelen ekler kesme işaretiyle ayrılmaz (ör. İçişleri Bakanlığına, Danıştayın).',
          'Belirli bir tarih bildiren ay ve gün adları büyük harfle başlar; "kanun", "tüzük", "yönetmelik" sözcükleri özel adla kullanıldığında büyük yazılır (ör. İl İdaresi Kanunu).',
          'Noktalı virgül (;), ögeleri arasında virgül bulunan sıralı cümleleri ayırmak veya özneden sonra eş görevli sözcüklerle karışmayı önlemek için kullanılır.',
        ],
        legislationRef: 'TDK İmla Kılavuzu & Resmi Yazışma Kuralları',
      },
    ],
  },
  {
    id: 'inkilap',
    name: 'Atatürk İlkeleri ve İnkılap Tarihi',
    shortName: 'İnkılap Tarihi',
    category: 'GYGK',
    categoryLabel: 'Genel Yetenek ve Genel Kültür',
    questionCount: 5,
    weightPercent: 4.2,
    recommendedMinutes: 6,
    description:
      'Milli Mücadele hazırlık dönemi, TBMM açılışı, Kurtuluş Savaşı cepheleri, Lozan Barış Antlaşması, Cumhuriyet inkılapları ve Atatürk dönemi dış politikası.',
    primaryLaws: ['Teşkilat-ı Esasiye (1921)', 'Lozan Barış Antlaşması (1923)', '1924 Anayasası'],
    topics: [
      'Amasya Genelgesi, Erzurum ve Sivas Kongreleri',
      'I. TBMM Dönemi ve Siyasi Gelişmeler',
      'Lozan Barış Konferansı ve Çözümlenen Konular',
      'Atatürk İlkeleri ve Hukuk/Eğitim/Ekonomi İnkılapları',
      '1923–1938 Dönemi Türk Dış Politikası',
    ],
    lessons: [
      {
        title: '01. Milli Mücadele Kongreleri ve Kurumsallaşma',
        summary:
          'Milli egemenlik ilkesinin ilk kez ifade edilmesinden Temsil Heyetinin tüm yurdu kapsar hale gelmesine kadar kurucu belgelerin kronolojisi sınavlarda sıklıkla karşılaştırılır.',
        keyPoints: [
          'Amasya Genelgesi (22 Haziran 1919): Kurtuluş Savaşının amacı, gerekçesi ve yöntemi ilk kez açıklandı ("Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır").',
          'Erzurum Kongresi: Toplanış bakımından bölgesel, aldığı kararlar bakımından ulusaldır; ilk kez milli sınırlardan ve manda-himayenin reddinden söz edildi.',
          'Sivas Kongresi: Tüm cemiyetler "Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti" adı altında birleştirildi, İrade-i Milliye gazetesi çıkarıldı.',
        ],
      },
      {
        title: '02. Cumhuriyet İnkılapları ve Dış Politika',
        summary:
          'İdari ve hukuki modernleşmenin temel taşları ile Lozan sonrası çözüme kavuşan meseleler (Boğazlar, Hatay, Nüfus Mübadelesi) temel sınav başlıklarıdır.',
        keyPoints: [
          '3 Mart 1924 Kanunları: Halifeliğin kaldırılması, Şer’iye ve Evkaf Vekaletinin kaldırılması, Erkan-ı Harbiye-i Umumiye Vekaletinin kaldırılması ve Tevhid-i Tedrisat Kanunu aynı gün kabul edildi.',
          '1936 Montrö Boğazlar Sözleşmesi ile Boğazlar Komisyonu kaldırılarak Boğazlar üzerindeki tam Türk egemenliği sağlandı.',
          'Hatay, 1939 yılında Hatay Millet Meclisinin kararıyla ana vatana katıldı.',
        ],
      },
    ],
  },
  {
    id: 'sosyo_ekonomik',
    name: 'Türkiye’nin Sosyo-Ekonomik Yapısı',
    shortName: 'Sosyo-Ekonomik Yapı',
    category: 'GYGK',
    categoryLabel: 'Genel Yetenek ve Genel Kültür',
    questionCount: 8,
    weightPercent: 6.7,
    recommendedMinutes: 10,
    description:
      'Türkiye’nin demografik dönüşümü, iç göç ve kentleşme dinamikleri, işgücü ve istihdam göstergeleri, bölgesel kalkınma projeleri ve sektörel yapı.',
    primaryLaws: ['TÜİK Demografi & İşgücü Göstergeleri', '12. Kalkınma Planı Çerçevesi', 'Bölgesel Kalkınma İdareleri'],
    topics: [
      'Nüfus Artışı, Yaş Yapısı ve Demografik Fırsat Penceresi',
      'İç Göç, Kentleşme ve Büyükşehirleşme Eğilimleri',
      'Bölgesel Kalkınma Projeleri (GAP, DAP, DOKAP, KOP) ve Kalkınma Ajansları',
      'Tarım, Sanayi ve Hizmetler Sektörünün GSYH ve İstihdam Payları',
      'Gelir Dağılımı (Gini Katsayısı) ve Sosyal Politika Göstergeleri',
    ],
    lessons: [
      {
        title: '01. Demografik Yapı, İstihdam ve Kentleşme',
        summary:
          'Mülki idare amirlerinin görev sahalarındaki toplumsal ve iktisadi dinamikleri kavramasını ölçen bu alan, TÜİK verilerinin yorumlanmasına dayanır.',
        keyPoints: [
          'Türkiye’de ortanca yaşın yükselmesi ve doğurganlık hızının yenilenme düzeyi (2,10) altına inmesi demografik yaşlanma sürecini hızlandırmaktadır.',
          '6360 sayılı Kanun sonrası il ve ilçe merkezlerinde yaşayan nüfus oranı %93’ün üzerine çıkmış; kırsal nüfus tanımı idari statü değişimiyle daralmıştır.',
          'İşgücüne katılma oranı, işsizlik oranı (işsizlerin işgücüne oranı) ve genç işsizlik ayrı ayrı izlenen temel işgücü göstergeleridir.',
        ],
      },
      {
        title: '02. Bölgesel Kalkınma Politikaları ve İdareleri',
        summary:
          'Bölgeler arası gelişmişlik farklarını azaltmak amacıyla kurulan Bölge Kalkınma İdareleri ve 26 Düzey-2 Kalkınma Ajansı sınavın çekirdek konularındandır.',
        keyPoints: [
          'GAP (Güneydoğu Anadolu Projesi): En eski ve en kapsamlı çok sektörlü entegre bölgesel kalkınma projesidir (9 il).',
          'Diğer Bölge Kalkınma İdareleri: KOP (Konya Ovası Projesi), DAP (Doğu Anadolu Projesi) ve DOKAP (Doğu Karadeniz Projesi).',
          '5449 sayılı Kanun uyarınca kurulan Kalkınma Ajansları, Düzey-2 bölgelerinde kamu-özel-STK iş birliğini koordine eder; illerde koordinasyonu Vali üstlenir.',
        ],
        legislationRef: '5449 Sayılı Kalkınma Ajansları ve İlgili KHK/CBK Düzenlemeleri',
      },
    ],
  },
  {
    id: 'demokratiklesme',
    name: 'İnsan Hakları',
    shortName: 'İnsan Hakları',
    category: 'GYGK',
    categoryLabel: 'Genel Yetenek ve Genel Kültür',
    questionCount: 5,
    weightPercent: 4.2,
    recommendedMinutes: 6,
    description:
      'İnsan haklarının tarihsel gelişimi, 1982 Anayasası temel haklar rejimi, Anayasa Mahkemesi ve AİHM bireysel başvurusu, 6701 TİHEK, 6328 KDK, 4982 Bilgi Edinme, 3071 Dilekçe, 5253 Dernekler ve 6698 KVKK.',
    primaryLaws: ['6701 Sayılı TİHEK', '6328 Sayılı KDK', '4982 Sayılı Bilgi Edinme', '3071 Sayılı Dilekçe', '5253 Sayılı Dernekler', '6698 Sayılı KVKK'],
    topics: [
      'İnsan Haklarının Kuşakları ve Temel İlkeler',
      '1982 Anayasasında Temel Hakların Sınırlandırılması (m.13) ve Durdurulması (m.15)',
      'Anayasa Mahkemesine ve AİHM’e Bireysel Başvuru Şartları',
      'Kamu Denetçiliği Kurumu (Ombudsmanlık) ve TİHEK',
      'Bilgi Edinme Hakkı (4982) ve Kişisel Verilerin Korunması (6698)',
    ],
    lessons: [
      {
        title: '01. Temel Hakların Sınırlandırılması ve Ulusal Koruma Mekanizmaları',
        summary:
          'Mülki idarenin kolluk ve idari işlem yetkisi ile bireysel hak ve özgürlükler arasındaki dengeyi kuran anayasal ve kurumsal mekanizmalar incelenir.',
        keyPoints: [
          'Anayasa m.13: Temel hak ve hürriyetler, özlerine dokunulmaksızın yalnızca Anayasanın ilgili maddelerinde belirtilen sebeplere bağlı olarak ve ancak kanunla sınırlanabilir (ölçülülük, demokratik toplum düzeninin gerekleri, laik Cumhuriyet).',
          '2010 Anayasa değişikliği ile Anayasa Mahkemesine bireysel başvuru hakkı ve TBMM Başkanlığına bağlı Kamu Denetçiliği Kurumu (KDK) ihdas edilmiştir.',
          '6701 sayılı Kanunla kurulan Türkiye İnsan Hakları ve Eşitlik Kurumu (TİHEK), ayrımcılık yasağı ihlallerini inceler ve ulusal önleme mekanizması görevini yürütür.',
        ],
        legislationRef: '1982 Anayasası m.13, m.15, m.74, m.148 · 6328 & 6701 Sayılı Kanunlar',
      },
    ],
  },
  {
    id: 'anayasa',
    name: 'Anayasa Hukuku',
    shortName: 'Anayasa Hukuku',
    category: 'ALAN',
    categoryLabel: 'Alan Bilgisi Testi',
    questionCount: 20,
    weightPercent: 16.7,
    recommendedMinutes: 25,
    description:
      'Anayasa teorisi, Türk anayasacılık tarihi, 1982 Anayasası’nın temel ilkeleri, Yasama (TBMM), Yürütme (Cumhurbaşkanlığı Hükümet Sistemi), Yargı ve Anayasa Yargısı.',
    primaryLaws: ['1982 T.C. Anayasası (2017 Değişiklikleri Dahil)', '6216 Sayılı AYM Kuruluş Kanunu', 'TBMM İçtüzüğü'],
    topics: [
      'Devlet Şekilleri, Hükümet Sistemleri ve Normlar Hiyerarşisi',
      '1982 Anayasasının Başlangıç ve Değiştirilemez İlkeleri (m.1–4)',
      'Yasama: TBMM Seçimleri, Milletvekilliğinin Düşmesi ve Yasama Dokunulmazlığı',
      'Kanun Yapım Süreci ve Anayasa Değişikliği Usulü (m.175)',
      'Yürütme: Cumhurbaşkanının Görevleri, Cumhurbaşkanlığı Kararnameleri ve OHAL',
      'Yargı: Anayasa Mahkemesi (Soyut/Somut Norm Denetimi), HSK ve Yüksek Mahkemeler',
    ],
    lessons: [
      {
        title: '01. Yasama Yetkisi ve Parlamento Hukuku',
        summary:
          '600 milletvekilinden oluşan TBMM’nin çalışma usulleri, toplantı ve karar yeter sayıları ile milletvekilliğinin düşme halleri sınavın en sık sorulan alanıdır.',
        keyPoints: [
          'Genel toplantı yeter sayısı üye tamsayısının 1/3’ü (200 milletvekili), karar yeter sayısı katılanların salt çoğunluğudur; ancak hiçbir halde üye tamsayısının 1/4’ünün 1 fazlasından (151) az olamaz.',
          'Anayasa değişikliği teklifi en az 200 milletvekilince (1/3) verilir; kabul için en az 360 (3/5) oy gerekir. 360–399 arası zorunlu referandum, 400 ve üzeri ihtiyari referandumdur.',
          'Devamsızlık nedeniyle milletvekilliğinin düşmesi için bir yasama yılı içinde özürsüz 5 birleşim günü devamsızlık ve üye tamsayısının salt çoğunluğu (301) ile karar gerekir.',
        ],
        legislationRef: '1982 Anayasası m.75–96, m.175',
      },
      {
        title: '02. Yürütme, Cumhurbaşkanlığı Kararnameleri ve Anayasa Yargısı',
        summary:
          '2017 değişiklikleri sonrasında Cumhurbaşkanlığı Kararnamelerinin (CBK) konu sınırı, kanunlarla ilişkisi ve Anayasa Mahkemesi denetim usulleri kritik önem taşır.',
        keyPoints: [
          'Olağan CBK: Yalnızca yürütme yetkisine ilişkin konularda çıkarılabilir; kişi hakları ile siyasi haklar CBK ile düzenlenemez (sosyal ve ekonomik haklar düzenlenebilir).',
          'Kanunlarda açıkça düzenlenen konularda CBK çıkarılamaz; CBK ile kanunlarda farklı hükümler bulunması halinde kanun hükümleri uygulanır.',
          'Anayasa Mahkemesi 15 üyeden oluşur (12’sini Cumhurbaşkanı, 3’ünü TBMM seçer). İptal davası (soyut norm denetimi) kanunların yayımından itibaren 60 gün içinde (şekil bakımından 10 gün) açılabilir.',
        ],
        legislationRef: '1982 Anayasası m.104, m.119, m.146–153',
      },
    ],
  },
  {
    id: 'idare',
    name: 'İdare Hukuku',
    shortName: 'İdare Hukuku',
    category: 'ALAN',
    categoryLabel: 'Alan Bilgisi Testi',
    questionCount: 22,
    weightPercent: 18.3,
    recommendedMinutes: 27,
    description:
      'İdare hukukunun kaynakları, idari işlemlerin unsurları ve sakatlık halleri, idari sözleşmeler, kamu hizmeti, kolluk, kamu malları, kamulaştırma, 657 DMK ve 2577 İYUK.',
    primaryLaws: ['2577 Sayılı İYUK', '657 Sayılı Devlet Memurları Kanunu', '2942 Sayılı Kamulaştırma Kanunu', '2886 & 4734 Kamu İhale'],
    topics: [
      'İdari İşlemin Unsurları (Yetki, Şekil, Sebep, Konu, Amaç) ve Geri Alma/Kaldırma',
      'İdari Sözleşmeler ve İmtiyaz/Yap-İşlet-Devret Modelleri',
      'Kamu Hizmeti İlkeleri ve İdarenin Kolluk Yetkisi',
      'İdarenin Mali Sorumluluğu (Hizmet Kusuru ve Kusursuz Sorumluluk)',
      '657 Sayılı Devlet Memurları Kanunu (Disiplin Cezaları, İzinler, Statü)',
      '2577 Sayılı İYUK: İptal ve Tam Yargı Davaları, Süreler ve Yürütmenin Durdurulması',
    ],
    lessons: [
      {
        title: '01. İdari İşlemler, Yetki Kuralları ve İdarenin Sorumluluğu',
        summary:
          'Alan Bilgisi testinin en yüksek soru payına sahip olan İdare Hukuku (22 soru), özellikle yetki devri-imza devri ayrımı ve idari işlemlerin hukuki rejimine odaklanır.',
        keyPoints: [
          'Yetki devri kural olarak kanunla izin verilmedikçe yapılamaz ve devredenin sorumluluğunu kaldırır (ancak denetim sorumluluğu kalır); imza devrinde ise karar yine yetkili makam adına imzalanır ve sorumluluk devredende kalır.',
          'Açık ve ağır yetki gasbı (ör. özel kişinin idare adına işlem yapması) ile konu unsurundaki imkansızlık yokluk yaptırımına tabidir.',
          'İdarenin kusursuz sorumluluğu iki ana ilkeye dayanır: Tehlike (risk) ilkesi ve Kamu külfetleri karşısında eşitlik (fedakarlığın denkleştirilmesi) ilkesi.',
        ],
      },
      {
        title: '02. 657 Sayılı DMK ve 2577 Sayılı İYUK Süreleri',
        summary:
          'Memur disiplin hukukunda itiraz/dava süreleri ile idari yargıda güncel başvuru ve zımni ret süreleri Kaymakamlık sınavının vazgeçilmez sorularıdır.',
        keyPoints: [
          '657 m.135 uyarınca uyarma, kınama, aylıktan kesme ve kademe ilerlemesinin durdurulması cezalarına karşı tebliğden itibaren 7 gün içinde itiraz edilebilir.',
          '2577 İYUK m.7 uyarınca genel dava açma süresi Danıştay ve İdare Mahkemelerinde 60 gün, Vergi Mahkemelerinde 30 gündür.',
          '7331 sayılı Kanunla güncellenen İYUK m.10 ve m.11 uyarınca idarenin susması halinde zımni ret süresi 30 gündür.',
        ],
        legislationRef: '657 Sayılı Kanun m.125–135 · 2577 Sayılı İYUK m.7, m.10, m.11, m.13, m.27',
      },
    ],
  },
  {
    id: 'idari_yapi',
    name: 'Türkiye’nin İdari Yapısı',
    shortName: 'Türkiye’nin İdari Yapısı',
    category: 'ALAN',
    categoryLabel: 'Alan Bilgisi Testi',
    questionCount: 16,
    weightPercent: 13.3,
    recommendedMinutes: 20,
    description:
      'Merkezden yönetim (Cumhurbaşkanlığı, Bakanlıklar, Yardımcı Kuruluşlar), taşra teşkilatı (İl, İlçe, Vali ve Kaymakamın yetkileri), YİKOB ve hizmet yerinden yönetim kuruluşları.',
    primaryLaws: ['1 No’lu Cumhurbaşkanlığı Kararnamesi', '5442 Sayılı İl İdaresi Kanunu', 'Anayasa m.123–137'],
    topics: [
      'Merkezi İdare: Cumhurbaşkanlığı Teşkilatı, Ofisler, Kurullar ve Bakanlıklar',
      'Yardımcı Kuruluşlar: Danıştay, Sayıştay, MGK, Ekonomik ve Sosyal Konsey',
      '5442 Sayılı İl İdaresi Kanunu: İl ve İlçe Kurulması, Sınır Değişiklikleri',
      'Vali ve Kaymakamın Hukuki Statüsü, Görev ve Yetki Farkları',
      'İl ve İlçe İdare Kurulları ile Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB)',
      'Hizmet Yerinden Yönetim Kuruluşları, Düzenleyici Kurumlar ve Meslek Kuruluşları',
    ],
    lessons: [
      {
        title: '01. 5442 Sayılı Kanun: Vali ve Kaymakamın Yetki Karşılaştırması',
        summary:
          'Kaymakamlık mesleğinin doğrudan görev alanını düzenleyen 5442 sayılı İl İdaresi Kanunu, Vali ve Kaymakam arasındaki statü ve yetki farklarını kesin çizgilerle ayırır.',
        keyPoints: [
          'Vali ilde hem Devletin hem Cumhurbaşkanının temsilcisi ve idari yürütme vasıtasıdır; Kaymakam ise ilçede yalnızca Cumhurbaşkanının idari yürütme vasıtasıdır.',
          'Vali genel emir çıkarabilir; Kaymakam genel emir çıkaramaz. Vali yabancı konsolosluklarla doğrudan yazışabilir; Kaymakam doğrudan yazışamaz.',
          'Vali istisnai memurdur; Kaymakam ise güvenceli meslek memurudur. İl ve ilçe kurulması, kaldırılması, ad ve merkezlerinin değiştirilmesi kanunla yapılır.',
        ],
        legislationRef: '5442 Sayılı İl İdaresi Kanunu m.1–42',
      },
      {
        title: '02. Merkezi İdare Yardımcı Kuruluşları ve YİKOB',
        summary:
          'Cumhurbaşkanlığı teşkilatı, Bakanlıkların bağlı/ilgili/ilişkili kuruluşları ve büyükşehirlerde İl Özel İdaresinin yerine kurulan YİKOB yapısı incelenir.',
        keyPoints: [
          'Büyükşehir belediyesi bulunan 30 ilde İl Özel İdaresi kaldırılmış; yerine Valiliğe bağlı, kamu tüzel kişiliğini haiz Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB) kurulmuştur.',
          'Düzenleyici ve Denetleyici Kurumlar (RTÜK, BDDK, SPK, EPDK, Rekabet Kurumu, KİK, BTK, KVKK) idari ve mali özerkliğe sahip kamu tüzel kişileridir.',
          'Kamu kurumu niteliğindeki meslek kuruluşları (Barolar, TOBB, TTB, TMMOB) kanunla kurulur ve organları kendi üyeleri tarafından yargı gözetiminde gizli oyla seçilir.',
        ],
        legislationRef: '1 No’lu CBK · 3152 Sayılı İçişleri Bakanlığı Düzenlemeleri · Anayasa m.135',
      },
    ],
  },
  {
    id: 'mahalli_idareler',
    name: 'Türkiye’de Mahalli İdareler',
    shortName: 'Mahalli İdareler',
    category: 'ALAN',
    categoryLabel: 'Alan Bilgisi Testi',
    questionCount: 13,
    weightPercent: 10.8,
    recommendedMinutes: 16,
    description:
      'Anayasal yerel yönetim ilkeleri ve idari vesayet, İl Özel İdaresi (5302), Belediye (5393), Büyükşehir Belediyesi (5216 & 6360), Köy İdaresi (442) ve Mahalli İdare Birlikleri (5355).',
    primaryLaws: ['5393 Sayılı Belediye Kanunu', '5216 Sayılı Büyükşehir B. Kanunu', '5302 Sayılı İl Özel İdaresi Kanunu', '442 Sayılı Köy Kanunu', '5355 Sayılı Kanun'],
    topics: [
      'Anayasa m.127: Mahalli İdarelerin Kuruluşu ve İdari Vesayet Denetimi',
      '5393 Sayılı Belediye Kanunu: Kuruluş, Meclis, Encümen ve Belediye Başkanı',
      '5216 ve 6360 Sayılı Kanunlar: Büyükşehir Modeli, Bütünşehir ve Mahalle Statüsü',
      '5302 Sayılı İl Özel İdaresi Kanunu: Organlar, Valinin Rolü ve Yetkiler',
      '442 Sayılı Köy Kanunu: Köy Derneği, Muhtar, İhtiyar Meclisi, İmece ve Salma',
      '5355 Sayılı Mahalli İdare Birlikleri (KHGB / Köylere Hizmet Götürme Birlikleri)',
    ],
    lessons: [
      {
        title: '01. Belediye ve Büyükşehir Belediyesi Mevzuatı',
        summary:
          'Belediye kuruluş nüfus kriterleri, meclis kararlarının kesinleşme süreci ve büyükşehir belediyelerinin ilçe belediyeleri üzerindeki koordinasyon ve vesayet yetkileri temel sınav konusudur.',
        keyPoints: [
          '5393 m.4: Nüfusu 5.000 ve üzerinde olan yerleşim birimlerinde belediye kurulabilir; il ve ilçe merkezlerinde nüfus şartı aranmaksızın belediye kurulur.',
          '5216 m.4: Toplam nüfusu 750.000’den fazla olan illerin il belediyeleri kanunla büyükşehir belediyesine dönüştürülebilir; sınırları il mülki sınırıdır.',
          'Belediye meclisi kararları kesinleştikten itibaren en geç 7 gün içinde mülki idare amirine gönderilir; mülki idare amirine gönderilmeyen kararlar yürürlüğe girmez.',
        ],
        legislationRef: '5393 Sayılı Kanun m.4, m.23 · 5216 Sayılı Kanun m.4–9',
      },
      {
        title: '02. İl Özel İdaresi, Köy İdaresi ve Köylere Hizmet Götürme Birlikleri',
        summary:
          'Kaymakamların doğrudan başkanlık ettiği Köylere Hizmet Götürme Birlikleri (KHGB) ile 442 sayılı Köy Kanunu sınavda düzenli olarak sorulmaktadır.',
        keyPoints: [
          '442 sayılı Köy Kanununa göre köyün üç organı vardır: Köy Derneği (bütün seçmenler), Köy Muhtarı ve İhtiyar Meclisi (köy imamı ve öğretmeni tabii üyedir).',
          '5355 sayılı Kanun m.18 uyarınca Köylere Hizmet Götürme Birliğinin başkanı ilçede Kaymakam, merkez ilçede Vali veya görevlendireceği Vali Yardımcısıdır.',
          '5302 sayılı İl Özel İdaresi Kanununa göre İl Genel Meclisi kendi üyeleri arasından başkanını seçer; Vali artık İl Genel Meclisinin başkanı değildir, ancak İl Encümeninin başkanıdır.',
        ],
        legislationRef: '442 Sayılı Kanun · 5302 Sayılı Kanun · 5355 Sayılı Kanun m.18',
      },
    ],
  },
  {
    id: 'ekonomi',
    name: 'Ekonomi',
    shortName: 'Ekonomi',
    category: 'ALAN',
    categoryLabel: 'Alan Bilgisi Testi',
    questionCount: 11,
    weightPercent: 9.2,
    recommendedMinutes: 15,
    description:
      'Mikroekonomi (tüketici/üretici dengesi, esneklik, piyasa yapıları), Makroekonomi (milli gelir, IS-LM, para-maliye politikası, enflasyon, ödemeler bilançosu) ve Kamu Maliyesi.',
    primaryLaws: ['TCMB Kanunu', '5018 Sayılı Kamu Mali Yönetimi Kanunu', '4054 Sayılı Rekabet Kanunu', '4046 Sayılı Özelleştirme Kanunu'],
    topics: [
      'Talep ve Arz Esneklikleri, Tüketici Dengesi ve Kayıtsızlık Eğrileri',
      'Tam Rekabet, Monopol, Oligopol ve Monopolcü Rekabet Piyasaları',
      'Milli Gelir Hesapları (GSYH, GSMH), IS-LM Modeli ve Çarpan Mekanizması',
      'TCMB Para Politikası Araçları, Enflasyon Türleri ve Phillips Eğrisi',
      'Ödemeler Bilançosu, Döviz Kuru Rejimleri ve Mundell-Fleming Modeli',
      '5018 Sayılı Kanun Bütçe İlkeleri, Sayıştay Denetimi, 4054 Rekabet ve 4046 Özelleştirme',
    ],
    lessons: [
      {
        title: '01. Mikroekonomi: Esneklikler ve Piyasa Yapıları',
        summary:
          'Talep ve arz esneklikleri, tüketici dengesi, kayıtsızlık eğrileri ile tam rekabet, monopol ve oligopol piyasalarının uzun dönem denge koşulları akademik düzeyde incelenir.',
        keyPoints: [
          'Tam rekabet piyasasında uzun dönemde firmalar sıfır ekonomik kâr (normal kâr) elde eder ve P = MC = min ATC eşitliği sağlanır.',
          'Monopolcü firmanın marjinal hasılatı fiyattan küçüktür (MR < P); kâr maksimizasyonu MR = MC koşuluyla sağlanır.',
          'Cournot ve Bertrand oligopol modelleri ile dışsallıklar, Pigovian vergileri ve kamusal mallarda Samuelson koşulu (Sum MUi = MC) sınavın odağındadır.',
        ],
        legislationRef: '4054 Sayılı Rekabetin Korunması Kanunu',
      },
      {
        title: '02. Makroekonomi: Milli Gelir, IS-LM ve Para-Maliye Politikaları',
        summary:
          'GSYH hesaplama yöntemleri (harcama, üretim, gelir), deflatör, IS-LM modeli ve genişletici/daraltıcı para-maliye politikalarının dışlama etkisi incelenir.',
        keyPoints: [
          'Harcama yöntemine göre GSYH = C + I + G + (X - M); harcama çarpanı k = 1 / (1 - MPC) olarak hesaplanır.',
          'Likidite tuzağında (LM eğrisinin yatay olduğu bölge) para politikası etkisiz kalırken, maliye politikası tam etkindir (dışlama etkisi sıfırdır).',
          'Mundell-Fleming modelinde imkânsız üçlü (serbest sermaye, sabit kur, bağımsız para politikası) ve Marshall-Lerner koşulu temel makro analizdir.',
        ],
        legislationRef: 'TCMB Kanunu & 1982 Anayasası m.161',
      },
      {
        title: '03. Para, Bankacılık, Enflasyon ve Dış Ticaret',
        summary:
          'Para arzı tanımları (M1, M2, M3), para çarpanı, Fisher miktar teorisi, Phillips eğrisi, stagflasyon ve ödemeler bilançosu dengeleri ele alınır.',
        keyPoints: [
          'M1 (dolaşımdaki para + vadesiz mevduat) ve M2 (M1 + vadeli mevduatlar) para arzı tanımlarıdır; nakit oranı ve zorunlu karşılık artarsa para çarpanı küçülür.',
          'Kısa dönem Phillips eğrisi enflasyon ile işsizlik arasında ters yönlü ilişki kurarken; uzun dönemde dikey doğrudur (Doğal işsizlik / NAIRU).',
          'Ödemeler bilançosu cari işlemler hesabı ile sermaye ve finans hesabından oluşur; devalüasyonun etkisi Marshall-Lerner ve J-eğrisi ile açıklanır.',
        ],
        legislationRef: 'TCMB Para Politikası Düzenlemeleri',
      },
      {
        title: '04. Kamu Maliyesi: 5018 Sayılı Kanun, Bütçe ve Özelleştirme',
        summary:
          '5018 sayılı Kamu Mali Yönetimi ve Kontrol Kanunu, bütçe ilkeleri, Sayıştay dış denetimi, 4054 sayılı Rekabet Kanunu ve 4046 sayılı Özelleştirme Kanunu incelenir.',
        keyPoints: [
          '5018 sayılı Kanun uyarınca bütçe teklifi mali yılbaşından en az 75 gün önce Cumhurbaşkanı tarafından TBMM’ye sunulur; kesin hesap ise izleyen yılın Haziran sonuna verilir.',
          'Bütçe ilkeleri arasında birlik, genellik, denklik, yıllık ve açıklık ilkeleri yer alır; harcama yetkilisi ile muhasebe yetkilisi görevleri aynı kişide birleşemez.',
          'Sayıştay TBMM adına kamu idarelerini denetler; 4046 sayılı Kanun özelleştirme usullerini (blok satış, halka arz, İHD) düzenler.',
        ],
        legislationRef: '5018, 4046 ve 4054 Sayılı Kanunlar',
      },
    ],
  },
];

export const SUBJECT_MAP: Record<SubjectId, SubjectSpec> = SUBJECTS.reduce(
  (acc, subject) => {
    acc[subject.id] = subject;
    return acc;
  },
  {} as Record<SubjectId, SubjectSpec>
);
