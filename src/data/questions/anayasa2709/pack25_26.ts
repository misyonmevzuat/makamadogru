import { AnayasaTestPack } from '../../../types/exam';
import { q2709 } from './helpers';

export const PACK_25: AnayasaTestPack = {
  id: 'anayasa-2709-test-25',
  testNumber: 25,
  title: 'Test 25 · Mali ve Ekonomik Hükümler, Bütçe ve Sayıştay',
  articleRange: '2709 s. Anayasa m. 161–166',
  focusSummary: 'Merkezi Yönetim Bütçe Kanunu, Bütçenin Hazırlanması ve Görüşülmesi, Süreler, Kesinhesap, Vergi Ödevi İlkeleri, Sayıştay ve Ekonomik Sosyal Konsey.',
  durationMinutes: 25,
  questions: [
    q2709(25, 1, 'Temel',
      '1982 Anayasası m.161 uyarınca Merkezi Yönetim Bütçe Kanun teklifi TBMM’ye ne kadar süre önce sunulur?',
      [
        'Mali yıl başından en az 45 gün önce',
        'Mali yıl başından en az 75 gün önce',
        'Mali yıl başından en az 15 gün önce',
        'Her yıl eylül ayının ilk haftası',
        'Bütçe kanunu teklifi verilmez, doğrudan Cumhurbaşkanınca yürürlüğe konulur'
      ],
      1,
      'Anayasa m.161 uyarınca Cumhurbaşkanı, merkezi yönetim bütçe kanun teklifini, malî yıl başından en az yetmiş beş (75) gün önce TBMM’ye sunar.',
      '2709 s. Anayasa m. 161'
    ),
    q2709(25, 2, 'İleri',
      '1982 Anayasası m.161 gereğince bütçe komisyonunda ve TBMM Genel Kurulunda milletvekillerinin bütçe teklifi üzerine harcama artırıcı veya gelir azaltıcı tekliflerde bulunma kısıtlaması nedir?',
      [
        'Milletvekilleri bütçe görüşmelerinde diledikleri gibi yeni harcama kalemleri ekleyebilirler',
        'Bütçe komisyonunda, kamu giderlerini artırıcı ve gelirlerini azaltıcı teklifler yapılamaz',
        'Milletvekilleri ancak TBMM Başkanının onayıyla bütçeye ek harcama teklif edebilirler',
        'Bütçe teklifi üzerinde hiçbir değişiklik yapılamaz, aynen kabul edilir',
        'Sadece siyasi parti grup başkanları harcama teklif edebilir'
      ],
      1,
      'Anayasa m.161/4 uyarınca Bütçe Komisyonunda, kamu giderlerini artırıcı ve gelirlerini azaltıcı teklifler yapılamaz.',
      '2709 s. Anayasa m. 161/4'
    ),
    q2709(25, 3, 'Orta',
      '1982 Anayasası m.161 uyarınca merkezi yönetim bütçe kanununun süresinde kabul edilememesi durumunda ne yapılır?',
      [
        'Hükümet düşer ve erken seçim kararı alınır',
        'Geçici bütçe kanunu çıkarılır; geçici bütçe de çıkarılamazsa, yeni bütçe kanunu kabul edilinceye kadar bir önceki yılın bütçesi yeniden değerleme oranına göre artırılarak uygulanır',
        'Devlet harcamaları tamamen durdurulur ve kamu personeline maaş ödenmez',
        'Cumhurbaşkanlığı kararnamesiyle bütçe kesinleştirilir',
        'Anayasa Mahkemesi bütçeyi kendisi hazırlar'
      ],
      1,
      'Anayasa m.161/7 gereğince bütçe kanununun süresinde kabul edilememesi halinde geçici bütçe kanunu çıkarılır; o da çıkarılamazsa bir önceki yılın bütçesi yeniden değerleme oranına göre artırılarak uygulanır.',
      '2709 s. Anayasa m. 161/7'
    ),
    q2709(25, 4, 'Temel',
      '1982 Anayasası m.73 uyarınca "Vergi Ödevi" ilkeleri arasında aşağıdakilerden hangisi yer almaz?',
      [
        'Vergi ancak kanunla alınır',
        'Vergi yükünün adaletli ve dengeli dağılımı, sosyal devlet ilkesidir',
        'Vergi, resim, harç ve benzeri mali yükümlülükler kanunla konulur, değiştirilir veya kaldırılır',
        'Vergi oranları Bakanlar Kurulu kararnamesiyle dilediği gibi artırılabilir',
        'Vergi ödevinde herkes, mali gücüne göre vergi ödemekle yükümlüdür'
      ],
      3,
      'Anayasa m.73 uyarınca vergi, resim, harç ve benzeri mali yükümlülükler ancak "kanunla" konulur, değiştirilir veya kaldırılır.',
      '2709 s. Anayasa m. 73'
    ),
    q2709(25, 5, 'İleri',
      '1982 Anayasası m.162 uyarınca "Kesinhesap Kanunu" teklifi merkezi yönetim bütçe kanunuyla ilişkisi bakımından ne zaman TBMM’ye sunulur?',
      [
        'İlgili malî yılın sonundan başlayarak en geç altı ay sonra Cumhurbaşkanınca TBMM’ye sunulur',
        'Mali yılın bitiminden itibaren 30 gün içinde Sayıştayca doğrudan sunulur',
        'Yeni bütçe kanunuyla birlikte aynı gün TBMM’ye sunulur',
        'Kesinhesap kanunu uygulaması 2017 değişikliğiyle kaldırılmıştır',
        'Mali yıl başından 75 gün önce sunulur'
      ],
      0,
      'Anayasa m.162 uyarınca kesinhesap kanunu teklifi, ilgili malî yılın sonundan başlayarak en geç altı ay sonra Cumhurbaşkanınca TBMM’ye sunulur; Sayıştay genel uygunluk bildirimini 75 gün içinde sunar.',
      '2709 s. Anayasa m. 162'
    ),
    q2709(25, 6, 'Orta',
      '1982 Anayasası m.166 uyarınca Türkiye’nin ekonomik, sosyal ve kültürel kalkınmasını, özellikle sanayileşmeyi ve tarımın gelişmesini planlamakla görevli anayasal kurul aşağıdakilerden hangisidir?',
      [
        'Devlet Planlama Teşkilatı',
        'Ekonomik ve Sosyal Konsey',
        'Türkiye Kalkınma Bankası',
        'Hazine ve Maliye Bakanlığı',
        'Cumhurbaşkanlığı Strateji ve Bütçe Başkanlığı'
      ],
      1,
      'Anayasa m.166 uyarınca ekonomik, sosyal ve kültürel kalkınma planlanır; bu amaçla Ekonomik ve Sosyal Konsey gibi istişari organlar öngörülmüştür.',
      '2709 s. Anayasa m. 166'
    ),
    q2709(25, 7, 'İleri',
      '1982 Anayasası m.160 uyarınca Sayıştay’ın genel uygunluk bildirimini TBMM’ye sunma süresi kesinhesap kanunu teklifinin verilmesiyle bağlantılı olarak nedir?',
      [
        'Kesinhesap kanunu teklifinin verilmesinden başlayarak en geç yetmiş beş (75) gün içinde TBMM’ye sunulur',
        'Mali yılın bitiminden itibaren 1 ay içinde',
        'Bütçe kanunundan 3 ay önce',
        'Kesinhesapla birlikte aynı gün',
        'Her yıl aralık ayının son haftası'
      ],
      0,
      'Anayasa m.160/son fıkrasına göre Sayıştay, kesinhesap kanunu teklifinin verilmesinden başlayarak en geç yetmiş beş (75) gün içinde genel uygunluk bildirimini TBMM’ye sunar.',
      '2709 s. Anayasa m. 160'
    ),
    q2709(25, 8, 'Orta',
      '1982 Anayasası m.165 uyarınca "Dış Borçlanma" yetkisi hangi kurumun kanun koyma veya onaylama yetkisine tabidir?',
      [
        'Yalnızca Cumhurbaşkanının kararıyla dış borçlanma yapılabilir',
        'Dış borçlanma yapmak ve milletlerarası antlaşma ile onaylamak yetkisi TBMM’nin kanun veya uygun bulma yetkisine tabidir',
        'Hazine ve Maliye Bakanının imzasıyla doğrudan dış borç alınabilir',
        'Merkez Bankası başkanı dış borçlanma sözleşmesi imzalar',
        'Yargıtay onayı gereklidir'
      ],
      1,
      'Anayasa m.165 uyarınca dış borçlanma kural olarak kanunla veya kanunun verdiği yetkiye dayanılarak TBMM denetiminde ve uygun bulmasıyla gerçekleştirilir.',
      '2709 s. Anayasa m. 165'
    ),
    q2709(25, 9, 'Temel',
      '1982 Anayasası m.163 uyarınca "Bütçede Değişiklik Yapılabilmesi" ve Ödenek Aktarımı kuralı nasıldır?',
      [
        'Bütçe kanununda ödenek eklenmesi veya aktarılması kanunla veya bütçe kanununun verdiği yetkiyle mümkündür',
        'Bakanlar diledikleri kaleme diledikleri kadar ödenek aktarabilirler',
        'Bütçede hiçbir surette ödenek aktarılamaz',
        'Ödenek aktarımları yalnızca mahkeme kararıyla yapılır',
        'Cumhurbaşkanı kararnamesiyle bütçe tamamen değiştirilebilir'
      ],
      0,
      'Anayasa m.163 uyarınca merkezi yönetim bütçesinde ödenek aktarılması kanunla veya bütçe kanununun verdiği yetkiye dayanarak yapılır.',
      '2709 s. Anayasa m. 163'
    ),
    q2709(25, 10, 'İleri',
      '1982 Anayasası m.73 uyarınca vergi ödevinde "Vergi Usul ve Güvence" ilkeleri çerçevesinde vergi ertelemesi, muafiyeti ve istisnaları hangi normla konulur?',
      [
        'Cumhurbaşkanlığı kararnamesiyle',
        'Yalnızca kanunla veya kanunun açıkça yetki vermesi şartıyla çıkarılan düzenleyici işlemlerle',
        'Bakanlık tebliğiyle',
        'Valilik oluruyla',
        'Belediye encümeni kararıyla'
      ],
      1,
      'Anayasa m.73 uyarınca vergi, resim, harç ve benzeri mali yükümlülüklerin konulması, değiştirilmesi veya kaldırılması kanunla olur; vergi muafiyetleri ve istisnaları da kanuni düzenlemeye tabidir.',
      '2709 s. Anayasa m. 73'
    ),
    q2709(25, 11, 'Orta',
      '1982 Anayasası m.166 uyarınca kurulan ve devletin ekonomik ve sosyal politikalarında tarafların uzlaşmasını sağlayan "Ekonomik ve Sosyal Konsey" anayasaya hangi yıl eklenmiştir?',
      [
        '1982 orijinal metninde vardı',
        '2001 Anayasa Değişikliği ile m.166’ya eklenmiştir',
        '2010 Anayasa Değişikliği ile eklenmiştir',
        '2017 Anayasa Değişikliği ile eklenmiştir',
        '1995 Anayasa Değişikliği ile eklenmiştir'
      ],
      1,
      'Ekonomik ve Sosyal Konsey 2001 Anayasa Değişikliği ile m.166 fıkrasına eklenmiştir.',
      '2709 s. Anayasa m. 166'
    ),
    q2709(25, 12, 'İleri',
      '1982 Anayasası m.161 uyarınca bütçenin TBMM’de görüşülmesi sırasında milletvekillerinin teklifleri sonucunda bütçe dengesini bozucu gider artırıcı ödenek talepleri kabul edilebilir mi?',
      [
        'Evet, meclis salt çoğunluğuyla her türlü gider artırılabilir',
        'Hayır, bütçe denge kuralı gereğince gider artırıcı veya gelir azaltıcı teklifler TBMM Genel Kurulunda da kabul edilemez',
        'Evet, sadece bütçe komisyonunda yasaktır, Genel Kurulda serbesttir',
        'Cumhurbaşkanının onayı ile gider artırılabilir',
        'Sadece ek bütçe kanunu ile artırılabilir'
      ],
      1,
      'Anayasa m.161/4 gereğince bütçe komisyonunda kamu giderlerini artırıcı ve gelirlerini azaltıcı teklifler yapılamaz.',
      '2709 s. Anayasa m. 161'
    ),
    q2709(25, 13, 'Orta',
      '1982 Anayasası m.160 uyarınca Sayıştay denetiminin kapsamı dışında tutulan ve mahalli idareler haricindeki denetim alanı aşağıdakilerden hangisidir?',
      [
        'Sosyal güvenlik kurumları',
        'Merkezi yönetim bütçesi kapsamındaki kamu idareleri',
        'Siyasi partilerin mal varlığı ve Hazine yardımlarının denetimi',
        'Belediye iktisadi teşebbüsleri',
        'KİT’ler'
      ],
      2,
      'Siyasi partilerin mali denetimi doğrudan Sayıştay denetimi olmayıp, Anayasa m.148 uyarınca Sayıştay’ın yardımıyla Anayasa Mahkemesince gerçekleştirilir.',
      '2709 s. Anayasa m. 148, 160'
    ),
    q2709(25, 14, 'İleri',
      '1982 Anayasası m.161 uyarınca merkezi yönetim bütçe kanunu ile diğer kanunlar arasındaki ilişki bakımından bütçe kanununa "ekonomik hükümler ve başka kanunlarda değişiklik yapılmasına dair hükümler" konulabilir mi?',
      [
        'Evet, bütçe kanunu her türlü kanunu değiştirebilir',
        'Hayır, Anayasa m.161/son fıkrasına göre merkezi yönetim bütçe kanununa bütçeyle ilgili hükümler dışında hiçbir hüküm konulamaz',
        'Evet, sadece vergi indirimleri bütçe kanunuyla yapılabilir',
        'Cumhurbaşkanının kararıyla bütçeye her türlü kanun maddesi eklenebilir',
        'Sadece ekonomik kriz dönemlerinde kanun maddesi eklenebilir'
      ],
      1,
      'Anayasa m.161/son fıkrasına göre "Merkezi yönetim bütçe kanununa, bütçeyle ilgili hükümler dışında hiçbir hüküm konulamaz".',
      '2709 s. Anayasa m. 161/son'
    ),
    q2709(25, 15, 'Orta',
      '1982 Anayasası m.73 uyarınca vergi ödevinde "Vergi Hukukunun Geri Yürümezliği" ilkesi bakımından vergi kanunlarının geçmişe yürümesi kural olarak mümkün müdür?',
      [
        'Evet, devlet mali ihtiyaç duyduğunda geriye dönük vergi alabilir',
        'Hayır, vergi kanunları geriye yürümez',
        'Yalnızca dolaylı vergiler geçmişe yürütülebilir',
        'Cumhurbaşkanı kararnamesiyle geçmiş yıla ait vergi tarh edilebilir',
        'Anayasa Mahkemesi onaylarsa geçmişe yürür'
      ],
      1,
      'Vergi hukukunda anayasal bir ilke olarak vergi kanunları geriye yürümez.',
      '2709 s. Anayasa m. 73'
    ),
    q2709(25, 16, 'İleri',
      '1982 Anayasası m.164 uyarınca "Kesinhesap" kanun teklifinin TBMM tarafından görüşülmesi ve karara bağlanma süreci nasıl sonuçlanır?',
      [
        'Kesinhesap kanunu teklifi bütçe kanunuyla birlikte görüşülür ve bütçe yılı takip eden yılın sonuna kadar TBMM’ce kabul edilir',
        'Kesinhesap teklifi sadece bilgi amaçlıdır, TBMM oylamasına sunulmaz',
        'Kesinhesap kanunu kabul edilmezse hükümet istifa etmek zorundadır',
        'Kesinhesap raporu doğrudan Anayasa Mahkemesine sunulur',
        'Yalnızca Sayıştay tarafından onaylanarak kesinleşir'
      ],
      0,
      'Kesinhesap kanun teklifi, ilgili malî yılın sonundan başlayarak en geç 6 ay sonra Cumhurbaşkanınca sunulur ve Meclisçe bütçe kanunuyla ilişkili olarak görüşülerek karara bağlanır.',
      '2709 s. Anayasa m. 161, 162'
    ),
    q2709(25, 17, 'Orta',
      '1982 Anayasası m.166 uyarınca kalkınma planlarının hazırlanması ve onaylanması süreci hangi organ tarafından gerçekleştirilir?',
      [
        'Kalkınma planları doğrudan Yargıtay tarafından onaylanır',
        'Kalkınma planları TBMM tarafından onaylanarak kabul edilir',
        'Kalkınma planları Cumhurbaşkanınca hazırlanır ve onaylanır',
        'Kalkınma planları Bakanlar Kurulu kararnamesiyle yürürlüğe girer',
        'Kalkınma planları sadece tavsiye niteliğindedir'
      ],
      1,
      'Anayasa m.166 gereğince hazırlanan kalkınma planları TBMM tarafından onaylanarak yürürlüğe girer.',
      '2709 s. Anayasa m. 166'
    ),
    q2709(25, 18, 'İleri',
      '1982 Anayasası m.165 uyarınca sermayesinin yarısından fazlası doğrudan doğruya veya dolaylı olarak Devlete ait olan kamu kuruluş ve ortaklıklarının TBMM tarafından denetlenmesi esasları nasıl belirlenir?',
      [
        'Cumhurbaşkanlığı kararnamesiyle',
        'Yönetmelikle',
        'Kanunla',
        'Sayıştay genel kurulu içtüzüğüyle',
        'Yalnızca Hazine ve Maliye Bakanlığı genelgesiyle'
      ],
      2,
      'Anayasa m.165 gereğince sermayesinin yarısından fazlası doğrudan doğruya veya dolaylı olarak Devlete ait olan kamu kuruluş ve ortaklıklarının Türkiye Büyük Millet Meclisince denetlenmesi esasları kanunla düzenlenir.',
      '2709 s. Anayasa m. 165'
    ),
    q2709(25, 19, 'Orta',
      '1982 Anayasası m.73 uyarınca vergi yükünün adaletli ve dengeli dağılımı hangi mali ilke ile doğrudan ilişkilidir?',
      [
        'Sosyal devlet ve mali güce göre vergilendirme ilkesi',
        'Merkeziyetçi bütçe ilkesi',
        'Hukuki güvenlik ilkesi',
        'İdari vesayet ilkesi',
        'Saydamlık ve hesap verebilirlik ilkesi'
      ],
      0,
      'Anayasa m.73 uyarınca vergi yükünün adaletli ve dengeli dağılımı, sosyal devlet ilkesinin ve mali güce göre vergilendirme kuralının temel unsurudur.',
      '2709 s. Anayasa m. 73'
    ),
    q2709(25, 20, 'İleri',
      '1982 Anayasası m.161 uyarınca bütçe kanun teklifinin TBMM’de görüşülmesi süreci bütçe komisyonundan sonra ne şekilde tamamlanır?',
      [
        'Komisyon raporunun TBMM Genel Kurulunda görüşülmesi ve mali yıl başından önce kabul edilmesi esastır',
        'Genel kurulda bütçe maddeleri üzerinde değişiklik önergeleri sınırsızdır',
        'Bütçe tasarısı Genel Kurulda reddedilirse yeni seçim kararı alınır',
        'Bütçe kanun teklifi Genel Kurula gelmeden doğrudan Resmî Gazete’de yayımlanır',
        'Senato onayından sonra kesinleşir'
      ],
      0,
      'Anayasa m.161 uyarınca bütçe teklifi komisyonda görüşüldükten sonra TBMM Genel Kurulunda malî yıl başından önce (yıl sonuna kadar) kabul edilir.',
      '2709 s. Anayasa m. 161'
    ),
  ],
};

export const PACK_26: AnayasaTestPack = {
  id: 'anayasa-2709-test-26',
  testNumber: 26,
  title: 'Test 26 · Anayasa Değişikliği Usulü, Referandum ve Temel Haklar Rejimi',
  articleRange: '2709 s. Anayasa m. 2, 13, 14, 15, 174, 175',
  focusSummary: 'Anayasa Değişikliği Teklif, Görüşme ve Kabul Nisapları (360 ve 400), Cumhurbaşkanının Halkoylaması (Referandum) Yetkisi, Temel Hak ve Özgürlüklerin Sınırlanması, Durum ve Savaş Hallerinde Hakların Durdurulması, İnkılap Kanunları Korunması.',
  durationMinutes: 25,
  questions: [
    q2709(26, 1, 'Temel',
      '1982 Anayasası m.175 uyarınca Anayasa Değişikliği teklifinde bulunmaya yetkili olan merci kimdir?',
      [
        'Yalnızca Cumhurbaşkanı',
        'TBMM üye tam sayısının en az üçte biri (200 milletvekili) yazılı teklifle',
        'Anayasa Mahkemesi başkanı',
        'Seçmenlerin %10’unun imzalı dilekçesiyle',
        'Bakanlar Kurulu kararıyla'
      ],
      1,
      'Anayasa m.175 uyarınca anayasa değiştirme teklifi en az 200 milletvekilinin (üye tam sayısının üçte birinin) yazılı teklifiyle yapılabilir.',
      '2709 s. Anayasa m. 175'
    ),
    q2709(26, 2, 'İleri',
      '1982 Anayasası m.175 gereğince TBMM’de anayasa değişikliklerinin kabul edilmesi için aranan karar yeter sayıları (referandum zorunlu / referandum ihtimali / doğrudan kabul) sırasıyla hangi çoğunluklara dayanır?',
      [
        '300 ile 360 arası referandumlu, 360 üstü doğrudan kabul',
        '360 ile 400 arası kabul edilirse Cumhurbaşkanının halkoylamasına sunması zorunlu; 400 ve üzerinde kabul edilirse Cumhurbaşkanının onayına sunulur',
        '400 ve üzerinde kabul edilirse referandum zorunludur',
        '300 ve altı kabul edilirse doğrudan yürürlüğe girer',
        'Tüm anayasa değişikliklerinde halkoylaması zorunludur'
      ],
      1,
      'Anayasa m.175 uyarınca: 360 ile 400 arasında kabul edilen anayasa değişiklikleri Cumhurbaşkanınca referanduma sunulur; 400 ve üzerinde kabul edilen değişiklikler ise Cumhurbaşkanınca onaylanabilir veya isterse referanduma sunulabilir.',
      '2709 s. Anayasa m. 175'
    ),
    q2709(26, 3, 'Orta',
      '1982 Anayasası m.175 gereğince halkoylamasına sunulan bir anayasa değişikliğinin kabul edilmesi için aranan halkoyu oranı nedir?',
      [
        'Geçerli oyların salt çoğunluğu (%50 + 1)',
        'Kayıtlı seçmenlerin salt çoğunluğu',
        'Geçerli oyların üçte ikisi',
        'Katılanların üçte biri',
        'Seçmenlerin dörtte üçü'
      ],
      0,
      'Anayasa m.175 uyarınca halkoylamasına sunulan anayasa değişikliklerinin kabul edilmesi için geçerli oyların salt çoğunluğunun (%50 + 1) evet oyu vermesi gerekir.',
      '2709 s. Anayasa m. 175'
    ),
    q2709(26, 4, 'Temel',
      '1982 Anayasası m.2’de belirtilen Cumhuriyetin temel nitelikleri (değiştirilemez ve değiştirilmesi teklif edilemez maddeler) arasında aşağıdakilerden hangisi yer almaz?',
      [
        'Demokratik, laik ve sosyal bir hukuk Devleti olması',
        'Türkiye Devletinin bir Cumhuriyet olması',
        'Atatürk milliyetçiliğine bağlı olması',
        'Resmi dilinin Türkçe, başkentinin Ankara olması',
        'Üniter devlet yapısının yerel yönetimlere federal olarak devredilebilmesi'
      ],
      4,
      'Anayasa m.3 uyarınca Türkiye Devleti, ülkesi ve milletiyle bölünmez bir bütündür; dili Türkçedir. Federal devlet yapısı Anayasa’nın değiştirilemez ilkelerine tamamen aykırıdır.',
      '2709 s. Anayasa m. 2, 3'
    ),
    q2709(26, 5, 'İleri',
      '1982 Anayasası m.13 uyarınca temel hak ve özgürlüklerin "Sınırlanması" rejiminde aranan anayasal güvenceler nelerdir?',
      [
        'Yalnızca Bakanlar kurulu kararıyla ve milli güvenlik gerekçesiyle sınırlanabilir',
        'Anayasanın ilgili maddelerinde belirtilen sebeplere bağlı olarak ve ancak kanunla sınırlanabilir; bu sınırlamalar Anayasanın ruhuna, demokratik toplum düzeninin ve laik Cumhuriyetin gereklerine ve ölçülülük ilkesine aykırı olamaz',
        'Kanuni sınırlama yeterlidir, ölçülülük ilkesi temel haklarda aranmaz',
        'Temel hak ve özgürlükler Cumhurbaşkanlığı kararnamesiyle dilediği gibi sınırlanabilir',
        'Temel haklar hiçbir şekilde ve hiçbir sebeple sınırlanamaz'
      ],
      1,
      'Anayasa m.13 gereğince temel hak ve hürriyetler, özlerine dokunulmaksızın yalnızca Anayasanın ilgili maddelerinde belirtilen sebeplere bağlı olarak ve ancak "kanunla" sınırlanabilir.',
      '2709 s. Anayasa m. 13'
    ),
    q2709(26, 6, 'Orta',
      '1982 Anayasası m.14 uyarınca "Temel Hak ve Hürriyetlerin Kötüye Kullanılması" yasağı kapsamında aşağıdakilerden hangisi yasaklanan fiillerden biridir?',
      [
        'Barışçıl toplantı ve gösteri yürüyüşü düzenlemek',
        'Devletin ülkesi ve milletiyle bölünmez bütünlüğünü bozmayı ve insan haklarına dayanan demokratik ve lâik Cumhuriyeti ortadan kaldırmayı amaçlayan faaliyetler',
        'Sendika kurmak ve grev hakkını kullanmak',
        'Basın hürriyetini kullanarak eleştiri yapmak',
        'Siyasi parti kurarak seçimlere katılmak'
      ],
      1,
      'Anayasa m.14 uyarınca Anayasada yer alan hak ve hürriyetlerden hiçbiri, Devletin ülkesi ve milletiyle bölünmez bütünlüğünü bozmayı ve insan haklarına dayanan demokratik ve lâik Cumhuriyeti ortadan kaldırmayı amaçlayan faaliyetler biçiminde kullanılamaz.',
      '2709 s. Anayasa m. 14'
    ),
    q2709(26, 7, 'İleri',
      '1982 Anayasası m.15 uyarınca "Savaş, seferberlik, sıkıyönetim veya olağanüstü hallerde temel hak ve hürriyetlerin kullanılması" (Durdurulması) rejiminde "Çekirdek Haklar" (Dokunulamaz haklar) arasında aşağıdakilerden hangisi yer almaz?',
      [
        'Kişinin maddi ve manevi varlığının bütünlüğü',
        'Kimsenin din, vicdan, düşünce ve kanaatlerini açıklamaya zorlanamaması ve bundan dolayı suçlanamaması',
        'Suç ve cezaların geriye yürütülememesi',
        'Seyahat hürriyetinin hiçbir istisna olmaksızın korunması',
        'Din ve inanç hürriyeti'
      ],
      3,
      'Anayasa m.15/2 uyarınca savaş, seferberlik veya OHAL hallerinde bile dokunulamayan çekirdek haklar yaşama hakkı, maddi/manevi bütünlük, din/vicdan hürriyeti ve suç/cezaların geriye yürümezliğidir. Seyahat hürriyeti OHAL dönemlerinde sınırlanabilir.',
      '2709 s. Anayasa m. 15/2'
    ),
    q2709(26, 8, 'Temel',
      '1982 Anayasası m.174 uyarınca "İnkılap Kanunlarının Korunması" hükmüyle Anayasa’ya aykırı olduğu iddia edilemeyecek olan devrim kanunları arasında aşağıdakilerden hangisi yer almaz?',
      [
        'Tevhid-i Tedrisat Kanunu',
        'Şapka İktisasi Hakkında Kanun',
        'Medeni Kanunla getirilen tek eşlilik ve evlilik hükümleri',
        'Tekke ve Zaviyelerle Türbelerin Seddine Dair Kanun',
        'Türk Parasının Kıymetini Koruma Hakkında Kanun'
      ],
      4,
      'Anayasa m.174 uyarınca inkılap kanunları arasında Türk Parasının Kıymetini Koruma Kanunu yer almaz.',
      '2709 s. Anayasa m. 174'
    ),
    q2709(26, 9, 'Orta',
      '1982 Anayasası m.174’te korunan inkılap kanunlarının Anayasa Mahkemesi tarafından denetlenmesi hukuken mümkün müdür?',
      [
        'Evet, AYM her kanunu anayasaya aykırılık yönünden denetleyebilir',
        'Hayır, Anayasa m.174’te belirtilen inkılap kanunlarının hiçbir hükmünün Anayasaya aykırı olduğu iddiası ileri sürülemez ve karara bağlanamaz',
        'Yalnızca TBMM üçte iki çoğunlukla bu kanunları iptal edebilir',
        'Cumhurbaşkanı kararnamesiyle bu kanunlar yürürlükten kaldırılabilir',
        'Yalnızca Avrupa İnsan Hakları Mahkemesi bu kanunları iptal edebilir'
      ],
      1,
      'Anayasa m.174 uyarınca Anayasa’nın hiçbir maddesi, Anayasa’da yer alan inkılap kanunlarının Anayasaya aykırı olduğu şeklinde yorumlanamaz ve bu kanunların iptali istenemez.',
      '2709 s. Anayasa m. 174'
    ),
    q2709(26, 10, 'İleri',
      '1982 Anayasası m.175 gereğince Anayasa değişiklik teklifinin TBMM’de görüşülmesi kaç kez ve hangi arayla yapılır?',
      [
        'Teklif Mecliste bir kez görüşülür ve salt çoğunlukla kabul edilir',
        'Teklif Mecliste iki kez görüşülür; ikinci görüşme ile ilk görüşme arasında en az kırk sekiz saat (iki gün) geçmesi şarttır',
        'Teklif Mecliste iki kez görüşülür; birinci ve ikinci oylamalar arasında en az kırk sekiz saat geçmek zorundadır',
        'Teklif doğrudan referanduma sunulur, Mecliste görüşülmez',
        'Üç kez görüşülmesi zorunludur'
      ],
      2,
      'Anayasa m.175 uyarınca anayasa değişiklik teklifleri Mecliste iki defa görüşülür; birinci ve ikinci oylamalar arasında en az kırk sekiz saat (iki gün) geçmesi zorunludur.',
      '2709 s. Anayasa m. 175'
    ),
    q2709(26, 11, 'Orta',
      '1982 Anayasası m.2’de sayılan "Sosyal Devlet" ilkesinin gereği olarak aşağıdakilerden hangisi gösterilemez?',
      [
        'Güçsüzleri korumak ve sosyal adaleti sağlamak',
        'Herkesin insan onuruna yaraşır bir asgari geçim düzeyine kavuşturulmasını hedeflemek',
        'Devletin ekonomik hayata hiç müdahale etmemesi ve tamamen serbest piyasa ilkelerine bırakması',
        'Sosyal güvenlik hakkını güvence altına almak',
        'Çalışanları korumak ve işsizliği önleyici tedbirler almak'
      ],
      2,
      'Devletin ekonomik hayata hiç müdahale etmemesi sosyal devlet ilkesiyle değil, klasik liberal devlet anlayışıyla ilgilidir.',
      '2709 s. Anayasa m. 2'
    ),
    q2709(26, 12, 'İleri',
      '1982 Anayasası m.13 uyarınca "Ölçülülük İlkesi" temel hakların sınırlanmasında hangi alt ilkelerden oluşur?',
      [
        'Elverişlilik, gereklilik ve orantılılık',
        'Yasallık, aleniyet ve eşitlik',
        'Geriye yürümezlük, kazanılmış hak ve iyiniyet',
        'İdari vesayet ve yetki gaspı yasağı',
        'Mutlaklık ve süresizlik'
      ],
      0,
      'Ölçülülük ilkesi elverişlilik, gereklilik ve orantılılık unsurlarından oluşur.',
      '2709 s. Anayasa m. 13'
    ),
    q2709(26, 13, 'Orta',
      '1982 Anayasası m.15 uyarınca savaş veya OHAL ilan edilmesi durumunda temel hak ve hürriyetlerin durdurulması veya sınırlanmasında uluslararası hukuktan doğan yükümlülüklerle ilgili kural nedir?',
      [
        'Türkiye uluslararası sözleşmelere uymak zorunda değildir',
        'Alınacak tedbirler milletlerarası hukuktan doğan yükümlülüklere aykırı olamaz',
        'Uluslararası antlaşmalar OHAL döneminde kendiliğinden askıya alınır',
        'AİHS hükümleri OHAL döneminde tamamen yürürlükten kalkar',
        'BM kararları iç hukukta hükümsüzdür'
      ],
      1,
      'Anayasa m.15/1 uyarınca savaş, seferberlik veya olağanüstü hallerde, milletlerarası hukuktan doğan yükümlülükler ihlal edilmemek kaydıyla, temel hak ve hürriyetlerin kullanılması kısmen veya tamamen durdurulabilir.',
      '2709 s. Anayasa m. 15/1'
    ),
    q2709(26, 14, 'İleri',
      '1982 Anayasası m.175 uyarınca TBMM’de kabul edilen bir anayasa değişikliği kanununun kabulü için en az kaç milletvekilinin olumlu oyu gereklidir?',
      [
        'En az 200 milletvekili',
        'En az 301 milletvekili',
        'En az 360 milletvekili (beşte üç çoğunluk)',
        'En az 400 milletvekili',
        '515 milletvekili'
      ],
      2,
      'Anayasa m.175 gereğince bir anayasa değişikliği teklifinin TBMM’de kabul edilebilmesi için en az üye tam sayısının beşte üçü olan 360 milletvekilinin oyu şarttır.',
      '2709 s. Anayasa m. 175'
    ),
    q2709(26, 15, 'Orta',
      '1982 Anayasası m.2’de yer alan "Laik Devlet" ilkesi ile ilgili aşağıdakilerden hangisi yanlıştır?',
      [
        'Devletin resmi bir dininin olmaması',
        'Din ve vicdan özgürlüğünün devlet teminatı altında bulunması',
        'Kimsenin ibadete, dini ayin ve törenlere katılmaya zorlanamaması',
        'Dini kuralların devlet yönetiminde ve hukuk düzeninde doğrudan bağlayıcı kanun olarak uygulanması',
        'Kimsenin dini inanç ve kanaatlerinden dolayı kınanamaması'
      ],
      3,
      'Laik devlet düzeninde dini kurallar devlet yönetiminde ve hukuk kurallarının kaynağı olarak kullanılamaz.',
      '2709 s. Anayasa m. 2, 24'
    ),
    q2709(26, 16, 'İleri',
      '1982 Anayasası m.148/3 uyarınca Anayasa Mahkemesine bireysel başvuru yapabilmek için tüketilmesi zorunlu olan "olağan kanun yolları" arasında aşağıdakilerden hangisi yer almaz?',
      [
        'İstinaf ve temyiz kanun yolları',
        'İdari yargıda iptal ve tam yargı davaları ile temyiz yolları',
        'Anayasa Mahkemesine doğrudan dava açma yolu (Soyut norm denetimi)',
        'Vergi mahkemesi ve bölge idare mahkemesi kararlarına karşı kanun yolları',
        'Ceza mahkemelerinde istinaf ve temyiz mercii kararları'
      ],
      2,
      'Bireysel başvuru için adli ve idari yargıdaki olağan kanun yollarının tüketilmesi gerekir; soyut norm denetimi bireysel başvuru için bir olağan kanun yolu değildir.',
      '2709 s. Anayasa m. 148'
    ),
    q2709(26, 17, 'Orta',
      '1982 Anayasası m.175 uyarınca Cumhurbaşkanının TBMM tarafından kabul edilen anayasa değişikliğini halkoylamasına (referandum) sunması durumunda halkoylaması ne kadar süre içinde yapılır?',
      [
        'Halkoylaması kararının Resmî Gazete’de yayımlanmasını takip eden altmışıncı günden sonraki ilk pazar günü yapılır',
        'Kararın yayımından itibaren 15 gün içinde yapılır',
        'En geç 30 gün içinde yapılır',
        'Yıl sonundaki genel seçimlerle birlikte yapılır',
        'Bakanlar kurulu kararıyla belirlenen herhangi bir günde yapılır'
      ],
      0,
      'Anayasa m.175 uyarınca halkoylamasına sunulan anayasa değişiklikleri, Resmî Gazete’de yayımlanmasını takip eden altmışıncı günden sonraki ilk pazar günü halkoyuna sunulur.',
      '2709 s. Anayasa m. 175'
    ),
    q2709(26, 18, 'İleri',
      '1982 Anayasası m.2’de belirtilen "Hukuk Devleti" ilkesinin zorunlu unsurları arasında aşağıdakilerden hangisi yer almaz?',
      [
        'İdarenin her türlü eylem ve işlemine karşı yargı yolunun açık olması',
        'Hakimlik teminatı ve mahkemelerin bağımsızlığı',
        'Suç ve cezaların kanuniliği ile masumiyet karinesi',
        'İdarenin malvarlığının her türlü hacizden muaf tutulması ve yargı denetiminden bağışık olması',
        'Kanunların anayasaya uygunluğunun yargısal denetimi'
      ],
      3,
      'Hukuk devletinde idare her türlü eylem ve işleminden dolayı yargı denetimine tabidir; idarenin malvarlığının haczedilememesi kuralı icra hukuku istisnasıdır ancak hiçbir surette yargı denetiminden bağışık olamaz.',
      '2709 s. Anayasa m. 2, 125'
    ),
    q2709(26, 19, 'Orta',
      '1982 Anayasası m.174’te korunan inkılap kanunlarının anayasaya aykırılık iddialarına karşı koruma kalkanı hangi yıl anayasaya girmiştir?',
      [
        '1961 Anayasasında vardı, 1982 Anayasası da aynen benimsedi',
        '1982 Anayasasının ilk kabul edilen orijinal metninde m.174 olarak yer almıştır',
        '2001 yılında eklenmiştir',
        '2017 yılında eklenmiştir',
        '1995 yılında eklenmiştir'
      ],
      1,
      'İnkılap kanunlarının korunması ilkesi 1982 Anayasası’nın orijinal metninde m.174 olarak doğrudan yer almıştır.',
      '2709 s. Anayasa m. 174'
    ),
    q2709(26, 20, 'İleri',
      '1982 Anayasası m.175 uyarınca TBMM’de kabul edilen bir anayasa değişikliği kanunu Cumhurbaşkanınca onaylandıktan sonra Resmî Gazete’de yayımlanır; bu değişikliğin yürürlüğe girmesi ve halkoylaması süreciyle ilgili en kapsamlı anayasal kural hangisidir?',
      [
        'Doğrudan Resmî Gazete’de çıktığı gün yürürlüğe girer',
        '360–400 arası oyla kabul edilenler referanduma sunulur; kabul edilirse Cumhurbaşkanınca yayımlanır; 400 üzeri kabul edilenler Cumhurbaşkanınca onaylanıp yayımlanır veya isterse referanduma sunulur',
        'Referandumda %30 evet oyu yeterlidir',
        'Anayasa değişiklikleri sadece savaş döneminde yapılabilir',
        'Cumhurbaşkanı anayasa değişikliklerini veto edebilir'
      ],
      1,
      'Anayasa m.175 uyarınca 360–400 arası oyla kabul edilen değişiklikler referanduma sunulur; 400 ve üzerinde kabul edilenler onaylanır veya referanduma götürülebilir.',
      '2709 s. Anayasa m. 175'
    ),
  ],
};
