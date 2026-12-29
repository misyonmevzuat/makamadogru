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
) => qMahalliLaw('5216', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_5216_P17_18: AnayasaTestPack[] = [
  {
    id: 'kanun-5216-test-17',
    testNumber: 17,
    title: 'Test 17 · Büyükşehir Gelirleri, İlçe Bütçelerinin Onayı ve Mali Paylaşım',
    articleRange: 'm. 23–25',
    focusSummary:
      'Büyükşehir gelir kalemleri, çevre temizlik vergisinin %20–%80 dağılımı, hafriyat ve ilan-reklam gelirleri, ilçe bütçelerinin Ekim-Kasım bütçe takvimi içinde büyükşehir meclisince incelenip kabul edilmesi ve ilçe belediyelerine mali yardım sınırları.',
    durationMinutes: 25,
    questions: [
      q(
        17,
        1,
        'İleri',
        'Olay: (A) Büyükşehir Belediyesine bağlı (B) İlçesinde konutlara ait çevre temizlik vergisi (ÇTV) su faturaları üzerinden bağlı su idaresince tahsil edilmektedir. Tahsil edilen tutarın nasıl paylaştırılacağı ilçe ile büyükşehir arasında ihtilaf konusu olmuştur.\n\n5216 sayılı Kanun m.23/h ve 2464 sayılı Kanun hükümleri uyarınca tahsil edilen çevre temizlik vergisinin büyükşehir ve ilçe belediyesi arasındaki paylaşım oranı nedir?',
        [
          'Tahsil edilen çevre temizlik vergisinin %20’si büyükşehir belediyesine, %80’i ilgili ilçe belediyesine aittir.',
          'Tamamı büyükşehir belediyesine aktarılır.',
          'Yüzde 50’si büyükşehir belediyesine, yüzde 50’si ilçe belediyesine aittir.',
          'Tamamı ilçe belediyesine kalır; büyükşehir hiçbir pay alamaz.',
          'Yüzde 10’u büyükşehire, yüzde 90’ı valilik Yatırım İzleme Başkanlığına gönderilir.',
        ],
        0,
        '5216 sayılı Kanun m.23/h ve 2464 sayılı Belediye Gelirleri Kanunu mükerrer m.44 gereğince büyükşehir belediyesi sınırları içinde su ve kanalizasyon idarelerince su tüketim miktarı esas alınarak tahsil edilen çevre temizlik vergisinin %20’si büyükşehir belediyesine, kalan %80’i ilgili ilçe belediyesine aktarılır.',
        '5216 s. K. m. 23/h; 2464 s. K. mük. m. 44'
      ),
      q(
        17,
        2,
        'İleri',
        'Olay: (C) Büyükşehir Belediyesinde ilçe belediye meclisleri kendi ilçelerinin bir sonraki yıl bütçe tasarılarını kabul ederek büyükşehir belediyesine göndermiştir. Büyükşehir belediye meclisi Kasım ayı toplantısında bu ilçe bütçelerini incelemektedir.\n\n5216 sayılı Kanun m.25 uyarınca büyükşehir belediye meclisinin ilçe belediye bütçeleri üzerindeki yetkisi ve bütçe takvimiyle ilgili aşağıdakilerden hangisi doğrudur?',
        [
          'Büyükşehir meclisi ilçe bütçelerini yalnızca bilgi için okur; değiştiremez.',
          'Büyükşehir belediye meclisi, büyükşehir bütçesi ile birlikte ilçe belediye bütçelerini inceleyerek aynen veya değiştirerek kabul eder; kabul edilen bütçeler tek kitapçık hâlinde yayımlanır.',
          'İlçe bütçeleri kaymakamlıklarca onaylandıktan sonra büyükşehire hiç gönderilmez.',
          'Büyükşehir encümeni ilçe bütçelerini Ocak ayında onaylar.',
          'İlçe bütçelerinin onay yetkisi Çevre, Şehircilik ve İklim Değişikliği Bakanlığına aittir.',
        ],
        1,
        '5216 sayılı Kanun m.25 gereğince büyükşehir belediye bütçesi ile ilçe belediyelerinden gelen bütçeler büyükşehir belediye meclisine sunulur ve büyükşehir belediye meclisince yatırım ve hizmetler arasında bütünlük sağlayacak biçimde aynen veya değiştirilerek kabul edilir; büyükşehir ve ilçe bütçeleri bir arada görüşülür ve tek kitapçıkta toplanır.',
        '5216 s. K. m. 25'
      ),
      q(
        17,
        3,
        'İleri',
        'Olay: (D) Büyükşehir Belediyesi sınırları içindeki (E) İlçe Belediye Meclisi, bir sonraki yıla ait bütçe tasarısını Aralık ayında görüşmüş ve yılbaşından 5 gün sonra büyükşehir belediyesine göndermiştir.\n\n5216 sayılı Kanun m.25 ve Mahalli İdareler Bütçe ve Muhasebe Yönetmeliği çerçevesindeki yasal bütçe takvimine göre ilçe belediye meclislerinin bütçelerini hangi ayda kabul edip büyükşehire göndermeleri gerekirdi?',
        [
          'Temmuz ayında',
          'Ağustos ayında',
          'Ekim ayında (büyükşehir belediye meclisinin Kasım ayındaki bütçe toplantısında görüşülebilmesi için)',
          'Ocak ayında',
          'Şubat ayında',
        ],
        2,
        '5393 m.61–62, 5216 m.25 ve Mahalli İdareler Bütçe ve Muhasebe Yönetmeliği uyarınca büyükşehir ilçe belediyelerinin bütçe tasarıları **Ekim ayı** toplantısında ilçe meclislerince kabul edilerek büyükşehir belediyesine gönderilir; büyükşehir belediye meclisi ise **Kasım ayı** toplantısında hem kendi bütçesini hem ilçe bütçelerini görüşüp karara bağlar.',
        '5216 s. K. m. 25; 5393 s. K. m. 62'
      ),
      q(
        17,
        4,
        'İleri',
        'Olay: (F) Büyükşehir Belediyesinde büyükşehir belediye meclisi, ilçe belediye bütçesini incelerken yalnızca büyükşehir görevleriyle çakışan harcamaları düzeltmek yerine, ilçe belediyesinin denk bütçe ilkesine uygun tüm gelir-gider tertiplerini silerek ilçe bütçesini %70 küçültmüştür.\n\n5216 sayılı Kanun m.25’te belirtilen büyükşehir meclisinin ilçe bütçesini "değiştirerek kabul" yetkisinin hukuki sınırı nedir?',
        [
          'Büyükşehir meclisi ilçe bütçesini sıfıra indirebilir.',
          'Büyükşehir meclisi ilçe bütçesini dilediği gibi değiştirebilir; hiçbir yargısal sınırı yoktur.',
          'Değişiklik yetkisi yalnızca büyükşehir başkanının imzasıyla doğar.',
          'Büyükşehir meclisi ilçe bütçesindeki değişiklik yetkisini yalnızca hizmet bütünlüğünü, kanunlara ve denk bütçe ilkesine uygunluğu sağlamak amacıyla kullanabilir; ilçe belediyesinin kanuni görevlerini yerine getirmesini imkânsız kılacak keyfi indirimler idari yargıca iptal edilir.',
          'İlçe belediye bütçesi büyükşehir meclisince değiştirilirse kesinlikle tekrar ilçe meclisinin onayına sunulur.',
        ],
        3,
        '5216 sayılı Kanun m.25 uyarınca büyükşehir belediye meclisi ilçe belediye bütçelerini değiştirerek kabul etme yetkisine sahiptir; ancak Danıştay içtihatlarına göre bu yetki yerinden yönetim özerkliğini ortadan kaldıracak, ilçe belediyesinin kanuni hizmetlerini durduracak şekilde kullanılamaz.',
        '5216 s. K. m. 25; Anayasa m. 127'
      ),
      q(
        17,
        5,
        'Orta',
        '5216 sayılı Kanun m.23’te sayılan büyükşehir belediyesinin gelirleri arasında aşağıdakilerden hangisi **yer almaz**?',
        [
          '2464 sayılı Kanunda yer alan oran ve esaslara göre büyükşehir belediyesince tahsil olunacak eğlence vergisi, ilan ve reklam vergisi ile diğer belediye harçları',
          'Büyükşehir belediyesi tarafından yapılan veya işletilen alanlardaki işyerlerinden alınan ruhsat ve işletme gelirleri',
          'Hafriyat toprağı ve inşaat/yıkıntı atıklarının döküm ve bertaraf alanlarından elde edilen gelirler',
          'Büyükşehir belediyesine ait taşınır ve taşınmaz malların kira, satış ve işletme gelirleri',
          'İlçe belediyelerinin kendi sınırlarındaki emlak vergisi tahsilatının %80’i',
        ],
        4,
        '1319 sayılı Emlak Vergisi Kanunu ve 5216 sayılı Kanun çerçevesinde büyükşehir sınırları içinde emlak vergisi ilçe belediyeleri tarafından tarh, tahakkuk ve tahsil olunarak ilçe belediyesi bütçesine gelir kaydedilir; büyükşehir belediyesi ilçe emlak vergisinin %80’ini almaz.',
        '5216 s. K. m. 23; 1319 s. K.'
      ),
      q(
        17,
        6,
        'İleri',
        'Olay: (G) Büyükşehir Belediyesinde büyükşehir belediyesi, mali gücü zayıf bir kırsal ilçe belediyesinin içme suyu altyapısı dışındaki bir kültür merkezi inşaatına nakdi veya ayni bütçe desteği sağlamak istemektedir.\n\n5216 sayılı Kanun m.24 ve m.27 uyarınca büyükşehir belediyesinin ilçe belediyelerine bütçe desteği veya ortak hizmet yatırımı yapabilme şartı nedir?',
        [
          'Büyükşehir belediyesi ilçe belediyelerine kesinlikle hiçbir mali destek veremez.',
          'Büyükşehir belediyesi ilçe belediyeleri ile ortak hizmet projeleri kapsamında meclis kararı üzerine yatırım/hizmet desteği verebilir; ayrıca kanunda öngörülen büyükşehir görev ve yardım esasları çerçevesinde bütçede ödeneği bulunmak şartıyla harcama yapabilir.',
          'Destek yalnızca ilçe encümeni kararı ve kaymakam onayıyla verilir.',
          'Destek verebilmek için ilçe belediye meclisinin feshedilmiş olması gerekir.',
          'Büyükşehir yalnızca ilçe belediyesinin memur maaşlarını doğrudan ödeyebilir.',
        ],
        1,
        '5216 sayılı Kanun m.24 ve m.27 (ayrıca 5393 m.75) uyarınca büyükşehir belediyesi, görev ve hizmetlerin bütünlüğü ve uyumu içinde ilçe belediyelerine bütçede ödeneği yer almak ve belediye meclisi kararı bulunmak kaydıyla ortak hizmet projeleri veya yatırım destekleri sağlayabilir.',
        '5216 s. K. m. 24, m. 27'
      ),
      q(
        17,
        7,
        'İleri',
        'Olay: (H) Büyükşehir Belediyesinde büyükşehir belediye meclisi, bütçe yılında ödenek yetmezliği nedeniyle büyükşehir bütçesine **ek ödenek** konulmasına karar vermiştir.\n\n5216 sayılı Kanun m.25 ve m.28 atfıyla 5393 sayılı Kanun ile 5018 sayılı Kanun bütçe kurallarına göre ek ödenek verilmesi usulü hakkında hangisi doğrudur?',
        [
          'Ek ödenek belediye başkanının yazılı oluruyla verilir, meclise gidilmez.',
          'Ek ödenek yalnızca encümen kararıyla kesinleşir.',
          'Ek ödenek verilmesi belediye meclisinin kararıyla mümkündür ve bütçe dengesini koruyacak şekilde karşılık gösterilmesi zorunludur.',
          'Ek ödenek sadece Sayıştay başkanının imzasıyla verilir.',
          'Büyükşehir belediyelerinde yıl içinde hiçbir şekilde ek ödenek yapılamaz.',
        ],
        2,
        '5393 m.62 (5216 m.28 atfıyla) ve Mahalli İdareler Bütçe ve Muhasebe Yönetmeliği gereğince ek ödenek verilmesine belediye meclisi karar verir ve bütçe denkliğini bozmamak adına mutlaka gelir veya gider karşılığı gösterilmesi gerekir.',
        '5216 s. K. m. 25, m. 28; 5393 s. K. m. 62'
      ),
      q(
        17,
        8,
        'İleri',
        'Olay: (I) Büyükşehir Belediyesinde, bir önceki yıl bütçesinin kesin hesabı hazırlanmış ve büyükşehir belediye meclisinin gündemine getirilmiştir.\n\n5216 sayılı Kanun m.28 ve 5393 m.64 uyarınca büyükşehir belediyesinin kesin hesabının meclise sunulma ve karara bağlanma dönemi aşağıdakilerden hangisidir?',
        [
          'Ocak ayı toplantısında',
          'Mart ayı toplantısında',
          'Kasım ayı bütçe toplantısında',
          'Mayıs ayı toplantısında (encümen incelemesinin ardından)',
          'Aralık ayı sonunda',
        ],
        3,
        '5216 sayılı Kanun’da ayrı bir kesin hesap ayı düzenlenmediğinden m.28 atfıyla 5393 m.64 uygulanır: her yılın kesin hesabı, hesap döneminin bitiminden sonra **Nisan** ayı içinde encümene sunulur ve **Mayıs** ayı toplantısında belediye meclisince görüşülerek karara bağlanır.',
        '5216 s. K. m. 28; 5393 s. K. m. 64'
      ),
      q(
        17,
        9,
        'İleri',
        'Olay: (J) Büyükşehir Belediyesinde il sınırları içinde yapılan bir büyük altyapı projesinin ardından büyükşehir belediyesi tarafından büyükşehir sınırları içindeki bir müteahhitten inşaat/yıkıntı atığı döküm ve bertaraf bedeli tahsil edilmek istenmektedir.\n\n5216 sayılı Kanun m.23 ve m.7/i çerçevesinde bu gelirin hukuki niteliği ve yetkili belediyesi hakkında ne söylenebilir?',
        [
          'Hafriyat ve inşaat atıklarından hiçbir belediye ücret alamaz.',
          'Bu gelirler münhasıran ilçe belediyelerine aittir.',
          'Hafriyat döküm bedeli merkezi bütçe vergisidir.',
          'Yalnızca çevre dernekleri bu ücreti toplayabilir.',
          'Hafriyat toprağı ve inşaat/yıkıntı atıkları için depolama sahalarını belirlemek, kurmak ve işletmek büyükşehir belediyesinin görevi olup, bundan elde edilen gelirler 5216 m.23 kapsamında büyükşehir belediyesinin gelirleri arasındadır.',
        ],
        4,
        '5216 sayılı Kanun m.7/i ile m.23/l uyarınca hafriyat toprağı, inşaat ve yıkıntı atıklarının değerlendirilmesi, depolanması ve bertaraf tesislerinin kurulup işletilmesi ile bunlardan elde edilecek gelirler büyükşehir belediyesine aittir.',
        '5216 s. K. m. 7/i, m. 23'
      ),
      q(
        17,
        10,
        'İleri',
        'Olay: Nüfusu 1.600.000 olan (K) Büyükşehir Belediyesi, kesinleşmiş en son yıl bütçe gelirlerinin VUK yeniden değerleme oranıyla artırılmış tutarı 4 milyar TL iken, faiz dâhil mevcut borç stokunu 5,5 milyar TL’ye çıkaracak yeni bir iç borçlanma yapmak istemektedir.\n\n5216 sayılı Kanun m.28 ve 5393 m.68/d uyarınca büyükşehir belediyelerinin genel borçlanma üst sınırı (stok sınırı) nedir?',
        [
          'Büyükşehir belediyelerinde toplam borç stoku, en son kesinleşmiş bütçe gelirlerinin VUK yeniden değerleme oranıyla artırılan miktarının bir buçuk katını (1,5 kat = 6 milyar TL) aşamaz; dolayısıyla 5,5 milyar TL bu üst sınırın içindedir (ancak %10’u aşan yeni borçlanma için ilgili Bakanlık onayı aranır).',
          'Büyükşehir belediyeleri için de borç stoku sınırı bütçe gelirlerinin %100’üdür (4 milyar TL); 5,5 milyar TL sınırı aşar.',
          'Büyükşehir belediyelerinde borçlanma için hiçbir üst sınır yoktur.',
          'Büyükşehir belediyeleri yalnızca dış borçlanma yapabilir, iç borçlanma yapamaz.',
          'Sınır tüm belediyelerde sabit %50’dir.',
        ],
        0,
        '5393 sayılı Kanun m.68/d (5216 m.28 atfıyla büyükşehirler için özel oran) uyarınca normal belediyelerde toplam borç stoku en son kesinleşmiş bütçe gelirlerinin yeniden değerleme oranıyla artırılmış tutarını (%100) aşamazken, **büyükşehir belediyelerinde bu sınır bir buçuk katı (%150)** olarak uygulanır! 4 milyarın 1,5 katı 6 milyar TL olduğundan 5,5 milyar TL yasal stok sınırını aşmaz (ancak %10’u aşan yeni iç borçlanmalarda meclis salt çoğunluğu + ÇŞİDB onayı kuralı geçerlidir).',
        '5216 s. K. m. 28; 5393 s. K. m. 68/d'
      ),
      q(
        17,
        11,
        'Orta',
        '5216 sayılı Kanun m.25’in son fıkrası gereğince büyükşehir belediyesi ile ilçe belediyelerinin bütçelerinin aynı yıl içinde uyumlu yönetilebilmesi için büyükşehir belediyesi bütçesi kabul edildikten sonra hangi ek yükümlülük öngörülmüştür?',
        [
          'Büyükşehir belediyesi ile ilçe belediyelerinin bütçelerinin aynı anda görüşülüp karara bağlanması ve tek kitapçık hâlinde basılması',
          'Her ilçe bütçesinin yalnızca kendi mahalle muhtarlıklarında asılması',
          'Bütçelerin 3 yıl gizli tutulması',
          'İlçe bütçelerinin valilik bütçesiyle birleştirilmesi',
          'Bütçe kitapçığının sadece Sayıştaya gönderilmesi, halka açıklanmaması',
        ],
        0,
        '5216 sayılı Kanun m.25’te büyükşehir belediyesi bütçesi ile ilçe belediyelerinden gelen bütçelerin büyükşehir belediye meclisinde görüşülüp karara bağlanacağı ve birleştirilmiş tek kitapçık hâlinde yayımlanacağı öngörülmüştür.',
        '5216 s. K. m. 25'
      ),
      q(
        17,
        12,
        'İleri',
        'Olay: (L) Büyükşehir Belediyesinde büyükşehir belediyesi ile bir ilçe belediyesi, büyükşehir belediyesinin görev alanına giren bir alt geçit projesinin maliyetini paylaşmak için protokol yapmışlardır.\n\n5216 sayılı Kanun m.24 ve mali mevzuat açısından büyükşehir belediyesi giderleri arasında bu tür ortak yatırım harcaması yer alabilir mi?',
        [
          'Hayır, büyükşehir bütçesinden yalnızca büyükşehir memur maaşları ödenebilir.',
          'Evet, 5216 m.24 kapsamında görev alanındaki hizmetlerle bağlantılı yapım, bakım ve ortak proje giderleri bütçe ödeneği bulunmak şartıyla karşılanabilir.',
          'Hayır, alt geçit giderlerini yalnızca ilçe belediyesi öder.',
          'Evet, ancak yalnızca valilik bütçesinden aktarılırsa ödenebilir.',
          'Hayır, belediyeler arası ortak yatırım protokolü yapmak yasaktır.',
        ],
        1,
        '5216 sayılı Kanun m.24 uyarınca büyükşehir belediyesinin görev ve sorumluluk alanına giren hizmetlerin yürütülmesi için yapılan her türlü yatırım, yapım, bakım ve ortak proje harcamaları büyükşehir belediyesinin giderleri arasında yer alır.',
        '5216 s. K. m. 24'
      ),
      q(
        17,
        13,
        'İleri',
        'Olay: (M) Büyükşehir Belediyesi sınırları içinde yer alan bir ilçede faaliyet gösteren sinema ve konser salonundan tahsil edilecek **eğlence vergisi** gelirinin büyükşehir ile ilçe arasındaki paylaşımı konusunda tereddüt yaşanmıştır.\n\n5216 sayılı Kanun m.23 uyarınca büyükşehir sınırları içindeki eğlence vergisinin dağılımı ve büyükşehir payı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Eğlence vergisinin tamamı ilçe belediyesine kalır.',
          'Eğlence vergisinin %50’si büyükşehir belediyesine, %50’si ilgili ilçe belediyesine aittir.',
          '5216 m.23/e uyarınca ilçe belediyelerince tahsil edilen eğlence vergisinin %20’si büyükşehir belediyesine aktarılır (2464 ve 5216 kapsamındaki paylaşım hükümleri çerçevesinde).',
          'Eğlence vergisi yalnızca il özel idaresince toplanır.',
          'Büyükşehirlerde eğlence vergisi tamamen kaldırılmıştır.',
        ],
        2,
        '5216 sayılı Kanun m.23/e ve m.23/g-h düzenlemeleri çerçevesinde büyükşehir kapsamındaki ilçe belediyelerinin tahsil ettiği eğlence vergisinin belirli payı (ve özel/genel hükümlere göre büyükşehir hissesi; m.23/e kapsamındaki ilçe belediyelerinden alınan %20 pay düzenlemesi) büyükşehir belediyesinin gelirleri arasında yer alır.',
        '5216 s. K. m. 23/e'
      ),
      q(
        17,
        14,
        'İleri',
        'Olay: (N) Büyükşehir Belediyesinde büyükşehir belediye meclisi, ilçe belediyelerinden gelen bütçeleri incelerken kendi görev alanına giren bir raylı sistem yatırımı için tüm ilçe belediyelerinin gelirlerinin %30’unu kesip büyükşehire aktarmaya karar vermiştir.\n\n5216 sayılı Kanun m.23 ve m.25 açısından bu kesinti kararının hukuki geçerliliği nedir?',
        [
          'Meclis kararıyla ilçe gelirlerinin istenen oranı büyükşehire aktarılabilir.',
          'İlçe belediye bütçelerinden kesinti yapmak için yalnızca büyükşehir başkanının onayı yeterlidir.',
          'Yalnızca %50’ye kadar kesinti yapılabilir.',
          '5216 sayılı Kanun ilçe belediyelerinin genel bütçe vergi gelirleri payını ve kendi öz gelirlerini kanunla koruma altına almıştır; büyükşehir belediye meclisi bütçe onayı yetkisine dayanarak kanunda öngörülmeyen yeni bir %30’luk kesinti veya gelir aktarımı tesis edemez.',
          'Kesinti kararı ilçe meclisinin 2/3 oyuyla kendiliğinden doğar.',
        ],
        3,
        'Anayasa m.127 ve 5216 m.23–25 gereğince belediyelerin gelirleri ve pay oranları kanunla düzenlenir. Büyükşehir meclisi ilçe bütçesini incelerken kanunla belirlenmemiş yeni bir vergi veya zorunlu gelir kesintisi ihdas edemez.',
        '5216 s. K. m. 23, m. 25; Anayasa m. 127'
      ),
      q(
        17,
        15,
        'İleri',
        'Olay: (O) Büyükşehir Belediyesinde yıl başlangıcında büyükşehir belediye meclisi tarafından bütçe süresi içinde kabul edilemeyen bütçe yerine yeni mali yılın başında harcamaların nasıl yapılacağı sorulmuştur.\n\n5216 sayılı Kanun m.28 ve 5393 m.62–63 (5018 m.27/30) çerçevesinde bütçenin süresinde yürürlüğe girememesi hâlinde uygulanan geçici çözüm nedir?',
        [
          'Belediye yıl sonuna kadar hiçbir ödeme yapamaz.',
          'Büyükşehir başkanı bir önceki yıl bütçesinin üç katını tek başına harcar.',
          'Valilik belediye bütçesini doğrudan hazırlar ve onaylar.',
          'Encümen kararıyla geçici vergi salınır.',
          'Yeni yıl bütçesi yürürlüğe girinceye kadar bir önceki yıl bütçesindeki ödeneklerin belirli esaslar (geçici bütçe veya önceki yıl bütçesinin kanuni oranları) çerçevesinde harcanmasına ve hizmetlerin aksatılmamasına ilişkin usul işletilir (5018 ve Mahalli İdareler Bütçe Yönetmeliği hükümleri uyarınca).',
        ],
        4,
        'Bütçenin çeşitli sebeplerle yılbaşına yetişmemesi veya yargıca durdurulması hâllerinde kamu hizmetlerinin sürekliliği ilkesi gereği 5393 ve 5018 sayılı Kanunlar ile Mahalli İdareler Bütçe ve Muhasebe Yönetmeliği çerçevesinde geçici bütçe/önceki yıl bütçesi esaslarıyla harcama süreci yürütülür.',
        '5216 s. K. m. 25, m. 28; 5018 s. K.'
      ),
      q(
        17,
        16,
        'Orta',
        '5216 sayılı Kanun m.24 uyarınca aşağıdakilerden hangisi büyükşehir belediyesinin giderleri kapsamında **sayılamaz**?',
        [
          'Büyükşehir belediyesi sınırları içindeki özel bir ticari bankanın ortaklarına kâr payı dağıtmak',
          'Büyükşehir belediyesinin kanuni görevleri kapsamındaki itfaiye, ulaşım ve çevre tesislerinin yapım ve bakım giderleri',
          'Büyükşehir belediyesi personeline ödenen maaş, ücret ve kanuni özlük giderleri',
          'Büyükşehir belediyesinin aldığı borçların anapara ve faiz ödemeleri',
          'Büyükşehir belediyesi meclis ve encümen üyelerine mevzuat gereği ödenen huzur hakları',
        ],
        0,
        'Büyükşehir belediyesi bütçesi yalnızca kanunda verilen görevler, personel, borç ödemeleri, organ giderleri ve kamu hizmetleri için harcanabilir; özel bir ticari bankanın ortaklarına kâr payı dağıtılması belediye gideri olamaz.',
        '5216 s. K. m. 24'
      ),
      q(
        17,
        17,
        'İleri',
        'Olay: (P) Büyükşehir Belediyesinde büyükşehir belediye meclisi, bir ilçe belediye bütçesini değiştirerek kabul etmiş; ancak ilçe belediyesi bu değişikliğin kendi yetki alanına müdahale ettiğini ileri sürerek yargı yoluna gitmek istemektedir.\n\n5216 sayılı Kanun m.25 ve idari yargı ilkeleri uyarınca ilçe belediyesi büyükşehir belediye meclisinin bu kararına karşı dava açabilir mi?',
        [
          'Evet; ayrı bir kamu tüzel kişisi olan ilçe belediyesinin kendi mali özerkliğini ve bütçesini etkileyen büyükşehir belediye meclisi kararına karşı idari yargıda iptal davası açma ehliyeti vardır.',
          'Hayır; ilçe belediyesi büyükşehir belediyesinin hiyerarşik alt birimi olduğundan dava açamaz.',
          'Hayır; bütçe kararları yargı denetimi dışındadır.',
          'Evet; ancak yalnızca Anayasa Mahkemesine bireysel başvuru yapabilir.',
          'Hayır; yalnızca büyükşehir valisi dava açabilir.',
        ],
        0,
        'Anayasa m.125 ve m.127 uyarınca ayrı kamu tüzel kişiliğine sahip olan ilçe belediyesi, büyükşehir belediyesi ile arasında hiyerarşik ilişki bulunmadığından kendi bütçesi ve görev alanı hakkında büyükşehir belediye meclisince tesis edilen değiştirme/reddetme kararlarına karşı idari yargıda iptal davası açabilir.',
        'Anayasa m. 125, m. 127; 5216 s. K. m. 25'
      ),
      q(
        17,
        18,
        'İleri',
        '5216 sayılı Kanun m.23 uyarınca büyükşehir belediyesinin kendi yetki alanındaki **toptancı halleri ve mezbahalardan** elde ettiği gelirler nasıl nitelendirilir?',
        [
          'Bu tesislerin gelirleri tamamen Ticaret Bakanlığına aktarılır.',
          '5216 m.23 çerçevesinde büyükşehir belediyesinin kendi öz gelirleri arasında yer alır.',
          'Yalnızca ilçe belediyelerinin kasasına girer.',
          'Sadece meslek odalarına devredilir.',
          'Hiçbir ücret veya rüsum alınamaz.',
        ],
        1,
        '5216 sayılı Kanun m.7/t uyarınca her çeşit toptancı halleri ve mezbahaları yapmak, işletmek veya işlettirmek büyükşehir belediyesinin görevi olup bunlardan elde edilen rüsum, kira ve işletme gelirleri m.23 kapsamında büyükşehir belediyesinin gelirlerindendir.',
        '5216 s. K. m. 7/t, m. 23'
      ),
      q(
        17,
        19,
        'İleri',
        'Olay: (R) Büyükşehir Belediyesi, büyükşehir sınırları içindeki bir organize sanayi bölgesi dışındaki sanayi tesislerinden alınan çevre kirliliği ve hafriyat bertaraf ücretlerini yeniden belirlemek istemektedir.\n\n5216 sayılı Kanun m.23 ve 2464 sayılı Kanun hükümleri uyarınca ücret tarifelerinin belirlenme usulü nedir?',
        [
          'Tarifeleri büyükşehir genel sekreteri tek başına belirler.',
          'Ücret tarifeleri yalnızca ilçe kaymakamlıklarınca belirlenir.',
          'Kanunlarda ayrıca vergi/harç alt-üst sınırı öngörülmemiş olan hizmet karşılığı ücret tarifeleri büyükşehir belediye meclisi kararıyla belirlenir; vergi ve harçlarda ise kanuni sınırlar esastır.',
          'Tarifeleri belediye encümeni süresiz olarak belirler.',
          'Tarifeler yalnızca Hazine ve Maliye Bakanlığınca belirlenir.',
        ],
        2,
        'Anayasa m.73 (vergilerin kanuniliği ilkesi) gereği vergi, resim ve harçların oran ve sınırları kanunla belirlenir; kanunların yetki verdiği hizmet karşılığı ücret tarifelerini (örneğin otopark, hafriyat döküm, hal hizmet ücretleri vb.) belirleme yetkisi ise büyükşehir belediye meclisine aittir.',
        'Anayasa m. 73; 5216 s. K. m. 23; 5393 s. K. m. 18/f'
      ),
      q(
        17,
        20,
        'İleri',
        'Olay: (S) Büyükşehir Belediyesinde büyükşehir belediye başkanı, bağlı kuruluş olan Su ve Kanalizasyon İdaresinin yıl sonu bütçesinde ortaya çıkan büyük miktardaki bütçe fazlasını, hiç meclis kararı almadan büyükşehir belediyesinin yol yapım bütçesine aktarmıştır.\n\n5216 sayılı Kanun m.3, m.23–25 ve 2560 sayılı Kanun çerçevesinde bu işlem hakkında hangisi doğrudur?',
        [
          'Başkan her iki kurumun da başkanı olduğu için dilediği gibi para aktarabilir.',
          'Bağlı kuruluşların ayrı bütçesi yoktur.',
          'Bu işlem encümen onayıyla geçerli olur.',
          'Bağlı kuruluşlar ayrı kamu tüzel kişiliğine ve müstakil bütçeye sahip olduğundan, mevzuatında öngörülen karar organı (genel kurul/büyükşehir meclisi) ve kanuni dayanak olmaksızın başkanın tek taraflı emriyle bütçeler arası doğrudan nakit aktarımı yapılması hukuka aykırıdır.',
          'Su ve Kanalizasyon İdaresinin tüm gelirleri doğrudan büyükşehir hesabına yatar.',
        ],
        3,
        '5216 m.3 ve 2560 sayılı Kanun uyarınca Su ve Kanalizasyon İdareleri ayrı kamu tüzel kişiliği ve ayrı bütçeye sahip bağlı kuruluşlardır; büyükşehir belediye başkanının tek başına bağlı kuruluş bütçesinden büyükşehir belediyesi bütçesine keyfi kaynak aktarımı yapma yetkisi yoktur.',
        '5216 s. K. m. 3, m. 25; 2560 s. K.'
      ),
    ],
  },
  {
    id: 'kanun-5216-test-18',
    testNumber: 18,
    title: 'Test 18 · Kırsal Mahalle, Kırsal Yerleşik Alan ve Muafiyet Rejimi',
    articleRange: 'Ek m. 3',
    focusSummary:
      '5216 Ek m.3 ile getirilen kırsal mahalle ve kırsal yerleşik alan statüsünün belirlenme usulü (ilçe meclisi teklifi + BŞB meclisinin 90 günlük kararı), statünün kaldırılması, emlak vergisi muafiyeti ve %50 indirim, bina inşaat ve imar harçları muafiyeti ile su tarife üst sınırları (%25 / %50).',
    durationMinutes: 25,
    questions: [
      q(
        18,
        1,
        'İleri',
        'Olay: 6360 sayılı Kanun ile köyden mahalleye dönüşen (A) Mahallesi, (B) Büyükşehir Belediyesinin (C) İlçesine bağlıdır. İlçe merkezine 38 km uzaklıkta olup geçim kaynağı ağırlıklı olarak hayvancılık ve meyveciliktir. Mahalle muhtarı ve sakinleri 5216 sayılı Kanun Ek m.3 kapsamında "kırsal mahalle" statüsüne geçmek istemektedir.\n\n5216 sayılı Kanun Ek m.3’e göre bir mahallenin kırsal mahalle olarak tespit edilmesi sürecinde yetkili karar organları ve karar süresi aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'İlgili ilçe belediye meclisinin kararı ve teklifi üzerine büyükşehir belediye meclisinin en geç 90 gün içinde alacağı karar ile kırsal mahalle olarak tespit edilir.',
          'Yalnızca mahalle ihtiyar heyetinin kararı ve kaymakamın onayı yeterlidir.',
          'Yalnızca ilçe belediye encümeni karar alır, büyükşehire sorulmaz.',
          'Cumhurbaşkanlığı Strateji ve Bütçe Başkanlığının kararıyla belirlenir.',
          'Büyükşehir belediye başkanı tek başına 15 gün içinde karar verir.',
        ],
        0,
        '5216 sayılı Kanun Ek m.3 uyarınca kırsal mahalle veya kırsal yerleşik alan tespiti; ilgili ilçe belediye meclisinin kararı ve teklifi üzerine büyükşehir belediye meclisinin **en geç doksan gün** içinde alacağı karar ile yapılır.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        18,
        2,
        'İleri',
        'Olay: (D) İlçesinde yer alan bir mahallenin şehir merkezine yakın kesimleri yoğun kentsel konutlaşma göstermekte iken, aynı mahallenin sınırları içindeki iki ayrı mezra bölgesi hâlâ tamamen tarımsal ve kırsal niteliktedir.\n\n5216 sayılı Kanun Ek m.3’e göre mahallenin tamamı kırsal nitelik taşımıyorsa kırsal statü konusunda hangi uygulama mümkündür?',
        [
          'Mahalle bölünmeden kısmi kırsal alan belirlemesi yapılamaz.',
          'Mahalle düzeyinde belirleme yapılamaması hâlinde, sınırları belirlenmek suretiyle mahallenin yalnızca o kısmında "kırsal yerleşik alan" tespiti yapılabilir.',
          'Sadece mahalle adı değiştirilerek otomatik muafiyet kazanılır.',
          'Mezralar doğrudan eski 442 sayılı Köy Kanunu’na geri döndürülür.',
          'İlçe kaymakamı mezralara özel muhtar atar.',
        ],
        1,
        '5216 sayılı Kanun Ek m.3’ün açık hükmü uyarınca mahalle düzeyinde belirleme yapılamaması hâlinde, ilçe belediye meclisinin kararı ve teklifi üzerine büyükşehir belediye meclisi kararıyla, sınırları belirlenmek suretiyle **kırsal yerleşik alan** da belirlenebilir.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        18,
        3,
        'İleri',
        'Olay: (E) Büyükşehir Belediyesinde "kırsal mahalle" olarak ilan edilen bir mahallede yaşayan bir çiftçinin; (I) ikamet ettiği meskeni, (II) süt hayvancılığı yaptığı ahır ve samanlık binaları ile (III) aynı mahallede turistik butik otel olarak işlettiği bir binası bulunmaktadır.\n\n5216 sayılı Kanun Ek m.3 uyarınca bu üç taşınmaz bakımından **Emlak Vergisi** rejimi aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Üçü de tam emlak vergisi öder.',
          'Üçü de emlak vergisinden tamamen muaftır.',
          'Mesken amaçlı kullanılan bina ile zirai istihsalde kullanılan ahır ve samanlık binaları emlak vergisinden tamamen muaftır; ticari, sınai ve turistik faaliyetlerde kullanılan butik otel binası için ise emlak vergisi %50 indirimli uygulanır.',
          'Yalnızca mesken muaftır; ahır ve otel tam vergi öder.',
          'Butik otel emlak vergisinden muaftır; meskende %50 indirim uygulanır.',
        ],
        2,
        '5216 sayılı Kanun Ek m.3/3-a uyarınca kırsal mahalle veya kırsal yerleşik alanda bulunan; gelir vergisinden muaf esnaf ile basit usulde mükellef olanların bizzat işyeri olarak kullandıkları taşınmazlar ile **mesken amaçlı kullanılan binalar** ve **zirai istihsalde kullanılan bina, arsa ve araziler** emlak vergisinden **muaftır**. Buna karşın **ticari, sınai ve turistik faaliyetlerde kullanılan** bina, arsa ve araziler için emlak vergisi **%50 indirimli** uygulanır.',
        '5216 s. K. Ek m. 3/3-a'
      ),
      q(
        18,
        4,
        'İleri',
        'Olay: Kırsal mahalle statüsü verilen (F) Mahallesinde yaşayan bir vatandaş yeni bir konut inşa etmek için belediyeye başvurmuştur. Ayrıca aynı mahalledeki bir işletmeden de belediyece su faturası ve çevre temizlik vergisi tahsil edilecektir.\n\n5216 sayılı Kanun Ek m.3 uyarınca **bina inşaat harcı, imar harçları ve diğer 2464 sayılı Kanun vergi/harçları** nasıl uygulanır?',
        [
          'Yalnızca damga vergisi kaldırılır, imar harçları tam alınır.',
          '2464 sayılı Kanun kapsamındaki tüm vergi ve harçlar tamamen sıfırlanır.',
          'Bina inşaat harcı %25 indirimli, imar harçları ise tam alınır.',
          '2464 sayılı Belediye Gelirleri Kanunu uyarınca alınması gereken bina inşaat harcı ile imar ile ilgili harçlardan muaftır; anılan Kanuna göre alınması gereken diğer vergi, harç ve harcamalara katılma payları ise %50 indirimli uygulanır.',
          'Yalnızca konutlarda harç alınmaz, işyerlerinden iki katı harç alınır.',
        ],
        3,
        '5216 sayılı Kanun Ek m.3/3-b gereğince kırsal mahallelerde 2464 sayılı Kanun uyarınca alınması gereken **bina inşaat harcı ile imar ile ilgili harçlardan muafiyet** uygulanır; aynı Kanun uyarınca alınması gereken diğer vergi, harç ve harcamalara katılma payları ise **%50 indirimli** uygulanır.',
        '5216 s. K. Ek m. 3/3-b'
      ),
      q(
        18,
        5,
        'İleri',
        'Olay: (G) Büyükşehir Belediyesine bağlı Su ve Kanalizasyon İdaresi, kırsal mahalle statüsündeki (H) Mahallesinde konutlar ve işyerleri için yeni yıl su tarifesini belirleyecektir. Şehir merkezindeki en düşük konut su tarifesi metreküp başına 20 TL, işyeri en düşük tarifesi ise 40 TL olarak belirlenmiştir.\n\n5216 sayılı Kanun Ek m.3’e göre kırsal mahalledeki konut ve işyeri için uygulanabilecek azami su metreküp fiyatları sırasıyla kaç TL’yi geçemez?',
        [
          'Konutlar 10 TL’yi, işyerleri 20 TL’yi geçemez.',
          'Konutlar 15 TL’yi, işyerleri 30 TL’yi geçemez.',
          'Konutlar ve işyerleri her ikisi de 20 TL’yi geçemez.',
          'Konutlarda tamamen ücretsizdir, işyerlerinde 10 TL’yi geçemez.',
          'İçme ve kullanma suları için alınacak ücret; konutlar için belirlenmiş en düşük tarifenin %25’ini (5 TL), işyerleri için belirlenmiş en düşük tarifenin %50’sini (20 TL) geçmeyecek şekilde belirlenir.',
        ],
        4,
        '5216 sayılı Kanun Ek m.3/3-c uyarınca kırsal mahalle ve kırsal yerleşik alanlarda içme ve kullanma suları için alınacak ücret; **işyerleri için belirlenmiş olan en düşük tarifenin %50’sini** (40 × %50 = 20 TL), **konutlar için belirlenmiş olan en düşük tarifenin %25’ini** (20 × %25 = 5 TL) geçmeyecek şekilde belirlenir.',
        '5216 s. K. Ek m. 3/3-c'
      ),
      q(
        18,
        6,
        'İleri',
        'Olay: (I) Mahallesinin kırsal mahalle tespit teklifi (J) İlçe Belediye Meclisince kabul edilip büyükşehir belediye başkanlığına gönderilmiştir. Büyükşehir belediye meclisi ise 90 günlük süre içinde ilçe teklifini incelemiş, mahallenin şehir merkezine yalnızca 2 km uzaklıkta yoğun sanayi bölgesi içinde kaldığı gerekçesiyle talebi reddetmiştir.\n\n5216 sayılı Kanun Ek m.3 çerçevesinde büyükşehir belediye meclisinin ret yetkisi ve olası yargısal denetim hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Büyükşehir belediye meclisi ilçe teklifini reddetme yetkisine sahip değildir, aynen onaylamak zorundadır.',
          '5216 Ek m.3’te büyükşehir belediye meclisine kanundaki ölçütler (sosyoekonomik durum, merkeze uzaklık, yapılaşma durumu vb.) çerçevesinde inceleme ve karar verme takdir yetkisi tanınmıştır; ancak bu ret kararı da idari işlem olduğundan ilçe belediyesi veya ilgililerce hukuka uygunluk denetimi için idari yargıya taşınabilir.',
          'Ret kararına karşı yalnızca kaymakam itiraz edebilir.',
          '90 gün dolduktan sonra ret kararı verilirse ilçe belediyesi otomatik olarak kırsal mahalle olur.',
          'Büyükşehir meclisi yerine büyükşehir encümeni karar verir.',
        ],
        1,
        '5216 Ek m.3’te kırsal mahalle tespiti için ilçe belediye meclisinin kararı ve teklifi üzerine büyükşehir belediye meclisinin 90 gün içinde alacağı karar öngörülmüştür. Büyükşehir meclisi sosyoekonomik durum, uzaklık, erişilebilirlik ve yapılaşma ölçütlerini değerlendirerek kabul veya ret kararı verebilir; verilen idari karar idari yargı denetimine tabidir.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        18,
        7,
        'İleri',
        'Olay: (K) İlçesinde kırsal mahalle olarak tespit edilmiş bulunan bir mahalle, zaman içinde hızla kentleşmiş, nüfusu 40.000’i aşmış ve toplu konut projeleriyle merkezle birleşmiştir. İlçe belediyesi bu mahallenin kırsal mahalle statüsünün kaldırılmasını istemektedir.\n\n5216 sayılı Kanun Ek m.3 uyarınca kırsal mahalle veya kırsal yerleşik alan statüsünün kaldırılması hangi usule tabidir?',
        [
          'Nüfus 10.000’i aştığında valilik kararıyla otomatik kalkar.',
          'Kırsal mahalle statüsü bir kez verildikten sonra asla kaldırılamaz.',
          'Belirlenmesindeki aynı usulle; yani ilgili ilçe belediye meclisinin kararı ve teklifi üzerine büyükşehir belediye meclisinin en geç 90 gün içinde alacağı kararla kaldırılabilir.',
          'Yalnızca Çevre, Şehircilik ve İklim Değişikliği Bakanı kaldırabilir.',
          'Büyükşehir belediye başkanının tek taraflı genelgesiyle kaldırılır.',
        ],
        2,
        '5216 sayılı Kanun Ek m.3’ün açık hükmü uyarınca kırsal mahalle veya kırsal yerleşik alan statüsü, tespit edilmesindeki usulle (ilçe belediye meclisinin kararı ve teklifi üzerine büyükşehir belediye meclisinin alacağı kararla) kaldırılabilir.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        18,
        8,
        'İleri',
        'Olay: 5216 sayılı Kanun Ek m.3’ün yürürlüğe girdiği dönemde 6360 sayılı Kanun Geçici m.1/15 uyarınca vergi ve harç muafiyetlerinden yararlanmakta olan bir eski köy (mahalle), belediye meclisi kararıyla **kırsal mahalle** olarak tespit edilmiştir.\n\n5216 sayılı Kanun Ek m.3 ve 7254 sayılı Kanun geçiş ilişkisi gereğince ortaya çıkan hukuki sonuç nedir?',
        [
          'Aynı anda hem 6360 geçici muafiyetlerinden hem de Ek m.3 muafiyetlerinden çifte indirim alır.',
          'Kırsal mahalle kararı alındıktan sonra 10 yıl daha 6360 geçici rejimi devam eder.',
          'Kırsal mahalle statüsünde yalnızca su indirimi uygulanır, vergi muafiyeti kalkar.',
          'Kırsal mahalle veya kırsal yerleşik alan olarak belirlenen yerler için artık 6360 sayılı Kanun Geçici m.1’deki geçici muafiyet ve indirim süresi uygulaması yerine doğrudan 5216 Ek m.3’teki sürekli kırsal mahalle muafiyet ve indirim hükümleri uygulanır.',
          '6360 kapsamındaki eski köyler Ek m.3’ten kesinlikle yararlanamaz.',
        ],
        3,
        '5216 sayılı Kanun Ek m.3’ün ilgili fıkrası gereğince kırsal mahalle veya kırsal yerleşik alan statüsü belirlenen yerler hakkında 6360 sayılı Kanun Geçici m.1’in ilgili fıkrasındaki geçici muafiyet ve su indirim hükümlerinin uygulanmasına son verilerek Ek m.3 hükümleri uygulanmaya başlar.',
        '5216 s. K. Ek m. 3; 6360 s. K. Geçici m. 1'
      ),
      q(
        18,
        9,
        'Orta',
        '5216 sayılı Kanun Ek m.3’e göre bir mahallenin kırsal mahalle olarak tespit edilmesinde belediye meclislerince dikkate alınacak ölçütler arasında aşağıdakilerden hangisi yer alır?',
        [
          'Mahallenin yalnızca il merkezine olan uçuş mesafesi',
          'Mahallenin eski seçimlerdeki oy dağılımı',
          'Mahalledeki özel okul sayısı',
          'Mahallenin toplam yüzölçümünün mutlaka 100 km²’den büyük olması',
          'Sosyoekonomik durumu, şehir merkezine uzaklığı, belediye hizmetlerine erişebilirliği, mevcut yapılaşma durumu ve benzeri hususlar',
        ],
        4,
        '5216 sayılı Kanun Ek m.3’ün ilk fıkrasında kırsal mahalle veya kırsal yerleşik alan belirlenirken sosyoekonomik durum, şehir merkezine uzaklık, belediye hizmetlerine erişebilirlik, mevcut yapılaşma durumu ve benzeri hususların dikkate alınacağı sayılmıştır.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        18,
        10,
        'İleri',
        'Olay: (L) İlçesindeki kırsal mahalle statülü bir yerleşimde, basit usulde vergilendirilen bir berber kendi mülkiyetindeki küçük dükkânında bizzat çalışmaktadır. Aynı mahallede bilanço esasına göre defter tutan büyük bir fabrika ise 10.000 m² kapalı alanda üretim yapmaktadır.\n\n5216 sayılı Kanun Ek m.3/3-a uyarınca bu iki taşınmaz için emlak vergisi uygulaması nasıldır?',
        [
          'Basit usulde mükellef olan berberin bizzat işyeri olarak kullandığı bina emlak vergisinden muaftır; büyük fabrikanın sınai faaliyetlerde kullanılan taşınmazları için ise emlak vergisi %50 indirimli uygulanır.',
          'Her ikisi de tam emlak vergisi öder.',
          'Her ikisi de emlak vergisinden tamamen muaftır.',
          'Berber %50 indirimli öder, fabrika tamamen muaftır.',
          'Fabrika iki kat emlak vergisi öder.',
        ],
        0,
        '5216 sayılı Kanun Ek m.3/3-a’da gelir vergisinden muaf esnaf ile basit usulde mükellef olanların bizzat işyeri olarak kullandıkları bina, arsa ve arazilerin emlak vergisinden **muaf** olduğu; ticari, sınai ve turistik faaliyetlerde kullanılan diğer bina, arsa ve araziler için ise emlak vergisinin **%50 indirimli** uygulanacağı hükme bağlanmıştır.',
        '5216 s. K. Ek m. 3/3-a'
      ),
      q(
        18,
        11,
        'İleri',
        'Olay: (M) Büyükşehir Belediyesinde bir kırsal mahalle için kırsal mahalle statüsü verilmesi kararı büyükşehir belediye meclisince **18 Ekim** tarihinde kesinleşmiştir.\n\n5216 sayılı Kanun Ek m.3’e göre kırsal mahalle statüsünden doğan emlak vergisi, harç ve su tarifesi muafiyet/indirimleri ne zamandan itibaren hüküm ifade eder?',
        [
          'Büyükşehir meclis kararının alındığı yılın 1 Ocak tarihinden geriye dönük olarak uygulanır.',
          'Bu statüye ilişkin muafiyet ve indirimler, kırsal mahalle veya kırsal yerleşik alan kararının alındığı yılı takip eden bütçe yılının başından (1 Ocak) itibaren uygulanır.',
          'Karar alındıktan 5 yıl sonra yürürlüğe girer.',
          'Sadece bir sonraki mahalli idareler genel seçimi tarihinden itibaren başlar.',
          'Hemen aynı gün önceki yılların vergi iadesiyle uygulanır.',
        ],
        1,
        '5216 sayılı Kanun Ek m.3’ün açık düzenlemesi uyarınca kırsal mahalle veya kırsal yerleşik alan statüsüne bağlı vergi, harç ve su tarifesi muafiyet ve indirimleri, büyükşehir belediye meclisi kararının alındığı **yılı takip eden yılın başından itibaren** uygulanır.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        18,
        12,
        'İleri',
        'Olay: (N) Büyükşehir Belediyesinde büyükşehir belediye meclisi, ilçe belediye meclisinin teklif ettiği (P) Mahallesi için kırsal mahalle talebini reddetmek yerine, teklifin geldiği tarihten itibaren 135 gün geçmesine rağmen konuyu hiç meclis gündemine almamıştır.\n\n5216 sayılı Kanun Ek m.3 ve idari yargı usulü çerçevesinde ilçe belediyesi veya mahalle sakinleri nasıl hareket edebilir?',
        [
          '90 gün geçince talep otomatik olarak kabul edilmiş sayılır.',
          '90 günlük süre dolduğu için yeniden seçim yapılması gerekir.',
          '90 günlük kanuni karar süresi içinde işlem tesis edilmemesi üzerine idarenin zımni ret veya hareketsizliğine karşı ilgili ilçe belediyesi veya menfaati etkilenenler idari yargıda dava yoluna başvurabilir.',
          'Konu doğrudan ilçe kaymakamınca onaylanır.',
          'Büyükşehir encümeni bu kararı meclis yerine alır.',
        ],
        2,
        '5216 Ek m.3’te büyükşehir belediye meclisinin 90 gün içinde karar alacağı düzenlenmiştir. Kanunda zımni kabul öngörülmediğinden sürenin aşılması meclisi yetkisiz kılmaz; ancak kanuni sürede karar alınmaması üzerine idari yargıda (zımni ret/idari işlem iptali çerçevesinde) dava açılabilir.',
        '5216 s. K. Ek m. 3; 2577 s. İYUK m. 10'
      ),
      q(
        18,
        13,
        'İleri',
        '5216 sayılı Kanun Ek m.3 kapsamında "kırsal mahalle" olarak tespit edilebilecek yerlerin sınırları içine yalnızca 6360 sayılı Kanunla mahalleye dönüşen eski köyler mi girer, yoksa daha önceki dönemlerde (örneğin 5216/5747 ile) mahalleye dönüşen eski köy ve beldeler veya kırsal nitelikli mahalleler de kapsama alınabilir mi?',
        [
          'Yalnızca 6360 ile dönüşen köyler kapsamdadır.',
          'Yalnızca eski belde belediyeleri kapsamdadır.',
          'Hiçbir eski belde kırsal mahalle olamaz.',
          'Ek m.3 hükmü, köylerin veya belde belediyelerinin mahalleye dönüşüp büyükşehir sınırları içinde bulunup kanundaki kırsal yerleşim ölçütlerini (sosyoekonomik yapı, uzaklık, yapılaşma vb.) taşıyan tüm mahalleler için (daha önce mahalleye dönüşenler dâhil) uygulanabilmektedir.',
          'Yalnızca nüfusu 100’ün altındaki yerler kapsamdadır.',
        ],
        3,
        '5216 sayılı Kanun Ek m.3 ile getirilen kırsal mahalle düzenlemesi, yalnızca 6360’la dönüşenleri değil, daha önce (örneğin 5216 veya 5747 ile) ya da sonradan köyden/beldeden mahalleye dönüşerek büyükşehir belediyesi sınırları içinde bulunan ve kanundaki kırsal ölçütleri karşılayan tüm mahalleleri kapsar.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        18,
        14,
        'İleri',
        'Olay: Kırsal mahalle statüsü bulunan (R) Mahallesinde ilçe belediyesi yeni bir imar yolu açtığı gerekçesiyle mahalle sakinlerinden "yol harcamalarına katılma payı" tahsil etmek için tebligat göndermiştir.\n\n5216 sayılı Kanun Ek m.3/3-b’ye göre bu yol harcamalarına katılma payı nasıl tahakkuk ettirilmelidir?',
        [
          'Yol harcamalarına katılma payı tamamen muaftır, hiç alınamaz.',
          'Tam tutar üzerinden iki kat ceza ile alınır.',
          'Yalnızca bina sahiplerinden %10 alınır.',
          'Sadece ticari işletmelerden tam alınır.',
          '2464 sayılı Belediye Gelirleri Kanunu uyarınca alınan bina inşaat harcı ile imar harçları tamamen muaf iken; harcamalara katılma payları (yol, kanalizasyon, su tesisleri) %50 indirimli uygulanır.',
        ],
        4,
        '5216 sayılı Kanun Ek m.3/3-b’de iki ayrı oran öngörülmüştür: 2464 sayılı Kanun kapsamındaki **bina inşaat harcı ile imarla ilgili harçlar** tamamen **muaf**; anılan Kanuna göre alınması gereken diğer vergi, harç ve **harcamalara katılma payları** ise **%50 indirimli** uygulanır.',
        '5216 s. K. Ek m. 3/3-b'
      ),
      q(
        18,
        15,
        'İleri',
        'Olay: (S) Büyükşehir Belediyesinde büyükşehir belediye meclisi, ilçe belediye meclisinden gelen kırsal mahalle teklifini incelerken teklif edilen mahallenin tamamını değil, yalnızca tarımsal yapılaşmanın bulunduğu bir bölümünü "kırsal yerleşik alan" olarak belirlemek istemektedir.\n\n5216 sayılı Kanun Ek m.3’e göre büyükşehir belediye meclisi bu kararı alabilir mi?',
        [
          'Evet; Ek m.3 uyarınca mahalle düzeyinde belirleme yapılamaması hâlinde, sınırları belirlenmek suretiyle kırsal yerleşik alan tespitine karar verilebilir.',
          'Hayır; büyükşehir meclisi ilçe teklifinin yalnızca tamamını reddedebilir veya tamamını kabul edebilir.',
          'Hayır; kırsal yerleşik alan kararını yalnızca Tarım İl Müdürlüğü verebilir.',
          'Evet; ancak yalnızca ilçe kaymakamı izin verirse belirleyebilir.',
          'Hayır; Türkiye’de kırsal yerleşik alan kavramı yoktur.',
        ],
        0,
        '5216 sayılı Kanun Ek m.3 gereğince büyükşehir belediye meclisi, ilçe belediye meclisinin teklifi üzerine mahallenin tamamını kırsal mahalle olarak tespit edebileceği gibi, mahalle düzeyinde tespit uygun değilse sınırları belirlenmek suretiyle mahallenin bir bölümünü **kırsal yerleşik alan** olarak belirleyebilir.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        18,
        16,
        'Orta',
        '5216 sayılı Kanun Ek m.3’te kırsal mahalle olarak tespit edilecek alanlarla ilgili olarak aşağıdakilerden hangisi **yanlıştır**?',
        [
          'İlk teklif ve karar ilgili ilçe belediye meclisinden gelir.',
          'Kırsal mahalle kararı büyükşehir belediye meclisinin kararı olmadan yalnızca ilçe belediye meclisinin kararıyla yürürlüğe girer.',
          'Mesken amaçlı kullanılan binalar emlak vergisinden muaftır.',
          'Ticari, sınai ve turistik amaçlı binalarda emlak vergisi %50 indirimli uygulanır.',
          'Konutlarda su ücreti en düşük tarifenin %25’ini geçmeyecek biçimde belirlenir.',
        ],
        1,
        '5216 sayılı Kanun Ek m.3 uyarınca ilçe belediye meclisinin yalnızca "teklif" kararı alması yeterli değildir; kırsal mahalle statüsünün doğması için büyükşehir belediye meclisinin en geç 90 gün içinde alacağı kabul kararı şarttır.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        18,
        17,
        'İleri',
        'Olay: (T) İlçesinde kırsal mahalle statüsü kaldırılan bir mahallede, kaldırılma kararının büyükşehir belediye meclisince **12 Kasım** tarihinde alındığı görülmüştür.\n\n5216 sayılı Kanun Ek m.3’e göre kırsal mahalle muafiyet ve indirimleri ne zaman sona erer?',
        [
          'Kararın alındığı gün hemen sona erer ve yılın başından beri ödenmeyen vergiler cezalı tahsil edilir.',
          'Kararın alındığı ayı izleyen ayın başında sona erer.',
          'Kırsal mahalle veya kırsal yerleşik alan statüsünün kaldırılmasına ilişkin karar da tıpkı verilmesinde olduğu gibi, kararın alındığı yılı takip eden yılın başından (1 Ocak) itibaren hüküm doğurur ve muafiyet/indirimler o tarihte sona erer.',
          'Karar alındıktan 3 yıl sonra sona erer.',
          'Bir sonraki genel seçimlere kadar devam eder.',
        ],
        2,
        '5216 sayılı Kanun Ek m.3 uyarınca kırsal mahalle veya kırsal yerleşik alan statüsünün verilmesi ve kaldırılmasına bağlı vergi/harç/su tarifesi uygulamaları, ilgili büyükşehir belediye meclisi kararının alındığı **yılı takip eden yılın başından itibaren** uygulanır veya sona erer.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        18,
        18,
        'İleri',
        'Olay: (U) Büyükşehir Belediyesi, kırsal mahalle olarak ilan edilen bir yerdeki büyükşehir belediye hizmetlerinin aksamaması için bütçe dağılımı yapmaktadır. Bazı meclis üyeleri "kırsal mahalle olduğu için bu mahallede büyükşehir hizmet yetkisinin artık il özel idaresine devredildiğini" iddia etmiştir.\n\n5216 sayılı Kanun Ek m.3 ve m.5 ışığında bu iddianın hukuki değeri nedir?',
        [
          'Doğrudur; kırsal mahalleler il özel idaresine bağlanır.',
          'Doğrudur; kırsal mahalleler 442 sayılı Köy Kanununa döner.',
          'Doğrudur; büyükşehir yetkisi kalkar, sadece kaymakamlık bakar.',
          'Yanlıştır; kırsal mahalle statüsü mali muafiyet ve indirim sağlayan özel bir statü olup yerleşimin büyükşehir ve ilçe belediyesi sınırları içindeki mahalle tüzel konumunu ve belediyelerin görev-yetkilerini değiştirmez (büyükşehir illerinde il özel idaresi bulunmaz).',
          'Yanlıştır; kırsal mahallelerde tüm belediye hizmetleri ücretli özel şirketlere devredilir.',
        ],
        3,
        'Kırsal mahalle ve kırsal yerleşik alan statüsü mahallenin belediye sınırları içindeki idari statüsünü köye dönüştürmez veya büyükşehir/ilçe belediyelerinin 5216 sayılı Kanun’dan doğan görev ve hizmet sorumluluklarını kaldırmaz; yalnızca Ek m.3’teki mali muafiyet, harç ve su tarifesi avantajlarını sağlar.',
        '5216 s. K. m. 5, Ek m. 3'
      ),
      q(
        18,
        19,
        'İleri',
        'Olay: (V) Büyükşehir Belediyesinde kırsal mahalle olarak tespit edilen bir mahalledeki büyükşehir Su ve Kanalizasyon İdaresi, konutlarda su ücretini metreküp başına en düşük konut tarifesinin **%20’si** oranında belirlemiştir. Bazı vatandaşlar bunun Kanun’a aykırı olduğunu, mutlaka %25 olması gerektiğini öne sürmüştür.\n\n5216 sayılı Kanun Ek m.3/3-c metni dikkate alındığında bu iddiaya verilecek hukuki yanıt nedir?',
        [
          'Vatandaşlar haklıdır; oran tam %25 olmak zorundadır.',
          'İşyerleri için oran %25, konutlar için %50’dir.',
          'Su tarifesi hiçbir indirim yapılamayacak konulardandır.',
          'Büyükşehir su idaresi konut su tarifesini belirleyemez.',
          'Kanun hükmünde "konutlar için belirlenmiş olan en düşük tarifenin %25’ini geçmeyecek şekilde belirlenir" dendiğinden, %25 üst sınır niteliğindedir; idarenin bunun altında (%20 gibi) daha düşük bir tarife belirlemesi Kanun’a uygundur.',
        ],
        4,
        '5216 sayılı Kanun Ek m.3/3-c’de belirtilen işyerleri için %50 ve konutlar için %25 oranları birer **azami üst sınırdır** ("geçmeyecek şekilde belirlenir"). Dolayısıyla daha düşük bir tarife (%20 vb.) belirlenmesi kanuna aykırı değil, lehe bir uygulamadır.',
        '5216 s. K. Ek m. 3/3-c'
      ),
      q(
        18,
        20,
        'İleri',
        '5216 sayılı Kanun Ek m.3 uyarınca kırsal mahalle statüsüne sahip bir yerleşimde **katı atık bertaraf / çevre temizlik vergisi** uygulamasıyla ilgili olarak aşağıdakilerden hangisi doğrudur?',
        [
          '2464 sayılı Belediye Gelirleri Kanunu kapsamında alınan çevre temizlik vergisi ve diğer vergi/harçlar, Ek m.3/3-b’de sayılan tam muafiyetler (bina inşaat ve imar harçları) dışında kaldığından %50 indirimli olarak uygulanır.',
          'Çevre temizlik vergisi kırsal mahallelerde iki katı tahsil edilir.',
          'Kırsal mahallelerde çevre temizlik vergisi tamamen muaftır.',
          'Kırsal mahallelerde yalnızca bina inşaat harcı %50 indirimli alınır.',
          '2464 sayılı Kanun kırsal mahallelerde hiç uygulanmaz.',
        ],
        0,
        '5216 sayılı Kanun Ek m.3/3-b uyarınca 2464 sayılı Belediye Gelirleri Kanunu’nda yer alan **bina inşaat harcı ile imar ile ilgili harçlardan** tam muafiyet söz konusu iken, aynı Kanuna göre alınan **diğer vergi (çevre temizlik vergisi dâhil), harç ve harcamalara katılma payları** ise %50 indirimli uygulanır.',
        '5216 s. K. Ek m. 3/3-b'
      ),
    ],
  },
];
