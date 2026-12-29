import type { LawSummaryDetail } from './lawSummariesPart1';

export const LAW_SUMMARIES_PART2: Record<string, LawSummaryDetail> = {
  // ==================== TÜRKİYE’NİN İDARİ YAPISI (24) ====================
  'pdf-5442': {
    summary: 'İl ve ilçelerin genel idaresini, yetki genişliği ilkesini, Vali ve Kaymakamın görev, yetki ve hiyerarşisini düzenleyen en temel taşra kanunudur.',
    criticalPoints: [
      'İllerin kurulması, kaldırılması, merkezlerinin belirtilmesi, adlarının değiştirilmesi ve ilçelerin kurulup kaldırılması kanunla olur.',
      'Vali Cumhurbaşkanının temsilcisi ve idari yürütme vasıtasıdır; yetki genişliğine sahiptir (genel emir çıkarabilir!).',
      'Kaymakam yalnızca Cumhurbaşkanının idari yürütme vasıtasıdır; yetki genişliği yoktur ve genel emir çıkaramaz.',
    ],
    detailedPoints: [
      'Vali ildeki adli ve askeri teşkilat dışındaki tüm merkezi idare kuruluşlarının hiyerarşik amiridir.',
      'Vali olağanüstü durumlarda ve kolluğun yetmediği hallerde en yakın askeri birlik komutanından yardım isteyebilir.',
      'Kaymakamlar ildeki tüm yazışmaları Vali aracılığıyla veya koordinasyonunda yürütür; ilçede adli ve askeri makamlar hariç tüm memurların amiridir.',
      'İlçe idare kurulu Kaymakam başkanlığında toplanır; İl idare kurulu Vali başkanlığında toplanır.',
      'Mahalle veya köyün bir ilçeden diğerine bağlanması İçişleri Bakanlığı kararıyla; sınır uyuşmazlıkları ilgili bakanlıkça çözülür.',
    ],
  },
  'pdf-2575': {
    summary: 'Yüksek İdare Mahkemesi, danışma ve inceleme mercii olan Danıştayın kuruluşunu, organlarını, üye seçimini, daire ve kurullarının görevlerini, disiplin-ceza kovuşturmasını ve çalışma esaslarını düzenler.',
    criticalPoints: [
      'Danıştay 9 dava ve 1 idari daire olmak üzere 10 daireden oluşur (3, 4, 7 ve 9. daireler vergi; 2, 5, 6, 8 ve 10. daireler idari dava; 1. daire idari dairedir).',
      'Danıştay üyelerinin 3/4’ü HSK tarafından idari yargı hakim/savcılarından, 1/4’ü Cumhurbaşkanı tarafından yükseköğrenim + 15 yıl Devlet hizmeti olan diğer görevlilerden 12 yıl için seçilir (iki defa seçilemez).',
      'Danıştay Başkanı ve Başsavcısı seçilmek için 6 yıl, başkanvekili ve daire başkanı için 3 yıl Danıştay üyeliği şarttır; görev süreleri 4 yıldır.',
    ],
    detailedPoints: [
      'Danıştayın yürütmeyle ilgili işleri Cumhurbaşkanlığı aracılığıyla yürütülür; yönetimi ve temsili Danıştay Başkanına aittir.',
      'Karar organları: Daireler, Genel Kurul, İdari İşler Kurulu, İDDK, VDDK, İçtihatları Birleştirme Kurulu, Başkanlar Kurulu, Başkanlık Kurulu, Yüksek Disiplin Kurulu ve Disiplin Kurulu.',
      'İlk derece mahkemesi olarak Cumhurbaşkanı kararlarına, CBK dışındaki Cumhurbaşkanı düzenleyici işlemlerine, ülke çapında uygulanacak bakanlık/kuruluş düzenleyici işlemlerine ve belediye/il özel idaresi seçimle gelen organlarının organlık sıfatını kaybetme istemlerine bakar.',
      'Temyiz mercii olarak görevi bir hukuk kuralının uygulanmaması veya yanlış uygulanması denetimiyle sınırlıdır; kamu hizmetleri imtiyaz şartlaşma/sözleşmelerindeki düşüncesini 2 ay içinde bildirir.',
      '7532 sayılı Kanunla eklenen (I) Sayılı Kadro Cetvelinde toplam 679 kadro yer alır; çalışmaya ara verme her yıl 1 Eylül’de başlamak üzere 20 Temmuz–31 Ağustos arasındadır.',
    ],
  },
  'pdf-6085': {
    summary: 'Sayıştayın teşkilatını, TBMM adına yaptığı düzenlilik ve performans denetimlerini ve yargısal hesap yargılamasını düzenler.',
    criticalPoints: [
      'Sayıştay Başkanı ve üyeleri TBMM tarafından seçilir; Başkanın görev süresi 5 yıldır (üyeler 65 yaşına kadar görev yapar).',
      'Sayıştay kararlarına karşı idari yargı yoluna başvurulamaz; yalnızca 15 gün içinde Temyiz Kurulunda karar düzeltme istenebilir.',
      'Sayıştay Genel Uygunluk Bildirimini kesin hesap teklifinin sunulmasından itibaren 75 gün içinde TBMM’ye verir.',
    ],
    detailedPoints: [
      'Denetim türleri: Düzenlilik denetimi (mali denetim ve uygunluk denetimi) ile Performans denetimi.',
      'Genel yönetim kapsamındaki tüm kamu idareleri, KİT’ler, mahalli idareler ve sosyal güvenlik kurumları denetime tabidir.',
      'Sayıştay Daireleri 1 başkan ve 6 üyeden oluşur; hesap yargılaması sonucunda tazmin veya beraat hükmü verir.',
      'Temyiz Kurulu Sayıştay Başkanı başkanlığında daire kararlarını temyizen inceler.',
      'Vergi ve mali yükümlülüklerde Danıştay ve Sayıştay kararları çatışırsa Danıştay kararları esas alınır.',
    ],
  },
  'pdf-233': {
    summary: 'Kamu İktisadi Teşebbüslerinin (İDT ve KİT) kuruluşunu, yönetim kurullarını, sermaye yapısını ve denetimini düzenler.',
    criticalPoints: [
      'KİT’ler ikiye ayrılır: İktisadi Devlet Teşekkülleri (İDT - ticari esas) ve Kamu İktisadi Kuruluşları (KİK - tekel niteliğinde kamu hizmeti).',
      'KİT’ler Cumhurbaşkanı kararıyla kurulur; Yönetim Kurulu 1 başkan + 5 üyeden (toplam 6 kişi) oluşur.',
      'KİT’lerin dış denetimi TBMM KİT Komisyonu ve Sayıştay (veya eski YDK yapısının Sayıştaya devri) tarafından yapılır.',
    ],
    detailedPoints: [
      'Müesseseler: Sermayesinin tamamı bir İDT veya KİK’e ait olan, tüzel kişiliğe sahip işletme birimleridir.',
      'Bağlı ortaklıklar: Sermayesinin %50’sinden fazlası İDT veya KİK’e ait olan anonim şirketlerdir.',
      'İştirakler: Teşebbüs veya bağlı ortaklıkların %15 ile %50 arasında sermaye payına sahip olduğu şirketlerdir.',
      'KİT personeli 399 sayılı KHK çerçevesinde memur, sözleşmeli personel ve işçi statüsünde istihdam edilir.',
      'Genel müdür aynı zamanda Yönetim Kurulu Başkanıdır.',
    ],
  },
  'pdf-cbk-1': {
    summary: 'Cumhurbaşkanlığı merkez teşkilatını, Ofisleri, Politika Kurullarını ve 17 Bakanlığın teşkilat, görev ve yetkilerini düzenleyen temel CBK’dır.',
    criticalPoints: [
      'Cumhurbaşkanlığı Politika Kurulları 9 (güncel düzenlemelerle 10) kuruldan oluşur ve danışma/politika geliştirme işlevi görür.',
      'Cumhurbaşkanlığı Ofisleri (Dijital Dönüşüm, Finans, İnsan Kaynakları, Yatırım) kamu tüzel kişiliğine ve özel bütçeye sahiptir.',
      '1 sayılı CBK tüm bakanlıkların merkez, taşra ve yurt dışı teşkilatlarını tek metinde toplar.',
    ],
    detailedPoints: [
      'Bakanlıkların kurulması, kaldırılması, görev ve yetkileri Anayasa m.106 gereği Cumhurbaşkanlığı Kararnamesiyle düzenlenir.',
      'Bakan yardımcıları bakana karşı sorumludur; bakanlıklardaki müsteşarlık makamı 2018’de kaldırılmıştır.',
      'İdari İşler Başkanlığı Cumhurbaşkanlığı merkez teşkilatının en üst idari birimidir (en yüksek devlet memuru statüsündedir).',
      'Her bakanlıkta Teftiş Kurulu, Strateji Geliştirme Başkanlığı, Hukuk Hizmetleri Genel Müdürlüğü gibi zorunlu ana hizmet/danışma birimleri yer alır.',
      'Bağlı, ilgili ve ilişkili kuruluşların bağlılık durumu Cumhurbaşkanı onayı ile belirlenebilir.',
    ],
  },
  'pdf-cbk-2': {
    summary: 'Kamu kurum ve kuruluşlarında kadro ve pozisyonların ihdası, iptali, kullanımı ve tenkisine ilişkin esasları belirler.',
    criticalPoints: [
      'Memur kadroları ve sözleşmeli personel pozisyonları Cumhurbaşkanlığı Kararnamesiyle (2 sayılı CBK cetvelleri) ihdas ve iptal edilir.',
      'Açıktan ve naklen atama izinleri her yıl merkezi yönetim bütçe kanunu ve Strateji ve Bütçe Başkanlığı koordinasyonuyla verilir.',
      'Boş kadrolarda sınıf, unvan ve derece değişikliği Cumhurbaşkanlığı onayıyla yapılır.',
    ],
    detailedPoints: [
      'Kapsama genel bütçeli idareler, özel bütçeli idareler, döner sermayeler ve kefalet sandıkları dahildir (TBMM, AYM, Sayıştay vb. istisnalar hariç).',
      'Dolu kadrolarda yalnızca derece değişikliği belirli sınırlarda yapılabilir.',
      'Yıllık atama izin sayıları ve dağılımı kamu idarelerinin bütçe disiplinini korumak için merkezi olarak planlanır.',
      'Kadro cetvellerinde I sayılı cetvel memurları, II sayılı cetvel öğretim elemanlarını, III sayılı cetvel hakim-savcıları gösterir.',
      'Sözleşmeli personel pozisyonları da aynı sıkı merkezi denetime tabidir.',
    ],
  },
  'pdf-cbk-3': {
    summary: 'Üst kademe kamu yöneticilerinin atanma şekillerini, görev sürelerini ve niteliklerini I ve II sayılı cetveller halinde düzenler.',
    criticalPoints: [
      'I sayılı cetveldekiler (Valiler, Büyükelçiler, Bakan Yardımcıları, Genel Müdürler, Başkanlar) doğrudan Cumhurbaşkanı kararıyla atanır.',
      'II sayılı cetveldekiler (İl Müdürleri, Daire Başkanları vb.) Cumhurbaşkanı onayı ile atanır.',
      'Üst kademe kamu yöneticilerinin görev süresi Cumhurbaşkanının görev süresiyle sınırlıdır (süre bitince görevleri sona erer!).',
    ],
    detailedPoints: [
      'I sayılı cetveldeki görevlere atanabilmek için yükseköğrenim ve en az 5 yıl kamuda veya özel sektörde çalışma şartı aranır (vali ve büyükelçilik için özel istisnalar saklıdır).',
      'Görev süresi dolan veya görevden alınan üst kademe yöneticileri kadrolarıyla ilişkisi kesilerek önceki memuriyet veya müşavirlik/uzmanlık haklarından yararlanır.',
      'Kamu dışı (özel sektörden) atananların görevi sona erince kamuda kalıcı kadro hakları kural olarak yoktur (belirli güvenceler dışında).',
      'Mülki idare amirliği hizmetleri sınıfından vali atamalarında mesleki kıdem esasları korunur.',
      'Atama kararları Resmi Gazete’de yayımlanır.',
    ],
  },
  'pdf-cbk-4': {
    summary: 'Bakanlıklara bağlı, ilgili ve ilişkili 50’ye yakın kurum ve kuruluşun (AFAD, Göç İdaresi, TÜİK, SGK, İŞKUR, TİKA vb.) teşkilatını düzenler.',
    criticalPoints: [
      'İçişleri Bakanlığına bağlı/ilgili kurumlar arasında AFAD, Göç İdaresi Başkanlığı, Jandarma, Sahil Güvenlik yer alır.',
      '4 sayılı CBK, mülki idare amirlerinin taşra koordinasyonunu yaptığı kurumların merkez teşkilatını tek çatı altında toplar.',
      'Kurumların tüzel kişilik ve bütçe türleri her bölümde ayrı ayrı belirtilmiştir.',
    ],
    detailedPoints: [
      'AFAD (Afet ve Acil Durum Yönetimi Başkanlığı): İllerde valiye bağlı İl AFAD Müdürlükleri aracılığıyla görev yapar.',
      'Göç İdaresi Başkanlığı: Yabancılar ve Uluslararası Koruma kapsamında il göç idaresi müdürlükleriyle çalışır.',
      'TÜİK, Gelir İdaresi Başkanlığı, SGK, İŞKUR, Orman Genel Müdürlüğü, Karayolları Genel Müdürlüğü gibi kilit kurumlar 4 sayılı CBK içindedir.',
      'Her kuruluş için yönetim organları, hizmet birimleri ve personel rejimleri ayrı bölümlerde düzenlenmiştir.',
      'Bakanlıkların bağlı kuruluşları üzerinde hiyerarşi; ilgili/ilişkili kuruluşlar üzerinde ise idari vesayet yetkisi vardır.',
    ],
  },
  'pdf-cbk-5': {
    summary: 'Devlet Denetleme Kurulunun (DDK) teşkilatını, 9 üyesinin statüsünü ve idari soruşturma yetkisini düzenler.',
    criticalPoints: [
      'DDK Başkanı ve 8 üye (toplam 9 kişi) Cumhurbaşkanı tarafından atanır.',
      '2017 sonrası TSK da DDK kapsamına alınmıştır; yalnızca yargı organları inceleme ve denetleme dışındadır.',
      'DDK, denetim sırasında görevden uzaklaştırma tedbiri önerebilir ve idari soruşturma yapabilir.',
    ],
    detailedPoints: [
      'Kurul Cumhurbaşkanının isteği üzerine inceleme, araştırma, denetleme ve idari soruşturma yapar.',
      'Denetlenen kurumlar DDK’nın istediği her türlü bilgi ve belgeyi gizli dahi olsa vermek zorundadır.',
      'DDK raporları Cumhurbaşkanına sunulur ve Cumhurbaşkanının onayıyla ilgili mercilere gönderilir.',
      'Kurul üyeleri yükseköğrenim görmüş ve kamuda en az 12 yıl hizmet yapmış kişiler arasından seçilir.',
      'Kamu kurumu niteliğindeki meslek kuruluşları ile kamuya yararlı dernek ve vakıflar da denetim kapsamındadır.',
    ],
  },
  'pdf-cbk-6': {
    summary: 'Milli Güvenlik Kurulu Genel Sekreterliğinin teşkilat, görev ve çalışma esaslarını belirler.',
    criticalPoints: [
      'MGK Genel Sekreterliği Cumhurbaşkanına bağlıdır ve Başkentte görev yapar.',
      'MGK Genel Sekreteri toplantılara katılır ancak Kurul oylamalarına katılamaz (oy hakkı yoktur).',
      'Genel Sekreter Cumhurbaşkanı tarafından atanır (asker veya sivil olabilir).',
    ],
    detailedPoints: [
      'MGK’nın gündemini Cumhurbaşkanı, Cumhurbaşkanı yardımcıları ve Genelkurmay Başkanının önerilerini dikkate alarak hazırlar.',
      'Kurulun aldığı tavsiye kararlarının Cumhurbaşkanınca değerlendirilmesini ve ilgili bakanlıklara iletilmesini takip eder.',
      'Toplantı tutanakları ve devletin milli güvenlik siyasetine ilişkin belgeler gizli tutulur.',
      'MGK kural olarak 2 ayda bir Cumhurbaşkanı başkanlığında toplanır.',
      'Sekreterya hizmetleri sivil uzman ve idari personel eliyle yürütülür.',
    ],
  },
  'pdf-cbk-7': {
    summary: 'Savunma Sanayii Başkanlığının (SSB) teşkilatını, Savunma Sanayii İcra Komitesini ve yerli savunma projelerini düzenler.',
    criticalPoints: [
      'Cumhurbaşkanlığına bağlı, kamu tüzel kişiliğine ve özel bütçeye sahip bir kuruluştur.',
      'Savunma Sanayii İcra Komitesi Cumhurbaşkanı başkanlığında toplanır.',
      'Savunma Sanayii Destekleme Fonu Başkanlık bünyesinde yönetilir.',
    ],
    detailedPoints: [
      'TSK ve güvenlik birimlerinin modernizasyonu için savunma sanayii yatırımlarını planlar ve tedarik süreçlerini yürütür.',
      'Başkan ve başkan yardımcıları 3 sayılı CBK hükümleri uyarınca Cumhurbaşkanınca atanır.',
      'Yerli ve milli teknoloji geliştirme projelerinde Ar-Ge teşvikleri sağlar.',
      '2018 öncesi Milli Savunma Bakanlığına bağlı Müsteşarlık iken doğrudan Cumhurbaşkanlığına bağlanmıştır.',
      'Komite kararları doğrultusunda uluslararası savunma işbirliği anlaşmalarını uygular.',
    ],
  },
  'pdf-cbk-8': {
    summary: 'Yüksek Askeri Şura’nın (YAŞ) kuruluşunu, sivil-asker üyelerini ve terfi/emeklilik karar usullerini düzenler.',
    criticalPoints: [
      'YAŞ, Cumhurbaşkanı yardımcıları, Adalet, Dışişleri, İçişleri, Hazine ve Maliye, Milli Eğitim, Milli Savunma Bakanları ile Genelkurmay Başkanı ve Kuvvet Komutanlarından oluşur.',
      'Şura toplantılarına Cumhurbaşkanı başkanlık eder (katılamadığında görevlendirdiği Cumhurbaşkanı yardımcısı).',
      'YAŞ’ın sekreterya hizmetlerini Milli Savunma Bakanlığı yürütür.',
    ],
    detailedPoints: [
      '2018 düzenlemesiyle Şura’daki sivil bakan sayısı artırılarak demokratik sivil denetim güçlendirilmiştir.',
      'Şura yılda en az 1 kez toplanır; general ve amirallerin terfi, görev süresi uzatma ve emeklilik işlemlerini karara bağlar.',
      'Şura kararları Cumhurbaşkanının onayıyla kesinleşir.',
      'Terfi ve kadrosuzluk nedeniyle emekliye ayırma dışındaki ilişik kesme kararlarına karşı yargı yolu açıktır (Anayasa m.125).',
      'Olağanüstü durumlarda Cumhurbaşkanı Şura’yı olağanüstü toplantıya çağırabilir.',
    ],
  },
  'pdf-cbk-9': {
    summary: 'Milletlerarası antlaşmaların onaylanması, yürürlüğe konulması, yayımlanması ve sona erdirilmesi usulünü düzenler.',
    criticalPoints: [
      'Antlaşmalar Cumhurbaşkanı kararıyla onaylanır ve Resmi Gazete’de yayımlanır.',
      'Türk kanunlarına değişiklik getiren antlaşmalar için öncelikle TBMM’nin "uygun bulma kanunu" çıkarması şarttır.',
      'Ekonomik, ticari veya teknik nitelikli 1 yılı aşmayan ve Devlet maliyesine yük getirmeyen antlaşmalar TBMM onayı olmadan yayımlanarak yürürlüğe girebilir (2 ay içinde TBMM bilgisine sunulur).',
    ],
    detailedPoints: [
      'Görüşme ve imza yetkisi Cumhurbaşkanı kararıyla Dışişleri Bakanlığı veya ilgili heyetlere verilir.',
      'Onay belgelerinin teati veya tevdi işlemleri Dışişleri Bakanlığınca yürütülür.',
      'Antlaşmaların uygulanmasının durdurulması veya sona erdirilmesi yetkisi de Cumhurbaşkanı kararına bağlıdır.',
      'Usulüne göre yürürlüğe giren antlaşmalar hakkında AYM’ye iptal davası açılamaz (Anayasa m.90).',
      'Temel hak ve özgürlüklere ilişkin antlaşmalar kanunlarla çatışırsa antlaşma esas alınır.',
    ],
  },
  'pdf-cbk-10': {
    summary: 'Resmi Gazete’nin yayımlanma usulünü, elektronik yayım esaslarını ve kanun/CBK’ların yürürlüğe giriş tarihlerini düzenler.',
    criticalPoints: [
      'Resmi Gazete Cumhurbaşkanlığı (Hukuk ve Mevzuat Genel Müdürlüğü) tarafından elektronik ortamda yayımlanır.',
      'Kanunlar ve Cumhurbaşkanlığı Kararnameleri metinde ayrı bir tarih yoksa yayımlandıkları gün yürürlüğe girer.',
      'İdari yargıda dava açma süreleri ilanı gereken düzenleyici işlemler için Resmi Gazete yayımını izleyen günden başlar.',
    ],
    detailedPoints: [
      'Mevzuat Bilgi Sistemi üzerinden güncel kanun, CBK, yönetmelik ve tebliğler ücretsiz erişime sunulur.',
      'Aynı gün içinde birden fazla mükerrer Resmi Gazete sayısı yayımlanabilir.',
      'Yargı ilanları, ihale ve personel duyuruları ile yüksek mahkeme kararları Resmi Gazete’de yer alır.',
      'Eski 1928 tarihli kanundaki "yayımından 45 gün sonra yürürlüğe girme" kuralı 2018’de "yayımlandığı gün" olarak değiştirilmiştir.',
      'Özel kişilerin ve kurumların basılı arşiv talepleri sınırlı sayıda karşılanır.',
    ],
  },
  'pdf-cbk-11': {
    summary: 'Devlet Arşivleri Başkanlığının teşkilatını, kamu belgelerinin saklanması, tasfiyesi ve araştırmaya açılmasını düzenler.',
    criticalPoints: [
      'Cumhurbaşkanlığına bağlı, genel bütçeli bir kuruluş olup Osmanlı ve Cumhuriyet arşivlerini yönetir.',
      'Kamu kurumları işlem gördükten sonra tarihi/hukuki değeri olan belgeleri belirli sürelerde Devlet Arşivlerine devreder.',
      'Başkanlık elektronik belge yönetim sistemleri (EBYS) standartlarını koordine eder.',
    ],
    detailedPoints: [
      'Milli ve milletlerarası tarihi, hukuki, idari ve bilimsel değere sahip arşiv malzemelerinin tespiti ve korunması temel görevidir.',
      'Gizlilik dereceli belgelerin araştırmacılara açılma süreleri ve esasları belirlenmiştir.',
      'Arşiv malzemelerinin yurt dışına çıkarılması yasaktır (özel sergi/kopya izinleri hariç).',
      'Taşrada valilik ve belediyelerin kurum arşivleri Başkanlık rehberliğinde çalışır.',
      'Yurt dışındaki Osmanlı/Türk tarihiyle ilgili arşiv belgelerinin kopyalarının temini de görev alanındadır.',
    ],
  },
  'pdf-cbk-12': {
    summary: 'Milli Saraylar İdaresi Başkanlığının teşkilatını ve TBMM’den devralınan saray, köşk, kasır ve müzelerin yönetimini düzenler.',
    criticalPoints: [
      '2018 düzenlemesiyle TBMM’ye bağlı olan Milli Saraylar, Cumhurbaşkanlığına bağlı bir Başkanlık haline getirilmiştir.',
      'Dolmabahçe, Beylerbeyi, Topkapı Sarayı gibi tarihi saray, köşk ve kasırların korunması ve müzecilik işlerini yürütür.',
      'Genel bütçe kapsamındadır ve döner sermaye işletmesine sahiptir.',
    ],
    detailedPoints: [
      'Topkapı Sarayı da 2019’da Kültür ve Turizm Bakanlığından Milli Saraylar İdaresi Başkanlığına devredilmiştir.',
      'Tarihi yapıların restorasyonu, konservasyonu ve bilimsel envanterinin çıkarılması görevleri arasındadır.',
      'Başkanlık ayrıca Milli Saraylar Bilim ve Değerlendirme Kurulu aracılığıyla akademik danışmanlık alır.',
      'Devlet protokolüne açık tören ve ağırlamalara mekan tahsisi sağlayabilir.',
      'Gelirleri genel bütçe ve döner sermaye mevzuatına göre yönetilir.',
    ],
  },
  'pdf-cbk-13': {
    summary: 'Strateji ve Bütçe Başkanlığının (SBB) teşkilatını, merkezi yönetim bütçesi ve kalkınma planlarının hazırlanmasındaki rolünü düzenler.',
    criticalPoints: [
      'Eski Kalkınma Bakanlığı ve Maliye Bakanlığı Bütçe ve Mali Kontrol Genel Müdürlüğünün görevlerini Cumhurbaşkanlığı çatısında birleştirir.',
      'Orta Vadeli Program (OVP), Kalkınma Planları ve Yıllık Programları hazırlar.',
      'Merkezi yönetim bütçe kanun teklifini ve kamu yatırım programını hazırlar.',
    ],
    detailedPoints: [
      'Cumhurbaşkanlığına bağlı ve özel/genel bütçeli temel planlama-bütçeleme organıdır.',
      'Kamu personel kadro ve istihdam planlamasında yetkili birimlerle koordinasyon kurar.',
      'Bölgesel kalkınma ajansları ve kalkınma idareleriyle (GAP, DAP, KOP, DOKAP) ilgili makro politikaları izler.',
      'Kamu idarelerinin performans programlarını ve bütçe ödenek tavanlarını koordine eder.',
      'Stratejik planlama rehberlerini yayımlar.',
    ],
  },
  'pdf-cbk-14': {
    summary: 'İletişim Başkanlığının teşkilatını, devlet enformasyonu, basın kartları ve CİMER sisteminin yönetimini düzenler.',
    criticalPoints: [
      'Cumhurbaşkanlığına bağlı olup eski Basın-Yayın ve Enformasyon Genel Müdürlüğünün yerini almıştır.',
      'Cumhurbaşkanlığı İletişim Merkezi (CİMER) bu Başkanlık tarafından işletilir.',
      'Basın kartı düzenleme ve basın akreditasyon yetkileri İletişim Başkanlığına aittir.',
    ],
    detailedPoints: [
      'Türkiye markasını güçlendirmeye yönelik kamu diplomasisi ve stratejik iletişim faaliyetlerini yürütür.',
      'Dezenformasyonla mücadele ve kriz iletişimi koordinasyonunu sağlar.',
      'Yurt içi ve yurt dışı basın mensuplarının akreditasyon ve çalışma kolaylıklarını düzenler.',
      'Taşrada bölge müdürlükleri aracılığıyla görev yapar.',
      'CİMER başvuruları 4982 ve 3071 sayılı Kanunlardaki süreler çerçevesinde ilgili valilik/kaymakamlık ve bakanlıklara yönlendirilir.',
    ],
  },
  'pdf-cbk-23': {
    summary: 'Türkiye Uzay Ajansının (TUA) kuruluşunu, Milli Uzay Programının hazırlanmasını ve uzay teknolojileri koordinasyonunu düzenler.',
    criticalPoints: [
      'Sanayi ve Teknoloji Bakanlığı ile ilişkili, kamu tüzel kişiliğine ve özel bütçeye sahip bir kuruluştur.',
      'Milli Uzay Programını hazırlamak ve yürütmek temel görevidir.',
      'Başkan ve Yönetim Kurulu Cumhurbaşkanınca atanır.',
    ],
    detailedPoints: [
      'Uzay ve havacılık teknolojilerinde yerli sanayinin ve akademik araştırmaların desteklenmesini koordine eder.',
      'Uluslararası uzay ajansları ve organizasyonlarıyla işbirliği anlaşmaları yürütür.',
      'Uzaya fırlatılan araç ve nesnelerin ulusal sicilini tutar.',
      'Uydu haberleşmesi ve gözlem sistemlerinde stratejik hedefler belirler.',
      'Ülke genelinde uzay farkındalığı ve insan kaynağı yetiştirilmesine yönelik projeler yürütür.',
    ],
  },
  'pdf-cbk-38': {
    summary: 'Kapadokya Alanının doğal, tarihi ve kültürel değerlerinin korunması için kurulan Kapadokya Alan Başkanlığının görevlerini düzenler.',
    criticalPoints: [
      '7174 sayılı Kanun ve 38 sayılı CBK ile Kültür ve Turizm Bakanlığına bağlı, kamu tüzel kişiliğine ve özel bütçeye sahip alan yönetimi modelidir.',
      'Kapadokya Alan Komisyonu bölgedeki imar, koruma ve yapılaşma izinlerini tek elde toplar.',
      'İzinsiz yapılaşma ve doğal dokuya zarar veren uygulamalara idari yaptırım ve yıkım kararı alabilir.',
    ],
    detailedPoints: [
      'Alan sınırları Nevşehir ili ve çevresindeki Kapadokya bölgesini kapsar.',
      'Belediyeler ve il özel idarelerinin alan sınırları içindeki bazı imar/ruhsat yetkileri Alan Başkanlığı koordinasyonuna geçmiştir.',
      'Alan Planları ve koruma amaçlı imar planlarını hazırlar.',
      'Sıcak hava balonculuğu ve turizm faaliyetlerinin alan bütünlüğüne uygun şekilde düzenlenmesine katkı sağlar.',
      '7174 sayılı Kanun ile birlikte okunması gereken özel bir idari teşkilat örneğidir.',
    ],
  },
  'pdf-cbk-47': {
    summary: 'Sigortacılık ve Özel Emeklilik Düzenleme ve Denetleme Kurumunun (SEDDK) kuruluşunu, görevlerini ve denetim yetkilerini düzenler.',
    criticalPoints: [
      'Hazine ve Maliye Bakanlığı ile ilişkili, idari ve mali özerkliğe sahip bir Düzenleyici ve Denetleyici Kurumdur (5018 III sayılı cetvel).',
      'Kurum 5 üyeli Sigortacılık ve Özel Emeklilik Düzenleme ve Denetleme Kurulu tarafından yönetilir.',
      'Sigorta şirketlerinin ruhsat, tarife, rezerv ve bireysel emeklilik (BES) faaliyetlerini denetler.',
    ],
    detailedPoints: [
      'Kurul Başkanı ve üyeleri Cumhurbaşkanı tarafından atanır.',
      '2019 yılında Hazine Müsteşarlığı/Bakanlık bünyesindeki sigortacılık düzenleme-denetleme yetkilerinin özerk bir kuruma aktarılmasıyla kurulmuştur.',
      'Sigorta şirketlerinin mali bünyelerinin bozulması halinde idari tedbirler ve idari para cezaları uygular.',
      'Doğal Afet Sigortaları Kurumu (DASK) ve TARSİM ile ilgili düzenleyici çerçeveyi koordine eder.',
      'Yönetmelik ve genelge çıkarma yetkisine sahiptir.',
    ],
  },
  'pdf-cbk-49': {
    summary: 'Ulusal Coğrafi Bilgi Sisteminin kurulması, yönetilmesi ve kamu kurumları arasında coğrafi veri paylaşım esaslarını düzenler.',
    criticalPoints: [
      'Çevre, Şehircilik ve İklim Değişikliği Bakanlığı (Coğrafi Bilgi Sistemleri Genel Müdürlüğü) koordinasyonunda yürütülür.',
      'Ulusal Coğrafi Bilgi Platformu üzerinden kamu kurumları ve belediyeler standart coğrafi veri paylaşır.',
      'Coğrafi Bilgi Sistemleri Kurulu strateji ve veri standartlarını belirler.',
    ],
    detailedPoints: [
      'Afet yönetimi, imar planlaması, tarım, ulaştırma ve mülki idare sınır verilerinin tek standartta tutulmasını amaçlar.',
      'Veri paylaşımında mükerrer yatırımları önleyerek kamu kaynaklarından tasarruf sağlar.',
      'Özel sektörün belirli coğrafi verileri toplama ve üretmesi lisans/izin esaslarına bağlanmıştır.',
      'Taşrada belediyeler ve il özel idareleri/YİKOB’lar adres ve parsel verilerini sisteme entegre eder.',
      'Mekansal adres kayıt sistemi (MAKS) ile doğrudan bağlantılıdır.',
    ],
  },
  'pdf-cbk-62': {
    summary: 'Türkiye Cumhuriyet Merkez Bankası (TCMB) Banka Meclisi üyeliği ve para politikası kurumsal yapısına ilişkin uyum düzenlemelerini içerir.',
    criticalPoints: [
      'TCMB Banka Meclisi Başkan (Guvernör) ve 6 üyeden (toplam 7 kişi) oluşur.',
      '1211 sayılı TCMB Kanununda yer alan Banka Meclisi üyelik seçimi/atama ve görev sürelerine ilişkin CBK düzeyindeki düzenlemeyi kapsar.',
      'TCMB Başkan ve Başkan Yardımcıları ile Banka Meclisi üyelerinin atama prosedürü 3 sayılı CBK ile de bağlantılıdır.',
    ],
    detailedPoints: [
      'Banka Meclisi TCMB’nin en üst karar ve yönetim organlarından biridir (Para Politikası Kurulu ise faiz/para politikası kararlarını alır).',
      'Fiyat istikrarı temel amacı doğrultusunda banknot ihracı ve rezerv yönetimi esaslarını gözetir.',
      'Üyelerin ekonomi, finans, bankacılık veya hukuk alanlarında yükseköğrenim ve deneyim sahibi olması şarttır.',
      'TCMB anonim şirket statüsünde olup özerk para politikası yürütür.',
      '62 sayılı CBK ile 1211 sayılı Kanun arasındaki geçiş ve üyelik düzenlemeleri netleştirilmiştir.',
    ],
  },
  'pdf-cbk-68': {
    summary: 'Sanayileşme İcra Komitesinin kuruluşunu, üyelerini ve yerli sanayi/teknoloji hamlelerini koordine etme görevlerini düzenler.',
    criticalPoints: [
      'Cumhurbaşkanı başkanlığında toplanan, stratejik sanayi yatırımlarını ve yerli üretimi hızlandırmak amacıyla kurulmuş üst düzey icra komitesidir.',
      'Komite üyeleri ilgili bakanlardan (Sanayi ve Teknoloji, Hazine ve Maliye, Milli Savunma, Ticaret, Enerji vb.) oluşur.',
      'Teknoloji Odaklı Sanayi Hamlesi ve kamu alımları yoluyla yerlileştirme politikalarını yönlendirir.',
    ],
    detailedPoints: [
      'Sekreterya hizmetlerini Sanayi ve Teknoloji Bakanlığı yürütür.',
      'Kritik sektörlerde ithal bağımlılığını azaltacak büyük ölçekli yatırım desteklerini ve teşvik önceliklerini belirler.',
      'Kamu kurumlarının alımlarında yerli üreticilerin desteklenmesine yönelik kararlar alır.',
      'İlgili kamu kurumları ve sektör temsilcileri komite toplantılarına davet edilebilir.',
      'Alınan kararların uygulanması ilgili bakanlıklarca takip edilir.',
    ],
  },
  'pdf-2803': {
    summary: 'Jandarma Genel Komutanlığının İçişleri Bakanlığına bağlı görev, teşkilat, yetki ve personel rejimini; mülki, adli ve askeri görev sınırlarıyla düzenleyen temel kolluk kanunudur.',
    criticalPoints: [
      'Jandarma Genel Komutanlığı İçişleri Bakanlığına bağlıdır; kuruluş/konuş İçişleri Bakanlığınca düzenlenir (seferberlik ve savaşta Kuvvet Komutanlığı emrine girecek birliklerde Genelkurmay görüşü alınır).',
      'Sınır komisyonları ilde vali veya vali yardımcısı, ilçede kaymakam başkanlığında toplanır; karar değişiklikten en geç 3 ay içinde alınır ve İçişleri Bakanı onayıyla kesinleşir.',
      '7578 sayılı Kanun (2026) ve 7533/7599 güncellemeleri: Analık izni doğum sonrası 16 hafta olmak üzere toplam 24 hafta (8+16); istihbari dinleme talepleri Ankara ağır ceza mahkemesi üyesince karara bağlanır.',
    ],
    detailedPoints: [
      'Jandarmanın görevleri mülki, adli ve askeri görevler olarak üçe ayrılır; mülki görevlerde valinin emri ve kaymakamın gözetimi altındadır.',
      '7517 sayılı Kanunla eklenen m.15/A: Hizmet binaları ve eklentilerinde erbaş/erlerin üst ve eşyasında önleme araması sulh ceza hâkimi kararı veya gecikmesinde sakınca varsa 24 saat içinde onaya sunulmak üzere birlik komutanı/kurum amiri yazılı emriyle yapılır.',
      'JSGA Fakülte/MYO girişinde 7533 ve 7599 sayılı Kanunlarla yaş, puan (%50 başvuru + %25 fiziki + %25 mülakat) ve MYO’dan fakülteye dikey geçiş kuralları güncellenmiştir.',
      'Ek m.5 istihbari dinleme kararları azami 3 ay için verilir (3’er aydan en fazla 3 uzatma, terörde müteaddit); kayıtlar en geç 10 gün içinde imha edilir ve denetim raporları TBMM Güvenlik ve İstihbarat Komisyonuna sunulur.',
      'Ek m.9 (7533/2024) nakdi ödül katsayıları ile Üstün Cesaret ve Feragat, Şeref ve Üstün Hizmet madalyalarını düzenler; 15 yıl mecburi hizmet yükümlülüğü uygulanır.',
    ],
  },
  'pdf-2559': {
    summary: 'Polis Vazife ve Salâhiyet Kanunu (PVSK), genel güvenliğin sağlanması kapsamında önleyici ve adli kolluk yetkilerini, durdurma-kimlik sorma, önleme araması, zor-silah kullanma ve mülki amir denetimlerini düzenler.',
    criticalPoints: [
      'Durdurma ve kimlik sormada (m.4/A) makul sebep şarttır; araçların görünmeyen bölümlerinin aranmasında (el ile dıştan kontrol hariç) kolluk amiri kararı 24 saat içinde görevli hâkimin onayına sunulur.',
      'Umuma açık istirahat ve eğlence yerleri ruhsatı kolluk görüşü (7 gün) üzerine 1 ay içinde belediye/il özel idaresince verilir; m.8 uyarınca mülki amir en fazla 30 gün geçici men kararı verebilir.',
      '7590 sayılı Kanun (24/7/2026) ile Ek m.7’de telekomünikasyon iletişimi/internet veri trafiği denetimlerinin yürütüldüğü tek merkez Bilgi Teknolojileri ve İletişim Kurumu yerine Siber Güvenlik Başkanlığı bünyesine alınmıştır.',
    ],
    detailedPoints: [
      'Polisin hukuka aykırı emirde yazılı ısrar usulü geçerlidir; ancak konusu suç teşkil eden emir hiçbir suretle yerine getirilemez ve m.2’deki 13 istisnai halde yetkili amirin sözlü emri derhal yerine getirilir.',
      'm.5 parmak izi ve fotoğraf kayıtları (gönüllüden fotoğraf alınmaz) kişinin ölümünden itibaren 10 yıl ve her halde kayıttan itibaren 80 yıl geçtikten sonra sistemden silinir.',
      'm.6 idari para cezaları belediye/il daimi encümenince verilir; tebliğden itibaren 7 gün içinde idare mahkemesine itiraz edilebilir ve verilen karar kesindir.',
      'm.13/A kayıp çocuk araştırmasında banka hesap hareketleri, iletişim ve sinyal bilgileri sulh ceza hâkimi veya gecikmesinde sakınca varsa mülki idare amiri kararıyla (24 saat içinde mahkeme onayı) en çok 1+1 ay süreyle incelenebilir.',
      'm.16 zor kullanma bedenî kuvvet, maddî güç (basınçlı/boyalı su dahil) ve kanuni şartlarda silah kullanma kademelerinden oluşur; Ek m.6 adli görevleri ve teşhis kurallarını ayrıntılı biçimde düzenler.',
    ],
  },
  'pdf-642': {
    summary: '642 sayılı KHK, Sanayi ve Teknoloji Bakanlığına bağlı ve tüzel kişiliği haiz DAP (Erzurum), DOKAP (Giresun) ve KOP (Konya) Bölge Kalkınma İdaresi Başkanlıklarının teşkilat, personel ve planlama esaslarını düzenler.',
    criticalPoints: [
      'Üç Başkanlık vardır: DAP (Erzurum merkezli, 14 il), DOKAP (Giresun merkezli, 8 il) ve KOP (Konya merkezli, 4 il); tamamı Sanayi ve Teknoloji Bakanlığına bağlı ve tüzel kişiliği haizdir.',
      'İdarelerin 5 yıllık kuruluş sürelerini, 3 defayla sınırlı olmak üzere 5’er yıl süreyle uzatmaya ve merkez/kapsam illerini değiştirmeye Cumhurbaşkanı yetkilidir (7319/2021).',
      'Her İdarede 1 Başkan, 2 Başkan Yardımcısı, en fazla 6 koordinatörlük ve toplam en fazla 100 personel bulunabilir.',
    ],
    detailedPoints: [
      'Başkanlıklar Düzey-2 bölge planlarını esas alarak eylem planlarını hazırlar ve Bölgesel Gelişme Yüksek Kurulu onayına sunulmak üzere Sanayi ve Teknoloji Bakanlığına gönderir.',
      'Başkan ve başkan yardımcıları 657 sayılı Kanunun 59. maddesindeki istisnai memuriyet esaslarına göre atanır.',
      'İdareler yerli ve yabancı uzmanları 5510 sayılı Kanun m.4/a kapsamında sözleşmeli olarak çalıştırabilir; net ücret tavanı 1. dereceli bakanlık/ilgili uzman net ödemesini aşamaz.',
      'Millî savunma ve güvenlik hariç tüm kamu kurum ve kuruluşlarından, belediyelerden, üniversitelerden ve özel kesimden doğrudan bilgi isteme yetkisine sahiptir; ticari sır niteliğindeki bilgiler gizli tutulur.',
      'Koordinatörlüklerden ikisi İzleme ve Değerlendirme Koordinatörlüğü ile Yönetim Hizmetleri Koordinatörlüğüdür.',
    ],
  },
  'pdf-5326': {
    summary: '5326 sayılı Kabahatler Kanunu; kabahatlerde kanunilik, kusur ve zamanaşımı rejimini, idari para cezası ile mülkiyetin kamuya geçirilmesi yaptırımlarını, başvuru-itiraz yollarını ve özel kabahatleri düzenleyen genel kanundur.',
    criticalPoints: [
      'İdari yaptırım kararına karşı tebliğ veya tefhimden itibaren 15 gün içinde sulh ceza hâkimliğine başvurulabilir; 15.000 TL (dahil) altındaki para cezalarına ilişkin mahkeme kararları kesindir, üstüne karşı itiraz süresi 7499/2024 değişikliğiyle 2 haftadır.',
      'İdari para cezasını kanun yoluna başvurmadan önce ödeyen kişiden 1/4 (%25) peşin ödeme indirimi yapılır; 7417/2022 sonrası peşin ödeme kanun yoluna başvurma hakkını etkilemez.',
      '7547 (2025) ve 7593 (2026) güncellemeleri: 112 Acil Çağrı Merkezini meşgul etme (1.500 TL) ve asılsız ihbar (15.000 TL) il valisince; amaç dışı bıçak/kesici alet taşıma/satış (5.000–10.000 TL) m.42/A ve m.43/C ile düzenlenmiştir.',
    ],
    detailedPoints: [
      'Fiili işlediği sırada 15 yaşını doldurmamış çocuk hakkında idari para cezası uygulanamaz (m.11); m.15 içtima kuralına göre bir fiil birden fazla kabahat oluşturursa en ağır idari para cezası ve diğer kanunlardaki tüm idari tedbirler uygulanır.',
      'Soruşturma zamanaşımı 100.000 TL+ için 5 yıl, 50.000–99.999 TL için 4 yıl, 50.000 TL altı için 3 yıl, nispi cezada 8 yıldır; yerine getirme zamanaşımı tutara göre 7/5/4/3 yıl ve mülkiyetin kamuya geçirilmesinde 10 yıldır.',
      'Ekonomik durum nedeniyle 1 ay içinde ödeme güçlüğü varsa talep üzerine idari para cezasının ilk taksiti peşin olmak üzere 1 yıl içinde 4 eşit taksitte ödenmesine karar verilebilir.',
      'm.43/A tüzel kişilerin sorumluluğu (7445/2023 değişikliğiyle tüm tüzel kişiler) 10.000 TL’den 50.000.000 TL’ye kadar idari para cezası öngörür (elde edilen menfaatin iki katından az olamaz).',
      'İdari yaptırım kararıyla aynı fiil bakımından idari yargının görev alanına giren bir başka işlemle birlikte karar verilmesi gerekiyorsa, kabahat başvurusu idare mahkemesinde incelenir (m.27/8).',
    ],
  },
  'pdf-6306': {
    summary: '6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun; riskli yapı ve alanların tespiti, Kentsel Dönüşüm Başkanlığının yetkileri, paydaş çoğunluğu, tahliye, acele kamulaştırma ve dönüşüm gelirlerini düzenler.',
    criticalPoints: [
      '7471 sayılı Kanunla uygulayıcı merkezî otorite Kentsel Dönüşüm Başkanlığı olarak yapılandırılmıştır; riskli yapı tespitine itiraz süresi 15 gün, teknik heyet ise 4 üniversite + 3 Bakanlık/Başkanlık temsilcisi olmak üzere 7 üyeden oluşur.',
      'Uygulamalarda karar alma nisabı hisseleri oranında paydaşların salt çoğunluğudur (2/3 kuralı 7471 ile kaldırılmıştır); 30 gün içinde anlaşma sağlanamazsa acele kamulaştırma yapılabilir.',
      '7566 sayılı Kanunla (2025) dönüşüm projeleri özel hesabının süresi 31/12/2027 tarihine uzatılmış; riskli alan ilanı Cumhurbaşkanı kararı, rezerv yapı alanı belirleme ise Bakanlık yetkisinde düzenlenmiştir.',
    ],
    detailedPoints: [
      'Riskli yapı tespiti malikler veya kanuni temsilcilerince lisanslı kuruluşlara yaptırılır; engelleme halinde mülki idare amirinin yazılı izniyle kolluk kuvvetince kapalı kapılar açtırılarak tespit yapılır.',
      'Tahliye ve yıkım için maliklere en fazla 90 gün süre verilir; muhtarlık ilanı 15 gün sürer ve e-Devlet/internet üzerinden duyurulur.',
      'Riskli yapıda müteahhitle yapılan sözleşmeler paydaşların salt çoğunluğunun talebi üzerine Başkanlığın 30 günlük ihtarıyla feshedilebilir; müteahhit pay satış izni inşaatın tamamlanma oranının %10 altına bağlanmıştır.',
      'm.6/A kapsamında kamu düzeni veya mal/can emniyeti tehlikesi bulunan yapılarda resen dönüşüm sürecinde 2 gün ilan/itiraz ve 3 gün teknik heyet incelemesi gibi hızlandırılmış süreler uygulanır.',
      'Gelirler arasında İller Bankası kârının %50’si, TKGM döner sermayesinin %10’u, 2B gelirlerinin %90’a kadarı ve belediye bütçe/harç payları yer alır; işlemlerde vergi ve harç muafiyeti uygulanır.',
    ],
  },
  'pdf-5779': {
    summary: '5779 sayılı Kanun; genel bütçe vergi gelirleri (GBVG) tahsilatı toplamı üzerinden büyükşehir dışındaki belediyelere, büyükşehir ilçe belediyelerine, büyükşehir belediyelerine ve il özel idarelerine verilecek pay oranlarını ve dağıtım ölçütlerini düzenler.',
    criticalPoints: [
      'Temel GBVG pay oranları: Büyükşehir dışındaki belediyeler %1,50; büyükşehir ilçe belediyeleri %4,50; il özel idareleri %0,5; büyükşehir belediyeleri ise ÖTV I sayılı liste hariç il içi vergi tahsilatının %6’sı ile ilçe paylarının %30’udur.',
      'İl özel idaresi dağıtım ölçütleri: %50 nüfus, %10 yüzölçümü, %10 köy sayısı, %15 kırsal alan nüfusu, %15 gelişmişlik endeksi (5 eşit il grubuna %23-%21-%20-%19-%17).',
      'Belediye dağıtım ölçütleri %80 nüfus + %20 gelişmişlik endeksi; büyükşehir ilçe dağıtımı %90 nüfus + %10 yüzölçümü (ardından %30 BŞB payı); BŞB %6 payının %60’ı doğrudan, %40’ı (%70 nüfus + %30 yüzölçümü) havuzdan dağıtılır.',
    ],
    detailedPoints: [
      'Hazine ve Maliye Bakanlığı payları tahsilatı takip eden ayın sonuna kadar İller Bankasına; İller Bankası ise müteakip ayın en geç 10. günü mesai bitimine kadar ilgili idarelere aktarır (süre ihlalinde 5 maaş tutarı aylıktan kesme cezası uygulanır).',
      'm.6 denkleştirme ödeneği kesinleşmiş son GBVG tahsilatının binde biridir; nüfusu 10.000’e kadar olan belediyelere Mart ve Temmuz aylarında 2 eşit taksitte %65 eşit + %35 nüfus esasına göre ödenir.',
      'Strateji ve Bütçe Başkanlığı bütçesindeki belediye yardım ödeneğini kullandırma yetkisi Cumhurbaşkanına aittir.',
      'Paylar vergi hükmündedir ve haczedilemez; 1/3/2010 öncesi borç kesinti sınırı aylık %40’tır.',
      'Geçici m.3 (7521/2024): 6 Şubat 2023 depremlerinden etkilenen 11 ilde pay hesabında Ocak 2023 nüfus koruması 30/6/2027 tarihine kadar devam eder.',
    ],
  },
  'pdf-6698': {
    summary: '6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK); kişisel veri işlemenin 5 temel ilkesini, açık rıza ve istisnalarını, 7499/2024 değişikliğiyle yenilenen özel nitelikli veri ve yurt dışı aktarım rejimini ile Kişisel Verileri Koruma Kurumu/Kurulunun yaptırım yetkilerini düzenler.',
    criticalPoints: [
      '7499 sayılı Kanunla (2024) değiştirilen m.6 uyarınca özel nitelikli kişisel veriler yasak kuralına tabi olmakla birlikte 8 bentte sayılan şartlardan biri varsa açık rıza aranmaksızın işlenebilir.',
      '7499 ile yenilenen m.9 yurt dışı aktarım basamakları: (1) Kurulun en geç 4 yılda bir gözden geçireceği yeterlilik kararı, (2) Standart sözleşme (imzadan itibaren 5 iş günü içinde Kuruma bildirim şartı) dahil uygun güvenceler, (3) Arızi istisnai haller.',
      'm.18 idari para cezaları 7499 sonrasında Sulh Ceza yerine İdare Mahkemesinde dava edilir; standart sözleşme bildirim yükümlülüğüne aykırılık 50.000–1.000.000 TL (veri sorumlusu veya veri işleyen) yaptırımına bağlanmıştır.',
    ],
    detailedPoints: [
      'İlgili kişi önce veri sorumlusuna başvurur (en geç 30 gün içinde ücretsiz sonuçlandırılır); cevaptan 30 ve her halde başvurudan 60 gün içinde Kurula şikâyet edebilir (Kurul 60 günde cevap vermezse talep reddedilmiş sayılır).',
      'Kurum Ankara’da kurulmuş idari ve mali özerkliğe sahip kamu tüzel kişisidir; Kurul 5’i TBMM, 4’ü Cumhurbaşkanı tarafından 4 yıl için seçilen 9 üyeden oluşur ve toplantı yeter sayısı en az 6, karar yeter sayısı salt çoğunluktur (çekimser oy kullanılamaz).',
      'Kurul üyeleri Yargıtay Birinci Başkanlık Kurulu huzurunda ant içer; üyeler hakkında 4483 sayılı Kanun kapsamında soruşturma izni verme yetkisi Cumhurbaşkanına aittir.',
      'Veri ihlali halinde veri sorumlusu durumu en kısa sürede ilgili kişiye ve Kurula bildirir; Kurul gerekirse ihlali internet sitesinde ilan edebilir.',
      'm.28 tam istisnalar (gerçek kişinin kendi/ailevi faaliyetleri, anonim araştırma, milli savunma/güvenlik/kamu düzeni, yargı mercileri vb.) ile kısmi istisnaları (suç önleme/soruşturma, alenileştirilmiş veri, denetleme/düzenleme, ekonomik/mali çıkarlar) ayırır.',
    ],
  },
  'pdf-3194': {
    summary: '3194 sayılı İmar Kanunu; yerleşme yerleri ve yapılaşmaların plan, fen, sağlık ve çevre şartlarına uygun teşekkülünü sağlamak üzere mekânsal planlama kademelerini, imar programlarını, parselasyon ve DOP esaslarını, yapı ruhsatı/iskan süreçlerini, imar müeyyidelerini ve 7534/7557/7579 değişiklikleriyle getirilen güncel araçları düzenler.',
    criticalPoints: [
      'Nüfusu 10.000’i aşan yerleşmelerde imar planı zorunludur; planlar 1 ay askı/internet ilanı (ve değişiklik alanında 30 gün en az 2 tabela) sonrası itirazlar 15 günde karara bağlanarak kesinleşir, kesinleşen planlara karşı dava açma süresi her halde 5 yıldır.',
      '7534 sayılı Kanunla (2024) düzenlenen İmar Hakkı Aktarımı’nda alıcı parsel emsal inşaat alanı en fazla %30 artırılabilir; Ek m.8 Değer Artış Payı ise oluşan değer farkının %90’ı olarak alınır (peşin %10 indirim veya 4 taksit) ve büyükşehir/ilçe/Dönüşüm Özel Hesabı/genel bütçe arasında %25’er paylaştırılır.',
      'm.18 Düzenleme Ortaklık Payı (DOP) oranı en fazla %45’tir; 2 yıllık yapıya başlama ve 5 yıllık bitirme ruhsat süresi ile m.32 (1 ay ruhsata uygunluk, 2 ay yıkım kararı/6 ay yıkım yoksa Bakanlıkça %100 fazlasıyla tahsil) ve m.42 (7579/2026 ile hazır beton 500.000 TL cezası dahil) sınavların çekirdek konusudur.',
    ],
    detailedPoints: [
      'Yapı ruhsatı başvurusu eksiksizse 30 gün içinde verilir; eksik varsa 15 gün içinde yazılı bildirilir ve tamamlamadan sonra 15 gün içinde verilir; yapı kullanma izni (iskan) müracaatı 30 gün içinde neticelendirilmezse izin verilmiş sayılır.',
      'm.16 ifraz/tevhit onayı encümen/il idare kurulunca 30 günde sonuçlanır, 15 günde tapuya bildirilir ve tapu 1 ayda tescil eder; şüyuun izalesi için 6 ayda başvuru yapılmazsa idare hissedar gibi dava açabilir.',
      'm.27 kapsamında köy yerleşik alanı, civarı ve mezralarda konut ve entegre olmayan tarım/hayvancılık yapıları valilik onayı ve muhtarlığa bildirim şartıyla yapı ruhsatı aranmaksızın yapılabilir; 5403 sayılı Kanun köy yerleşik alanı içinde uygulanmaz.',
      '7557 sayılı Kanunla (2025) eklenen Ek m.12 uyarınca 2.500 m²’den büyük parklarda acil sağlık, sağlıklı hayat veya aile sağlığı merkezi için yer tahsisi yapılabilir (5.000 m² üstü parklarda max 250 m² taban, 2 kat, 7,50 m yükseklik).',
      '7579 sayılı Kanunla (2026) m.28, 40, 42 ve 44 güncellenerek yangın güvenliğine yönelik periyodik kontroller (eksiklik giderme süresi max 6 ay), yangın güvenlik uzmanları, şantiye şefinin günlük iş/usta kaydı ve izinsiz yapıda kullanılacak hazır beton arzına 500.000 TL idari para cezası getirilmiştir.',
    ],
  },
};


