import { AnayasaTestPack } from '../../../types/exam';
import { qMahalliLaw } from './helpers';

const q = (
  testNo: number,
  num: number,
  difficulty: 'Temel' | 'Orta' | 'İleri',
  stem: string,
  options: [string, string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3 | 4,
  explanation: string,
  legalBasis: string
) => qMahalliLaw('6360', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_6360_P17_18: AnayasaTestPack[] = [
  {
    id: 'kanun-6360-test-17',
    testNumber: 17,
    title: 'Test 17 · Devir, Tasfiye ve Paylaştırma Komisyonu, Personel ve Taşınmazlar',
    articleRange: 'Geçici m. 1/1–13',
    focusSummary:
      'Vali başkanlığındaki Devir, Tasfiye ve Paylaştırma Komisyonunun kuruluşu ve işleyişi, il özel idareleri, belde belediyeleri, köyler ve birliklerin taşınır-taşınmaz, hak, alacak, borç ve devam eden davalarının devri, istihdam fazlası personelin nakli, tapu harç muafiyeti ve geçiş dönemi kısıtlamaları.',
    durationMinutes: 25,
    questions: [
      q(
        17,
        1,
        'İleri',
        'Olay: 6360 sayılı Kanunla büyükşehir belediyesine dönüşen (M) ilinde kaldırılan il özel idaresinin, 14 belde belediyesinin, 320 köyün ve Köylere Hizmet Götürme Birliklerinin malvarlığı, borçları ve personeli yeni kurulan veya sınırları genişleyen idareler arasında paylaştırılacaktır.\n\n6360 sayılı Kanun Geçici m. 1/1 uyarınca bu paylaşım ve devir işlemlerini yürütmek üzere kurulan **Devir, Tasfiye ve Paylaştırma Komisyonu** kimin başkanlığında teşkil edilir?',
        [
          'İlgili ilin **Valisinin** (veya görevlendireceği bir vali yardımcısının) başkanlığında',
          'Büyükşehir belediye başkanının başkanlığında',
          'Sayıştay tarafından görevlendirilen başdenetçinin başkanlığında',
          'Çevre, Şehircilik ve İklim Değişikliği İl Müdürünün başkanlığında',
          'En yaşlı ilçe belediye başkanının başkanlığında'
        ],
        0,
        '6360 sayılı Kanun Geçici m. 1/1 uyarınca devir, tasfiye ve paylaştırma işlemlerini yürütmek üzere illerde **Valinin** (veya görevlendireceği bir vali yardımcısının) başkanlığında, vali tarafından belirlenecek kurum ve kuruluş temsilcileri ile ilgili belediye temsilcilerinin katılımıyla **Devir, Tasfiye ve Paylaştırma Komisyonu** kurulur.',
        '6360 s. K. Geçici m. 1/1'
      ),
      q(
        17,
        2,
        'İleri',
        'Olay: (A) Büyükşehir İlinde kurulan Devir, Tasfiye ve Paylaştırma Komisyonu, kaldırılan il özel idaresinin merkezdeki bir arsa ile 4 adet iş makinesini büyükşehir belediyesi yerine yeni kurulan merkez ilçe belediyesine devretmeye karar vermiştir. Büyükşehir belediyesi bu kararın hakkaniyete ve hizmet gereklerine aykırı olduğunu ileri sürerek hukuki yola başvurmak istemektedir.\n\n6360 sayılı Kanun Geçici m. 1 çerçevesinde Komisyonun devir ve paylaştırma kararlarının hukuki niteliği ile yargısal denetim mercii nedir?',
        [
          'Komisyon kararları yasama tasarrufu sayılır ve hiçbir yargı merciinde dava konusu edilemez.',
          'Komisyon kararlarına karşı yalnızca Anayasa Mahkemesine itiraz edilebilir.',
          'Komisyonun devir ve paylaştırma kararları icrai nitelikte **idari işlem** olduğundan bunlara karşı idari yargıda (**idare mahkemesinde**) iptal davası açılabilir (ancak Danıştay içtihatlarında mahalli idareler arası kamu malı paylaşımının idari vesayet/kamu düzeni ilkeleri ve Geçici m. 1 ölçütleri çerçevesinde incelendiği kabul edilir).',
          'Komisyon kararları adli yargı asliye hukuk mahkemesinde temyiz edilir.',
          'Komisyon kararlarını ancak YİKOB iptal edebilir.'
        ],
        2,
        'Devir, Tasfiye ve Paylaştırma Komisyonu bir idari komisyon olup aldığı devir ve tahsis kararları kesin ve yürütülmesi gereken **idari işlem** niteliğindedir. Dolayısıyla menfaati ihlal edilen belediyeler veya ilgili kişi/kurumlar tarafından genel idari yargı düzeni içinde **idare mahkemelerinde** iptal davasına konu edilebilir.',
        '6360 s. K. Geçici m. 1; Anayasa m. 125'
      ),
      q(
        17,
        3,
        'İleri',
        'Olay: 6360 sayılı Kanunla kaldırılan (K) il özel idaresine ait çeşitli taşınmazlar bulunmaktadır:\n(I) İl Emniyet Müdürlüğünün kullandığı hizmet binası ile bir devlet ortaokulunun arsası,\n(II) İl özel idaresinin daha önce işlettiği asfalt şantiyesi ve köy yolları bakım garajı,\n(III) İl özel idaresince köy içi şebekeleri desteklemek amacıyla kurulmuş içme suyu isale hattı ve depoları.\n\n6360 Geçici m. 1/3–5 uyarınca (I), (II) ve (III) numaralı varlıkların devredileceği idareler sırasıyla aşağıdakilerden hangisidir?',
        [
          'Tamamı Hazineye devredilir.',
          'Tamamı büyükşehir belediyesine devredilir.',
          '(I) BŞB’ye, (II) Hazineye, (III) ilçe belediyesine devredilir.',
          '(I) YİKOB’un kendi mülkiyetine, (II) ilçe belediyesine, (III) DSİ’ye devredilir.',
          '(I) Merkezi idare kamu hizmetine tahsisli olduğu için **Hazineye** (ilgili bakanlık/kurum tahsisli), (II) görev alanı gereği **Büyükşehir Belediyesine** (veya ihtiyacına göre ilçe belediyesine), (III) su-kanalizasyon tesisi olduğundan doğrudan ilgili **SKİ (Su ve Kanalizasyon İdaresi) Genel Müdürlüğüne** devredilir.'
        ],
        4,
        '6360 Geçici m. 1 uyarınca paylaştırma "hizmet ve görev ilgisi" ilkesine göre yapılır: Eğitim, sağlık, emniyet ve hükümet konağı gibi merkezi idare hizmet binaları **Hazineye** (ve ilgili kuruma tahsisli); su ve kanalizasyon şebeke/tesisleri müstakil tüzel kişilikli **SKİ’ye**; yol, asfalt şantiyesi ve mahalli tesisler ise hizmet ilgisine göre **büyükşehir veya ilçe belediyesine** devredilir.',
        '6360 s. K. Geçici m. 1/3–6'
      ),
      q(
        17,
        4,
        'İleri',
        'Olay: 6360 sayılı Kanunla büyükşehir olan (D) ilinde il özel idaresinin tasfiyesi sırasında, kadrolu olarak çalışan 650 memur ile 4857 sayılı Kanuna tabi 400 sürekli işçi ve 5302 m. 36 kapsamında istihdam edilen 45 sözleşmeli personel bulunmaktadır. Yapılan değerlendirmede bu personelden 120 memur ve işçinin ne BŞB’nin ne de ilçe belediyelerinin norm kadrosunda istihdam edilemeyeceği (ihtiyaç fazlası kaldığı) tespit edilmiştir.\n\n6360 sayılı Kanun Geçici m. 1/9 uyarınca bu **ihtiyaç fazlası (istihdam fazlası)** personel hakkında uygulanan işlem nedir?',
        [
          'İhtiyaç fazlası oldukları için memuriyet ve iş akitleri tazminat ödenerek doğrudan feshedilir.',
          'Devir Komisyonu tarafından belediye/SKİ kadrolarına yerleştirilemeyen **ihtiyaç fazlası personel**, Valilik/İçişleri Bakanlığı ve ilgili merkezi personel birimi (mülga DPB / ÇŞİB / Cumhurbaşkanlığı) koordinasyonuyla mevcut kadro ve statüleri korunarak ildeki veya diğer illerdeki **diğer kamu kurum ve kuruluşlarına (veya YİKOB’a)** atanır/nakledilir.',
          'Tamamı zorunlu olarak erken emekliliğe sevk edilir.',
          '5 yıl boyunca hiçbir kurumda çalıştırılmadan maaşlarının yarısı ödenir.',
          'Muhtarlıklarda geçici sekreter olarak görevlendirilir.'
        ],
        1,
        '6360 sayılı Kanun Geçici m. 1/9 uyarınca tüzel kişiliği sona eren İÖİ, belde ve birliklerin personeli öncelikle BŞB, SKİ ve ilçe belediyelerine devredilir; buralarda istihdam edilemeyen veya **ihtiyaç fazlası** olarak belirlenen personel ise Valilik bildirimi üzerine ilgili merkezi makamlarca özlük hakları korunarak başka **kamu kurum ve kuruluşlarına nakledilir**.',
        '6360 s. K. Geçici m. 1/9'
      ),
      q(
        17,
        5,
        'İleri',
        'Olay: (T) Büyükşehir Belediyesine devredilen bir eski belde belediyesinin iş hanı ve dükkânlarının tapu devri işlemleri Tapu Müdürlüğünde yapılacaktır. Tapu Müdürlüğü, taşınmazların piyasa değeri üzerinden belediyeden binde 20 oranında tapu devir harcı ve damga vergisi talep etmiştir.\n\n6360 sayılı Kanun Geçici m. 1/12 (ve ilgili harç muafiyeti hükmü) uyarınca devir komisyonu kararıyla yapılan bu tapu işlemlerinde vergi ve harç yükümlülüğü nasıldır?',
        [
          'Belediye normal şahıslar gibi tam oranlı tapu harcı ödemek zorundadır.',
          'Yalnızca %50 indirimli harç alınır.',
          'Harç büyükşehir belediyesinden alınmaz ama ilçe belediyesinden alınır.',
          '6360 Geçici m. 1/12 uyarınca bu Kanun kapsamındaki devir, tasfiye ve paylaştırma işlemleri nedeniyle düzenlenecek kâğıtlar, yapılacak devir ve tapu tescil/ferağ işlemleri **her türlü vergi, resim ve harçtan muaftır**.',
          'Yalnızca damga vergisi muafiyeti vardır, tapu harcı tam alınır.'
        ],
        3,
        '6360 sayılı Kanun Geçici m. 1/12 (muafiyet fıkrası) hükmüne göre Kanunun uygulanmasıyla gerçekleştirilen devir, tasfiye ve paylaştırma işlemleri kapsamında yapılacak tüm tapu tescil, terkin, devir ve ferağ işlemleri ile bunlara ilişkin kâğıtlar **her türlü vergi, resim ve harçtan (döner sermaye/harç istisnaları dâhil) muaftır**.',
        '6360 s. K. Geçici m. 1/12'
      ),
      q(
        17,
        6,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesinden önce tüzel kişiliği kaldırılan (X) belde belediyesinin taraf olduğu iki dava görülmektedir:\n(I) Beldenin bir özel şirketle yaptığı imar/ihale sözleşmesinden doğan alacak davası,\n(II) Eski belde sınırları içinde kalan bir vatandaşın içme suyu şebekesinin patlaması sonucu evinin su basması nedeniyle açtığı tam yargı davası.\n\n6360 Geçici m. 1/1–7 uyarınca tüzel kişiliği sona eren (X) beldesinin devam eden davalarındaki **taraf sıfatının (halefiyetin)** devri hakkında hangisi doğrudur?',
        [
          'Tüzel kişilik sona erdiği için her iki dava da kendiliğinden düşer ve işlemden kaldırılır.',
          'Tüm davalar otomatik olarak YİKOB’a devredilir.',
          'Davaya konu hizmet veya sözleşme hangi yeni idarenin görev alanına ve devir kapsamına devredilmişse (örneğin imar/ihale alacak davası ilgili **ilçe belediyesine** veya devredilen idareye; içme suyu şebekesinden doğan tam yargı davası ise **SKİ Genel Müdürlüğüne**) taraf sıfatı kanunen o idareye geçer ve davalar kesintisiz devam eder.',
          'Eski belde belediye başkanı şahsi malvarlığıyla davalı olur.',
          'Davaların tamamı Danıştay tarafından tek dosya hâlinde birleştirilir.'
        ],
        2,
        '6360 Geçici m. 1 uyarınca tüzel kişiliği kaldırılan idarelerin hak ve yükümlülükleriyle birlikte devam eden tüm adli ve idari davalarında ve icra takiplerinde külli halefiyet (ilgilisine göre BŞB, SKİ veya ilçe belediyesine devir) geçerlidir. İçme suyu şebekesi davalarında taraf sıfatı **SKİ’ye**, mahalli belde hizmet davalarında ise devir komisyonu kararıyla **ilgili belediyeye** intikal eder.',
        '6360 s. K. Geçici m. 1/1–7'
      ),
      q(
        17,
        7,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 1/4 uyarınca büyükşehir olmayan (Z) ilinde nüfusu 1.750 olduğu için tüzel kişiliği kaldırılıp köye dönüştürülecek olan (Y) belde belediyesi, Kanunun yayımlandığı tarih ile ilk yerel seçim arasındaki geçiş döneminde 30 adet yeni sözleşmeli personel almış ve beldeye ait iki arsayı uzun süreli kiralama ihalesine çıkarmıştır.\n\n6360 Geçici m. 1/25–26 vd. hükümleri çerçevesinde tüzel kişiliği sona erecek belediyelerin geçiş sürecindeki bu tür işlemleri hakkında hangisi doğrudur?',
        [
          'Seçim gününe kadar tüzel kişilik sürdüğü için meclisin her türlü alım ve satış kararı tamamen serbesttir.',
          'Yalnızca kaymakamlık onayı ile sınırsız personel alınabilir.',
          'Bu işlemler için yalnızca büyükşehir belediyesinden izin alınır (il büyükşehir olmasa bile).',
          'İşlemler geçerlidir, ancak yeni muhtar isterse sözleşmeleri fesheder.',
          'Geçiş döneminde tüzel kişiliği kaldırılacak belediyeler ve il özel idarelerinin yeni kadro ihdası, personel istihdamı, taşınmaz satışı, uzun süreli kiralama ve borçlanma gibi yeni mali yük doğuran işlemleri **İçişleri Bakanlığının / valiliğin (veya devir komisyonunun) iznine ve kısıtlamalarına** tabi tutulmuştur; izinsiz işlemler hukuka aykırı sayılır.'
        ],
        4,
        '6360 sayılı Kanun Geçici m. 1/25–26 hükümleri gereğince tüzel kişiliği kaldırılacak il özel idareleri ve belediyelerin geçiş sürecinde gelecekteki halef idareleri mali ve kadro yükü altına sokacak personel alımı, taşınmaz devri, 3 yılı aşan kiralama/imtiyaz ve belirli tutarı aşan borçlanma işlemleri İçişleri Bakanlığı / vali onayına bağlanarak sınırlandırılmıştır.',
        '6360 s. K. Geçici m. 1/25–26'
      ),
      q(
        17,
        8,
        'İleri',
        'Olay: 6360 sayılı Kanunla kaldırılan (B) İl Özel İdaresinin iştiraki olan ve ildeki beton santrali ile seraları işleten "İl Özel İdaresi Anonim Şirketi"nin %95 oranındaki hissesinin nasıl tasfiye edileceği veya devredileceği konusunda Devir Komisyonunda görüşme yapılmaktadır.\n\n6360 Geçici m. 1 uyarınca il özel idarelerine veya kapatılan belde belediyelerine ait **şirket hisselerinin ve iktisadi teşebbüslerin** devri konusunda nasıl işlem yapılır?',
        [
          'Devir, Tasfiye ve Paylaştırma Komisyonu kararıyla şirketin faaliyet konusu ve hizmet ilgisine göre **büyükşehir belediyesine, SKİ’ye veya ilgili ilçe belediyelerine** (yahut kamu kurumlarına) devredilir veya komisyon kararıyla tasfiye edilir.',
          'Belediye ve il özel idaresi şirketlerinin tamamı kanunla doğrudan iflas etmiş sayılır.',
          'Şirket hisseleri bedelsiz olarak eski il genel meclisi üyelerine dağıtılır.',
          'Şirket hisseleri mutlaka Borsa İstanbul’da halka arz edilmek zorundadır.',
          'Tüm şirket hisseleri otomatik olarak Türkiye Varlık Fonuna devredilir.'
        ],
        0,
        '6360 Geçici m. 1/1–5 kapsamında kaldırılan il özel idareleri ve belediyelerin her türlü taşınır ve taşınmazlarının yanı sıra ortaklıkları, şirket hisseleri ve iktisadi işletmeleri de Devir, Tasfiye ve Paylaştırma Komisyonu kararıyla hizmet alanına göre büyükşehir belediyesine, ilçe belediyelerine veya ilgili kurumlara devredilir (ya da tasfiyesine karar verilir).',
        '6360 s. K. Geçici m. 1'
      ),
      q(
        17,
        9,
        'İleri',
        'Olay: (P) Büyükşehir İlinde kaldırılan il özel idaresinden büyükşehir belediyesine devredilen bir bina, devir tarihinde 350.000 TL elektrik ve emlak/çevre vergisi/SGK prim borcuyla birlikte devredilmiştir. Öte yandan, il özel idaresinin başka bir özel şirketten 500.000 TL kira alacağı bulunmaktadır. Büyükşehir belediyesi "ben sadece kira alacağını alırım, eski borçlardan sorumlu değilim" demiştir.\n\n6360 Geçici m. 1 uyarınca devredilen idarelerin borç ve alacaklarının geçişi hakkında hangisi doğrudur?',
        [
          'Eski tüzel kişilik kapandığı için bütün borçlar devlet bütçesinden silinir, yalnız alacaklar devredilir.',
          'Borçların yarısı Hazineye, yarısı ilçe belediyelerine yüklenir.',
          'Alacaklar büyükşehire, borçlar ise ildeki tüm vatandaşlara salma olarak bölüştürülür.',
          '6360 Geçici m. 1 gereğince devir **aktif ve pasifiyle (hak, alacak ve borçlarıyla) birlikte** külli halefiyet ilkesiyle yapılır; komisyon kararıyla ilgili bina/varlık veya genel borç-alacak dengesi hangi idareye devredilmişse o idare hem alacağı takip eder hem de borçtan sorumlu olur.',
          'Borçlar ödeninceye kadar büyükşehir belediye meclisi toplanamaz.'
        ],
        3,
        '6360 sayılı Kanun Geçici m. 1/1–7 uyarınca tüzel kişiliği sona eren idarelerin malvarlığı ile birlikte her türlü **hak, alacak ve borçları** da devir komisyonunun paylaşım kararına göre ilgili idarelere geçer. Alacakları alıp borçları reddetme gibi bir kısmi devir mümkün değildir; külli halefiyet esastır.',
        '6360 s. K. Geçici m. 1'
      ),
      q(
        17,
        10,
        'İleri',
        'Olay: 6360 sayılı Kanunun 1. maddesi ile kaldırılan köylerde **442 sayılı Köy Kanunu m. 68 vd.** uyarınca köy tüzel kişiliği tarafından istihdam edilen **köy bekçileri (veya köy hizmetlileri/kâtipleri)** bulunmaktaydı. Bu kişilerin köy tüzel kişiliği kalkıp mahalleye geçildikten sonraki istihdam statüleri Devir Komisyonunun gündemine gelmiştir.\n\n6360 sayılı Kanun Geçici m. 1/9 çerçevesinde köyden mahalleye dönüşen yerlerdeki kadrolu/sürekli personelin ve geçici/köy personelinin durumu hakkında hangisi doğrudur?',
        [
          'Köylerdeki geçici köy korucularının tamamı büyükşehir belediyesi zabıta memuru yapılmıştır.',
          'Köy tüzel kişiliklerinde çalışan ve 657/4857 kapsamında sürekli kadro/işçi statüsünde olan personel ilgili ilçe veya büyükşehir belediyesine (ya da ihtiyaç fazlası ise kamu kurumlarına) devredilirken; köy muhtarlıklarınca 442 sayılı Kanuna göre geçici olarak çalıştırılan ücretli korucu/bekçilerin belediye memuru olarak devri söz konusu değildir (güvenlik korucuları ise mülki idare/jandarma statüsünde kendi özel kanununa tabidir).',
          'Köy imamlarının tamamı belediye personel kadrosuna geçirilmiştir.',
          'Mahalle muhtarlarının tamamı ilçe belediyesinin memur kadrosuna atanmıştır.',
          'Hiçbir köy personeli belediyeye devredilmemiş, tamamı işten çıkarılmıştır.'
        ],
        1,
        '6360 Geçici m. 1/9 uyarınca devir kapsamındaki personel 657’ye tabi memurlar, 5393/5302 sözleşmeli personeli ve sürekli işçilerdir. Güvenlik/köy korucuları (442 m. 74 kapsamında İçişleri/Valilik-Jandarma emrinde görev yapanlar) kendi özel statülerinde görevlerine devam ederler; mahalle muhtarları ve köy bekçileri ise belediye memuru kadrosuna geçirilmezler.',
        '6360 s. K. Geçici m. 1/9; 442 s. K. m. 74'
      ),
      q(
        17,
        11,
        'İleri',
        'Olay: Devir, Tasfiye ve Paylaştırma Komisyonunun teşekkülünde, büyükşehir olan ildeki **il özel idaresi, büyükşehir belediyesi ve yeni kurulan ilçe belediyeleri** arasındaki teknik incelemelerin tek bir kurul tarafından zamanında bitirilemeyeceği anlaşılmıştır.\n\n6360 sayılı Kanun Geçici m. 1/1–2 uyarınca Valinin başkanlığındaki Devir, Tasfiye ve Paylaştırma Komisyonunun iş yükünü hafifletmek için başvurabileceği kurumsal yetki nedir?',
        [
          'Devir yetkisini doğrudan özel bir hukuk danışmanlık şirketine devreder.',
          'Vali, komisyona yardımcı olmak üzere kendi görev alanlarına ve ilçelere göre **alt komisyonlar** kurabilir; devir kapsamındaki idarelerden her türlü bilgi, belge ve envanteri isteyebilir.',
          'Her ilçe belediyesinin kendi başına karar alıp mal paylaşmasını emreder.',
          'Paylaşım işini 5 yıl sonraya erteler.',
          'Kura çekerek tüm varlıkları tek bir ilçeye verir.'
        ],
        1,
        '6360 Geçici m. 1 uyarınca Devir, Tasfiye ve Paylaştırma Komisyonu çalışmalarını hızlı ve teknik doğrulukla yürütmek amacıyla Valilik bünyesinde **alt komisyonlar** (taşınmaz, personel, borç-alacak, araç-gereç alt komisyonları vb.) kurabilir ve ilgili tüm kurumlardan bilgi ve defter/kayıt talep edebilir.',
        '6360 s. K. Geçici m. 1/1–2'
      ),
      q(
        17,
        12,
        'İleri',
        'Olay: (R) Büyükşehir İlindeki Devir Komisyonu, kaldırılan bir belde belediyesinden devralınan bir itfaiye aracını ve bir çöp toplama kamyonunu hangi belediyeye devredeceği konusunda karar alacaktır. Bilindiği üzere 5216 sayılı Kanunda itfaiye hizmeti büyükşehir belediyesine, evsel katı atık (çöp) toplama hizmeti ise ilçe belediyesine aittir.\n\n6360 Geçici m. 1 kapsamındaki "hizmet ilgisi" ilkesine göre bu iki aracın devri nasıl yapılmalıdır?',
        [
          'Her iki araç da eşitlik gereği ilçe belediyesine verilir.',
          'Her iki araç da büyükşehir belediyesine verilir.',
          'İtfaiye aracı YİKOB’a, çöp kamyonu valiliğe verilir.',
          'İtfaiye aracı görevi gereği **Büyükşehir Belediyesine**, evsel katı atık (çöp) toplama kamyonu ise görevi gereği ilgili **İlçe Belediyesine** devredilir.',
          'Araçlar satılarak bedeli bölüştürülür.'
        ],
        3,
        '6360 Geçici m. 1/3–5’te devrin temel ölçütü 5216 ve 5393 sayılı Kanunlardaki **görev ve yetki dağılımıdır**. İtfaiye hizmeti münhasıran BŞB’nin görevi olduğundan itfaiye aracı BŞB’ye, katı atıkların kaynakta toplanması ilçe belediyesinin görevi olduğundan çöp kamyonu ilçe belediyesine devredilir.',
        '6360 s. K. Geçici m. 1; 5216 s. K. m. 7'
      ),
      q(
        17,
        13,
        'İleri',
        'Olay: 6360 Geçici m. 1 uyarınca il özel idaresinden başka bir kamu kurumuna (örneğin bir bakanlık taşra birimine veya YİKOB’a) ihtiyaç fazlası olarak devredilen bir memur (Z), önceki kurumunda müdür kadrosunda görev yapmakta iken atandığı yeni kurumda şef/uzman veya araştırmacı pozisyonuna denk bir kadroya atanmıştır ve yeni kadronun maaşı öncekinden %15 daha düşüktür.\n\n6360 sayılı Kanun Geçici m. 1/9 ve devlet memurluğu nakil güvencesi kapsamında (Z)’nin mali ve özlük hakları nasıl korunur?',
        [
          'Yeni kadronun düşük maaşı uygulanır, aradaki fark derhâl kesilir.',
          'Memur maaşı %50 oranında azaltılır.',
          'Nakledilen personelin **eski kadrosuna bağlı aylık ve mali hakları** (şahsa bağlı hak veya fark tazminatı/kadro derecesi güvencesi çerçevesinde Geçici m. 1/9 uyarınca önceki net ödemesinin altında kalmayacak şekilde telafi/fark tazminatı uygulanarak) korunur.',
          'Kadro derecesi 5. dereceye düşürülür.',
          'Yalnızca 3 ay fark ödenir, sonra kesilir.'
        ],
        2,
        '6360 Geçici m. 1/9 uyarınca ihtiyaç fazlası olarak diğer kamu kurum ve kuruluşlarına nakledilen memurların ve sözleşmeli personelin önceki statü ve kadrolarından kaynaklanan mali ve sosyal hakları **şahsa bağlı fark tazminatı** (yeni kadro ücreti eski net ödemenin altında kaldığı sürece aradaki farkın ödenmesi) ile güvence altına alınmıştır.',
        '6360 s. K. Geçici m. 1/9'
      ),
      q(
        17,
        14,
        'İleri',
        'Olay: Büyükşehir olmayan bir ilin (K) ilçesinde nüfusu 1.450 olduğu için 6360 m. 1/4 ile belde tüzel kişiliği kaldırılarak köye dönüştürülen (M) beldesinin sahip olduğu bir **belediye düğün salonu binası** ile bir **iş makinesi** ve beldenin 200.000 TL tutarındaki su faturası alacağı bulunmaktadır.\n\n6360 Geçici m. 1 uyarınca büyükşehir olmayan ilde **köye dönüştürülen beldenin** bu varlıkları nereye devredilir?',
        [
          'Yeni kurulan **köy tüzel kişiliğine** veya hizmetin ve taşınmazın niteliğine göre Devir Komisyonu kararıyla (köy tüzel kişiliğinin ihtiyacını aşan/yürütemeyeceği iş makinesi ve tesisler ile merkez borç-alacaklar bakımından) ilgili **İl Özel İdaresine** / yeni köy tüzel kişiliğine paylaştırılır.',
          'Doğrudan komşu büyükşehir belediyesine devredilir.',
          'Bölge Kalkınma Ajansına devredilir.',
          'Tamamı YİKOB’a devredilir.',
          'Belediye başkanının özel mülkiyetine geçirilir.'
        ],
        0,
        '6360 Geçici m. 1/4–7 uyarınca 51 ilde tüzel kişiliği kaldırılarak köye dönüştürülen beldelerin malları, hak, alacak ve borçları Vali başkanlığındaki Devir, Tasfiye ve Paylaştırma Komisyonu kararıyla yeni oluşan **köy tüzel kişiliğine** ve hizmet niteliği gereği (ör. ağır iş makineleri/imar ve ortak yatırımlar) ilgili **il özel idaresine** devredilir.',
        '6360 s. K. Geçici m. 1'
      ),
      q(
        17,
        15,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesinden hemen önce (S) köyünün muhtarı ile köy ihtiyar meclisi, köy tüzel kişiliğinin 30 Mart 2014 itibarıyla kalkacağını bilerek köy tüzel kişiliğine ait 30 dönümlük tarlayı çok düşük bedelle bir üçüncü kişiye satma kararı almıştır.\n\n6360 Geçici m. 1/26 ve 442 sayılı Kanun çerçevesinde köyün bu taşınmaz satış işleminin hukuki geçerliliği nasıldır?',
        [
          'Köy derneği onaylamışsa satış tamamen geçerlidir.',
          'Köy muhtarı 442 m. 44 gereği her zaman serbestçe satış yapabilir.',
          'Yalnızca büyükşehir belediye meclisi onayıyla satılabilir.',
          'Satış bedeli köy sandığına yatırılmışsa kimse müdahale edemez.',
          '6360 Geçici m. 1/26 uyarınca Kanunun yayımı tarihinden sonra tüzel kişiliği kaldırılacak olan köylerin ve beldelerin taşınmaz satışı, tahsisi, kiralanması veya borçlanması **valilik/bakanlık (ve ilgili komisyon/onay) denetimine ve kısıtlamasına** tabi olduğundan onaysız ve muvazaalı devir işlemleri geçersizdir / iptale tabidir.'
        ],
        4,
        '6360 Geçici m. 1/25–26 hükmü yalnızca beldeleri değil, tüzel kişiliği kaldırılacak **köyleri ve il özel idarelerini de** kapsar. Geçiş döneminde köylerin taşınmaz satışı veya 3 yılı aşan kiralamaları valilik/ilgili merci izni olmaksızın yapılamaz; yapılan işlemler hukuka aykırı olup devir sonrası ilgili belediyece iptal davası açılabilir.',
        '6360 s. K. Geçici m. 1/25–26'
      ),
      q(
        17,
        16,
        'Orta',
        '6360 sayılı Kanun Geçici m. 1 uyarınca kurulan **Devir, Tasfiye ve Paylaştırma Komisyonu** ile ilgili olarak aşağıdakilerden hangisi **YANLIŞTIR**?',
        [
          'Komisyon ilin valisinin başkanlığında (veya görevlendireceği vali yardımcısının başkanlığında) toplanır.',
          'Komisyon, gerektiğinde alt komisyonlar kurabilir.',
          'Su ve kanalizasyon hizmetlerine ilişkin tesis, araç ve personel ilgili büyükşehir SKİ’ye devredilir.',
          'Komisyon kararlarına karşı yalnızca Yüksek Seçim Kuruluna itiraz edilebilir; idari yargıda dava açılamaz.',
          'Komisyon kararıyla yapılan devir ve tescil işlemleri vergi, resim ve harçtan muaftır.'
        ],
        3,
        'Devir, Tasfiye ve Paylaştırma Komisyonu seçim kurulu değil bir idari organdır; aldığı kararlara karşı Yüksek Seçim Kuruluna değil, genel yargı denetimi ilkesi (Anayasa m. 125) uyarınca **idare mahkemelerinde** iptal davası açılır. Diğer dört seçenek Geçici m. 1’e uygundur.',
        '6360 s. K. Geçici m. 1; Anayasa m. 125'
      ),
      q(
        17,
        17,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girdiği 30 Mart 2014 tarihinde, yeni kurulan bir büyükşehir ilçe belediyesinde henüz kendi kadro ve bütçe sistemi tam oturmadan devralınan personel ve mahalleler için maaş ve acil gider ödemesi yapılması gerekmiştir.\n\n6360 Geçici m. 1 çerçevesinde **devir ve tasfiye sürecinin tamamlanması ile bütçe geçişi** hakkında hangisi doğrudur?',
        [
          'Yeni belediyeler ilk bütçelerini kabul edene kadar memurlara maaş ödemezler.',
          'Devir ve teslim işlemleri tamamlanıncaya ve yeni bütçeler yürürlüğe girinceye kadar, mevcut hizmetlerin aksamaması için önceki belediye/İÖİ bütçelerinin ve ödeme/tahakkuk işlemlerinin kesintisiz yürütülmesine (ve komisyon kararına dayalı geçici ödenek kullanımına) ilişkin geçici geçiş hükümleri Geçici m. 1’de öngörülmüştür.',
          'İlk 6 ay tüm belediye harcamalarını doğrudan Maliye Bakanlığı yapar.',
          'Yeni ilçe belediyesinin bütçesi 1 yıl boyunca kaymakam tarafından harcanır.',
          'Eski bütçe ödeneklerinin tamamı Hazineye iade edilir.'
        ],
        1,
        '6360 Geçici m. 1 uyarınca kamu hizmetlerinde devamlılık esastır. Tüzel kişiliği yeni kurulan ilçelerin ve büyükşehir belediyelerinin ilk seçimleri takip eden dönemde kendi meclisleri tarafından bütçeleri kabul edilip onaylanıncaya kadar mali ve personel ödemelerinin aksamaması için önceki bütçe ve geçici aktarım düzenlemeleri işletilir.',
        '6360 s. K. Geçici m. 1'
      ),
      q(
        17,
        18,
        'İleri',
        'Olay: (M) Büyükşehir İlinde kaldırılan il özel idaresinin arşivleri, tapu kayıtları, ruhsat dosyaları ve devam eden imar/ruhsat müracaatlarının akıbeti incelenmektedir.\n\n6360 Geçici m. 1 uyarınca kaldırılan il özel idareleri ve belde belediyelerine ait **arşiv, dosya ve devam eden ruhsat/imar müracaatları** nasıl devredilir?',
        [
          'Tamamı imha edilir ve vatandaşların sıfırdan başvuru yapması istenir.',
          'Yalnızca Devlet Arşivleri Genel Müdürlüğüne gönderilir.',
          'Tamamı YİKOB deposunda 10 yıl bekletilir.',
          'Eski il genel meclisi üyelerine teslim edilir.',
          'Dosya ve arşivler konusu olan görev ve yer itibarıyla **devralan büyükşehir belediyesine, SKİ’ye, ilgili ilçe belediyesine veya YİKOB/Hazine kurumlarına** tutanakla devredilir; vatandaşların önceden yaptığı ve sonuçlanmamış başvurular halef idarelerce kaldığı yerden sonuçlandırılır.'
        ],
        4,
        'İdarenin devamlılığı ve hak kaybının önlenmesi ilkesi gereği Geçici m. 1 kapsamında arşivler, ruhsat/imar/maden dosyaları ve sonuçlanmamış başvurular görevli yeni kurumlara (belediye, SKİ veya YİKOB) tutanakla devredilir ve işlemler kaldığı aşamadan sürdürülür.',
        '6360 s. K. Geçici m. 1'
      ),
      q(
        17,
        19,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 29–34 ile 6360 Geçici m. 1 kapsamında, büyükşehir belediyesi olan illerde kaldırılan köylere ait **köy mezarlıkları, köy çeşmeleri, köy konağı ve okul lojmanlarının** akıbeti sorulmaktadır. Bir vatandaş, eski köyündeki köy konağının ilçe belediyesi tarafından satılıp satılamayacağını ve köy çeşmesinin mülkiyetini sormaktadır.\n\n6360 Geçici m. 1 ve 5216 m. 7 çerçevesinde bu taşınmazların yeni maliki ve kamu malı statüsü hakkında hangisi doğrudur?',
        [
          'Köy konağı, köy çeşmesi ve mezarlık gibi taşınmazlar kamu hizmetine özgü/orta malı niteliğini koruyarak devir komisyonu kararıyla görev alanına göre **ilçe belediyesine veya büyükşehir belediyesine** (mezarlıklar 5216 m. 7/s gereği kural olarak BŞB’ye, çeşme/su tesisleri SKİ/ilçeye, köy konağı ilçe belediyesine) devredilir; tahsis amacı kaldırılmadıkça özel mülke konu edilip satılamaz.',
          'Köy konağı satılır ve geliri mahalle muhtarının şahsi hesabına yatırılır.',
          'Mezarlıkların tamamı Tarım İl Müdürlüğüne devredilir.',
          'Köy çeşmeleri özel şahıslara ihale ile satılır.',
          'Okul lojmanları doğrudan muhtarlığın mülkiyetine geçer.'
        ],
        0,
        '6360 Geçici m. 1 uyarınca köy orta malları ve kamu hizmetine tahsisli yapılar (mezarlıklar 5216 m. 7/s uyarınca BŞB’ye, su şebeke/kaynakları SKİ’ye, köy konağı/sosyal tesis ise komisyonca ilçe belediyesine) devredilir ve kamu malı (tahsisli hizmet malı) vasfını korur.',
        '6360 s. K. Geçici m. 1; 5216 s. K. m. 7'
      ),
      q(
        17,
        20,
        'Orta',
        '6360 sayılı Kanunun Geçici 1. maddesine göre **büyükşehir belediyesi olan illerde kaldırılan il özel idarelerine ait tüm nakit varlıklar, araçlar ve taşınırların** paylaşımına ilişkin nihai karar alma yetkisi aşağıdakilerden hangisine aittir?',
        [
          'Doğrudan Türkiye Belediyeler Birliğine',
          'Büyükşehir Belediye Encümenine',
          'Valinin başkanlığında kurulan **Devir, Tasfiye ve Paylaştırma Komisyonuna**',
          'İl İlçe Seçim Kurulları Ortak Komisyonuna',
          'Sayıştay Birinci Dairesine'
        ],
        2,
        '6360 sayılı Kanun Geçici m. 1’e göre kaldırılan il özel idareleri, belde belediyeleri, köyler ve birliklerin tüm nakit, taşınır, taşınmaz, araç-gereç, alacak, borç ve personelinin paylaşımında yetkili ve görevli tek merci ilde **Valinin başkanlığında kurulan Devir, Tasfiye ve Paylaştırma Komisyonudur**.',
        '6360 s. K. Geçici m. 1'
      )
    ]
  },
  {
    id: 'kanun-6360-test-18',
    testNumber: 18,
    title: 'Test 18 · UKOME, AYKOME, SKİ (2560), İmar Planları ve Altyapı Yetkileri',
    articleRange: '6360 & 5216 m. 7–11 & 2560 s. K.',
    focusSummary:
      '6360 sonrası il mülki sınırında UKOME (Ulaşım Koordinasyon Merkezi) ve AYKOME (Altyapı Koordinasyon Merkezi) kararlarının bağlayıcılığı, 2560 sayılı Kanuna tabi SKİ’lerin tüzel kişiliği ve organları (Genel Kurul olarak BŞB Meclisi), kırsal imar planları, kaçak yapı denetimi ve Kıyı/İmar Kanunu yetkileri.',
    durationMinutes: 25,
    questions: [
      q(
        18,
        1,
        'İleri',
        'Olay: 6360 sayılı Kanun ile il mülki sınırına genişleyen (B) Büyükşehir Belediyesinde **Ulaşım Koordinasyon Merkezi (UKOME)**, il merkezine 80 km uzaklıktaki bir kırsal ilçenin merkezine giden minibüs hatlarının güzergâhını değiştirmiş ve yeni bir taksi durağı ile ücret tarifesi belirlemiştir. Söz konusu ilçe belediye başkanı, "bu ilçe merkezindeki yerel minibüs ve taksiler bizim sınırımızdadır, UKOME kararını tanımıyoruz" diyerek uygulamayı durdurmak istemiştir.\n\n5216 sayılı Kanun m. 9 ve 6360 çerçevesinde UKOME kararlarının hukuki bağlayıcılığı hakkında hangisi doğrudur?',
        [
          'UKOME yalnız il merkezindeki toplu taşımadan sorumludur; dış ilçelerde ilçe belediye meclisi yetkilidir.',
          'UKOME kararları tavsiye niteliğindedir; ilçe belediyesi onaylamazsa yürürlüğe girmez.',
          'Kırsal ilçelerde ulaşım düzenleme yetkisi YİKOB’a aittir.',
          '5216 m. 9 ve 6360 m. 6–7 uyarınca UKOME, il mülki sınırının tamamında kara, deniz, su ve demiryolu üzerindeki her türlü taşımacılık, trafik ve toplu taşıma hizmetlerini koordinasyon içinde düzenlemeye yetkilidir; alınan UKOME kararları büyükşehir belediyesini, ilçe belediyelerini ve ildeki tüm kamu kurum ve kuruluşlarını **bağlar**.',
          'UKOME kararlarının geçerli olması için ilçe belediye meclisinin 2/3 oyu şarttır.'
        ],
        3,
        '5216 sayılı Kanun m. 9 uyarınca UKOME, büyükşehir sınırları içindeki tüm kara, deniz, su ve demiryolu taşımacılığı ile trafik düzenlemesinde en üst koordinasyon organıdır. 6360 ile il mülki sınırına çıkılmasıyla ildeki tüm ilçeler kapsama girmiştir ve m. 9 gereğince UKOME kararları belediyeler ile tüm kamu kurumları için **bağlayıcıdır**.',
        '5216 s. K. m. 9; 6360 s. K. m. 6–7'
      ),
      q(
        18,
        2,
        'İleri',
        'Olay: (M) Büyükşehir Belediyesinde faaliyet gösteren elektrik dağıtım şirketi ile telekomünikasyon şirketi, büyükşehire yeni bağlanan bir kırsal ilçenin sokaklarında fiber kablo ve yeraltı enerji hattı döşemek için doğrudan ilçe belediyesinden kazı izni alarak asfaltı kazmaya başlamıştır.\n\n5216 sayılı Kanun m. 8 uyarınca büyükşehir sınırları içindeki **altyapı kazı izinleri ve ortak kazı programının** koordinasyonunu yürütmeye yetkili merkez hangisidir?',
        [
          'İlçe Belediye Encümeni',
          'Büyükşehir **Altyapı Koordinasyon Merkezi (AYKOME)** (ancak AYKOME ilke/tarife kararları çerçevesinde ve ortak programla izin verilir; izinsiz veya programsız kazı yapılamaz)',
          'Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB)',
          'Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğü',
          'Enerji Piyasası Düzenleme Kurumu (EPDK)'
        ],
        1,
        '5216 sayılı Kanunun 8. maddesi uyarınca büyükşehir sınırları içindeki tüm altyapı yatırımlarını (su, kanalizasyon, doğalgaz, elektrik, telekom vb.) koordinasyon içinde yürütmek, ortak kazı programı ve **kazı ruhsatı/zemin tahrip bedeli** esaslarını belirlemek **AYKOME (Altyapı Koordinasyon Merkezi)**’nin yetkisindedir.',
        '5216 s. K. m. 8; 6360 s. K. m. 6'
      ),
      q(
        18,
        3,
        'İleri',
        'Olay: 6360 sayılı Kanunla kurulan 14 yeni büyükşehir belediyesinden biri olan (T) ilinde 2560 sayılı Kanun Ek m. 5 uyarınca kurulan Su ve Kanalizasyon İdaresi (**TESKİ**) hakkında aşağıdakilerden hangileri doğrudur?\n(I) Ayrı bir kamu tüzel kişiliğine ve müstakil bütçeye sahiptir.\n(II) Genel Kurulu, büyükşehir belediye meclisidir ve Mayıs ile Kasım aylarında Genel Kurul sıfatıyla toplanır.\n(III) Yönetim Kurulu Başkanı büyükşehir belediye başkanıdır.\n(IV) İlçe belediyeleri de kendi sınırları içinde ayrı içme suyu ve kanalizasyon şebekesi kurup işletebilir.',
        [
          'I ve II',
          'II ve III',
          'I, III ve IV',
          'II, III ve IV',
          'I, II ve III'
        ],
        4,
        '2560 sayılı Kanun uyarınca SKİ’ler (I) büyükşehir belediyesine bağlı, müstakil bütçeli ve **kamu tüzel kişiliğine** sahip kuruluşlardır; (II) **Genel Kurulu**, büyükşehir belediye meclisidir (Mayıs ve Kasım aylarında olağan toplanır); (III) **Yönetim Kurulu Başkanı** büyükşehir belediye başkanıdır. Ancak (IV) yanlıştır: İl mülki sınırında su ve kanalizasyon yetkisi münhasıran SKİ’ye aittir, ilçe belediyeleri ayrı su/kanalizasyon idaresi veya şebekesi işletemez.',
        '2560 s. K. m. 1, 5, 7, Ek m. 5; 6360 s. K. m. 1'
      ),
      q(
        18,
        4,
        'İleri',
        'Olay: (K) Büyükşehir Belediyesi sınırları içindeki (Y) ilçe belediyesi, kendi sınırları içindeki bir alanda 1/1000 ölçekli uygulama imar planını hazırlamış ve meclisinde kabul ederek büyükşehir belediyesine göndermiştir. Ancak aradan 6 ay geçmesine rağmen büyükşehir belediye meclisi henüz bir karar vermemiştir; ayrıca başka bir bölgede büyükşehir meclisi, ilçe belediyesinin hazırladığı planı **değiştirerek** onaylamıştır.\n\n5216 sayılı Kanun m. 7/b ve m. 14 çerçevesinde ilçe imar planlarının BŞB’de onaylanma süreci hakkında hangisi doğrudur?',
        [
          '5216 m. 7/b’ye göre BŞB meclisi ilçe meclisinin 1/1000 uygulama imar planlarını **aynen veya değiştirerek** onaylayabilir; BŞB m. 14’teki süreler (3 ay içinde görüşme/onay ve itiraz) ile nazım imar planının yürürlüğe girmesinden itibaren 1 yıl içinde ilçe yapmazsa BŞB’nin re’sen yapma yetkisi saklıdır.',
          'Büyükşehir meclisi ilçe belediyesinin imar planını hiçbir şekilde değiştiremez, yalnızca aynen kabul veya reddedebilir.',
          '6 ay geçerse ilçe imar planı kendiliğinden iptal edilir.',
          '1/1000 planları büyükşehir meclisi yerine YİKOB onaylar.',
          'İlçe belediye meclisinin kararı valinin onayıyla BŞB’ye sorulmadan yürürlüğe girer.'
        ],
        0,
        '5216 sayılı Kanun m. 7/b uyarınca büyükşehir belediyesi, ilçe belediyelerinin nazım imar planına uygun olarak hazırlayacağı 1/1000 ölçekli uygulama imar planlarını **aynen veya değiştirerek onaylamak** ve uygulanmasını denetlemekle yetkilidir (nazım planın yürürlüğe girmesinden itibaren 1 yıl içinde ilçe uygulama planını yapmazsa BŞB re’sen yapar).',
        '5216 s. K. m. 7/1-b'
      ),
      q(
        18,
        5,
        'İleri',
        'Olay: (Z) Büyükşehir Belediyesi sınırları içindeki (R) ilçesinde deniz kıyısına yakın bir alanda ruhsatsız (kaçak) bir yapı inşa edildiği tespit edilmiş, ancak (R) ilçe belediyesi 3194 sayılı İmar Kanunu m. 32 ve 42 uyarınca yapı tatil zaptı düzenlememiş ve yıkım kararı almamıştır.\n\n5216 sayılı Kanun m. 11 uyarınca ilçe belediyesinin imar denetimindeki ihmali hâlinde **büyükşehir belediyesinin** kullanabileceği yetki nedir?',
        [
          'Büyükşehir belediyesi ilçe belediyesinin imar yetkilerine kesinlikle müdahale edemez.',
          'Büyükşehir belediyesi ilçe belediye başkanını görevden alır.',
          '5216 m. 11 uyarınca BŞB ilçe belediyelerinin imar uygulamalarını denetler; eksiklik veya mevzuata aykırılık tespit ederse bunun giderilmesi için ilçe belediyesine **3 ayı geçmemek üzere süre verir**; bu süre içinde giderilmezse **büyükşehir belediyesi aykırılığı bizzat gidermeye (yıkım/mühürleme dâhil) yetkilidir**.',
          'Kaçak yapıyı yıkmak yalnız YİKOB’un yetkisindedir.',
          'Yalnızca Çevre Bakanlığı yıkım kararı alabilir, BŞB karışamaz.'
        ],
        2,
        '5216 sayılı Kanun m. 11 (Büyükşehir belediyesinin imar denetim yetkisi) uyarınca BŞB ilçe belediyelerinin imar uygulamalarını denetler; aykırılık veya ihmal tespitinde ilçe belediyesine **3 ayı geçmemek üzere süre verir**. Süre sonunda giderilmezse BŞB ruhsatsız/ruhsata aykırı yapıyı bizzat yıkma dâhil gerekli işlemleri yapmaya yetkilidir.',
        '5216 s. K. m. 11'
      ),
      q(
        18,
        6,
        'İleri',
        'Olay: 6360 sayılı Kanunla il mülki sınırının tamamı büyükşehir belediyesi sınırı olduktan sonra, daha önce il özel idaresi tarafından onaylanmış bulunan 1/100.000 ölçekli veya il bütününe yönelik çevre düzeni planı ile büyükşehir belediyesinin **1/25.000 veya 1/5000 nazım imar planı** yetkileri arasındaki hiyerarşi ve Çevre, Şehircilik ve İklim Değişikliği Bakanlığının rolü incelenmektedir.\n\n5216 sayılı Kanun m. 7/b ve 3194 sayılı Kanun uyarınca büyükşehir belediyesinin il mülki sınırındaki nazım imar planı ve çevre düzeni planı yetkisi nasıldır?',
        [
          'Büyükşehir belediyeleri 1/1000’den 1/100.000’e kadar tüm planları tek başına onaylar; Bakanlığın hiçbir yetkisi yoktur.',
          'Çevre düzeni planını ilçe belediyeleri ayrı ayrı yapar.',
          '6360 ile büyükşehirlerde çevre düzeni planı yapımı tamamen yasaklanmıştır.',
          'İl çevre düzeni planı yapma yetkisi tamamen YİKOB’a verilmiştir.',
          '5216 m. 7/b uyarınca büyükşehir belediyesi il çevre düzeni planı varsa buna uygun olarak **5.000 ile 25.000 arasındaki her ölçekte nazım imar planını** yapar/onaylar (il sınırının tamamını kapsayan 1/25.000 ölçekli nazım planlar dâhil; 1/100.000 çevre düzeni planları ise 1 no.lu CBK/644 m. kapsamında Bakanlık yetkisindedir ve BŞB meclisi de kendi sınırı için 5216 m. 7/b çerçevesinde plan hazırlar).'
        ],
        4,
        '3194 sayılı İmar Kanunu ve 5216 m. 7/b uyarınca il/bölge ölçeğindeki 1/100.000 çevre düzeni planları Çevre, Şehircilik ve İklim Değişikliği Bakanlığı yetkisinde (ancak BŞB sınırında BŞB görüşü ve katılımıyla), büyükşehir il mülki sınırındaki **1/5.000 ve 1/25.000 ölçekli nazım imar planları** ise **Büyükşehir Belediyesinin** yetkisindedir.',
        '5216 s. K. m. 7/1-b; 3194 s. K.'
      ),
      q(
        18,
        7,
        'İleri',
        'Olay: (P) Büyükşehir Belediyesinde UKOME toplantısında, yalnızca (A) ilçesi içindeki iki mahalle arasında yeni bir okul servis güzergâhı belirlenmesi gündeme alınmıştır. Toplantıya (A) ilçe belediyesinin temsilcisi de katılmıştır.\n\n5216 sayılı Kanun m. 9 uyarınca **ilçe belediye başkanlarının (veya temsilcilerinin) UKOME toplantılarına katılma ve oy kullanma** usulü hakkında hangisi doğrudur?',
        [
          'İlçe belediye başkanları (veya temsilcileri), UKOME’nin yalnızca **kendi ilçelerini ilgilendiren konularının** görüşüldüğü toplantılara katılır ve oy kullanırlar; bunun yanında UKOME’de Emniyet, Jandarma, Karayolları, Ulaştırma vb. merkezi idare temsilcileri de yer alır.',
          'Tüm 30 ilçe belediye başkanı her UKOME toplantısına tam üye olarak katılıp ilin tamamı için oy kullanır.',
          'UKOME yalnızca büyükşehir meclis üyelerinden oluşur, merkezi idare temsilcisi yoktur.',
          'UKOME başkanı ilçe kaymakamıdır.',
          'İlçe belediye temsilcileri UKOME toplantılarına hiçbir şekilde alınmaz.'
        ],
        0,
        '5216 sayılı Kanun m. 9 uyarınca UKOME, büyükşehir belediye başkanı (veya görevlendirdiği kişi) başkanlığında büyükşehir birimleri ile ilgili merkezi idare/kamu kurumu temsilcilerinden (Emniyet, Jandarma, TCDD, Karayolları, Ulaştırma vb.) oluşur; ilçe belediye başkanları ise yalnızca **kendi ilçelerini ilgilendiren konuların** görüşülmesinde üye olarak katılırlar.',
        '5216 s. K. m. 9'
      ),
      q(
        18,
        8,
        'İleri',
        'Olay: 6360 sayılı Kanunla büyükşehir olan (G) ilinde yeni kurulan Su ve Kanalizasyon İdaresi (SKİ), köy iken mahalleye dönüşen (V) yerleşimindeki eski köy içme suyu deposunun yenilenmesi sırasında özel bir vatandaşa ait tarlayı **kamulaştırmak** istemektedir.\n\n2560 sayılı Kanun m. 20 ve 2942 sayılı Kamulaştırma Kanunu uyarınca SKİ’nin kamulaştırma yetkisi hakkında hangisi doğrudur?',
        [
          'SKİ ayrı tüzel kişiliği olmadığı için tek başına kamulaştırma yapamaz; büyükşehir belediyesinden ister.',
          'Kamulaştırma yetkisi yalnız ilçe belediyelerine aittir.',
          'SKİ ayrı bir kamu tüzel kişiliğine sahip olduğundan su ve kanalizasyon tesisleri için kendi Yönetim Kurulu kararı (kamu yararı kararı) ile 2942 sayılı Kanun kapsamında doğrudan kendi adına **kamulaştırma** yapabilir.',
          'Köyden mahalleye dönüşen yerlerde hiçbir kamu idaresi kamulaştırma yapamaz.',
          'SKİ yalnızca YİKOB’un izniyle kamulaştırma yapabilir.'
        ],
        2,
        '2560 sayılı İSKİ Kanunu m. 1 ve m. 20 uyarınca SKİ’ler ayrı kamu tüzel kişiliğine sahip olup görev alanlarındaki su, baraj, isale hattı, arıtma ve kanalizasyon tesisleri için 2942 sayılı Kamulaştırma Kanunu hükümlerine göre bizzat kendi yönetim kurulu kararıyla kamulaştırma yetkisine sahiptir.',
        '2560 s. K. m. 1, 20; 2942 s. K.'
      ),
      q(
        18,
        9,
        'İleri',
        'Olay: (H) Büyükşehir Belediyesinde **2560 sayılı Kanunun 13. ve 23. maddeleri** kapsamında SKİ tarafından hazırlanan su satış ve atık su (kullanılmış suların uzaklaştırılması) tarifesi taslağı tartışılmaktadır. Bazı vatandaşlar tarifeyi Yönetim Kurulunun belirleyip doğrudan uyguladığını düşünmektedir.\n\n2560 sayılı Kanun uyarınca büyükşehirlerde **su ve atık su tarifelerini onaylayıp yürürlüğe koyma** yetkisi hangi organa aittir?',
        [
          'SKİ Genel Müdürüne',
          'SKİ **Genel Kuruluna** (yani **Büyükşehir Belediye Meclisine**)',
          'SKİ Yönetim Kuruluna',
          'İl Tüketici Hakem Heyetine',
          'İlçe Belediye Meclislerine'
        ],
        1,
        '2560 sayılı Kanun m. 6/f ve m. 23 uyarınca SKİ Yönetim Kurulunun teklif ettiği su satış ve kullanılmış suların uzaklaştırılması tarifeleri ile yıllık bütçe, bilanço ve kadro cetvelleri **Genel Kurul** (yani büyükşehir belediye meclisi) tarafından görüşülüp onaylanarak yürürlüğe girer.',
        '2560 s. K. m. 6, 23'
      ),
      q(
        18,
        10,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesinden sonra (S) Büyükşehir Belediyesi il mülki sınırının tamamında bulunan yolların sınıflandırılmasında, bir ilçeye bağlı 12 kırsal mahalleyi birbirine ve ilçe merkezine bağlayan **grup köy/mahalle yolları** ile ilçe merkezindeki **tali sokakların** bakım ve asfaltlama sorumluluğu konusunda iki belediye anlaşmazlığa düşmüştür.\n\n5216 sayılı Kanun m. 7/g ve 6360 çerçevesinde yol yapımı ve bakımındaki genel kural nasıldır?',
        [
          'İl sınırındaki tüm sokak ve caddeler istisnasız büyükşehir belediyesinindir.',
          'Tüm grup yolları ilçe belediyesine, il merkezindeki caddeler KGM’ye aittir.',
          'Kırsal mahalle yollarının tamamı YİKOB tarafından yapılır.',
          'Büyükşehir belediyesi m. 7/g kapsamında meydan, bulvar, cadde ve **ana yolları** (ve köyleri/mahalleleri ilçe merkezine bağlayan grup ana bağlantı yollarını) yapmak, bakım ve onarımını sağlamakla yükümlüyken; ilçe belediyeleri kendi görev alanlarındaki **tali cadde ve sokakların** yapım ve bakımından sorumludur (BŞB meclisi kararıyla yol paylaşım listesi belirlenir).',
          'Karayolları Genel Müdürlüğü bütün mahalle yollarını devralmıştır.'
        ],
        3,
        '5216 sayılı Kanun m. 7/1-g ve 6360 düzenlemesi gereğince BŞB meclisi kararıyla belirlenen **bulvar, cadde, meydan ve ana yollar** (kırsal mahalleleri ilçe/il merkezine bağlayan ana grup yolları dâhil) büyükşehir belediyesinin sorumluluğundadır; bunun dışında kalan **sokak ve ara yollar** ise ilçe belediyesinin görev alanındadır.',
        '5216 s. K. m. 7/1-g; 6360 s. K. m. 7'
      ),
      q(
        18,
        11,
        'İleri',
        'Olay: (E) Büyükşehir Belediyesinde büyükşehir belediyesi, 5216 m. 7/b ve 5393 m. 15 uyarınca bir kırsal mahalledeki eski bir tarım arazisinin **"tarım dışı alana (sanayi imarına)"** dönüştürülmesine yönelik nazım imar planı değişikliği yapmak istemektedir.\n\n5403 sayılı Toprak Koruma ve Arazi Kullanımı Kanunu ile 5216/6360 mevzuatı birlikte değerlendirildiğinde büyükşehir belediyesinin tarım arazilerini re’sen imara açma yetkisi hakkında hangisi doğrudur?',
        [
          '6360 ile il mülki sınırları büyükşehire verilmiş olsa da **5403 sayılı Toprak Koruma ve Arazi Kullanımı Kanunu** hükümleri aynen geçerlidir; mutlak tarım arazileri, özel ürün arazileri ve dikili tarım arazileri Tarım ve Orman Bakanlığının (Toprak Koruma Kurulunun) izni ve tarım dışı kullanım onayı alınmadan büyükşehir meclisi kararıyla doğrudan imara açılamaz.',
          '6360 sonrasında büyükşehir belediyesi ildeki bütün tarım arazilerini izin almadan imara açabilir.',
          'Tarım arazilerinin imara açılması için yalnız muhtarlık izni yeterlidir.',
          '5403 sayılı Kanun yalnızca 51 büyükşehir olmayan ilde uygulanır.',
          'Büyükşehir encümeni kararıyla tarım arazisi vasfı doğrudan kaldırılır.'
        ],
        0,
        '6360 sayılı Kanunla köylerin ve kırsal alanların büyükşehir belediye sınırına dâhil edilmesi, bu alanlardaki tarım, mera ve orman arazilerinin koruma statüsünü kaldırmamıştır. **5403 sayılı Toprak Koruma ve Arazi Kullanımı Kanunu** uyarınca tarım arazilerinin amaç dışı kullanımı için Toprak Koruma Kurulu ve Bakanlık/Valilik izni zorunludur.',
        '5403 s. K. m. 13; 5216 s. K. m. 7; 6360 s. K.'
      ),
      q(
        18,
        12,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesinden sonra (A) Büyükşehir Belediyesinde **AYKOME** tarafından, kırsal bir mahalleden geçecek doğalgaz boru hattı çalışması için bir yıllık ortak kazı takvimi belirlenmiş ve zemin tahrip bedeli tarifesi çıkarılmıştır. Doğalgaz şirketi ise "AYKOME’nin tarife koyma ve kazı takvimini belirleme yetkisi sadece merkez ilçelerde vardır" itirazında bulunmuştur.\n\n5216 sayılı Kanun m. 8 uyarınca AYKOME’nin yetki alanı ve zemin tahrip bedeli gelirlerinin paylaşımı hakkında hangisi doğrudur?',
        [
          'AYKOME yalnız merkez ilçelerde yetkilidir; kırsalda izin gerekmez.',
          'AYKOME kararları özel şirketler açısından tavsiye niteliğindedir.',
          '5216 m. 8 ve 6360 m. 6 uyarınca AYKOME tüm **il mülki sınırında** yetkilidir; kazı ruhsatı vermek, ortak program yapmak ve BŞB meclisince belirlenen tarifeye göre **zemin tahrip bedelini** (bölgesel yol sorumluluğuna göre BŞB veya ilgili ilçe belediyesi adına/hesabına) düzenlemek AYKOME’nin görevidir.',
          'Doğalgaz şirketleri hiçbir belediyeye zemin tahrip bedeli ödemez.',
          'Zemin tahrip bedelinin tamamı YİKOB hesabına aktarılır.'
        ],
        2,
        '5216 sayılı Kanun m. 8 ve Büyükşehir Belediyesi Koordinasyon Merkezleri Yönetmeliği uyarınca AYKOME il mülki sınırının tamamında altyapı kazı ruhsatı ve ortak programından sorumludur. Üst yapı (zemin) tahrip bedelleri ise kazılan yol büyükşehir yol ağında ise BŞB’ye, ilçe belediyesinin yol/sokağında ise ilgili ilçe belediyesine ödenir.',
        '5216 s. K. m. 8; 6360 s. K. m. 6'
      ),
      q(
        18,
        13,
        'İleri',
        'Olay: (D) Büyükşehir Belediyesi, kendi sınırları içinde **ilçe belediyelerinin yaptığı 1/1000 ölçekli uygulama imar planlarını** incelerken, (X) ilçe belediyesinin hazırladığı planın büyükşehirin onayladığı 1/5000’lik nazım imar planına aykırı olduğunu tespit etmiştir.\n\n5216 sayılı Kanun m. 7/b ve m. 14 çerçevesinde bu aykırılık karşısında büyükşehir belediye meclisinin sahip olduğu yetki nedir?',
        [
          'İlçe meclisinin kararını hiçbir değişiklik yapmadan onaylamak zorundadır.',
          'Konuyu doğrudan Anayasa Mahkemesine gönderir.',
          'İlçe belediye meclisini doğrudan fesheder.',
          'Büyükşehir belediye meclisi, nazım imar planına aykırı olan ilçe uygulama imar planını **değiştirerek onaylayabilir** veya düzeltilmek/yeniden yapılmak üzere **iade edebilir / reddedebilir**.',
          'Büyükşehir encümeni ilçe planını onaylar.'
        ],
        3,
        '5216 sayılı Kanun m. 7/b ve imar mevzuatı (planların kademeli birlikteliği ilkesi) uyarınca 1/1000 uygulama imar planı, 1/5000 nazım imar planına uygun olmak zorundadır. BŞB meclisi, ilçe belediyesinden gelen 1/1000 planı nazım plana aykırı bulursa reddedebilir/iade edebilir veya nazım plana uyumlu hâle getirerek **değiştirerek onaylayabilir**.',
        '5216 s. K. m. 7/1-b; 3194 s. K.'
      ),
      q(
        18,
        14,
        'İleri',
        'Olay: 6360 sayılı Kanunla birlikte büyükşehir belediyesi olan (M) ilinde **toplu taşıma araçlarına (taksi, minibüs, halk otobüsü) plaka tahsisi** ve yeni hat açma yetkisi üzerine esnaf odası ile büyükşehir belediyesi arasında ihtilaf çıkmıştır. Esnaf odası, bu yetkinin il trafik komisyonuna ait olduğunu savunmuştur.\n\n5216 sayılı Kanun m. 9 ve m. 7/f uyarınca **büyükşehir belediyesi bulunan 30 ilde** ticari plaka tahsisi, sayısı ve hat belirleme yetkisi hangi organdadır?',
        [
          'İl Trafik Komisyonundadır.',
          'YİKOB Başkanı Vali Yardımcısındadır.',
          'İlçe Belediye Encümenlerindedir.',
          'Şoförler ve Otomobilciler Odasındadır.',
          'Büyükşehir belediyesi bulunan illerde İl Trafik Komisyonunun bu alandaki yetkileri **UKOME** tarafından kullanılır; dolayısıyla ticari taksi, dolmuş, servis plakalarının sayısı, hat ve güzergâhları ile ücret tarifelerini belirleme yetkisi münhasıran **UKOME’ye** (ve ilgili ihale/ruhsat uygulamalarında BŞB’ye) aittir.'
        ],
        4,
        '2918 sayılı Karayolları Trafik Kanunu ve 5216 sayılı Kanun m. 9 uyarınca büyükşehir belediyesi bulunmayan 51 ilde İl Trafik Komisyonuna ait olan trafik/toplu taşıma düzenleme yetkisi, **30 büyükşehir ilinde UKOME’ye** verilmiştir. UKOME tüm il mülki sınırında ticari plaka sayısı, hat/güzergâh ve tarifeleri karara bağlar.',
        '5216 s. K. m. 9; 2918 s. K. m. 12'
      ),
      q(
        18,
        15,
        'Orta',
        'Olay: (K) Büyükşehir Belediyesi bünyesinde faaliyet gösteren **SKİ (Su ve Kanalizasyon İdaresi)** Genel Müdürlüğünün üst yönetimi ile karar organları incelenmektedir. 2560 sayılı Kanun uyarınca **SKİ Genel Müdürünün atanma usulü** aşağıdakilerden hangisidir?',
        [
          'SKİ Genel Kurulu (meclis) tarafından seçilir.',
          'Büyükşehir belediye başkanının teklifi üzerine Çevre, Şehircilik ve İklim Değişikliği Bakanı (eski düzenlemede İçişleri Bakanı) tarafından atanır.',
          'Vali tarafından doğrudan atanır.',
          'İlçe belediye başkanlarının oylarıyla 5 yıllığına seçilir.',
          'Sayıştay tarafından atanır.'
        ],
        1,
        '2560 sayılı Kanun m. 11 (ve 703 s. KHK/CBK uyarlaması) uyarınca SKİ Genel Müdürü, **büyükşehir belediye başkanının teklifi üzerine ilgili Bakan (Çevre, Şehircilik ve İklim Değişikliği Bakanı)** tarafından atanır (büyükşehir belediye genel sekreteriyle benzer atama usulüne tabidir; genel müdür yardımcıları ve daire başkanları ise genel müdürün teklifi ve BŞB başkanının onayı ile atanır).',
        '2560 s. K. m. 11'
      ),
      q(
        18,
        16,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesi sonrası kıyı şeridi bulunan (M) ve (A) yeni büyükşehirlerinde, **3621 sayılı Kıyı Kanunu** kapsamında sahil şeritlerindeki günübirlik tesislerin imar/ruhsat ve çevre temizliği yetkilerinin dağılımı incelenmektedir.\n\n5216 sayılı Kanun m. 7 ve 3621 sayılı Kıyı Kanunu çerçevesinde büyükşehir belediyelerinin **deniz/kıyı alanları ve deniz kirliliği** konusundaki görevlerinden hangisi doğrudur?',
        [
          'Kıyı şeridindeki tüm dolgu imar planlarını ilçe belediyeleri tek başına onaylar.',
          'Deniz araçlarının atıklarını toplama görevi YİKOB’a verilmiştir.',
          '5216 m. 7/i ve m. 7/1 uyarınca **deniz araçlarının atıklarını toplamak, arıtmak ve bununla ilgili düzenlemeleri yapmak** ile büyükşehirin bütününde çevre ve kıyı sağlığını korumak büyükşehir belediyesinin görevidir; kıyılardaki dolgu ve kıyı kenar çizgisi onayları ise 3621 s. Kanun kapsamında merkezi idare (ÇŞİB/Valilik) yetki ve denetimine tabidir.',
          'Büyükşehir belediyelerinin kıyı temizliğiyle hiçbir ilgisi yoktur.',
          '3621 sayılı Kıyı Kanunu 6360 sayılı Kanunla yürürlükten kaldırılmıştır.'
        ],
        2,
        '5216 sayılı Kanun m. 7/i uyarınca **deniz araçlarının atıklarını toplamak, arıtmak ve buna ilişkin düzenlemeleri yapmak** büyükşehir belediyesinin görevidir (ilçelerde kıyı temizliği ve 3621 sayılı Kıyı Kanununun dolgu/kıyı kenar çizgisi onay yetkileri ise Çevre, Şehircilik ve İklim Değişikliği Bakanlığı ile valilik denetimi çerçevesinde yürütülür).',
        '5216 s. K. m. 7/1-i; 3621 s. K.'
      ),
      q(
        18,
        17,
        'İleri',
        'Olay: (L) Büyükşehir Belediyesi sınırları içindeki bir ilçede **5393 sayılı Kanun m. 15/1-c ve 5216 m. 7** kapsamında büyük bir sanayi tesisine **Gayrisıhhi Müessese (GSM) İşyeri Açma ve Çalışma Ruhsatı** verilecektir. Söz konusu fabrika I. Sınıf Gayrisıhhi Müessese niteliğindedir.\n\n5216 sayılı Kanun m. 7/j uyarınca **1. Sınıf Gayrisıhhi Müesseseler** ile **2. ve 3. Sınıf Gayrisıhhi Müesseselere** ruhsat verme yetkisi büyükşehir belediyesi ve ilçe belediyeleri arasında nasıl paylaşılmıştır?',
        [
          'Tüm 1., 2. ve 3. sınıf GSM ruhsatları ilçe belediyesince verilir.',
          'Tüm GSM ruhsatları YİKOB tarafından verilir.',
          '1. ve 2. sınıfı BŞB verir, 3. sınıfı ilçe verir.',
          'Tüm GSM ruhsatları yalnızca Ticaret Bakanlığınca verilir.',
          '5216 m. 7/j ve 7/2 uyarınca **1. sınıf gayrisıhhi müesseseleri** ruhsatlandırmak ve denetlemek **büyükşehir belediyesinin**, **2. ve 3. sınıf gayrisıhhi müesseseleri** (sıhhi işyerleri ve umuma açık istirahat-eğlence yerleriyle birlikte) ruhsatlandırmak ve denetlemek ise **ilçe belediyelerinin** görevidir (ancak BŞB kendi yaptığı veya işlettiği alanlardaki işyerlerine ruhsat verebilir).'
        ],
        4,
        '5216 sayılı Kanun m. 7/1-j ve İşyeri Açma ve Çalışma Ruhsatlarına İlişkin Yönetmelik uyarınca büyükşehir sınırları içinde **1. sınıf gayrisıhhi müesseseleri** ruhsatlandırmak ve denetlemek **büyükşehir belediyesine**; **2. ve 3. sınıf gayrisıhhi müesseseler** ile sıhhi ve umuma açık işyerlerini ruhsatlandırmak ise **ilçe belediyelerine** aittir.',
        '5216 s. K. m. 7/1-j'
      ),
      q(
        18,
        18,
        'İleri',
        'Olay: (T) Büyükşehir Belediyesinin büyükşehir belediye başkanı, UKOME toplantısında alınan ve kendi partisinin seçim vaadine aykırı bulduğu bir toplu taşıma ücret tarifesi kararını onaylamak istememektedir. Öte yandan, UKOME kararlarının yürürlüğe girmesi için belediye başkanının imzası veya büyükşehir meclisinin onayı gerekip gerekmediği tartışılmaktadır.\n\n5216 sayılı Kanun m. 9 ve Koordinasyon Merkezleri Yönetmeliği uyarınca UKOME kararlarının kesinleşme ve yürürlük süreci hakkında hangisi doğrudur?',
        [
          'UKOME kararları ancak büyükşehir belediye meclisinin onayından sonra yürürlüğe girer.',
          'UKOME kararları toplantıya katılanların salt çoğunluğu ile alınır ve **büyükşehir belediye başkanının onayı** ile yürürlüğe girer (belediye meclisi onayına tabi değildir; ancak başkanın onaylamaması idari denetim/yargı konusu olabilir).',
          'UKOME kararlarını il valisi onaylamadan uygulanamaz.',
          'UKOME kararları YİKOB tarafından veto edilebilir.',
          'UKOME kararları mutlaka Resmî Gazete’de yayımlanmalıdır.'
        ],
        1,
        '5216 m. 9 ve Büyükşehir Belediyesi Koordinasyon Merkezleri Yönetmeliği uyarınca UKOME ve AYKOME kararları üye salt çoğunluğuyla alınır ve **büyükşehir belediye başkanının onayı ile yürürlüğe girer**; bu kararların ayrıca büyükşehir belediye meclisinden geçirilmesine gerek yoktur.',
        '5216 s. K. m. 8–9'
      ),
      q(
        18,
        19,
        'İleri',
        'Olay: 6360 sayılı Kanunla büyükşehir belediyesine bağlanan bir kırsal ilçede, büyükşehir belediyesi m. 7/r uyarınca yeni bir **otopark** işletmeye başlamış ve aynı ilçedeki açık-kapalı otopark işletme ruhsatlarını denetlemek istemiştir. İlçe belediyesi ise "kendi sokağımızdaki otopark ruhsatını sadece biz veririz" demiştir.\n\n5216 sayılı Kanun m. 7/l ve 6360 ile değişik m. 15 hükümleri çerçevesinde büyükşehir sınırlarında **otopark işletme ve ruhsatlandırma** yetkisi nasıldır?',
        [
          'Otoparklarla ilgili tüm yetkiler tamamen ilçe belediyesine aittir.',
          'Büyükşehirde otopark işletmek yalnızca Emniyet Müdürlüğüne aittir.',
          'Yalnızca katlı otoparklar BŞB’ye, açık otoparklar YİKOB’a aittir.',
          '5216 m. 7/l uyarınca büyükşehir belediyesince belirlenen yollar ile **bölge otoparklarını, açık ve kapalı otoparkları** yapmak/yaptırmak, işletmek/işlettirmek ve **ruhsatlandırmak** büyükşehir belediyesinin görev ve yetkisidir (ilçe belediyeleri kendi sokaklarında BŞB düzenlemeleriyle uyumlu tali/mahalli uygulamalar yürütse de genel otopark ruhsat ve tarife yetkisi BŞB’dedir).',
          'Otoparklardan hiçbir şekilde ücret alınamaz.'
        ],
        3,
        '5216 sayılı Kanun m. 7/1-l (ve 6360 m. 18 ile 5393 m. 15 uyarlamaları) gereğince büyükşehir belediyesi sınırları içinde yol üstü otoparklar dâhil **bölge otoparklarını, açık ve kapalı otoparkları yapmak, yaptırmak, işletmek, işlettirmek veya ruhsatlandırmak** büyükşehir belediyesinin yetkisi altındadır.',
        '5216 s. K. m. 7/1-l; 6360 s. K. m. 18'
      ),
      q(
        18,
        20,
        'Orta',
        '6360 sayılı Kanun sonrasında **5216 sayılı Büyükşehir Belediyesi Kanunu** ile **2560 sayılı İSKİ Kanunu** çerçevesinde büyükşehirlerde altyapı ve su yönetimine ilişkin aşağıdaki ifadelerden hangisi **DOĞRUDUR**?',
        [
          '2560 sayılı Kanuna göre kurulan Su ve Kanalizasyon İdareleri (SKİ), büyükşehir belediyesine bağlı ayrı bir kamu tüzel kişiliğine ve bütçeye sahip olup görev alanı il mülki sınırının tamamıdır.',
          'İlçe belediyeleri kendi sınırlarında ayrı birer Su ve Kanalizasyon İdaresi kurmak zorundadır.',
          'AYKOME yalnızca büyükşehir merkez ilçelerinde kazı izni verebilir; kırsal ilçelerde ilçe encümeni yetkilidir.',
          'SKİ’nin bütçesi ve su tarifeleri ilçe kaymakamlarının ortak toplantısında onaylanır.',
          'UKOME’ye hiçbir merkezi idare veya kolluk (Emniyet/Jandarma) temsilcisi katılamaz.'
        ],
        0,
        '2560 sayılı Kanun m. 1 ve Ek m. 5 ile 6360 s. Kanun uyarınca tüm 30 büyükşehir belediyesinde il mülki sınırında yetkili, BŞB’ye bağlı ayrı kamu tüzel kişiliğine ve bütçeye sahip bir **SKİ Genel Müdürlüğü** bulunur. AYKOME ilin tamamında yetkilidir, SKİ bütçe/tarifesi Genel Kurulda (BŞB Meclisi) onaylanır ve UKOME’de Emniyet/Jandarma temsilcileri yer alır.',
        '2560 s. K. m. 1, 6, Ek m. 5; 5216 s. K. m. 8–9; 6360 s. K. m. 1'
      )
    ]
  }
];
