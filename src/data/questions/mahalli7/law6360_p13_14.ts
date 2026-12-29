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

export const LAW_6360_P13_14: AnayasaTestPack[] = [
  {
    id: 'kanun-6360-test-13',
    testNumber: 13,
    title: 'Test 13 · Büyükşehir Görev Alanı, Nüfus Eşikleri ve Hizmet Yetki Paylaşımı',
    articleRange: 'm. 3–18 & 5216/5393',
    focusSummary:
      '6360 sayılı Kanunla 5216 ve 5393 sayılı Kanunlarda yapılan değişiklikler, büyükşehir ve ilçe belediyelerinin il mülki sınırındaki yeni görev ve yetkileri, tarım ve hayvancılığı destekleme yetkisi, kadın-çocuk konukevleri nüfus eşiğinin 100.000’e çıkarılması, 5.000 m mesafe/50.000 nüfus katılma kuralı ve mezarlık-itfaiye-altyapı dağılımı.',
    durationMinutes: 25,
    questions: [
      q(
        13,
        1,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesinden sonra büyükşehir belediyesi olan (A) ilinde, köyden mahalleye dönüşen kırsal mahallelerdeki çiftçilere ücretsiz sertifikalı tohum, fide ve damızlık hayvan desteği verilmesine ilişkin bir proje büyükşehir belediye meclisinde oylanmıştır. Bazı üyeler, tarım ve hayvancılık desteğinin belediyelerin değil yalnızca Tarım ve Orman Bakanlığının görevi olduğunu ileri sürerek karara itiraz etmiştir.\n\n6360 sayılı Kanun m. 7 ile 5216 sayılı Kanun m. 7’ye (ve 5393 m. 14’e) eklenen hüküm uyarınca bu projenin hukuki durumu nedir?',
        [
          '6360 sayılı Kanunla 5216 m. 7’ye eklenen hüküm gereğince **büyükşehir ve ilçe belediyeleri, tarım ve hayvancılığı desteklemek amacıyla her türlü faaliyet ve hizmette bulunabilirler**; dolayısıyla meclis kararı kanuna uygundur.',
          'Belediyeler yalnızca kent merkezinde park-bahçe işi yapabilir; tarım ve hayvancılığa destek vermeleri kesinlikle yasaktır.',
          'Yalnızca il özel idaresi bulunan 51 ildeki belediyeler tarım desteği verebilir.',
          'Bu proje için öncelikle YİKOB’dan yetki devri alınması zorunludur.',
          'Belediye yalnızca kredi kefaleti verebilir, tohum veya fide dağıtamaz.'
        ],
        0,
        '6360 sayılı Kanunun 7. maddesi ile 5216 sayılı Büyükşehir Belediyesi Kanunu m. 7’nin sonuna (ve m. 17 ile 5393 m. 14/a’ya) eklenen hüküm gereğince **büyükşehir ve ilçe belediyeleri tarım ve hayvancılığı desteklemek amacıyla her türlü faaliyet ve hizmette bulunabilirler**. Kırsal alanların belediye sınırına alınması bu düzenlemeyi zorunlu kılmıştır.',
        '6360 s. K. m. 7, 17; 5216 s. K. m. 7'
      ),
      q(
        13,
        2,
        'İleri',
        'Olay: 6360 sayılı Kanunun 17. maddesiyle 5393 sayılı Belediye Kanununun 14. maddesinde değişiklik yapılarak belediyelerin "kadınlar ve çocuklar için konukevi" açma zorunluluğuna ilişkin nüfus eşiği güncellenmiştir. Nüfusu 72.000 olan büyükşehir dışı bir ilçe belediyesi ile nüfusu 140.000 olan bir büyükşehir ilçe belediyesi bu yükümlülük bakımından incelenmektedir.\n\n6360 m. 17 değişikliği sonrası yürürlükteki 5393 m. 14/a uyarınca kadın ve çocuklar için konukevi açmak **zorunda** olan belediyeler hangileridir?',
        [
          'Nüfusu 50.000’in üzerindeki tüm belediyeler',
          'Yalnızca il merkezi olan 81 belediye',
          'Büyükşehir belediyeleri ile nüfusu **100.000’in üzerindeki** belediyeler',
          'Nüfusu 250.000’in üzerindeki belediyeler',
          'Yalnızca büyükşehir belediyeleri (ilçe belediyeleri hiçbir nüfusta zorunlu değildir)'
        ],
        2,
        '5393 sayılı Kanun m. 14/a’da konukevi açma zorunluluğu 6360 sayılı Kanun m. 17 öncesinde 50.000 olan nüfus eşiğine bağlıyken, 6360 m. 17 ile bu eşik **100.000**’e yükseltilmiş ve "Büyükşehir belediyeleri ile nüfusu 100.000’in üzerindeki belediyeler, kadınlar ve çocuklar için konukevleri açmak zorundadır" biçiminde düzenlenmiştir.',
        '6360 s. K. m. 17; 5393 s. K. m. 14'
      ),
      q(
        13,
        3,
        'İleri',
        'Olay: Büyükşehir olmayan bir ilde bulunan ve nüfusu 3.200 olan (M) belde belediyesinin meskûn sahası, komşu il merkez belediyesi (nüfusu 185.000) ile zamanla birleşerek belediye sınırına 3.400 metre mesafeye kadar yaklaşmıştır. Genel imar düzeni ve altyapı hizmetlerinin bütünlüğü gereği (M) beldesinin il merkez belediyesine katılması gündeme gelmiştir.\n\n6360 sayılı Kanun m. 15 ile değişik 5393 m. 11 uyarınca mesafe ve nüfus kriteri çerçevesinde (M) beldesinin katılma kararı hangi işlemle alınır?',
        [
          'Yalnızca iki belediye meclisinin ortak protokolüyle doğrudan katılır.',
          'Mesafe 5.000 metrenin altında olsa bile il merkez belediyesinin nüfusu 500.000’i aşmadığı için katılma yapılamaz.',
          'İçişleri Bakanlığının genelgesiyle ve referandum yapılarak katılır.',
          'İl genel meclisinin üçte iki çoğunluk kararıyla katılır.',
          'Meskûn sahası nüfusu 50.000 ve üzerinde olan bir belediyenin sınırına 5.000 metreden daha yakın duruma gelen belediye ve köylerin tüzel kişiliği, genel imar düzeni veya temel altyapı hizmetlerinin gerekli kılması durumunda **Cumhurbaşkanı kararı** (önceki müşterek kararname) ile kaldırılarak büyük/komşu belediyeye katılır.'
        ],
        4,
        '5393 sayılı Kanunun 11. maddesi uyarınca meskûn sahası, bağlı olduğu il veya ilçe belediyesi ile **nüfusu 50.000 ve üzerinde olan** bir belediyenin sınırına **5.000 metreden** daha yakın duruma gelen belediye ve köylerin tüzel kişiliği, genel imar düzeni veya temel altyapı hizmetlerinin gerekli kılması durumunda Cumhurbaşkanı kararıyla kaldırılarak o belediyeye katılır (6360 m. 15–16 ile belediyeler arası birleşme/katılma süreçleri güncellenmiştir).',
        '6360 s. K. m. 15–16; 5393 s. K. m. 11'
      ),
      q(
        13,
        4,
        'İleri',
        'Olay: 6360 sayılı Kanunla büyükşehir statüsüne kavuşan (D) ilinin kırsal bölgesindeki bir ilçe belediyesi, kendi ilçesi sınırları içindeki iki eski köy arasında kalan bir grup yolunun asfaltlanması ile ilçe sınırındaki eski köy mezarlığının genişletilip defin hizmetlerinin yürütülmesini üstlenmek istemektedir. Büyükşehir belediyesi ise her iki yetkinin de münhasıran kendisinde olduğunu ileri sürmektedir.\n\n5216 sayılı Kanun m. 7 ve 6360 sayılı Kanun değişiklikleri uyarınca mezarlık/defin hizmetleri ile ana arter-bağlantı yolları bakımından yetki dağılımı nasıldır?',
        [
          'Mezarlık alanlarını tespit etmek ve işletmek büyükşehir belediyesine, defin hizmetleri ise ilçe belediyesine aittir; yol bakımında ise tüm cadde ve sokaklar ilçe belediyesinindir.',
          '5216 m. 7/s ve m. 7/f.2 uyarınca mezarlık alanlarını tespit etmek, mezarlıklar tesis etmek, işletmek, işlettirmek, **defin ile ilgili hizmetleri yürütmek** ve büyükşehir ulaşım ana planındaki ana yolları/bulvarları/bağlantı grup yollarını yapmak **büyükşehir belediyesinin** yetkisindedir (ancak BŞB bu yetkilerden uygun gördüklerini meclis kararıyla ilçe belediyelerine devredebilir veya ortak yapabilir).',
          'Köyden mahalleye dönüşen yerlerde defin ve mezarlık hizmetleri YİKOB tarafından yürütülür.',
          'Defin hizmetleri ilçe müftülüğüne ve kaymakamlığa devredilmiştir.',
          '6360 sonrasında büyükşehirlerin ilçe dışındaki mezarlıklarla hiçbir ilgisi kalmamıştır.'
        ],
        1,
        '5216 sayılı Kanunun 7. maddesinin (s) bendi ve 6360 sayılı Kanunla yapılan düzenlemeler uyarınca mezarlık alanlarının tespiti, tesisi, işletilmesi ve **defin ile ilgili hizmetlerin yürütülmesi** kural olarak büyükşehir belediyesinin görevidir (ancak BŞB meclisi kararıyla defin veya bazı mezarlık hizmetleri ilçe belediyelerine devredilebilir ya da birlikte yürütülebilir).',
        '6360 s. K. m. 7; 5216 s. K. m. 7/g, s'
      ),
      q(
        13,
        5,
        'Orta',
        '6360 sayılı Kanun ile 5216 sayılı Kanunun 5. maddesinde yapılan değişiklik sonrasında büyükşehir belediyelerinin yetki ve görev sınırlarının kapsamı aşağıdakilerden hangisi olarak kesinleştirilmiştir?',
        [
          'Merkez ilçe sınırlarından itibaren 30 km yarıçaplı alan',
          'Nüfus yoğunluğu km²’ye 100 kişinin düştüğü yerleşim alanları',
          'Yalnızca imar planı onanmış kentsel yerleşik alanlar',
          'İlgili ilin **mülki sınırları** (tüm il yüzölçümü)',
          'Valilik ve BŞB meclisinin ortak protokolle çizdiği mücavir saha'
        ],
        3,
        '6360 sayılı Kanunun 6. maddesiyle değiştirilen 5216 m. 5 uyarınca **"Büyükşehir belediyelerinin sınırları, il mülki sınırlarıdır. İlçe belediyelerinin sınırları, bu ilçelerin mülki sınırlarıdır."** Böylece il genelindeki her nokta büyükşehir belediyesi ve ilgili ilçe belediyesi yetki alanına girmiştir.',
        '6360 s. K. m. 6; 5216 s. K. m. 5'
      ),
      q(
        13,
        6,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 7 ile değiştirilen 5216 m. 7/1 ve m. 7/son kapsamında, büyükşehir belediyesi sınırları içindeki **ilçe belediyelerine** ait olan cadde, sokak ve meydanların yapım-bakımı ile büyükşehir belediyesinin bu ilçelere yapabileceği destekler tartışılmaktadır.\n\n5216 sayılı Kanun m. 7 ve m. 24 çerçevesinde büyükşehir belediyesinin ilçe belediyelerine yönelik proje ve yatırım desteği hakkında hangisi doğrudur?',
        [
          'Büyükşehir belediyesi ilçe belediyelerine hiçbir şekilde ayni veya nakdi yatırım desteği sağlayamaz.',
          'İlçe belediyelerinin görev alanındaki tüm sokakların temizliğini yapmak zorunlu olarak büyükşehir belediyesinin görevidir.',
          'Büyükşehir belediyesi, görev alanındaki hizmetlerin yanında, 5216 m. 7 ve 6360 ile verilen yetki çerçevesinde ilçe belediyeleriyle ortak projeler yürütebilir; ayrıca ilçe belediyelerinin yol, su, altyapı veya ortak tesis ihtiyaçları için kendi bütçesinden ilçe belediyelerine **yardım ve yatırım desteği** yapabilir (büyükşehir belediyesi meclis kararıyla görev devri/ortak hizmet de mümkündür).',
          'Yardım yapılabilmesi için ilçe belediye başkanının büyükşehir belediye başkanıyla aynı partiden olması gerekir.',
          'Yardım ancak YİKOB bütçesinden geçirildikten sonra yapılabilir.'
        ],
        2,
        '6360 sayılı Kanunla 5216 m. 7 ve m. 24 hükümlerinde yapılan açılımlar sayesinde BŞB’ler görev alanına giren hizmetleri ilçe belediyeleriyle ortak yürütebilir, amatör spor kulüplerine/okullara/ibadethanelere/tarıma destek verebilir ve kırsal mahalle yatırımları için ilçe belediyeleriyle ortak projeler veya BŞB meclis kararına dayalı yatırım/malzeme destekleri gerçekleştirebilir.',
        '6360 s. K. m. 7, 11; 5216 s. K. m. 7, 24'
      ),
      q(
        13,
        7,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesinden sonra (M) Büyükşehir Belediyesi sınırları içindeki bir ilçenin kırsal mahallesinde bulunan devlet ilkokulunun çatısı akmakta ve bahçe duvarı yıkılmak üzeredir. İlçe belediyesi, devlet okulunun bakım ve onarımı için belediye bütçesinden harcama yapmıştır.\n\n6360 sayılı Kanun m. 7 ve m. 17 ile 5216 m. 7/f.3 ve 5393 m. 14/b uyarınca belediyelerin Devlete ait okul ve mabetlere yönelik bu harcaması hakkında hangisi doğrudur?',
        [
          'Devlet okullarının bina bakım ve onarımı belediye bütçesinden karşılanamaz; Milli Eğitim Bakanlığının münhasır yetkisindedir.',
          'Belediye yalnızca okul bahçesini temizleyebilir, çatı tamiratı yapamaz.',
          'Bu harcama için Millî Eğitim Bakanının yazılı izni şarttır.',
          'Yalnızca il özel idaresi bulunan 51 ilde yerel yönetimler okullara bakım yapabilir.',
          '6360 sayılı Kanunla 5216 ve 5393’te yapılan düzenlemeler gereğince büyükşehir ve ilçe belediyeleri gerektiğinde **devlete ait okul binalarının inşaatı ile bakım ve onarımını** yapabilir, her türlü araç, gereç ve malzeme ihtiyaçlarını karşılayabilir (mabetlerin yapım, bakım ve onarımı da dâhildir).'
        ],
        4,
        '5393 m. 14/b ve 5216 m. 7 (6360 s. K. m. 7 ve 17 ile genişletilen metin) uyarınca belediyeler gerektiğinde sporu teşvik amacıyla gençlere/kulüplere yardım, sağlık-eğitim-kültür tesisleri ile **Devlete ait okul binalarının inşaatı, bakım ve onarımını** yapabilir, araç-gereç ve malzeme ihtiyaçlarını karşılayabilir ve mabetlerin yapım-bakımını üstlenebilir.',
        '6360 s. K. m. 7, 17; 5216 s. K. m. 7; 5393 s. K. m. 14'
      ),
      q(
        13,
        8,
        'İleri',
        'Olay: 6360 sayılı Kanunun 10. maddesi ile 5216 sayılı Kanunun 19. ve 24. maddelerinde büyükşehir belediyesinin il mülki sınırındaki mali ve idari yükümlülüklerine dair düzenlemeler yapılmıştır. Bu çerçevede yeni büyükşehir olan (K) ilinin büyükşehir belediyesi, kırsal mahallelere götürülen yatırım giderleri ile ilçeler arası dengesizliği gidermek için **bütçe payı ayırma** konusunda tereddüde düşmüştür.\n\n6360 sayılı Kanun ve 5216 sayılı Kanun m. 7/son – Geçici m. 1 uyarınca yeni büyükşehir belediyelerinin 10 yıl boyunca kırsal alanlara (köyden mahalleye dönüşen yerlere) ayırmakla yükümlü olduğu asgari yatırım bütçesi oranı nedir?',
        [
          '6360 sayılı Kanun Geçici m. 1/29 (ve ilgili düzenleme) uyarınca büyükşehir belediyeleri, bu Kanunla mahalle olan (ve il mülki sınırına dâhil edilen) yerleşim yerlerinin altyapı ihtiyaçlarını karşılamak amacıyla **10 yıl süreyle yatırım bütçelerinin en az %10’unu** bu yerlere tahsis etmek zorundadır.',
          'Yatırım bütçesinin en az %50’sini 5 yıl boyunca kırsala ayırmak zorundadır.',
          'Hiçbir oran zorunluluğu yoktur; BŞB meclisi dilediği kadar ayırır.',
          'Yatırım bütçesinin %5’i YİKOB’a aktarılır.',
          'Yalnızca su gelirlerinin %10’u köylere ayrılır.'
        ],
        0,
        '6360 sayılı Kanun Geçici m. 1/29 (ve Kanunun kırsal altyapı güvencesi hükmü) uyarınca büyükşehir belediyeleri, Kanunun yürürlüğe girdiği tarihten itibaren **10 yıl süreyle yatırım bütçelerinin en az %10’unu** yeni bağlanan/köyden mahalleye dönüşen yerleşim yerlerinin altyapı hizmetlerinin yerine getirilmesi için ayırmak ve kullanmakla yükümlü tutulmuştur.',
        '6360 s. K. Geçici m. 1/29'
      ),
      q(
        13,
        9,
        'İleri',
        'Olay: 6360 sayılı Kanunla büyükşehir olan (T) ilinde il özel idaresinin kaldırılması üzerine daha önce il özel idaresi tarafından yürütülen **jeotermal kaynaklar ve doğal mineralli sulara** ilişkin ruhsat ve idare işlemleri ile **köylere yönelik tarımsal sulama tesislerinin** akıbeti sorulmaktadır.\n\n6360 sayılı Kanun ve 5686 sayılı Jeotermal Kaynaklar Kanunu çerçevesinde büyükşehir olan illerde il özel idarelerinin sahip olduğu maden/jeotermal ruhsat ve idare görevleri nereye devredilmiştir?',
        [
          'Tamamı doğrudan büyükşehir belediyesine devredilmiştir.',
          'İlçe belediyeleri arasında paylaştırılmıştır.',
          'Enerji ve Tabii Kaynaklar Bakanlığı merkez teşkilatına alınmıştır.',
          '6360 Geçici m. 1/5 ve m. 34 (3152 m. 28/A) gereğince büyükşehir illerinde il özel idarelerinin kaldırılmasıyla birlikte jeotermal kaynaklar, doğal mineralli sular ile taş ocakları/il özel idaresi kanunlarından doğan merkezi/mülki ruhsat ve gözetim görevleri **Valilik bünyesindeki Yatırım İzleme ve Koordinasyon Başkanlığına (YİKOB)** (ve ilgili tarımsal sulama kooperatif/DSİ/ilgili kurumlara) devredilmiştir.',
          'Orman Bölge Müdürlüklerine devredilmiştir.'
        ],
        3,
        '6360 sayılı Kanun ile 5686 sayılı Jeotermal Kaynaklar Kanununda ve Geçici m. 1’de yapılan uyarlamalar gereğince, il özel idaresi kaldırılan 30 büyükşehir ilinde il özel idaresinin 5686 sayılı Kanun kapsamındaki ruhsat verme, idare payı tahsil etme ve denetim yetkileri **Yatırım İzleme ve Koordinasyon Başkanlığına (YİKOB)** devredilmiştir.',
        '6360 s. K. m. 34, Geçici m. 1; 5686 s. K.'
      ),
      q(
        13,
        10,
        'İleri',
        'Olay: Büyükşehir belediye sınırları içindeki (Z) ilçe belediyesi ile (B) Büyükşehir Belediyesi arasında bir adet katı atık aktarma istasyonu ve **hafriyat toprağı döküm sahasının** işletilmesi konusunda yetki uyuşmazlığı yaşanmıştır.\n\n5216 sayılı Kanun m. 7/i uyarınca **katı atıkların toplanması** ile **hafriyat toprağı ve inşaat/yıkıntı atıklarının depolanması/bertarafı** görevlerinin ilçe belediyesi ve büyükşehir belediyesi arasındaki bölüşümü nasıldır?',
        [
          'Hem katı atıkların kaynakta toplanması hem de depolanması tamamen ilçe belediyesine aittir.',
          'Katı atıkların kaynakta toplanması ve aktarma istasyonuna kadar taşınması **ilçe belediyesine**, buna karşın katı atıkların yeniden değerlendirilmesi, depolanması ve bertaraf edilmesi ile **hafriyat toprağı ve inşaat/yıkıntı atıkları alanlarının belirlenmesi ve işletilmesi** **büyükşehir belediyesine** aittir.',
          'Katı atıkları BŞB toplar, hafriyat sahalarını ilçe belediyesi belirler.',
          'Her iki görev de YİKOB’un koordinasyonunda özel sektöre ihale edilir.',
          'Hafriyat sahaları yalnızca Çevre İl Müdürlüğünce işletilir.'
        ],
        1,
        '5216 sayılı Kanun m. 7/i ve m. 7/2-f uyarınca evsel katı atıkların konut ve işyerlerinden toplanması ile aktarma istasyonlarına taşınması ilçe belediyelerinin görevi iken; katı atıkların geri kazanımı, bertarafı ve düzenli depolanması ile **hafriyat toprağı ve inşaat/yıkıntı atıklarının döküm sahalarının belirlenip yönetilmesi** büyükşehir belediyesinin görevidir.',
        '5216 s. K. m. 7/1-i, 7/2-f'
      ),
      q(
        13,
        11,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 8 ile 5216 sayılı Kanunun 16. maddesinde (Büyükşehir Encümeni) ve m. 9 ile 5216 m. 17–18 (Büyükşehir Belediye Başkanı ve Teşkilatı) hükümlerinde bazı uyarlamalar yapılmıştır. (K) Büyükşehir Belediyesinde büyükşehir encümeninin oluşturulması aşamasında üye sayısı ve bileşimi konusunda tartışma çıkmıştır.\n\n5216 sayılı Kanun m. 16’ya göre **Büyükşehir Belediye Encümeni** toplam kaç kişiden oluşur ve kimlerden meydana gelir?',
        [
          '7 kişiden: Belediye başkanı + 3 meclis üyesi + 3 birim amiri',
          '11 kişiden: Belediye başkanı (başkanlığında), belediye meclisinin kendi üyeleri arasından 1 yıl için seçeceği **5 üye**, genel sekreter ve belediye başkanının birim amirleri arasından seçeceği **4 üye** (biri mali hizmetler birim amiri olmak üzere toplam 5 memur üye)',
          '9 kişiden: Başkan + 4 meclis üyesi + 4 ilçe başkanı',
          '15 kişiden: Başkan + 7 meclis üyesi + 7 memur üye',
          '5 kişiden: Sadece ilçe belediye başkanlarından oluşur.'
        ],
        1,
        '5216 sayılı Kanun m. 16 uyarınca büyükşehir belediye encümeni, belediye başkanının başkanlığında; meclisin kendi üyeleri arasından gizli oyla seçeceği **5 üye**, genel sekreter ve başkanın birim amirleri arasından seçeceği (biri mali hizmetler birim amiri olmak üzere) **4 üye** toplam **11 üyeden** oluşur (ilçe belediyelerinde ise 7 veya 5 üyedir; BŞB’de 11’dir).',
        '5216 s. K. m. 16'
      ),
      q(
        13,
        12,
        'İleri',
        'Olay: 6360 sayılı Kanunla tüm il mülki sınırlarında yetkili hâle gelen (M) Büyükşehir Belediyesi, il merkezine 95 km uzaklıktaki yeni bağlanan kırsal bir ilçenin beldeden dönüşen mahallesinde **toptancı hali ve mezbaha** açmak için proje hazırlamıştır. Söz konusu ilçe belediyesi bu alanların kendi münhasır yetkisi olduğunu iddia ederek dava açmıştır.\n\n5216 sayılı Kanun m. 7/t ve 6360 sayılı Kanun çerçevesinde toptancı halleri ile mezbahaların yapımı, işletilmesi ve ruhsatlandırılması yetkisi kime aittir?',
        [
          'İlçe belediyelerine aittir.',
          'YİKOB tarafından işletilir.',
          'Tarım ve Orman İl Müdürlüğüne aittir.',
          '5216 m. 7/t uyarınca her çeşit toptancı hallerini ve mezbahaları yapmak, yaptırmak, işletmek veya işlettirmek ile özel kişi ve kuruluşlarca yapılacak olanları ruhsatlandırmak ve denetlemek **büyükşehir belediyesinin** görev ve yetkisindedir.',
          'Yalnızca 100.000 nüfus altındaki ilçelerde ilçe belediyesindedir.'
        ],
        3,
        '5216 sayılı Kanunun 7. maddesinin (t) bendi gereğince il mülki sınırı içindeki her çeşit toptancı hallerini ve mezbahaları yapmak/işletmek ve özel teşebbüslerce kurulacakları ruhsatlandırıp denetlemek münhasıran **büyükşehir belediyesinin** görevidir (ancak BŞB meclisi kararıyla ilçe belediyesine devir veya ortak işletme mümkündür).',
        '5216 s. K. m. 7/1-t; 6360 s. K. m. 7'
      ),
      q(
        13,
        13,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 12 ile 5216 sayılı Kanuna eklenen hükümler ve **norm kadro / genel sekreterlik** yapısı çerçevesinde, büyükşehir belediyelerinde teşkilat şeması ile ilgili düzenleme incelenmektedir. 6360 sayılı Kanunla birlikte büyükşehir belediyelerinde nüfus büyüklüğüne göre **genel sekreter yardımcısı** sayısı ve daire başkanlıkları düzenlenmiştir.\n\n5216 sayılı Kanun m. 21 uyarınca genel sekreterlik ile ilgili atama usulü nasıldır?',
        [
          'Genel sekreter ve genel sekreter yardımcıları İçişleri Bakanı tarafından doğrudan resen atanır.',
          'Genel sekreter büyükşehir belediye meclisinin 2/3 oyuyla seçilir.',
          'Genel sekreter, büyükşehir belediye başkanının teklifi üzerine Çevre, Şehircilik ve İklim Değişikliği Bakanı (eski düzenlemede İçişleri Bakanı) tarafından atanır; genel sekreter yardımcıları ile daire başkanları ise **büyükşehir belediye başkanı** tarafından atanır ve ilk toplantıda meclisin bilgisine sunulur (atananlar meclise bilgi verilir).',
          'Genel sekreteri il valisi atar.',
          'Genel sekreterlik sadece nüfusu 3 milyonu aşan illerde bulunur.'
        ],
        2,
        '5216 sayılı Kanun m. 22 (personel istihdamı; 703 s. KHK/1 no.lu CBK uyarlamasıyla Çevre, Şehircilik ve İklim Değişikliği Bakanı) uyarınca genel sekreter büyükşehir belediye başkanının teklifi üzerine ilgili Bakan tarafından atanır; genel sekreter yardımcıları ile daire başkanları ve diğer personel ise doğrudan **büyükşehir belediye başkanı** tarafından atanır.',
        '5216 s. K. m. 21–22'
      ),
      q(
        13,
        14,
        'İleri',
        'Olay: 6360 sayılı Kanunun 18. maddesi ile 5393 sayılı Kanunun 15. maddesine bazı bentler ve fıkralar eklenerek büyükşehir sınırları içindeki belediyelerin **reklam, ilan ve işletme/otopark/hafriyat** yetkileri netleştirilmiştir. Ayrıca 5216 m. 7/g uyarınca cadde-bulvar-meydanların isimlendirilmesi konusu tartışılmıştır.\n\nBüyükşehir belediyesi sınırları içinde cadde, bulvar, meydan ve sokaklara **ad verilmesi** konusunda BŞB ile ilçe belediyeleri arasındaki görev paylaşımı nasıldır?',
        [
          '5216 m. 7/g uyarınca büyükşehir belediyesinin yetkisindeki meydan, bulvar, cadde ve ana yollara ad vermek BŞB meclisine; 5393 m. 18/n uyarınca ilçe belediyesinin yetkisindeki sokaklara (ve büyükşehirce devredilen caddelere) ad vermek ise **ilçe belediye meclisinin kararı + mülki amirin (vali/kaymakam) onayına** tabidir.',
          'İl sınırındaki tüm sokak ve caddelere ad verme yetkisi yalnızca ilçe belediyesindedir.',
          'Ad verme yetkisi doğrudan nüfus müdürlüğüne devredilmiştir.',
          'Tüm meydan ve sokaklara sadece Vali tek başına ad verir.',
          'Büyükşehir meclisinin ad verme kararlarında mülki amir onayı aranmaz.'
        ],
        0,
        '5216 m. 7/g ile 5393 m. 18/n ve m. 81 birlikte uygulandığında: BŞB kendi yetki alanındaki meydan, bulvar, cadde ve yollara BŞB meclis kararı (ve m. 81 uyarınca mülki amir onayı) ile ad verirken, ilçe belediye meclisi de kendi görev alanındaki sokak ve mahallelere aynı usulle (üye tam sayısının salt çoğunluğu, bazı durumlarda 2/3 çoğunlukla ad değişikliği + mülki idare amirinin onayıyla) ad verir.',
        '5216 s. K. m. 7/g; 5393 s. K. m. 18/n, 81'
      ),
      q(
        13,
        15,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesinden sonra bir büyükşehir ilçesinde bulunan ve kırsal mahalle niteliği taşıyan bir yerleşimde **itfaiye ve ambulans/afet müdahalesi** hizmeti sağlanması için büyükşehir belediyesi kırsal mahalle muhtarlıklarına küçük ölçekli su tankeri ve yangın söndürme ekipmanı dağıtmıştır. İlçe belediyesi ise "itfaiye hizmeti ortaklaşa yürütülür, BŞB’nin tek başına sorumluluğu vardır veya bize devretmelidir" demiştir.\n\n5216 sayılı Kanun m. 7/u ve 6360 çerçevesinde **itfaiye ve acil yardım** hizmetleri hangi organa aittir?',
        [
          'Köyden mahalleye dönüşen yerlerde itfaiye hizmeti YİKOB’a aittir.',
          'İlçe belediyeleri kendi müstakil itfaiye teşkilatlarını kurmak zorundadır.',
          'İtfaiye hizmeti il jandarma komutanlığına devredilmiştir.',
          'Yalnızca il merkezinde itfaiye BŞB’ye, diğer ilçelerde ilçe belediyelerine aittir.',
          '5216 m. 7/u uyarınca il mülki sınırının tamamında **itfaiye ve acil yardım hizmetlerini yürütmek münhasıran büyükşehir belediyesinin** görev ve yetkisidir (ilçe belediyeleri müstakil itfaiye teşkilatı kuramaz).'
        ],
        4,
        '5216 sayılı Kanunun 7. maddesinin (u) bendi gereğince büyükşehir mülki sınırları içinde **itfaiye ve acil yardım hizmetlerini yürütmek** büyükşehir belediyesinin münhasır görevidir. 6360 sonrasında bu hizmet alanı ilçe merkezleriyle sınırlı kalmayıp tüm il mülki sınırındaki eski köyleri ve kırsal mahalleleri de kapsamıştır.',
        '5216 s. K. m. 7/1-u; 6360 s. K. m. 1, 7'
      ),
      q(
        13,
        16,
        'Orta',
        'Olay: 6360 sayılı Kanun m. 17 ile değişik 5393 sayılı Belediye Kanunu m. 14/b uyarınca belediyelerin isteğe bağlı görevleri arasında yer alan ve büyükşehir ile büyükşehir ilçe belediyelerinin amatör sporu teşvik amacıyla yapabilecekleri destekler arasında aşağıdakilerden hangisi **YER ALIR**?',
        [
          'Profesyonel futbol kulüplerinin yabancı oyuncu transfer borçlarını doğrudan bütçeden ödemek',
          'Amatör kulüplere sadece kredi faizi desteği sunmak',
          'Spor Toto gelirlerinin tamamını belediye meclis üyelerine dağıtmak',
          'Gençlere spor malzemesi vermek, amatör spor kulüplerine **ayni ve nakdi yardım** yapmak, gerekli desteği sağlamak ve yurt içi-yurt dışı müsabakalarda üstün başarı gösteren sporculara belediye meclisi kararıyla **ödül** vermek',
          'Yalnızca olimpiyat branşlarındaki profesyonel takımlara stadyum bağışlamak'
        ],
        3,
        '5393 sayılı Kanunun 14/b maddesi (ve 6360 ile genişletilen 5216 m. 7/m) uyarınca belediyeler sporu teşvik etmek amacıyla gençlere spor malzemesi verebilir, amatör spor kulüplerine ayni ve nakdi yardım yapabilir ve uluslararası veya yurt içi müsabakalarda derece alan sporculara belediye meclisi kararıyla ödül verebilir (profesyonel kulüplere nakdi yardım yasaktır).',
        '6360 s. K. m. 7, 17; 5393 s. K. m. 14/b'
      ),
      q(
        13,
        17,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesinin ardından, büyükşehir statüsündeki bir ilin ilçe belediyesi ile büyükşehir belediyesi arasında ilçe meclisinin kabul ettiği **imara aykırı olmayan 1/1000 ölçekli uygulama imar planı** ile **1/5000 ölçekli nazım imar planı** arasındaki görev/onay ilişkisi tartışılmıştır.\n\n5216 sayılı Kanun m. 7/b ve Ek m. 1–6360 düzenlemeleri kapsamında ilçe ve büyükşehir belediyelerinin imar planı yapma ve onaylama yetkisi nasıldır?',
        [
          '1/5000 nazım imar planlarını ilçe belediyesi, 1/1000 uygulama imar planlarını BŞB yapar.',
          'Büyükşehir belediyesi 1/5000 ile 1/25.000 arasındaki nazım imar planlarını yapar/yaptırır ve onaylar; ilçe belediyeleri ise nazım imar planına uygun olarak 1/1000 ölçekli uygulama imar planlarını yapar ancak bunların yürürlüğe girmesi için **büyükşehir belediye meclisinin aynen veya değiştirerek onayı** gerekir (ilçe planı 1 yıl içinde BŞB’ye gelmezse BŞB re’sen yapabilir).',
          '6360 sonrasında ilçe belediyelerinin tüm 1/1000 imar planı yetkileri tamamen YİKOB’a devredilmiştir.',
          'Büyükşehir meclisinin onayına gerek olmaksızın ilçe belediyesinin 1/1000 planı doğrudan kesinleşir.',
          'Köyden mahalleye dönüşen yerlerde imar planını yalnızca ilçe kaymakamı onaylar.'
        ],
        1,
        '5216 sayılı Kanun m. 7/b uyarınca il mülki sınırı içinde 1/5000’lik (ve 1/25.000’lik) nazım imar planlarını yapmak ve ilçe belediyelerinin nazım plana uygun olarak hazırladığı **1/1000 ölçekli uygulama imar planlarını** aynen veya değiştirerek onaylamak ve uygulanmasını denetlemek büyükşehir belediyesinin yetkisindedir.',
        '5216 s. K. m. 7/1-b; 6360 s. K. m. 6–7'
      ),
      q(
        13,
        18,
        'İleri',
        'Olay: 6360 sayılı Kanun ile 5393 sayılı Kanunun 9. maddesinde ve 6360 m. 18’de düzenlenen "mahalle kurulması, kaldırılması ve sınırlarının değiştirilmesi" yetkisi büyükşehir ilçe belediyelerinde sıkça uygulanmaktadır. Yeni gelişen bir yerleşim alanında 350 nüfuslu yeni bir mahalle kurulması teklif edilmiştir.\n\n5393 sayılı Kanun m. 9 ve 6360 sayılı Kanun değişiklikleri uyarınca yeni mahalle kurulması için aranan asgari nüfus şartı ile karar mercii nedir?',
        [
          'Asgari nüfus şartı yoktur; her sokak ayrı mahalle olabilir.',
          'Nüfus en az 2.000 olmalı ve büyükşehir belediye meclisi tek başına karar vermelidir.',
          'İlçe kaymakamının teklifi ve valinin kararıyla nüfus şartı olmadan kurulur.',
          'En az 1.000 nüfus şartı ile İçişleri Bakanlığı kararı gerekir.',
          '5393 m. 9’a 6360 m. 18 (ve sonraki düzenlemelerle) getirilen hüküm uyarınca belediye sınırları içinde nüfusu **500’ün altında mahalle kurulamaz**; mahalle kurulması, kaldırılması veya birleştirilmesi **belediye meclisinin kararı ve kaymakamın görüşü üzerine valinin onayı** ile olur.'
        ],
        4,
        '5393 sayılı Kanun m. 9’a 6360 sayılı Kanun (ilgili maddesi) ile eklenen fıkra uyarınca **"Belediye sınırları içinde nüfusu 500’ün altında mahalle kurulamaz."** Mahalle kurulması, kaldırılması, birleştirilmesi ve ad/sınır değişiklikleri ise belediye meclisinin kararı, kaymakamın görüşü üzerine valinin onayıyla gerçekleşir.',
        '6360 s. K. m. 18; 5393 s. K. m. 9'
      ),
      q(
        13,
        19,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 7 ile değiştirilen 5216 m. 7 çerçevesinde büyükşehir belediyesinin **kentsel dönüşüm ve gelişim alanı** ilan etme yetkisi ile ilçe belediyesinin bu yetkiyi kullanabilme şartı 5393 m. 73 kapsamında tartışılmaktadır.\n\n5393 sayılı Kanun m. 73 ve 5216 m. 7 uyarınca büyükşehir belediyesi sınırları içindeki bir **ilçe belediyesinin** kendi sınırlarında kentsel dönüşüm ve gelişim projesi alanı ilan edebilmesi için gerekli prosedür nedir?',
        [
          'Büyükşehir belediye sınırları içinde kentsel dönüşüm ve gelişim projesi alanı ilan etme yetkisi ilçe belediyesinin talebi ve **büyükşehir belediye meclisinin kararıyla** (ve büyükşehir belediye meclisinin kabulü şartıyla, Çevre Şehircilik ve İklim Değişikliği Bakanlığı/Cumhurbaşkanı kararı süreçleri saklı kalmak üzere büyükşehir meclisinin onayı alınarak) kullanılabilir; ilçe meclisi tek başına BŞB’den bağımsız alan ilan edemez.',
          'İlçe belediye meclisi tek başına salt çoğunlukla karar alır ve büyükşehire sormaz.',
          'Büyükşehir belediyelerinde kentsel dönüşüm yalnızca YİKOB tarafından yapılır.',
          'Sadece köyden mahalleye dönüşen yerlerde ilçe belediyesi serbestçe dönüşüm ilan edebilir.',
          'Bu yetki 6360 sayılı Kanunla tamamen ilçe belediyelerine devredilmiştir.'
        ],
        0,
        '5393 sayılı Kanunun 73. maddesi uyarınca büyükşehir belediyesi ve mücavir alan sınırları içinde kentsel dönüşüm ve gelişim projesi alanı ilan etmeye büyükşehir belediye meclisi yetkilidir; ilçe belediyeleri ise büyükşehir belediye meclisince uygun görülmesi hâlinde kendi sınırlarında bu projeleri uygulayabilirler.',
        '5393 s. K. m. 73; 5216 s. K. m. 7'
      ),
      q(
        13,
        20,
        'Orta',
        '6360 sayılı Kanun m. 10–13 ile 5216 sayılı Kanun m. 12 ve m. 14 çerçevesinde büyükşehir belediye meclisinin çalışma usulüne ilişkin olarak aşağıdakilerden hangisi doğrudur?',
        [
          'Büyükşehir belediye meclisi yılda yalnız iki kez toplanır.',
          'Büyükşehir belediye başkanı meclis kararlarının tamamını kesin olarak veto edip tamamen iptal edebilir.',
          'Büyükşehir belediye meclisi her ayın ikinci haftası toplanır; büyükşehir belediye başkanı hukuka aykırı gördüğü meclis kararlarını gerekçesini belirterek 7 gün içinde yeniden görüşülmek üzere meclise iade edebilir (üye tam sayısının salt çoğunluğuyla ısrar edilirse kesinleşir; başkan valiye değil idari yargıya başvurabilir).',
          'Büyükşehir belediye meclisi üyeleri yalnızca büyükşehir belediye başkanının çağrısıyla yılda bir toplanır.',
          'İlçe belediye başkanları büyükşehir belediye meclisinde oy kullanamaz, yalnız gözlemci olarak katılır.'
        ],
        2,
        '5216 sayılı Kanun m. 13–14 uyarınca büyükşehir belediye meclisi her ayın ikinci haftasında önceden belirlediği günde olağan olarak toplanır (ilçe meclisleri ise her ayın ilk haftasında toplanır). Başkan hukuka aykırı gördüğü kararları 7 gün içinde iade edebilir; üye tam sayısının salt çoğunluğuyla ısrar edilirse karar kesinleşir ve başkan idari yargıya (10 gün içinde) başvurabilir.',
        '5216 s. K. m. 12–14'
      )
    ]
  },
  {
    id: 'kanun-6360-test-14',
    testNumber: 14,
    title: 'Test 14 · Geçici Muafiyetler, Su Tarifesi ve Kırsal Mahalle Rejimi',
    articleRange: 'Geçici m. 1/15–29 & 5216 Ek m. 3',
    focusSummary:
      'Köyden mahalleye dönüşen yerlerde emlak vergisi, 2464 sayılı Belediye Gelirleri Kanunu harç-katılım payı muafiyetleri ve %25 su tarifesi rejimi, beldeden mahalleye dönüşenlerin farklılığı, 7254 sayılı Kanunla getirilen 5216 Ek m. 3 Kırsal Mahalle ve Kırsal Yerleşik Alan statüsü, karar mercii ile kalıcı vergi/harç/su indirimleri.',
    durationMinutes: 25,
    questions: [
      q(
        14,
        1,
        'İleri',
        'Olay: 6360 sayılı Kanun ile tüzel kişiliği kaldırılarak bağlı olduğu ilçenin mahallesine dönüştürülen eski bir köy olan (K) Mahallesi ile aynı ilçede belde belediyesi iken tüzel kişiliği kaldırılarak mahalle yapılan eski (L) Beldesi sakinleri, "emlak vergisi ve 2464 sayılı Belediye Gelirleri Kanunu kapsamındaki vergi-harç muafiyetlerinden" yararlanıp yararlanamayacaklarını belediyeye sormuşlardır.\n\n6360 sayılı Kanun Geçici m. 1/15 hükmü açısından (K) ve (L) mahallelerinin geçici muafiyet durumu hakkında hangisi doğrudur?',
        [
          'Her ikisi de mahalle statüsüne geçtiği için geçici muafiyetlerin tamamından eşit şekilde yararlanır.',
          'Ne (K) ne de (L) mahallesi geçici muafiyetlerden yararlanamaz.',
          'Yalnızca (L) Beldesi belediye geleneğine sahip olduğu için emlak vergisinden muaf tutulur.',
          '6360 Geçici m. 1/15 kapsamındaki geçici muafiyetler (emlak vergisi, 2464 s. Kanun vergi/harç/katılım payı muafiyeti ve en düşük su tarifesinin %25’i kuralı) yalnızca tüzel kişiliği kaldırılan **köylerden** mahalleye dönüşen (K) için öngörülmüş olup belde belediyesinden mahalleye dönüşen (L) bu geçici fıkra kapsamına alınmamıştır.',
          'Muafiyet yalnız orman köylerine tanınmıştır, diğer köylere tanınmamıştır.'
        ],
        3,
        '6360 sayılı Kanun Geçici m. 1/15 metni açıkça **"Bu Kanuna göre tüzel kişiliği kaldırılan köylerde..."** ifadesiyle başlamaktadır. Dolayısıyla Kanundaki başlangıç geçici muafiyet ve %25 su tarifesi indirimi köyden mahalleye dönüşen yerlere tanınmıştır; beldeden mahalleye dönüşenler bu fıkradan yararlanamamıştır (daha sonra 2020 tarihli 5216 Ek m. 3 "Kırsal Mahalle" düzenlemesi her ikisine de başvurma imkânı açmıştır).',
        '6360 s. K. Geçici m. 1/15; 5216 s. K. Ek m. 3'
      ),
      q(
        14,
        2,
        'İleri',
        'Olay: 6360 sayılı Kanunla tüzel kişiliği kaldırılıp mahalle hâline gelen (Y) köyünde yaşayan bir vatandaş, evine gelen su faturasının şehir merkezindeki konutlarla aynı metreküp tarifesinden (100 TL/birim) faturalandırıldığını görmüştür. Oysa büyükşehir belediyesinin diğer konutlar için uyguladığı **en düşük su tarifesi** 40 TL/birimdir.\n\n6360 sayılı Kanun Geçici m. 1/15 (ve aynı oranı koruyan 5216 Ek m. 3 konut kuralı) uyarınca (Y) mahallesinde konut içme ve kullanma suyundan alınabilecek azami ücret tarifesi ne kadardır?',
        [
          'Şehir merkeziyle aynı şekilde 100 TL/birim alınabilir.',
          'İçme ve kullanma suları için alınacak ücret **en düşük tarifenin %25’ini geçmeyecek şekilde** (yani 40 TL’nin %25’i olan en fazla 10 TL/birim olarak) belirlenmek zorundadır.',
          'En düşük tarifenin %50’sini (20 TL/birim) geçmeyecek şekilde belirlenir.',
          'Köyden mahalleye dönüşen yerlerde içme suyu tamamen ücretsizdir.',
          'Tarımsal sulama tarifesinin iki katı uygulanır.'
        ],
        1,
        '6360 sayılı Kanun Geçici m. 1/15 (ve 5216 Ek m. 3’teki konutlar için düzenleme) uyarınca köyden mahalleye dönüşen yerlerde (ve kırsal mahallelerde konutlarda) içme ve kullanma suları için alınacak ücret, belirlenmiş olan **en düşük tarifenin %25’ini geçmeyecek** şekilde tespit edilir.',
        '6360 s. K. Geçici m. 1/15; 5216 s. K. Ek m. 3'
      ),
      q(
        14,
        3,
        'İleri',
        'Olay: 2020 yılında çıkarılan 7254 sayılı Kanunla 5216 sayılı Büyükşehir Belediyesi Kanununa eklenen **Ek 3. madde** uyarınca "Kırsal Mahalle ve Kırsal Yerleşik Alan" statüsü ihdas edilmiştir. (B) Büyükşehir Belediyesine bağlı (K) ilçesindeki bir mahalle muhtarı, mahallelerinin "kırsal mahalle" olarak tespit edilmesini istemektedir.\n\n5216 sayılı Kanun Ek m. 3 uyarınca bir mahallenin **kırsal mahalle** veya **kırsal yerleşik alan** olarak belirlenmesi (veya bu statünün kaldırılması) hangi organların karar ve usulüyle gerçekleşir?',
        [
          'Muhtarın başvurusu üzerine ilçe kaymakamının onayıyla belirlenir.',
          'Vali tek başına il genelinde kırsal mahalleleri ilan eder.',
          'Çevre, Şehircilik ve İklim Değişikliği Bakanlığı genelgesiyle belirlenir.',
          'Yalnızca büyükşehir belediye başkanı kararıyla belirlenir.',
          'İlgili **ilçe belediye meclisinin kararı ve teklifi** üzerine **büyükşehir belediye meclisinin** (en geç doksan gün içinde) **kararı** ile kırsal mahalle veya kırsal yerleşik alan tespiti yapılır (ve aynı usulle kaldırılır).'
        ],
        4,
        '5216 sayılı Kanun Ek m. 3/1 uyarınca kırsal mahalle veya kırsal yerleşik alan tespiti, ilgili **ilçe belediye meclisinin kararı ve teklifi** üzerine teklifin büyükşehir belediye başkanlığına ulaştığı tarihten itibaren en geç **90 gün içinde büyükşehir belediye meclisince** alınacak kararla gerçekleşir. Statünün kaldırılması da aynı usule tabidir.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        14,
        4,
        'İleri',
        'Olay: 5216 sayılı Kanun Ek m. 3 kapsamında "kırsal mahalle" olarak tespit edilmiş olan (Z) Mahallesinde ikamet eden bir çiftçi ile aynı mahallede büyük bir özel soğuk hava deposu ve turistik otel işleten bir şirketin emlak vergisi yükümlülükleri incelenmektedir.\n\n5216 sayılı Kanun Ek m. 3’e göre kırsal mahallelerdeki taşınmazlar için öngörülen emlak vergisi muafiyeti ve indirimi nasıl uygulanır?',
        [
          'Gelir vergisinden muaf esnaf muaflığı veya basit usulde mükellef olanlar ile ziraî/mesken amaçlı kullanılan bina, arsa ve araziler **emlak vergisinden muaftır (%100 muafiyet)**; buna karşın ticari, sınai ve turistik faaliyetlerde kullanılan bina, arsa ve araziler için emlak vergisi **%50 indirimli** uygulanır.',
          'Kırsal mahalledeki oteller ve fabrikalar dâhil tüm taşınmazlar %100 emlak vergisinden muaftır.',
          'Meskenler %50 indirimli, ticari ve turistik tesisler tam oranlı vergi öder.',
          'Yalnızca tarım arazileri muaftır; konutların tamamı tam emlak vergisine tabidir.',
          'Emlak vergisi muafiyeti sadece 5 yıl geçerlidir, ardından sona erer.'
        ],
        0,
        '5216 sayılı Kanun Ek m. 3/4 uyarınca kırsal mahalle veya kırsal yerleşik alan olarak belirlenen yerlerde: Gelir vergisinden muaf esnaf ile basit usul mükellefler tarafından bizzat işyeri olarak kullanılan bina, arsa ve araziler ile **mesken amaçlı kullanılan binalar ve zirai istihsalde kullanılan bina, arsa ve araziler emlak vergisinden muaftır**. **Ticari, sınai ve turistik faaliyetlerde kullanılanlar** içinse emlak vergisi **%50 indirimli** uygulanır.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        14,
        5,
        'İleri',
        'Olay: Kırsal mahalle statüsü kazanmış olan (M) Mahallesinde iki farklı işlem yapılmaktadır:\n(I) Bir köylü ailesi kendi arsasına 2 katlı konut inşa etmek için belediyeye başvurmuş ve bina inşaat harcı ile imarla ilgili harçların tutarını sormuştur.\n(II) Aynı mahallede belediyenin yaptığı yol harcamalarına katılma payı ve diğer belediye vergi/harçları (2464 s. Kanun kapsamındaki diğer harç ve katılım payları) tahakkuk ettirilmiştir.\n\n5216 sayılı Kanun Ek m. 3 uyarınca (I) ve (II) numaralı kalemlerdeki muafiyet ve indirim oranları sırasıyla nasıldır?',
        [
          'Her ikisi de %50 indirimlidir.',
          'Her ikisi de %100 muaftır.',
          '2464 sayılı Belediye Gelirleri Kanunu uyarınca alınması gereken **bina inşaat harcı ile imarla ilgili harçlardan %100 muaf** tutulurken; aynı Kanun uyarınca alınması gereken **diğer vergi, harç ve harcamalara katılma payları %50 indirimli** olarak uygulanır.',
          'Bina inşaat harcı tam alınır; yol katılma payı %100 muaftır.',
          'Harçlar %25 indirimli, katılım payları tam alınır.'
        ],
        2,
        '5216 sayılı Kanun Ek m. 3 uyarınca kırsal mahalle ve kırsal yerleşik alanlarda: 2464 sayılı Belediye Gelirleri Kanunu uyarınca alınması gereken **bina inşaat harcı ile imarla ilgili harçlardan muafiyet (%100)** uygulanır; aynı Kanun uyarınca alınması gereken **diğer vergi, harç ve harcamalara katılma payları ise %50 indirimli** uygulanır.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        14,
        6,
        'İleri',
        'Olay: Kırsal mahalle statüsünde bulunan (A) Mahallesinde hem konutlarda hem de mahalledeki küçük bir mandıra/ticari işyerinde SKİ tarafından içme ve kullanma suyu kullanılmaktadır. SKİ tarifesinde işyerleri için belirlenen en düşük tarife 80 TL/m³, konutlar için belirlenen en düşük tarife 20 TL/m³’tür.\n\n5216 sayılı Kanun Ek m. 3’e göre kırsal mahallede **işyerleri** ile **konutlar** için uygulanabilecek azami su ücretleri sırasıyla kaçar TL/m³ olabilir?',
        [
          'İşyerleri en düşük işyeri tarifesinin %25’i (20 TL); konutlar en düşük konut tarifesinin %25’i (5 TL)',
          'İşyerleri tam tarife (80 TL); konutlar en düşük tarifeden %50 indirimli (10 TL)',
          'Hem işyerleri hem konutlar en düşük tarifenin %50’sini geçemez.',
          'İşyerleri için ücretsiz, konutlar için %25 oranında uygulanır.',
          'İçme ve kullanma suları için alınacak ücret **işyerleri için** belirlenmiş olan en düşük tarifenin **%50’sini** (40 TL/m³), **konutlar için** belirlenmiş olan en düşük tarifenin **%25’ini** (5 TL/m³) geçmeyecek şekilde belirlenir.'
        ],
        4,
        '5216 sayılı Kanun Ek m. 3 hükmüne göre kırsal mahallelerde içme ve kullanma suları için alınacak ücret; **işyerleri** için belirlenmiş olan en düşük tarifenin **%50’sini**, **konutlar** için ise belirlenmiş olan en düşük tarifenin **%25’ini** geçmeyecek şekilde tespit edilir.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        14,
        7,
        'İleri',
        'Olay: 6360 sayılı Kanun Geçici m. 1/14 (ve 3194 s. İmar Kanunu m. 27) çerçevesinde, köyden mahalleye dönüşen (D) Mahallesinin yerleşik alanı içinde yaşayan çiftçi (E), kendi ihtiyacı olan tek katlı evi ve ahırı için belediyeye başvurmuştur. Ancak belediye imar müdürlüğü kendisine yüksek maliyetli özel mimari proje ve tam yapı ruhsatı harcı şartı koşmuştur.\n\n6360 sayılı Kanun Geçici m. 1/14 ve 3194 s. K. m. 27 uyarınca köyden mahalleye dönüşen yerlerde yapı projeleri ve ruhsat kolaylıkları bakımından hangisi doğrudur?',
        [
          'Köyden mahalleye dönüşen yerlerde kendi ihtiyaçları için yapılacak konut, tarım ve hayvancılık amaçlı yapılarda yapı projeleri ilgili ilçe veya büyükşehir belediyesince (uygun **tip projeler** hâlinde) bedelsiz/kolaylaştırılmış olarak verilebilir, 3194 m. 27 köy yerleşik alan istisnaları ve Geçici m. 1 harç muafiyeti uygulanır.',
          'Mahalle statüsüne geçildiği için kırsaldaki ahır ve samanlık dahi şehir merkezindeki çok katlı plazalarla aynı harca ve tam ruhsat rejimine tabidir.',
          'Köyden mahalleye dönüşen yerlerde yeni ev ve ahır yapımı tamamen yasaklanmıştır.',
          'Yapı ruhsatı yalnızca YİKOB tarafından düzenlenir.',
          'Belediye yalnızca tarımsal yapıların %10’una proje desteği verebilir.'
        ],
        0,
        '6360 sayılı Kanun Geçici m. 1/14 ve 3194 sayılı İmar Kanunu m. 27 (ve 5216 Ek m. 3/3) uyarınca köyden mahalleye dönüşen/kırsal mahalle sayılan yerlerde belediyeler yörenin geleneksel, kültürel ve mimari özelliklerine uygun **tip projeler** hazırlar veya hazırlatır; ayrıca 3194 m. 27’nin köy yerleşik alanlarına tanıdığı ruhsat ve fenni mesuliyet kolaylıkları ile 2464 harç muafiyeti devam eder.',
        '6360 s. K. Geçici m. 1/14; 3194 s. K. m. 27; 5216 s. K. Ek m. 3'
      ),
      q(
        14,
        8,
        'İleri',
        'Olay: (P) Büyükşehir Belediyesine bağlı (S) ilçesinde bulunan ve 6360 öncesi belde belediyesi iken mahalleye dönüştürülen, ancak bugün şehir merkezine 45 km uzaklıkta olup nüfusunun %85’i hâlâ tarım ve hayvancılıkla geçinen (G) Mahallesi sakinleri, "kırsal mahalle" statüsü almak istemektedir.\n\n5216 sayılı Kanun Ek m. 3 uyarınca yalnızca köyden değil **beldeden** mahalleye dönüşen yerleşimler de kırsal mahalle olabilir mi ve tüm mahalle yerine mahallenin yalnızca bir kısmı için kırsal alan tespiti yapılabilir mi?',
        [
          'Beldeden mahalleye dönüşen yerler hiçbir surette kırsal mahalle olamaz.',
          'Bir mahallenin yalnızca bir bölümü kırsal sayılamaz; mutlaka mahallenin tamamı ilan edilmelidir.',
          '5216 Ek m. 3 gereğince hem köyden hem de **beldeden mahalleye dönüşen** ve sosyo-ekonomik/kırsal nitelikleri taşıyan yerler kırsal mahalle yapılabilir; ayrıca bir mahallede bütünü yerine yalnızca belirli bir kısım (kırsal nitelikli alan) için **"kırsal yerleşik alan"** tespiti de yapılabilir.',
          'Kırsal yerleşik alan yalnızca orman köylerinde uygulanır.',
          'Beldeden mahalleye dönüşen yerlerin kırsal mahalle olması için Bakanlık onayı şarttır.'
        ],
        2,
        '5216 sayılı Kanun Ek m. 3/1 uyarınca köyler veya belde belediyeleri iken mahalleye dönüşen ve büyükşehir belediyesi sınırları içinde bulunup sosyo-ekonomik durumu, şehir merkezine uzaklığı, mevcut yapılaşma durumu dikkate alınarak kırsal yerleşim özelliği taşıdığı tespit edilen mahalleler **kırsal mahalle** kabul edilir; ayrıca bu özellik mahallenin tamamı yerine bir kısmında görülüyorsa o kısım **kırsal yerleşik alan** olarak belirlenebilir.',
        '5216 s. K. Ek m. 3/1–2'
      ),
      q(
        14,
        9,
        'İleri',
        'Olay: 6360 sayılı Kanun Geçici m. 1/15 ile ilk kabulde 5 yıl olarak tanınan ve daha sonra kanunlarla 31/12/2022 tarihine kadar uzatılan geçici vergi-harç muafiyetleri süresi dolmak üzereyken, 2020 yılında **7254 sayılı Kanun** ile **5216 Ek m. 3** yürürlüğe konulmuştur. Ancak bazı illerdeki ilçe ve büyükşehir belediyeleri kırsal mahalle kararlarını henüz almamışken yeni yıl (2023) başlamıştır.\n\nBu geçiş sürecinde 6360 Geçici m. 1/15’in süreli yapısı ile 5216 Ek m. 3’ün sürekli yapısı arasındaki temel fark nedir?',
        [
          'Her ikisi de aynı şekilde 31/12/2022 tarihinde tamamen sona ermiştir.',
          '6360 Geçici m. 1/15 tüzel kişiliği kaldırılan köylerin tümüne kanunla doğrudan ancak **süreli** (geçici) muafiyet tanımışken; 5216 Ek m. 3 ile getirilen kırsal mahalle rejimi **süre sınırı olmayan kalıcı** bir statüdür, fakat kendiliğinden değil ilçe belediye meclisinin teklifi ve büyükşehir belediye meclisinin kararıyla (ve statü devam ettiği sürece) uygulanır.',
          '5216 Ek m. 3 de yalnız 5 yıl süreyle geçerlidir.',
          '6360 Geçici m. 1/15 kalıcıydı; 5216 Ek m. 3 bunu 5 yılla sınırlandırdı.',
          'Kırsal mahalle kararı yalnız ilk genel seçime kadar geçerlidir.'
        ],
        1,
        '6360 Geçici m. 1/15 (önce 5 yıl, sonra 2022 sonuna kadar uzatılan) geçici bir geçiş dönemi kalkanıydı. Buna karşılık 7254 sayılı Kanunla getirilen 5216 Ek m. 3 "kırsal mahalle / kırsal yerleşik alan" statüsü ise **süre sınırlaması olmaksızın** (belediye meclisleri tarafından kaldırılıncaya kadar) devam eden **kalıcı** bir kırsal mali ve imar rejimi oluşturmuştur.',
        '6360 s. K. Geçici m. 1/15; 5216 s. K. Ek m. 3'
      ),
      q(
        14,
        10,
        'İleri',
        'Olay: (R) Büyükşehir Belediyesine bağlı (T) ilçesinde yeni bir mahalle kırsal mahalle statüsü almıştır. Mahalle sınırları içinde 6360 sayılı Kanun öncesinde köy tüzel kişiliğine ait olan ancak devir komisyonu kararıyla (T) ilçe belediyesine devredilmiş bulunan mera, yaylak ve kışlak taşınmazlarının durumu sorgulanmaktadır.\n\n6360 sayılı Kanun Geçici m. 1/8 ve 4342 sayılı Mera Kanunu uyarınca mahalleye dönüşen eski köylerdeki mera, yaylak ve kışlaklardan yararlanma hakkı hakkında hangisi doğrudur?',
        [
          'Köy tüzel kişiliği kalktığı için meralar doğrudan belediye arsasına dönüştürülüp imara açılır.',
          'Meraların kullanım hakkı sadece o ildeki büyükşehir merkez ilçesi sakinlerine devredilir.',
          'Meralar YİKOB tarafından özel şahıslara satılır.',
          'Tüzel kişiliği kaldırılan köy ve beldelerin 4342 sayılı Mera Kanunu kapsamındaki mera, yaylak ve kışlaklardan **yararlanma hakları**, bu mahallede ikamet eden halk (mahalle sakinleri) yönünden eski köy sınırları itibarıyla aynen devam eder ve belediye meraları tahsis amacı dışında kullanamaz.',
          'Mera gelirlerinin tamamı devlet hazinesine kalır, hayvancılık yasaklanır.'
        ],
        3,
        '6360 sayılı Kanun Geçici m. 1/8 ve 4342 sayılı Mera Kanunu hükümleri gereğince tüzel kişiliği kaldırılarak mahalleye dönüşen köylerde ve beldelerde yaşayan vatandaşların mera, yaylak ve kışlaklardan yararlanma hakları aynen korunur; bu taşınmazların belediyeye devri onları imar arsasına veya serbest ticari mülke dönüştürmez.',
        '6360 s. K. Geçici m. 1/8; 4342 s. K.'
      ),
      q(
        14,
        11,
        'İleri',
        'Olay: 6360 sayılı Kanunun **Geçici 2. maddesi** ile 6360’tan önceki eski 16 büyükşehir belediyesindeki (örneğin İstanbul ve Kocaeli’de daha önce 5216/5747 ile mahalleye dönüşen veya 6360’la sınır genişlemesine giren eski 14 büyükşehirdeki) köylerin muafiyet eşitliği düzenlenmiştir.\n\n6360 sayılı Kanun Geçici m. 2’nin temel amacı ve içeriği nedir?',
        [
          '6360 öncesi dönemde orman köyü olup büyükşehir sınırlarına dâhil edilerek mahalleye dönüşmüş veya eski büyükşehirlerde mahalleye dönüşen köyler bakımından da Geçici m. 1’deki (emlak vergisi, harç, su indirimi ve kırsal imar hakları gibi) koruyucu hükümlerden yararlanmada eşitlik sağlamak (belirli tarihler arası mahalleye dönüşmüş köylere muafiyet teşmil etmek)',
          'Eski 16 büyükşehir belediyesinin tamamının isimlerini değiştirmek',
          'İstanbul ve Kocaeli’deki tüm mahalleleri tekrar köye dönüştürmek',
          'Yalnız yeni 13 büyükşehirde vergi indirimi yapıp eski 16 büyükşehri tamamen hariç tutmak',
          'Eski 16 büyükşehrin il özel idarelerini yeniden kurmak'
        ],
        0,
        '6360 sayılı Kanun Geçici m. 2 ile daha önce (ör. 5216 ve 5747 s. Kanunlarla) büyükşehir sınırlarına alınarak mahalleye dönüştürülmüş olan veya 6360 ile kapsamına giren orman/kırsal köyler ile yeni dönüşen köyler arasında Geçici m. 1’deki bazı vergi, su, orman hakkı ve kırsal hükümler açısından paralellik ve uygulama uyumu sağlanmıştır.',
        '6360 s. K. Geçici m. 2'
      ),
      q(
        14,
        12,
        'İleri',
        'Olay: (K) Büyükşehir Belediyesi sınırları içindeki (M) ilçesi belediye meclisi, kendisine bağlı (Y) Mahallesinin "kırsal mahalle" olarak tespit edilmesi yönünde karar alıp teklifi 1 Haziran tarihinde Büyükşehir Belediye Başkanlığına göndermiştir. Büyükşehir Belediye Meclisi konuyu gündemine almış, ancak Eylül ayı sonuna kadar (yaklaşık 120 gün geçmesine rağmen) olumlu ya da olumsuz hiçbir karar almamıştır.\n\n5216 sayılı Kanun Ek m. 3 uyarınca büyükşehir belediye meclisinin teklifi karara bağlama süresi kaç gündür?',
        [
          '30 gün',
          '60 gün',
          'En geç **90 gün** içinde büyükşehir belediye meclisi teklifi aynen veya değiştirerek karara bağlamak zorundadır (reddetme veya onaylama yetkisi meclistedir; sürenin aşılması idari yargı/denetim ihtilafına yol açar).',
          '180 gün',
          'Kanunda herhangi bir süre öngörülmemiştir.'
        ],
        2,
        '5216 sayılı Kanun Ek m. 3’e göre ilçe belediye meclisinin kırsal mahalle/yerleşik alan kararı ve teklifi büyükşehir belediye başkanlığına ulaştığı tarihten itibaren **en geç doksan gün** içinde büyükşehir belediye meclisinde görüşülüp karara bağlanır.',
        '5216 s. K. Ek m. 3/1'
      ),
      q(
        14,
        13,
        'İleri',
        'Olay: (N) ilçesinde kırsal mahalle statüsü alan (A) Mahallesinde ikamet eden bir esnaf, vergi dairesince "basit usulde" vergilendirilmekte olup mahalle meydanındaki kendine ait tek katlı dükkânda nalburiye işletmektedir. Aynı sokakta başka bir vatandaş ise gerçek usulde vergi mükellefi olarak büyük bir zincir market şubesi işletmektedir.\n\n5216 sayılı Kanun Ek m. 3 uyarınca bu iki işyerinin **emlak vergisi** bakımından tabi olduğu rejim aşağıdakilerden hangisidir?',
        [
          'Her ikisi de kırsal mahallede olduğu için emlak vergisinden %100 muaftır.',
          'Her ikisi de ticari işletme olduğu için emlak vergisini %100 tam öder.',
          'Basit usul mükellef %50 indirimli öder, gerçek usul market ise %100 tam öder.',
          'Basit usulde mükellef olup bizzat işyeri olarak kullanılan nalbur dükkânı emlak vergisinden **muaftır (%100 muaf)**; gerçek usulde ticari faaliyette bulunan market binası ise ticari faaliyet kapsamında kaldığı için emlak vergisini **%50 indirimli** öder.',
          'Nalbur dükkânı tam öder, market ise %50 indirimli öder.'
        ],
        3,
        '5216 Ek m. 3/4 çok net bir ayrım yapar: Gelir vergisinden muaf esnaf muaflığından yararlananlar ile **basit usulde vergilendirilenler** tarafından bizzat işyeri olarak kullanılan bina, arsa ve araziler emlak vergisinden **tamamen muaftır**; gerçek usulde ticari, sınai ve turistik faaliyetlerde kullanılan bina, arsa ve araziler için ise emlak vergisi **%50 indirimli** uygulanır.',
        '5216 s. K. Ek m. 3/4'
      ),
      q(
        14,
        14,
        'İleri',
        'Olay: (H) Büyükşehir Belediye Meclisi, 2021 yılında kırsal mahalle statüsü verdiği (C) Mahallesinin, aradan geçen 5 yıl içinde çevresindeki sanayi ve toplu konut projeleri nedeniyle tamamen kentleştiğini, tarımsal faaliyetin kalmadığını ve şehirle bütünleştiğini tespit etmiştir.\n\n5216 sayılı Kanun Ek m. 3 uyarınca (C) Mahallesinin **kırsal mahalle statüsünün kaldırılması** nasıl mümkündür?',
        [
          'Kırsal mahalle statüsü kazanıldıktan sonra bir daha hiçbir organ tarafından kaldırılamaz.',
          'Büyükşehir belediye başkanı tek taraflı idari onayla statüyü kaldırır.',
          'Mahalle sakinlerinin referandum yapması şarttır.',
          'Valilik Çevre Müdürlüğü kararıyla statü düşürülür.',
          'Statü verilişindeki usulde olduğu gibi, ilgili **ilçe belediye meclisinin kararı ve teklifi üzerine büyükşehir belediye meclisi kararıyla** (veya Ek m. 3’teki usul çerçevesinde BŞB/ilçe karar süreciyle) kırsal mahalle veya kırsal yerleşik alan statüsü kaldırılabilir; statünün kaldırılmasını izleyen **bütçe yılı başından itibaren** muafiyet ve indirimler sona erer.'
        ],
        4,
        '5216 sayılı Kanun Ek m. 3 uyarınca kırsal mahalle veya kırsal yerleşik alan statüsü verilmesiyle aynı usule (ilçe meclisi teklifi + BŞB meclisi kararı) göre kaldırılabilir. Vergi/harç muafiyet ve indirimleri ise yıllık mali sistem gereği kararın alındığı yılı takip eden **bütçe yılı başından** itibaren yürürlük kazanır veya sona erer.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        14,
        15,
        'Orta',
        '5216 sayılı Kanun Ek m. 3 ile getirilen Kırsal Mahalle ve Kırsal Yerleşik Alan statüsüne göre kırsal mahallelerdeki konut, tarım ve sanayi dışı taşınmazlarda **ticari, sınai ve turistik faaliyetlerde kullanılan bina, arsa ve araziler** için uygulanan emlak vergisi indirimi oranı kaçtır?',
        [
          '%25 indirimli',
          '%50 indirimli',
          '%75 indirimli',
          '%100 muaf',
          'İndirim uygulanmaz, %100 tam alınır.'
        ],
        1,
        '5216 sayılı Kanun Ek m. 3/4 uyarınca kırsal mahalle veya kırsal yerleşik alanlarda meskenler, ziraî alanlar ve basit usul/esnaf muaflığı işyerleri emlak vergisinden tamamen muaf iken; **ticari, sınai ve turistik faaliyetlerde kullanılan bina, arsa ve araziler için emlak vergisi %50 indirimli** uygulanır.',
        '5216 s. K. Ek m. 3/4'
      ),
      q(
        14,
        16,
        'İleri',
        'Olay: (L) Büyükşehir Belediyesinde büyükşehir meclisi bir mahalleyi kırsal mahalle ilan etmek istemektedir, ancak ilgili (T) ilçe belediye meclisi böyle bir teklif kararı almamıştır. Büyükşehir belediye başkanı meclis gündemine doğrudan teklif sunarak (T) ilçesindeki mahalleyi re’sen kırsal mahalle ilan ettirmiştir.\n\n5216 sayılı Kanun Ek m. 3 uyarınca ilçe belediye meclisinin teklifi olmaksızın büyükşehir belediye meclisinin doğrudan aldığı kırsal mahalle kararının hukuki durumu nedir?',
        [
          'Büyükşehir meclisi ilçenin üst organı olduğu için her zaman re’sen karar alabilir.',
          'Vali onaylarsa karar geçerli hâle gelir.',
          '5216 Ek m. 3’e göre süreç **"ilçe belediye meclisinin kararı ve teklifi üzerine büyükşehir belediye meclisi kararı"** şeklinde iki aşamalı ve bağlı yetki/usul şartına tabi kılındığından, ilçe meclisi teklifi olmadan BŞB meclisinin doğrudan aldığı karar yetki/şekil yönünden hukuka aykırıdır.',
          'Muhtarlık teklif etmişse ilçe meclisine gerek kalmaz.',
          'Bu karar yalnız konut suyu tarifesi bakımından geçerlidir.'
        ],
        2,
        '5216 sayılı Kanun Ek m. 3 açıkça kırsal mahalle ve kırsal yerleşik alan statüsünün **ilgili ilçe belediye meclisinin kararı ve teklifi üzerine** büyükşehir belediye meclisi kararıyla belirleneceğini düzenlemiştir. Dolayısıyla ilçe belediye meclisinin ön kararı ve teklifi bulunmadan büyükşehir belediye meclisi tek taraflı/re’sen bir mahalleyi kırsal mahalle ilan edemez.',
        '5216 s. K. Ek m. 3/1'
      ),
      q(
        14,
        17,
        'İleri',
        'Olay: Kırsal mahalle ilan edilen bir bölgede ikamet eden (V), belediyeye ödenmesi gereken **çevre temizlik vergisi (ÇTV)** ile **ilan ve reklam vergisi** yönünden 5216 Ek m. 3 kapsamındaki haklarını araştırmaktadır. (Bu kalemler 2464 sayılı Belediye Gelirleri Kanununda yer almaktadır ve bina inşaat/imar harçları dışındaki kalemlerdir.)\n\n5216 sayılı Kanun Ek m. 3 uyarınca 2464 sayılı Kanundaki bu diğer vergi ve harçlar kırsal mahallede nasıl tahsil edilir?',
        [
          'Tamamı %100 muaftır.',
          'Sadece konut ÇTV’si alınmaz, diğerleri tam alınır.',
          'Hiçbir indirim uygulanmaz, şehir merkeziyle aynı tahsil edilir.',
          '%25 indirimli uygulanır.',
          '2464 sayılı Kanun uyarınca alınması gereken bina inşaat harcı ile imarla ilgili harçlar tamamen muaf; ÇTV ile ilan ve reklam vergisi gibi **diğer vergi, harç ve harcamalara katılma payları ise %50 indirimli** olarak uygulanır.'
        ],
        4,
        '5216 Ek m. 3/4 uyarınca 2464 sayılı Belediye Gelirleri Kanununa tabi kalemler ikiye ayrılır: (1) Bina inşaat harcı ile imarla ilgili harçlar -> **%100 muaf**; (2) Diğer vergi (ör. ilan reklam, ÇTV vb.), harç ve harcamalara katılma payları -> **%50 indirimli**.',
        '5216 s. K. Ek m. 3/4; 2464 s. K.'
      ),
      q(
        14,
        18,
        'İleri',
        'Olay: Kırsal mahalle olarak tespit edilen (S) Mahallesinde büyükşehir belediyesi ile ilçe belediyesi arasındaki gelir dağılımı ve mali kayıp tartışılmaktadır. Kırsal mahalle statüsü verilen yerde emlak vergisi, su tarifesi ve harç indirimleri nedeniyle ilçe belediyesinin tahsil ettiği öz gelirlerde azalma meydana gelmiştir.\n\n5216 sayılı Kanun Ek m. 3’e göre kırsal mahalle uygulaması nedeniyle **ilçe belediyesinin gelirlerinde oluşan azalma** ile ilgili mevzuatta nasıl bir düzenleme vardır?',
        [
          'İlçe belediyesinin gelir kaybının tamamı Hazine ve Maliye Bakanlığınca ilave nakdi destekle karşılanır.',
          'Kanun metninde kırsal mahalle muafiyet/indirimleri sebebiyle ilçe veya büyükşehir belediyesinin uğradığı öz gelir azalmasının Hazine tarafından ayrıca telafi edileceğine dair bir hüküm bulunmayıp karar ilçe belediyesinin kendi teklifi ve BŞB meclisinin onayı ile bu mali sonuçlar öngörülerek alınır (5216 Ek m. 3/son: bu yerlerde 6360 Geçici m. 1/15 ve Geçici m. 2’deki süreli hükümler de yerini Ek m. 3’e bırakır).',
          'Gelir kaybı diğer ilçelerin 5779 payından kesilerek buraya aktarılır.',
          'Büyükşehir belediyesi kaybın %100’ünü ilçe belediyesine nakden ödemek zorundadır.',
          'Gelir kaybını karşılamak için kırsal mahalle sakinlerinden köy salması tahsil edilir.'
        ],
        1,
        '5216 Ek m. 3 sisteminde ilçe belediyesinin muafiyetlerden kaynaklanan olası öz gelir kaybı nedeniyle Hazinece özel bir tazminat ödenmesi öngörülmemiştir; bu nedenle kırsal mahalle teklif etme yetkisi bizzat ilgili ilçe belediye meclisinin takdirine bırakılmıştır. Ayrıca Ek m. 3 uygulaması ile köyden mahalleye dönüşen yerlerde süreli muafiyetler (Geçici m. 1/15) yerine kalıcı çerçeve geçmiştir.',
        '5216 s. K. Ek m. 3'
      ),
      q(
        14,
        19,
        'İleri',
        'Olay: 6360 sayılı Kanun Geçici m. 1/15 ile köyden mahalleye dönüşen yerlerde geçici muafiyet döneminde uygulanmış olan bazı özel muafiyet istisnaları incelenmektedir. Örneğin, büyükşehirlerde köyden mahalleye dönüşen bir yerde yaşayan bir müteahhit, 6360 Geçici m. 1/15 kapsamındaki muafiyet döneminde büyük ölçekli bir **ticari AVM ve konut sitesi** inşa etmek için ruhsat harcı muafiyeti talep etmiştir.\n\n6360 Geçici m. 1/15, 2464 m. Ek 2 ve 5216 Ek m. 3 çerçevesinde büyükşehir kırsalında vergi/harç muafiyetlerinin uygulama mantığı açısından aşağıdakilerden hangisi doğrudur?',
        [
          'Kırsal mahallelerde yalnızca meskenler değil ticari AVM’ler de tüm vergilerden %100 muaftır.',
          'Ticari amaçlı yapılar her zaman konutlardan daha fazla muafiyet alır.',
          'Geçici m. 1/15 döneminde tüm muafiyetler 2 yıl sonunda kendiliğinden sona ermiştir.',
          '5216 Ek m. 3’te açıkça görüldüğü üzere kırsal mahalle rejiminde dahi ticari, sınai ve turistik faaliyetler tam muafiyet dışına çıkarılarak emlak vergisinde %50 indirimle sınırlandırılmış; 6360 Geçici m. 1/15 dönemindeki 2464/emlak vergisi muafiyetleri de kırsal yerleşim ve köy halkının korunması amacıyla düzenlenmiştir (kırsal mahallede ticari/sınai yapılar %100 muafiyet kapsamına sokulmaz).',
          'Müteahhitler muhtarlık izni alırsa AVM için hiç yapı ruhsatı almaz.'
        ],
        3,
        '7254 sayılı Kanunla getirilen 5216 Ek m. 3 düzenlemesi, önceki 6360 Geçici m. 1/15 sürecinde köyden mahalleye dönüşen alanlarda ticari/sınai yatırımların sınırsız vergi avantajı elde etmesi tartışmalarını netleştirerek ticari, sınai ve turistik taşınmazları %100 muafiyet kapsamından çıkarıp %50 indirim rejimine bağlamıştır.',
        '6360 s. K. Geçici m. 1/15; 5216 s. K. Ek m. 3'
      ),
      q(
        14,
        20,
        'Orta',
        '6360 sayılı Kanun Geçici m. 1/15 ve 5216 sayılı Kanun Ek m. 3 hükümleri birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?',
        [
          'Kırsal mahalle veya kırsal yerleşik alan statüsü belirlenirken ilçe belediyesinin teklifi, büyükşehir belediyesinin kararı gerekir ve bu yerlerdeki konutlarda içme suyu tarifesi en düşük konut tarifesinin %25’ini geçemez.',
          'Kırsal mahallelerde ticari ve sınai tesisler emlak vergisinden tamamen muaftır.',
          'Kırsal mahalle statüsü sadece 6360’la yeni kurulan 14 büyükşehirde uygulanır; eski 16 büyükşehirde uygulanmaz.',
          'Kırsal mahallelerde 2464 sayılı Kanun kapsamındaki diğer vergi ve harçlar %25 indirimli uygulanır.',
          'Kırsal mahallelerde büyükşehir belediyesinin imar yetkisi tamamen ortadan kalkar.'
        ],
        0,
        '5216 sayılı Kanun Ek m. 3 tüm **30 büyükşehir belediyesinde** (eski-yeni ayrımı olmadan) uygulanır. Karar usulü **ilçe belediye meclisi teklifi + büyükşehir belediye meclisi kararıdır**. Kırsal mahallede konutlar emlak vergisinden muaf, ticari/sınai binalar %50 indirimli, konut suyu en düşük tarifenin en fazla %25’i, işyeri suyu en fazla %50’sidir; 2464’teki bina inşaat ve imar harçları muaf, diğer vergi-harçlar ise %50 indirimlidir.',
        '5216 s. K. Ek m. 3; 6360 s. K. Geçici m. 1/15'
      )
    ]
  }
];
