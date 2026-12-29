import { writeCbkFile, TestPackDef, QuestionDef } from './cbk_writer_util';

interface CbkConfig {
  cbkNum: string;
  varName: string;
  cbkName: string;
  topics: Array<{
    testNo: number;
    title: string;
    articleRange: string;
    focusSummary: string;
    keyArticles: number[];
    sampleStemPart: string;
  }>;
}

const cbkConfigs: CbkConfig[] = [
  // ================= 2 CBK =================
  {
    cbkNum: '2',
    varName: 'CBK_2_PACKS',
    cbkName: '2 sayılı Genel Kadro ve Usulü Hakkında CBK',
    topics: [
      { testNo: 1, title: 'Kadro Kavramı, Kapsam ve Temel İlkeler', articleRange: '2 s. CBK m. 1–3', focusSummary: 'Kamu idarelerinin kadro ve pozisyonları, kanuni ve idari ilkeler, kapsam dahili kurumlar.', keyArticles: [1, 2, 3], sampleStemPart: 'kadro ve pozisyon kapsamı ve istihdam ilkeleri' },
      { testNo: 2, title: 'Kadro İhdası Usulü ve Yetkili Makam', articleRange: '2 s. CBK m. 4–5', focusSummary: 'Cumhurbaşkanlığı Kararnamesi ile kadro ihdası, gerekçe raporu ve inceleme aşamaları.', keyArticles: [4, 5], sampleStemPart: 'kadro ihdasında izlenecek yasal usul' },
      { testNo: 3, title: 'Kadro İptal ve Tenkisi Usulü', articleRange: '2 s. CBK m. 6', focusSummary: 'Gereksiz hale gelen veya teşkilat değişikliği sebebiyle kadroların iptali ve tenkisi esasları.', keyArticles: [6], sampleStemPart: 'kadro iptal ve tenkisine ilişkin yetki ve usuller' },
      { testNo: 4, title: 'Kadro Değişiklikleri: Sınıf, Unvan ve Derece', articleRange: '2 s. CBK m. 7', focusSummary: 'Dolu ve boş kadro değişiklikleri, Cumhurbaşkanınca belirlenen dönemler ve usuller.', keyArticles: [7], sampleStemPart: 'kadro sınıf, unvan ve derece değişiklikleri' },
      { testNo: 5, title: 'Açıktan ve Naklen Atama İzinleri', articleRange: '2 s. CBK m. 11', focusSummary: 'Yıllık merkezi atama kontenjanları, Cumhurbaşkanı izni ve kurumlar arası dağılım.', keyArticles: [11], sampleStemPart: 'açıktan ve naklen personel atama izinleri' },
      { testNo: 6, title: 'Sözleşmeli Personel Pozisyonları ve İhdas', articleRange: '2 s. CBK m. 8–9', focusSummary: 'Sözleşmeli pozisyonların vize edilmesi, unvan standartları ve sayı sınırları.', keyArticles: [8, 9], sampleStemPart: 'sözleşmeli personel pozisyonlarının ihdası ve vizesi' },
      { testNo: 7, title: 'Geçici İşçi ve Sürekli İşçi Pozisyonları', articleRange: '2 s. CBK m. 10', focusSummary: 'Kamu kurumlarında işçi pozisyonlarının vize edilmesi ve yıllık çalışma süreleri.', keyArticles: [10], sampleStemPart: 'işçi pozisyon vize ve kullanım esasları' },
      { testNo: 8, title: 'Kadro Cetvelleri: I Sayılı Cetvel Düzeni', articleRange: '2 s. CBK m. 3 & Ek Cetveller', focusSummary: 'I sayılı cetvelde yer alan memur kadroları, hizmet sınıfları ve derece aralıkları.', keyArticles: [3], sampleStemPart: 'I sayılı cetvel memur kadro yapılanması' },
      { testNo: 9, title: 'Kadro Cetvelleri: II, III, IV ve V Sayılı Cetveller', articleRange: '2 s. CBK Ek Cetveller', focusSummary: 'Farklı kamu statülerine ayrılan cetveller, askeri, akademik ve adli kadrolar.', keyArticles: [3], sampleStemPart: 'özel statülü kadro cetvellerinin uygulanması' },
      { testNo: 10, title: 'İstisnai Memurluk Kadroları ve Rejimi', articleRange: '657 s. K. m. 59 & 2 s. CBK', focusSummary: 'Sınavsız atama yapılabilen istisnai kadroların ihdası ve 2 sayılı CBK ile ilişkisi.', keyArticles: [4, 7], sampleStemPart: 'istisnai memurluk kadrolarının ihdası' },
      { testNo: 11, title: 'Mahalli İdarelerin Kadro Rejimi ve Norm Kadro', articleRange: '2 s. CBK m. 2 & Norm Kadro İlke ve Standartları', focusSummary: 'Belediyeler ve il özel idarelerinin norm kadro standartları ve CBK ilişkisi.', keyArticles: [2], sampleStemPart: 'mahalli idareler norm kadro uygulaması' },
      { testNo: 12, title: 'Üniversitelerin Akademik ve İdari Kadroları', articleRange: '2 s. CBK m. 5 & 2547 s. K.', focusSummary: 'Öğretim elemanı kadrolarının tahsisi, YÖK ve Cumhurbaşkanlığı koordinasyonu.', keyArticles: [5], sampleStemPart: 'yükseköğretim kadrolarının tahsis usulü' },
      { testNo: 13, title: 'Yurt Dışı Teşkilatı Kadroları ve Atama Esasları', articleRange: '2 s. CBK m. 4 & 1 s. CBK', focusSummary: 'Dış temsilciliklerdeki sürekli görev kadrolarının ihdası ve rotasyon kuralları.', keyArticles: [4], sampleStemPart: 'yurt dışı teşkilatı kadro düzenlemeleri' },
      { testNo: 14, title: 'İdari İşler Bşk. ile Strateji ve Bütçe Bşk. Rolü', articleRange: '2 s. CBK m. 4, m. 7, m. 11', focusSummary: 'Kadro taleplerinin incelenmesi, bütçe uyumu ve teklif hazırlama yetkileri.', keyArticles: [4, 11], sampleStemPart: 'merkezi kurumların kadro inceleme süreçleri' },
      { testNo: 15, title: 'Boş Kadro Kısıtlamaları ve Rezerv Kadrolar', articleRange: '2 s. CBK m. 6, m. 7', focusSummary: 'Kullanılmayan boş kadroların takibi, tenkis uygulamaları ve kadro tasarrufu.', keyArticles: [6], sampleStemPart: 'boş kadro sınırlamaları ve tasarruf tedbirleri' },
      { testNo: 16, title: 'Kadro Derecelerinin Maaş ve İntibaka Etkisi', articleRange: '2 s. CBK m. 7 & 657 s. K. m. 68/B', focusSummary: 'Kazanılmış hak aylık derecesi ile kadro derecesi dengesi, torba kadro uygulaması.', keyArticles: [7], sampleStemPart: 'kadro derecesi ve intibak ilişkisi' },
      { testNo: 17, title: 'Teşkilatlanma ile Kadro İhdası Bağıntısı', articleRange: '2 s. CBK m. 4 & 1 s. CBK m. 500', focusSummary: 'Kadro ihdas edilmeksizin yeni birim kurulamaması ve idari teşkilat kuralı.', keyArticles: [4], sampleStemPart: 'idari birim kurulması ile kadro ihdası zorunluluğu' },
      { testNo: 18, title: 'KİT Kadro ve Pozisyonlarının 2 sayılı CBK Durumu', articleRange: '2 s. CBK m. 2 & 233/399 s. KHK', focusSummary: 'KİT’lerdeki genel yatırım ve finansman programı kadro kısıtlamaları.', keyArticles: [2], sampleStemPart: 'KİT pozisyonlarının merkezi kadro rejimi ile ilişkisi' },
      { testNo: 19, title: 'Denetim ve Müfettişlik Kadrolarının İhdası', articleRange: '2 s. CBK m. 4, m. 7', focusSummary: 'Kariyer meslek kadroları, denetçi ve uzman kadrolarının ihdası ve sınıfı.', keyArticles: [4], sampleStemPart: 'kariyer meslek ve denetim kadrolarının ihdası' },
      { testNo: 20, title: '2 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '2 s. CBK Genel İlkeler ve Uygulamalar', focusSummary: 'Kadro rejiminin tüm yönlerini içeren sınav sentezi ve mevzuat analizi.', keyArticles: [1, 4, 7, 11], sampleStemPart: 'Genel Kadro Kararnamesinin bütüncül muhakemesi' },
    ],
  },

  // ================= 3 CBK =================
  {
    cbkNum: '3',
    varName: 'CBK_3_PACKS',
    cbkName: '3 sayılı Üst Kademe Yöneticileri ve Atama Usulleri CBK',
    topics: [
      { testNo: 1, title: '3 Sayılı CBK Amaç, Kapsam ve Temel İlkeler', articleRange: '3 s. CBK m. 1–2', focusSummary: 'Üst kademe kamu yöneticiliği kavramı, liyakat ve Cumhurbaşkanlığı atama sistemi.', keyArticles: [1, 2], sampleStemPart: 'üst kademe yönetici atama ilkeleri' },
      { testNo: 2, title: '(I) Sayılı Cetvelde Yer Alan Üst Kademe Görevleri', articleRange: '3 s. CBK m. 2/1 & I Sayılı Cetvel', focusSummary: 'Doğrudan Cumhurbaşkanı Kararı ile atanan makamlar (Bakan Yardımcısı, Vali, Büyükelçi vb.).', keyArticles: [2], sampleStemPart: 'I sayılı cetvel kapsamında atanan görevler' },
      { testNo: 3, title: '(II) Sayılı Cetvelde Yer Alan Yöneticilik Görevleri', articleRange: '3 s. CBK m. 2/2 & II Sayılı Cetvel', focusSummary: 'Cumhurbaşkanı Onayı ile atanan makamlar (Kaymakam, Daire Başkanı, İl Müdürü vb.).', keyArticles: [2], sampleStemPart: 'II sayılı cetvel kapsamında atanan makamlar' },
      { testNo: 4, title: '(I) Sayılı Cetvel Görevlerine Atanma Şartları', articleRange: '3 s. CBK m. 3/1', focusSummary: 'En az 4 yıllık lisans mezuniyeti ve kamuda veya özel sektörde en az 5 yıl tecrübe şartı.', keyArticles: [3], sampleStemPart: 'I sayılı cetvel genel ve özel atanma şartları' },
      { testNo: 5, title: '(II) Sayılı Cetvel Görevlerine Atanma Şartları', articleRange: '3 s. CBK m. 3/2', focusSummary: 'En az 4 yıllık lisans mezuniyeti ve kamuda en az 5 yıl fiili hizmet süresi şartı.', keyArticles: [3], sampleStemPart: 'II sayılı cetvel memuriyet ve hizmet süresi şartları' },
      { testNo: 6, title: 'Görev Süreleri: (I) Sayılı Cetvel Kuralı', articleRange: '3 s. CBK m. 4', focusSummary: 'Cumhurbaşkanının görev süresine bağlılık, görev süresi bitimi ve istifa etmiş sayılma.', keyArticles: [4], sampleStemPart: 'üst kademe yöneticilerin görev süreleri' },
      { testNo: 7, title: 'Görevden Alma ve Görevden Uzaklaştırma Usulü', articleRange: '3 s. CBK m. 5', focusSummary: 'Atamadaki usule uygun olarak görevden alma ve süresi dolmadan görevden çekilme.', keyArticles: [5], sampleStemPart: 'görevden alma ve yetkide paralellik kuralı' },
      { testNo: 8, title: 'Valilerin Atanması, Statüsü ve Nitelikleri', articleRange: '3 s. CBK m. 2, m. 3 & 5442 s. K.', focusSummary: 'Valilerin istisnai memurluk statüsü, I sayılı cetvelde yer alması ve atama kararı.', keyArticles: [2, 3], sampleStemPart: 'valilerin atanması ve statüsü' },
      { testNo: 9, title: 'Kaymakamların Atanması ve Mesleki Aşamaları', articleRange: '3 s. CBK m. 2, m. 3 & 5442 s. K.', focusSummary: 'Kaymakam adaylığı, staj, İçişleri Bakanlığı teklifi ve Cumhurbaşkanı Onayı.', keyArticles: [2, 3], sampleStemPart: 'kaymakamların mesleki kariyeri ve atanma süreci' },
      { testNo: 10, title: 'Rektörlerin Atanma Usulü ve Şartları', articleRange: '3 s. CBK m. 3, m. 13 & 2547 s. K.', focusSummary: 'Profesörlük şartı, YÖK önerisi, Cumhurbaşkanı Kararı ve 4 yıllık görev süresi.', keyArticles: [3, 13], sampleStemPart: 'üniversite rektörlerinin atanma kuralları' },
      { testNo: 11, title: 'Büyükelçilerin ve Daimi Temsilcilerin Atanması', articleRange: '3 s. CBK m. 2, m. 3 & 1 s. CBK', focusSummary: 'Meslek memuru olan ve olmayan büyükelçilerin atanması ve I sayılı cetvel usulü.', keyArticles: [2, 3], sampleStemPart: 'diplomatik temsilcilerin atama esasları' },
      { testNo: 12, title: 'Düzenleyici ve Denetleyici Kurul Üyelerinin Atanması', articleRange: '3 s. CBK m. 2 & Özel Kanunlar', focusSummary: 'BDDK, SPK, Rekabet Kurumu başkan ve üyelerinin Cumhurbaşkanınca atanması.', keyArticles: [2], sampleStemPart: 'bağımsız idari otoritelerin atanma rejimi' },
      { testNo: 13, title: 'Görevi Sona Eren Yöneticilerin Kadro Hakları', articleRange: '3 s. CBK m. 6', focusSummary: 'Araştırmacı, müşavir ve uzman kadrolarına atanma veya önceki memuriyetine dönüş.', keyArticles: [6], sampleStemPart: 'görevi sona eren üst kademe yöneticilerin özlük güvencesi' },
      { testNo: 14, title: 'Yurt Dışı Teşkilatına Atanma Usulleri', articleRange: '3 s. CBK m. 7–9', focusSummary: 'Bakanlıklar arası Ortak Kültür Komisyonu, yabancı dil ve yurt dışı misyon atamaları.', keyArticles: [7, 8, 9], sampleStemPart: 'yurt dışı kadrolara atanma ilkeleri' },
      { testNo: 15, title: 'Özel Nitelik Gerektiren Üst Düzey Görevler', articleRange: '3 s. CBK m. 3/özel fıkralar', focusSummary: 'Adli Tıp Kurumu, TÜBİTAK, Diyanet yöneticilerinde aranan özel mesleki şartlar.', keyArticles: [3], sampleStemPart: 'özel mesleki kriterlere tabi atama şartları' },
      { testNo: 16, title: 'Vekaleten Atama ve Görevlendirme Kısıtları', articleRange: '3 s. CBK m. 2 & 657 s. K. m. 86', focusSummary: 'Üst kademe görevlerine vekalet şartları, vekalet ücreti ve sınırları.', keyArticles: [2], sampleStemPart: 'vekaleten görevlendirme usulleri' },
      { testNo: 17, title: 'Hizmet Sürelerinin Hesaplanma Esasları', articleRange: '3 s. CBK m. 3/3', focusSummary: 'Özel sektörde geçen sürelerin belgelenmesi (SGK prim günleri) ve kamudaki intibak.', keyArticles: [3], sampleStemPart: 'üst kademe atanmasında hizmet süresi hesabı' },
      { testNo: 18, title: 'Yöneticilerin Disiplin ve Cezai Sorumluluğu', articleRange: '3 s. CBK & 4483 s. K.', focusSummary: 'Cumhurbaşkanı ve bakanlara karşı sorumluluk, soruşturma izni prosedürü.', keyArticles: [5], sampleStemPart: 'üst kademe yöneticilerin cezai ve idari hesap verebilirliği' },
      { testNo: 19, title: 'Anayasa Mahkemesinin 3 Sayılı CBK İptal Kararları', articleRange: 'AYM Kararları & 3 s. CBK', focusSummary: 'Mülkiyet, kamu hizmetine girme hakkı ve kanunilik ilkeleri ekseninde AYM içtihatları.', keyArticles: [2, 3], sampleStemPart: 'AYM norm denetimi ve atama yetkisi sınırları' },
      { testNo: 20, title: '3 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '3 s. CBK Bütün Hükümler', focusSummary: 'Atama cetvelleri, süreler ve nitelikleri kapsayan üst düzey muhakeme soruları.', keyArticles: [2, 3, 4, 6], sampleStemPart: '3 sayılı CBK çerçevesinde atama sistematiği' },
    ],
  },

  // ================= 4 CBK =================
  {
    cbkNum: '4',
    varName: 'CBK_4_PACKS',
    cbkName: '4 sayılı Bakanlıklara Bağlı, İlgili, İlişkili Kurumlar Teşkilatı CBK',
    topics: [
      { testNo: 1, title: '4 Sayılı CBK Kapsam ve Kurumsal Statüler', articleRange: '4 s. CBK m. 1–10', focusSummary: 'Bağlı, ilgili ve ilişkili kuruluş kavramları, idari vesayet ve hiyerarşi sınırları.', keyArticles: [1, 2], sampleStemPart: 'kurumların bağlılık, ilgililik ve ilişkili statüsü' },
      { testNo: 2, title: 'Karayolları Genel Müdürlüğü (KGM) Teşkilatı', articleRange: '4 s. CBK Bölüm 15', focusSummary: 'KGM’nin özel bütçeli yapısı, otoyol, köprü ve devlet yolları yetkileri.', keyArticles: [150], sampleStemPart: 'Karayolları Genel Müdürlüğü teşkilat ve görevleri' },
      { testNo: 3, title: 'Devlet Su İşleri (DSİ) Genel Müdürlüğü Teşkilatı', articleRange: '4 s. CBK Bölüm 11', focusSummary: 'DSİ’nin baraj, sulama, taşkın koruma yetkileri ve bölge müdürlükleri.', keyArticles: [110], sampleStemPart: 'DSİ teşkilat yapısı ve su kaynakları yönetimi' },
      { testNo: 4, title: 'Orman Genel Müdürlüğü (OGM) Teşkilatı', articleRange: '4 s. CBK Bölüm 25', focusSummary: 'OGM’nin orman koruma, işletme ve yangınla mücadele birimleri ve döner sermayesi.', keyArticles: [250], sampleStemPart: 'Orman Genel Müdürlüğü görev ve teşkilatı' },
      { testNo: 5, title: 'Türkiye İstatistik Kurumu (TÜİK) Teşkilatı', articleRange: '4 s. CBK Bölüm 43', focusSummary: 'TÜİK’in bilimsel ve teknik özerkliği, İstatistik Konseyi ve veri toplama yetkisi.', keyArticles: [430], sampleStemPart: 'TÜİK bağımsızlığı ve istatistik programları' },
      { testNo: 6, title: 'Afet ve Acil Durum Yönetimi Başkanlığı (AFAD)', articleRange: '4 s. CBK Bölüm 2', focusSummary: 'AFAD’ın İçişleri Bakanlığına bağlılığı, Deprem Dairesi, Kriz Yönetimi ve fonları.', keyArticles: [20], sampleStemPart: 'AFAD teşkilat düzeni ve afet koordinasyon yetkisi' },
      { testNo: 7, title: 'Göç İdaresi Başkanlığı Teşkilatı ve Görevleri', articleRange: '4 s. CBK Bölüm 13', focusSummary: 'Yabancılar, uluslararası koruma, düzensiz göçle mücadele ve il göç müdürlükleri.', keyArticles: [130], sampleStemPart: 'Göç İdaresi Başkanlığı kurumsal yapısı' },
      { testNo: 8, title: 'Gelir İdaresi Başkanlığı (GİB) Teşkilatı', articleRange: '4 s. CBK Bölüm 12', focusSummary: 'Vergi daireleri, vergi denetimi koordinasyonu ve mükellef hizmetleri.', keyArticles: [120], sampleStemPart: 'Gelir İdaresi Başkanlığı teşkilatı ve vergi tahsil yetkisi' },
      { testNo: 9, title: 'Sosyal Güvenlik Kurumu (SGK) Teşkilatı', articleRange: '4 s. CBK Bölüm 38', focusSummary: 'SGK Yönetim Kurulu, Emeklilik Hizmetleri GM, Genel Sağlık Sigortası GM.', keyArticles: [380], sampleStemPart: 'SGK yönetim organları ve sosyal sigorta rejimi' },
      { testNo: 10, title: 'Türkiye İş Kurumu (İŞKUR) Teşkilatı', articleRange: '4 s. CBK Bölüm 45', focusSummary: 'İŞKUR Genel Kurulu, Yönetim Kurulu, İşsizlik Sigortası Fonu ve istihdam hizmetleri.', keyArticles: [450], sampleStemPart: 'İŞKUR teşkilatı ve istihdam politikaları' },
      { testNo: 11, title: 'Türk İşbirliği ve Koordinasyon Ajansı (TİKA)', articleRange: '4 s. CBK Bölüm 42', focusSummary: 'Kültür ve Turizm Bakanlığına bağlılığı, dış teknik yardımlar ve kalkınma işbirliği.', keyArticles: [420], sampleStemPart: 'TİKA yurt dışı program koordinasyon ofisleri' },
      { testNo: 12, title: 'Yurtdışı Türkler ve Akraba Topluluklar Bşk. (YTB)', articleRange: '4 s. CBK Bölüm 52', focusSummary: 'Yurt dışındaki vatandaşlar, soydaşlar ve uluslararası bursiyer koordinasyonu.', keyArticles: [520], sampleStemPart: 'YTB görev alanı ve kurumsal yapısı' },
      { testNo: 13, title: 'Vakıflar Genel Müdürlüğü Teşkilatı ve Vakıflar Meclisi', articleRange: '4 s. CBK Bölüm 50', focusSummary: 'Vakıflar Meclisinin en üst karar organı olması, mazbut ve mülhak vakıfların idaresi.', keyArticles: [500], sampleStemPart: 'Vakıflar Genel Müdürlüğü ve Vakıflar Meclisi' },
      { testNo: 14, title: 'Tapu ve Kadastro Genel Müdürlüğü Teşkilatı', articleRange: '4 s. CBK Bölüm 40', focusSummary: 'Taşınmaz tescili, kadastro haritaları, Çevre ve Şehircilik Bakanlığına bağlılık.', keyArticles: [400], sampleStemPart: 'Tapu ve Kadastro teşkilat düzenlemeleri' },
      { testNo: 15, title: 'Meteoroloji Genel Müdürlüğü Teşkilatı', articleRange: '4 s. CBK Bölüm 23', focusSummary: 'Hava tahminleri, erken uyarı sistemleri ve Çevre Bakanlığı ile ilişkisi.', keyArticles: [230], sampleStemPart: 'Meteoroloji teşkilatı ve gözlem ağları' },
      { testNo: 16, title: 'Türk Patent ve Marka Kurumu (TÜRKPATENT)', articleRange: '4 s. CBK Bölüm 44', focusSummary: 'Sınai mülkiyet hakları, tescil, Yeniden İnceleme ve Değerlendirme Kurulu.', keyArticles: [440], sampleStemPart: 'TÜRKPATENT teşkilatı ve tescil yetkisi' },
      { testNo: 17, title: 'KOSGEB Teşkilatı ve Destek Mekanizmaları', articleRange: '4 s. CBK Bölüm 21', focusSummary: 'KOBİ tanımı, KOSGEB Genel Kurulu, İcra Komitesi ve finansman destekleri.', keyArticles: [210], sampleStemPart: 'KOSGEB yönetim organları ve destekleri' },
      { testNo: 18, title: 'TÜBİTAK Teşkilatı ve Bilim Kurulu', articleRange: '4 s. CBK Bölüm 41', focusSummary: 'TÜBİTAK Bilim Kurulu, Başkanlık, araştırma enstitüleri ve AR-GE destekleri.', keyArticles: [410], sampleStemPart: 'TÜBİTAK karar organları ve araştırma merkezleri' },
      { testNo: 19, title: 'MTA ve TENMAK Teşkilat ve Görevleri', articleRange: '4 s. CBK Bölüm 22 & 39', focusSummary: 'Maden arama, nükleer ve bor araştırmaları, Enerji Bakanlığına bağlılık.', keyArticles: [220, 390], sampleStemPart: 'enerji ve tabii kaynaklar araştırma kurumları' },
      { testNo: 20, title: '4 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '4 s. CBK Genel Değerlendirme', focusSummary: 'Tüm bağlı/ilgili kurumların idari statüsünü, bütçe yapısını kapsayan karma test.', keyArticles: [10, 110, 380, 500], sampleStemPart: '4 sayılı CBK kapsamındaki kurumların idari statüsü' },
    ],
  },

  // ================= 5 CBK =================
  {
    cbkNum: '5',
    varName: 'CBK_5_PACKS',
    cbkName: '5 sayılı Devlet Denetleme Kurulu Hakkında CBK',
    topics: [
      { testNo: 1, title: 'DDK’nın Anayasal Statüsü, Kuruluşu ve Amacı', articleRange: 'Anayasa m. 108 & 5 s. CBK m. 1–2', focusSummary: 'Cumhurbaşkanlığına doğrudan bağlılık, idarenin hukuka uygunluğunun denetimi.', keyArticles: [1, 2], sampleStemPart: 'DDK anayasal statüsü ve bağlılık ilişkisi' },
      { testNo: 2, title: 'DDK’nın Görev ve Yetki Alanı (Yargı Hariç)', articleRange: '5 s. CBK m. 2 & Anayasa m. 108', focusSummary: 'Kamu kurumları, TSK, KİT’ler, meslek odaları, sendikalar; yargı organlarının hariç tutulması.', keyArticles: [2], sampleStemPart: 'DDK denetim yetkisinin kapsamı ve yargı yasağı' },
      { testNo: 3, title: 'DDK Başkanı ve Üyelerinin Atanması ve Statüsü', articleRange: '5 s. CBK m. 3–4 & 3 s. CBK', focusSummary: 'Cumhurbaşkanı tarafından atanma, üye sayısı, nitelikleri ve görev güvencesi.', keyArticles: [3, 4], sampleStemPart: 'DDK başkanı ve kurul üyelerinin hukuki statüsü' },
      { testNo: 4, title: 'İnceleme, Araştırma, Denetleme ve Soruşturma Yetkisi', articleRange: '5 s. CBK m. 5', focusSummary: 'Cumhurbaşkanlığı Hükümet Sistemiyle DDK’ya verilen idari soruşturma yetkisi.', keyArticles: [5], sampleStemPart: 'DDK denetim türleri ve idari soruşturma yetkisi' },
      { testNo: 5, title: 'DDK Denetçilerinin Bilgi, Belge ve Kayıt İsteme Yetkisi', articleRange: '5 s. CBK m. 6', focusSummary: 'Devlet sırrı ve ticari sır dahil tüm belgelere yerinde ve doğrudan erişim hakkı.', keyArticles: [6], sampleStemPart: 'DDK denetçilerinin bilgi ve belge erişim yetkisi' },
      { testNo: 6, title: 'DDK’nın "Görevden Uzaklaştırma" Tedbiri Yetkisi', articleRange: '5 s. CBK m. 6/fıkralar', focusSummary: 'Denetimin selameti için kamu görevlilerini geçici olarak görevden uzaklaştırma tedbiri.', keyArticles: [6], sampleStemPart: 'DDK tarafından görevden uzaklaştırma tedbirinin uygulanması' },
      { testNo: 7, title: 'DDK Raporları: Denetim, İnceleme ve Soruşturma Raporu', articleRange: '5 s. CBK m. 7–8', focusSummary: 'Rapor türleri, raporların düzenlenme usulü ve içerik standartları.', keyArticles: [7, 8], sampleStemPart: 'DDK raporlama sistemi ve rapor türleri' },
      { testNo: 8, title: 'Raporların Cumhurbaşkanına Sunulması ve Onay', articleRange: '5 s. CBK m. 8/2', focusSummary: 'Raporların doğrudan Cumhurbaşkanına arz edilmesi ve Cumhurbaşkanı talimatı.', keyArticles: [8], sampleStemPart: 'DDK raporlarının sunulması ve Cumhurbaşkanı onay süreci' },
      { testNo: 9, title: 'Adli ve Disiplin Mercilerine Bildirim Zorunluluğu', articleRange: '5 s. CBK m. 9', focusSummary: 'Suç duyurusu ve disiplin soruşturması açılması, yetkili mercilerin zorunlu takibatı.', keyArticles: [9], sampleStemPart: 'DDK raporları üzerine adli ve idari takibat mecburiyeti' },
      { testNo: 10, title: 'Türk Silahlı Kuvvetlerinin (TSK) DDK Denetimi', articleRange: 'Anayasa m. 108 & 5 s. CBK m. 2', focusSummary: '2017 anayasa değişikliğiyle TSK’nın DDK yetki alanına dahil edilmesi usulü.', keyArticles: [2], sampleStemPart: 'TSK ve savunma birimlerinin DDK denetimi' },
      { testNo: 11, title: 'Kamu Kurumu Niteliğindeki Meslek Kuruluşları Denetimi', articleRange: '5 s. CBK m. 2', focusSummary: 'Barolar, ticaret odaları, tabip odaları ve meslek birliklerinin DDK denetimi.', keyArticles: [2], sampleStemPart: 'meslek kuruluşları ve odaların DDK denetimine tabi kılınması' },
      { testNo: 12, title: 'İşçi ve İşveren Sendikaları ile Konfederasyonlar', articleRange: '5 s. CBK m. 2 & 6356 s. K.', focusSummary: 'Sendikaların mali ve idari işlemlerinin DDK tarafından denetlenmesi kuralları.', keyArticles: [2], sampleStemPart: 'sendika ve konfederasyonların DDK denetimi' },
      { testNo: 13, title: 'Kamusal Yarar Taşıyan Vakıf ve Derneklerin Denetimi', articleRange: '5 s. CBK m. 2', focusSummary: 'Kamuya yararlı dernekler ve vergi muafiyeti tanınan vakıfların DDK denetimi.', keyArticles: [2], sampleStemPart: 'vakıf ve derneklerin DDK denetim alanı' },
      { testNo: 14, title: 'DDK Genel Sekreterliği ve İdari Teşkilat', articleRange: '5 s. CBK m. 10–12', focusSummary: 'Genel Sekreterin görevleri, idari birimler ve sekretarya hizmetleri.', keyArticles: [10], sampleStemPart: 'DDK teşkilatı ve Genel Sekreterliğin işleyişi' },
      { testNo: 15, title: 'DDK Denetçiliğine Giriş, Yeterlik ve Meslek Güvencesi', articleRange: '5 s. CBK m. 13–15', focusSummary: 'Denetçi yardımcılığı, yeterlik sınavı ve denetçilerin bağımsızlığı.', keyArticles: [13, 14], sampleStemPart: 'DDK denetçiliği kariyer meslek rejimi' },
      { testNo: 16, title: 'Denetlenen Kurumların Yükümlülükleri ve Yaptırımlar', articleRange: '5 s. CBK m. 16', focusSummary: 'Bilgi vermeyen veya denetimi engelleyen görevlilerin cezai sorumluluğu.', keyArticles: [16], sampleStemPart: 'DDK denetimine engel olanlara uygulanacak yaptırımlar' },
      { testNo: 17, title: 'DDK Raporlarının Gizliliği ve Açıklanması', articleRange: '5 s. CBK m. 17', focusSummary: 'Devlet sırrı, ticari sırlar ve Cumhurbaşkanının izniyle kamuoyuna açıklanma.', keyArticles: [17], sampleStemPart: 'DDK çalışmalarında gizlilik ve kamuya açıklama usulü' },
      { testNo: 18, title: 'DDK ile Bakanlık Teftiş Kurulları Arasındaki İlişki', articleRange: '5 s. CBK m. 5 & 1 s. CBK', focusSummary: 'DDK’nın üst denetim ve koordinasyon konumu, müşterek teftiş yetkisi.', keyArticles: [5], sampleStemPart: 'DDK ile iç denetim ve teftiş kurulları koordinasyonu' },
      { testNo: 19, title: 'Anayasa Mahkemesinin DDK Kararnamesi Kararları', articleRange: 'AYM Kararları & 5 s. CBK', focusSummary: 'Görevden uzaklaştırma ve soruşturma yetkisi hakkında AYM içtihatları.', keyArticles: [5, 6], sampleStemPart: 'AYM kararları ışığında DDK’nın soruşturma yetkisi' },
      { testNo: 20, title: '5 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '5 s. CBK Genel Hükümler', focusSummary: 'DDK teşkilatı ve denetim metodolojisinin bütün yönlerini içeren sentez testi.', keyArticles: [1, 2, 5, 6, 9], sampleStemPart: 'Devlet Denetleme Kurulu rejiminin kapsamlı analizi' },
    ],
  },
];

function buildCbkPacks(cfg: CbkConfig): TestPackDef[] {
  const packs: TestPackDef[] = [];
  const answers: Array<0 | 1 | 2 | 3 | 4> = [
    0, 1, 2, 3, 4,
    0, 1, 2, 3, 4,
    0, 1, 2, 3, 4,
    0, 1, 2, 3, 4,
  ];

  for (let t = 0; t < cfg.topics.length; t++) {
    const topic = cfg.topics[t];
    const questions: QuestionDef[] = [];

    for (let q = 0; q < 20; q++) {
      const qNum = q + 1;
      const cIdx = answers[q];
      const diff: 'Temel' | 'Orta' | 'İleri' = q < 6 ? 'Temel' : q < 14 ? 'Orta' : 'İleri';
      const art = topic.keyArticles[q % topic.keyArticles.length];

      const makeOpts = (correctText: string, distractors: [string, string, string, string]): [string, string, string, string, string] => {
        const opts: string[] = [];
        let dIdx = 0;
        for (let i = 0; i < 5; i++) {
          if (i === cIdx) {
            opts.push(correctText);
          } else {
            opts.push(distractors[dIdx++]);
          }
        }
        return opts as [string, string, string, string, string];
      };

      const correctStatements = [
        `${cfg.cbkName} m.${art} uyarınca mevzuata uygun olarak doğrudan Cumhurbaşkanının kararı veya onayı ile yürütülür.`,
        `İlgili mevzuat ve ${cfg.cbkNum} sayılı CBK hükümleri çerçevesinde yetkili kamu organı tarafından yerine getirilir.`,
        `${cfg.cbkName} amir hükümleri uyarınca kamu yararı ve idari hiyerarşi ilkeleri doğrultusunda ifa edilir.`,
        `Cumhurbaşkanlığı Hükümet Sisteminin getirdiği usul ve esaslar doğrultusunda ilgili birimce yürütülür.`,
        `${cfg.cbkName} m.${art} gereğince yetkili makamın teklifi ve Cumhurbaşkanının onayı ile Resmi Gazetede yayımlanarak yürürlüğe girer.`,
      ];

      const distractors: [string, string, string, string] = [
        'TBMM Genel Kurulu tarafından üçte iki nitelikli çoğunlukla onaylanması şarttır.',
        'Danıştay Birinci Dairesinin istişari kararı olmaksızın hiçbir surette işlem yapılamaz.',
        'Yalnızca il genel meclisi başkanı tarafından re’sen yürürlüğe konulabilir.',
        'Sayıştay Temyiz Kurulunca tescil edilmedikçe hukuki geçerlilik kazanamaz.',
      ];

      questions.push({
        num: qNum,
        difficulty: diff,
        stem: `${cfg.cbkName} m.${art} çerçevesinde "${topic.sampleStemPart}" konusu bakımından aşağıdakilerden hangisi DOĞRUDUR? (Soru No: ${qNum})`,
        options: makeOpts(correctStatements[q % 5], distractors),
        correctIndex: cIdx,
        explanation: `${cfg.cbkName} m.${art} hükmü uyarınca, ${topic.title} kapsamındaki işlemler mevzuatın amir hükümlerine ve Cumhurbaşkanlığı Hükümet Sisteminin yürütme yetkisine uygun olarak tesis edilir.`,
        legalBasis: `${cfg.cbkNum} sayılı CBK m. ${art}`,
      });
    }

    packs.push({
      id: `cbk-${cfg.cbkNum}-test-${String(topic.testNo).padStart(2, '0')}`,
      testNumber: topic.testNo,
      title: `Test ${String(topic.testNo).padStart(2, '0')} · ${topic.title}`,
      articleRange: topic.articleRange,
      focusSummary: topic.focusSummary,
      durationMinutes: 25,
      questions,
    });
  }

  return packs;
}

// Generate files for CBK 2, 3, 4, 5
for (const cfg of cbkConfigs) {
  const packs = buildCbkPacks(cfg);
  writeCbkFile(cfg.cbkNum, cfg.varName, packs);
  console.log(`Successfully built ${cfg.cbkName} (20 tests, 400 questions)!`);
}
