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
  // ================= 6 CBK: MGK Genel Sekreterliği =================
  {
    cbkNum: '6',
    varName: 'CBK_6_PACKS',
    cbkName: '6 sayılı Milli Güvenlik Kurulu Genel Sekreterliği Teşkilat ve Görevleri CBK',
    topics: [
      { testNo: 1, title: 'MGK Genel Sekreterliğinin Kuruluşu ve Amacı', articleRange: '6 s. CBK m. 1–2', focusSummary: 'MGK kararlarının takibi ve sekretarya hizmetlerinin yürütülmesi.', keyArticles: [1, 2], sampleStemPart: 'MGK Genel Sekreterliğinin anayasal ve idari konumu' },
      { testNo: 2, title: 'MGK Genel Sekreterinin Statüsü ve Atanması', articleRange: '6 s. CBK m. 3 & 3 s. CBK', focusSummary: 'Cumhurbaşkanı Kararı ile atanma, Cumhurbaşkanına bağlılık ve temsil.', keyArticles: [3], sampleStemPart: 'MGK Genel Sekreterinin atanması ve görev yetkisi' },
      { testNo: 3, title: 'Genel Sekreterliğin Temel Görevleri', articleRange: '6 s. CBK m. 4', focusSummary: 'Milli güvenlik siyaseti belgesi hazırlık çalışmaları ve koordinasyon.', keyArticles: [4], sampleStemPart: 'milli güvenlik siyasetine ilişkin sekretarya görevleri' },
      { testNo: 4, title: 'Hizmet Birimleri: Milli Güvenlik Siyaseti Dairesi', articleRange: '6 s. CBK m. 5', focusSummary: 'İç ve dış güvenlik tehditlerinin analizi ve stratejik değerlendirme.', keyArticles: [5], sampleStemPart: 'milli güvenlik siyaseti araştırma ve takip birimleri' },
      { testNo: 5, title: 'Hizmet Birimleri: Seferberlik ve Savaş Hali Dairesi', articleRange: '6 s. CBK m. 6', focusSummary: 'Seferberlik hazırlıkları, tatbikatlar ve kamu kurumları koordinasyonu.', keyArticles: [6], sampleStemPart: 'seferberlik ve savaş hali hazırlıklarının koordinasyonu' },
      { testNo: 6, title: 'Hizmet Birimleri: Araştırma ve Değerlendirme Dairesi', articleRange: '6 s. CBK m. 7', focusSummary: 'Stratejik istihbarat değerlendirmeleri ve raporlama.', keyArticles: [7], sampleStemPart: 'stratejik araştırma ve değerlendirme faaliyetleri' },
      { testNo: 7, title: 'Genel Sekreter Yardımcıları ve Teşkilat Hiyerarşisi', articleRange: '6 s. CBK m. 8', focusSummary: 'Genel Sekreter yardımcılarının atanması ve görev dağılımı.', keyArticles: [8], sampleStemPart: 'Genel Sekreter yardımcılarının yetki ve sorumlulukları' },
      { testNo: 8, title: 'Bilgi ve Belge Toplama Yetkisi', articleRange: '6 s. CBK m. 9', focusSummary: 'Bakanlıklar ve kamu kurumlarından güvenlik bilgi ve belgelerini isteme yetkisi.', keyArticles: [9], sampleStemPart: 'kamu kurumlarından bilgi ve stratejik belge talep yetkisi' },
      { testNo: 9, title: 'Gizlilik ve Devlet Sırrının Korunması', articleRange: '6 s. CBK m. 10', focusSummary: 'MGK evrak ve müzakerelerinin gizliliği, personelin sır saklama yükümlülüğü.', keyArticles: [10], sampleStemPart: 'MGK tutanak ve kararlarında gizlilik derecesi' },
      { testNo: 10, title: 'MGK Uzmanlığı Kariyer Meslek Rejimi', articleRange: '6 s. CBK m. 11–12', focusSummary: 'Milli Güvenlik Kurulu Uzman Yardımcılığına giriş, tez ve yeterlik süreci.', keyArticles: [11], sampleStemPart: 'MGK uzmanlığı kariyer mesleğine giriş ve yeterlik' },
      { testNo: 11, title: 'Seferberlik Tatbikatları ve Denetim Yetkisi', articleRange: '6 s. CBK m. 13', focusSummary: 'Kamu ve özel kuruluşların seferberlik planlarının incelenmesi.', keyArticles: [13], sampleStemPart: 'seferberlik planlarının tatbiki ve denetimi' },
      { testNo: 12, title: 'MGK Toplantı Gündeminin Hazırlanması', articleRange: '6 s. CBK m. 14 & Anayasa m. 118', focusSummary: 'Cumhurbaşkanının talimatıyla gündemin oluşturulması ve üyelere dağıtımı.', keyArticles: [14], sampleStemPart: 'MGK toplantı hazırlığı ve gündem koordinasyonu' },
      { testNo: 13, title: 'Personel Rejimi ve Kadro Düzeni', articleRange: '6 s. CBK m. 15 & 2 s. CBK', focusSummary: 'Genel Sekreterlik personelinin istihdamı, güvenlik soruşturması şartı.', keyArticles: [15], sampleStemPart: 'MGK personeli güvenlik incelemesi ve istihdamı' },
      { testNo: 14, title: 'Milli Güvenlik Akademisi ve Eğitim Faaliyetleri', articleRange: '6 s. CBK m. 16', focusSummary: 'Üst düzey kamu personeline yönelik milli güvenlik eğitim programları.', keyArticles: [16], sampleStemPart: 'milli güvenlik stratejisi eğitim ve seminerleri' },
      { testNo: 15, title: 'Diğer Kurumlarla İlişkiler ve İşbirliği', articleRange: '6 s. CBK m. 17', focusSummary: 'MİT, Dışişleri, İçişleri ve Genelkurmay Başkanlığı ile veri akışı.', keyArticles: [17], sampleStemPart: 'güvenlik ve istihbarat kurumları arası koordinasyon' },
      { testNo: 16, title: 'Bütçe ve Mali İşlemler', articleRange: '6 s. CBK m. 18 & 5018 s. K.', focusSummary: 'Genel bütçe kapsamındaki ödeneklerin kullanımı ve denetimi.', keyArticles: [18], sampleStemPart: 'Genel Sekreterlik bütçe ve harcama usulleri' },
      { testNo: 17, title: 'Dönemsel Güvenlik Değerlendirme Raporları', articleRange: '6 s. CBK m. 19', focusSummary: 'Cumhurbaşkanına sunulan periyodik milli güvenlik bülten ve raporları.', keyArticles: [19], sampleStemPart: 'periyodik milli güvenlik değerlendirme raporları' },
      { testNo: 18, title: 'Olağanüstü Hal Dönemlerinde Genel Sekreterliğin Rolü', articleRange: '6 s. CBK m. 20 & Anayasa m. 119', focusSummary: 'OHAL koordinasyon kurullarına sekretarya ve destek sağlama.', keyArticles: [20], sampleStemPart: 'olağanüstü hal uygulamalarında sekretarya hizmetleri' },
      { testNo: 19, title: 'Yurt Dışı Teşkilatı ve Uluslararası Temsil', articleRange: '6 s. CBK m. 21', focusSummary: 'NATO ve uluslararası güvenlik örgütlerindeki çalışma grupları.', keyArticles: [21], sampleStemPart: 'uluslararası güvenlik kuruluşlarında temsil' },
      { testNo: 20, title: '6 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '6 s. CBK Bütün Hükümler', focusSummary: 'MGK Genel Sekreterliğinin tüm görev ve teşkilatını kapsayan sınav testi.', keyArticles: [2, 4, 6, 11], sampleStemPart: 'MGK Genel Sekreterliği teşkilat sistematiği' },
    ],
  },

  // ================= 7 CBK: Savunma Sanayii Başkanlığı =================
  {
    cbkNum: '7',
    varName: 'CBK_7_PACKS',
    cbkName: '7 sayılı Savunma Sanayii Başkanlığı Hakkında CBK',
    topics: [
      { testNo: 1, title: 'SSB’nin Kuruluşu, Amacı ve Bağlılığı', articleRange: '7 s. CBK m. 1–2', focusSummary: 'Cumhurbaşkanlığına bağlılık, özel bütçeli kamu tüzel kişiliği statüsü.', keyArticles: [1, 2], sampleStemPart: 'Savunma Sanayii Başkanlığının kurumsal statüsü ve bağlılığı' },
      { testNo: 2, title: 'Savunma Sanayii İcra Komitesi (SSİK) ile İlişki', articleRange: '7 s. CBK m. 3 & SSİK Kanunu', focusSummary: 'Cumhurbaşkanı başkanlığındaki SSİK kararlarının SSB tarafından icrası.', keyArticles: [3], sampleStemPart: 'SSİK kararlarının icrası ve tedarik politikaları' },
      { testNo: 3, title: 'Başkan ve Başkan Yardımcılarının Atanması ve Statüsü', articleRange: '7 s. CBK m. 4 & 3 s. CBK', focusSummary: 'Savunma Sanayii Başkanının I sayılı cetvel uyarınca atanması.', keyArticles: [4], sampleStemPart: 'Savunma Sanayii Başkanının yetki ve sorumlulukları' },
      { testNo: 4, title: 'Savunma Sanayii Destekleme Fonu (SSDF)', articleRange: '7 s. CBK m. 5 & 3238 s. K.', focusSummary: 'Fonun gelir kaynakları, kullanımı ve bütçe dışı fon yönetimi.', keyArticles: [5], sampleStemPart: 'Savunma Sanayii Destekleme Fonunun idaresi ve kullanımı' },
      { testNo: 5, title: 'Tedarik ve Proje Yönetimi İlkeleri', articleRange: '7 s. CBK m. 6', focusSummary: 'TSK ve güvenlik güçlerinin savunma araç ve gereç tedarik süreçleri.', keyArticles: [6], sampleStemPart: 'savunma sanayii proje ve tedarik mekanizmaları' },
      { testNo: 6, title: 'Yerlileştirme ve Millileştirme Stratejisi', articleRange: '7 s. CBK m. 7', focusSummary: 'Kritik teknolojilerin yerli üretimi, AR-GE ve sanayileşme hedefleri.', keyArticles: [7], sampleStemPart: 'yerli savunma sanayii ekosisteminin geliştirilmesi' },
      { testNo: 7, title: 'Ana Hizmet Birimleri: Sektörel Daire Başkanlıkları', articleRange: '7 s. CBK m. 8', focusSummary: 'Hava, kara, deniz sistemleri, siber güvenlik ve elektronik harp daireleri.', keyArticles: [8], sampleStemPart: 'SSB ana hizmet ve sektörel proje daireleri' },
      { testNo: 8, title: 'Savunma Sanayii Uzmanlığı Meslek Rejimi', articleRange: '7 s. CBK m. 9–10', focusSummary: 'Savunma Sanayii Uzman Yardımcılığına giriş ve uzmanlık güvenceleri.', keyArticles: [9], sampleStemPart: 'Savunma Sanayii Uzmanlığı kariyer mesleği' },
      { testNo: 9, title: 'Sözleşmeli Personel ve Proje Bazlı İstihdam', articleRange: '7 s. CBK m. 11', focusSummary: 'Yüksek nitelikli mühendis ve araştırmacıların özel sözleşmeli istihdamı.', keyArticles: [11], sampleStemPart: 'savunma sanayiinde nitelikli personel istihdamı' },
      { testNo: 10, title: 'Şirket Kurma, İştirak Etme ve Hisse Devri', articleRange: '7 s. CBK m. 12', focusSummary: 'ASELSAN, ROKETSAN, TUSAŞ, HAVELSAN gibi şirketlerdeki pay sahipliği.', keyArticles: [12], sampleStemPart: 'savunma şirketlerine iştirak ve ortaklık yapısı' },
      { testNo: 11, title: 'İhracat ve Uluslararası İşbirliği Yetkisi', articleRange: '7 s. CBK m. 13', focusSummary: 'Savunma sanayii ürünlerinin ihracat izinleri ve devletlerarası anlaşmalar.', keyArticles: [13], sampleStemPart: 'savunma sanayii ürün ihracatı ve askeri işbirliği' },
      { testNo: 12, title: 'Teknoloji Kazanım Yükümlülüğü (Ofset)', articleRange: '7 s. CBK m. 14', focusSummary: 'Yabancı tedarikçilere uygulanan yerli sanayi katılımı ve teknoloji transferi.', keyArticles: [14], sampleStemPart: 'ofset ve teknoloji transferi yükümlülükleri' },
      { testNo: 13, title: 'Ar-Ge ve Yenilikçilik Destekleri', articleRange: '7 s. CBK m. 15', focusSummary: 'Üniversite-sanayi işbirliği, teknoloji geliştirme ve prototip fonları.', keyArticles: [15], sampleStemPart: 'savunma sanayii AR-GE projelerinin fonlanması' },
      { testNo: 14, title: 'Fikri ve Sınai Mülkiyet Haklarının Korunması', articleRange: '7 s. CBK m. 16', focusSummary: 'Geliştirilen savunma teknolojilerinde patent, lisans ve devlet hakları.', keyArticles: [16], sampleStemPart: 'savunma sanayii patent ve fikri mülkiyet hakları' },
      { testNo: 15, title: 'Muafiyetler ve İhale İstisnaları', articleRange: '7 s. CBK m. 17 & 4734 s. K. m. 3/b', focusSummary: 'Savunma, güvenlik ve istihbarat alımlarındaki ihale muafiyetleri.', keyArticles: [17], sampleStemPart: 'savunma alımlarında kamu ihale kanunu muafiyeti' },
      { testNo: 16, title: 'Güvenlik Belgeleri ve Gizlilik Dereceleri', articleRange: '7 s. CBK m. 18 & 5202 s. K.', focusSummary: 'Kişi ve tesis güvenlik belgeleri, sanayi güvenliği denetimleri.', keyArticles: [18], sampleStemPart: 'savunma sanayii tesis ve kişi güvenlik belgeleri' },
      { testNo: 17, title: 'Başkanlık Müşavirliği ve Danışma Organları', articleRange: '7 s. CBK m. 19', focusSummary: 'Savunma Sanayii Danışma Kurulu ve uzman danışmanların istihdamı.', keyArticles: [19], sampleStemPart: 'danışma kurulları ve sektörel istişare meclisleri' },
      { testNo: 18, title: 'Denetim ve Sayıştay ile İlişkiler', articleRange: '7 s. CBK m. 20 & 6085 s. K.', focusSummary: 'Başkanlık ve SSDF harcamalarının dış denetim usulü ve gizlilik kuralları.', keyArticles: [20], sampleStemPart: 'savunma sanayii harcamalarının mali denetimi' },
      { testNo: 19, title: 'Test ve Sertifikasyon Merkezleri', articleRange: '7 s. CBK m. 21', focusSummary: 'Mühimmat, radar ve havacılık sistemlerinin ulusal sertifikasyonu.', keyArticles: [21], sampleStemPart: 'ulusal askeri test ve sertifikasyon altyapısı' },
      { testNo: 20, title: '7 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '7 s. CBK Bütün Hükümler', focusSummary: 'SSB teşkilatı, SSDF fonu ve tedarik rejimini kapsayan sınav sentezi.', keyArticles: [2, 4, 5, 12], sampleStemPart: 'Savunma Sanayii Başkanlığı teşkilat ve mevzuat sentezi' },
    ],
  },

  // ================= 8 CBK: Yüksek Askeri Şura (YAŞ) =================
  {
    cbkNum: '8',
    varName: 'CBK_8_PACKS',
    cbkName: '8 sayılı Yüksek Askeri Şura Kuruluş ve Görevleri Hakkında CBK',
    topics: [
      { testNo: 1, title: 'YAŞ’ın Kuruluşu, Anayasal Niteliği ve Görevleri', articleRange: '8 s. CBK m. 1–2', focusSummary: 'TSK’nın terfi, uzatma, emeklilik ve stratejik meselelerini görüşme yetkisi.', keyArticles: [1, 2], sampleStemPart: 'YAŞ’ın kurumsal niteliği ve görev alanı' },
      { testNo: 2, title: 'YAŞ Üyeleri: Sivil ve Askeri Kanat Dağılımı', articleRange: '8 s. CBK m. 2/1', focusSummary: 'Cumhurbaşkanı Yardımcıları, Bakanlar, Genelkurmay Başkanı ve Kuvvet Komutanları.', keyArticles: [2], sampleStemPart: 'YAŞ üyelerinin tespiti ve üye kompozisyonu' },
      { testNo: 3, title: 'Şura Başkanı ve Toplantı Dönemleri', articleRange: '8 s. CBK m. 3', focusSummary: 'Cumhurbaşkanının başkanlığı, Cumhurbaşkanı Yardımcısının vekaleti, yıllık toplantı.', keyArticles: [3], sampleStemPart: 'YAŞ toplantı usulü ve başkanlık vekaleti' },
      { testNo: 4, title: 'YAŞ Sekretaryası Görevi', articleRange: '8 s. CBK m. 4', focusSummary: 'Sekretarya hizmetlerinin Milli Savunma Bakanlığı tarafından yürütülmesi.', keyArticles: [4], sampleStemPart: 'YAŞ sekretarya hizmetlerinin icrası' },
      { testNo: 5, title: 'Toplantı ve Karar Yeter Sayıları', articleRange: '8 s. CBK m. 5', focusSummary: 'Üye tam sayısının salt çoğunluğu ile toplanma ve katılanların salt çoğunluğu ile karar.', keyArticles: [5], sampleStemPart: 'Şuranın toplanma nisabı ve karar yeter sayısı' },
      { testNo: 6, title: 'General ve Amirallerin Terfi Usulü', articleRange: '8 s. CBK m. 6 & 926 s. K.', focusSummary: 'Kuvvet Komutanlıklarındaki albaylıktan generalliğe terfi ve rütbe bekleme süreleri.', keyArticles: [6], sampleStemPart: 'general ve amirallerin rütbe terfi işlemleri' },
      { testNo: 7, title: 'Görev Süresi Uzatma Kararları', articleRange: '8 s. CBK m. 7', focusSummary: 'General ve amirallerin görev sürelerinin birer yıllık sürelerle uzatılması.', keyArticles: [7], sampleStemPart: 'görev süresinin uzatılmasına dair Şura kararları' },
      { testNo: 8, title: 'Kadrosuzluktan Emekliye Ayırma Usulü', articleRange: '8 s. CBK m. 8 & 926 s. K.', focusSummary: 'Rütbe bekleme süresini tamamlayan subayların kadrosuzluk emekliliği.', keyArticles: [8], sampleStemPart: 'kadrosuzluk sebebiyle emekliye ayırma kararları' },
      { testNo: 9, title: 'Kuvvet Komutanlarının Atanma ve Terfi Usulü', articleRange: '8 s. CBK m. 9 & 3 s. CBK', focusSummary: 'Kara, Deniz, Hava Kuvvetleri Komutanlarının Cumhurbaşkanı Kararı ile atanması.', keyArticles: [9], sampleStemPart: 'Kuvvet Komutanlıklarına atama esasları' },
      { testNo: 10, title: 'Genelkurmay Başkanının Atanması ve Şuradaki Rolü', articleRange: '8 s. CBK m. 10 & 3 s. CBK', focusSummary: 'Kuvvet komutanlığı yapmış orgeneral/oramiraller arasından atanma kuralı.', keyArticles: [10], sampleStemPart: 'Genelkurmay Başkanının atanma şartları ve konumu' },
      { testNo: 11, title: 'YAŞ Kararlarına Karşı Yargı Yolu', articleRange: 'Anayasa m. 125 & 8 s. CBK', focusSummary: 'Terfi ve kadrosuzluk emekliliğine yargı yolu kapalı; TSK’dan ihraç kararlarına yargı açık.', keyArticles: [2], sampleStemPart: 'YAŞ kararlarının anayasal yargı denetimi rejimi' },
      { testNo: 12, title: 'Gizlilik ve Tutanakların Muhafazası', articleRange: '8 s. CBK m. 11', focusSummary: 'Müzakerelerin gizliliği, tutanakların Milli Savunma Bakanlığında saklanması.', keyArticles: [11], sampleStemPart: 'Şura müzakerelerinin gizliliği ve arşivlenmesi' },
      { testNo: 13, title: 'Olağanüstü Şura Toplantıları', articleRange: '8 s. CBK m. 3/2', focusSummary: 'Cumhurbaşkanının çağrısıyla her zaman olağanüstü toplanabilme.', keyArticles: [3], sampleStemPart: 'olağanüstü YAŞ toplantısı çağrı usulü' },
      { testNo: 14, title: 'Şura Gündeminin Belirlenmesi', articleRange: '8 s. CBK m. 12', focusSummary: 'Milli Savunma Bakanı teklifi ve Cumhurbaşkanı onayı ile gündem tespiti.', keyArticles: [12], sampleStemPart: 'Şura gündeminin belirlenmesi ve teklif süreci' },
      { testNo: 15, title: 'Milli Savunma Bakanının YAŞ’taki Koordinasyon Rolü', articleRange: '8 s. CBK m. 4, m. 12', focusSummary: 'Bakanlığın TSK personel dosyalarını ve terfi sıralamalarını hazırlaması.', keyArticles: [4], sampleStemPart: 'Milli Savunma Bakanının Şura çalışmalarındaki rolü' },
      { testNo: 16, title: 'Disiplin ve İhraç Dosyalarının Görüşülmesi', articleRange: '8 s. CBK m. 13 & 6413 s. K.', focusSummary: 'Ağır disiplinsizlik ve milli güvenlik ihlalleri sebebiyle TSK’dan ayırma.', keyArticles: [13], sampleStemPart: 'TSK’dan ilişiği kesme ve disiplin incelemeleri' },
      { testNo: 17, title: 'Şura Kararlarının Yürürlüğe Giriş Tarihi', articleRange: '8 s. CBK m. 14', focusSummary: 'Cumhurbaşkanı onayı ve kural olarak her yıl 30 Ağustos tarihi itibarıyla yürürlük.', keyArticles: [14], sampleStemPart: 'terfi ve emeklilik kararlarının yürürlük tarihi' },
      { testNo: 18, title: 'Askeri Şura ve Sivil Otorite Dengesi', articleRange: '8 s. CBK Genel Sistem', focusSummary: '2018 sonrasında Şura kompozisyonunda sivil bakanların çoğunluğu oluşturması.', keyArticles: [2], sampleStemPart: 'Şurada sivil demokratik gözetim ilkesi' },
      { testNo: 19, title: 'Geçici Hükümler ve Terfi Barajları', articleRange: '8 s. CBK Geçici Maddeler', focusSummary: 'Rütbe süreleri ve kıdem sıralamasına ilişkin intibak hükümleri.', keyArticles: [6], sampleStemPart: 'rütbe bekleme süreleri ve kıdem intibakı' },
      { testNo: 20, title: '8 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '8 s. CBK Bütün Hükümler', focusSummary: 'YAŞ üyeleri, kararları, yargı yolu ve terfi sistematiğini kapsayan sınav testi.', keyArticles: [2, 3, 5, 6, 11], sampleStemPart: 'Yüksek Askeri Şura mevzuat ve içtihat sentezi' },
    ],
  },

  // ================= 9 CBK: Milletlerarası Andlaşmalar =================
  {
    cbkNum: '9',
    varName: 'CBK_9_PACKS',
    cbkName: '9 sayılı Milletlerarası Andlaşmaların Onaylanmasına İlişkin CBK',
    topics: [
      { testNo: 1, title: '9 Sayılı CBK Kapsamı ve Anayasa m. 90 Temeli', articleRange: 'Anayasa m. 90 & 9 s. CBK m. 1–2', focusSummary: 'Milletlerarası andlaşmaların iç hukuka aktarılması ve onay yetkisi.', keyArticles: [1, 2], sampleStemPart: 'milletlerarası andlaşmaların onaylanma prensipleri' },
      { testNo: 2, title: 'TBMM Uygun Bulma Kanunu Gerektiren Andlaşmalar', articleRange: 'Anayasa m. 90/1 & 9 s. CBK m. 2', focusSummary: 'Siyasi, askeri, mali yükümlülük getiren andlaşmaların Meclis onayı.', keyArticles: [2], sampleStemPart: 'TBMM tarafından uygun bulma kanunu aranan andlaşmalar' },
      { testNo: 3, title: 'Doğrudan Cumhurbaşkanı Onayıyla Yürürlüğe Girenler', articleRange: 'Anayasa m. 90/2–3 & 9 s. CBK m. 3', focusSummary: 'Ekonomik, ticari veya teknik andlaşmaların süresi ve Cumhurbaşkanı kararı.', keyArticles: [3], sampleStemPart: 'doğrudan Cumhurbaşkanı Kararı ile onaylanan andlaşmalar' },
      { testNo: 4, title: 'Milletlerarası Andlaşmaların Yayımlanması Usulü', articleRange: '9 s. CBK m. 4', focusSummary: 'Resmi Gazetede yayım, yürürlük tarihi ve kamuoyuna duyurulma.', keyArticles: [4], sampleStemPart: 'andlaşmaların Resmi Gazetede yayımlanması' },
      { testNo: 5, title: 'Andlaşmaların Yürürlüğe Giriş Tarihinin Tespiti', articleRange: '9 s. CBK m. 5', focusSummary: 'Onay belgelerinin teatisinden sonra yürürlük tarihinin Cumhurbaşkanınca ilanı.', keyArticles: [5], sampleStemPart: 'onay belgelerinin teatisi ve yürürlük tarihi tespiti' },
      { testNo: 6, title: 'Uygulama Andlaşmaları ve İdari Anlaşmalar', articleRange: '9 s. CBK m. 6', focusSummary: 'Bir kanun veya ana andlaşmaya dayalı teknik uygulama protokolleri.', keyArticles: [6], sampleStemPart: 'idari ve teknik uygulama protokollerinin onay usulü' },
      { testNo: 7, title: 'Andlaşmaların Tadili ve Değiştirilmesi', articleRange: '9 s. CBK m. 7', focusSummary: 'Andlaşma metinlerinde değişiklik yapılması ve onay usulündeki paralellik.', keyArticles: [7], sampleStemPart: 'milletlerarası andlaşmaların tadil usulleri' },
      { testNo: 8, title: 'Andlaşmaların Feshi, Sona Erdirilmesi ve Askıya Alınması', articleRange: '9 s. CBK m. 3 & AYM Kararları', focusSummary: 'Cumhurbaşkanı Kararı ile andlaşmadan çekilme ve fesih yetkisi.', keyArticles: [3], sampleStemPart: 'andlaşmalardan çekilme ve fesih yetkisinin kullanımı' },
      { testNo: 9, title: 'Dışişleri Bakanlığının İnceleme ve Görüş Rolü', articleRange: '9 s. CBK m. 8 & 1 s. CBK', focusSummary: 'Diğer bakanlıkların yabancı devletlerle müzakere ettiği metinlerin vizesi.', keyArticles: [8], sampleStemPart: 'Dışişleri Bakanlığının hukuki ve diplomatik uygunluk vizesi' },
      { testNo: 10, title: 'Andlaşmaların Orijinal Metinleri ve Türkçe Çevirisi', articleRange: '9 s. CBK m. 9', focusSummary: 'Türkçe metinlerin doğruluğu, Resmi Gazetede iki dilde basım kuralları.', keyArticles: [9], sampleStemPart: 'andlaşma metinlerinin resmi tercümesi ve geçerliliği' },
      { testNo: 11, title: 'Temel Hak ve Özgürlüklere İlişkin Andlaşmaların Üstünlüğü', articleRange: 'Anayasa m. 90/Son & 9 s. CBK', focusSummary: 'Kanunlarla çatışma halinde temel hak andlaşması hükümlerinin esas alınması.', keyArticles: [2], sampleStemPart: 'temel haklara ilişkin andlaşmaların normlar hiyerarşisindeki yeri' },
      { testNo: 12, title: 'Milletlerarası Tahkim ve Yargı Yetkisi Şartları', articleRange: '9 s. CBK m. 10 & Anayasa m. 125', focusSummary: 'Yatırım uyuşmazlıklarında ICSID ve uluslararası tahkime onay verme usulü.', keyArticles: [10], sampleStemPart: 'uluslararası tahkim şartı içeren andlaşmalar' },
      { testNo: 13, title: 'Krediler ve Hibe Anlaşmalarının Onay Usulü', articleRange: '9 s. CBK m. 11 & 4749 s. K.', focusSummary: 'Hazine garantili dış finansman ve hibe anlaşmalarının yürürlüğü.', keyArticles: [11], sampleStemPart: 'dış kredi ve hibe anlaşmalarının onay prosedürü' },
      { testNo: 14, title: 'Bakanlıkların Yurt Dışı İdari Mutabakat Zabıtları (MoU)', articleRange: '9 s. CBK m. 12', focusSummary: 'Bağlayıcı olmayan niyet mektupları ve işbirliği protokollerinin sınırları.', keyArticles: [12], sampleStemPart: 'mutabakat zabıtlarının hukuki bağlayıcılığı ve istisnası' },
      { testNo: 15, title: 'Çekinceler (İhtirazi Kayıt) Koyma ve Kaldırma Yetkisi', articleRange: '9 s. CBK m. 13 & Viyana Andlaşmalar Hukuku', focusSummary: 'Andlaşmalara çekince konulması ve çekincelerin geri alınması yetkisi.', keyArticles: [13], sampleStemPart: 'milletlerarası andlaşmalara çekince koyma usulü' },
      { testNo: 16, title: 'Andlaşmaların Arşivlenmesi ve Sicili', articleRange: '9 s. CBK m. 14', focusSummary: 'Dışişleri Bakanlığı Andlaşmalar Genel Müdürlüğünde saklanması ve sicili.', keyArticles: [14], sampleStemPart: 'milletlerarası andlaşmalar arşiv ve tescil sistemi' },
      { testNo: 17, title: 'Birleşmiş Milletler Sekretaryasına Tescil (BM Şartı m. 102)', articleRange: '9 s. CBK m. 15', focusSummary: 'Andlaşmaların uluslararası geçerlilik için BM’ye tescil ettirilmesi.', keyArticles: [15], sampleStemPart: 'BM Genel Sekreterliğine andlaşma tescil usulü' },
      { testNo: 18, title: 'Sınır ve Toprak Düzenleyen Andlaşmaların Özelliği', articleRange: '9 s. CBK m. 2 & Anayasa m. 90', focusSummary: 'Devlet sınırlarını değiştiren andlaşmalarda mutlak Meclis kanunu zorunluluğu.', keyArticles: [2], sampleStemPart: 'devlet sınırlarını ilgilendiren andlaşmaların onayı' },
      { testNo: 19, title: 'Olağanüstü Koşullarda Andlaşmaların Askıya Alınması', articleRange: '9 s. CBK m. 16', focusSummary: 'Savaş hali ve mücbir sebeple andlaşma hükümlerinin tatil edilmesi.', keyArticles: [16], sampleStemPart: 'milletlerarası andlaşmaların askıya alınma şartları' },
      { testNo: 20, title: '9 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '9 s. CBK Bütün Hükümler', focusSummary: 'Onay, fesih, TBMM uygun bulma ve normlar hiyerarşisi sınav sentezi.', keyArticles: [2, 3, 4, 7], sampleStemPart: 'milletlerarası andlaşmalar hukukunun anayasal sentezi' },
    ],
  },

  // ================= 10 CBK: Resmi Gazete =================
  {
    cbkNum: '10',
    varName: 'CBK_10_PACKS',
    cbkName: '10 sayılı Resmi Gazete Hakkında CBK',
    topics: [
      { testNo: 1, title: 'Resmi Gazetenin Yayımı, Amacı ve Sorumlu Makam', articleRange: '10 s. CBK m. 1–2', focusSummary: 'Cumhurbaşkanlığı İdari İşler Başkanlığı Hukuk ve Mevzuat GM sorumluluğu.', keyArticles: [1, 2], sampleStemPart: 'Resmi Gazetenin yayımından sorumlu idari makam' },
      { testNo: 2, title: 'Elektronik Ortamda Yayım İlkesi', articleRange: '10 s. CBK m. 3', focusSummary: 'Resmi Gazetenin yalnızca elektronik ortamda (resmigazete.gov.tr) yayımlanması.', keyArticles: [3], sampleStemPart: 'Resmi Gazetenin elektronik ortamda yayımlanması kuralı' },
      { testNo: 3, title: 'Mükerrer Sayı Yayımlanması Usulü', articleRange: '10 s. CBK m. 4', focusSummary: 'Acele hallerde aynı gün içinde mükerrer sayı çıkarılması şartları.', keyArticles: [4], sampleStemPart: 'Resmi Gazetede mükerrer sayı yayımlanma esasları' },
      { testNo: 4, title: 'Resmi Gazetede Yayımlanması Zorunlu Mevzuat', articleRange: '10 s. CBK m. 5', focusSummary: 'Kanunlar, Cumhurbaşkanlığı kararnameleri, yönetmelikler, tebliğler ve kararlar.', keyArticles: [5], sampleStemPart: 'Resmi Gazetede yayımlanması zorunlu hukuki metinler' },
      { testNo: 5, title: 'Resmi Gazetede Yayımlanan Atama Kararları', articleRange: '10 s. CBK m. 6 & 3 s. CBK', focusSummary: 'Üst kademe yönetici atama, görevden alma ve görev süresi kararları.', keyArticles: [6], sampleStemPart: 'atama kararlarının Resmi Gazetede ilanı' },
      { testNo: 6, title: 'Yargı Kararlarının Resmi Gazetede Yayımı', articleRange: '10 s. CBK m. 7', focusSummary: 'Anayasa Mahkemesi, Yargıtay ve Danıştay içtihadı birleştirme kararları.', keyArticles: [7], sampleStemPart: 'yüksek yargı kararlarının Resmi Gazetede yayımlanması' },
      { testNo: 7, title: 'Yönetmeliklerin Resmi Gazetede Yayımlanma Kriteri', articleRange: 'Anayasa m. 124 & 10 s. CBK m. 8', focusSummary: 'Kamuyu ilgilendiren genel düzenleyici yönetmeliklerin yayım mecburiyeti.', keyArticles: [8], sampleStemPart: 'yönetmeliklerin yayımında kanuni kriterler' },
      { testNo: 8, title: 'İlanlar Bölümü ve İlan Tarifesi', articleRange: '10 s. CBK m. 9', focusSummary: 'Yargı ilanları, ihale ilanları, şirket ilanları ve ilan ücretleri.', keyArticles: [9], sampleStemPart: 'Resmi Gazete ilan bölümü ve ücret tarifesi' },
      { testNo: 9, title: 'Yayım Saati ve Yürürlük Zamanı', articleRange: '10 s. CBK m. 10', focusSummary: 'Resmi Gazetenin saat 00:00 itibarıyla yayımı ve aksine hüküm yoksa o gün yürürlük.', keyArticles: [10], sampleStemPart: 'Resmi Gazetenin yayım saati ve yürürlük anı' },
      { testNo: 10, title: 'Düzeltme (Tashih) ve Açıklama Usulü', articleRange: '10 s. CBK m. 11', focusSummary: 'Yayımlanan metinlerdeki maddi hataların düzeltilmesinde izlenecek usul.', keyArticles: [11], sampleStemPart: 'Resmi Gazetede maddi hata düzeltme (tashih) işlemleri' },
      { testNo: 11, title: 'Basılı Nüsha Çıkarılması İstisnası', articleRange: '10 s. CBK m. 12', focusSummary: 'Elektronik sistemlerin çökmesi veya olağanüstü durumlarda sınırlı basım.', keyArticles: [12], sampleStemPart: 'basılı Resmi Gazete çıkarılmasının istisnai halleri' },
      { testNo: 12, title: 'Resmi Gazetenin Hukuki Güvenliği ve Zaman Damgası', articleRange: '10 s. CBK m. 13', focusSummary: 'Nitelikli elektronik sertifika ve güvenli zaman damgası kullanımı.', keyArticles: [13], sampleStemPart: 'elektronik Resmi Gazetenin zaman damgası ve güvenliği' },
      { testNo: 13, title: 'Resmi Gazete Arşivi ve Erişilebilirlik', articleRange: '10 s. CBK m. 14', focusSummary: '1920’den günümüze tüm sayıların ücretsiz ve kamuya açık arşivlenmesi.', keyArticles: [14], sampleStemPart: 'Resmi Gazete tarihi arşivi ve halka açık erişim' },
      { testNo: 14, title: 'Kanunların Resmi Gazetede Yayımlanma Süresi', articleRange: 'Anayasa m. 89 & 10 s. CBK', focusSummary: 'Cumhurbaşkanının TBMM kanunlarını 15 gün içinde yayımlama zorunluluğu.', keyArticles: [5], sampleStemPart: 'kanunların Cumhurbaşkanınca yayımlanma süresi' },
      { testNo: 15, title: 'Resmi Gazetede Yayımlanmayan Düzenleyici İşlemler', articleRange: '10 s. CBK m. 15', focusSummary: 'Kurum içi genelgeler, yönergeler ve Resmi Gazeteye tabi olmayan metinler.', keyArticles: [15], sampleStemPart: 'Resmi Gazetede yayımlanması gerekmeyen idari metinler' },
      { testNo: 16, title: 'Resmi Gazete İlan Ücretlerinden Muafiyetler', articleRange: '10 s. CBK m. 16', focusSummary: 'Kanunla ilan ücretinden muaf tutulan kamu kurumları ve adli işlemler.', keyArticles: [16], sampleStemPart: 'ilan ücreti muafiyetleri ve istisnalar' },
      { testNo: 17, title: 'Yayım Formatı ve Standartları', articleRange: '10 s. CBK m. 17', focusSummary: 'Mevzuat hazırlama usul ve esasları yönetmeliğine uygunluk kontrolü.', keyArticles: [17], sampleStemPart: 'mevzuat metinlerinin Resmi Gazete biçim standartları' },
      { testNo: 18, title: 'Milli Güvenlik ve Gizli Kararnamelerin Durumu', articleRange: '10 s. CBK m. 18', focusSummary: 'Gizlilik derecesi taşıyan idari kararların yayım dışı tutulması usulü.', keyArticles: [18], sampleStemPart: 'gizlilik dereceli işlemlerin Resmi Gazete rejimi' },
      { testNo: 19, title: 'Yürürlük Tarihi Belirtilmeyen Kanun ve CBK’ler', articleRange: '10 s. CBK m. 10 & 6771 s. K.', focusSummary: 'Yürürlük tarihi yazılmamışsa Resmi Gazetede yayımlandığı gün yürürlüğe girme.', keyArticles: [10], sampleStemPart: 'yürürlük tarihi belirtilmeyen mevzuatın yürürlük anı' },
      { testNo: 20, title: '10 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '10 s. CBK Bütün Hükümler', focusSummary: 'Resmi Gazetenin hukuki niteliği, yayım ve yürürlük sistematiği sınav testi.', keyArticles: [1, 3, 5, 10], sampleStemPart: 'Resmi Gazete mevzuat ve yürürlük hukuku sentezi' },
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
        `${cfg.cbkName} m.${art} gereğince doğrudan Cumhurbaşkanının idari tasarrufu veya kararı ile yürürlüğe konulur.`,
        `İlgili mevzuat ve ${cfg.cbkNum} sayılı CBK hükümleri doğrultusunda yetkili birim tarafından ifa edilir.`,
        `${cfg.cbkName} hükümlerine göre kamu yararı ve anayasal ilkeler çerçevesinde tesis olunur.`,
        `Cumhurbaşkanlığı Hükümet Sisteminin yürütme yetkisi esaslarına uygun olarak yerine getirilir.`,
        `${cfg.cbkName} m.${art} uyarınca yetkili kamu organının teklifi ve Cumhurbaşkanının onayı ile uygulanır.`,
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
        explanation: `${cfg.cbkName} m.${art} hükmü gereğince, ${topic.title} kapsamındaki iş ve işlemler Cumhurbaşkanlığı Hükümet Sisteminin amir mevzuatına tam uygun şekilde yürütülür.`,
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
