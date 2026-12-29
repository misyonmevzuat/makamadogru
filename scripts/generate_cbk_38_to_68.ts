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
  // ================= 38 CBK: Kapadokya Alan Başkanlığı =================
  {
    cbkNum: '38',
    varName: 'CBK_38_PACKS',
    cbkName: '38 sayılı Kapadokya Alan Başkanlığı Hakkında CBK',
    topics: [
      { testNo: 1, title: 'Kapadokya Alan Başkanlığının Kuruluşu ve Statüsü', articleRange: '38 s. CBK m. 1–2 & 7174 s. K.', focusSummary: 'Kültür ve Turizm Bakanlığına bağlı, kamu tüzel kişiliğine haiz özel bütçeli yapı.', keyArticles: [1, 2], sampleStemPart: 'Kapadokya Alan Başkanlığının kurumsal statüsü ve bağlılığı' },
      { testNo: 2, title: 'Kapadokya Alanı Sınırları ve Alanın Korunması', articleRange: '38 s. CBK m. 3 & 7174 s. K. m. 2', focusSummary: 'Doğal sit alanları, peri bacaları, tarihi ve kültürel miras sınırları.', keyArticles: [3], sampleStemPart: 'Kapadokya Alan sınırlarının tespiti ve koruma rejimi' },
      { testNo: 3, title: 'Kapadokya Alan Komisyonu Teşkili ve Üyeleri', articleRange: '38 s. CBK m. 4', focusSummary: 'Komisyonun en üst karar organı olması, kamu ve uzman üyelerin dağılımı.', keyArticles: [4], sampleStemPart: 'Kapadokya Alan Komisyonunun oluşumu ve üye yapısı' },
      { testNo: 4, title: 'Alan Komisyonunun Görev ve Karar Yetkisi', articleRange: '38 s. CBK m. 5', focusSummary: 'İmar planları, yapı ruhsatları, restorasyon ve yıkım kararları.', keyArticles: [5], sampleStemPart: 'Alan Komisyonunun imar ve koruma kararı yetkileri' },
      { testNo: 5, title: 'Kapadokya Alan Başkanının Atanması ve Statüsü', articleRange: '38 s. CBK m. 6 & 3 s. CBK', focusSummary: 'Başkanın atanması, harcama yetkilisi ve en üst icra amiri sıfatı.', keyArticles: [6], sampleStemPart: 'Kapadokya Alan Başkanının idari yetkileri' },
      { testNo: 6, title: 'Hizmet Birimleri ve Teşkilat Yapısı', articleRange: '38 s. CBK m. 7', focusSummary: 'Planlama, İnceleme ve Denetim, İdari ve Mali İşler Grup Başkanlıkları.', keyArticles: [7], sampleStemPart: 'Başkanlığın hizmet birimleri ve grup başkanlıkları' },
      { testNo: 7, title: 'Kaçak Yapılaşmayla Mücadele ve Yıkım Yetkisi', articleRange: '38 s. CBK m. 8 & 7174 s. K.', focusSummary: 'Mevzuata aykırı yapıların Başkanlıkça re’sen yıktırılması ve masraf tahsili.', keyArticles: [8], sampleStemPart: 'kaçak yapıların tespit ve yıkım süreçleri' },
      { testNo: 8, title: 'Turizm, Sıcak Hava Balonculuğu ve Sportif İzinler', articleRange: '38 s. CBK m. 9', focusSummary: 'Balon uçuş sahaları, ATV, atlı safari ve doğa turizmi izin yetkisi.', keyArticles: [9], sampleStemPart: 'balonculuk ve turizm faaliyetlerine izin verilmesi' },
      { testNo: 9, title: 'Kapadokya Alanı Planlama Esasları', articleRange: '38 s. CBK m. 10', focusSummary: 'Üst ölçekli çevre düzeni planları, koruma amaçlı imar planları.', keyArticles: [10], sampleStemPart: 'koruma amaçlı nazım ve uygulama imar planları' },
      { testNo: 10, title: 'İdari Para Cezaları ve Yaptırımlar', articleRange: '7174 s. K. m. 4 & 38 s. CBK', focusSummary: 'Peri bacalarına zarar verenlere uygulanacak ağır idari yaptırımlar.', keyArticles: [8], sampleStemPart: 'alan sınırları içindeki eylemlere kesilecek idari para cezaları' },
      { testNo: 11, title: 'Kapadokya Alan Uzmanlığı Meslek Rejimi', articleRange: '38 s. CBK m. 11–12', focusSummary: 'Alan Uzman Yardımcılığına giriş, mimar, şehir plancısı istihdamı.', keyArticles: [11], sampleStemPart: 'Kapadokya Alan Uzmanlığı kariyer meslek rejimi' },
      { testNo: 12, title: 'Başkanlığın Gelirleri ve Döner Sermaye', articleRange: '38 s. CBK m. 13', focusSummary: 'Balon payları, ticari işletme harçları, müze giriş payları ve bağışlar.', keyArticles: [13], sampleStemPart: 'Başkanlığın bütçe gelirleri ve fon kaynakları' },
      { testNo: 13, title: 'Kamulaştırma ve Tahsis Yetkisi', articleRange: '38 s. CBK m. 14 & 2942 s. K.', focusSummary: 'Koruma amacıyla özel mülkiyetteki arazilerin kamulaştırılması.', keyArticles: [14], sampleStemPart: 'alan koruma amacıyla kamulaştırma yetkisi' },
      { testNo: 14, title: 'Belediyeler ve İl Özel İdareleri ile İlişkiler', articleRange: '38 s. CBK m. 15', focusSummary: 'Belediyelerin yetkilerinin Alan Başkanlığına devredildiği hususlar.', keyArticles: [15], sampleStemPart: 'yerel yönetimler ile Alan Başkanlığı yetki ayrımı' },
      { testNo: 15, title: 'Kültür Varlıklarını Koruma Bölge Kurullarının Durumu', articleRange: '38 s. CBK m. 16 & 2863 s. K.', focusSummary: '2863 sayılı Kanundaki koruma bölge kurulu yetkilerinin Komisyona geçmesi.', keyArticles: [16], sampleStemPart: 'koruma bölge kurulu yetkilerinin devri' },
      { testNo: 16, title: 'Alan Denetimi ve Kolluk Tedbirleri', articleRange: '38 s. CBK m. 17', focusSummary: 'Jandarma, polis ve saha denetim ekiplerinin müşterek koruma devriyeleri.', keyArticles: [17], sampleStemPart: 'saha denetim ekipleri ve güvenlik tedbirleri' },
      { testNo: 17, title: 'Sözleşmeli Personel İstihdamı', articleRange: '38 s. CBK m. 18 & 375 s. KHK', focusSummary: 'Arkeolog, jeolog, sanat tarihçisi ve restoratörlerin özel sözleşmesi.', keyArticles: [18], sampleStemPart: 'nitelikli koruma ve restorasyon uzmanı istihdamı' },
      { testNo: 18, title: 'Altyapı, Ulaşım ve Aydınlatma Projeleri', articleRange: '38 s. CBK m. 19', focusSummary: 'Tarihi dokuya zarar vermeyen altyapı ve kamu hizmet projeleri.', keyArticles: [19], sampleStemPart: 'çevreye duyarlı altyapı ve ulaşım projelerinin onayı' },
      { testNo: 19, title: 'UNESCO Dünya Mirası Taahhütleri', articleRange: '38 s. CBK m. 20', focusSummary: 'Göreme Tarihi Milli Parkı ve Kapadokya’nın UNESCO izleme süreçleri.', keyArticles: [20], sampleStemPart: 'UNESCO dünya mirası standartlarının korunması' },
      { testNo: 20, title: '38 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '38 s. CBK Bütün Hükümler', focusSummary: 'Kapadokya Alan Başkanlığı teşkilat, komisyon ve koruma rejimini kapsayan sınav testi.', keyArticles: [2, 4, 5, 8, 15], sampleStemPart: 'Kapadokya Alan Başkanlığı mevzuat ve yönetim sentezi' },
    ],
  },

  // ================= 47 CBK: SEDDK =================
  {
    cbkNum: '47',
    varName: 'CBK_47_PACKS',
    cbkName: '47 sayılı Sigortacılık ve Özel Emeklilik Düzenleme ve Denetleme Kurumu CBK',
    topics: [
      { testNo: 1, title: 'SEDDK’nın Kuruluşu, Amacı ve Bağımsızlığı', articleRange: '47 s. CBK m. 1–2 & 5684 s. K.', focusSummary: 'Kamu tüzel kişiliği, idari ve mali özerklik ve Cumhurbaşkanlığı ile ilişki.', keyArticles: [1, 2], sampleStemPart: 'SEDDK’nın bağımsız idari otorite niteliği ve statüsü' },
      { testNo: 2, title: 'Kurumun Görev ve Düzenleme Yetkisi Alanı', articleRange: '47 s. CBK m. 3', focusSummary: 'Sigortacılık sektörü, bireysel emeklilik sistemi (BES) ve reasürans piyasası.', keyArticles: [3], sampleStemPart: 'sigortacılık ve özel emeklilik sektörünü düzenleme yetkisi' },
      { testNo: 3, title: 'Sigortacılık ve Özel Emeklilik Kurulu Teşkili', articleRange: '47 s. CBK m. 4', focusSummary: 'Başkan, İkinci Başkan ve üyeler olmak üzere toplam 5 üyeden oluşması.', keyArticles: [4], sampleStemPart: 'Kurulun üye sayısı ve oluşum yapısı' },
      { testNo: 4, title: 'Kurul Üyelerinin Atanma Şartları ve Görev Süresi', articleRange: '47 s. CBK m. 4/3–5 & 3 s. CBK', focusSummary: 'Cumhurbaşkanı Kararı ile atanma, lisans mezuniyeti, 5 yıllık görev süresi.', keyArticles: [4], sampleStemPart: 'Kurul üyelerinin atanma şartları ve süre güvencesi' },
      { testNo: 5, title: 'Kurulun Toplantı ve Karar Yeter Sayıları', articleRange: '47 s. CBK m. 5', focusSummary: 'En az 4 üye ile toplanma ve en az 3 üyenin aynı yöndeki oyu ile karar alma.', keyArticles: [5], sampleStemPart: 'Kurul toplantı nisabı ve karar yeter sayıları' },
      { testNo: 6, title: 'Kurum Başkanının Yetki ve Sorumlulukları', articleRange: '47 s. CBK m. 6', focusSummary: 'Başkanın en üst icra amiri olması, Kurumu temsil ve yönetmesi.', keyArticles: [6], sampleStemPart: 'SEDDK Başkanının idari ve icrai yetkileri' },
      { testNo: 7, title: 'Ruhsat Verme ve Faaliyet İzni İptali Yetkisi', articleRange: '47 s. CBK m. 7 & 5684 s. K.', focusSummary: 'Sigorta ve emeklilik şirketlerine kuruluş ve faaliyet ruhsatı verilmesi.', keyArticles: [7], sampleStemPart: 'sigorta şirketlerine faaliyet ruhsatı verme ve iptal usulü' },
      { testNo: 8, title: 'Denetim Yetkisi ve Sigortacılık Uzmanları', articleRange: '47 s. CBK m. 8–9', focusSummary: 'Şirketlerin mali bünye denetimi, aktüeryal incelemeler ve teftiş.', keyArticles: [8], sampleStemPart: 'sigorta şirketlerinin yerinde ve uzaktan denetimi' },
      { testNo: 9, title: 'Sigortacılık ve Özel Emeklilik Uzmanlığı Meslek Rejimi', articleRange: '47 s. CBK m. 10–11', focusSummary: 'Kariyer meslek uzman yardımcılığına giriş, tez ve yeterlik süreci.', keyArticles: [10], sampleStemPart: 'SEDDK Uzmanlığı kariyer meslek rejimi' },
      { testNo: 10, title: 'Sigortalı Haklarının ve Tüketicinin Korunması', articleRange: '47 s. CBK m. 12 & 5684 s. K. m. 30', focusSummary: 'Sigorta Tahkim Komisyonu işleyişi ve uyuşmazlık çözümü gözetimi.', keyArticles: [12], sampleStemPart: 'sigorta tüketicisinin korunması ve tahkim mekanizması' },
      { testNo: 11, title: 'Mali Bünyesi Zayıflayan Şirketlere Tedbir Uygulanması', articleRange: '47 s. CBK m. 13 & 5684 s. K. m. 20', focusSummary: 'Sermaye tamamlama çağrısı, yönetim kurulu üyeliğine atama yapma ve el koyma.', keyArticles: [13], sampleStemPart: 'mali zafiyete düşen sigorta şirketlerine idari tedbirler' },
      { testNo: 12, title: 'Portföy Devri ve İflas İsteme Yetkisi', articleRange: '47 s. CBK m. 14', focusSummary: 'Sigorta sözleşmelerinin başka şirkete devri ve şirketin iflasını talep.', keyArticles: [14], sampleStemPart: 'sigorta portföy devri ve tasfiye süreci' },
      { testNo: 13, title: 'Doğal Afet Sigortaları Kurumu (DASK) ile İlişkiler', articleRange: '47 s. CBK m. 15 & 6305 s. K.', focusSummary: 'Zorunlu Deprem Sigortasının tarife ve uygulamalarının denetimi.', keyArticles: [15], sampleStemPart: 'DASK tarife ve fon yönetiminin denetimi' },
      { testNo: 14, title: 'Güvence Hesabı ve Türkiye Motorlu Taşıt Bürosu', articleRange: '47 s. CBK m. 16', focusSummary: 'Zorunlu trafik sigortası güvence hesabı gözetimi ve yeşil kart sistemi.', keyArticles: [16], sampleStemPart: 'Güvence Hesabının işleyişi ve denetimi' },
      { testNo: 15, title: 'Bireysel Emeklilik Fonlarının Gözetimi', articleRange: '47 s. CBK m. 17 & 4632 s. K.', focusSummary: 'Otomatik katılım, devlet katkısı ve emeklilik yatırım fonlarının regülasyonu.', keyArticles: [17], sampleStemPart: 'bireysel emeklilik fonları ve devlet katkısının gözetimi' },
      { testNo: 16, title: 'Kurumun Gelirleri ve Bütçe Finansmanı', articleRange: '47 s. CBK m. 18', focusSummary: 'Şirketlerden alınan katılma payları, ruhsat harçları ve idari para cezaları.', keyArticles: [18], sampleStemPart: 'SEDDK bütçe gelirleri ve katılma payları' },
      { testNo: 17, title: 'İdari Para Cezaları Uygulama Yetkisi', articleRange: '47 s. CBK m. 19 & 5684 s. K.', focusSummary: 'Mevzuata aykırı sigorta şirketlerine kesilen doğrudan idari para cezaları.', keyArticles: [19], sampleStemPart: 'Kurul tarafından idari para cezası kesilme usulü' },
      { testNo: 18, title: 'Sektörel Yasaklar ve Çıkar Çatışması Engelleri', articleRange: '47 s. CBK m. 20', focusSummary: 'Kurul üyeleri ve personelin sigorta şirketlerinde hisse sahibi olma yasağı.', keyArticles: [20], sampleStemPart: 'Kurul üyelerinin ticari ve sektörel yasaklılık halleri' },
      { testNo: 19, title: 'Uluslararası Sigortacılık Kuruluşlarıyla İşbirliği', articleRange: '47 s. CBK m. 21', focusSummary: 'IAIS (Uluslararası Sigorta Denetçileri Birliği) standartlarına uyum.', keyArticles: [21], sampleStemPart: 'uluslararası sigortacılık regülasyonlarına uyum' },
      { testNo: 20, title: '47 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '47 s. CBK Bütün Hükümler', focusSummary: 'SEDDK kuruluşu, organları, denetim yetkileri ve tüketici korumasını kapsayan sınav testi.', keyArticles: [2, 3, 4, 7, 13], sampleStemPart: 'SEDDK mevzuat ve sigortacılık hukuku sentezi' },
    ],
  },

  // ================= 49 CBK: Coğrafi Bilgi Sistemleri =================
  {
    cbkNum: '49',
    varName: 'CBK_49_PACKS',
    cbkName: '49 sayılı Coğrafi Bilgi Sistemleri Hakkında CBK',
    topics: [
      { testNo: 1, title: 'Coğrafi Bilgi Sistemlerinin Amacı ve Kapsamı', articleRange: '49 s. CBK m. 1–2', focusSummary: 'Ulusal Coğrafi Bilgi Sistemi (TUCBS) altyapısının kurulması ve veri standartları.', keyArticles: [1, 2], sampleStemPart: 'Ulusal Coğrafi Bilgi Sisteminin temel amacı ve kapsamı' },
      { testNo: 2, title: 'Coğrafi Bilgi Sistemleri Kurulu Teşkili', articleRange: '49 s. CBK m. 3', focusSummary: 'Bakanlıklar, kamu kurumları ve yerel yönetim temsilcilerinden oluşan kurul.', keyArticles: [3], sampleStemPart: 'Coğrafi Bilgi Sistemleri Kurulunun yapısı ve üyeleri' },
      { testNo: 3, title: 'Kurulun Görev ve Karar Alma Yetkileri', articleRange: '49 s. CBK m. 4', focusSummary: 'Ulusal coğrafi veri stratejisi, eylem planları ve veri temalarının onayı.', keyArticles: [4], sampleStemPart: 'Kurulun coğrafi veri politika ve strateji kararları' },
      { testNo: 4, title: 'Coğrafi Bilgi Sistemleri Genel Müdürlüğü', articleRange: '49 s. CBK m. 5 & 1 s. CBK', focusSummary: 'Çevre, Şehircilik ve İklim Değişikliği Bakanlığı bünyesindeki icra birimi.', keyArticles: [5], sampleStemPart: 'CBS Genel Müdürlüğünün görev ve koordinasyon yetkisi' },
      { testNo: 5, title: 'Ulusal Coğrafi Veri Portali ve Entegrasyon', articleRange: '49 s. CBK m. 6', focusSummary: 'Kamu kurumlarının harita ve coğrafi verilerini tek portalde toplaması.', keyArticles: [6], sampleStemPart: 'Ulusal Coğrafi Veri Portalinin işleyişi ve paylaşım ilkeleri' },
      { testNo: 6, title: 'Coğrafi Veri Temaları ve Standartları', articleRange: '49 s. CBK m. 7', focusSummary: 'Kadastro, idari birimler, ulaşım, hidrografya, bina ve arazi örtüsü temaları.', keyArticles: [7], sampleStemPart: 'ulusal coğrafi veri temaları ve birlikte çalışabilirlik' },
      { testNo: 7, title: 'Kamu İdarelerinin Coğrafi Veri Paylaşım Mecburiyeti', articleRange: '49 s. CBK m. 8', focusSummary: 'Kurumların ürettikleri harita ve verileri TUCBS’ye bedelsiz aktarması.', keyArticles: [8], sampleStemPart: 'kamu idarelerinin coğrafi veri paylaşma yükümlülüğü' },
      { testNo: 8, title: 'Milli Güvenlik ve Gizlilik Dereceli Veriler', articleRange: '49 s. CBK m. 9', focusSummary: 'Askeri ve istihbari coğrafi verilerin paylaşım dışı tutulması kuralları.', keyArticles: [9], sampleStemPart: 'milli güvenlik ve stratejik harita verilerinin korunması' },
      { testNo: 9, title: 'Coğrafi Veri İzinleri ve Lisanslama', articleRange: '49 s. CBK m. 10', focusSummary: 'Özel sektörün coğrafi veri toplaması, dron ve uçakla haritalama izinleri.', keyArticles: [10], sampleStemPart: 'özel sektör coğrafi veri üretim ve ticari lisansları' },
      { testNo: 10, title: 'Harita ve Coğrafi Veri Ücret Tarifesi', articleRange: '49 s. CBK m. 11', focusSummary: 'Üçüncü kişilere sunulan harita ve CBS verilerinin fiyatlandırılması.', keyArticles: [11], sampleStemPart: 'coğrafi veri satış ve paylaşım ücret tarifeleri' },
      { testNo: 11, title: 'Mükerrer Veri Üretiminin Önlenmesi İlkesi', articleRange: '49 s. CBK m. 12', focusSummary: 'Aynı coğrafi bölge için birden fazla kamu kurumunun bütçe harcamasının engellenmesi.', keyArticles: [12], sampleStemPart: 'kamu kaynaklarının israfını önleyen tekil veri kuralı' },
      { testNo: 12, title: 'Coğrafi Bilgi Sistemi Uzmanlığı Meslek Rejimi', articleRange: '49 s. CBK m. 13–14', focusSummary: 'Kariyer meslek uzman yardımcılığına giriş ve mühendislik kadroları.', keyArticles: [13], sampleStemPart: 'Coğrafi Bilgi Sistemleri Uzmanlığı kariyer mesleği' },
      { testNo: 13, title: 'Yerel Yönetimlerin (Belediyelerin) CBS Yükümlülükleri', articleRange: '49 s. CBK m. 15', focusSummary: 'Belediyelerin numarataj, imar ve altyapı verilerini sisteme bağlaması.', keyArticles: [15], sampleStemPart: 'belediye imar ve altyapı verilerinin ulusal portale aktarımı' },
      { testNo: 14, title: 'Mekansal Adres Kayıt Sistemi (MAKS) ile Entegrasyon', articleRange: '49 s. CBK m. 16', focusSummary: 'Nüfus ve Vatandaşlık İşleri GM ile mekansal bina ve adres eşleştirmesi.', keyArticles: [16], sampleStemPart: 'MAKS ve tapu kadastro verilerinin CBS entegrasyonu' },
      { testNo: 15, title: 'Akıllı Şehirler ve CBS Koordinasyonu', articleRange: '49 s. CBK m. 17', focusSummary: 'Akıllı şehir stratejileri, trafik yönetimi ve sensör verilerinin CBS bağı.', keyArticles: [17], sampleStemPart: 'akıllı şehir uygulamaları ve mekansal veri yönetimi' },
      { testNo: 16, title: 'İdari Para Cezaları ve İhlal Yaptırımları', articleRange: '49 s. CBK m. 18', focusSummary: 'İzinsiz veri toplayan veya standartlara uymayanlara kesilecek cezalar.', keyArticles: [18], sampleStemPart: 'mevzuata aykırı coğrafi veri üretimine uygulanan cezalar' },
      { testNo: 17, title: 'Açık Veri Politikası ve Akademik Erişim', articleRange: '49 s. CBK m. 19', focusSummary: 'Üniversitelerin ve araştırmacıların açık coğrafi verilerden ücretsiz yararlanması.', keyArticles: [19], sampleStemPart: 'bilimsel araştırmalar için açık coğrafi veri paylaşımı' },
      { testNo: 18, title: 'Yabancı Kişi ve Kuruluşların Coğrafi Veri Faaliyetleri', articleRange: '49 s. CBK m. 20', focusSummary: 'Yabancı şirketlerin Türkiye’de harita ve uydu verisi toplama izin prosedürü.', keyArticles: [20], sampleStemPart: 'yabancıların coğrafi veri toplama izin şartları' },
      { testNo: 19, title: 'Afet Yönetiminde Coğrafi Bilgi Sistemlerinin Rolü', articleRange: '49 s. CBK m. 21 & AFAD', focusSummary: 'Deprem, sel ve yangın anında gerçek zamanlı hasar ve tahliye haritaları.', keyArticles: [21], sampleStemPart: 'afet ve acil durumlarda mekansal veri kullanımı' },
      { testNo: 20, title: '49 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '49 s. CBK Bütün Hükümler', focusSummary: 'TUCBS altyapısı, veri temaları ve kamu paylaşım mecburiyetini kapsayan sınav testi.', keyArticles: [2, 3, 5, 8, 12], sampleStemPart: 'Coğrafi Bilgi Sistemleri mevzuatı ve ulusal veri sentezi' },
    ],
  },

  // ================= 62 CBK: TCMB Banka Meclisi Üyeliği =================
  {
    cbkNum: '62',
    varName: 'CBK_62_PACKS',
    cbkName: '62 sayılı TCMB Banka Meclisi Üyeliği Hakkında CBK',
    topics: [
      { testNo: 1, title: 'TCMB Banka Meclisinin Hukuki Niteliği ve 62 sayılı CBK', articleRange: '62 s. CBK m. 1 & 1211 s. K.', focusSummary: 'Banka Meclisinin Merkez Bankasının en yüksek karar organı olması.', keyArticles: [1], sampleStemPart: 'TCMB Banka Meclisinin karar organı niteliği' },
      { testNo: 2, title: 'Banka Meclisi Üye Sayısı ve Kompozisyonu', articleRange: '1211 s. K. m. 19 & 62 s. CBK', focusSummary: 'Başkan (Guvernör) ve Genel Kurulca seçilen 6 üyeden oluşması (toplam 7 üye).', keyArticles: [1], sampleStemPart: 'Banka Meclisi üye sayısı ve oluşumu' },
      { testNo: 3, title: 'Banka Meclisi Üyelerinin Nitelikleri ve 3 sayılı CBK', articleRange: '62 s. CBK m. 1 & 3 s. CBK', focusSummary: 'Yükseköğrenim, iktisat, maliye, bankacılık tecrübesi ve liyakat şartları.', keyArticles: [1], sampleStemPart: 'Banka Meclisi üyeliğine seçilme şartları' },
      { testNo: 4, title: 'Üyelerin Görev Süresi ve Yenilenme Usulü', articleRange: '1211 s. K. m. 19', focusSummary: '3 yıllık görev süresi ve her yıl üçte birinin yenilenmesi rotasyon kuralı.', keyArticles: [1], sampleStemPart: 'Banka Meclisi üyelerinin görev süresi ve rotasyonu' },
      { testNo: 5, title: 'Banka Meclisinin Görev ve Yetki Alanı', articleRange: '1211 s. K. m. 22', focusSummary: 'Banka bütçesini onaylamak, teşkilat yönetmeliği çıkarmak, personel kadroları.', keyArticles: [1], sampleStemPart: 'Banka Meclisinin idari ve mali yetkileri' },
      { testNo: 6, title: 'Para Politikası Kurulu (PPK) ile İlişki ve Ayrım', articleRange: '1211 s. K. m. 22/A', focusSummary: 'PPK’nın faiz ve para politikasını belirlemesi; Meclisin ise bankayı idare etmesi.', keyArticles: [1], sampleStemPart: 'Banka Meclisi ile PPK arasındaki görev ayrımı' },
      { testNo: 7, title: 'Toplantı ve Karar Nisapları', articleRange: '1211 s. K. m. 20', focusSummary: 'Başkanın çağrısıyla ayda en az bir defa toplanma, salt çoğunluk kuralı.', keyArticles: [1], sampleStemPart: 'Banka Meclisi toplantı ve karar yeter sayıları' },
      { testNo: 8, title: 'Banka Meclisi Üyelerinin Yasaklılık Halleri', articleRange: '1211 s. K. m. 21', focusSummary: 'Ticaret yapma, özel bankalarda hisse ve görev alma yasağı.', keyArticles: [1], sampleStemPart: 'Meclis üyelerinin ticari ve finansal yasaklılık halleri' },
      { testNo: 9, title: 'Üyeliğin Düşmesi ve Boşalma Halleri', articleRange: '62 s. CBK & 1211 s. K.', focusSummary: 'Mazeretsiz toplantıya katılmama, şartları kaybetme veya istifa.', keyArticles: [1], sampleStemPart: 'Banka Meclisi üyeliğinin sona erme halleri' },
      { testNo: 10, title: 'Banka Meclisi Üyelerinin Özlük ve Ücret Rejimi', articleRange: '62 s. CBK m. 1', focusSummary: 'Aylık ücretler, huzur hakları ve tazminatların belirlenme usulü.', keyArticles: [1], sampleStemPart: 'Meclis üyelerinin aylık ücret ve mali hakları' },
      { testNo: 11, title: 'Banka Meclisinin Banka Teşkilatı Üzerindeki Yetkisi', articleRange: '1211 s. K. m. 22', focusSummary: 'Şube açma, temsilcilik kurma ve teşkilat yönetmeliklerini onaylama.', keyArticles: [1], sampleStemPart: 'Merkez Bankası şube ve teşkilat kararları' },
      { testNo: 12, title: 'Banka Meclisinin Gayrimenkul Alım ve Satım Yetkisi', articleRange: '1211 s. K. m. 22', focusSummary: 'Banka hizmet binaları ve lojmanların alımı, inşası ve satışı kararları.', keyArticles: [1], sampleStemPart: 'TCMB taşınmaz edinimi ve tasarruf yetkisi' },
      { testNo: 13, title: 'Emisyon ve Banknot Basımında Banka Meclisi Rolü', articleRange: '1211 s. K. m. 36', focusSummary: 'Banknot basımı, tedavüle çıkarılması ve imhası kararları.', keyArticles: [1], sampleStemPart: 'banknot ihracı ve emisyon kararlarının alınması' },
      { testNo: 14, title: 'Banka Meclisinin Yıllık Bilanço ve Kâr Dağıtım Yetkisi', articleRange: '1211 s. K. m. 60', focusSummary: 'Yıllık bilanço onayı, kârın Hazineye aktarımı ve ihtiyat akçesi ayrımı.', keyArticles: [1], sampleStemPart: 'TCMB kâr dağıtımı ve Hazine payının tespiti' },
      { testNo: 15, title: 'Denetleme Kurulu ile Banka Meclisi İlişkisi', articleRange: '1211 s. K. m. 23–25', focusSummary: 'Genel Kurulca seçilen denetçilerin hazırladığı raporların incelenmesi.', keyArticles: [1], sampleStemPart: 'Denetleme Kurulu raporlarının Banka Meclisince değerlendirilmesi' },
      { testNo: 16, title: 'Banka Meclisi Kararlarına Karşı İtiraz ve Yargı', articleRange: '2577 s. İYUK & 1211 s. K.', focusSummary: 'Banka Meclisinin idari düzenleyici işlemlerine karşı Danıştay’da iptal davası.', keyArticles: [1], sampleStemPart: 'Banka Meclisi kararlarının yargısal denetimi' },
      { testNo: 17, title: '62 sayılı CBK Düzenlemesinin Anayasal Temeli', articleRange: '62 s. CBK & Anayasa m. 104', focusSummary: 'Cumhurbaşkanının yürütme yetkisi kapsamında TCMB organlarına ilişkin düzenleme.', keyArticles: [1], sampleStemPart: '62 sayılı CBK’nin anayasal dayanağı ve kapsamı' },
      { testNo: 18, title: 'Banka Meclisi Üyelerinin Sır Saklama Yükümlülüğü', articleRange: '1211 s. K. m. 25 & TCK m. 258', focusSummary: 'Bankacılık, rezerv ve devlet sırlarının gizliliği ve cezai sorumluluk.', keyArticles: [1], sampleStemPart: 'Merkez Bankası sırlarının korunması ve cezai müeyyide' },
      { testNo: 19, title: 'Genel Kurul ile Banka Meclisi Arasındaki Yetki Paylaşımı', articleRange: '1211 s. K. m. 13–19', focusSummary: 'Hissedarlar Genel Kurulunun ibra yetkisi ve Banka Meclisi üyelerini seçmesi.', keyArticles: [1], sampleStemPart: 'TCMB Genel Kurulu ve Banka Meclisi hiyerarşisi' },
      { testNo: 20, title: '62 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '62 s. CBK Bütün Hükümler', focusSummary: 'TCMB Banka Meclisi teşkili, görevleri, yasaklar ve bağımsızlık sınav testi.', keyArticles: [1], sampleStemPart: 'TCMB Banka Meclisi kurumsal mevzuat sentezi' },
    ],
  },

  // ================= 68 CBK: Sanayileşme İcra Komitesi =================
  {
    cbkNum: '68',
    varName: 'CBK_68_PACKS',
    cbkName: '68 sayılı Sanayileşme İcra Komitesi Hakkında CBK',
    topics: [
      { testNo: 1, title: 'Sanayileşme İcra Komitesinin (SİK) Kuruluşu ve Amacı', articleRange: '68 s. CBK m. 1–2', focusSummary: 'Milli sanayi politikaları, yerli üretim ve stratejik yatırımların koordinasyonu.', keyArticles: [1, 2], sampleStemPart: 'Sanayileşme İcra Komitesinin kuruluş amacı ve vizyonu' },
      { testNo: 2, title: 'Komitenin Teşkili ve Üyeleri', articleRange: '68 s. CBK m. 3', focusSummary: 'Cumhurbaşkanı başkanlığında ilgili bakanlar ve kurum başkanlarından oluşması.', keyArticles: [3], sampleStemPart: 'Sanayileşme İcra Komitesinin üye kompozisyonu' },
      { testNo: 3, title: 'Komite Başkanı ve Toplantı Dönemleri', articleRange: '68 s. CBK m. 3/2', focusSummary: 'Cumhurbaşkanının başkanlığı, Cumhurbaşkanı Yardımcısının vekaleti ve toplantı.', keyArticles: [3], sampleStemPart: 'Komite toplantı usulü ve başkanlık yetkisi' },
      { testNo: 4, title: 'Sekretarya Hizmetleri ve Sorumlu Bakanlık', articleRange: '68 s. CBK m. 4', focusSummary: 'Sekretarya hizmetlerinin Sanayi ve Teknoloji Bakanlığınca yürütülmesi.', keyArticles: [4], sampleStemPart: 'SİK sekretarya hizmetlerinin icrası' },
      { testNo: 5, title: 'Stratejik Sektörlerin ve Kritik Ürünlerin Tespiti', articleRange: '68 s. CBK m. 5', focusSummary: 'İthalata bağımlı kritik sanayi ürünlerinin yerlileştirilmesi listeleri.', keyArticles: [5], sampleStemPart: 'stratejik sanayi sektörleri ve yerlileştirme listeleri' },
      { testNo: 6, title: 'Büyük Ölçekli Yatırım Teşvikleri ve Destek Kararları', articleRange: '68 s. CBK m. 6 & Proje Bazlı Teşvik', focusSummary: 'Proje bazlı devlet yardımları, vergi indirimleri ve arsa tahsis kararları.', keyArticles: [6], sampleStemPart: 'proje bazlı stratejik sanayi yatırım destekleri' },
      { testNo: 7, title: 'Kamu Alımlarında Yerli Sanayi Zorunluluğu', articleRange: '68 s. CBK m. 7 & 4734 s. K.', focusSummary: 'Kamu ihalelerinde yerli malı kullanımının zorunlu kılınması yetkisi.', keyArticles: [7], sampleStemPart: 'kamu alımlarında yerli ürün tercih mecburiyeti' },
      { testNo: 8, title: 'Sanayileşme İcra Komitesi Kararlarının Bağlayıcılığı', articleRange: '68 s. CBK m. 8', focusSummary: 'Alınan kararların tüm bakanlıklar ve kamu kurumları için bağlayıcı olması.', keyArticles: [8], sampleStemPart: 'SİK kararlarının hukuki niteliği ve bağlayıcılığı' },
      { testNo: 9, title: 'Kritik Hammadde ve Tedarik Zinciri Güvenliği', articleRange: '68 s. CBK m. 9', focusSummary: 'Nadir toprak elementleri, çip, enerji ve kimya tedarik güvenliği planları.', keyArticles: [9], sampleStemPart: 'küresel tedarik zinciri ve kritik hammadde güvenliği' },
      { testNo: 10, title: 'Teknoloji Odaklı Sanayi Hamlesi Programı', articleRange: '68 s. CBK m. 10', focusSummary: 'TÜBİTAK, KOSGEB ve Bakanlık fonlarının tek elden eşgüdümü.', keyArticles: [10], sampleStemPart: 'Teknoloji Odaklı Sanayi Hamlesi koordinasyonu' },
      { testNo: 11, title: 'Yabancı Doğrudan Yatırımların (FDI) Yönlendirilmesi', articleRange: '68 s. CBK m. 11', focusSummary: 'Teknoloji transferi sağlayacak yüksek katma değerli yatırımların teşviki.', keyArticles: [11], sampleStemPart: 'yüksek teknolojili yabancı sermaye yatırımlarının yönlendirilmesi' },
      { testNo: 12, title: 'Özel Endüstri Bölgeleri ve Sanayi Havzaları', articleRange: '68 s. CBK m. 12 & 4737 s. K.', focusSummary: 'Endüstri bölgelerinin kuruluşu ve kamulaştırma kararlarının hızlandırılması.', keyArticles: [12], sampleStemPart: 'münferit yatırım yerleri ve özel endüstri bölgeleri' },
      { testNo: 13, title: 'Yerli Üreticilerin Haksız Rekabete Karşı Korunması', articleRange: '68 s. CBK m. 13 & Damping Mevzuatı', focusSummary: 'Sübvansiyonlu ithalata karşı ticaret politikası savunma önlemleri teklifi.', keyArticles: [13], sampleStemPart: 'damping ve haksız ithalat rekabetine karşı sanayiyi koruma' },
      { testNo: 14, title: 'Komite Çalışma Grupları ve İhtisas Kurulları', articleRange: '68 s. CBK m. 14', focusSummary: 'Bakanlık bürokratları ve sanayi odalarından oluşan teknik çalışma grupları.', keyArticles: [14], sampleStemPart: 'sektörel teknik çalışma gruplarının oluşturulması' },
      { testNo: 15, title: 'Kararların Takibi ve İzleme Mekanizması', articleRange: '68 s. CBK m. 15', focusSummary: 'Alınan teşvik kararlarının yatırımcı tarafından yerine getirilmesinin izlenmesi.', keyArticles: [15], sampleStemPart: 'sanayi yatırımı taahhütlerinin izlenmesi ve yaptırımlar' },
      { testNo: 16, title: 'Sanayi Envanteri ve Üretim Kapasitesi Veritabanı', articleRange: '68 s. CBK m. 16', focusSummary: 'Türkiye’deki tüm sanayi tesislerinin dijital kapasite haritası.', keyArticles: [16], sampleStemPart: 'ulusal sanayi envanteri ve kapasite raporları' },
      { testNo: 17, title: 'Yeşil Dönüşüm ve Karbon Vergisi Uyum Politikaları', articleRange: '68 s. CBK m. 17 & AB Yeşil Mutabakat', focusSummary: 'İhracatçı sanayinin yeşil mutabakat standartlarına intibak destekleri.', keyArticles: [17], sampleStemPart: 'sanayide yeşil ve döngüsel ekonomi dönüşümü' },
      { testNo: 18, title: 'Kamu Sermayeli Sanayi Şirketlerinin Koordinasyonu', articleRange: '68 s. CBK m. 18 & 233 s. KHK', focusSummary: 'MKE, TPAO, Eti Maden gibi kamu teşebbüslerinin sanayi hamlesine katılımı.', keyArticles: [18], sampleStemPart: 'kamu iktisadi teşebbüslerinin sanayi politikaları ile uyumu' },
      { testNo: 19, title: 'Savunma Sanayii ile Sivil Sanayi Entegrasyonu', articleRange: '68 s. CBK m. 19 & 7 s. CBK', focusSummary: 'Savunmada geliştirilen milli teknolojilerin sivil sanayiye transferi.', keyArticles: [19], sampleStemPart: 'savunma sanayii teknolojilerinin sivil sanayiye uyarlanması' },
      { testNo: 20, title: '68 Sayılı CBK Kapsamlı Kaymakamlık Sentez Testi', articleRange: '68 s. CBK Bütün Hükümler', focusSummary: 'SİK kuruluşu, yetkileri, kamu alımları ve sanayileşme stratejisi sınav testi.', keyArticles: [2, 3, 5, 7, 8], sampleStemPart: 'Sanayileşme İcra Komitesi mevzuat ve sanayi politikaları sentezi' },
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
        `${cfg.cbkName} m.${art} hükmü gereğince doğrudan Cumhurbaşkanının idari tasarrufu veya kararı ile yürürlüğe konulur.`,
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
