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
) => qMahalliLaw('5302', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_5302_P15_16: AnayasaTestPack[] = [
  {
    id: 'kanun-5302-test-15',
    testNumber: 15,
    title: 'Test 15 · İl Encümeni Yapısı, Valinin İtirazı ve Encümen Yetkileri',
    articleRange: 'm. 25–28',
    focusSummary:
      '7 üyeli il encümeninin yapısı, valinin yokluğunda genel sekreterin başkanlığı, toplantı-karar nisabı ve çekimser oy yasağı, valinin encümen kararını durdurarak 10 gün içinde YD talebiyle yargıya başvurması, 3 yıla kadar kiralama ve öngörülmeyen giderler yetkileri.',
    durationMinutes: 25,
    questions: [
      q(
        15,
        1,
        'İleri',
        'Olay: (A) İl Özel İdaresinde yeni dönem il encümeni oluşturulacaktır. Meclis toplantısında encümenin üye sayısı ve hangi üyelerin kim tarafından seçileceği konusunda görüş ayrılığı doğmuştur.\n\n5302 sayılı Kanun m.25 uyarınca il encümeninin doğru üye kompozisyonu aşağıdakilerden hangisidir?',
        [
          'Valinin başkanlığında; genel sekreter, il genel meclisinin her yıl kendi üyeleri arasından seçeceği 3 üye ve valinin her yıl birim amirleri arasından seçeceği 2 üye olmak üzere toplam 7 üyeden oluşur.',
          'Meclis başkanının başkanlığında, 4 meclis üyesi ve 2 birim amirinden oluşur.',
          'Vali, il belediye başkanı ve 5 meclis üyesinden oluşur.',
          'Vali, 2 kaymakam, 2 meclis üyesi ve genel sekreterden oluşan 6 üyedir.',
          'Nüfusu 100.000’in altındaki illerde 5, üstündeki illerde 9 üyeden oluşur.',
        ],
        0,
        '5302 sayılı Kanun m.25 gereğince il encümeni; **valinin başkanlığında**, **genel sekreter** ile il genel meclisinin her yıl kendi üyeleri arasından seçeceği **üç üye** ve valinin her yıl birim amirleri arasından seçeceği **iki üyeden** olmak üzere il nüfusuna bakılmaksızın tüm illerde toplam **7 üyeden** oluşur.',
        '5302 s. K. m. 25'
      ),
      q(
        15,
        2,
        'İleri',
        'Olay: (B) İl Özel İdaresinde Vali il dışındaki bir toplantıda bulunduğu için haftalık olağan il encümeni toplantısına katılamamıştır. Toplantı günü genel sekreter ile diğer 5 üye salonda hazır bulunmaktadır.\n\n5302 sayılı Kanun m.25’e göre valinin katılamadığı il encümeni toplantısına kim başkanlık eder?',
        [
          'Meclisten seçilen en yaşlı encümen üyesi',
          'Valinin katılamadığı encümen toplantısına genel sekreter başkanlık eder.',
          'İlin merkez ilçe kaymakamı',
          'İl genel meclisi başkanı',
          'En kıdemli şube müdürü',
        ],
        1,
        '5302 sayılı Kanun m.25’in son cümlesi uyarınca valinin katılamadığı encümen toplantısına **genel sekreter** başkanlık eder (5216 m.16’daki büyükşehir encümenine paraleldir; oysa ilçe belediyelerinde 5393 m.35 gereği başkanın görevlendireceği başkan yardımcısı veya encümen üyesi başkanlık eder).',
        '5302 s. K. m. 25'
      ),
      q(
        15,
        3,
        'İleri',
        'Olay: (C) İl Encümeni toplantısında vali, encümenin çoğunlukla kabul ettiği bir köy yolları kamulaştırma ve tazminat kararını kanuna ve il genel meclisi kararına açıkça aykırı bulmuştur. Bunun üzerine kararın bir sonraki toplantıda tekrar görüşülmesini istemiş; ancak encümen bir sonraki toplantıda da kararında ısrar etmiştir.\n\n5302 sayılı Kanun m.27 uyarınca valinin bu aşamada kullanabileceği yetki nedir?',
        [
          'Vali encümen kararını hiçbir yere başvurmadan tek taraflı iptal eder.',
          'Vali kararı il genel meclisine gönderir.',
          'Vali, encümenin ısrarı üzerine kesinleşen kararın uygulanmasını durdurur ve idari yargı mercilerine yürütmeyi durdurma talebiyle birlikte 10 gün içinde başvurur (itiraz Danıştay veya ilgili idari yargı merciince incelenir).',
          'Vali encümen üyelerini görevden alır.',
          'Karar ısrar üzerine valinin rızası olmadan hemen uygulanmak zorundadır.',
        ],
        2,
        '5302 sayılı Kanun m.27’nin çok önemli bir hükmüne göre vali; kanun, tüzük, yönetmelik ve il genel meclisi kararlarına aykırı gördüğü encümen kararının bir sonraki toplantıda tekrar görüşülmesini isteyebilir. Encümen kararında ısrar ederse karar kesinleşir; bu takdirde vali **kesinleşen encümen kararının uygulanmasını durdurur ve idari yargı mercilerine yürütmeyi durdurma talebiyle birlikte on gün içinde başvurur** (yargı merciince itiraz 15 iş günü içinde karara bağlanır).',
        '5302 s. K. m. 27'
      ),
      q(
        15,
        4,
        'İleri',
        'Olay: (D) İl Encümeni, üye tam sayısının tamamının katıldığı bir toplantıda belediye sınırları dışında kalan bir kırsal alandaki umuma açık dinlenme ve eğlence yerinin açılış-kapanış saatlerini belirlemiştir. Aynı toplantıda oylama sırasında bir encümen üyesi "çekimser" oy kullanmak istemiştir.\n\n5302 sayılı Kanun m.26 ve m.27 uyarınca bu iki durumun değerlendirilmesi nasıldır?',
        [
          'Umuma açık yerlerin saatlerini belirlemek valinin değil il genel meclisinin görevidir; encümende ise çekimser oy geçerlidir.',
          'Hem umuma açık yerlerin saatlerini belirleme yetkisi yoktur hem çekimser oy yasaktır.',
          'Çekimser oy geçerlidir; saatleri belirlemek de encümenin yetkisindedir.',
          'Belediye sınırları dışında kalan umuma açık yerlerin açılış ve kapanış saatlerini belirlemek il encümeninin görevidir (m.26/h); ancak 5302 m.27 uyarınca encümen oylamalarında çekimser oy kullanılamaz.',
          'Umuma açık yer saatlerini köy muhtarı belirler.',
        ],
        3,
        '5302 sayılı Kanun m.26/h uyarınca belediye sınırları dışında umuma açık yerlerin açılış ve kapanış saatlerini belirlemek il encümeninin görev ve yetkileri arasındadır. Buna karşın m.27’de encümen oylamalarında **çekimser oy kullanılamayacağı** açıkça emredilmiştir.',
        '5302 s. K. m. 26/h, m. 27'
      ),
      q(
        15,
        5,
        'Orta',
        '5302 sayılı Kanun m.26’da sayılan **il encümeninin görev ve yetkileri** arasında aşağıdakilerden hangisi yer almaz?',
        [
          'Stratejik plan ve yıllık çalışma programı ile bütçe ve kesin hesabı inceleyip il genel meclisine görüş bildirmek',
          'Öngörülmeyen giderler ödeneğinin harcama yerlerini belirlemek',
          'Bütçede fonksiyonel sınıflandırmanın ikinci düzeyleri arasında aktarma yapmak',
          'İl özel idaresi taşınmazlarının süresi 3 yılı geçmemek üzere kiralanmasına karar vermek',
          'İl özel idaresinin çıkaracağı tüm yönetmelikleri son hâliyle kabul etmek',
        ],
        4,
        '5302 sayılı Kanun m.10/k uyarınca il özel idaresi tarafından çıkarılacak yönetmelikleri kabul etmek **il genel meclisinin** görevidir; encümenin yönetmelik kabul etme yetkisi yoktur. Diğer şıklar m.26’da sayılan il encümeni görevleridir.',
        '5302 s. K. m. 10/k, m. 26'
      ),
      q(
        15,
        6,
        'İleri',
        'Olay: (E) İl Encümeni, 7 üyeden 4 üyenin katılımıyla haftalık toplantısını açmıştır. Toplantıda il özel idaresine ait bir işyerinin 2 yıllığına kiralanması oylanmış; 2 üye kabul, 2 üye ret oyu kullanmıştır.\n\n5302 sayılı Kanun m.27 uyarınca toplantı yeter sayısı ve eşitlik sonucuna göre karar durumu nedir?',
        [
          '4 üye ile salt çoğunluk (7’nin yarıdan fazlası) sağlandığı için toplantı açılabilir; oyların 2–2 eşit çıkması hâlinde ise toplantıya başkanlık eden valinin (veya valinin yokluğunda genel sekreterin) bulunduğu taraf çoğunluk sayılır ve buna göre karar oluşur.',
          '4 üye toplantı yeter sayısını sağlamaz, en az 5 üye gerekir.',
          'Oylar eşit çıkınca önerge kesin olarak reddedilir.',
          'Başkanın oy hakkı yoktur, bu yüzden 2–2 eşitlik bozulamaz.',
          'Eşitlik hâlinde dosya meclis başkanına gönderilir.',
        ],
        0,
        '5302 sayılı Kanun m.27 uyarınca il encümeni üye tam sayısının salt çoğunluğu (7 üyede 4 üye) ile toplanır ve katılanların salt çoğunluğuyla karar verir. Oyların eşitliği hâlinde **başkanın bulunduğu taraf çoğunluk sayılır**.',
        '5302 s. K. m. 27'
      ),
      q(
        15,
        7,
        'İleri',
        'Olay: (F) İl Özel İdaresinin yıl içi bütçesinde personel gideri dışı bir fonksiyonel sınıflandırmanın ikinci düzeyleri arasında ödenek aktarımı ihtiyacı doğmuştur. Aynı hafta içinde il özel idaresi ile bir müteahhit arasında vergi/resim/harç dışında kalan bir dava konusu uyuşmazlığın sulh yoluyla (anlaşmayla) tasfiye edilmesi gündeme gelmiştir.\n\n5302 sayılı Kanun m.26’ya göre her iki işleme karar vermeye yetkili organ hangisidir?',
        [
          'Her ikisinde de il genel meclisi',
          'Her ikisinde de il encümeni (ancak büyük ölçekli veya taşınmaz/borçlanma sınırı dışındaki meclis yetkileri saklıdır)',
          'Aktarmada vali, sulhta meclis başkanı',
          'Her ikisinde de Sayıştay',
          'Aktarmada genel sekreter, sulhta kaymakam',
        ],
        1,
        '5302 sayılı Kanun m.26/d ve m.26/f gereğince bütçede fonksiyonel sınıflandırmanın ikinci düzeyleri arasında aktarma yapmak ve vergi, resim ve harçlar dışında kalan dava konusu uyuşmazlıkların anlaşma ile tasfiyesine karar vermek il encümeninin görevidir (not: belediyelerde 5393 m.18/h belli tutar üstü sulhları meclise bırakırken, 5302 m.26/f il encümenine yetki verir).',
        '5302 s. K. m. 26'
      ),
      q(
        15,
        8,
        'İleri',
        'Olay: (G) İl Genel Meclisi tarafından encümene seçilen bir meclis üyesi, 5302 m.25’teki görev süresinin 4. ayında meclis üyeliğinden istifa etmiş; ayrıca valinin birim amirleri arasından seçtiği 2 encümen üyesinden biri de emekli olmuştur.\n\n5302 sayılı Kanun m.25 ve m.28 çerçevesinde boşalan bu encümen üyeliklerinin nasıl tamamlanacağı hakkında hangisi doğrudur?',
        [
          'Encümen kalan 5 üyeyle yıl sonuna kadar devam eder, yeni üye seçilmez.',
          'Meclis üyesinin yerine doğrudan vali atama yapar.',
          'Boşalan meclis kökenli encümen üyeliği için il genel meclisi gizli oyla kalan süreyi tamamlamak üzere yeni üye seçer; emekli olan birim amiri yerine ise vali birim amirleri arasından kalan süre için yeni üye görevlendirir.',
          'Her iki boşalma için de yeni mahalli seçim beklenir.',
          'Boşalan üyeliklere genel sekreter yardımcıları otomatik girer.',
        ],
        2,
        '5302 sayılı Kanun m.25 uyarınca encümendeki meclis üyeleri her yıl il genel meclisince seçilir, memur üyeler ise valice belirlenir. Kendi kaynağında boşalma hâlinde aynı makamlarca (meclisten seçilenler için meclis, memur üyeler için vali) kalan süreyi tamamlamak üzere yenisi seçilir/görevlendirilir.',
        '5302 s. K. m. 25'
      ),
      q(
        15,
        9,
        'İleri',
        '5302 sayılı Kanun m.27 uyarınca encümen toplantısına **encümen başkanı ve üyeleri dışından** katılabilecek kişiler ve toplantı gizliliği hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Encümen toplantıları tıpkı meclis gibi halka açıktır ve her vatandaş katılabilir.',
          'Encümen toplantılarına yalnızca meclis üyeleri izleyici olarak katılabilir.',
          'Encümen toplantılarına hiçbir memur çağrılamaz.',
          'Encümen toplantılarına gündemdeki konularla ilgili olarak ilgili birim amirleri vali tarafından bilgi almak üzere davet edilebilir; ancak oylamaya katılamazlar ve encümen toplantıları halka açık değildir.',
          'İlçe kaymakamları tüm encümen toplantılarına oy hakkıyla katılır.',
        ],
        3,
        '5302 sayılı Kanun m.27 uyarınca encümen gündemindeki konularla ilgili olarak vali tarafından ilgili birim amirleri görüş ve bilgi almak üzere toplantıya çağrılabilir; ancak encümen kararları üyelerin katılımıyla alınır ve meclis toplantılarındaki aleniyet kuralı encümende uygulanmaz.',
        '5302 s. K. m. 27'
      ),
      q(
        15,
        10,
        'Orta',
        '5302 sayılı Kanun m.28 uyarınca il encümeni başkanı ve üyelerine verilecek **aylık ödenekler** ile ilgili olarak aşağıdakilerden hangisi doğrudur?',
        [
          'Encümenin memur üyelerine de meclis üyeleriyle aynı miktarda tam ödenek verilir.',
          'Encümen üyelerine hiçbir ödenek verilmez.',
          'Ödeneği yalnızca valilik bütçesinden İçişleri Bakanlığı öder.',
          'İl encümeni başkan ve üyeleri ödenek miktarını kendi aralarında belirler.',
          '5302 m.28’de meclisten seçilen encümen üyelerine belirli gösterge üzerinden aylık ödenek ödeneceği, encümenin memur üyelerine ise bu tutarın yarısının ödeneceği düzenlenmiştir.',
        ],
        4,
        '5302 sayılı Kanun m.28 (ve 5393 m.36 paraleli) gereğince il encümeninin seçilmiş üyelerine kanunda öngörülen gösterge rakamının aylık katsayıyla çarpımı tutarında aylık ödenek ödenir; encümenin memur üyelerine ise (vali hariç, genel sekreter ve birim amiri üyelere) bu miktarın **yarısı** ödenir.',
        '5302 s. K. m. 28'
      ),
      q(
        15,
        11,
        'İleri',
        'Olay: (H) İl Encümeninin toplantısında gündem dışı olarak encümenin seçilmiş üyelerinden biri, kendi köyüne ek asfalt ödeneği ayrılması teklifini doğrudan gündeme sokmak istemiştir.\n\n5302 sayılı Kanun m.27 uyarınca **il encümeninin gündemini hazırlama ve gündeme madde teklif etme** usulü nasıldır?',
        [
          'Encümen gündemi vali tarafından hazırlanır; encümen üyeleri de gündem maddesi teklif edebilir (vali tarafından uygun görülenler veya kanun gereği gündeme alınır).',
          'Encümen gündemini yalnızca genel sekreter hazırlar; vali değiştiremez.',
          'Encümen gündemini il genel meclisi başkanı belirler.',
          'Encümen üyeleri hiçbir şekilde gündem maddesi teklif edemez.',
          'Gündem kura yoluyla belirlenir.',
        ],
        0,
        '5302 sayılı Kanun m.27’ye göre encümen gündemi **vali tarafından** hazırlanır ve encümen üyeleri de gündem maddesi teklif edebilirler (ancak 5393 m.35’teki belediyede "başkanın uygun görüşü ile" şartı yer alırken 5302 m.27’de "encümen üyeleri gündem maddesi teklif edebilir" ifadesi yer alır).',
        '5302 s. K. m. 27'
      ),
      q(
        15,
        12,
        'İleri',
        'Olay: (I) İl Özel İdaresinde il encümeninin aldığı kararla il özel idaresine ait bir dinlenme tesisi 4 yıl süreyle özel bir işletmeciye kiraya verilmiştir.\n\n5302 sayılı Kanun m.10/e ve m.26/g hükümlerine göre bu kiralama işleminin hukuki geçerliliği nedir?',
        [
          'Süresi 3 yılı aşan (4 yıllık) kiralama kararı il encümeninin değil il genel meclisinin görev ve yetkisinde olduğundan, encümenin aldığı 4 yıllık kiralama kararı yetki yönünden hukuka aykırıdır.',
          'Encümen 10 yıla kadar kiralama yapabilir.',
          '3 yılı aşan kiralamalarda vali tek başına karar verir.',
          'İl özel idaresi taşınmazları hiçbir şekilde kiraya verilemez.',
          '4 yıllık kiralamaya yalnızca ilçe kaymakamı karar verir.',
        ],
        0,
        '5302 sayılı Kanun m.26/g uyarınca il encümeni taşınmazların süresi **üç yılı geçmemek üzere** kiralanmasına karar verebilir; süresi 3 yılı aşan kiralamalara karar verme yetkisi ise m.10/e uyarınca **il genel meclisine** aittir.',
        '5302 s. K. m. 10/e, m. 26/g'
      ),
      q(
        15,
        13,
        'İleri',
        'Olay: (J) İl Özel İdaresinde vali, encümenin bir kararını kanuna aykırı bularak bir sonraki toplantıda tekrar görüşülmesini istemiş; encümenin ısrarı üzerine kararın uygulanmasını durdurup 7. günde yürütmeyi durdurma talebiyle idari yargıya başvurmuştur.\n\n5302 sayılı Kanun m.27 uyarınca valinin başvurduğu yargı mercii bu itirazı en geç ne kadar sürede karara bağlar?',
        [
          'En geç 3 gün içinde',
          'En geç 15 iş günü içinde karara bağlanır ve karar kesindir.',
          'En geç 6 ay içinde',
          'En geç 1 yıl içinde',
          'Yargı mercii süre sınırlamasına tabi değildir.',
        ],
        1,
        '5302 sayılı Kanun m.27 uyarınca valinin encümen ısrar kararına karşı yürütmeyi durdurma talebiyle 10 gün içinde idari yargıya başvurması hâlinde, yargı mercii bu itirazı **on beş iş günü** içinde karara bağlar ve karar kesindir.',
        '5302 s. K. m. 27'
      ),
      q(
        15,
        14,
        'İleri',
        'Olay: (K) İl Encümeninin toplantısında, encümenin meclis kökenli bir üyesinin üçüncü derece (yeğen veya dayı) akrabasıyla ilgili olmayan, ancak birinci derece kardeşiyle ilgili bir taşınmaz takası dosyası görüşülmektedir.\n\n5302 sayılı Kanun m.20 ve m.27 çerçevesinde bu encümen üyesinin toplantıya katılımı hakkında ne söylenebilir?',
        [
          'Üye kardeşiyle ilgili dosyada da oy kullanabilir.',
          'Yasak yalnızca belediye encümenleri için geçerlidir.',
          '5302 m.20’deki görüşmelere katılma yasağı (kendisi, ikinci derece dâhil kan ve kayın hısımları ve evlatlıkları) encümen üyeleri ve encümen toplantıları için de hukukun genel ve dürüst yönetim ilkesi gereği geçerlidir; kardeş 2. derece kan hısmı olduğundan üye o işin görüşüldüğü toplantıya/oylamaya katılamaz.',
          'Sadece eşler için yasak vardır, kardeşler dâhil değildir.',
          'Katılmasına izin vermek valinin takdirindedir.',
        ],
        2,
        'İdare hukukunda tarafsızlık ilkesi ve 5302 m.20 (meclis için açık yasak, kıyasen ve dürüst yönetim ilkesi gereği encümende de uygulanır) uyarınca kardeş ikinci derece kan hısmıdır; encümen üyesi ikinci derece dâhil kan ve kayın hısımlarını doğrudan ilgilendiren işin görüşme ve oylamasına katılamaz.',
        '5302 s. K. m. 20, m. 27'
      ),
      q(
        15,
        15,
        'İleri',
        'Olay: (L) İl Özel İdaresinde il encümeni, belediye sınırları dışında kalan bir kırsal lokantaya 5302 m.55 ve Kabahatler Kanunu çerçevesinde idari para cezası kesmiş; ayrıca il genel meclisi de aynı konuda kendi meclis kararıyla doğrudan ikinci bir para cezası vermiştir.\n\n5302 sayılı Kanun m.10, m.26/e ve m.55 açısından hangi organın işlemi yetki yönünden hukuka aykırıdır?',
        [
          'Encümenin ceza kesme yetkisi yoktur, meclis kesmelidir.',
          'Her iki organ da aynı anda ceza kesebilir.',
          'Ceza kesme yetkisi genel sekretere aittir.',
          'Kanunlarda ve il genel meclisi kararlarında öngörülen cezaları verme yetkisi 5302 m.26/e ve m.55 uyarınca **il encümenine** ait olduğundan, il genel meclisinin doğrudan idari para cezası uygulaması tesis etmesi yetki yönünden hukuka aykırıdır.',
          'Kırsal lokantalara yalnızca ilçe belediyesi ceza kesebilir.',
        ],
        3,
        '5302 sayılı Kanun m.26/e gereğince kanunlarda öngörülen cezaları vermek **il encümeninin** görevidir. İl genel meclisi genel düzenleme/yönetmelik kabul eder, birel idari yaptırım (para cezası) kararı alma yetkisi encümenindir.',
        '5302 s. K. m. 26/e, m. 55'
      ),
      q(
        15,
        16,
        'Orta',
        '5302 sayılı Kanun m.27’ye göre il encümeni olağan olarak en az hangi sıklıkta toplanır ve acil durumlarda toplantıya çağırma yetkisi kimdedir?',
        [
          'Ayda bir toplanır; meclis başkanı çağırır.',
          'On beş günde bir toplanır; genel sekreter çağırır.',
          'İki ayda bir toplanır; kaymakam çağırır.',
          'Üç ayda bir toplanır; vali çağırır.',
          'Haftada bir defadan az olmamak üzere önceden belirlenen gün ve saatte toplanır; acil durumlarda encümeni vali toplantıya çağırabilir.',
        ],
        4,
        '5302 sayılı Kanun m.27 gereğince il encümeni, haftada bir defadan az olmamak üzere önceden belirlenen gün ve saatte toplanır; vali acil durumlarda encümeni toplantıya çağırabilir.',
        '5302 s. K. m. 27'
      ),
      q(
        15,
        17,
        'İleri',
        'Olay: (M) İl Özel İdaresinde il encümeni, yılın başından beri düzenli haftalık toplantılarını yaparken, valinin encümene havale ettiği bir proje fizibilite raporu hakkında encümen görüş bildirmeyi reddetmiştir.\n\n5302 sayılı Kanun m.26/i uyarınca il encümeninin vali tarafından havale edilen konulardaki yükümlülüğü nedir?',
        [
          'Vali tarafından havale edilen konularda görüş bildirmek 5302 m.26/i’de açıkça sayılmış olan il encümeni görevleri arasındadır.',
          'Encümen yalnızca meclis tarafından gönderilen konuları görüşür, valinin havale ettiği konuları görüşmez.',
          'Vali encümene hiçbir konu havale edemez.',
          'Görüş bildirme yetkisi yalnızca il genel meclisi başkanınındır.',
          'Encümen ancak üçte iki çoğunlukla kabul ederse valinin konusunu görüşür.',
        ],
        0,
        '5302 sayılı Kanun m.26/i bendinde "Vali tarafından havale edilen konularda görüş bildirmek" açıkça il encümeninin görev ve yetkileri arasında sayılmıştır.',
        '5302 s. K. m. 26/i'
      ),
      q(
        15,
        18,
        'İleri',
        'Olay: (N) İl Özel İdaresinin 7 üyeli encümeni, valinin görevli olması nedeniyle genel sekreterin başkanlığında ve 5 üyenin katılımıyla toplanmıştır. Toplantıda valinin birim amirleri arasından seçtiği 2 encümen üyesinin oylamaya katılıp katılamayacağı sorulmuştur.\n\n5302 sayılı Kanun m.25 ve m.27 uyarınca encümenin memur üyelerinin oy hakkı nasıldır?',
        [
          'Memur üyeler encümende yalnızca danışman sıfatıyla bulunur, oy kullanamazlar.',
          'Encümendeki genel sekreter ve valinin birim amirleri arasından seçtiği 2 üye dâhil tüm 7 encümen üyesi eşit oy hakkına sahiptir.',
          'Memur üyeler yalnızca bütçe konularında oy kullanabilir.',
          'Memur üyelerin oyları yarım oy sayılır.',
          'Genel sekreter başkanlık ettiğinde kendi oyunu kullanamaz.',
        ],
        1,
        '5302 sayılı Kanun m.25’te belirlenen 7 encümen üyesinin tamamı (vali, genel sekreter, meclisten seçilen 3 üye ve valinin seçtiği 2 birim amiri) encümenin asıl ve eşit oy hakkına sahip üyeleridir.',
        '5302 s. K. m. 25, m. 27'
      ),
      q(
        15,
        19,
        'İleri',
        'Olay: (O) İl Özel İdaresinde bir köy okulunun ihalesiyle ilgili bütçe tertibinde ödenek yetmeyince, bütçedeki "öngörülmeyen giderler ödeneği"nden harcama yapılması kararlaştırılacaktır.\n\n5302 sayılı Kanun m.26/c uyarınca öngörülmeyen giderler ödeneğinin harcama yerlerini belirleme yetkisi kime aittir?',
        [
          'Genel sekretere',
          'Valinin tek başına imzasına',
          'İl encümenine',
          'İl genel meclisinin ihtisas komisyonuna',
          'İlçe özel idare müdürüne',
        ],
        2,
        '5302 sayılı Kanun m.26/c’de "Öngörülmeyen giderler ödeneğinin harcama yerlerini belirlemek" açıkça il encümeninin görev ve yetkisi olarak düzenlenmiştir.',
        '5302 s. K. m. 26/c'
      ),
      q(
        15,
        20,
        'İleri',
        'Olay: (P) İlinde il encümeni üyelerinin seçimi için il genel meclisinde oylama yapılacaktır. Meclis başkanı oylamayı zamandan kazanmak için açık el kaldırma usulüyle yaptırmış ve aynı parti grubundan 3 kişiyi seçtirmiştir.\n\n5302 sayılı Kanun m.25 ve m.13 çerçevesinde encümen seçiminin oylama şekli hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Encümen seçiminin açık oyla yapılması geçerlidir.',
          'Meclisten seçilecek 3 encümen üyesi için de partilerin oranı kadar kontenjan ayrılması şarttır.',
          'Encümen üyelerini il genel meclisi değil vali seçer.',
          '5302 m.25’e göre il genel meclisi kendi üyeleri arasından 3 encümen üyesini her yıl **gizli oyla** seçer (belediyelerdeki 5393 m.33 ile paraleldir; oranlı temsil zorunluluğu ihtisas/denetim komisyonlarında aranır, encümende aranmaz; ancak açık oylama gizli oy kuralına aykırıdır).',
          'Encümen üyeleri 2 yıllığına seçilir.',
        ],
        3,
        '5302 sayılı Kanun m.25 (ve 5393 m.33) uyarınca il genel meclisinin kendi üyeleri arasından seçeceği 3 encümen üyesi her yıl **gizli oyla** seçilir (gizli oy yapılmaması şekil sakatlığıdır). Dikkat edilmesi gereken diğer sınav noktası ise ihtisas ve denetim komisyonlarından farklı olarak encümen seçiminde parti gruplarına oranlı temsil zorunluluğunun olmamasıdır.',
        '5302 s. K. m. 25'
      ),
    ],
  },
  {
    id: 'kanun-5302-test-16',
    testNumber: 16,
    title: 'Test 16 · Vali, Genel Sekreterlik, İlçe Özel İdaresi ve Norm Kadro',
    articleRange: 'm. 29–36',
    focusSummary:
      'Valinin il özel idaresindeki görev ve yetkileri, valinin görev ve yetkilerini genel sekretere veya ilçelerde kaymakamlara devri (m. 32), teşkilat birimlerinin meclis kararıyla kurulması, kaymakama bağlı ilçe özel idare teşkilatı, genel sekreterin atanma usulü (m. 36) ve personel gideri sınırı.',
    durationMinutes: 25,
    questions: [
      q(
        16,
        1,
        'İleri',
        'Olay: (A) İlinde Vali, il özel idaresinin iş yükünü hafifletmek amacıyla il özel idaresine ait imar ve yol bakım işlemlerine ilişkin yetkilerinden bir kısmını devretmek istemektedir.\n\n5302 sayılı Kanun m.32 uyarınca vali, görev ve yetkilerinden bir kısmını uygun gördüğü takdirde kimlere devredebilir?',
        [
          'Yöneticilik sıfatı bulunan il özel idaresi görevlileri ile ilçelerde kaymakamlara',
          'Yalnızca il genel meclisi başkanına',
          'İl encümeninin seçilmiş meclis üyelerine',
          'Köy muhtarlarına ve ihtiyar meclislerine',
          'Sadece il merkez belediye başkanına',
        ],
        0,
        '5302 sayılı Kanun m.32’nin açık hükmüne göre "Vali, görev ve yetkilerinden bir kısmını uygun gördüğü takdirde, yöneticilik sıfatı bulunan il özel idaresi görevlileri ile ilçelerde kaymakamlara devredebilir."',
        '5302 s. K. m. 32'
      ),
      q(
        16,
        2,
        'İleri',
        'Olay: (B) İl Özel İdaresinde genel sekreter kadrosuna yeni bir atama yapılacaktır. İlin valisi tarafından aday önerilmiş, ancak il genel meclisi "genel sekreteri bizim seçmemiz gerekir" diyerek atama sürecine itiraz etmiştir.\n\n5302 sayılı Kanun m.36 uyarınca il özel idaresi genel sekreteri hangi usulle ve kim tarafından atanır?',
        [
          'İl genel meclisinin gizli oylamasıyla seçilir.',
          'Genel sekreter, valinin teklifi ve İçişleri Bakanının onayı ile atanır (il özel idaresinin diğer personeli ise vali tarafından atanır).',
          'İl encümeninin kararı üzerine vali tarafından atanır.',
          'Doğrudan il genel meclisi başkanı tarafından atanır.',
          'Çevre, Şehircilik ve İklim Değişikliği Bakanı tek başına atar.',
        ],
        1,
        '5302 sayılı Kanun m.36 gereğince il özel idaresi personeli vali tarafından atanır; ancak **genel sekreter**, valinin teklifi ve İçişleri Bakanının onayı ile atanır (5216’da büyükşehir genel sekreteri başkanın teklifiyle ÇŞİDB tarafından atanırken, 5302 m.36’da valinin teklifi ve İçişleri Bakanının onayı geçerlidir).',
        '5302 s. K. m. 36'
      ),
      q(
        16,
        3,
        'İleri',
        'Olay: (C) İlinde ilçe merkezlerinin il merkezine uzak ve dağınık olması nedeniyle köylere hizmet götürme ve il özel idaresi işlerinin ilçede yerinden takibi için ilçe düzeyinde teşkilat kurulması düşünülmektedir.\n\n5302 sayılı Kanun m.35’in son fıkrası uyarınca ilçelerde kurulabilecek il özel idare teşkilatının hiyerarşik bağlılığı ve niteliği nedir?',
        [
          'İlçelerde belediye başkanına bağlı il özel idare şubeleri kurulur.',
          'İlçelerde il genel meclisi başkanına bağlı ayrı tüzel kişilikler kurulur.',
          'İlçelerde, il özel idaresi işlerini yürütmek üzere **kaymakama bağlı** ilçe özel idare teşkilatı oluşturulabilir.',
          'İlçelerde yalnızca köy muhtarlarına bağlı müdürlükler açılır.',
          '5302 sayılı Kanun ilçelerde özel idare teşkilatı kurulmasını yasaklamıştır.',
        ],
        2,
        '5302 sayılı Kanun m.35’in son fıkrasına göre "İlçelerde, il özel idaresi işlerini yürütmek üzere **kaymakama bağlı** ilçe özel idare teşkilatı oluşturulabilir." Kaymakam, ilçe sınırları içinde il özel idaresinin hizmet ve yatırımlarını bu teşkilat üzerinden yürütür.',
        '5302 s. K. m. 35'
      ),
      q(
        16,
        4,
        'İleri',
        'Olay: (D) İl Özel İdaresi teşkilatında yeni bir "Yol ve Ulaşım Hizmetleri Müdürlüğü" ile "Kültür ve Turizm Birimi" kurulması gündeme gelmiştir. Vali, birimlerin kurulmasına kendi valilik oluruyla karar vermiştir.\n\n5302 sayılı Kanun m.35 uyarınca il özel idaresi teşkilat birimlerinin kurulması, kaldırılması veya birleştirilmesi yetkisi kime aittir?',
        [
          'Doğrudan valiye',
          'Genel sekretere',
          'İl encümenine',
          'Norm kadro ilke ve standartlarına uygun olarak **il genel meclisinin kararı** ile kurulur, kaldırılır veya birleştirilir.',
          'İçişleri Bakanlığı Teftiş Kuruluna',
        ],
        3,
        '5302 sayılı Kanun m.35’e göre il özel idaresi teşkilatı genel sekreterlik, mali işler, sağlık, tarım, imar, insan kaynakları ve hukuk işleri birimlerinden oluşur; ilin nüfus ve gelişme durumuna göre norm kadro ilke ve standartlarına uygun olarak diğer birimlerin kurulması, kaldırılması veya birleştirilmesi **il genel meclisinin kararıyla** olur.',
        '5302 s. K. m. 35'
      ),
      q(
        16,
        5,
        'Orta',
        '5302 sayılı Kanun m.29 ve m.30 uyarınca **valinin** il özel idaresi içindeki konumu ve temel görevleri hakkında aşağıdakilerden hangisi **yanlıştır**?',
        [
          'Vali, il özel idaresinin başı ve tüzel kişiliğinin temsilcisidir.',
          'İl özel idaresini devlet dairelerinde, törenlerde, davacı veya davalı olarak yargı yerlerinde temsil etmek valinin görevidir.',
          'İl encümenine başkanlık etmek valinin görevidir.',
          'İl özel idaresine yapılan şartsız bağışları kabul etmek valinin görevidir.',
          'İl genel meclisinin seçilmiş başkanının görev süresini kısaltmak veya meclis gündemini tamamen yasaklamak valinin yetkisindedir.',
        ],
        4,
        'Vali il özel idaresinin başı, tüzel kişiliğinin temsilcisi ve il encümeninin başkanıdır (m.29–30); ancak il genel meclisinin seçilmiş başkanının görev süresini kısaltamaz veya meclis yetkilerini ortadan kaldıramaz.',
        '5302 s. K. m. 29, m. 30'
      ),
      q(
        16,
        6,
        'İleri',
        'Olay: (E) İl Özel İdaresinde nüfusu 420.000 olan ilde vali, il özel idaresinin artan yatırımları nedeniyle 2 adet "Genel Sekreter Yardımcısı" kadrosu ihdas ettirip atama yapmak istemektedir.\n\n5302 sayılı Kanun m.35 ve m.36’daki büyükşehir olan/olmayan ve nüfus ölçütüne bağlı genel sekreter yardımcısı kuralı nasıldır?',
        [
          'Büyükşehir belediyesi bulunmayan illerde genel sekreter yardımcısı kadrosu nüfusa göre belirlenir: 5302 m.35 uyarınca norm kadro esasları ve il genel meclisi çerçevesinde, genel sekretere yardımcı olmak üzere il nüfusu 500.000’in altında olan illerde en fazla 1, 500.000’in üzerinde olan illerde en fazla 2 genel sekreter yardımcısı bulunabilir; dolayısıyla 420.000 nüfuslu ilde 2 genel sekreter yardımcısı atanamaz.',
          'Her il özel idaresinde nüfusa bakılmaksızın en fazla 5 genel sekreter yardımcısı atanır.',
          'İl özel idarelerinde hiçbir zaman genel sekreter yardımcısı kadrosu bulunmaz.',
          'Genel sekreter yardımcılarını İçişleri Bakanı doğrudan seçer.',
          'Nüfusu 100.000’i aşan illerde 4 genel sekreter yardımcısı atanır.',
        ],
        0,
        '5302 sayılı Kanun m.35/36 ve norm kadro esasları çerçevesinde büyükşehir dışı illerde genel sekreterlik teşkilatında genel sekreter yardımcısı sayısı il nüfusuna göre belirlenir (il nüfusu 500.000 veya altı olan illerde veya ilgili norm kadro sınıfında 1, 500.000’in üzerindekilerde ise 2 kadro sınırı uygulanır; ayrıca norm kadro sınırlarının meclis/vali kararıyla aşılması mümkün değildir).',
        '5302 s. K. m. 35, m. 36'
      ),
      q(
        16,
        7,
        'İleri',
        'Olay: (F) İl Özel İdaresinde, il genel meclisinin izni olmaksızın genel sekreter tarafından şartlı bir bağış kabul edilmiş; buna karşılık aynı hafta il özel idaresine yapılan şartsız bir nakit bağış da vali tarafından meclise sorulmadan doğrudan kabul edilmiştir.\n\n5302 sayılı Kanun m.10/g ve m.30/g hükümleri uyarınca bu iki bağış işleminin hukuki değerlendirmesi nedir?',
        [
          'Her iki bağış da genel sekreterin imzasıyla geçerlidir.',
          'Şartsız bağışları kabul etmek valinin görev ve yetkisindedir (dolayısıyla geçerlidir); buna karşın şartlı bağışların kabulü 5302 m.10/g uyarınca **il genel meclisinin** yetkisinde olduğundan genel sekreterin şartlı bağışı kabul etmesi yetkisizlik nedeniyle hukuka aykırıdır.',
          'Her iki bağışı da il genel meclisi kabul etmek zorundadır.',
          'Şartlı bağışları vali, şartsız bağışları encümen kabul eder.',
          'İl özel idareleri hiçbir şekilde bağış kabul edemez.',
        ],
        1,
        '5302 sayılı Kanun m.30/g gereğince şartsız bağışları kabul etmek **valinin** görevidir; buna karşılık m.10/g gereğince **şartlı bağışları kabul etmek** il genel meclisinin görevidir (5393 m.18/g ve m.38/l ile paraleldir).',
        '5302 s. K. m. 10/g, m. 30/g'
      ),
      q(
        16,
        8,
        'İleri',
        'Olay: (G) İl Özel İdaresinin yıllık toplam personel giderleri, gerçekleşen en son yıl bütçe gelirlerinin Vergi Usul Kanunu uyarınca belirlenen yeniden değerleme oranıyla artırılan tutarının **%36’sına** ulaşmıştır. Bunun üzerine il özel idaresi yeni norm kadrolu memur alımı yapmak istemektedir.\n\n5302 sayılı Kanun m.36’daki personel gideri sınırı açısından bu alım mümkün müdür?',
        [
          'Evet, il özel idarelerinde personel sınırı %40’tır.',
          'Evet, il özel idareleri hiçbir personel gider sınırına tabi değildir.',
          'Hayır; 5302 m.36 uyarınca il özel idaresinin yıllık toplam personel giderleri gerçekleşen en son yıl bütçe gelirlerinin yeniden değerleme oranıyla artırılacak miktarının **%30’unu aşamaz**; oran %30’un altına ininceye kadar ilave personel istihdamı yapılamaz.',
          'Evet, vali izin verirse %50’ye kadar çıkabilir.',
          'Personel sınırı yalnızca sözleşmeli personeli kapsar.',
        ],
        2,
        '5302 sayılı Kanun m.36 gereğince il özel idaresinin yıllık toplam personel giderleri, gerçekleşen en son yıl bütçe gelirlerinin VUK yeniden değerleme oranıyla artırılacak miktarının **yüzde otuzunu (%30)** aşamaz. (%40 istisnası yalnızca 5393 m.49 kapsamında nüfusu 10.000’in altındaki belediyeler içindir, il özel idarelerinde her zaman %30’dur!).',
        '5302 s. K. m. 36'
      ),
      q(
        16,
        9,
        'İleri',
        'Olay: (H) İl Özel İdaresinde uzmanlık gerektiren bilişim ve proje mühendisliği hizmetlerinde 657 sayılı Kanuna tabi kadrolu memur istihdamı dışında **sözleşmeli personel** çalıştırılması düşünülmektedir.\n\n5302 sayılı Kanun m.36 uyarınca il özel idaresinde sözleşmeli personel çalıştırılmasının temel şartı nedir?',
        [
          'İl özel idarelerinde sözleşmeli personel çalıştırılması tamamen yasaktır.',
          'Sözleşmeli personel yalnızca il encümeninin kararıyla norm kadro dışı çalıştırılır.',
          'Sözleşmeli personel alımı için mutlaka ilçe kaymakamının ayrı bütçe açması gerekir.',
          'Norm kadroya uygun olarak çevre, sağlık, veterinerlik, teknik, hukuk, ekonomi, bilişim ve iletişim gibi alanlarda uzman ve teknik personel yıllık sözleşme ile (ücretleri il genel meclisince belirlenmek ve ilgili kanuni tavanlara uyulmak suretiyle) çalıştırılabilir.',
          'Yalnızca genel sekreter sözleşmeli olarak çalıştırılabilir.',
        ],
        3,
        '5302 sayılı Kanun m.36 (5393 m.49 ile paralel düzenleme) uyarınca il özel idaresinde norm kadroya uygun olarak teknik, hukuk, sağlık, ekonomi, bilişim, planlama gibi alanlarda avukat, mimar, mühendis, veteriner vb. unvanlarda tam zamanlı veya kısmi zamanlı sözleşmeli personel istihdam edilebilir.',
        '5302 s. K. m. 36'
      ),
      q(
        16,
        10,
        'İleri',
        'Olay: (I) İl Özel İdaresinde görev yapan memurlara, çalışma performanslarının yükselmesi amacıyla ikramiye ödenmesi gündeme gelmiştir.\n\n5302 sayılı Kanun m.36’daki performans/ikramiye kuralı aşağıdakilerden hangisidir?',
        [
          'Tüm memurlara yıl sonunda mutlaka 4 maaş ikramiye verilir.',
          'Sözleşmeli ve işçi statüsündeki personele her ay ikramiye ödenir.',
          'Memurlara ikramiye ödenmesine yalnızca il genel meclisi başkanı tek başına karar verir.',
          'İl özel idaresinde memurlara hiçbir koşulda ikramiye verilemez.',
          'Sözleşmeli ve işçi statüsünde çalışanlar hariç il özel idaresi memurlarına, başarı durumlarına göre toplam memur sayısının %10’unu geçmemek ve valinin teklifi üzerine il genel meclisinin kararıyla yılda en fazla iki kez kanuni sınırlar dâhilinde ikramiye ödenebilir.',
        ],
        4,
        '5302 sayılı Kanun m.36 uyarınca sözleşmeli ve işçi statüsünde çalışanlar hariç olmak üzere il özel idaresi memurlarına, başarı durumlarına göre toplam memur sayısının %10’unu geçmemek ve kanunda belirtilen aylık katsayı-gösterge sınırları içinde kalmak kaydıyla, **valinin teklifi üzerine il genel meclisi kararıyla** yılda en fazla iki kez ikramiye ödenebilir.',
        '5302 s. K. m. 36'
      ),
      q(
        16,
        11,
        'Orta',
        '5302 sayılı Kanun m.35’e göre aşağıdakilerden hangisi il özel idaresi merkez teşkilatında yer alması Kanun’da öngörülen temel birimler arasında **yer almaz**?',
        [
          'İlçe Belediye Zabıta Müdürlüğü',
          'Genel Sekreterlik',
          'Mali işler birimi',
          'İmar birimi',
          'Hukuk işleri ve insan kaynakları birimleri',
        ],
        0,
        '5302 sayılı Kanun m.35’te il özel idaresi teşkilatının genel sekreterlik, mali işler, sağlık, tarım, imar, insan kaynakları ve hukuk işleri birimlerinden oluştuğu belirtilmiştir; "İlçe Belediye Zabıta Müdürlüğü" belediyelere ait bir birimdir.',
        '5302 s. K. m. 35'
      ),
      q(
        16,
        12,
        'İleri',
        'Olay: (J) İl Özel İdaresi Genel Sekreteri, yürütme organı olan valinin belirlediği bir politika doğrultusunda kendisine bağlı birim amirlerinin görev dağılımını koordine etmekte; aynı zamanda il özel idaresinin bir harcama işleminde üst yönetici sıfatının kime ait olduğu tartışılmaktadır.\n\n5018 sayılı Kamu Mali Yönetimi ve Kontrol Kanunu ile 5302 sayılı Kanun m.30 ve m.35 birlikte değerlendirildiğinde il özel idaresinde **üst yönetici** kimdir?',
        [
          'İl genel meclisi başkanı',
          'Vali (5018 m.11 uyarınca il özel idarelerinde üst yönetici validir; genel sekreter ise valinin idari yardımcısı ve teşkilatın yürütme amiridir)',
          'Genel sekreter',
          'Mali hizmetler birim amiri',
          'İl encümeninin en yaşlı üyesi',
        ],
        1,
        '5018 sayılı Kanun m.11’e göre mahalli idarelerde (il özel idaresinde **vali**, belediyelerde belediye başkanı) üst yönetici validir; 5302 m.29–30 gereği de vali il özel idaresinin başı ve tüzel kişiliğinin temsilcisidir. Genel sekreter m.35 kapsamında il özel idaresi hizmetlerini **vali adına** ve onun emirleri yönünde yürütür.',
        '5302 s. K. m. 29, m. 35; 5018 s. K. m. 11'
      ),
      q(
        16,
        13,
        'İleri',
        'Olay: (K) İl Özel İdaresinde il genel meclisi tarafından seçilen meclis başkanı, valinin bulunmadığı bir dönemde il özel idaresinin kamu kurumuyla yapacağı bir araç tahsis sözleşmesini imzalayarak idareyi temsil etmek istemiştir.\n\n5302 sayılı Kanun m.11 ve m.29–30 uyarınca meclis başkanının bu temsil yetkisi var mıdır?',
        [
          'Evet, meclis başkanı il özel idaresinin ikinci temsilcisidir.',
          'Evet, vali yoksa il genel meclisi başkanı doğrudan vali vekili olur.',
          'Hayır; il özel idaresi tüzel kişiliğinin temsilcisi ve yürütme organının başı validir (m.29–30); valinin yokluğunda mülki idare/il özel idaresi yürütme işleri vali vekili ve m.32/35 uyarınca genel sekreter veya yetkili görevlilerce yürütülür; il genel meclisi başkanı sadece meclis organının başkanıdır.',
          'Evet, il encümeni izin verirse meclis başkanı sözleşme imzalar.',
          'Evet, yalnızca 100.000 TL altındaki sözleşmeleri imzalayabilir.',
        ],
        2,
        '5302 sayılı Kanun sistematiğinde il genel meclisi başkanı yalnızca karar organı olan il genel meclisinin başkanıdır; idarenin başı ve tüzel kişiliğinin temsilcisi ise **validir** (m.29–30). Valinin temsil ve yürütme yetkileri meclis başkanına geçmez.',
        '5302 s. K. m. 11, m. 29, m. 30'
      ),
      q(
        16,
        14,
        'İleri',
        'Olay: (L) İl Özel İdaresinin mülkiyetindeki iş makinelerinin etkin kullanılması ve kırsal yatırım hizmetlerinin yürütülmesi amacıyla valinin teklifi ile norm kadroya uygun yeni bir teknik kadro grubu oluşturulacaktır.\n\n5302 sayılı Kanun m.36 uyarınca il özel idarelerinde uygulanacak norm kadro ilke ve standartları hangi bakanlıkça (ve merkezi kurumlarla iş birliğiyle) belirlenir?',
        [
          'Her il genel meclisi kendi norm kadro standartlarını bağımsız belirler.',
          'İl encümeni tarafından her yıl belirlenir.',
          'Yalnızca Sayıştay tarafından belirlenir.',
          '5302 m.36 ve güncel bakanlık teşkilat mevzuatı uyarınca norm kadro ilke ve standartları Çevre, Şehircilik ve İklim Değişikliği Bakanlığı ile ilgili merkezi kurumlarca (müştereken/koordineli) belirlenir.',
          'İldeki Ticaret Odası tarafından belirlenir.',
        ],
        3,
        '5302 sayılı Kanun m.36’da (ve 703 s. KHK/ilgili teşkilat uyumunda) norm kadro ilke ve standartlarının merkezi düzeyde (Çevre, Şehircilik ve İklim Değişikliği Bakanlığı/ilgili Bakanlık ve merkezi personel birimleri koordinasyonunda) belirleneceği öngörülmüştür; yerel yönetimler bu standartlara uymak zorundadır.',
        '5302 s. K. m. 36'
      ),
      q(
        16,
        15,
        'İleri',
        'Olay: (M) İlinde, bir ilçe kaymakamı ilçedeki köy yollarının bakım ve acil karla mücadele çalışmalarının il özel idaresince hızlı yürütülmesi için kendi ilçesindeki il özel idare birimine talimat vermiş; ancak genel sekreter "ilçe özel idare teşkilatının yalnızca bana bağlı olduğunu, kaymakamın talimat veremeyeceğini" iddia etmiştir.\n\n5302 sayılı Kanun m.35’e göre genel sekreterin bu iddiası hukuka uygun mudur?',
        [
          'Evet, kaymakamlar il özel idaresi işlerine hiç karışamaz.',
          'Evet, ilçe özel idareleri yalnızca il genel meclisi başkanına bağlıdır.',
          'Evet, yalnızca vali talimat verebilir, kaymakam veremez.',
          'Evet, ilçe özel idare teşkilatının başı yalnızca köy muhtarıdır.',
          'Hayır; 5302 m.35’in açık hükmüne göre ilçelerde il özel idaresi işlerini yürütmek üzere **kaymakama bağlı** ilçe özel idare teşkilatı oluşturulabilir ve ilçe özel idare birimi üzerinde kaymakamın emir ve sevk yetkisi vardır (m.32’deki valinin yetki devri de kaymakama yapılabilir).',
        ],
        4,
        '5302 sayılı Kanun m.35’te açıkça ilçelerde il özel idaresi işlerini yürütmek üzere **kaymakama bağlı** ilçe özel idare teşkilatı oluşturulabileceği öngörülmüştür. Ayrıca 5442 sayılı İl İdaresi Kanunu ve 5302 m.32 çerçevesinde de kaymakam ilçede özel idare hizmetlerinin yürütülmesinde yetkili amirdir.',
        '5302 s. K. m. 32, m. 35'
      ),
      q(
        16,
        16,
        'Orta',
        '5302 sayılı Kanun m.30 uyarınca aşağıdakilerden hangisi **valinin** il özel idaresi bütçesiyle ilgili görevlerinden biridir?',
        [
          'Bütçeyi uygulamak; bütçede meclis ve encümenin yetkisi dışında kalan aktarmalara onay vermek',
          'Bütçeyi hiç meclise sunmadan tek başına kesinleştirmek',
          'Kesin hesabı yalnızca encümenle birlikte gizlice onaylamak',
          'Öngörülmeyen giderler ödeneğinin tüm harcama yerlerini tek başına belirlemek',
          'Fonksiyonel sınıflandırmanın ikinci düzeyleri arasında aktarmayı meclis ve encümene sormadan yapmak',
        ],
        0,
        '5302 sayılı Kanun m.30/d uyarınca bütçeyi uygulamak ve bütçede meclis ve encümenin yetkisi dışında kalan aktarmalara onay vermek valinin görevidir (ikinci düzey aktarmalar ve öngörülmeyen giderler ödeneği yer tespiti ise m.26 gereği encümenin görevidir).',
        '5302 s. K. m. 26, m. 30/d'
      ),
      q(
        16,
        17,
        'İleri',
        'Olay: (N) İl Özel İdaresinde yeni atanan genel sekreterin hizmet sorumluluğu ve hesap verme düzeni tartışılmaktadır.\n\n5302 sayılı Kanun m.35’e göre **genel sekreterin** il özel idaresindeki hukuki konumu ve kime karşı sorumlu olduğu aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Genel sekreter il özel idaresi hizmetlerini **vali adına ve onun emirleri yönünde**, mevzuat hükümlerine, il genel meclisi ve il encümeni kararlarına, il özel idaresinin amaç ve politikalarına, stratejik plan ve yıllık çalışma programına göre düzenler ve yürütür; bu hizmetlerin yürütülmesinden **valiye karşı sorumludur**.',
          'Genel sekreter yalnızca il genel meclisi başkanına karşı sorumludur.',
          'Genel sekreter il encümeni tarafından her ay görevden alınabilir.',
          'Genel sekreter belediyedeki başkan vekili ile aynı siyasi statüdedir.',
          'Genel sekreter doğrudan TBMM’ye karşı sorumludur.',
        ],
        0,
        '5302 sayılı Kanun m.35’in 3. fıkrası uyarınca genel sekreter il özel idaresi hizmetlerini vali adına ve onun emirleri yönünde, mevzuata, meclis ve encümen kararlarına, stratejik plan ve çalışma programına göre düzenleyip yürütür ve bu hizmetlerden **valiye karşı sorumludur**.',
        '5302 s. K. m. 35'
      ),
      q(
        16,
        18,
        'İleri',
        'Olay: (O) İl Özel İdaresinde görev yapan bir memur, valinin teklifi üzerine değil il encümeninin kararıyla başka bir belediyeye kalıcı olarak naklen atanmak istenmiştir.\n\n5302 sayılı Kanun m.36 ve 657 sayılı Kanun m.74 çerçevesinde il özel idaresi personelinin atama ve nakil işlemleri hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İl özel idaresi personelini atama ve muvafakat işlemleri il encümeni kararına tabidir.',
          '5302 m.36 gereğince il özel idaresi personeli (genel sekreter hariç) vali tarafından atanır; başka bir kuruma nakilde 657 m.74 uyarınca kurumların muvafakati ve atamaya yetkili amir (il özel idaresinde vali) işlemi esastır.',
          'İl özel idaresi memurları başka kurumlara naklen geçemez.',
          'Naklen atamayı yalnızca il genel meclisi başkanı imzalar.',
          'Memurları köy muhtarları atar.',
        ],
        1,
        '5302 sayılı Kanun m.36’nın ilk cümlesine göre il özel idaresi personeli **vali tarafından** atanır (yalnızca genel sekreter valinin teklifi ve İçişleri Bakanının onayıyla atanır). Nakil ve muvafakat işlemlerinde de yetkili amir validir.',
        '5302 s. K. m. 36; 657 s. K. m. 74'
      ),
      q(
        16,
        19,
        'İleri',
        'Olay: (P) İl Özel İdaresinde vali, il özel idaresi görevlilerinden birine il genel meclisi kararlarını valiliğe gönderildiğinde inceleme ve 7 gün içinde meclise iade etme yetkisini de m.32 kapsamında devretmek istemiştir.\n\n5302 sayılı Kanun m.15, m.32 ve idare hukukunun devredilemez yetki ilkeleri çerçevesinde bu yetki devri hukuken doğru mudur?',
        [
          'Vali il genel meclisine ilişkin tüm yetkilerini doğrudan bir müdüre devredebilir.',
          'Vali yalnızca encümen üyeliğini devredebilir.',
          '5302 m.32 yetki devrine imkân tanısa da, Anayasa ve kanunla doğrudan ilin en yüksek mülki amiri olan valiye vesayet ve anayasal/kanuni makam sıfatıyla tanınan "meclis kararını iade veya meclis kararına karşı yargıya başvurma" gibi münhasır vesayet yetkileri alt kademe il özel idaresi memurlarına devredilemez (ancak kanunda açıkça yer alan idari/icrai yetkiler yöneticilere ve kaymakamlara devredilebilir).',
          'Genel sekreter valinin yerine meclis kararlarını veto edebilir.',
          'Yetki devri ancak il encümeni izniyle tüm yetkilere uygulanır.',
        ],
        2,
        'İdare hukukunda kanunun münhasıran makamın şahsına veya yüksek mülki amir sıfatına (vali) tanıdığı vesayet denetimi yetkileri (meclis kararını hukuka aykırılık sebebiyle iade etme ve ısrara karşı dava açma gibi) alt kademe idare memurlarına devredilemez; m.32’deki devir icrai ve idari yürütme yetkilerini kapsar.',
        '5302 s. K. m. 15, m. 32'
      ),
      q(
        16,
        20,
        'İleri',
        '5302 sayılı Kanun m.31 ve m.35–36 hükümleri uyarınca il özel idaresi personelinin başka bir kamu kurumunda veya ilçe özel idaresinde **geçici görevlendirilmesi** hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İl özel idaresi personeli hiçbir şekilde başka kamu kurumunda geçici görevlendirilemez.',
          'Geçici görevlendirmeyi yalnızca İçişleri Bakanlığı yapabilir.',
          'Geçici görevlendirme yalnızca il genel meclisinin 2/3 kararıyla yapılır.',
          '5302 m.36 (ve 5393 m.49 paraleli) ile 657 sayılı Kanun çerçevesinde il özel idaresi personeli, kamu kurum ve kuruluşlarının talebi üzerine valinin onayı ve kanuni süre/statü koşullarına uygun olarak geçici görevlendirilebilir (belediye/diğer kurumlarla mahalli idareler arası iş birliği çerçevesinde).',
          'Geçici görevlendirme için personelin kendi ilçesindeki muhtarın imzası aranır.',
        ],
        3,
        '5302 sayılı Kanun m.36 uyarınca il özel idaresi personeli hakkında bu Kanun’da hüküm bulunmayan hâllerde 657 sayılı Devlet Memurları Kanunu ile 5393 m.49 benzeri mahalli idare personel kuralları uygulanır; valinin onayı ve ilgili kurumların talebi/muvafakatiyle kanuni sınırlar içinde geçici görevlendirme yapılabilir.',
        '5302 s. K. m. 36; 657 s. K.'
      ),
    ],
  },
];
