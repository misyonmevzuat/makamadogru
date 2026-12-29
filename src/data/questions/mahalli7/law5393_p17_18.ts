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
) => qMahalliLaw('5393', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_5393_P17_18: AnayasaTestPack[] = [
  {
    id: 'kanun-5393-test-17',
    testNumber: 17,
    title: 'Test 17 · Belediye Encümeni, Teşkilat, Norm Kadro ve Personel Gider Sınırları',
    articleRange: 'm. 33–36, m. 48–49',
    focusSummary:
      'Encümen kompozisyonu (5 ve 7 kişilik yapı), encümen toplantı-karar nisabı, 3 yıla kadar kiralama ve öngörülmeyen giderler ödeneği yetkisi, norm kadro, sözleşmeli personel ve %30/%40 personel sınırı.',
    durationMinutes: 25,
    questions: [
      q(
        17,
        1,
        'İleri',
        'Olay: Nüfusu 68.000 olan ve il merkezi niteliği taşımayan (B) İlçe Belediyesinde belediye encümeni oluşturulmaktadır.\n\n5393 sayılı Kanun m.33 uyarınca bu belediyenin encümeni toplam kaç üyeden ve kimlerden oluşur?',
        [
          'Belediye başkanı, meclisten seçilen 3 üye, mali hizmetler birim amiri ve başkanın seçtiği 2 birim amiri olmak üzere 7 üyeden',
          'Yalnızca meclisten seçilen 4 üyeden',
          'Belediye başkanının başkanlığında; belediye meclisinin her yıl kendi üyeleri arasından gizli oyla seçeceği 2 üye, mali hizmetler birim amiri ve belediye başkanının birim amirleri arasından seçeceği 1 üye olmak üzere toplam 5 üyeden',
          'Kaymakam, belediye başkanı ve 3 muhtardan oluşan 5 üyeden',
          'İl genel meclisinden atanan 6 üyeden',
        ],
        2,
        '5393 sayılı Kanun m.33 uyarınca il belediyelerinde ve nüfusu 100.000’in üzerindeki belediyelerde encümen 7 üyeden (başkan + 3 meclis üyesi + mali hizmetler birim amiri + başkanın seçtiği 2 birim amiri); diğer belediyelerde (il merkezi olmayan ve nüfusu 100.000 veya altı olan ilçe/belde belediyelerinde) ise 5 üyeden (başkan + 2 meclis üyesi + mali hizmetler birim amiri + başkanın seçtiği 1 birim amiri) oluşur.',
        '5393 s. K. m. 33'
      ),
      q(
        17,
        2,
        'İleri',
        '5393 sayılı Kanun m.35 uyarınca belediye encümeninin toplantı düzeni, karar yeter sayısı ve belediye başkanının encümen toplantısına katılamadığı hâllerde başkanlık göreviyle ilgili kurallar aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Encümen ayda bir kez toplanır ve yalnızca oy birliğiyle karar alır.',
          'Encümen haftada bir defadan az olmamak üzere önceden belirlenen gün ve saatte toplanır; üye tam sayısının salt çoğunluğuyla toplanıp katılanların salt çoğunluğuyla karar verir; başkanın katılamadığı toplantılarda belediye başkanının görevlendireceği başkan yardımcısı veya encümen üyesi başkanlık eder.',
          'Başkanın yokluğunda encümene ilçe kaymakamı başkanlık eder.',
          'Encümen oylamalarında çekimser oy kullanılabilir ve çekimser oy kabul sayılır.',
          'Acil durumlarda başkan encümeni toplantıya çağıramaz.',
        ],
        1,
        '5393 sayılı Kanun m.35 gereğince encümen haftada en az bir kez toplanır, üye tam sayısının salt çoğunluğuyla toplanır ve katılanların salt çoğunluğuyla karar verir (çekimser oy kullanılamaz); başkanın katılamadığı toplantılara görevlendireceği başkan yardımcısı veya encümen üyesi başkanlık eder.',
        '5393 s. K. m. 35'
      ),
      q(
        17,
        3,
        'İleri',
        'Olay: 7 üyeli bir il belediyesi encümeninin olağan haftalık toplantısına 4 üye katılmıştır. Görüşülen bir kamulaştırma kararında 2 üye kabul, 2 üye ret yönünde oy kullanmıştır. Encümene vekâleten belediye başkan yardımcısı başkanlık etmektedir ve kabul yönünde oy vermiştir.\n\n5393 sayılı Kanun m.35 uyarınca bu encümen oylamasının sonucu nedir?',
        [
          'Karar reddedilmiştir çünkü 3 oy şarttır.',
          'Toplantı yeniden ertesi gün tekrarlanmak zorundadır.',
          'Oylamada çekimser oy kullanılmış gibi dosya meclise sevk edilir.',
          'Encümene vali çağrılmadığı için oturum geçersizdir.',
          'Üye tam sayısının salt çoğunluğu (4 üye) sağlandığı için toplantı geçerlidir; oyların eşitliği hâlinde başkanın bulunduğu taraf çoğunluk sayılacağından karar kabul edilmiştir.',
        ],
        4,
        '5393 sayılı Kanun m.35’e göre encümen üye tam sayısının salt çoğunluğuyla (7 üyede 4) toplanır ve katılanların salt çoğunluğuyla karar verir; oyların eşitliği durumunda başkanın (veya başkanlık edenin) bulunduğu taraf çoğunluk sayılır.',
        '5393 s. K. m. 35'
      ),
      q(
        17,
        4,
        'İleri',
        '5393 sayılı Kanun m.34 uyarınca aşağıdakilerden hangisi belediye meclisinin değil, doğrudan "belediye encümeni"nin görev ve yetkileri arasında yer alır?',
        [
          'Belediyeye ait taşınmazların üç yıla kadar kiralanmasına karar vermek',
          'Belediye bütçesini ve kesin hesabını kabul etmek',
          'Bütçede kurumsal kodlama yapılan birimler arasında ödenek aktarması yapmak',
          'Beldeye ad verilmesi veya mahalle kurulması kararı almak',
          'Belediye adına yurt dışı borçlanma anlaşması onaylamak',
        ],
        0,
        '5393 sayılı Kanun m.34/g gereğince taşınmaz malların üç yıla kadar kiralanmasına karar vermek belediye encümeninin görevidir (üç yıldan fazla kiralama, alım-satım ve trampa ise m.18/e gereğince belediye meclisinin yetkisindedir).',
        '5393 s. K. m. 18/e, m. 34/g'
      ),
      q(
        17,
        5,
        'İleri',
        'Olay: (K) Belediyesi bütçesinde yıl içinde beklenmedik bir sel hasarı onarımı için "öngörülmeyen giderler ödeneği"nden harcama yapılması zorunlu hâle gelmiştir.\n\n5393 sayılı Kanun m.34/c uyarınca bütçede yer alan öngörülmeyen giderler ödeneğinin harcanma yerlerini belirleme yetkisi hangi belediye organına aittir?',
        [
          'Belediye başkanı tek başına',
          'Belediye meclisi ihtisas komisyonu',
          'Kaymakamlık mal müdürlüğü',
          'Belediye encümeni',
          'İl özel idaresi genel sekreteri',
        ],
        3,
        '5393 sayılı Kanun m.34/c uyarınca bütçede fonksiyonel sınıflandırmanın ikinci düzeyleri arasında aktarma yapmak ve öngörülmeyen giderler ödeneğinin harcama yerlerini belirlemek belediye encümeninin görev ve yetkisindedir.',
        '5393 s. K. m. 34/c'
      ),
      q(
        17,
        6,
        'İleri',
        '5393 sayılı Kanun m.34 uyarınca "bütçede aktarma yapma yetkisi" bakımından belediye meclisi ile belediye encümeni arasındaki teknik ayrım aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Bütçede kurumsal kodlama yapılan birimler arasında aktarma belediye encümeninin; fonksiyonel sınıflandırmanın ikinci düzeyinde aktarma ise belediye meclisinin görevidir.',
          'Kurumsal kodlama yapılan birimler ile fonksiyonel sınıflandırmanın birinci düzeyleri arasındaki aktarmalar belediye meclisine; fonksiyonel sınıflandırmanın ikinci düzeyleri arasındaki aktarmalar ise belediye encümenine aittir.',
          'Her iki aktarma türü de yalnızca belediye başkanı onayıyla yapılır.',
          'Bütçe içi aktarma yapmak 5393 sayılı Kanunla tamamen yasaklanmıştır.',
          'Tüm bütçe aktarmalarını Sayıştay yapar.',
        ],
        1,
        '5393 sayılı Kanun m.18/b’ye göre bütçede kurumsal kodlama yapılan birimler ile fonksiyonel sınıflandırmanın birinci düzeyleri arasında aktarma yapmak belediye meclisinin; m.34/c’ye göre fonksiyonel sınıflandırmanın ikinci düzeyleri arasında aktarma yapmak ise belediye encümeninin görevidir.',
        '5393 s. K. m. 18/b, m. 34/c'
      ),
      q(
        17,
        7,
        'İleri',
        '5393 sayılı Kanun m.34/f ve 2918 sayılı Karayolları Trafik Kanunu / ilgili düzenlemeler dikkate alındığında, büyükşehir olmayan bir ilçe belediyesinde "umuma açık yerlerin açılış ve kapanış saatlerini belirlemek" yetkisi hangi belediye organına tanınmıştır?',
        [
          'Belediye başkanı',
          'İlçe zabıta amiri',
          'Belediye meclisi imar komisyonu',
          'Kent konseyi',
          'Belediye encümeni',
        ],
        4,
        '5393 sayılı Kanun m.34/h uyarınca umuma açık yerlerin açılış ve kapanış saatlerini belirlemek belediye encümeninin görev ve yetkileri arasındadır.',
        '5393 s. K. m. 34/h'
      ),
      q(
        17,
        8,
        'İleri',
        'Olay: (M) Belediye Başkanı, belediye encümeninin aldığı bir idari para cezası kararını hukuka aykırı bularak m.23’te meclis kararları için olduğu gibi 5 gün içinde encümene iade etmek istemektedir.\n\n5393 sayılı Kanun m.33–35 çerçevesinde belediye encümeninin kararları üzerinde belediye başkanının "iade/veto yetkisi" var mıdır?',
        [
          'Hayır; belediye başkanı aynı zamanda encümenin başkanı ve üyesi olduğu için kanunda encümen kararlarını başkana iade etme veya başkanın encümen kararını veto etme usulü düzenlenmemiştir.',
          'Evet; başkan encümen kararını 5 gün içinde iade eder, encümen 2/3 oyla ısrar eder.',
          'Evet; 7 gün içinde mülki amire göndermeden iade eder.',
          'Evet; başkan encümen kararlarını tek başına iptal edebilir.',
          'Encümen kararları ancak kaymakam onayından sonra geçerlilik kazanır.',
        ],
        0,
        '5393 sayılı Kanun’da meclis kararları için öngörülen 5 günlük iade mekanizması (m.23) encümen kararları için mevcut değildir; başkan encümenin tabii başkanıdır ve kararlar encümende salt çoğunlukla kesinleşir (encümenin hukuka aykırı kararları idari yargı denetimine tabidir).',
        '5393 s. K. m. 23, m. 33–35'
      ),
      q(
        17,
        9,
        'Orta',
        '5393 sayılı Kanun m.48 uyarınca belediye teşkilatında zorunlu olarak bulunması gereken temel birimler hangi seçenekte doğru sıralanmıştır?',
        [
          'Yalnızca Kültür Müdürlüğü ve Bilgi İşlem Müdürlüğü',
          'Yazı işleri, mali hizmetler, fen işleri ve zabıta birimleri (norm kadroya ve nüfus/ihtiyaç durumuna göre ihdas edilen diğer birimler eklenebilir)',
          'Hukuk müşavirliği, dış ilişkiler daire başkanlığı ve sivil havacılık birimi',
          'Yalnızca mali hizmetler ve muhtarlık birimi',
          'Her beldede en az 15 daire başkanlığı',
        ],
        1,
        '5393 sayılı Kanun m.48 uyarınca belediye teşkilatı norm kadroya uygun olarak yazı işleri, malî hizmetler, fen işleri ve zabıta birimlerinden oluşur; beldenin nüfusu, fiziki ve coğrafi yapısı ile gelişme potansiyeline göre norm kadro esaslarına uygun diğer birimler de kurulabilir.',
        '5393 s. K. m. 48'
      ),
      q(
        17,
        10,
        'İleri',
        '5393 sayılı Kanun m.49 uyarınca belediye ve bağlı kuruluşlarındaki norm kadro ilke ve standartları hangi makamlar tarafından müştereken belirlenir ve kadroların ihdası/iptali hangi belediye organınca kararlaştırılır?',
        [
          'Standartları İçişleri Bakanlığı tek başına belirler; kadroları belediye başkanı ihdas eder.',
          'Norm kadro ilke ve standartları İçişleri Bakanlığı (ve Çevre, Şehircilik ve İklim Değişikliği Bakanlığı / ilgili idari düzenleme çerçevesinde Devlet Personel/ilgili Bakanlık) tarafından müştereken belirlenir; bu çerçevede kadroların ihdas, iptal ve değiştirilmesine ise belediye meclisi karar verir.',
          'Norm kadroyu her belediye meclisi hiçbir üst sınır olmaksızın kendi belirler.',
          'Kadro ihdasını kaymakamlık ilçe idare kurulu yapar.',
          'Standartları Sayıştay belirler, belediye encümeni kadroları dağıtır.',
        ],
        1,
        '5393 sayılı Kanun m.49/1 uyarınca norm kadro ilke ve standartları ilgili bakanlıklarca müştereken belirlenir; belediyenin kadro ihdas, iptal ve değiştirilmesi kararları ise norm kadroya uygun olarak belediye meclisince alınır.',
        '5393 s. K. m. 49'
      ),
      q(
        17,
        11,
        'İleri',
        'Olay: Nüfusu 8.500 olan bir ilçe belediyesinin gerçekleşen en son yıl bütçe gelirlerinin 213 sayılı VUK’a göre belirlenen yeniden değerleme katsayısıyla artırılmış tutarı 40.000.000 TL’dir. Belediye, aynı yıl içinde toplam 17.500.000 TL tutarında personel gideri yapmıştır.\n\n5393 sayılı Kanun m.49/8 uyarınca bu belediyenin personel gideri limiti aşılıp aşılmadığını değerlendiriniz.',
        [
          'Limit aşılmamıştır çünkü tüm belediyelerde personel gideri üst sınırı %50’dir.',
          'Nüfusu 10.000’in altında olan belediyelerde sınır %40 (16.000.000 TL) olduğundan 17.500.000 TL ile yasal üst sınır aşılmıştır ve aşılan oranın altına ininceye kadar yeni personel alımı yapılamaz.',
          'Limit %20 olduğu için 8.000.000 TL aşılmıştır.',
          'Nüfusu 10.000’in altında olan belediyelerde personel gideri sınırı uygulanmaz.',
          'Fazla tutar otomatik olarak kaymakamlık bütçesinden ödenir.',
        ],
        1,
        '5393 sayılı Kanun m.49/8 uyarınca belediyenin yıllık toplam personel giderleri, gerçekleşen en son yıl bütçe gelirlerinin yeniden değerleme katsayısıyla artırılan miktarının %30’unu (nüfusu 10.000’in altında olan belediyelerde %40’ını) aşamaz. 40 Milyon TL’nin %40’ı 16 Milyon TL olduğundan 17,5 Milyon TL ile sınır aşılmıştır; sınırın altına düşülene kadar ek personel alımı yasaktır.',
        '5393 s. K. m. 49/8'
      ),
      q(
        17,
        12,
        'İleri',
        '5393 sayılı Kanun m.49/8 hükmüne göre personel giderlerinin kanuni tavan (%30 veya %40) sınırını aşması nedeniyle "yeni personel alımı yasağı"na giren bir belediyede bu yasağa aykırı şekilde yeni personel istihdam edilmesinin mali sorumluluk yaptırımı nedir?',
        [
          'Yalnızca uyarı yazısı gönderilir, mali sorumluluk doğmaz.',
          'Yüzde otuz/kırk oranının aşılması sonucu ortaya çıkan kamu zararı, belediye başkanından kanuni faiziyle birlikte tahsil edilir (belediye başkanının şahsi mali sorumluluğu doğar).',
          'Zarar belediye işçilerinin maaşından kesilir.',
          'Belediye meclisi üyeleri hapis cezasıyla cezalandırılır.',
          'Zarar il özel idaresine fatura edilir.',
        ],
        1,
        '5393 sayılı Kanun m.49/8 gereğince personel giderleri oranının aşılması sebebiyle yeni personel alımı yapılmaması gereken dönemde alım yaparak kamu zararına sebebiyet verilmesi hâlinde oluşan kamu zararı belediye başkanından tahsil edilir.',
        '5393 s. K. m. 49/8'
      ),
      q(
        17,
        13,
        'İleri',
        '5393 sayılı Kanun m.49 uyarınca belediyelerde avukat, mimar, mühendis ve tabip gibi uzmanlık kadrolarında "sözleşmeli personel" istihdam edilmesiyle ilgili aşağıdaki kurallardan hangisi doğrudur?',
        [
          'Norm kadroya uygun olarak boş kadro karşılığı veya meclis kararıyla belirlenen ücretle tam zamanlı sözleşmeli personel çalıştırılabilir; ayrıca avukat, mimar, mühendis ve veteriner gibi unvanlarda kısmi zamanlı sözleşmeli personel istihdamı da mümkündür (bu personelin ücret tavanı mevzuatla sınırlandırılmıştır).',
          'Belediyelerde hiçbir unvanda sözleşmeli personel çalıştırılamaz.',
          'Sözleşmeli personele belediye başkanının maaşından daha yüksek ücret ödenebilir.',
          'Sözleşmeli personel yalnızca yabancı uyruklular arasından seçilir.',
          'Kısmi zamanlı sözleşmeli çalışanlar aynı zamanda belediye meclis üyesi olabilirler.',
        ],
        0,
        '5393 sayılı Kanun m.49/3 ve m.49/4 uyarınca belediye ve bağlı kuruluşlarında norm kadroya uygun olarak tam zamanlı sözleşmeli personel ile belirli teknik/mesleki unvanlarda (avukat, mimar, mühendis, veteriner vb.) kısmi zamanlı sözleşmeli personel çalıştırılabilir; ödenecek net ücret tavanları 657 sayılı Kanun kıstaslarına bağlıdır.',
        '5393 s. K. m. 49'
      ),
      q(
        17,
        14,
        'İleri',
        '5393 sayılı Kanun m.49/7 uyarınca belediye başkanı dışındaki birim amirleri ile memurlar arasında "belediye başkan yardımcılığı" görevlendirmelerine ilişkin aşağıdaki ifadelerden hangisi yanlıştır?',
        [
          'Norm kadroda belediye başkan yardımcısı bulunan belediyelerde norm kadro sayısına bağlı kalınarak belediye başkanı, zorunlu gördüğü takdirde meclis üyeleri arasından da belediye başkan yardımcısı görevlendirebilir.',
          'Meclis üyeleri arasından görevlendirilen başkan yardımcılarına belediye başkanına verilen ödeneğin 2/3’ünü aşmamak üzere meclisçe belirlenecek aylık ödenek verilir.',
          'Meclis üyeleri arasından atanan başkan yardımcılarının belediye meclisi üyeliği sıfatları sona ermez.',
          'Belediye başkan yardımcılığına atanan memurların kazanılmış hak aylık derece ve kadroları korunur.',
          'Belediye meclis üyesinden görevlendirilen başkan yardımcıları, aynı zamanda belediyenin tüm ihalelerinde encümenin mutlak veto yetkili tek başkanı sayılır.',
        ],
        4,
        '5393 sayılı Kanun m.49/7 gereğince norm kadroda başkan yardımcısı kadrosu bulunan belediyelerde meclis üyelerinden başkan yardımcısı görevlendirilebilir; üyeliği devam eder ve başkan ödeneğinin 2/3’üne kadar ödenek alır. Ancak encümenin başkanlığını bizzat belediye başkanı (yoksa görevlendirdiği kişi) yürütür, mutlak veto yoktur.',
        '5393 s. K. m. 49/7'
      ),
      q(
        17,
        15,
        'İleri',
        'Olay: Bir ilçe belediyesi encümeni, belediye sınırları içinde kamulaştırılmasına karar verilen bir taşınmaz için bedel takdiri ve anlaşma tutanağı düzenlenmesi işlemlerini yürütmek istemektedir.\n\n5393 sayılı Kanun m.34/a-d ve m.18 çerçevesinde kamulaştırma kararının alınması ile uygulanması aşamasındaki organ paylaşımı nasıldır?',
        [
          'Beş yıllık imar programlarını belediye meclisi kabul ederken; kamulaştırma kararlarını almak ve uygulamak (encümenin kanuni görevleri içinde yer alan kamulaştırma kararları ile 2942 sayılı Kanun işlemleri) belediye encümeninin görevidir.',
          'Kamulaştırma kararlarını yalnız mahalle muhtarı alır.',
          'Encümen kamulaştırma işlemlerinde hiçbir görev üstlenemez.',
          'Kamulaştırma bedeli yalnızca köy derneğince ödenir.',
          'Kamulaştırma işlemi belediye zabıta müdürlüğünce sonuçlandırılır.',
        ],
        0,
        '5393 sayılı Kanun m.34/d uyarınca kanunlarda öngörülen kamulaştırma kararlarını almak ve uygulamak (beş yıllık imar programı gibi meclisçe onaylanan planlara dayalı kamulaştırmalar dahil) belediye encümeninin görev ve yetkileri arasındadır.',
        '5393 s. K. m. 34/d'
      ),
      q(
        17,
        16,
        'İleri',
        '5393 sayılı Kanun m.36 uyarınca belediye encümeni üyelerine (meclis üyeleri arasından seçilenler ile memur üyelere) ödenen aylık ödenekle ilgili kural aşağıdakilerden hangisidir?',
        [
          'Meclisten seçilen encümen üyelerine kanunda belirtilen gösterge rakamının devlet memuru aylık katsayısıyla çarpımı sonucu bulunan aylık ödenek verilir; encümenin memur üyelerine ise bunun yarısı tutarında ödenek ödenir (başkan hariç).',
          'Encümen üyelerine hiçbir ödenek ödenmez.',
          'Encümenin memur üyeleri, meclis üyelerinin üç katı ödenek alır.',
          'Encümen ödeneği belediye başkanına her toplantı günü için ayrıca ödenir.',
          'Ödenek miktarı valinin inisiyatifiyle yıllık belirlenir.',
        ],
        0,
        '5393 sayılı Kanun m.36 uyarınca encümen başkanı (belediye başkanı) hariç meclisten seçilen üyelere nüfus dilimine göre kanunda yazılı gösterge rakamı üzerinden aylık brüt ödenek, encümenin memur üyelerine ise bu tutarın yarısı ödenir.',
        '5393 s. K. m. 36'
      ),
      q(
        17,
        17,
        'Orta',
        '5393 sayılı Kanun m.48 ve m.49 çerçevesinde belediyelerde memur ve sözleşmeli personel dışındaki personelin atanma yetkisi kime aittir?',
        [
          'Belediye personeli belediye başkanı tarafından atanır (birinci derece kadrolara yapılan atamalar bilgi için ilk toplantıda belediye meclisinin bilgisine sunulur).',
          'Bütün memur atamaları belediye meclisi gizli oyuyla yapılır.',
          'Memurları ilçe kaymakamı atar.',
          'Zabıta memurlarını İçişleri Bakanı atar.',
          'Belediye encümeni tüm memurları seçer.',
        ],
        0,
        '5393 sayılı Kanun m.38/j ve m.49/2 uyarınca belediye personelini atama yetkisi belediye başkanına aittir (üst düzey bazı atamalar meclisin bilgisine sunulur).',
        '5393 s. K. m. 38/j, m. 49/2'
      ),
      q(
        17,
        18,
        'İleri',
        '5393 sayılı Kanun m.34/b-e-f kapsamında belediye encümeninin görevleri arasında aşağıdakilerden hangisi YER ALMAZ?',
        [
          'Stratejik plân ve yıllık çalışma programı ile bütçe ve kesinhesabı inceleyip belediye meclisine görüş bildirmek',
          'Kanunlarda öngörülen cezaları (idari para cezalarını) vermek',
          'Vergi, resim ve harçlar dışında kalan dava konusu olan belediye alacaklarının anlaşma ile tasfiyesine karar vermek',
          'Belediye sınırları içinde yeni bir mahalle kurulmasına nihai olarak karar vermek',
          '2886 sayılı Kanun uyarınca belediyenin ihale komisyonu görevini yürütmek',
        ],
        3,
        'Mahalle kurulması m.9 gereğince belediye meclisinin kararı, kaymakamın görüşü ve valinin onayı ile olur; encümenin görevleri arasında yer almaz. Diğer dört seçenek ise m.34’te encümenin açık görevleri arasındadır.',
        '5393 s. K. m. 9, m. 34'
      ),
      q(
        17,
        19,
        'İleri',
        'Olay: Bir ilçe belediyesi encümeni toplantısında gündemdeki 5 taşınmazın 2 yıl süreyle kiraya verilmesi görüşülmektedir. Encümenin iki memur üyesi ile bir seçilmiş üyesi bir araya gelip 3 üye ile (belediye başkanı ve bir meclis üyesi izinli) toplantı açıp karar almak istemektedir.\n\n5393 sayılı Kanun m.33 ve m.35 uyarınca 5 üyeli bu encümende toplantı açılabilmesi ve kararın geçerliliği için ne söylenebilir?',
        [
          '5 üyeli encümende salt çoğunluk 3 üye olduğundan üye tam sayısının salt çoğunluğu (3 üye) sağlanmıştır; ancak başkanın görevlendirdiği bir başkan yardımcısı veya üyenin toplantıya başkanlık etmesi usulü gözetilmek kaydıyla salt çoğunlukla karar alınabilir.',
          '5 üyeli encümende en az 5 üyenin tamamı katılmak zorundadır.',
          'Başkan izinliyken encümen hiçbir koşulda toplanamaz.',
          'Taşınmaz kiralama kararları ancak 4 oyla alınabilir.',
          'Memur üyeler oylamaya katılamaz, yalnızca oy hakkı olmayan raportördür.',
        ],
        0,
        '5393 sayılı Kanun m.35 uyarınca 5 üyeli encümenin toplantı yeter sayısı üye tam sayısının salt çoğunluğu yani 3 üyedir (ve m.35/1 gereği başkanın katılmadığı toplantıya başkanın görevlendireceği yardımcısı veya encümen üyesi başkanlık eder; kararlar katılanların salt çoğunluğuyla alınır ve memur üyeler de eşit oy hakkına sahiptir).',
        '5393 s. K. m. 33, m. 35'
      ),
      q(
        17,
        20,
        'İleri',
        '5393 sayılı Kanun m.49/6 uyarınca belediye ve bağlı kuruluşlarında "performans ölçütlerine göre" başarı gösteren memurlara ve sözleşmeli personele verilebilecek ikramiyenin üst sınırı ve bütçe kriteri nasıl düzenlenmiştir?',
        [
          'Sözleşmeli ve kapsam dahilindeki personel arasından başarı gösterenlere belediye başkanının teklifi ve meclis kararıyla yılda iki defa olmak üzere aylık tutarını (ilgili tavan sınırını) aşmamak üzere ikramiye ödenebilir (büyükşehir dışı ve toplam personel sınırı içinde kalmak şartıyla).',
          'Her ay maaşın üç katı sınırsız ikramiye dağıtılır.',
          'İkramiye yalnızca encümen üyelerine verilir.',
          'İkramiyeye kaymakamlık karar verir.',
          '5393 sayılı Kanun her türlü performans ödülünü yasaklamıştır.',
        ],
        0,
        '5393 sayılı Kanun m.49/6 (ve m.49’un ilgili fıkraları) uyarınca kamu görevlilerine yönelik mali sınırlar (375 sayılı KHK ve toplu sözleşme hükümleri saklı kalmak üzere) çerçevesinde başarı gösteren memur ve sözleşmeli personele kanunda tanımlanan tavan ve sayı oranlarını (%10 gibi sınırlar dahilinde) geçmemek üzere performans ikramiyesi düzenlemesi öngörülmüştür.',
        '5393 s. K. m. 49'
      ),
    ],
  },
  {
    id: 'kanun-5393-test-18',
    testNumber: 18,
    title: 'Test 18 · Belediye Bütçesi, Kesin Hesap, Borçlanma Sınırları ve Şirketler',
    articleRange: 'm. 59–72',
    focusSummary:
      'Belediye gelir ve gider kalemleri, bütçe hazırlama-kabul takvimi (Eylül-Kasım), bütçe yürürlüğe giremezse geçici bütçe/önceki bütçe, iç-dış borçlanma limitleri (%100 / 1,5 kat), İller Bankası ve şirket kurma.',
    durationMinutes: 25,
    questions: [
      q(
        18,
        1,
        'İleri',
        'Olay: (A) İlçe Belediye Başkanı bir sonraki yıla ait bütçe tasarısını hazırlayıp eylül ayının başında belediye encümenine sunmuş, ancak ilçe belediye meclisi kasım ayındaki bütçe görüşmelerinde tasarıyı oy çokluğuyla reddederek mali yılbaşına kadar yeni bütçeyi kabul etmemiştir.\n\n5393 sayılı Kanun m.62–63 ve 5018 sayılı Kanun ilkeleri çerçevesinde bütçenin süresinde kesinleşememesi hâlinde belediyenin izleyeceği hukuki süreç nedir?',
        [
          'Belediye yılbaşında kapatılır ve hiçbir ödeme yapılamaz.',
          'Yeni yıl bütçesi kesinleşinceye kadar bir önceki yıl bütçesi yeniden değerleme oranına göre artırılarak (veya kanundaki geçici/meclis kararı usulüne göre) geçici harcama düzeni işletilir; ayrıca bütçe ihtilafı mülki amire ve Danıştaya/yasal sürece taşınabilir.',
          'Belediye başkanı kendi imzasıyla yeni bütçeyi tek başına yürürlüğe koyar.',
          'Kaymakam belediye bütçesini doğrudan hazırlayıp onaylar.',
          'Bütçeyi reddeden meclis üyelerinin tamamının üyeliği ertesi gün kendiliğinden düşer.',
        ],
        1,
        '5393 sayılı Kanun m.62 ve m.63 (5018 sayılı Kanun ile uyumlu bütçe düzeni) gereğince belediye bütçesinin mali yılbaşından önce kabul edilerek kesinleşmesi esastır; bütçenin süresinde yürürlüğe girememesi hâlinde yeni bütçe kabul edilinceye kadar önceki yıl bütçesi (yeniden değerleme veya geçici ödenek esasları çerçevesinde) uygulanır ve meclisin görev ihmali işleri aksatırsa m.30 süreci işleyebilir.',
        '5393 s. K. m. 62–63'
      ),
      q(
        18,
        2,
        'İleri',
        '5393 sayılı Kanun m.62 uyarınca belediye başkanı tarafından hazırlanan bütçe tasarısının encümene ve Çevre, Şehircilik ve İklim Değişikliği Bakanlığına (ve büyükşehir/il/ilçe takvimine göre meclise) sunulma takvimi hangi seçenekte doğru belirtilmiştir?',
        [
          'Belediye başkanı bütçe tasarısını eylül ayının birinci gününden önce encümene sunar (ve İçişleri/ilgili Bakanlığa gönderir); encümen görüşünü ekleyerek eylül ayının sonuna kadar başkana verir; başkan tasarıyı kasım ayı toplantısında görüşülmek üzere belediye meclisine sunar.',
          'Tasarım ocak ayında hazırlanır, haziran ayında meclise sunulur.',
          'Encümenin bütçe üzerinde hiçbir inceleme ve görüş bildirme yetkisi yoktur.',
          'Bütçe tasarısı doğrudan halkoylamasına sunulur.',
          'Meclis bütçeyi yalnızca aralık ayının son günü tek oturumda oylar.',
        ],
        0,
        '5393 sayılı Kanun m.62 uyarınca belediye başkanı hazırladığı bütçe tasarısını eylül ayının birinci gününden önce encümene sunar ve ilgili Bakanlığa gönderir; encümen inceleyip görüşüyle eylül sonundan önce başkana verir; başkan da kasım ayı toplantısında (büyükşehir dışı belediyelerde kasım başında, büyükşehirlerde ekim/kasım takviminde) meclise sunar.',
        '5393 s. K. m. 62'
      ),
      q(
        18,
        3,
        'İleri',
        '5393 sayılı Kanun m.64 uyarınca bir önceki yılın "kesin hesap" kanunu değil "kesin hesap cetveli" belediye başkanı tarafından hesap döneminin bitiminden sonra hangi ayda belediye encümenine ve belediye meclisine sunulur?',
        [
          'Nisan ayı içinde encümene, mayıs ayı toplantısında belediye meclisine sunulur.',
          'Ocak ayında encümene, şubat ayında meclise sunulur.',
          'Haziran ayında encümene, eylül ayında meclise sunulur.',
          'Yalnızca Sayıştaya gönderilir, meclise sunulmaz.',
          'Aralık ayının son haftasında sunulur.',
        ],
        0,
        '5393 sayılı Kanun m.64 uyarınca her yıl bütçesinin kesin hesabı, hesap döneminin bitiminden sonra nisan ayı içinde encümene sunulur; kesin hesap, belediye meclisinin mayıs ayı toplantısında görüşülerek karara bağlanır.',
        '5393 s. K. m. 64'
      ),
      q(
        18,
        4,
        'İleri',
        'Olay: Büyükşehir statüsü taşımayan (S) İlçe Belediyesinin en son kesinleşmiş bütçe gelirlerinin 213 sayılı VUK yeniden değerleme oranıyla artırılmış toplam tutarı 120.000.000 TL’dir. Belediyenin mevcut faiz dâhil iç ve dış borç stoku 95.000.000 TL iken belediye meclisi 30.000.000 TL tutarında yeni bir banka kredisi çekmeye karar vermek istemektedir.\n\n5393 sayılı Kanun m.68/d-e çerçevesinde bu borçlanma kararının hukuki geçerliliği için hangi kural işler?',
        [
          'Yeni borçla toplam borç stoku 125.000.000 TL olacağından (120.000.000 TL tavanını aştığından) kural olarak borçlanma sınırı aşılır; ancak yasal tavan içinde kalan ve en son kesinleşmiş bütçe gelirlerinin %10’unu geçmeyen iç borçlanmalarda meclis salt çoğunluğu, %10’u aşan iç borçlanmalarda ise üye tam sayısının salt çoğunluğu + Bakanlık onayı süreci aranır.',
          'Belediyeler hiçbir Bakanlık onayı olmaksızın bütçe gelirlerinin 5 katına kadar borçlanabilir.',
          'Borçlanma kararı yalnızca encümen tarafından alınır.',
          'Büyükşehir dışı belediyelerde de borç stok tavanı gelirin 1,5 katıdır.',
          'Faiz tutarları borç stok hesabına dâhil edilmez.',
        ],
        0,
        '5393 sayılı Kanun m.68/d uyarınca faiz dâhil toplam iç ve dış borç stoku en son kesinleşmiş bütçe gelirlerinin VUK yeniden değerleme oranıyla artırılmış tutarını (120 Milyon TL; büyükşehirlerde 1,5 katını) geçemez. Ayrıca m.68/e uyarınca %10’u aşmayan iç borçlanma meclis kararıyla, %10’u geçen iç borçlanma ise meclis üye tam sayısının salt çoğunluğunun kararı ve Çevre, Şehircilik ve İklim Değişikliği Bakanlığının onayıyla yapılır.',
        '5393 s. K. m. 68/d–e'
      ),
      q(
        18,
        5,
        'İleri',
        '5393 sayılı Kanun m.68/e uyarınca bir belediyenin gerçekleştireceği iç borçlanmada "Çevre, Şehircilik ve İklim Değişikliği Bakanlığının onayı" hangi durumda zorunludur?',
        [
          'En son kesinleşmiş bütçe gelirlerinin VUK yeniden değerleme oranıyla artırılan miktarının yılı içinde toplam %10’unu geçmeyen iç borçlanmalarda',
          'En son kesinleşmiş bütçe gelirlerinin VUK yeniden değerleme oranıyla artırılan miktarının yılı içinde toplam %10’unu aşan iç borçlanmalarda (meclis üye tam sayısının salt çoğunluğunun kararıyla birlikte)',
          'Yalnızca 1.000 TL’nin altındaki avans çekimlerinde',
          'Hiçbir iç borçlanmada Bakanlık onayı aranmaz.',
          'Yalnızca büyükşehir belediyelerinin 5 yıllık tüm personel maaş ödemelerinde',
        ],
        1,
        '5393 sayılı Kanun m.68/e uyarınca yılı içinde %10’u geçmeyen iç borçlanmalar belediye meclisinin kararıyla, %10’u geçen iç borçlanmalar ise belediye meclisi üye tam sayısının salt çoğunluğunun kararı ve ilgili Bakanlığın onayı ile yapılabilir.',
        '5393 s. K. m. 68/e'
      ),
      q(
        18,
        6,
        'İleri',
        '5393 sayılı Kanun m.68/1-a ve 4749 sayılı Kanun hükümleri uyarınca belediyelerin "dış borçlanma" yapabilmesi hangi kurala tabidir?',
        [
          'Belediye başkanının tek yanlı yazısıyla her yabancı bankadan doğrudan kredi çekilebilir.',
          'Dış borçlanma yalnız belediyenin yatırım programında yer alan projelerin finansmanı amacıyla ve 4749 sayılı Kamu Finansmanı ve Borç Yönetiminin Düzenlenmesi Hakkında Kanun hükümleri çerçevesinde (Hazine/ilgili izin süreçlerine uyarak) yapılabilir.',
          'Dış borçlanma tüm personel maaşlarını ödemek amacıyla serbestçe yapılabilir.',
          'Belediyelerin yurt dışından borçlanması anayasal olarak tamamen yasaktır.',
          'Dış borçlanmaya yalnızca il genel meclisi izin verir.',
        ],
        1,
        '5393 sayılı Kanun m.68/a gereğince dış borçlanma, 4749 sayılı Kanun hükümleri çerçevesinde yalnız belediyenin yatırım programında yer alan projelerin finansmanı amacıyla yapılabilir (cari giderler için dış borçlanmaya gidilemez).',
        '5393 s. K. m. 68/a · 4749 s. K.'
      ),
      q(
        18,
        7,
        'İleri',
        'Olay: (T) Belediyesi ileri teknoloji gerektiren büyük bir raylı sistem veya katı atık enerji geri dönüşüm projesi için finansman sağlamak üzere 5393 sayılı Kanun m.68/d’deki borç stok sınırının istisnasından yararlanmak istemektedir.\n\n5393 sayılı Kanun m.68/1-d son cümlesi uyarınca borçlanma sınırının dışında tutulan (limitten muaf) özel proje kategorisi ve şartı aşağıdakilerden hangisidir?',
        [
          'Büyükşehir belediyeleri ile nüfusu 100.000’in üzerindeki belediyelerde ileri teknoloji ve büyük tutarda maddi kaynak gerektiren altyapı yatırımlarında Cumhurbaşkanınca kabul edilen projeler için yapılacak borçlanmalar m.68/d borç stok sınırının hesabında dikkate alınmaz.',
          'Tüm belediyelerin kültür festivali harcamaları borç stok limitinden muaftır.',
          'Seçim yılındaki bütün asfalt ihaleleri sınırsız borçlanmaya açıktır.',
          'Personel kıdem tazminatı kredileri her belediye için limitsizdir.',
          'Özel şirketlere kefil olunan tutarlar limite eklenmez.',
        ],
        0,
        '5393 sayılı Kanun m.68/d’nin istisna hükmüne göre ileri teknoloji ve büyük tutarda maddi kaynak gerektiren altyapı yatırımlarında Cumhurbaşkanınca (Strateji ve Bütçe/ilgili teklif üzerine) kabul edilen projeler için yapılacak borçlanmalar belirtilen borç stok sınırına tabi değildir.',
        '5393 s. K. m. 68/d'
      ),
      q(
        18,
        8,
        'İleri',
        '5393 sayılı Kanun m.68/1-b uyarınca belediyelerin İller Bankasından yatırım kredisi ve nakit kredi kullanabilmesi için temel şart aşağıdakilerden hangisidir?',
        [
          'Belediye, İller Bankasına ödeme planını sunmak zorundadır; İller Bankası, ödeme planını yeterli görmediği belediyelerin kredi isteğini reddeder.',
          'İller Bankası her belediyenin istediği tutarı ödeme gücüne bakmadan vermek zorundadır.',
          'İller Bankasından yalnız köy muhtarları kredi alabilir.',
          'Alınan krediler hiçbir zaman geri ödenmez.',
          'İller Bankası kredileri yalnız büyükşehir belediyelerine açıktır.',
        ],
        0,
        '5393 sayılı Kanun m.68/b uyarınca belediye, İller Bankasından yatırım kredisi ve nakit kredi kullanabilir; ancak İller Bankası ödeme planını yeterli görmediği belediyenin kredi talebini reddeder.',
        '5393 s. K. m. 68/b'
      ),
      q(
        18,
        9,
        'İleri',
        '5393 sayılı Kanun m.70 ve 4046 sayılı Özelleştirme Kanunu hükümleri uyarınca belediyelerin "şirket kurması" veya mevcut şirketlere ortak olmasının yetki ve izin prosedürü nasıldır?',
        [
          'Belediye başkanı noterden tek başına şirket sözleşmesi imzalayarak belediye şirketi kurabilir.',
          'Belediye meclisinin kararı ve Cumhurbaşkanının izniyle (4046 sayılı Kanun m.26 çerçevesinde) kendisine verilen görev ve hizmet alanlarında şirket kurabilir.',
          'Belediyelerin hiçbir alanda anonim veya limited şirket kurması mümkün değildir.',
          'Şirket kurma iznini ilçe kaymakamı verir.',
          'Yalnızca esnaf odaları belediye şirketi kurabilir.',
        ],
        1,
        '5393 sayılı Kanun m.70 uyarınca belediye kendisine verilen görev ve hizmet alanlarında, ilgili mevzuatta belirtilen usullere göre (belediye meclisi kararı ve Cumhurbaşkanı izni ile) şirket kurabilir.',
        '5393 s. K. m. 70 · 4046 s. K. m. 26'
      ),
      q(
        18,
        10,
        'İleri',
        '5393 sayılı Kanun m.71’e göre belediyelerin bütçe içi işletmeler kurmasının (örneğin belediye ekmek fabrikası veya sosyal tesis işletmesi) onay mercii aşağıdakilerden hangisidir?',
        [
          'Belediye meclisi kararı ve Çevre, Şehircilik ve İklim Değişikliği Bakanlığının (ilgili bakanlık) izni ile bütçe içi işletme kurulabilir.',
          'Yalnızca belediye encümeni kararı yeterlidir.',
          'Bütçe içi işletme kurmak için TBMM kanunu şarttır.',
          'İlçe malmüdürü tek başına onaylar.',
          'Bütçe içi işletmeler yalnızca yabancı ortaklarla kurulur.',
        ],
        0,
        '5393 sayılı Kanun m.71 uyarınca belediye, özel gelir ve gideri bulunan hizmetlerini ilgili Bakanlığın izniyle bütçe içi işletme kurarak yürütebilir (meclis kararı ve Bakanlık izni gerekir).',
        '5393 s. K. m. 71'
      ),
      q(
        18,
        11,
        'İleri',
        '5393 sayılı Kanun m.69 uyarınca belediyenin düzenli kentsel gelişimi desteklemek için arsa ve konut üretimi yapma yetkisi çerçevesinde belediye tarafından üretilen arsaların tahsis ve satışında gözetilmesi gereken kural nedir?',
        [
          'Arsa ve konut üretimi faaliyetleri düzenli kentleşmeyi sağlamak ve belde halkının konut, sanayi ve ticaret alanı ihtiyacını karşılamak üzere yürütülür; satış ve tahsis işlemleri şeffaf bedel ve ihale/tahsis ilkelerine tabi olup geliri belediye bütçesine kaydedilir.',
          'Belediye yalnızca bedelsiz arsa dağıtır, bütçeye gelir yazamaz.',
          'Üretilen konutlar sadece belediye meclisi üyelerine satılabilir.',
          'Bu yetki yalnızca nüfusu 5.000’in altındaki beldelere tanınmıştır.',
          'Konut ve arsa üretimi için belediyenin imar planı yapmasına gerek yoktur.',
        ],
        0,
        '5393 sayılı Kanun m.69 gereğince belediye düzenli kentleşmeyi sağlamak, beldenin konut, sanayi ve ticaret alanı ihtiyacını karşılamak amacıyla belediye ve mücavir alan sınırları içinde özel kanunlara tabi alanlar hariç arsa üretebilir ve konut yapıp satabilir/kiralayabilir.',
        '5393 s. K. m. 69'
      ),
      q(
        18,
        12,
        'İleri',
        '5393 sayılı Kanun m.59’da sayılan belediyenin gelir kaynakları arasında aşağıdakilerden hangisi YER ALMAZ?',
        [
          'Kanunlarla gösterilen belediye vergi, resim, harç ve katılma payları',
          'Genel bütçe vergi gelirlerinden ayrılan paylar',
          'Genel ve özel bütçeli idarelerden yapılacak ödemeler ve taşınır-taşınmaz kira/satış gelirleri',
          'Ücret karşılığı yapılacak hizmetlerden elde edilecek gelirler, faiz ve cezalar ile bağışlar',
          'Yabancı devlet parlamentolarının belediye bütçesine zorunlu olarak ayırdığı yıllık askerî ödenekler',
        ],
        4,
        '5393 sayılı Kanun m.59 belediye gelirlerini vergi/resim/harç/katılma payı, genel bütçe vergi payları, idare ödemeleri, malvarlığı gelirleri, hizmet tarifeleri, faiz-cezalar, bağışlar ve borçlanmalar olarak sıralar.',
        '5393 s. K. m. 59'
      ),
      q(
        18,
        13,
        'Orta',
        '5393 sayılı Kanun m.61’de düzenlenen belediye bütçesinin hukuki niteliği hakkında aşağıdaki ifadelerden hangisi doğrudur?',
        [
          'Belediye bütçesi belediyenin mali yıl ve izleyen iki yıl içindeki gelir ve gider tahminlerini gösteren, gelirlerin toplanmasına ve harcamaların yapılmasına izin veren bir belediye meclisi kararıdır.',
          'Belediye bütçesi yalnızca belediye başkanının yıllık harcama temennisidir, bağlayıcılığı yoktur.',
          'Belediye bütçesi yalnızca tek yıllık hazırlanır ve ertesi yıllar tahmini yer almaz.',
          'Bütçe kararı belediye encümenince tek başına kesinleştirilir.',
          'Belediyenin bütçe dışı her kalem için sınırsız harcama serbestisi vardır.',
        ],
        0,
        '5393 sayılı Kanun m.61 (ve 5018 çok yıllı bütçeleme sistemi) uyarınca belediye bütçesi, mali yıl ve izleyen iki yıl içindeki gelir ve gider tahminlerini gösteren, gelirlerin toplanmasına ve harcamaların yapılmasına izin veren bir meclis kararıdır.',
        '5393 s. K. m. 61'
      ),
      q(
        18,
        14,
        'İleri',
        'Olay: Bir belediye başkanı, bütçe kanunu veya meclis bütçe kararında öngörülmeyen bir tutar için bütçe dışı harcama yapmak üzere mali hizmetler müdürüne sözlü talimat vermiştir.\n\n5393 sayılı Kanun m.63 ve 5018 sayılı Kanun uyarınca harcama yetkilisinin ve muhasebe yetkilisinin sorumluluğu nasıldır?',
        [
          'Bütçede ödeneği bulunmayan bir harcama yapılamaz; harcama yetkilisi ödenek üstü harcama talimatı veremez ve verirse mali sorumluluk doğar.',
          'Başkanın sözlü talimatı bütçe ödeneğinin yerine geçer.',
          'Muhasebe yetkilisi belediye başkanının her harcamasını sorgusuz ödemek zorundadır.',
          'Ödenek dışı harcama ertesi yıl bütçesinden otomatik silinir.',
          'Bu durumda sorumluluk yalnız mahalle muhtarına aittir.',
        ],
        0,
        '5018 sayılı Kanun m.20/d ve 5393 m.61–63 uyarınca bütçede yeterli ödeneği bulunmayan hiçbir iş için yüklenmeye girişilemez ve harcama yapılamaz; ödeneksiz harcama talimatı verenler ve ödeyenler kamu zararından sorumludur.',
        '5393 s. K. m. 61–63 · 5018 s. K.'
      ),
      q(
        18,
        15,
        'İleri',
        '5393 sayılı Kanun m.66–67 çerçevesinde belediyelerin gelecek yıllara yaygın yüklenmelere (örneğin 3 yıllık park-bahçe bakım veya temizlik hizmeti alımı ihalelerine) girebilmesi için aranan temel koşul nedir?',
        [
          'Gelecek yıllara yaygın hizmet yüklenmeleri belediye meclisinin onayına/kararına ve kanunda sayılan süre (izleyen yıl/sözleşme dönemi, kural olarak mahalli idareler genel seçimini takip eden altıncı ayın sonunu geçmeme vb.) sınırlarına tabidir.',
          'Gelecek yıllara yaygın hiçbir hizmet ihalesi yapılamaz.',
          'Belediye başkanı 25 yıllık temizlik sözleşmesini meclise sormadan imzalayabilir.',
          'Süre sınırı yoktur; 100 yıllık hizmet alımı yapılabilir.',
          'Yalnızca kaymakamlık oluruyla gelecek yıllara yaygın ihale yapılır.',
        ],
        0,
        '5393 sayılı Kanun m.67 uyarınca belediyede belediye meclisinin, bağlı kuruluşlarda ise yetkili organın kararı ile park, bahçe, sera, refüj, temizlik, katı atık toplama, güvenlik, araç kiralama gibi hizmetler süresi ilk mahalli idareler genel seçimlerini izleyen altıncı ayın sonunu geçmemek üzere ihale yoluyla üçüncü şahıslara gördürülebilir.',
        '5393 s. K. m. 67'
      ),
      q(
        18,
        16,
        'İleri',
        '5393 sayılı Kanun m.68/f uyarınca belediyenin yaptığı borçlanma sınırlamalarına uyulmaması veya tahvil ihracı kurallarına aykırı davranılması hâlinde uygulanacak idari ve cezai yaptırım çerçevesinde 5393 sayılı Kanun hangi düzenlemeyi öngörür?',
        [
          'Bu usul ve esaslara aykırı olarak borçlanan belediye yetkilileri hakkında fiilleri daha ağır bir cezayı gerektirmediği takdirde Türk Ceza Kanununun görevi kötüye kullanmaya ilişkin hükümleri uygulanır.',
          'Hiçbir yaptırım uygulanmaz; borçlar Hazinece üstlenilir.',
          'Yalnızca encümen memurlarına kınama cezası verilir.',
          'Belediye meclisi 1 yıl süreyle kapatılır.',
          'Bankaya ceza kesilir, belediye başkanı sorumlu tutulmaz.',
        ],
        0,
        '5393 sayılı Kanun m.68/f hükmüne göre belirtilen usul ve esaslara aykırı olarak borçlanan belediye yetkilileri hakkında fiilleri daha ağır bir cezayı gerektirmediği takdirde TCK’nın görevi kötüye kullanma hükümleri uygulanır.',
        '5393 s. K. m. 68/f'
      ),
      q(
        18,
        17,
        'İleri',
        '5393 sayılı Kanun m.68/c uyarınca belediyelerin "tahvil ihracı" yapabilmesinin temel şartı aşağıdakilerden hangisidir?',
        [
          'Yalnızca 5393 sayılı Kanunun 68. maddesindeki esaslar ve Sermaye Piyasası Mevzuatı hükümleri çerçevesinde, yatırım programında yer alan projelerin finansmanı için belediye meclisi kararıyla tahvil ihraç edilebilir.',
          'Belediyeler hiçbir koşulda tahvil çıkaramaz.',
          'Tahvil ihracı yalnızca personel maaşlarını ödemek için yapılır.',
          'Tahviller yalnız köy ihtiyar meclisine satılabilir.',
          'Tahvil ihracı için belediye meclisi kararına gerek yoktur.',
        ],
        0,
        '5393 sayılı Kanun m.68/c uyarınca belediyeler, yatırım programlarında yer alan projelerin finansmanı için ilgili mevzuat (Sermaye Piyasası Kanunu ve 5393 m.68) hükümlerine göre tahvil ihraç edebilir.',
        '5393 s. K. m. 68/c'
      ),
      q(
        18,
        18,
        'İleri',
        'Olay: (R) İlçe Belediyesi 5393 sayılı Kanun m.65 ve Sayıştay Kanunu uyarınca dış denetime tabi tutulmaktadır. Ayrıca belediyenin mali işlemlerinin yanında performans ve iç kontrol süreçleri de denetlenmektedir.\n\n5393 sayılı Kanun m.54–58 uyarınca belediyelerde "denetimin" türleri ve mercileri aşağıdakilerden hangisinde doğru verilmiştir?',
        [
          'Belediyelerde iç ve dış denetim yapılır; denetim iş ve işlemlerin hukuka uygunluk, malî ve performans denetimini kapsar. Dış denetim Sayıştay tarafından; iç denetim ise belediyenin iç denetçileri ve idari denetimler (İçişleri Bakanlığı / ilgili bakanlık teftişleri) çerçevesinde yürütülür.',
          'Belediyelerde yalnızca ilçe kaymakamı denetim yapar; Sayıştay belediyeleri denetlemez.',
          'İç denetim yalnız muhtarlarca yürütülür.',
          'Belediye meclisinin denetim komisyonu dış denetim organıdır.',
          'Belediye şirketleri hiçbir denetime tabi değildir.',
        ],
        0,
        '5393 sayılı Kanun m.54–56 uyarınca belediyelerde hem iç denetim hem dış denetim (Sayıştay) yapılır; denetim hukuka uygunluk, mali denetim ve performans denetimini kapsar, ayrıca İçişleri Bakanlığının idari denetim yetkisi saklıdır.',
        '5393 s. K. m. 54–56 · Anayasa m. 160'
      ),
      q(
        18,
        19,
        'Orta',
        '5393 sayılı Kanun m.60’ta yer alan "belediyenin giderleri" arasında aşağıdakilerden hangisi bulunmaz?',
        [
          'Belediye binalarının, tesislerinin, araç ve malzemelerinin temini, yapımı, bakımı ve onarımı için yapılan giderler',
          'Belediyenin personeline ve seçilmiş organlarının üyelerine ödenen maaş, ücret, ödenek ve huzur hakları',
          'Her türlü altyapı, yapım, onarım ve bakım giderleri ile faiz ve borçlanma geri ödemeleri',
          'Dar gelirli, yoksul, muhtaç ve kimsesizler ile engellilere yapılacak sosyal hizmet ve yardım giderleri',
          'Milletvekili genel seçimlerinde siyasi partilerin propaganda bütçelerine aktarılan doğrudan seçim yardımları',
        ],
        4,
        '5393 sayılı Kanun m.60 belediyenin giderlerini mahalli müşterek görevlerin, yatırımların, personelin, sosyal yardımların, borç ödemelerinin ve kurumsal faaliyetlerin giderleri olarak sayar; siyasi partilerin seçim propaganda giderlerine belediye bütçesinden ödeme yapılamaz.',
        '5393 s. K. m. 60'
      ),
      q(
        18,
        20,
        'İleri',
        '5393 sayılı Kanun m.57 uyarınca belediyenin hizmetlerinin ciddi biçimde aksaması ve bu durumun halkın sağlık, huzur ve esenliğini hayati derecede etkilemesi hâlinde işletilecek olağanüstü idari vesayet mekanizması nasıl işler?',
        [
          'İlgili bakanlığın/İçişleri Bakanlığının talebi üzerine yetkili sulh hukuk hâkimi (hizmet aksamasını) tespit eder; İçişleri Bakanı hizmetin aksayan kısmının makul sürede giderilmesini belediyeden ister, giderilmezse hizmeti valiye yaptırır ve bedelini belediyenin İller Bankası payından keserek tahsil eder.',
          'Kaymakam belediye başkanını derhâl görevden alıp hapse atar.',
          'Vali sulh hukuk hâkimi kararına gerek kalmadan ertesi gün bütün belediyeyi kapatır.',
          'Sayıştay belediye çalışanlarının tamamını başka ile sürer.',
          'Cumhurbaşkanı belediyenin vergi oranlarını iki katına çıkarır.',
        ],
        0,
        '5393 sayılı Kanun m.57 uyarınca belediye hizmetlerinin ciddi biçimde aksatıldığının ve bunun halkın sağlık, huzur ve esenliğini hayati derecede etkilediğinin İçişleri Bakanlığının talebi üzerine yetkili sulh hukuk hâkimince tespiti hâlinde İçişleri Bakanı belediyeye makul süre verir; gereği yapılmazsa o ilin valisinden aksayan hizmetin yerine getirilmesini ister ve masraf belediyenin İller Bankası payından karşılanır.',
        '5393 s. K. m. 57'
      ),
    ],
  },
];
