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
) => qMahalliLaw('442', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_442_P19_20: AnayasaTestPack[] = [
  {
    id: 'kanun-442-test-19',
    testNumber: 19,
    title: 'Test 19 · 442–5393–5442–5355 Karşılaştırmalı Mahalli İdare Vakaları',
    articleRange: '442, 5393, 5442, 5355 s. K.',
    focusSummary:
      'Köy kurulması/kaldırılması, ad değiştirme ve bağlanma usullerinde 5442 ve 442 uyumu; köyün belediyeye katılması (5393 m. 8–11); köy ve ilçe/il idare kurulları; köy ile Köylere Hizmet Götürme Birliği (5355 m. 18) ilişkisi ve karşılaştırmalı organ/vesayet yetkileri.',
    durationMinutes: 25,
    questions: [
      q(
        19,
        1,
        'İleri',
        'Olay: Büyükşehir statüsünde olmayan (A) ilinin (B) ilçesine bağlı 420 nüfuslu bir mezra sakinleri, bağlı bulundukları (K) köyünden ayrılarak kendi başlarına bağımsız bir köy tüzel kişiliği kurmak için kaymakamlığa başvurmuştur. Kaymakamlık, köy kurma prosedürünü hem 442 sayılı Kanun hem de 5442 sayılı İl İdaresi Kanunu ışığında incelemektedir.\n\nYürürlükteki mevzuata göre yeni bir köy kurulması, bir köyün adının değiştirilmesi veya bir köyün başka bir ilçeye bağlanması işlemlerinde yetkili onay/karar usulü aşağıdakilerden hangisidir?',
        [
          'Yeni köy kurulmasına doğrudan ilçe kaymakamı karar verir ve köy derneği seçimiyle işlem kesinleşir.',
          'Köy kurulması mutlaka Türkiye Büyük Millet Meclisi tarafından çıkarılacak ayrı bir kanunu gerektirir.',
          '5442 sayılı Kanun m. 2 uyarınca bir yerin köy olarak kurulması, adının değiştirilmesi veya kaldırılması; ilgili yerel görüşler/idare kurulu değerlendirmesi ve Çevre, Şehircilik ve İklim Değişikliği / İçişleri Bakanlığı (yetkili bakanlık) tasvibi usulüyle gerçekleştirilir.',
          'Köy kurulması yalnızca İl Genel Meclisinin salt çoğunluk kararı ile yürürlüğe girer.',
          'Nüfusu 150’yi aşan her mezra muhtarın tek taraflı ilanı ile otomatik olarak köy tüzel kişiliği kazanır.'
        ],
        2,
        '442 sayılı Kanun köy nüfus sınırını (150–2.000) düzenlerken, mülki idare teşkilatında köy kurulması, kaldırılması, adlarının değiştirilmesi ve birleştirilmesi usulü esas itibarıyla 5442 sayılı İl İdaresi Kanunu m. 2/Ç çerçevesinde İçişleri Bakanlığının (ilgili idari kurulların ve ilgili bakanlıkların görüşü alınarak) tasvibi ile yürütülür; kanun gerektiren ilçe/il kurma usulünden ayrılır.',
        '442 s. Köy K. m. 1–3; 5442 s. İİK m. 2'
      ),
      q(
        19,
        2,
        'İleri',
        'Olay: (M) ilçesi sınırları içinde yer alan ve belediye sınırlarına mesafesi 4.000 metre olan (T) köyünün halkı, altyapı ve çöp toplama hizmetlerinden daha hızlı yararlanabilmek amacıyla (M) belediyesine "mahalle" olarak katılmak istemektedir.\n\n5393 sayılı Belediye Kanunu m. 8 ve 442 sayılı Köy Kanunu birlikte değerlendirildiğinde bir köyün kendi isteğiyle bir belediyeye katılma süreci nasıl işler?',
        [
          'Köy muhtarının yazılı dilekçesi ve belediye başkanının olumlu cevabı ile köy otomatik olarak mahalleye dönüşür.',
          'Köy halkı önce 100 gün süreyle ilçe belediyesine salma öder, ardından il genel meclisi köyü fesheder.',
          'Köyün belediyeye katılabilmesi için mutlaka Cumhurbaşkanı kararı gerekmeksizin kaymakamlık onayı yeterlidir.',
          '442 sayılı Kanun köyün belediyeye katılmasını kesin olarak yasaklamıştır; ancak 5.000 nüfusu aşarsa katılabilir.',
          '5393 m. 8 uyarınca mesafe (en fazla 5.000 m) ve seçimlik/plebisit usulü (köy seçmenlerinin yarıdan bir fazlasının müracaatı üzerine vali talebiyle oylama ve olumlu sonuçta belediye meclisi kararı ile valilik/bakanlık süreci) izlenir.'
        ],
        4,
        '5393 sayılı Belediye Kanunu m. 8’e göre mesafe şartı (belediye sınırına en fazla 5.000 metre uzaklık) sağlandığında, köy seçmenlerinin en az yarıdan bir fazlasının valiliğe başvurusu üzerine yapılan oylamada (plebisitte) olumlu karar çıkarsa dosya belediye meclisine gönderilir; belediye meclisinin uygun kararı ve mülki/idari onay süreciyle katılma tamamlanır.',
        '5393 s. Bel. K. m. 8; 442 s. Köy K. m. 1'
      ),
      q(
        19,
        3,
        'İleri',
        'Olay: (P) ilçesindeki köy yollarının asfaltlanması ve içme suyu şebekelerinin yenilenmesi için kurulan Köylere Hizmet Götürme Birliği (KHGB) meclisinde, bir üye köy muhtarı "Biz köy olarak 442 sayılı Kanun’a tabiyiz, birlik ihalelerini köy ihtiyar meclisi yapar" tezini savunmuştur.\n\n442 sayılı Köy Kanunu ile 5355 sayılı Mahalli İdare Birlikleri Kanunu m. 18 karşılaştırıldığında aşağıdakilerden hangisi doğrudur?',
        [
          'Köylere Hizmet Götürme Birliği tüm ihalelerini mutlaka 4734 sayılı Kamu İhale Kanunu’na göre yapmak zorundadır.',
          '5355 sayılı Kanun m. 18 uyarınca KHGB ayrı bir mahalli idare birliği tüzel kişiliğidir; köy muhtarları ve o ilçeden seçilen il genel meclisi üyeleri birlik meclisini oluşturur, ihaleler ise 4734’e tabi olmaksızın İçişleri Bakanlığınca çıkarılan özel yönetmeliğe göre birlik organlarınca yapılır.',
          'KHGB’nin başkanı her zaman köy muhtarları arasından gizli oyla seçilen en kıdemli muhtardır.',
          'Köyler kendi bütçeleri dışında hiçbir şekilde mahalli idare birliğine üye olamazlar.',
          'Köy ihtiyar meclisi kararı olmadan KHGB ilçe sınırlarındaki hiçbir köy yolunu asfaltlayamaz.'
        ],
        1,
        '5355 sayılı Kanun m. 18’e göre Köylere Hizmet Götürme Birlikleri ilçelerde kaymakamın (merkezde valinin) başkanlığında, il genel meclisi üyeleri ve köy muhtarlarından oluşan meclis ve 5 kişilik encümeniyle çalışan ayrı bir kamu tüzel kişiliğidir. Bu birlikler 4734 sayılı Kamu İhale Kanunu’na tabi olmayıp kendi özel ihale yönetmeliğine göre işlem yaparlar.',
        '5355 s. MİBK m. 18; 442 s. Köy K.'
      ),
      q(
        19,
        4,
        'İleri',
        'Olay: Büyükşehir olmayan bir ilde köy (442), belediye (5393) ve il özel idaresi (5302) organlarının seçilmiş veya doğal üyeleri üzerindeki idari vesayet ve görevden alma yetkileri karşılaştırmalı bir seminere konu edilmiştir.\n\nAşağıdaki eşleştirmelerden hangisi yürürlükteki kanuni rejime tamamen uygundur?',
        [
          'Köy muhtarının görevini yapmaması hâlinde yazılı ihtar sonrası ilçe/il idare kurulu kararıyla çıkarılması (442 m. 41); belediye başkanının görevine ilişkin suç dışı düşme hallerinde Danıştay kararı (5393 m. 44).',
          'Köy muhtarını Danıştay düşürür; belediye başkanını ise ilçe idare kurulu görevden alır.',
          'Hem köy ihtiyar meclisi hem de belediye meclisi kaymakamın yazılı ihtarıyla kendiliğinden feshedilir.',
          'İl genel meclisini feshetme yetkisi münhasıran ilçe kaymakamına, köy ihtiyar meclisini feshetme yetkisi ise Anayasa Mahkemesine aittir.',
          'Köy muhtarının kararları üzerinde hiçbir vesayet denetimi yoktur; belediye meclisinin bütün kararları kaymakamın kesin onayına bağlıdır.'
        ],
        0,
        '442 sayılı Kanun m. 41 uyarınca görevini savsaklayan köy muhtarı kaymakam/vali ihtarı sonrası ilçe/il idare kurulunca görevden çıkarılabilirken, 5393 m. 44–46 uyarınca belediye başkanının ve belediye meclisinin organlık/fesih süreçlerinde Danıştay yargısal yetki kullanır (m. 47 geçici uzaklaştırma hariç).',
        '442 s. Köy K. m. 41; 5393 s. Bel. K. m. 30, 44–47'
      ),
      q(
        19,
        5,
        'İleri',
        'Olay: 1.500 nüfuslu bir köy olan (Y), yerel halkın talebi ve gelişen yerleşim koşulları üzerine yeni bir belediye kurulması talebinde bulunmuştur. Aynı ilçedeki diğer bir yerleşim olan (Z) belde belediyesinin nüfusu ise son sayımda 1.750’ye düşmüştür.\n\n5393 sayılı Kanun m. 4 ve m. 11 (ve 6360 m. 1/3) çerçevesinde köy-belediye nüfus eşiği ve statü geçişi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Nüfusu 1.500 olan (Y) köyünde normal şartlarda doğrudan belediye kurulabilir.',
          'Nüfusu 2.000’in altına düşen (Z) beldesi hiçbir şekilde köye dönüştürülemez, ilelebet belediye kalır.',
          '(Y) köyü ile (Z) belediyesi nüfusa bakılmaksızın yalnızca köy ihtiyar meclisinin kararıyla birleşip büyükşehir olur.',
          '5393 m. 4’e göre yeni belediye kurulabilmesi için nüfusun en az 5.000 olması gerekir; buna karşılık mevcut beldelerden nüfusu 2.000’in altına düşenlerin tüzel kişiliği kaldırılarak köye dönüştürülmesi öngörülmüştür.',
          'Her iki yerleşimin de tüzel kişiliği yalnızca il genel meclisinin kararıyla silinir ve il özel idaresine bağlanır.'
        ],
        3,
        '5393 sayılı Belediye Kanunu m. 4’e göre yeni belediye kurulabilmesi için nüfusun 5.000 ve üzerinde olması şarttır (köy ve muhtelif yerlerin birleşmesi dâhil). Öte yandan 5393 m. 11 ve 6360 sayılı Kanun’un ilgili düzenlemeleri gereğince büyükşehir dışındaki illerde nüfusu 2.000’in altına düşen belediyelerin tüzel kişiliği kaldırılarak köye dönüştürülür.',
        '5393 s. Bel. K. m. 4, 11; 6360 s. K. m. 1/3'
      ),
      q(
        19,
        6,
        'İleri',
        'Olay: (R) köyünün sınırları içinde kalan bir alanda köy tüzel kişiliği bir su kuyusu açmak istemektedir; öte yandan aynı köy sınırlarındaki bir mezra yolunun yapım işi İl Özel İdaresi yatırım programındadır.\n\n442 sayılı Köy Kanunu ve 5302 sayılı İl Özel İdaresi Kanunu m. 6 uyarınca köyler ile il özel idaresi arasındaki görev paylaşımı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İl özel idaresi belediye sınırları dışındaki kırsal alanda yalnızca eğitim vergisi toplar, yol veya su yatırımı yapamaz.',
          'Büyükşehir olmayan illerde belediye sınırları dışındaki alanlarda il özel idaresi yol, su, kanalizasyon, imar ve tarım destekleme gibi yerel ortak hizmetleri yürütür; köy tüzel kişiliği de kendi köy işlerini yapar.',
          'Köy tüzel kişiliğinin bulunduğu hiçbir ilçede il özel idaresi hizmet götüremez.',
          'İl özel idaresi yalnızca büyükşehir belediyesi kurulan 30 ilde köy yollarını yapar.',
          'Köyün tüm imar ve yapı ruhsatı yetkileri il özel idaresine değil köy imamı ve köy korucusuna aittir.'
        ],
        1,
        'Büyükşehir olmayan 51 ilde belediye sınırları dışında kalan köylerde, 5302 sayılı İl Özel İdaresi Kanunu m. 6 uyarınca il özel idaresinin imar, yol, su, kanalizasyon, katı atık, çevre ve kırsal destekleme görevleri vardır; köy tüzel kişiliği de 442 sayılı Kanun’daki kendi mahalli işlerini (köy içi yol, temizlik, orta malları, içme suyu bakımı vb.) görür.',
        '5302 s. İÖİK m. 6; 442 s. Köy K. m. 13–14'
      ),
      q(
        19,
        7,
        'İleri',
        'Olay: 442 sayılı Kanun’daki "köy derneği" ile 5393 sayılı Kanun’daki "belediye meclisi" ve 5302 sayılı Kanun’daki "il genel meclisi" organları karar alma yapıları ve temsil nitelikleri bakımından karşılaştırılmaktadır.\n\nTürk yerel yönetimler hukukundaki bu üç yapıya ilişkin aşağıdaki karşılaştırmalardan hangisi doğrudur?',
        [
          'Belediye meclisi ve il genel meclisi temsilî demokrasi gereği halkın seçtiği üyelerden oluşan karar organları iken, köy derneği köydeki tüm seçmenlerin bizzat katıldığı doğrudan demokrasi örneği niteliğinde bir karar/seçim kuruludur.',
          'Üç organda da köy veya ildeki tüm seçmenler her toplantıya doğrudan katılıp oy kullanır.',
          'Köy derneği yalnızca 5 kişilik dar bir yürütme komitesi iken belediye meclisi doğrudan halk kurultayıdır.',
          'İl genel meclisinin başkanı il valisi, belediye meclisinin başkanı kaymakam, köy derneğinin başkanı ise köy öğretmenidir.',
          'Köy derneği siyasi parti gruplarından oluşur; il genel meclisinde ise siyasi parti adaylığı kesinlikle yasaktır.'
        ],
        0,
        'Türk yerel yönetimler sisteminde il genel meclisi ve belediye meclisi temsilî nitelikte seçilmiş kurullardır. Buna karşılık 442 sayılı Kanun m. 20’de düzenlenen köy derneği, köydeki seçmenlerin tamamının bir araya gelerek doğrudan karar aldığı ve seçim yaptığı doğrudan (yarı-doğrudan) demokrasi kurumudur.',
        '442 s. Köy K. m. 20; 5393 s. Bel. K. m. 17; 5302 s. İÖİK m. 9'
      ),
      q(
        19,
        8,
        'İleri',
        'Olay: (H) ilçesine bağlı (D) köyünün muhtarı, aynı ilçedeki Köylere Hizmet Götürme Birliği (KHGB) meclis üyesi olmasının yanı sıra 5355 sayılı Kanun m. 18 uyarınca birlik encümenine de seçilmiştir. Bir yıl görev yaptıktan sonra encümen üyeliğinin süresiz devam ettiğini iddia etmiştir.\n\n5355 sayılı Kanun m. 18 çerçevesinde KHGB encümeninin yapısı ve görev süresi hakkında hangisi doğrudur?',
        [
          'KHGB encümeni 5 yılda bir seçilir ve sadece köy muhtarlarından oluşur.',
          'KHGB encümenine muhtarlar seçilemez; yalnızca kaymakam ve daire amirleri katılır.',
          'KHGB encümeninin başkanı dönüşümlü olarak en genç muhtar olur.',
          'KHGB encümen üyeliği 5 yıl boyunca devam eder ve encümende 7 üye bulunur.',
          'KHGB encümeni birlik başkanının (ilçede kaymakam) başkanlığında, birlik meclisinin kendi üyeleri arasından bir yıl için seçeceği iki il genel meclisi üyesi ve iki köy muhtarından (toplam 5 üye) oluşur.'
        ],
        4,
        '5355 sayılı Mahalli İdare Birlikleri Kanunu m. 18 uyarınca Köylere Hizmet Götürme Birliği encümeni; birlik başkanının (ilçelerde kaymakam, merkez ilçede vali veya görevlendireceği vali yardımcısı) başkanlığında, birlik meclisince kendi üyeleri arasından "bir yıl" için gizli oyla seçilen 2 il genel meclisi üyesi ve 2 köy muhtarı olmak üzere toplam 5 üyeden oluşur.',
        '5355 s. MİBK m. 18; 442 s. Köy K.'
      ),
      q(
        19,
        9,
        'Orta',
        '442 sayılı Köy Kanunu, 5393 sayılı Belediye Kanunu ve 5302 sayılı İl Özel İdaresi Kanunu birlikte incelendiğinde, yerel yönetimlerin kendi adlarına "zorunlu çalışma / imece" benzeri doğrudan bedenî yükümlülük veya salma koyabilme yetkisi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Büyükşehir belediyeleri her yıl tüm şehir sakinlerine zorunlu bedenî imece yükümlülüğü koyar.',
          'İl özel idareleri yalnızca köy sakinlerinden değil il merkezindeki tüm esnaftan imece talep eder.',
          'Köylere özgü imece (bedenî katılım) ve salma 442 sayılı Köy Kanunu’nda düzenlenmiş geleneksel mahalli yöntemlerdir; belediye ve il özel idarelerinde salma/imece mekanizması uygulanmaz.',
          'Her üç idare de kendi halkına 2464 sayılı Kanun uyarınca zorunlu imece günü belirlemek zorundadır.',
          '442 sayılı Kanun’da salma ve imece yetkisi köy muhtarına değil belediye encümenine verilmiştir.'
        ],
        2,
        'İmece (köyün ortak işlerinin köylülerin el birliğiyle yapılması) ve salma (köy bütçe açığını köylülerin ödeme gücüne göre karşılaması) 442 sayılı Köy Kanunu’nun kırsal yerel yönetime özgü karakteristik araçlarıdır; belediyeler ve il özel idareleri vergi/pay, harç ve katkı paylarıyla finanse edilir.',
        '442 s. Köy K. m. 13, 15–19; 5393 s. Bel. K.; 5302 s. İÖİK'
      ),
      q(
        19,
        10,
        'İleri',
        'Olay: (K) köyü muhtarı hakkında "köy adına gelen yardımları usulsüz dağıttığı" iddiasıyla ceza soruşturması başlatılmak istenmiştir. Cumhuriyet savcısı, köy muhtarının görevinden doğan bu suçla ilgili nasıl bir izin usulü izleyeceğini değerlendirmektedir.\n\n4483 sayılı Memurlar ve Diğer Kamu Görevlilerinin Yargılanması Hakkında Kanun m. 3 uyarınca köy muhtarı hakkında görev sebebiyle işlediği suçlarda soruşturma izni vermeye yetkili merci aşağıdakilerden hangisidir?',
        [
          'Köy ihtiyar meclisi',
          'Köy derneği',
          'İl genel meclisi başkanı',
          'İlçelerde kaymakam, il merkezine bağlı köylerde vali',
          'Adalet Bakanı'
        ],
        3,
        '4483 sayılı Kanun m. 3 uyarınca ilçede görevli memurlar ve diğer kamu görevlileri ile köy muhtarları hakkında soruşturma izni vermeye yetkili merci ilçelerde kaymakam, merkez ilçede ve il düzeyinde (merkez köyler için) validir. İtiraz ise bölge idare mahkemesine yapılır.',
        '4483 s. K. m. 3; 442 s. Köy K.'
      ),
      q(
        19,
        11,
        'İleri',
        'Olay: (S) ilçesinde 442 sayılı Kanun kapsamındaki bir köyde muhtar ve ihtiyar meclisi seçimleri yapılmıştır. Seçimlerden 4 ay sonra muhtar hakkında YSK tarafından mazbata iptaline konu olmayan, tamamen görev sırasındaki ihmallerine dayalı bir idari soruşturma açılmıştır. Öte yandan ihtiyar meclisi seçilmiş üyelerinden biri seçilme yeterliliğini sonradan kaybetmiştir.\n\n2972 sayılı Kanun, 442 sayılı Kanun ve 5393 sayılı Kanun’daki organlık kaybı usulleri karşılaştırıldığında aşağıdakilerden hangisi doğrudur?',
        [
          'Görev ihmali hâlinde muhtar 442 m. 41 uyarınca kaymakam/vali ihtarı sonrası ilçe/il idare kurulu kararıyla çıkarılabilir; seçilme yeterliliğinin seçim öncesi veya sonrası kaybında ise 2972/298 ve ilgili mevzuat çerçevesinde seçim kurulları/idari süreç işler.',
          'Seçilme yeterliliğini kaybeden ihtiyar meclisi üyesi hiçbir karara gerek kalmadan dönem sonuna kadar görevde kalır.',
          'Muhtar hakkında 442 m. 41 uygulanabilmesi için mutlaka Yargıtay Ceza Dairesi onayı gerekir.',
          'Belediye meclisi üyelerinin düşürülmesinde ilçe idare kurulu yetkili iken köy muhtarını yalnızca Danıştay düşürür.',
          'Hem köy ihtiyar meclisi hem belediye meclisi üyelerinin seçilme yeterliliği kaybında köy derneği kesin karar verir.'
        ],
        0,
        'Seçilme yeterliliğine ilişkin itiraz ve tam kanunsuzluk hallerinde yetki Yüksek Seçim Kurulu / seçim kurullarına aitken, görev sırasında kanunda öngörülen görevi savsaklama halinde 442 m. 41 işletilir (ihtar + ilçe/il idare kurulu kararı). Belediye meclisi üyeliğinin devamsızlık vb. nedenle düşmesinde ise 5393 m. 29 uyarınca belediye meclisi ve Danıştay mekanizması uygulanır.',
        '442 s. Köy K. m. 41; 2972 s. K.; 5393 s. Bel. K. m. 29'
      ),
      q(
        19,
        12,
        'İleri',
        'Olay: (L) ilçesinde görev yapan yeni atanmış bir kaymakam; ilçedeki bir belde belediyesinin meclis kararını, bir köy muhtarının kararını ve ilçe sınırlarındaki Köylere Hizmet Götürme Birliği işlemlerini incelemektedir. Her üç birim üzerindeki hukuki denetim yetkisinin aynı olduğunu düşünerek hepsinde "kararı doğrudan bozma" işlemi yapmak istemektedir.\n\n5393, 442 ve 5355 sayılı Kanunlar çerçevesinde kaymakamın bu üç birim üzerindeki vesayet yetkisi karşılaştırıldığında hangisi doğrudur?',
        [
          'Kaymakam her üç birimin de bütün kararlarını doğrudan tek başına bozabilir.',
          'Kaymakam belediye meclisi kararını doğrudan iptal eder, köy kararını Danıştaya gönderir.',
          'Kaymakam 442 m. 40 uyarınca köy muhtarının köylü faydasına olmayan kararını bozabilir; ancak 5393 m. 23 gereği belediye meclisi kararlarının kaymakam tarafından tek taraflı bozulması mümkün olmayıp kaymakam belediye kararını iptal yetkisine sahip değildir (vali dahi idari yargıya dava açabilir); KHGB’de ise kaymakam doğrudan birlik başkanıdır.',
          'Kaymakam KHGB kararlarını ancak köy muhtarlarının izniyle bozabilir.',
          'Kaymakam yalnızca il özel idaresi genel sekreterinin talimatıyla belediye kararlarını iptal edebilir.'
        ],
        2,
        'Türk yerel yönetimler sisteminde vesayet dereceleri farklıdır: (1) Köyde kaymakam 442 m. 40 gereği köylü faydasına aykırı muhtar kararını bozabilir; (2) Belediyede 5393 m. 23 uyarınca kesinleşen meclis kararlarına karşı mülki idare amiri (kaymakam/vali değil yalnızca 5393’teki usul — vali veya ilgili merci olarak hukuka aykırılık hâlinde 10 gün içinde idari yargıya başvurma; karar kaymakamlığa bile değil mülki idare amirine gönderilir, tek taraflı bozma yetkisi yoktur); (3) KHGB’de ise kaymakam 5355 m. 18 gereği birliğin bizzat başkanıdır.',
        '442 s. Köy K. m. 40; 5393 s. Bel. K. m. 23; 5355 s. MİBK m. 18'
      ),
      q(
        19,
        13,
        'İleri',
        'Olay: 5393 sayılı Kanun m. 12 kapsamında bir köyün başka bir belde/ilçe belediyesiyle birleşmesi sonucunda köy tüzel kişiliği sona ermiş ve belediyenin yeni bir mahallesi kurulmuştur. Bu dönüşüm sonrasında eski köy muhtarının, ihtiyar meclisinin ve köy mallarının akıbeti sorulmaktadır.\n\n5393 sayılı Kanun ve 442 sayılı Kanun birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?',
        [
          'Köy mahalleye dönüşse bile köy korucusu ve köy derneği 442’deki tüm yetkileriyle sonsuza dek devam eder.',
          'Köyün tüm orta malları eski köy muhtarının özel mülkiyetine geçirilir.',
          'Eski köy ihtiyar meclisi doğrudan belediye encümeni üyeliğine atanır.',
          'Köy halkı mahalle olduktan sonra belediye vergileri yerine 10 yıl boyunca yalnızca imece ödemeye devam eder.',
          'Köyün tüzel kişiliği sona ererek mahalleye dönüşünce taşınır/taşınmaz malları (orta mallarının tahsis amaçları korunmak kaydıyla) ve hak/borçları katıldığı belediyeye geçer; köy ihtiyar meclisi mahalle ihtiyar heyetine/2972 kapsamındaki mahalle organı statüsüne evrilir ve köy bütçesi kalkar.'
        ],
        4,
        'Bir köy bir belediyeye katıldığında veya mahalleye dönüştüğünde 442 kapsamındaki köy tüzel kişiliği ile köy bütçesi/salma/imece yetkisi sona erer; köyün malvarlığı (mera gibi orta mallarının kamu tahsis vasfı saklı kalmak üzere) katıldığı belediyeye devredilir ve yerleşim artık mahalle muhtarlığı ve mahalle ihtiyar heyeti rejimiyle yönetilir.',
        '5393 s. Bel. K. m. 8–12; 442 s. Köy K.'
      ),
      q(
        19,
        14,
        'İleri',
        'Olay: (Z) ilinin merkez ilçesine bağlı bir köyde çıkan bulaşıcı hayvan hastalığı üzerine köy muhtarı 442 sayılı Kanun uyarınca bildirimde bulunmuş, ancak hastalığın kontrolü ve itlaf tedbirleri il genelindeki diğer köylere de sıçramıştır.\n\n442 sayılı Köy Kanunu, 5442 sayılı İl İdaresi Kanunu ve 5996 sayılı Kanun ışığında bu durumda acil mülki ve mahalli idare koordinasyonu nasıl işler?',
        [
          'Köy sınırları dışına çıkan salgın hastalıkları önleme yetkisi yalnızca köy korucularının ortak kurultayına aittir.',
          'Muhtar kendi köyünde ilk tedbir ve ihbar görevini yerine getirir; il genelindeki koordinasyon, karantina ve kolluk destek tedbirleri ise 5442 sayılı Kanun uyarınca Vali (ilçelerde Kaymakam) ve ilgili Tarım/Sağlık taşra birimleri eliyle yürütülür.',
          'Hastalık başka köylere geçtiği an her iki köyün muhtarlığı otomatik olarak iptal edilir.',
          'Tedbir kararlarını yalnızca İl Genel Meclisi olağanüstü oturumunda alabilir, Vali karışamaz.',
          'Bulaşıcı hayvan hastalıklarında tüm köy bütçeleri Hazineye devredilir ve karantina maliyeti muhtardan tahsil edilir.'
        ],
        1,
        '442 sayılı Kanun m. 35 ve devamı gereğince muhtar köyde bulaşıcı/salgın hastalık görüldüğünde derhal durumu hükümete (mülki amire) bildirmek ve ilk önlemleri almakla görevlidir. Ancak birden fazla köyü ilgilendiren genel sağlık/karantina tedbirleri 5442 sayılı Kanun çerçevesinde Vali/Kaymakam ve ilgili taşra teşkilatlarının yetki ve koordinasyonunda yürütülür.',
        '442 s. Köy K. m. 13, 35; 5442 s. İİK m. 11'
      ),
      q(
        19,
        15,
        'İleri',
        'Olay: (B) ilçesinin (V) köyü ile komşu (G) köyü ortaklaşa kendi imkânlarıyla iki köy arasındaki 3 km’lik sulama kanalını işletmek için "tüzel kişiliği haiz yeni bir birlik" kurmaya karar vermişler ve aralarında bir protokol imzalayarak ertesi gün ihaleye çıkmak istemişlerdir.\n\n5355 sayılı Mahalli İdare Birlikleri Kanunu ve 442 sayılı Kanun’a göre iki köyün kendi aralarındaki bu anlaşmayla yeni bir birlik tüzel kişiliği kurmaları mümkün müdür?',
        [
          'Evet; iki köy ihtiyar meclisinin ortak tutanağıyla anında yeni bir mahalli idare birliği tüzel kişiliği doğar.',
          'Evet; yalnızca ilçe kaymakamının sözlü onayı tüzel kişilik kazanmak için yeterlidir.',
          'Hayır; köyler hiçbir şart altında hiçbir birliğe ortak veya kurucu olamazlar.',
          'Hayır; iki köy aralarında geçici işbirliği/protokol yapabilse de 5355 sayılı Kanun m. 4 uyarınca ayrı kamu tüzel kişiliğine sahip bir mahalli idare birliği ancak birlik tüzüğünün üye meclislerince kabulü ve Cumhurbaşkanı izniyle kurulabilir.',
          'Evet; köy derneklerinin aynı gün yapacağı referandumla birlik otomatik kurulur.'
        ],
        3,
        'Anayasa m. 127/6 ve 5355 sayılı Mahalli İdare Birlikleri Kanunu m. 4 uyarınca mahalli idarelerin (il özel idaresi, belediye, köy) kendi aralarında birlik kurmaları Cumhurbaşkanının iznine tabidir. İki köyün yalnızca kendi aralarında protokol imzalaması ayrı bir kamu tüzel kişiliği yaratmaz.',
        'Anayasa m. 127/6; 5355 s. MİBK m. 4; 442 s. Köy K.'
      ),
      q(
        19,
        16,
        'Orta',
        '442 sayılı Köy Kanunu ve 5393 sayılı Belediye Kanunu karşılaştırıldığında, "bütçe yapma ve yürütme" yetkisi bakımından aşağıdakilerden hangisi doğru bir eşleştirmedir?',
        [
          'Köy bütçesini Kaymakam hazırlar İl Özel İdaresi onaylar; belediye bütçesini Vali hazırlar.',
          'Köylerin ayrı bütçesi yoktur; belediyelerin bütçesini ise Sayıştay hazırlar.',
          'Her iki idarede de bütçeyi doğrudan Hazine ve Maliye Bakanlığı taşra defterdarlığı kabul eder.',
          'Belediye bütçesi belediye derneğince; köy bütçesi ise ilçe seçim kurulunca onaylanır.',
          'Belediyede bütçeyi belediye başkanı hazırlar, encümen inceler ve belediye meclisi kabul eder; köyde ise ihtiyar meclisinin/muhtarın köy işleri ve salma/gelir planlaması 442 sayılı Kanun esasları ve mülki amir gözetimi içinde yürütülür.'
        ],
        4,
        '5393 sayılı Kanun m. 61–62 uyarınca belediye bütçesini başkan hazırlar, encümen görüş bildirir ve belediye meclisi kabul eder. Köy tüzel kişiliğinde ise 442 sayılı Kanun kapsamında köy gelir/gider dengesi ve salma kararları muhtar ve ihtiyar meclisince belirlenir ve kaymakam/vali gözetimine tabidir.',
        '442 s. Köy K. m. 16, 44; 5393 s. Bel. K. m. 61–62'
      ),
      q(
        19,
        17,
        'İleri',
        'Olay: (A) köyünün seçilmiş ihtiyar meclisi üyeleri ile köy muhtarı, köy sandığından yapılacak küçük bir köprü tamiri için harcama yapmak istemektedirler. Ancak 5018 sayılı Kamu Mali Yönetimi ve Kontrol Kanunu’ndaki karmaşık ihale ve harcama birimlerinin tamamının kendi köylerine birebir uygulanıp uygulanmayacağı konusunda tereddüde düşmüşlerdir.\n\n5018 sayılı Kanun ve 442 sayılı Kanun’un kapsamı dikkate alındığında aşağıdakilerden hangisi doğrudur?',
        [
          'Köyler 5018 sayılı Kanun’un I sayılı cetvelindeki merkezi genel bütçeli daireler arasında yer alır.',
          'Köyler tıpkı büyükşehir belediyeleri gibi iç kontrol ve stratejik plan kurulu kurmak zorundadır.',
          'Köyler mahalli idareler sınıfında yer alsalar da 5018 sayılı Kanun kapsamındaki "mahalli idare" tanımı pratikte bütçe büyüklüğü ve teşkilat yönünden belediyeler, il özel idareleri ve birlikler esas alınarak uygulanır; köyler kendi 442 sayılı Kanun mali usullerine tabidir.',
          'Köy muhtarları 5018 gereği Hazineye her ay elektronik bilanço ve üçer yıllık orta vadeli program sunmak zorundadır.',
          'Köy bütçeleri 5018 sayılı Kanunla tamamen kaldırılarak belediye sandıklarına bağlanmıştır.'
        ],
        2,
        '5018 sayılı Kanun m. 3’te mahalli idareler belediye, il özel idaresi ve bunların bağlı idareleri/birlikleri şeklinde tanımlanıp düzenlenmiştir; köyler teşkilat ve mali yapıları gereği 5018’in merkezi bütçe/stratejik planlama sisteminin dışında kalarak 442 sayılı Köy Kanunu’nun özel mali ve denetim rejimine tabi olmaya devam etmişlerdir.',
        '5018 s. KMYKK m. 3; 442 s. Köy K.'
      ),
      q(
        19,
        18,
        'İleri',
        'Olay: Bir büyükşehir belediyesinin bulunmadığı (D) ilinde, merkeze bağlı bir köyün içinden geçen il yolu üzerinde il özel idaresi çalışma yaparken köyün pınarını besleyen su borusunu kırmıştır. Köy muhtarı zararın tazmini için köy tüzel kişiliği adına dava açmak istemektedir.\n\nKamu tüzel kişiliği ve dava ehliyeti yönünden bu uyuşmazlıkta hangisi doğrudur?',
        [
          'Köy ayrı bir kamu tüzel kişisi olmadığından il özel idaresine karşı hiçbir yargı yoluna başvuramaz.',
          'Köy ayrı bir kamu tüzel kişiliğine sahip olduğu için il özel idaresinden bağımsız olarak hak ve borç edinebilir; uğranılan idari zarar sebebiyle köy tüzel kişiliği adına muhtarın temsil yetkisiyle idari yargıda tam yargı davası açılabilir.',
          'Köy muhtarı dava açmadan önce İl Özel İdaresi Genel Sekreterinden izin almak zorundadır.',
          'İki kamu tüzel kişisi arasındaki uyuşmazlıkta yalnızca Yüksek Seçim Kurulu hakemlik yapar.',
          'Bu zarar için köyün değil yalnızca köydeki her seçmenin tek tek Yargıtaya başvurması gerekir.'
        ],
        1,
        'Anayasa m. 127 ve 442 sayılı Kanun m. 7 gereğince köy de tıpkı il özel idaresi ve belediye gibi ayrı bir kamu tüzel kişiliğine sahiptir. Bu nedenle köyün malvarlığına veya tesislerine bir başka kamu idaresince verilen zarar sebebiyle muhtar köy tüzel kişiliğini temsilen yargı yoluna başvurabilir.',
        '442 s. Köy K. m. 7, 36; Anayasa m. 127'
      ),
      q(
        19,
        19,
        'İleri',
        'Olay: (F) ilçesine bağlı bir köyün sınırları içerisinde bulunan bir tarihî taş köprü ile köy konağı için koruma kararı alınmıştır. Öte yandan köy muhtarı, kendi köyündeki koruma ve yerel düzenlemeler için 5393 sayılı Belediye Kanunu m. 15/1-b’deki "belediye meclisinin yönetmelik/emir çıkarma yetkisine" kıyasen köy adına tüm ilçeyi bağlayıcı trafik ve ticaret yönetmeliği yayımlamıştır.\n\nNormlar hiyerarşisi ve 442–5393 karşılaştırması ışığında köy muhtarının çıkardığı bu yönetmeliğin hukuki durumu nedir?',
        [
          'Anayasa m. 124 uyarınca her köy muhtarı ülke genelinde veya ilçe çapında bağlayıcı yönetmelik çıkarabilir.',
          'Köy ihtiyar meclisi onaylarsa tüm ilçe belediye sınırları içinde geçerli trafik yönetmeliği yürürlüğe girer.',
          '5393 sayılı Kanun’daki yönetmelik yetkisi otomatik olarak tüm köy muhtarlarına da kıyasen tanınmıştır.',
          'Anayasa m. 124 yönetmelik çıkarma yetkisini Cumhurbaşkanı, bakanlıklar ve kamu tüzel kişilerine kendi görev alanlarıyla sınırlı olarak tanır; ayrıca muhtar tek başına başka yerel yönetimleri ve ilçe genelini kapsayan genel trafik/ticaret yönetmeliği çıkaramaz, bu işlem açıkça yetki gaspıdır.',
          'Muhtar yönetmeliği yalnızca köy imamı onaylarsa geçerlilik kazanır.'
        ],
        3,
        'Anayasa m. 124 gereğince kamu tüzel kişileri yalnızca kanunların uygulanmasını sağlamak üzere "kendi görev alanlarını ilgilendiren" yönetmelikler çıkarabilirler. Köy muhtarının tek başına kendi köyünün sınırlarını ve kanuni görev alanını aşarak bütün ilçeyi kapsayan genel trafik ve ticaret yönetmeliği çıkarması konu ve yetki yönünden açıkça hukuka aykırıdır.',
        'Anayasa m. 124; 442 s. Köy K. m. 36; 5393 s. Bel. K. m. 15'
      ),
      q(
        19,
        20,
        'İleri',
        'Olay: Kaymakamlık sınavına hazırlanan bir aday, 442 sayılı Köy Kanunu ile 6360 sayılı Kanun sonrasında köy kavramının idari coğrafyadaki dönüşümünü özetlemek istemektedir.\n\nAşağıdaki değerlendirmelerden hangisi mevzuat açısından eksiksiz ve doğrudur?',
        [
          'Türkiye’de büyükşehir belediyesi bulunan 30 ilde köylerin tüzel kişiliği kaldırılarak mahalle yapılmış (6360 s. K.), büyükşehir olmayan 51 ildeki köyler ise 442 sayılı Köy Kanunu’na tabi ayrı kamu tüzel kişilikleri olarak varlığını sürdürmektedir.',
          '6360 sayılı Kanun ile Türkiye’deki 81 ilin tamamındaki bütün köylerin tüzel kişiliği tamamen kaldırılmıştır.',
          'Büyükşehir olan 30 ildeki köyler tüzel kişiliklerini korur, yalnızca belediye başkanına bağlanırlar.',
          '51 ildeki köylerin tamamı 5302 sayılı Kanunla İl Özel İdaresinin şubesine dönüştürülüp muhtarlıklar lağvedilmiştir.',
          'Mahalleye dönüşen köylerde seçimler 442 sayılı Kanun’daki köy derneği usulüne göre süresiz devam eder.'
        ],
        0,
        '6360 sayılı Kanun ile (Ordu dâhil) 30 büyükşehir ilinin mülki sınırları içindeki bütün köylerin ve belde belediyelerinin tüzel kişiliği kaldırılarak bağlı oldukları ilçe belediyelerinin mahallesi hâline getirilmiştir. Buna karşılık büyükşehir statüsünde olmayan diğer 51 ildeki köyler 442 sayılı Kanun kapsamındaki kamu tüzel kişiliklerini korurlar.',
        '442 s. Köy K.; 6360 s. K. m. 1; Anayasa m. 127'
      )
    ]
  },
  {
    id: 'kanun-442-test-20',
    testNumber: 20,
    title: 'Test 20 · Köy Kanunu Genel Tekrar ve Karma Olay Analizleri',
    articleRange: 'Tüm Kanun (m. 1–87 & Ek m.)',
    focusSummary:
      '442 sayılı Köy Kanunu’nun bütünü üzerinden karma Kaymakamlık vaka soruları: köy sınırları ve tüzel kişilik, mecburi-isteğe bağlı işler, imece ve salma, köy derneği, ihtiyar meclisi doğal ve seçilmiş üyeleri, vesayet ve ikame yasağı, görevden alma, korucular ve Ek m. 12–13.',
    durationMinutes: 25,
    questions: [
      q(
        20,
        1,
        'İleri',
        'Olay: (K) köyü sınırları içinde yürütülen işlemlerle ilgili kaymakamlık teftişinde şu üç bulguya rastlanmıştır: (I) Muhtarın, köyün yararına olmayan bir kira sözleşmesi kararını kaymakamlık daha önce bozmuş ancak yerine kendi kararını koymuştur. (II) İhtiyar meclisi seçilmiş 4 üyesinden ikisi köye yeni atanmış olup 2 aydır ikamet etmektedir. (III) Ek 13. maddeye göre arsa alan bir köylü 6 yıl geçmesine rağmen ev yapmamıştır.\n\n442 sayılı Kanun ve 2972 sayılı Kanun birlikte incelendiğinde bu üç bulguya ilişkin doğru hukuki tespit hangisidir?',
        [
          '(I) tamamen hukuka uygundur; (II) geçerlidir; (III) ise tapuyu iptal etmez.',
          '(I) hukuka aykırıdır; (II) 1 aylık ikamet yeterli olduğundan geçerlidir; (III) 10 yıl beklenmesi gerekir.',
          '(I) kaymakamın yerindelik yetkisidir; (II) öğretmenin doğal üyeliğini sona erdirir; (III) valilik kararı gerektirir.',
          '(I) vesayette ikame yasağına (m. 40) aykırıdır; (II) 2972 m. 9/31 kapsamındaki 6 ay ikamet şartına aykırıdır; (III) Ek m. 13 uyarınca 5 yıl dolduğundan arsa ihtiyar meclisi kararıyla bedeli iade edilerek geri alınır.',
          'Üç bulgunun tamamı yalnızca köy derneği tarafından incelenir, kaymakam işlem yapamaz.'
        ],
        3,
        '(I) 442 m. 40 uyarınca kaymakam muhtarın kararını bozar ama yerine doğrudan karar veremez. (II) 2972 m. 9/31 gereği köy ihtiyar meclisi üyeliği için seçimden önce o köyde en az 6 ay oturma şartı aranır. (III) 442 Ek m. 13’e göre 5 yıl içinde bina yapılmazsa ihtiyar meclisi arsayı geri alır ve bedelini iade eder.',
        '442 s. Köy K. m. 40, Ek m. 13; 2972 s. K. m. 9, 31'
      ),
      q(
        20,
        2,
        'İleri',
        'Olay: Nüfusu 1.450 olan (A) köyünde yerel seçimler sonucunda muhtar ve ihtiyar meclisi göreve başlamıştır. İlk toplantıda seçilmiş üyelerden ikisi, "Biz seçimle geldik; köy imamı ve öğretmeni atanmış kamu görevlisi olduğu için meclis oylamalarında oy kullanamazlar" itirazını ileri sürmüştür.\n\n442 sayılı Kanun m. 23–25 ve 2972 sayılı Kanun uyarınca bu itiraza verilecek hukuki yanıt nedir?',
        [
          'İtiraz haksızdır; köyün imamı ve öğretmeni 442 m. 23 gereği ihtiyar meclisinin doğal (tabii) üyeleridir ve mecliste oy hakkına sahiptirler; ayrıca 1.450 nüfuslu köyde 10 seçilmiş üye (5 asıl, 5 yedek — not: 1.000’e kadar 8, 1.001–2.000 arası 10 asıl? Hayır: 2972 m. 30 toplam 10 üyenin yarısı asıl yarısı yedektir, yani 5 asıl) yer alır.',
          'İtiraz haklıdır; imam ve öğretmen yalnızca danışman sıfatıyla katılır, oy kullanamaz.',
          'İtiraz kısmen haklıdır; öğretmen oy kullanabilir ama imam yalnızca cenaze işlerinde oy kullanır.',
          '1.450 nüfuslu köyde seçilmiş asıl üye sayısı 12 olduğundan doğal üyelere ihtiyaç yoktur.',
          'Köy imamı ve öğretmen seçildiği gün ihtiyar meclisinin seçilmiş üyeleri arasından noter kurasıyla iki kişi çıkarılır.'
        ],
        0,
        '442 sayılı Köy Kanunu m. 23 uyarınca köyün imamı ve muallimi (öğretmeni/başöğretmeni) ihtiyar meclisinin tabii (doğal) azasıdır ve mecliste oy hakkıyla görev yaparlar. Nüfusu 1.001 ile 2.000 arasında olan köylerde ise 2972 m. 30 gereğince toplam 10 üyenin yarısı yani 5 asıl ve 5 yedek üye seçilir.',
        '442 s. Köy K. m. 23; 2972 s. K. m. 30'
      ),
      q(
        20,
        3,
        'İleri',
        'Olay: (M) köyü muhtarı, köy halkının sağlığını tehdit eden bataklığın kurutulması işini köyün isteğe bağlı işlerinden sayarak "Bunu yapacak bütçemiz yok, isteğe bağlıdır" demiş ve köyde hiçbir çalışma başlatmamıştır. Kaymakam ise bu işin 442 sayılı Kanun’a göre köyün mecburi işlerinden olduğunu hatırlatarak yazılı ihtar göndermiştir.\n\n442 sayılı Kanun m. 13’e göre köyün mecburi işleri ve muhtarın sorumluluğu hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Bataklıkların kurutulması yalnızca isteğe bağlı bir köy işidir; muhtarın hiçbir sorumluluğu doğmaz.',
          '442 sayılı Kanun m. 13 ve 14’teki işlerin tamamını yapmak veya yapmamak tamamen muhtarın keyfine bırakılmıştır.',
          'Sıtma ve hastalık yayan su birikintilerinin ve bataklıkların kurutulması m. 13 uyarınca köyün mecburi (zorunlu) işlerindendir; kaymakam m. 41 kapsamında yazılı ihtar yapıp devamında görevden alma sürecini işletebilir.',
          'Bataklık kurutma işi sadece Büyükşehir Belediyesi olan illerde mecburidir; 51 ilde yasaktır.',
          'Köyün mecburi işlerini yapmayan muhtar hakkında yalnızca köy derneği para cezası kesebilir, kaymakam ihtar veremez.'
        ],
        2,
        '442 sayılı Kanun m. 13, köy içinde durgun suların ve bataklıkların kurutulmasını, temiz su getirilmesini, mezarlıkların korunmasını ve yolların yapılmasını köyün mecburi işleri arasında saymıştır. Zorunlu köy işlerini ihtara rağmen yapmayan muhtar m. 41 uyarınca görevden çıkarılabilir.',
        '442 s. Köy K. m. 13, 41'
      ),
      q(
        20,
        4,
        'İleri',
        'Olay: (Z) köyü derneği, köylünün isteğine bağlı bir iş olan köy hamamının ve çamaşırhanesinin yapılmasını 442 sayılı Kanun m. 14 kapsamında mecburi (zorunlu) hâle getirmek istemektedir. Köyde kayıtlı 300 seçmenden 160’ı toplantıya katılmış, katılanlardan 100’ü olumlu oy vermiştir.\n\n442 sayılı Kanun m. 14 ve 20–21 uyarınca isteğe bağlı bir köy işinin zorunlu hâle getirilmesi sürecinde kararın niteliği ve vesayet şartı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İsteğe bağlı iş hiçbir şekilde zorunlu iş hâline getirilemez.',
          'Köy derneği kararı kaymakam veya vali onayına sunulmadan doğrudan kesinleşir.',
          'Kararın geçerli olması için köydeki 300 seçmenin tamamının (%100) oybirliği aranır.',
          'Hamam ve çamaşırhane yapımı 442’de zaten mecburi iş sayıldığı için karara gerek yoktur.',
          'Köy derneğinin köydeki seçmenlerin yarıdan fazlasının oyuyla aldığı bu kararın köyde mecburi iş sayılabilmesi için ilçede kaymakamın, il merkezinde valinin rızası/onayı gerekir.'
        ],
        4,
        '442 sayılı Kanun m. 14–15 ve 20 çerçevesinde köylünün isteğine bağlı işlerin mecburi (zorunlu) iş sırasına alınabilmesi için köy derneğinin (seçmenlerin çoğunluğuyla) bu yönde karar vermesi ve bu kararın kaymakam veya vali tarafından onaylanması (rızası) gerekir.',
        '442 s. Köy K. m. 14–15, 20'
      ),
      q(
        20,
        5,
        'İleri',
        'Olay: (B) köyünde görevli köy korucusu (H), 61 yaşına girdiği hâlde görevine devam etmek istemekte; aynı köyün muhtarı da "Biz korucumuzdan memnunuz, 70 yaşına kadar çalışabilir" demektedir.\n\n442 sayılı Kanun m. 72 uyarınca köy korucularının yaş sınırı konusunda hangisi doğrudur?',
        [
          'Köy korucuları muhtarın memnuniyetiyle 75 yaşına kadar görevde kalabilirler.',
          '442 m. 72 uyarınca köy korucusu olacakların 22 yaşını bitirmiş ve 60 yaşından yukarı olmaması şarttır; yaş şartını aşan kişinin görev durumu kanuni sınıra tabidir.',
          'Köy koruculuğunda yalnızca alt yaş sınırı (18) vardır, üst yaş sınırı bulunmaz.',
          '60 yaşını geçen köy korucusu otomatik olarak köy imamı kadrosuna geçirilir.',
          'Yaş sınırı yalnızca güvenlik korucuları için 40 yaştır; köy korucularında sınır yoktur.'
        ],
        1,
        '442 sayılı Köy Kanunu m. 72 köy korucusu olabilmek için "22 yaşını bitirmiş ve 60 yaşından yukarı olmamak" şartını aramaktadır. Kanunun öngördüğü yaş aralığının dışına çıkılması muhtarın takdiriyle meşrulaştırılamaz.',
        '442 s. Köy K. m. 72'
      ),
      q(
        20,
        6,
        'İleri',
        'Olay: (P) ilçesine bağlı (T) köyünde 442 sayılı Kanun m. 16 kapsamında salma toplanmasına karar verilmiştir. İhtiyar meclisi salma kararında köyde ikamet etmeyen, yalnızca yazları bir hafta akrabalarını ziyarete gelen şehirdeki misafirleri de aile başına en yüksek dilimden salmaya tabi tutmuştur.\n\n442 sayılı Kanun m. 16–18 ve salmanın mükellefleri dikkate alındığında bu işlem neden hukuka aykırıdır?',
        [
          'Salma yalnızca köy korucularından alınır; diğer köylüler muaftır.',
          'Salma miktarının yıllık alt sınırı Anayasa ile sabitlenmiş olup değiştirilemez.',
          'Köyde sürekli ikamet etmeyen bir haftalık misafirlerden salma alınmaz ama sadece öğretmenlerden alınır.',
          'Salmayı ihtiyar meclisi değil her yıl il genel meclisi tek başına tahakkuk ettirir.',
          'Salma köyde oturan ve köy işlerinden/imkânlarından yararlanan köy halkı (aileler) arasında hal ve vakitlerine göre salınır; kısa süreli ziyaretçilere/misafirlere keyfi salma yüklenemez.'
        ],
        4,
        '442 sayılı Kanun m. 16’ya göre salma, köy işlerini görecek para toplanamadığı veya yetmediği takdirde köyde oturanlar ve köyde işi/mülkü bulunanlar arasında herkesin ödeme gücüne göre (hal ve vakitlerine göre) dağıtılır. Köyde oturmayan geçici misafirlerin en yüksek dilimden vergilendirilmesi kanuna aykırıdır.',
        '442 s. Köy K. m. 16–18'
      ),
      q(
        20,
        7,
        'Orta',
        '442 sayılı Köy Kanunu m. 7 ve genel idare hukuku öğretisi çerçevesinde köyün hukuki niteliğini diğer taşra ve yerel yönetim birimlerinden ayıran temel özellik aşağıdakilerden hangisidir?',
        [
          'Köy merkezi idarenin taşra teşkilatındaki bir hiyerarşi birimidir ve tüzel kişiliği yoktur.',
          'Köy tüzel kişiliği yalnızca Büyükşehir Belediyelerinin bulunduğu 30 ilde kurulabilir.',
          'Köy, kanunla tanımlanmış nüfus aralığına sahip, karar ve yürütme organları (köy derneği, ihtiyar meclisi, muhtar) bulunan, ayrı kamu tüzel kişiliğine ve bütçeye sahip bir mahalli idaredir.',
          'Köy organları yalnızca kaymakam tarafından atanan devlet memurlarından oluşur.',
          'Köy derneği ve ihtiyar meclisi özel hukuk dernekler mevzuatına göre ticaret siciline tescil edilir.'
        ],
        2,
        '442 sayılı Kanun m. 7 ve Anayasa m. 127 uyarınca köy, ayrı kamu tüzel kişiliğine sahip üç yerel yönetim türünden biridir. Taşınmaz/taşınır mülkiyeti edinebilir, bütçe (köy sandığı) yönetir ve kendi organlarınca temsil edilir.',
        '442 s. Köy K. m. 7; Anayasa m. 127'
      ),
      q(
        20,
        8,
        'İleri',
        'Olay: (D) ilinin (R) ilçesine bağlı (G) köyünde, ihtiyar meclisinin seçilmiş üyelerinden biri ile köy muhtarı amcaoğlu değil fakat baba-oğul (birinci dereceden kan hısmı) durumundadır. Seçim kuruluna yapılan itirazda bunun kanuna aykırı olduğu ileri sürülmüştür.\n\n2972 sayılı Kanun ve 442 sayılı Kanun’daki hısımlık yasağı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Muhtar ile ihtiyar meclisi üyeleri arasında hiçbir derecede akrabalık yasağı yoktur.',
          '442 sayılı Kanun’un ihtiyar meclisi üyeliklerine ilişkin hükümlerinde (m. 25, 29) ana, baba, büyükana, büyükbaba, evlat, torun, kardeş veya karı-koca gibi yakınların aynı mecliste bir arada bulunamayacağı düzenlenmiştir.',
          'Baba ile oğul birlikte görev yapabilir, yalnızca anne ile kızın görev yapması yasaktır.',
          'Hısımlık yasağı yalnızca belediye meclisi üyeliklerinde geçerlidir; köylerde uygulanmaz.',
          'Aynı mecliste baba-oğul seçilirse kaymakam her ikisini de görevden alıp köy imamını muhtar atar.'
        ],
        1,
        '442 sayılı Köy Kanunu m. 25 ve 29’da ihtiyar meclisi üyeliğinde yakın hısımlık engeli açıkça düzenlenmiştir; usul, füru, kardeş ve eşlerin aynı köy ihtiyar meclisinde bir arada bulunması engellenmiştir.',
        '442 s. Köy K. m. 25, 29'
      ),
      q(
        20,
        9,
        'İleri',
        'Olay: (V) köyünde ihtiyar meclisi, köyün içme suyu kaynağının korunması için kaynak çevresine hayvan bağlanmasını ve çamaşır yıkanmasını yasaklamış, yasağa uymayanlara da 442 sayılı Kanun gereği idari para cezası verileceğini ilan etmiştir. Köy sakini (S), bu karara uymayarak su kaynağını kirletmiş ancak verilen para cezasının iptali için doğrudan ilçe belediye meclisine başvurmuştur.\n\nBu başvuru hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İlçe belediye meclisi köy ihtiyar meclisinin üst vesayet mercii olduğu için cezayı iptal eder.',
          'Köydeki para cezalarına itiraz yalnızca İl Özel İdaresi Encümeninde incelenir.',
          'Köy ihtiyar meclisi su kaynağını koruma kararı alamaz; karar yok hükmündedir.',
          'İlçe belediye meclisinin köy ihtiyar meclisi kararları üzerinde hiçbir inceleme veya iptal yetkisi yoktur; idari para cezasına karşı kanuni süresi içinde yetkili yargı merciine (sulh ceza hâkimliği / idari yaptırım kanun yolu) başvurulmalıdır.',
          'Cezaya itiraz edebilmek için önce 10 günlük zorunlu köy imecesine katılmak gerekir.'
        ],
        3,
        'Belediye ve köy iki ayrı ve birbirinden bağımsız yerel yönetim kamu tüzel kişisidir; belediye meclisinin köy organları üzerinde vesayet yetkisi yoktur. Köy ihtiyar meclisinin verdiği idari para cezalarına karşı kanuni süresi içinde yetkili yargı merciine (5326 sayılı Kabahatler Kanunu uyarınca sulh ceza hâkimliğine) başvurulabilir.',
        '442 s. Köy K. m. 54–56; 5326 s. K. m. 27'
      ),
      q(
        20,
        10,
        'İleri',
        'Olay: (C) köyünde köy yerleşme alanı içinde Ek 13. maddeye göre arsa satın alan (U)’nun tapuda 10 yıllık takyidat şerhi bulunmaktadır. 3. yılda arsa üzerine tek katlı köy evini tamamlamıştır. 4. yılda (U)’nun ani ölümü üzerine iki oğlu tapuda miras intikali yaptırmak istemiş, ancak muhtar "10 yıllık devir yasağı var, mirasçılara bile geçmez, evi köye devredin" demiştir.\n\n442 sayılı Kanun Ek m. 13’e göre muhtarın bu müdahalesi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Muhtarın iddiası hukuken yanlıştır; Ek m. 13’teki yasak spekülatif satış ve temlik işlemlerine ilişkindir, miras yoluyla intikali engellemez ve 5 yıllık bina yapma şartı da zaten yerine getirilmiştir.',
          'Muhtar haklıdır; Ek m. 13 arsaları hiçbir durumda mirasçılara devredilemez.',
          'Mirasçılar evi alabilmek için köy derneğinin üçte iki oyuyla yeniden satın almalıdır.',
          'Mirasçıların evi paylaşması yerine arsa zorunlu olarak il özel idaresine geçirilir.',
          'Muhtar mirasçılardan yeni bir 10 yıl bekleme teminatı almadan tapu işlemine onay veremez.'
        ],
        0,
        '442 sayılı Kanun Ek m. 13 uyarınca 5 yıl içinde konut yapıldığı için geri alma şartı artık söz konusu değildir; 10 yıllık satış/devir yasağı da hukuki işlemlerle üçüncü kişilere yapılan temlikleri yasaklar, miras yoluyla külli halefiyeti engellemez. Ayrıca köy muhtarının tapudaki miras intikalini durdurma yetkisi bulunmamaktadır.',
        '442 s. Köy K. Ek m. 13; 4721 s. TMK m. 599'
      ),
      q(
        20,
        11,
        'İleri',
        'Olay: (N) köyünde köy işlerinin görülmesi için köy muhtarı ve ihtiyar meclisi köy halkından 100 tonluk çakıl taşıma işini imece usulüyle kararlaştırmıştır. Ancak köyde 72 yaşında bulunan ve tek başına yaşayan bakıma muhtaç bir yaşlı vatandaşa da ağır taş taşıma yükümlülüğü yüklenmiş, yapmadığı için para cezası kesilmiştir.\n\n442 sayılı Köy Kanunu’nun imece ve salmadaki hakkaniyet/güç yetme ilkeleri açısından bu işlemin hukuki değerlendirmesi nedir?',
        [
          'İmecede yaş veya sağlık durumuna bakılmaksızın herkese eşit ağır beden işçiliği yüklenir.',
          '72 yaşındaki vatandaş imeceye katılmazsa köy vatandaşlığından çıkarılır.',
          'İmece ve salmada köylünün hal, vakit, yaş ve çalışma gücü gözetilir; bedenî çalışma gücü olmayan yaşlı ve bakıma muhtaç kimselere ağır beden yükümlülüğü yüklenerek cezalandırılması kanunun amacına ve ölçülülüğe aykırı olduğundan kaymakamca m. 40 kapsamında bozulmalıdır.',
          'Bu durumda yaşlı vatandaşın yerine kaymakam bizzat çalışmak zorundadır.',
          'İmece kararı yalnızca köy öğretmeni tarafından uygulanabilir, ihtiyar meclisi karışamaz.'
        ],
        2,
        '442 sayılı Kanun’da köy işlerinin imece ve salma yoluyla yürütülmesinde herkesin gücü ve ekonomik durumu (hal ve vakti) ölçüsünde katılımı esas alınır. Fiziki çalışma gücü bulunmayan ağır yaşlı veya engelli/hasta kişiye ağır beden yükü yükleyip ardından ceza kesilmesi ölçülülük ilkesine ve köy yararına aykırı olduğundan m. 40 uyarınca bozulur.',
        '442 s. Köy K. m. 15–16, 40; Anayasa m. 13'
      ),
      q(
        20,
        12,
        'İleri',
        'Olay: (L) ilçesine bağlı (E) köyü muhtarı, ilçe kaymakamı tarafından görevini savsakladığı gerekçesiyle yazılı olarak ihtar edilmiş; ancak muhtar ihtara da aldırmayarak işleri yapmamaya devam etmiştir. Kaymakam, dosyayı ilçe idare kuruluna göndermek yerine, "Vakit kaybetmeyelim" diyerek kendi imzasıyla "Muhtarlıktan Çıkarma Onayı" yayımlamıştır.\n\n442 sayılı Kanun m. 41 çerçevesinde kaymakamın tek başına verdiği bu çıkarma kararının hukuki sakatlığı nedir?',
        [
          'Kaymakam en üst mülki amir olduğu için kurul kararına ihtiyaç duymadan azledebilir.',
          'Kaymakam yalnızca köy ihtiyar meclisinden görüş alsa işlem geçerli olurdu.',
          'Muhtarı görevden alma yetkisi köy korucularının oylamasına bağlı olduğundan geçersizdir.',
          'İşlemde hiçbir sakatlık yoktur, muhtar derhal idare mahkemesindeki davayı kaybeder.',
          'Kanun m. 41 görevden çıkarma yetkisini ilçede kaymakama değil, yazılı ihtar sonrası "ilçe idare kuruluna" verdiğinden kaymakamın tek başına aldığı çıkarma kararı yetki yönünden ağır biçimde hukuka aykırıdır.'
        ],
        4,
        '442 sayılı Kanun m. 41 yetki dağılımını açıkça belirlemiştir: Yazılı ihtarı ilçede kaymakam (merkezde vali) yapar; ihtara rağmen iş görmeyen muhtarın görevden çıkarılmasına ise ilçede ilçe idare kurulu, il merkezinde il idare kurulu karar verir. Kurul kararı olmadan kaymakamın tek başına muhtarı azletmesi yetki unsuru yönünden iptali gerektirir.',
        '442 s. Köy K. m. 41'
      ),
      q(
        20,
        13,
        'İleri',
        'Olay: (S) ilinde (büyükşehir değil) yapılan bir idari denetimde, il merkezine doğrudan bağlı (H) köyü muhtarının köylü faydasına aykırı bir kiralama kararı aldığı görülmüştür. Kaymakamlık makamı merkez ilçede bulunmadığından bu kararın incelenmesi için yetkili vesayet makamının kim olduğu sorulmuştur.\n\n442 sayılı Köy Kanunu m. 40–41 uyarınca büyükşehir olmayan bir ilin il merkezine bağlı köylerde muhtar kararını bozma ve görev savsaklamada ihtar/çıkarma yetkisi kime aittir?',
        [
          'Kararı bozma ve yazılı ihtar yetkisi il valisine; ihtara rağmen devamda muhtarlıktan çıkarma yetkisi ise il idare kuruluna aittir.',
          'Merkez ilçe belediye başkanına ve belediye encümenine aittir.',
          'İl özel idaresi genel sekreterine ve il genel meclisine aittir.',
          'Doğrudan İçişleri Bakanına ve Danıştay İdari Dava Daireleri Kuruluna aittir.',
          'İl merkezindeki komşu ilçenin kaymakamına ve köy korucusuna aittir.'
        ],
        0,
        '442 sayılı Kanun m. 40 ve 41’de ilçelere bağlı köyler için kaymakam ve ilçe idare kurulu yetkilendirilmişken; il merkezine bağlı köylerde kararları bozma ve yazılı ihtar verme yetkisi Valiye, görevden çıkarma yetkisi ise İl İdare Kuruluna verilmiştir.',
        '442 s. Köy K. m. 40–41'
      ),
      q(
        20,
        14,
        'İleri',
        'Olay: (Y) ilinde Cumhurbaşkanınca tespit edilmiş iller kapsamında görev yapan güvenlik korucusu (K), yıllık izinde olduğu sırada köyünden başka bir ile gitmiş ve görev silahını izinsiz olarak yanında götürüp düğünde havaya ateş açmıştır.\n\n442 sayılı Kanun m. 74 ve güvenlik korucusu mevzuatı açısından (K)’nın durumu nasıl değerlendirilir?',
        [
          'Güvenlik korucuları görev silahını ülke genelinde her düğün ve törende serbestçe kullanabilirler.',
          'İzinde olduğu için yalnızca muhtar tarafından sözlü uyarı verilir, adli işlem yapılamaz.',
          'Güvenlik korucuları silahını yalnızca kendi köyü dışında ateşlerse terfi alır.',
          'Güvenlik korucuları silahı yalnızca görev mahallinde ve kanuni şartlarda taşıyıp kullanabilir; görev alanı dışında izinsiz silah taşıması/kullanması hem genel ceza/kabahat hükümlerini (6136 s. K. ve TCK) hem de disiplin/göreve son verme sürecini tetikler.',
          'Güvenlik korucularının silah kullanımına ilişkin denetimi yalnızca Köy Derneği yapar.'
        ],
        3,
        '442 sayılı Kanun m. 74 ve Güvenlik Korucuları Yönetmeliği uyarınca güvenlik korucularına verilen silah ve mühimmat yalnızca görev bölgesi ve görev gerekleriyle sınırlı bir kamu emanetidir. Görev mahalli ve amacı dışında silah taşınması ve meskûn mahalde/düğünde ateş edilmesi adli sorumluluk ve görevden çıkarma sebebidir.',
        '442 s. Köy K. m. 74; 6136 s. K.'
      ),
      q(
        20,
        15,
        'Orta',
        '442 sayılı Köy Kanunu uyarınca köy bütçesi, salma ve imece uygulamaları hakkında aşağıdakilerden hangisi söylenemez?',
        [
          'Köy işlerinin bir kısmı köyün mecburi işleri, bir kısmı ise köylünün isteğine bağlı işler olarak ayrılmıştır.',
          'Köy bütçesinin yeterli olduğu durumlarda dahi köy derneği kararı olmadan kaymakam bütün köylülere zorunlu yüksek tutarlı nakit salma tahakkuk ettirir.',
          'Salma, köylülerin ödeme güçleri (hal ve vakitleri) göz önüne alınarak belirlenir.',
          'Köy sandığından harcama yapılması köy yararına ve kanuni usullere uygun olmalıdır.',
          'Köyün mecburi işlerini yapmak üzere imece yoluyla ortak çalışma düzenlenebilir.'
        ],
        1,
        'Salma ve imece köy organlarının (ihtiyar meclisi/köy derneği) kararıyla ve köy işlerini karşılayacak para bulunamadığı veya yetmediği durumlarda köylülerin ödeme güçlerine göre uygulanan mahalli usullerdir; kaymakam köy organlarının yerine geçerek resen vergi/salma ihdas edemez.',
        '442 s. Köy K. m. 13–19, 40'
      ),
      q(
        20,
        16,
        'İleri',
        'Olay: (T) köyünde iki komşu arasında köy yoluna taşma nedeniyle çıkan anlaşmazlığı çözmek için toplanan ihtiyar meclisi, seçilmiş 4 üyenin ve muhtarın katıldığı oturumda oylama yapmıştır. Oylamada muhtar ile 2 üye bir yönde, diğer 2 üye aksi yönde oy vermiştir. Ancak köy öğretmeni o gün ilçe merkezinde hizmet içi eğitimde olduğu için oturumda yoktur.\n\n442 sayılı Kanun m. 29 ve kurul karar alma kuralları çerçevesinde oluşan bu 3’e karşı 2 (veya eşitlik hâlinde muhtarın oyunun bulunduğu taraf) oylamanın sonucu hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Toplantıya katılanların (muhtar dâhil) çoğunluğu olan 3 oyla karar alınmış olur; oylarda eşitlik olsaydı dahi muhtarın bulunduğu taraf üstün sayılırdı.',
          'Öğretmen katılmadığı için toplantı yeter sayısı hiç oluşmamıştır ve karar yok hükmündedir.',
          'Muhtarın ihtiyar meclisinde hiçbir zaman oy hakkı yoktur, oyu sayılmaz.',
          'Kararın geçerli sayılması için mutlaka köy derneğinde yeniden oylanması gerekir.',
          'Oylamada en yaşlı üyenin oyu üç oy sayıldığı için sonuç her hâlükârda onun dediği yönde olur.'
        ],
        0,
        '442 sayılı Kanun m. 23–29 uyarınca muhtar ihtiyar meclisinin başkanı ve oy sahibi üyesidir; meclis mevcut üyelerin çoğunluğu ile toplanır ve katılanların çoğunluğuyla karar verir. Olayda toplam 5 kişi katılmış ve 3 oyla çoğunluk sağlanmıştır; ayrıca oyların eşitliği durumunda başkanın (muhtarın) bulunduğu taraf çoğunluk sayılır.',
        '442 s. Köy K. m. 23, 29'
      ),
      q(
        20,
        17,
        'İleri',
        'Olay: (A) köyünün sınırları içinde kalan ve geçmişte harman yeri olarak kullanılan alan, fiilen terk edilmiş olmakla birlikte tapuda hâlâ "köy orta malı" olarak görünmektedir. Özel bir şirket bu alanı köy muhtarından kiralayıp üzerine kalıcı betonarme fabrika kurmak için 20 yıllık sözleşme imzalamıştır.\n\n442 sayılı Kanun ve 4342 sayılı Mera Kanunu bağlamında bu sözleşmenin hukuki geçerliliği nedir?',
        [
          'Muhtar imzaladığı için 20 yıllık fabrika kurma sözleşmesi tamamen geçerlidir.',
          'Harman yeri sadece hasat mevsiminde kamu malıdır, yılın diğer aylarında özel şirketlere devredilebilir.',
          'Şirket ihtiyar meclisine iki kat kira verirse orta malının tapusunu üzerine alabilir.',
          'Sözleşmenin geçerli olması için yalnızca köy öğretmeninin imzası yeterlidir.',
          'Harman yeri gibi köy orta mallarının vasfı ve tahsis amacı kanuni usulünce değiştirilmedikçe özel işletmeye kalıcı fabrika kurma amacıyla tahsis/devir edilemez; bu işlem hukuka aykırıdır ve kaymakamca m. 40 uyarınca bozulmalıdır.'
        ],
        4,
        '442 sayılı Kanun ve 4342 sayılı Mera Kanunu kapsamında harman yeri, mera, yaylak ve kışlaklar devletin hüküm ve tasarrufu altında köy orta malıdır. Yetkili komisyon/bakanlık usulüyle tahsis amacı değiştirilmedikçe muhtar veya ihtiyar meclisi buralara özel şirketin kalıcı fabrika kurmasına izin veren tasarruflarda bulunamaz.',
        '442 s. Köy K. m. 13, 40; 4342 s. Mera K. m. 4, 14'
      ),
      q(
        20,
        18,
        'İleri',
        'Olay: (R) köyünde köy adına yapılacak bir su deposu ve isale hattı için özel şahsa ait bir parselin kamulaştırılması gerekmektedir. Süreçte (1) İhtiyar meclisi kamu yararı kararı almıştır. (2) Kaymakam kamu yararı kararını onaylamıştır. (3) Muhtar, asliye hukuk mahkemesine hiç gitmeden kendi takdir ettiği bedeli muhtarlık odasında malike verip tapuyu resen köy adına tescil ettirmeye çalışmıştır.\n\n2942 sayılı Kamulaştırma Kanunu ve 442 sayılı Kanun açısından işlemin hangi aşaması hukuka aykırıdır?',
        [
          '1. aşama yanlıştır; kamu yararı kararını köy derneği almalıydı.',
          '2. aşama yanlıştır; ilçe köyünde onayı vali değil il genel meclisi yapmalıydı.',
          'Üç aşamanın tamamı hukuka uygundur; tapu müdürü tescili yapmak zorundadır.',
          '1. ve 2. aşamalar hukuka uygun olsa da 3. aşama tamamen hukuka aykırıdır; malik anlaşmaya (satın almaya) yanaşmadığı takdirde kamulaştırma bedelinin tespiti ve taşınmazın idare adına tescili mutlaka 2942 m. 10 gereğince asliye hukuk mahkemesi kararıyla yapılır.',
          'Köy tüzel kişiliğinin kamulaştırma yapabilmesi için en az 3 yıl İl Özel İdaresi izni beklemesi şarttır.'
        ],
        3,
        '2942 sayılı Kamulaştırma Kanunu m. 5–6 uyarınca köy kamulaştırmalarında kamu yararı kararını ihtiyar meclisi alır, kaymakam/vali onaylar (1 ve 2 doğru). Ancak satın alma usulü sonuçsuz kalırsa bedel tespiti ve tescil işlemi 2942 m. 8 ve 10 gereğince taşınmazın bulunduğu yer asliye hukuk mahkemesinden istenir; muhtar tek başına cebri tescil yapamaz.',
        '442 s. Köy K. m. 44; 2942 s. Kamulaştırma K. m. 5–6, 10'
      ),
      q(
        20,
        19,
        'İleri',
        'Olay: (K) köyü muhtarı hakkında "köy bütçesinden yapılan harcamalarda sahte fatura düzenleyerek görevi kötüye kullanma ve zimmet" suçlamasıyla ihbar yapılmıştır. İlçe jandarma komutanlığı doğrudan ceza davası açılması için dosyayı savcılığa göndermiştir.\n\n4483 sayılı Kanun ve 3628 sayılı Mal Bildiriminde Bulunulması, Rüşvet ve Yolsuzluklarla Mücadele Kanunu çerçevesinde köy muhtarı hakkında ceza soruşturması usulü bakımından doğru ayrım hangisidir?',
        [
          'Muhtar hakkında tüm suçlarda mutlaka köy ihtiyar meclisinden soruşturma izni alınır.',
          'Görevi kötüye kullanma suçu bakımından 4483 sayılı Kanun uyarınca kaymakamın (merkezde valinin) soruşturma izni gerekirken; zimmet ve rüşvet gibi 3628 sayılı Kanun m. 17 kapsamındaki suçlarda izin şartı aranmaksızın Cumhuriyet savcılığınca doğrudan soruşturma yapılır.',
          'Muhtar hakkında hiçbir suçta 4483 sayılı Kanun uygulanmaz; her suçta Adalet Bakanı izin verir.',
          'Zimmet suçunda yalnızca il idare kurulu yargılama yapıp hapis cezası verir.',
          'Köy muhtarları seçilmiş kişi oldukları için görev suçlarında yasama dokunulmazlığına sahiptir.'
        ],
        1,
        'Köy muhtarları görev sebebiyle işledikleri klasik görev suçlarında (görevi kötüye kullanma vb.) 4483 sayılı Kanun m. 3 uyarınca mülki amirin (ilçede kaymakam, il merkezinde vali) soruşturma iznine tabidir. Ancak zimmet, irtikâp ve rüşvet gibi suçlar 3628 sayılı Kanun m. 17 gereğince 4483 kapsamı dışındadır ve savcılıkça doğrudan soruşturulur.',
        '4483 s. K. m. 2–3; 3628 s. K. m. 17'
      ),
      q(
        20,
        20,
        'İleri',
        '442 sayılı Köy Kanunu’nun kabul edildiği dönemden günümüze geçirdiği değişiklikler ve Türk idare hukuku içindeki yeri bir bütün olarak değerlendirildiğinde aşağıdaki sonuçlardan hangisi doğrudur?',
        [
          '442 sayılı Kanun yürürlükten tamamen kaldırılmış olup köyler günümüzde yalnızca 5393 sayılı Belediye Kanunu ile yönetilmektedir.',
          'Köylerin kamu tüzel kişiliği Anayasa m. 127’den çıkarılmış ve sadece valiliğe bağlı özel birer şirket statüsüne indirilmiştir.',
          '442 sayılı Kanun; büyükşehir olmayan 51 ildeki köylerin yerel yönetim esaslarını düzenlemeye devam eden temel kanun olup, doğrudan demokrasi (köy derneği), yerel uzlaşma, salma-imece, güvenlik koruculuğu ve köy yerleşme alanları gibi kendine özgü müesseseleri bünyesinde barındırır.',
          'Köy muhtarları 2014 yerel seçimleriyle birlikte kaymakam tarafından atanan memurlara dönüştürülmüştür.',
          '442 sayılı Kanun kapsamındaki tüm köylerde 2024 yılından itibaren iki turlu muhtarlık seçimi sistemine geçilmiştir.'
        ],
        2,
        '1924 tarihli 442 sayılı Köy Kanunu, büyükşehir dışındaki 51 ilde yaşayan köyler bakımından hâlen yürürlükte olan temel yerel yönetim kanunudur. Köy derneğiyle doğrudan demokrasi unsurunu, imece ve salmayla kırsal dayanışmayı, Ek 12–13 ile köy yerleşme alanlarını ve m. 74 ile güvenlik koruculuğunu düzenleyen özgün bir mevzuattır.',
        '442 s. Köy K. m. 1–87, Ek m. 12–18; Anayasa m. 127'
      )
    ]
  }
];
