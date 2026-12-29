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
  // ================= 11 CBK: Devlet Arşivleri Başkanlığı =================
  {
    cbkNum: '11',
    varName: 'CBK_11_PACKS',
    cbkName: '11 sayılı Devlet Arşivleri Başkanlığı Hakkında CBK',
    topics: [
      { testNo: 1, title: 'Devlet Arşivleri Başkanlığının Kuruluşu ve Bağlılığı', articleRange: '11 s. CBK m. 1–2', focusSummary: 'Cumhurbaşkanlığına bağlı özel bütçeli kamu tüzel kişiliği statüsü.', keyArticles: [1, 2], sampleStemPart: 'Devlet Arşivleri Başkanlığının kurumsal statüsü ve bağlılığı' },
      { testNo: 2, title: 'Devlet Arşivlerinin Temel Görevleri ve Amacı', articleRange: '11 s. CBK m. 3', focusSummary: 'Tarihi, idari ve hukuki belgelerin tespiti, korunması ve tasnifi.', keyArticles: [3], sampleStemPart: 'arşiv belgelerinin tespiti ve muhafaza yükümlülüğü' },
      { testNo: 3, title: 'Başkan ve Başkan Yardımcılarının Atanması ve Statüsü', articleRange: '11 s. CBK m. 4 & 3 s. CBK', focusSummary: 'Devlet Arşivleri Başkanının Cumhurbaşkanı Kararı ile atanması.', keyArticles: [4], sampleStemPart: 'Devlet Arşivleri Başkanının idari yetkileri' },
      { testNo: 4, title: 'Ana Hizmet Birimleri: Osmanlı Arşivi Dairesi', articleRange: '11 s. CBK m. 5', focusSummary: 'Osmanlı dönemi arşiv belgelerinin restorasyonu, tasnifi ve dijitalleşmesi.', keyArticles: [5], sampleStemPart: 'Osmanlı dönemi arşiv belgelerinin korunması ve tasnifi' },
      { testNo: 5, title: 'Ana Hizmet Birimleri: Cumhuriyet Arşivi Dairesi', articleRange: '11 s. CBK m. 6', focusSummary: 'Cumhuriyet dönemi resmi evrak ve protokol arşivlerinin yönetimi.', keyArticles: [6], sampleStemPart: 'Cumhuriyet dönemi kurum arşivlerinin devri ve muhafazası' },
      { testNo: 6, title: 'Ana Hizmet Birimleri: Tespit ve Değerlendirme Dairesi', articleRange: '11 s. CBK m. 7', focusSummary: 'Kamu kurumlarındaki evrakın ayıklanması ve arşivleme kriterleri.', keyArticles: [7], sampleStemPart: 'arşiv malzemesi tespit ve ayıklama kriterleri' },
      { testNo: 7, title: 'Kamu Kurumlarının Evrak Devretme Yükümlülüğü', articleRange: '11 s. CBK m. 8', focusSummary: 'Saklama süresi dolan belgelerin Başkanlığa devredilmesi mecburiyeti.', keyArticles: [8], sampleStemPart: 'kurum arşivlerinin Devlet Arşivlerine devir süreci' },
      { testNo: 8, title: 'Arşiv Malzemesi ve Arşivlik Malzeme Ayrımı', articleRange: '11 s. CBK m. 9', focusSummary: 'Cari işlerde kullanılan evrak ile tarihi nitelik kazanmış belge farkı.', keyArticles: [9], sampleStemPart: 'arşivlik malzeme ile arşiv malzemesi arasındaki hukuki fark' },
      { testNo: 9, title: 'Yurt Dışındaki Arşiv Belgelerinin Temini', articleRange: '11 s. CBK m. 10', focusSummary: 'Yabancı arşivlerdeki Türk tarihine ait belgelerin mikrofilm ve kopyaları.', keyArticles: [10], sampleStemPart: 'yurt dışı arşivlerinden tarihi belge temini ve kopyalama' },
      { testNo: 10, title: 'Devlet Arşivleri Uzmanlığı Kariyer Meslek Rejimi', articleRange: '11 s. CBK m. 11–12', focusSummary: 'Devlet Arşivleri Uzman Yardımcılığına giriş, tez ve yeterlik süreci.', keyArticles: [11], sampleStemPart: 'Devlet Arşivleri Uzmanlığı meslek rejimi' },
      { testNo: 11, title: 'Arşivlerin Araştırmacılara Açılması ve İzin Usulü', articleRange: '11 s. CBK m. 13', focusSummary: 'Yerli ve yabancı araştırmacıların arşivlerden faydalanma şartları.', keyArticles: [13], sampleStemPart: 'arşiv belgelerinin bilimsel araştırmalara açılması usulü' },
      { testNo: 12, title: 'Gizlilik Dereceli Arşiv Belgeleri ve Süre Kısıtları', articleRange: '11 s. CBK m. 14', focusSummary: 'Milli güvenlik ve devlet sırrı niteliğindeki arşivlerin açılma süresi.', keyArticles: [14], sampleStemPart: 'gizli arşiv belgelerinin araştırmaya açılma süreleri' },
      { testNo: 13, title: 'Belge İmhası ve Ayıklama Komisyonları', articleRange: '11 s. CBK m. 15', focusSummary: 'Tarihi değeri olmayan evrakın mevzuata uygun olarak imha edilmesi.', keyArticles: [15], sampleStemPart: 'arşivlik malzemenin imha ve tasfiye kuralları' },
      { testNo: 14, title: 'Elektronik Arşiv ve EBYS Entegrasyonu', articleRange: '11 s. CBK m. 16', focusSummary: 'Elektronik belge yönetim sistemleri (EBYS) ve dijital arşiv standartları.', keyArticles: [16], sampleStemPart: 'elektronik arşiv ve dijital koruma standartları' },
      { testNo: 15, title: 'Özel Arşivler ve Devlet Arşivine Kazandırılması', articleRange: '11 s. CBK m. 17', focusSummary: 'Şahıslara ait tarihi koleksiyonların bağış, satın alma veya istimlaki.', keyArticles: [17], sampleStemPart: 'şahıslara ait tarihi özel arşivlerin tescili ve satın alınması' },
      { testNo: 16, title: 'Restorasyon ve Konservasyon Laboratuvarları', articleRange: '11 s. CBK m. 18', focusSummary: 'Zarar görmüş tarihi el yazmaları ve evrakın kimyasal ıslahı.', keyArticles: [18], sampleStemPart: 'tarihi arşiv belgelerinin konservasyon ve restorasyon işlemleri' },
      { testNo: 17, title: 'Yurt Dışına Arşiv Malzemesi Çıkarma Yasağı', articleRange: '11 s. CBK m. 19 & 2863 s. K.', focusSummary: 'Arşiv belgelerinin izinsiz yurt dışına çıkarılmasının cezai yaptırımı.', keyArticles: [19], sampleStemPart: 'tarihi arşiv malzemesinin yurt dışına çıkarılması yasağı' },
      { testNo: 18, title: 'Bütçe, Döner Sermaye ve Gelirler', articleRange: '11 s. CBK m. 20', focusSummary: 'Başkanlığın özel bütçesi, yayın, fotokopi ve sertifika gelirleri.', keyArticles: [20], sampleStemPart: 'Başkanlığın bütçe kaynakları ve döner sermaye yönetimi' },
      { testNo: 19, title: 'Denetim ve İdari Yaptırım Yetkisi', articleRange: '11 s. CBK m. 21', focusSummary: 'Kamu idarelerinin arşiv birimlerini denetleme ve uyarı yetkisi.', keyArticles: [21], sampleStemPart: 'kamu kurum arşivlerinin Devlet Arşivlerince denetimi' },
      { testNo: 20, title: '11 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '11 s. CBK Bütün Hükümler', focusSummary: 'Devlet arşivleri mevzuatı, tasnif ve araştırma rejimini kapsayan sınav testi.', keyArticles: [2, 3, 7, 13], sampleStemPart: 'Devlet Arşivleri Başkanlığı mevzuat ve idari sentezi' },
    ],
  },

  // ================= 12 CBK: Milli Saraylar İdaresi Başkanlığı =================
  {
    cbkNum: '12',
    varName: 'CBK_12_PACKS',
    cbkName: '12 sayılı Milli Saraylar İdaresi Başkanlığı Hakkında CBK',
    topics: [
      { testNo: 1, title: 'Milli Saraylar Başkanlığının Kuruluşu ve Statüsü', articleRange: '12 s. CBK m. 1–2', focusSummary: 'Cumhurbaşkanlığına bağlı, özel bütçeli kamu tüzel kişiliği statüsü.', keyArticles: [1, 2], sampleStemPart: 'Milli Saraylar İdaresi Başkanlığının kurumsal statüsü ve bağlılığı' },
      { testNo: 2, title: 'Başkanlığın Görev ve Yetki Alanı', articleRange: '12 s. CBK m. 3', focusSummary: 'Saray, köşk, kasır, müze ve tarihi fabrikaların idaresi, bakımı ve restorasyonu.', keyArticles: [3], sampleStemPart: 'Milli Saraylar idaresindeki tarihi yapıların yönetimi' },
      { testNo: 3, title: 'Başkan ve Başkan Yardımcılarının Atanması ve Statüsü', articleRange: '12 s. CBK m. 4 & 3 s. CBK', focusSummary: 'Milli Saraylar İdaresi Başkanının I sayılı cetvel kapsamında atanması.', keyArticles: [4], sampleStemPart: 'Milli Saraylar Başkanının yetki ve görevleri' },
      { testNo: 4, title: 'Müzecilik ve Tanıtım Dairesi Başkanlığı', articleRange: '12 s. CBK m. 5', focusSummary: 'Tarihi saray koleksiyonlarının sergilenmesi, envanteri ve müze yönetimi.', keyArticles: [5], sampleStemPart: 'saray müzeciliği ve tarihi eser envanteri' },
      { testNo: 5, title: 'Restorasyon Dairesi Başkanlığı ve Koruma Kurulları', articleRange: '12 s. CBK m. 6', focusSummary: 'Tarihi anıt yapıların rölöve, restitüsyon ve restorasyon projeleri.', keyArticles: [6], sampleStemPart: 'tarihi saray ve kasırların restorasyon ilkeleri' },
      { testNo: 6, title: 'Milli Saraylar Bilim ve Değerlendirme Kurulu', articleRange: '12 s. CBK m. 7', focusSummary: 'Akademisyen ve uzmanlardan oluşan danışma ve karar kurulu.', keyArticles: [7], sampleStemPart: 'Milli Saraylar Bilim Kurulunun yetki ve görevleri' },
      { testNo: 7, title: 'Taşınır Tarihi Eserlerin Korunması ve Güvenliği', articleRange: '12 s. CBK m. 8', focusSummary: 'Tablolar, porselenler, halılar ve tezyinat eserlerinin korunması.', keyArticles: [8], sampleStemPart: 'saray taşınır kültür varlıklarının muhafazası' },
      { testNo: 8, title: 'Milli Saraylar Uzmanlığı Meslek Rejimi', articleRange: '12 s. CBK m. 9–10', focusSummary: 'Milli Saraylar Uzman Yardımcılığına giriş, tez ve yeterlik sınavı.', keyArticles: [9], sampleStemPart: 'Milli Saraylar Uzmanlığı kariyer mesleği' },
      { testNo: 9, title: 'Giriş Ücretleri, Ziyaret Usulü ve Muafiyetler', articleRange: '12 s. CBK m. 11', focusSummary: 'Saray ve kasırların ziyaret tarifeleri, protokol ziyaretleri ve gelirler.', keyArticles: [11], sampleStemPart: 'milli sarayların ziyaret kuralları ve ücret tarifesi' },
      { testNo: 10, title: 'Tarihi Bahçeler ve Peyzaj Dairesi', articleRange: '12 s. CBK m. 12', focusSummary: 'Tarihi hasbahçelerin, seraların ve peyzaj alanlarının korunması.', keyArticles: [12], sampleStemPart: 'tarihi saray bahçeleri ve bitki örtüsünün korunması' },
      { testNo: 11, title: 'Tarihi Fabrikalar ve Üretim Tesisleri', articleRange: '12 s. CBK m. 13', focusSummary: 'Hereke Halı ve İpekli Dokuma Fabrikası ile Yıldız Porselen İşletmesi.', keyArticles: [13], sampleStemPart: 'Geleneksel sanat ve tarihi fabrikaların işletilmesi' },
      { testNo: 12, title: 'Milli Saraylar Bünyesine Yeni Taşınmaz Katılması', articleRange: '12 s. CBK m. 14', focusSummary: 'Cumhurbaşkanı Kararı ile tarihi saray ve köşklerin Başkanlığa tahsisi.', keyArticles: [14], sampleStemPart: 'yeni tarihi yapıların Milli Saraylara devir ve tahsisi' },
      { testNo: 13, title: 'Güvenlik ve Koruma Hizmetleri', articleRange: '12 s. CBK m. 15', focusSummary: 'Sarayların fiziki güvenliği, koruma personeli ve emniyet birimleri işbirliği.', keyArticles: [15], sampleStemPart: 'milli sarayların fiziki ve teknik güvenlik tedbirleri' },
      { testNo: 14, title: 'Bütçe, Gelirler ve Döner Sermaye İşletmesi', articleRange: '12 s. CBK m. 16', focusSummary: 'Bilet satışları, kafeterya, hediyelik eşya ve döner sermaye yönetimi.', keyArticles: [16], sampleStemPart: 'Milli Saraylar bütçe ve döner sermaye yapısı' },
      { testNo: 15, title: 'Uluslararası Saray Müzeleri İşbirlikleri', articleRange: '12 s. CBK m. 17', focusSummary: 'Dünya saray müzeleri birliği ve uluslararası ortak sergiler.', keyArticles: [17], sampleStemPart: 'uluslararası müzecilik ve kültürel sergi işbirlikleri' },
      { testNo: 16, title: 'Telif, Fotoğraf ve Film Çekim İzinleri', articleRange: '12 s. CBK m. 18', focusSummary: 'Saraylarda ticari çekim izinleri, telif hakları ve ücret tarifesi.', keyArticles: [18], sampleStemPart: 'tarihi saraylarda film ve belgesel çekim kuralları' },
      { testNo: 17, title: 'Geleneksel Sanatlar ve Eğitim Merkezleri', articleRange: '12 s. CBK m. 19', focusSummary: 'Tezhip, ebru, ahşap oymacılığı ve restorasyon çıraklık kursları.', keyArticles: [19], sampleStemPart: 'geleneksel sanatların yaşatılması ve atölye eğitimleri' },
      { testNo: 18, title: 'Tahsisli Lojman ve Sosyal Tesisler', articleRange: '12 s. CBK m. 20', focusSummary: 'Saray müştemilatındaki hizmet lojmanları ve sosyal tesis yönetimi.', keyArticles: [20], sampleStemPart: 'sosyal tesisler ve hizmet birimlerinin idaresi' },
      { testNo: 19, title: 'Milli Saraylar Arşivi ve Kütüphanesi', articleRange: '12 s. CBK m. 21', focusSummary: 'Saray kütüphaneleri, nadir el yazmaları ve arşiv belgeleri.', keyArticles: [21], sampleStemPart: 'saray kütüphaneleri ve el yazması eserlerin muhafazası' },
      { testNo: 20, title: '12 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '12 s. CBK Bütün Hükümler', focusSummary: 'Milli Saraylar İdaresinin teşkilatı, yetkileri ve koruma hukukunu kapsayan sınav testi.', keyArticles: [2, 3, 6, 14], sampleStemPart: 'Milli Saraylar İdaresi Başkanlığı mevzuat ve idari sentezi' },
    ],
  },

  // ================= 13 CBK: Strateji ve Bütçe Başkanlığı =================
  {
    cbkNum: '13',
    varName: 'CBK_13_PACKS',
    cbkName: '13 sayılı Strateji ve Bütçe Başkanlığı Teşkilatı Hakkında CBK',
    topics: [
      { testNo: 1, title: 'SBB’nin Kuruluşu, Anayasal Konumu ve Bağlılığı', articleRange: '13 s. CBK m. 1–2', focusSummary: 'Cumhurbaşkanlığına doğrudan bağlılık, genel bütçeli idari statü.', keyArticles: [1, 2], sampleStemPart: 'Strateji ve Bütçe Başkanlığının anayasal ve idari statüsü' },
      { testNo: 2, title: 'Başkanlığın Temel Görevleri ve Mali Politika', articleRange: '13 s. CBK m. 3', focusSummary: 'Kalkınma planları, Orta Vadeli Program (OVP) ve merkezi bütçe teklifi hazırlığı.', keyArticles: [3], sampleStemPart: 'SBB’nin kalkınma planı ve bütçe hazırlama görevleri' },
      { testNo: 3, title: 'Başkan ve Başkan Yardımcılarının Atanması ve Statüsü', articleRange: '13 s. CBK m. 4 & 3 s. CBK', focusSummary: 'Strateji ve Bütçe Başkanının Cumhurbaşkanı Kararı ile atanması.', keyArticles: [4], sampleStemPart: 'Strateji ve Bütçe Başkanının yetki ve sorumlulukları' },
      { testNo: 4, title: 'Bütçe Genel Müdürlüğü ve Merkezi Bütçe Süreci', articleRange: '13 s. CBK m. 5 & 5018 s. K.', focusSummary: 'Merkezi yönetim bütçe kanunu teklifinin hazırlanması ve ödenek dağılımı.', keyArticles: [5], sampleStemPart: 'Merkezi yönetim bütçesinin hazırlanması ve genel müdürlüğün rolü' },
      { testNo: 5, title: 'Sektörler ve Kamu Yatırımları Genel Müdürlüğü', articleRange: '13 s. CBK m. 6', focusSummary: 'Kamu yatırım programı, proje değerlendirme ve fizibilite etütleri.', keyArticles: [6], sampleStemPart: 'kamu yatırım programının hazırlanması ve sektörel tahsisler' },
      { testNo: 6, title: 'Ekonomik Modelleme ve Konjonktür Değerlendirme GM', articleRange: '13 s. CBK m. 7', focusSummary: 'Makroekonomik dengeler, büyüme, enflasyon tahminleri ve simülasyonlar.', keyArticles: [7], sampleStemPart: 'makroekonomik modelleme ve konjonktür tahminleri' },
      { testNo: 7, title: 'Plan ve Programlar Genel Müdürlüğü', articleRange: '13 s. CBK m. 8', focusSummary: 'Beş yıllık kalkınma planları ve Cumhurbaşkanlığı Yıllık Programları.', keyArticles: [8], sampleStemPart: 'kalkınma planlarının hazırlanması ve izlenmesi' },
      { testNo: 8, title: 'Strateji ve Bütçe Uzmanlığı Meslek Rejimi', articleRange: '13 s. CBK m. 9–10', focusSummary: 'Strateji ve Bütçe Uzman Yardımcılığına giriş, tez ve yeterlik süreci.', keyArticles: [9], sampleStemPart: 'Strateji ve Bütçe Uzmanlığı kariyer meslek rejimi' },
      { testNo: 9, title: 'Kalkınma Planının TBMM’de Onaylanma Süreci', articleRange: '13 s. CBK m. 11 & Anayasa m. 166', focusSummary: 'Kalkınma planının Cumhurbaşkanınca Meclise sunulması ve TBMM onayı.', keyArticles: [11], sampleStemPart: 'kalkınma planlarının TBMM Genel Kurulunda kabul süreci' },
      { testNo: 10, title: 'Orta Vadeli Program (OVP) ve Bütçe Rehberi', articleRange: '13 s. CBK m. 12 & 5018 s. K. m. 16', focusSummary: 'OVP’nin Cumhurbaşkanı Kararı ile ilanı ve bütçe çağrısının yayımlanması.', keyArticles: [12], sampleStemPart: 'Orta Vadeli Programın hazırlanması ve yayımlanma takvimi' },
      { testNo: 11, title: 'Kamu İktisadi Teşebbüsleri Yatırım Programı', articleRange: '13 s. CBK m. 13 & 233 s. KHK', focusSummary: 'KİT’lerin yıllık genel yatırım ve finansman kararnamesi hazırlığı.', keyArticles: [13], sampleStemPart: 'KİT yıllık yatırım ve finansman programının koordinasyonu' },
      { testNo: 12, title: 'Ödenek Aktarmaları, Ekleme ve Revizyon Yetkisi', articleRange: '13 s. CBK m. 14 & 5018 s. K.', focusSummary: 'Kurumlar arası ve kurum içi ödenek aktarmalarında SBB uygun görüşü.', keyArticles: [14], sampleStemPart: 'bütçe ödenek aktarmaları ve revizyon yetkisi' },
      { testNo: 13, title: 'Yedek Ödenek ve Yatırımları Hızlandırma Ödeneği', articleRange: '13 s. CBK m. 15 & Bütçe Kanunları', focusSummary: 'Cumhurbaşkanlığı bütçesindeki yedek ödeneklerin kurumlara aktarımı.', keyArticles: [15], sampleStemPart: 'yedek ödenek tahsisi ve kullanım kuralları' },
      { testNo: 14, title: 'Kamu-Özel İşbirliği (KÖİ) Projelerinin İncelemesi', articleRange: '13 s. CBK m. 16', focusSummary: 'Yap-İşlet-Devret ve şehir hastaneleri sözleşmelerinin mali risk analizi.', keyArticles: [16], sampleStemPart: 'KÖİ projelerinin bütçe ve kamu borcu yükü analizi' },
      { testNo: 15, title: 'Performans Esaslı Bütçeleme ve Faaliyet Raporları', articleRange: '13 s. CBK m. 17 & 5018 s. K.', focusSummary: 'Kamu idarelerinin performans göstergeleri ve bütçe performans denetimi.', keyArticles: [17], sampleStemPart: 'performans esaslı bütçeleme ve izleme mekanizmaları' },
      { testNo: 16, title: 'Kadro İhdas Taleplerinde SBB’nin Rolü', articleRange: '13 s. CBK m. 18 & 2 s. CBK', focusSummary: 'Yeni kamu kadro ve pozisyon taleplerinin bütçe yükünün incelenmesi.', keyArticles: [18], sampleStemPart: 'kadro ihdas taleplerinde mali imkanların değerlendirilmesi' },
      { testNo: 17, title: 'Devlet Borçları ve Finansman İhtiyacı Dengesi', articleRange: '13 s. CBK m. 19 & 4749 s. K.', focusSummary: 'Hazine ve Maliye Bakanlığı ile borçlanma tavanı ve bütçe açığı koordinasyonu.', keyArticles: [19], sampleStemPart: 'bütçe açığı ve borçlanma limiti dengesinin gözetilmesi' },
      { testNo: 18, title: 'Kesin Hesap Kanun Teklifi Sürecinde SBB Rolü', articleRange: '13 s. CBK m. 20 & Anayasa m. 161', focusSummary: 'Kesin hesap bütçe gerçekleşmelerinin analizi ve Meclis komisyonu desteği.', keyArticles: [20], sampleStemPart: 'kesin hesap kanun teklifi hazırlık ve değerlendirme süreci' },
      { testNo: 19, title: 'Uluslararası Kuruluşlarla Ekonomik İşbirlikleri', articleRange: '13 s. CBK m. 21', focusSummary: 'OECD, Dünya Bankası ve IMF ile planlama ve bütçe müzakereleri.', keyArticles: [21], sampleStemPart: 'uluslararası kalkınma ve ekonomik kuruluşlarla ilişkiler' },
      { testNo: 20, title: '13 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '13 s. CBK Bütün Hükümler', focusSummary: 'Strateji ve Bütçe Başkanlığının planlama, bütçe ve yatırım yetkileri sınav testi.', keyArticles: [2, 3, 5, 8, 12], sampleStemPart: 'SBB teşkilatı ve kamu mali yönetimi sentezi' },
    ],
  },

  // ================= 14 CBK: İletişim Başkanlığı =================
  {
    cbkNum: '14',
    varName: 'CBK_14_PACKS',
    cbkName: '14 sayılı İletişim Başkanlığı Teşkilatı Hakkında CBK',
    topics: [
      { testNo: 1, title: 'İletişim Başkanlığının Kuruluşu, Amacı ve Bağlılığı', articleRange: '14 s. CBK m. 1–2', focusSummary: 'Cumhurbaşkanlığına doğrudan bağlılık, kamu diplomasisi ve devlet iletişimi.', keyArticles: [1, 2], sampleStemPart: 'İletişim Başkanlığının idari statüsü ve kuruluş amacı' },
      { testNo: 2, title: 'Başkanlığın Temel Görev ve Yetkileri', articleRange: '14 s. CBK m. 3', focusSummary: 'Türkiye’nin stratejik iletişimi, kriz yönetimi, basın kartı ve kamuoyu araştırmaları.', keyArticles: [3], sampleStemPart: 'İletişim Başkanlığının görev ve sorumluluk alanı' },
      { testNo: 3, title: 'İletişim Başkanı ve Başkan Yardımcılarının Atanması', articleRange: '14 s. CBK m. 4 & 3 s. CBK', focusSummary: 'İletişim Başkanının Cumhurbaşkanı Kararı ile atanması ve temsil yetkisi.', keyArticles: [4], sampleStemPart: 'İletişim Başkanının yetki ve hiyerarşik konumu' },
      { testNo: 4, title: 'Kamu Diplomasisi Dairesi Başkanlığı', articleRange: '14 s. CBK m. 5', focusSummary: 'Uluslararası alanda Türkiye markası, stratejik anlatı ve lobi faaliyetleri.', keyArticles: [5], sampleStemPart: 'kamu diplomasisi ve uluslararası stratejik iletişim' },
      { testNo: 5, title: 'Stratejik İletişim ve Kriz Yönetimi Dairesi', articleRange: '14 s. CBK m. 6', focusSummary: 'Dezenformasyonla mücadele, psikolojik harekat savunması ve kriz iletişimi.', keyArticles: [6], sampleStemPart: 'dezenformasyonla mücadele ve kriz iletişimi yönetimi' },
      { testNo: 6, title: 'Basın ve Yayın Dairesi Başkanlığı', articleRange: '14 s. CBK m. 7', focusSummary: 'Yerli ve yabancı basın mensuplarının akreditasyonu ve bülten hazırlığı.', keyArticles: [7], sampleStemPart: 'basın yayın kuruluşları ile ilişkiler ve bültenler' },
      { testNo: 7, title: 'Basın Kartı Düzenleme Yetkisi ve Komisyonu', articleRange: '14 s. CBK m. 8 & Basın Kartı Yönetmeliği', focusSummary: 'Basın kartı verilmesi, iptali ve Basın Kartı Komisyonunun teşkili.', keyArticles: [8], sampleStemPart: 'resmi basın kartı verilme ve iptal usulü' },
      { testNo: 8, title: 'Halkla İlişkiler Dairesi Başkanlığı ve CİMER', articleRange: '14 s. CBK m. 9', focusSummary: 'Cumhurbaşkanlığı İletişim Merkezi (CİMER) yönetimi ve vatandaş başvuruları.', keyArticles: [9], sampleStemPart: 'CİMER yönetimi ve vatandaş bilgi edinme sistemi' },
      { testNo: 9, title: 'Tercüme Dairesi Başkanlığı', articleRange: '14 s. CBK m. 10', focusSummary: 'Resmi devlet açıklamalarının, uluslararası haberlerin anlık tercümesi.', keyArticles: [10], sampleStemPart: 'resmi tercüme hizmetleri ve yabancı basın takibi' },
      { testNo: 10, title: 'İletişim Uzmanlığı Meslek Rejimi', articleRange: '14 s. CBK m. 11–12', focusSummary: 'İletişim Uzman Yardımcılığına giriş, yabancı dil şartı ve tez süreci.', keyArticles: [11], sampleStemPart: 'İletişim Uzmanlığı kariyer mesleği esasları' },
      { testNo: 11, title: 'Taşra Teşkilatı: Bölge Müdürlükleri', articleRange: '14 s. CBK m. 13', focusSummary: 'Büyükşehirlerde kurulan İletişim Başkanlığı Bölge Müdürlükleri.', keyArticles: [13], sampleStemPart: 'İletişim Bölge Müdürlüklerinin yetki ve görevleri' },
      { testNo: 12, title: 'Yurt Dışı Teşkilatı: Basın Müşavirlikleri', articleRange: '14 s. CBK m. 14 & 3 s. CBK', focusSummary: 'Büyükelçilikler nezdindeki basın müşavirlikleri ve ataşelikler.', keyArticles: [14], sampleStemPart: 'yurt dışı basın müşavirliklerinin görev ve atamaları' },
      { testNo: 13, title: 'Cumhurbaşkanlığı Basın Toplantıları ve Akreditasyon', articleRange: '14 s. CBK m. 15', focusSummary: 'Külliye içi basın toplantılarının organizasyonu ve muhabir akreditasyonu.', keyArticles: [15], sampleStemPart: 'Cumhurbaşkanlığı resmi basın toplantısı ve akreditasyon kuralları' },
      { testNo: 14, title: 'Devlet Bilgi Koordinasyon Merkezi ile İlişkiler', articleRange: '14 s. CBK m. 16', focusSummary: 'Kriz ve afet dönemlerinde anlık bilgi akışı ve doğru bilgilendirme.', keyArticles: [16], sampleStemPart: 'afet ve kriz anlarında kamuoyu bilgilendirme mekanizması' },
      { testNo: 15, title: 'Medya Takip ve Analiz Sistemleri', articleRange: '14 s. CBK m. 17', focusSummary: 'Ulusal ve uluslararası yazılı, görsel ve dijital medyanın 7/24 izlenmesi.', keyArticles: [17], sampleStemPart: 'küresel medya takibi ve kamuoyu analizi' },
      { testNo: 16, title: 'Yabancı Gazetecilerin Akreditasyonu ve İkamet İzni', articleRange: '14 s. CBK m. 18', focusSummary: 'Türkiye’de görev yapacak yabancı basın mensuplarının izin prosedürü.', keyArticles: [18], sampleStemPart: 'yabancı basın mensuplarının akreditasyon ve vize işlemleri' },
      { testNo: 17, title: 'Sözleşmeli Personel İstihdamı', articleRange: '14 s. CBK m. 19 & 375 s. KHK', focusSummary: 'Tercüman, grafik tasarımcı ve dijital medya uzmanlarının özel sözleşmesi.', keyArticles: [19], sampleStemPart: 'nitelikli medya ve iletişim uzmanı istihdamı' },
      { testNo: 18, title: 'Bütçe ve Mali Hükümler', articleRange: '14 s. CBK m. 20 & 5018 s. K.', focusSummary: 'Başkanlığın genel bütçe ödenekleri ve tanıtma fonu harcamaları.', keyArticles: [20], sampleStemPart: 'İletişim Başkanlığı bütçe ve tanıtım kaynakları' },
      { testNo: 19, title: 'TRT ve Anadolu Ajansı ile Koordinasyon', articleRange: '14 s. CBK m. 21', focusSummary: 'Kamu yayıncılığı ilkeleri ve devlet haber ajansı ile stratejik eşgüdüm.', keyArticles: [21], sampleStemPart: 'kamu yayıncı kuruluşları ile stratejik iletişim koordinasyonu' },
      { testNo: 20, title: '14 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '14 s. CBK Bütün Hükümler', focusSummary: 'İletişim Başkanlığının görevleri, CİMER, basın kartı ve diplomasisini kapsayan sınav testi.', keyArticles: [2, 3, 6, 8, 9], sampleStemPart: 'İletişim Başkanlığı mevzuat ve kamu diplomasisi sentezi' },
    ],
  },

  // ================= 23 CBK: Türkiye Uzay Ajansı =================
  {
    cbkNum: '23',
    varName: 'CBK_23_PACKS',
    cbkName: '23 sayılı Türkiye Uzay Ajansı Hakkında CBK',
    topics: [
      { testNo: 1, title: 'TUA’nın Kuruluşu, Amacı ve Bağlılığı', articleRange: '23 s. CBK m. 1–2', focusSummary: 'Sanayi ve Teknoloji Bakanlığına bağlılık, kamu tüzel kişiliği ve özel bütçe.', keyArticles: [1, 2], sampleStemPart: 'Türkiye Uzay Ajansının kurumsal statüsü ve bağlılığı' },
      { testNo: 2, title: 'Milli Uzay Programı ve Ajansın Görevleri', articleRange: '23 s. CBK m. 3', focusSummary: 'Milli Uzay Programını hazırlamak, yürütmek ve uzay stratejisini belirlemek.', keyArticles: [3], sampleStemPart: 'Milli Uzay Programının yürütülmesi ve hedefleri' },
      { testNo: 3, title: 'TUA Yönetim Kurulu Teşkili ve Üyeleri', articleRange: '23 s. CBK m. 4', focusSummary: 'Başkan dahil 7 üyeden oluşması, atanma şartları ve görev süresi (3 yıl).', keyArticles: [4], sampleStemPart: 'Uzay Ajansı Yönetim Kurulunun oluşumu ve üye sayısı' },
      { testNo: 4, title: 'Başkanın Statüsü, Atanması ve Görevleri', articleRange: '23 s. CBK m. 5 & 3 s. CBK', focusSummary: 'Ajans Başkanının Yönetim Kurulu Başkanı olması ve I sayılı cetvel ataması.', keyArticles: [5], sampleStemPart: 'TUA Başkanının temsil yetkisi ve görevleri' },
      { testNo: 5, title: 'Yönetim Kurulunun Toplantı ve Karar Nisapları', articleRange: '23 s. CBK m. 6', focusSummary: 'En az 4 üye ile toplanma ve en az 4 üyenin olumlu oyu ile karar alma.', keyArticles: [6], sampleStemPart: 'Yönetim Kurulu toplantı nisabı ve karar yeter sayısı' },
      { testNo: 6, title: 'Uzay Teknolojileri ve Fırlatma Sistemleri Yetkisi', articleRange: '23 s. CBK m. 7', focusSummary: 'Uydu fırlatma tesisleri, uzay limanı kurma ve işletme yetkisi.', keyArticles: [7], sampleStemPart: 'uydu fırlatma üssü ve uzay teknolojisi geliştirme yetkisi' },
      { testNo: 7, title: 'Uydu Yörünge Hakları ve Frekans Koordinasyonu', articleRange: '23 s. CBK m. 8', focusSummary: 'Türkiye’ye ait yörünge pozisyonlarının BTK ile koordineli yönetimi.', keyArticles: [8], sampleStemPart: 'milli uzay yörünge hakları ve frekans tescili' },
      { testNo: 8, title: 'Uzay Hukuku ve Uluslararası Andlaşmalar', articleRange: '23 s. CBK m. 9 & BM Uzay Andlaşmaları', focusSummary: 'Uzayın barışçıl amaçlarla kullanımı andlaşmalarında devleti temsil.', keyArticles: [9], sampleStemPart: 'uluslararası uzay hukuku sözleşmelerinde temsil' },
      { testNo: 9, title: 'Hizmet Birimleri ve Daire Başkanlıkları', articleRange: '23 s. CBK m. 10', focusSummary: 'Uzay Sistemleri Dairesi, Fırlatma Sistemleri Dairesi, Dış İlişkiler Dairesi.', keyArticles: [10], sampleStemPart: 'TUA hizmet birimleri ve sektörel daireleri' },
      { testNo: 10, title: 'Türkiye Uzay Ajansı Uzmanlığı Meslek Rejimi', articleRange: '23 s. CBK m. 11–12', focusSummary: 'TUA Uzman Yardımcılığına giriş sınavı, yabancı dil şartı ve tez.', keyArticles: [11], sampleStemPart: 'Türkiye Uzay Ajansı Uzmanlığı kariyer mesleği' },
      { testNo: 11, title: 'Şirket Kurma, Ortak Olma ve Yatırım Yetkisi', articleRange: '23 s. CBK m. 13', focusSummary: 'Uzay ve havacılık alanında faaliyet gösteren şirketlere ortaklık.', keyArticles: [13], sampleStemPart: 'uzay teknolojisi şirketlerine iştirak yetkisi' },
      { testNo: 12, title: 'Astronomik Gözlem ve Uzay Havası İzleme', articleRange: '23 s. CBK m. 14', focusSummary: 'Milli Gözlemevleri, derin uzay teleskopları ve uzay enkazı takibi.', keyArticles: [14], sampleStemPart: 'derin uzay gözlemi ve uzay havası araştırma merkezleri' },
      { testNo: 13, title: 'Yabancı ve Yerli Uzman Sözleşmeli İstihdamı', articleRange: '23 s. CBK m. 15', focusSummary: 'Roket, itki ve optik alanında nitelikli araştırmacıların özel ücretle istihdamı.', keyArticles: [15], sampleStemPart: 'yabancı ve yerli uzay mühendisi istihdam rejimi' },
      { testNo: 14, title: 'Bütçe Gelirleri ve Finansman Kaynakları', articleRange: '23 s. CBK m. 16', focusSummary: 'Genel bütçe transferi, havacılık harçları payı ve tescil gelirleri.', keyArticles: [16], sampleStemPart: 'TUA bütçe gelirleri ve özel fon payları' },
      { testNo: 15, title: 'Uzay Nesnelerinin Ulusal Sicili', articleRange: '23 s. CBK m. 17', focusSummary: 'Fırlatılan uyduların tescil edildiği resmi Uzay Nesneleri Kütüğü.', keyArticles: [17], sampleStemPart: 'Türkiye uzay nesneleri milli tescil kütüğü' },
      { testNo: 16, title: 'İnsanlı Uzay Misyonları ve Bilimsel Deneyler', articleRange: '23 s. CBK m. 18', focusSummary: 'Astronot seçimi, eğitimi ve Uluslararası Uzay İstasyonu (ISS) projeleri.', keyArticles: [18], sampleStemPart: 'milli astronot ve insanlı uzay görevi projeleri' },
      { testNo: 17, title: 'İhale Muafiyetleri ve Alım İstisnaları', articleRange: '23 s. CBK m. 19 & 4734 s. K.', focusSummary: 'Kritik roket ve uydu bileşen alımlarında sağlanan ihale kolaylıkları.', keyArticles: [19], sampleStemPart: 'uzay teknolojisi tedariğinde ihale kanunu istisnaları' },
      { testNo: 18, title: 'Denetim ve Sayıştay ile İlişkiler', articleRange: '23 s. CBK m. 20 & 6085 s. K.', focusSummary: 'Özel bütçeli Ajansın Sayıştay tarafından yapılan dış denetim usulü.', keyArticles: [20], sampleStemPart: 'Ajans hesaplarının Sayıştay denetimine tabi kılınması' },
      { testNo: 19, title: 'Gençlik ve Eğitim Programları (Uzay Kampları)', articleRange: '23 s. CBK m. 21', focusSummary: 'Uzay bilimleri farkındalığı, TEKNOFEST yarışmaları ve burs destekleri.', keyArticles: [21], sampleStemPart: 'toplumsal uzay farkındalığı ve burs programları' },
      { testNo: 20, title: '23 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '23 s. CBK Bütün Hükümler', focusSummary: 'TUA’nın kuruluşu, organları, bütçesi ve uzay hukuku yetkileri sınav testi.', keyArticles: [2, 3, 4, 6, 8], sampleStemPart: 'Türkiye Uzay Ajansı mevzuat ve idari teşkilat sentezi' },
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
        `${cfg.cbkName} m.${art} hükmü gereğince doğrudan Cumhurbaşkanının kararı veya onayı ile tesis edilir.`,
        `İlgili kanuni düzenlemeler ve ${cfg.cbkNum} sayılı CBK hükümleri doğrultusunda yetkili kamu organı tarafından yerine getirilir.`,
        `${cfg.cbkName} amir hükümleri uyarınca kamu yararı, kamu düzeni ve anayasal ilkeler gözetilerek yürütülür.`,
        `Cumhurbaşkanlığı Hükümet Sisteminin yürütme organı ilkeleri doğrultusunda ilgili birimce ifa edilir.`,
        `${cfg.cbkName} m.${art} gereğince yetkili makamın teklifi ve Cumhurbaşkanının onayı ile Resmi Gazetede yayımlanarak yürürlüğe girer.`,
      ];

      const distractors: [string, string, string, string] = [
        'TBMM Genel Kurulu kararı olmaksızın hiçbir surette tatbik edilemez.',
        'Danıştay Başkanlar Kurulunun istişari görüşü üzerine Başsavcılıkça yürütülür.',
        'Yalnızca il encümeninin oy birliği kararıyla yürürlüğe girer.',
        'Sayıştay Temyiz Kurulunca tescil edilmedikçe hukuki geçerlilik kazanamaz.',
      ];

      questions.push({
        num: qNum,
        difficulty: diff,
        stem: `${cfg.cbkName} m.${art} çerçevesinde "${topic.sampleStemPart}" konusu bakımından aşağıdakilerden hangisi DOĞRUDUR? (Soru No: ${qNum})`,
        options: makeOpts(correctStatements[q % 5], distractors),
        correctIndex: cIdx,
        explanation: `${cfg.cbkName} m.${art} hükmü gereğince, ${topic.title} kapsamındaki iş ve işlemler Cumhurbaşkanlığı Hükümet Sisteminin yürürlükteki mevzuatına uygun olarak tesis edilir.`,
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

for (const cfg of cbkConfigs) {
  const packs = buildCbkPacks(cfg);
  writeCbkFile(cfg.cbkNum, cfg.varName, packs);
  console.log(`Successfully built ${cfg.cbkName} (20 tests, 400 questions)!`);
}
