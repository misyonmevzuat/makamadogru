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

export const LAW_5302_P13_14: AnayasaTestPack[] = [
  {
    id: 'kanun-5302-test-13',
    testNumber: 13,
    title: 'Test 13 · Meclis Kararlarının Kesinleşmesi, Valinin İadesi ve İdari Yargı',
    articleRange: 'm. 15',
    focusSummary:
      'İl genel meclisi kararlarının 5 gün içinde valiye gönderilmesi, valinin 7 günlük iade süresi, meclisin üye tam sayısının salt çoğunluğuyla ısrar etmesi, valinin 10 günlük idari yargı başvurusu, valiye gönderilmeden yürürlüğe girmeme ve 7 günde halka duyuru.',
    durationMinutes: 25,
    questions: [
      q(
        13,
        1,
        'İleri',
        'Olay: (A) İl Genel Meclisi tarafından 4 Nisan’da alınan karar tam metni 7 Nisan’da Valiliğe gönderilmiştir. Vali kararı hukuka aykırı bularak 13 Nisan’da (6. günde) gerekçeli olarak yeniden görüşülmek üzere il genel meclisine iade etmiştir.\n\n5302 sayılı Kanun m.15 uyarınca kararların valiye gönderilme ve valinin iade süreleri bakımından bu işlemler hukuka uygun mudur?',
        [
          'Evet; meclis kararlarının tam metni en geç 5 gün içinde valiye gönderilir (7 Nisan 3. gündür) ve vali hukuka aykırı gördüğü kararları 7 gün içinde gerekçeli olarak meclise iade edebilir (13 Nisan 6. gündür).',
          'Hayır; valiye gönderme süresi 2 gün, valinin iade süresi 5 gündür.',
          'Hayır; vali meclis kararlarını iade edemez, yalnızca İçişleri Bakanlığına şikâyet eder.',
          'Hayır; meclis kararları valiye değil il encümenine gönderilir.',
          'Hayır; valinin iade süresi 15 gün olup meclis kararları 1 ay sonra gönderilir.',
        ],
        0,
        '5302 sayılı Kanun m.15’in açık hükmüne göre il genel meclisi tarafından alınan kararların tam metni en geç **beş gün** içinde valiye gönderilir; vali hukuka aykırı gördüğü kararları **yedi gün** içinde gerekçeli olarak yeniden görüşülmek üzere meclise iade edebilir. Olaydaki sürelerin her ikisi de Kanun’a uygundur.',
        '5302 s. K. m. 15'
      ),
      q(
        13,
        2,
        'İleri',
        'Olay: 36 üyeli (B) İl Genel Meclisinde, valinin hukuka aykırı olduğu gerekçesiyle iade ettiği bir karar yeniden görüşülmüştür. Toplantıya 25 üye katılmış ve oylamada 18 kabul, 5 ret, 2 çekimser oy çıkmıştır.\n\n5302 sayılı Kanun m.15’e göre meclisin iade edilen kararda ısrarı gerçekleşmiş midir?',
        [
          'Evet, toplantıya katılanların salt çoğunluğu (13 oy) aşıldığı için karar kesinleşmiştir.',
          'Hayır; 5302 m.15 uyarınca valinin iade ettiği kararda ısrar edilebilmesi için il genel meclisi üye tam sayısının salt çoğunluğu (36 üyede en az 19 oy) gerektiğinden, 18 kabul oyuyla ısrar gerçekleşmemiştir.',
          'Evet, çekimser oylar kabul sayıldığı için 20 oyla kesinleşmiştir.',
          'Hayır, ısrar için üye tam sayısının üçte iki çoğunluğu (24 oy) gerekir.',
          'Evet, iade üzerine yapılan ikinci oylamada basit çoğunluk yeterlidir.',
        ],
        1,
        '5302 sayılı Kanun m.15 uyarınca yeniden görüşülmesi istenilen kararlarda il genel meclisi **üye tam sayısının salt çoğunluğuyla** ısrar ederse karar kesinleşir. 36 üyeli mecliste üye tam sayısının salt çoğunluğu 19’dur; 18 kabul oyu ısrar nisabını sağlamamıştır.',
        '5302 s. K. m. 15'
      ),
      q(
        13,
        3,
        'İleri',
        'Olay: (C) İl Genel Meclisi, valinin iade ettiği karar üzerinde üye tam sayısının salt çoğunluğuyla ısrar ederek kararı kesinleştirmiştir. Vali ise kararın kamu yararına ve mevzuata ağır aykırılık taşıdığı görüşündedir.\n\n5302 sayılı Kanun m.15’e göre valinin bu aşamada izleyebileceği hukuki yol ve hak düşürücü/kanuni süre nedir?',
        [
          'Vali kararı yeniden meclise ikinci kez iade eder.',
          'Vali kararı tek taraflı idari emirle iptal eder.',
          'Vali, meclisin ısrarı ile kesinleşen kararlar aleyhine, kararın kesinleştiği tarihten itibaren 10 gün içinde idari yargıya başvurabilir.',
          'Vali 60 gün içinde Danıştaydan meclisin feshini ister.',
          'Vali kararı yürürlüğe koymamak için dosyayı arşivde bekletir.',
        ],
        2,
        '5302 sayılı Kanun m.15’in son cümleleri uyarınca vali, il genel meclisinin ısrarı ile kesinleşen kararlar aleyhine **on gün** içinde idari yargıya başvurabilir. İptal etmeyip uygulamak zorunda olduğu karara karşı yargı yoluna gitmesi vesayet denetiminin yargısal biçimidir.',
        '5302 s. K. m. 15'
      ),
      q(
        13,
        4,
        'İleri',
        'Olay: (D) İl Genel Meclisi aldığı bir yönetmelik kararını kendi web sitesinde yayımlayarak yürürlüğe koymuş; ancak bu kararın tam metnini hiç valiye göndermemiştir.\n\n5302 sayılı Kanun m.15 uyarınca bu meclis kararının hukuki durumu nedir?',
        [
          'Web sitesinde yayımlandığı anda yürürlüğe girer.',
          'Kararı meclis başkanı imzaladığı için valiye gönderilmese de geçerlidir.',
          'Yalnızca bütçe kararlarının valiye gönderilmesi gerekir; yönetmelikler gönderilmez.',
          '5302 m.15’in açık hükmü uyarınca valiye gönderilmeyen il genel meclisi kararları yürürlüğe girmez.',
          '15 gün geçtikten sonra valiye gönderilmese de kesinleşir.',
        ],
        3,
        '5302 sayılı Kanun m.15’in ikinci cümlesi son derece nettir: "**Valiye gönderilmeyen kararlar yürürlüğe girmez.**" Bu nedenle valiye gönderme yürürlük şartıdır.',
        '5302 s. K. m. 15'
      ),
      q(
        13,
        5,
        'Orta',
        '5302 sayılı Kanun m.15’e göre kesinleşen il genel meclisi kararlarının özetleri kesinleştiği tarihten itibaren en geç kaç gün içinde uygun araçlarla halka duyurulur?',
        [
          '3 gün içinde',
          '5 gün içinde',
          '10 gün içinde',
          '15 gün içinde',
          '7 gün içinde',
        ],
        4,
        '5302 sayılı Kanun m.15 uyarınca kesinleşen meclis kararlarının özetleri kesinleşme tarihinden itibaren **yedi gün** içinde uygun araçlarla halka duyurulur (5393 m.23 ile paraleldir).',
        '5302 s. K. m. 15'
      ),
      q(
        13,
        6,
        'İleri',
        'Olay: (E) İl Genel Meclisi kararının tam metni valiliğe gönderilmiş, vali 7 günlük süre içinde kararı meclise iade etmemiştir. Ancak 12. günde vali, söz konusu kararı hukuka aykırı bularak yeniden görüşülmek üzere meclise iade yazısı yazmıştır.\n\n5302 sayılı Kanun m.15 uyarınca valinin 12. gündeki iade yazısının hukuki sonucu nedir?',
        [
          'Valinin 7 günlük iade süresi dolduğundan karar iade edilmeyerek kesinleşmiştir; 12. gündeki iade yazısı hukuken geçerli bir iade sonucu doğurmaz.',
          'Vali istediği zaman kararları meclise iade edebilir.',
          '12. gündeki iade üzerine meclisin 3/4 oyla karar alması gerekir.',
          'Karar yürürlükten kalkar.',
          'Meclis başkanı isterse iadeyi kabul edip oylama yaptırmaz.',
        ],
        0,
        '5302 sayılı Kanun m.15 gereğince vali hukuka aykırı gördüğü meclis kararını **yedi gün** içinde meclise iade edebilir; yeniden görüşülmesi istenilmeyen kararlar 7 günlük sürenin sonunda kesinleşir. Süre geçtikten sonra yapılan iade hukuki sonuç doğurmaz (genel idari yargı/60 gün içinde doğrudan idari dava şartları saklıdır).',
        '5302 s. K. m. 15'
      ),
      q(
        13,
        7,
        'İleri',
        'Olay: (F) İlinde vali, il genel meclisi kararını hukuka uygun bulmakla birlikte "il özel idaresi bütçesi bakımından bu yatırımın gelecek yıla bırakılmasının daha yerinde olacağını" ileri sürerek yalnızca **yerindelik** gerekçesiyle kararı meclise iade etmiştir.\n\n5302 sayılı Kanun m.15 ve Anayasa m.127 çerçevesinde valinin iade yetkisinin kapsamı nedir?',
        [
          'Vali yalnızca "hukuka aykırı gördüğü" kararları iade edebilir (5302 m.15); bununla birlikte meclis üye tam sayısının salt çoğunluğuyla ısrar ettiğinde karar kesinleştiği için nihai karar yine seçilmiş meclise aittir.',
          'Vali hem yerindelik hem hukukilik denetimi yaparak meclis kararını doğrudan değiştirir.',
          'Vali kararı yerindelik sebebiyle iptal ederse meclis ısrar edemez.',
          'Vali hiçbir şekilde bütçe veya yatırım kararlarını iade edemez.',
          'Yerindelik iadesinde karar kendiliğinden Danıştaya gider.',
        ],
        0,
        '5302 sayılı Kanun m.15’in açık ifadesiyle vali "hukuka aykırı gördüğü" kararları 7 gün içinde gerekçeli olarak iade edebilir; yerindelik denetimi yapma veya kararın içeriğini değiştirme yetkisi yoktur. Ayrıca meclisin salt çoğunlukla ısrarı hâlinde karar kesinleşir.',
        '5302 s. K. m. 15; Anayasa m. 127'
      ),
      q(
        13,
        8,
        'İleri',
        'Olay: (G) İl Genel Meclisinin kesinleşen bir kararına karşı, kararın doğrudan kendi arsa mülkiyetini olumsuz etkilediğini düşünen bir vatandaş idari yargıda iptal davası açmak istemektedir.\n\n5302 sayılı Kanun m.15 ve 2577 sayılı İYUK hükümleri açısından vatandaşın dava hakkı nasıl değerlendirilir?',
        [
          'Meclis kararlarına karşı yalnızca vali dava açabilir.',
          '5302 m.15’teki 10 günlük süre valinin ısrar kararlarına açacağı dava içindir; menfaati ihlal edilen vatandaş ise genel idari yargı kuralları (2577 s. İYUK m.7, 60 gün) çerçevesinde kesinleşen ve yürürlüğe giren il genel meclisi kararına karşı idari yargıda iptal davası açabilir.',
          'Vatandaş da mutlaka 10 gün içinde dava açmalıdır.',
          'Vatandaş önce il encümeninin iznini almalıdır.',
          'İl genel meclisi kararlarına karşı yargı yolu kapalıdır.',
        ],
        1,
        '5302 m.15’teki 10 günlük süre valinin ısrar üzerine kesinleşen meclis kararına karşı başvuracağı özel dava süresidir. İdari işlem niteliğindeki kesinleşmiş meclis kararına karşı menfaati ihlal edilen bireyler ise 2577 sayılı İYUK’taki genel dava açma süresi (60 gün) içinde iptal davası açabilirler.',
        '5302 s. K. m. 15; 2577 s. İYUK m. 7'
      ),
      q(
        13,
        9,
        'İleri',
        'Olay: 5302 sayılı Kanun m.15 ve 5393 sayılı Belediye Kanunu m.23 karşılaştırıldığında; **valinin** il genel meclisi kararları üzerindeki denetimi ile **mülki idare amirinin** belediye meclisi kararları üzerindeki denetimi arasında aşağıdakilerden hangisi temel bir farktır?',
        [
          'Belediye meclisi kararları valiliğe gönderilmeden yürürlüğe girer.',
          'Belediyede belediye başkanı da mülki idare amiri de kararları iade edebilir.',
          '5393 m.23’te kararları 5 gün içinde iade yetkisi belediye başkanına, kesinleşen kararlara karşı yargıya gitme yetkisi ise hem belediye başkanına (10 gün) hem mülki idare amirine tanınmıştır; 5302 m.15’te ise il genel meclisi başkanı vali olmadığı için 7 gün içinde meclise iade yetkisi de, 10 gün içinde yargıya başvurma yetkisi de valiye verilmiştir.',
          'İl genel meclisi kararlarına karşı vali hiçbir zaman dava açamaz.',
          'Belediye meclisi kararlarında ısrar çoğunluğu 2/3, il genel meclisinde 3/4’tür.',
        ],
        2,
        'Çok önemli bir Kaymakamlık sınav ayrımıdır: 5393 m.23’te meclis başkanı aynı zamanda belediye başkanı olduğu için 5 günlük iade yetkisi belediye başkanınındır (kaymakam/vali iade edemez, sadece kesinleşen kararlara karşı yargıya gidebilir). 5302 m.15’te ise vali meclisin başkanı olmadığı için kararları 7 gün içinde meclise iade yetkisi doğrudan **valiye** verilmiştir ve ısrar hâlinde vali 10 gün içinde yargıya başvurabilir.',
        '5302 s. K. m. 15; 5393 s. K. m. 23'
      ),
      q(
        13,
        10,
        'İleri',
        'Olay: (H) İlinde il genel meclisi üyesi olan (Y), il genel meclisinin aldığı ve valinin de hukuka uygun bularak iade etmediği bir kararın halk tarafından öğrenilmesi için il özel idaresinin resmî duyuru yapmadığını görmüştür.\n\n5302 sayılı Kanun m.15’e göre kesinleşen kararların halka duyurulması yükümlülüğü hangi süre içinde yerine getirilir?',
        [
          'Karar kesinleştikten sonra en geç 30 gün içinde',
          'Sadece yıl sonunda faaliyet raporuyla',
          'Yalnızca bütçe kararları duyurulur.',
          'Kesinleştiği tarihten itibaren en geç 7 gün içinde uygun araçlarla halka duyurulur.',
          'Duyuru yalnızca muhtarlara tebliğ ile yapılır.',
        ],
        3,
        '5302 sayılı Kanun m.15’in son fıkrası gereğince kesinleşen il genel meclisi kararlarının özetleri **yedi gün** içinde uygun araçlarla halka duyurulur.',
        '5302 s. K. m. 15'
      ),
      q(
        13,
        11,
        'İleri',
        'Olay: (I) İl Genel Meclisinin bir kararı valiye gönderilmiş, vali kararın yürütülmesini durdurarak meclis kararını yeniden görüşülmek üzere iade etmiştir. Meclis iade üzerine yaptığı ikinci görüşmede kararda değişiklik yapmadan tekrar oylama yapmak yerine, kararı kökten değiştirip bambaşka yeni bir düzenleme kabul etmiştir.\n\n5302 sayılı Kanun m.15 açısından meclisin iade üzerine kararı değiştirerek aldığı bu yeni kararın statüsü nedir?',
        [
          'Yeni karar da önceki kararın devamı sayılır ve artık valiye gönderilmez.',
          'Yeni karar doğrudan yürürlüğe girer, vali artık itiraz edemez.',
          'Meclisin yeni kararı ısrar kararı değil ilk kez alınan yeni bir karar niteliğinde olduğundan 5 gün içinde yeniden valiye gönderilmesi gerekir; vali bu yeni karara karşı da 7 gün içinde hukuka aykırılık sebebiyle iade yetkisini kullanabilir.',
          'İade edilen karar üzerinde meclis hiçbir değişiklik yapamaz.',
          'Değiştirilen karar il encümenince onaylanır.',
        ],
        2,
        'Meclis iade üzerine kararı olduğu gibi benimsemek (ısrar) yerine içeriğini değiştiren yeni bir karar alırsa, bu artık eski kararın ısrarla kesinleşmesi değil **yeni bir meclis kararı** olur; dolayısıyla m.15 gereğince en geç 5 gün içinde valiye gönderilir ve valinin 7 günlük inceleme/iade süreci yeniden işler.',
        '5302 s. K. m. 15'
      ),
      q(
        13,
        12,
        'Orta',
        '5302 sayılı Kanun m.15 uyarınca il genel meclisi kararının valiye gönderilmesinin ardından vali kararın iptali için idari yargıya başvurursa, kararın yürürlüğü hakkında genel idari yargılama kuralı nedir?',
        [
          'Valinin dava açması tek başına meclis kararının yürürlüğünü kendiliğinden durdurmaz; yürütmenin durdurulması istenmesi ve mahkemece bu yönde karar verilmesi gerekir.',
          'Dava açıldığı anda karar otomatik olarak yürürlükten kalkar.',
          'Vali kendi idari emriyle mahkeme kararına gerek kalmadan yürütmeyi durdurur.',
          'İdari yargı meclis kararlarında yürütmenin durdurulmasına karar veremez.',
          'Karar dava sonuçlanana kadar kesinlikle askıya alınır.',
        ],
        0,
        '2577 sayılı İYUK m.27 uyarınca idari yargıda dava açılması dava edilen işlemin yürütmesini kendiliğinden durdurmaz (kanunda açıkça aksi yazılmadıkça). 5302 m.15’te valinin dava açmasının yürütmeyi otomatik durduracağına dair bir hüküm yoktur; bu nedenle yürütmenin durdurulması kararı yargı merciince verilir.',
        '5302 s. K. m. 15; 2577 s. İYUK m. 27'
      ),
      q(
        13,
        13,
        'İleri',
        'Olay: (J) İl Genel Meclisinin bir kararı kesinleştikten sonra valiye gönderilmiş ve vali tarafından iade edilmeyip 7 gün içinde halka duyurulmuştur. Ancak karar alınırken 32 üyeli mecliste yalnızca 16 üye hazır bulunmuştur.\n\n5302 sayılı Kanun m.13 ve m.15 çerçevesinde bu kararın hukuki geçerliliği nedir?',
        [
          'Vali iade etmediği için toplantı yeter sayısı eksikliği tamamen ortadan kalkmıştır.',
          '32 üyeli mecliste üye tam sayısının salt çoğunluğu 17 olduğundan 16 üye ile toplantı yeter sayısı sağlanamamıştır; valinin iade etmemiş olması şekil/yeter sayı yönünden hukuka aykırı bu kararın idari yargıda iptal edilmesini engellemez.',
          '16 üye 32’nin yarısı olduğundan toplantı yeter sayısı sağlanmıştır.',
          'Meclis başkanı isterse toplantı yeter sayısını 15’e düşürebilir.',
          'Kesinleşen kararlara karşı yargı denetimi kapalıdır.',
        ],
        1,
        'Salt çoğunluk (üye tam sayısının yarıdan fazlası) 32 üyede 17 üyedir; 16 üye tam yarısıdır ve salt çoğunluk değildir. Toplantı nisabı olmadan alınan karar hukuka aykırıdır ve valinin iade etmemiş olması hukuka aykırılığı ortadan kaldırmaz, yargıda iptale konu olur.',
        '5302 s. K. m. 13, m. 15'
      ),
      q(
        13,
        14,
        'İleri',
        'Olay: (K) İl Genel Meclisinin bir kararı valiye süresi içinde gönderilmesine rağmen, vali 7 günlük süre dolmadan görevinden başka bir ile atanmış ve yerine yeni vali 8. günde başlamıştır.\n\n5302 sayılı Kanun m.15 ve idare hukukunun sürekliliği ilkesi açısından bu karar nasıl sonuç doğurur?',
        [
          'Vali değiştiği için karar hükümsüz kalır.',
          'Yeni vali göreve başladığı günden itibaren yeniden 7 gün süreye sahip olur.',
          '7 günlük süre yeni atanacak valiyi beklerken sonsuza kadar durur.',
          '7 günlük yasal süre idari makam (Valilik) için işler; bu süre içinde valilik makamınca (veya vali vekilince) meclise iade işlemi yapılmamışsa karar 7. günün sonunda kesinleşir (ancak valiliğin yargıya başvurma koşulları saklıdır).',
          'Karar kendiliğinden İçişleri Bakanlığına gider.',
        ],
        3,
        'İdari yetkiler kişilere değil makamlara (Valiliğe) tanınmıştır ve süreler devamlılık esasına göre işler; vali değişikliği veya yokluğunda vali vekili görev yapar. 7 gün içinde Valilikçe iade edilmeyen karar kesinleşir.',
        '5302 s. K. m. 15'
      ),
      q(
        13,
        15,
        'İleri',
        'Olay: (L) İl Genel Meclisi, bir köy yolunun asfaltlanmasıyla ilgili karar almış ve kararı 5 gün içinde valiye sunmuştur. Vali ise kararın hukuka aykırılığı nedeniyle değil, il özel idaresinin başka bir köy yoluna öncelik vermesi gerektiği düşüncesiyle 7 gün içinde meclise iade etmiştir. Meclis iade üzerine toplanıp kararında ısrar edememiş (üye tam sayısının salt çoğunluğu sağlanamamış) fakat eski kararı da değiştirmemiştir.\n\n5302 sayılı Kanun m.15’e göre iade edilen karar hakkında ısrar oylamasında salt çoğunluk çıkmazsa kararın durumu ne olur?',
        [
          'Karar kendiliğinden kesinleşmiş sayılır.',
          'Karar 60 gün sonra tekrar oylanmadan yürürlüğe girer.',
          'Karar il encümenince onaylanır.',
          'Israr oylamasında eski karar kabul edilmemiş olur; ancak valinin kararı iade gerekçesi hukuka uygunluk dışındaysa meclis üyeleri veya ilgili menfaattarların idari işlem denetimi tartışması saklı kalır. Yine de meclis üye tam sayısının salt çoğunluğu sağlanamadığından ısrar yoluyla karar kesinleşmemiştir.',
          'Vali kararı kendi istediği köye uyarlayarak uygular.',
        ],
        3,
        '5302 m.15 gereğince yeniden görüşülmesi istenilen kararlarda il genel meclisi **üye tam sayısının salt çoğunluğuyla** ısrar ederse karar kesinleşir. Salt çoğunluk sağlanamadığında karar kesinleşme niteliği kazanmaz.',
        '5302 s. K. m. 15'
      ),
      q(
        13,
        16,
        'Orta',
        '5302 sayılı Kanun m.15 uyarınca valinin il genel meclisi kararlarını meclise iade ederken uyması gereken şekil şartı nedir?',
        [
          'Sözlü olarak meclis başkanına bildirmesi yeterlidir.',
          'İade nedenlerini yazılı ve gerekçeli olarak belirtmek zorundadır.',
          'Yalnızca genel sekreterin imzasıyla iade edebilir.',
          'İade gerekçesi göstermesi yasaktır.',
          'İadeyi basına açıklayarak yapar.',
        ],
        1,
        '5302 sayılı Kanun m.15’te açıkça valinin hukuka aykırı gördüğü kararları **gerekçeli olarak** yeniden görüşülmek üzere meclise iade edebileceği belirtilmiştir.',
        '5302 s. K. m. 15'
      ),
      q(
        13,
        17,
        'İleri',
        'Olay: (M) İl Genel Meclisi tarafından alınan yönetmelik niteliğindeki bir düzenleyici karar kesinleştikten sonra 7 gün içinde uygun araçlarla halka duyurulmuş, ayrıca Resmî Gazete’de yayımlanması gerekip gerekmediği sorulmuştur.\n\n5302 sayılı Kanun m.15 ve Anayasa m.124 çerçevesinde il özel idaresi yönetmeliklerinin yayımlanması hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Anayasa m.124 uyarınca mahalli idarelerce çıkarılan ve tüm yurtta değil belirli bir ilde uygulanan yönetmelikler Resmî Gazete’de yayımlanmak zorunda olmayıp, kanun gereği mahalli uygun araçlarla (il özel idaresi duyuru panosu, yerel basın, internet sitesi vb.) halka duyurulmasıyla yürürlüğe girer.',
          'Tüm il özel idaresi yönetmeliklerinin Resmî Gazete’de yayımlanması anayasal zorunluluktur.',
          'Yönetmelikler yalnızca meclis tutanaklarında kalır, halka açıklanmaz.',
          'İl genel meclisi hiçbir yönetmelik çıkaramaz.',
          'Yönetmelikler yalnızca Cumhurbaşkanlığı Külliyesi ilan panosunda asılır.',
        ],
        0,
        'Anayasa m.124 uyarınca hangi yönetmeliklerin Resmî Gazete’de yayımlanacağı kanunla belirtilir; 3011 sayılı Kanun ve 5302 m.15 gereği il özel idaresi yönetmelikleri Resmî Gazete’de değil, mahallinde çıkan gazete veya uygun diğer yayın/duyuru araçlarıyla ilan edilir.',
        'Anayasa m. 124; 5302 s. K. m. 15; 3011 s. K.'
      ),
      q(
        13,
        18,
        'İleri',
        'Olay: (N) İl Genel Meclisi kararının tam metni, meclisin kararı aldığı günün üzerinden 9 gün geçtikten sonra valiliğe gönderilmiştir.\n\n5302 sayılı Kanun m.15’teki 5 günlük gönderme süresi açısından valinin bu karara yaklaşımı nasıl olmalıdır?',
        [
          '5 günlük süre geçtikten sonra gelen karar yine valiye ulaşmış sayılır ve valinin 7 günlük inceleme/iade süresi kararın valiliğe ulaştığı tarihten itibaren başlar.',
          '5 gün geçtikten sonra gelen karar artık meclis tarafından hiç alınmamış sayılır.',
          '5 gün geçerse vali artık kararı inceleyemez ve yargıya gidemez.',
          'Meclis kâtip üyelerinin üyeliği otomatik düşer.',
          'Karar 5. günün sonunda valiye gitmeden yürürlüğe girer.',
        ],
        0,
        '5302 m.15 gereği kararın 5 gün içinde valiye gönderilmesi emredilmişse de bu süre düzenleyici nitelikte olup valiliğin inceleme ve 7 günlük iade süresi kararın fiilen valiliğe ulaştığı tarihten itibaren başlar; gönderilmedikçe karar yürürlüğe girmez.',
        '5302 s. K. m. 15'
      ),
      q(
        13,
        19,
        'İleri',
        'Olay: (O) İl Genel Meclisinde vali tarafından iade edilen bir meclis kararının görüşülmesi esnasında meclis başkanı "bu konuda salt çoğunluk aranmaz, iade öncesi gibi katılanların salt çoğunluğu yeterlidir" diyerek oylamayı 30 üyeli mecliste 17 üyenin katıldığı toplantıda 10 kabul oyuyla geçmiş saymıştır.\n\n5302 sayılı Kanun m.15’e göre bu tutanağın hukuki değeri nedir?',
        [
          'Karar geçerlidir; 17 üyenin salt çoğunluğu 9’dur.',
          '30 üyeli mecliste üye tam sayısının salt çoğunluğu 16 olduğundan, 10 kabul oyuyla ısrar kesinleşmemiştir; meclis başkanının kararı geçersizdir ve hukuken karar kesinleşmemiş sayılır.',
          'Israr için 20 oy gerekir.',
          '10 oy üye tam sayısının 1/3’ü olduğundan yeterlidir.',
          'İade edilen kararların ikinci oylamasını il encümeni yapar.',
        ],
        1,
        '5302 m.15 açıkça iade edilen kararda ısrar edilebilmesi için "**üye tam sayısının salt çoğunluğuyla**" ısrar şartını koymuştur. 30 üyeli mecliste üye tam sayısının salt çoğunluğu 16’dır; 10 kabul oyuyla karar kesinleşmez.',
        '5302 s. K. m. 15'
      ),
      q(
        13,
        20,
        'İleri',
        '5302 sayılı Kanun m.15’e göre aşağıdakilerden hangisi il genel meclisi kararlarının kesinleşme ve yürürlük süreciyle ilgili doğru bir sıralamadır?',
        [
          'Karar alınır → Halka duyurulur → Valiye gönderilir → Danıştay onaylar',
          'Karar alınır → İl encümenine gider → 10 günde valiye sunulur → 30 günde kesinleşir',
          'Karar alınır → Vali isterse doğrudan değiştirir → Meclis onaylar',
          'Karar alınır → 7 günde ilçe kaymakamlarına gönderilir → Muhtarlar imzalar',
          'Karar alınır → En geç 5 gün içinde tam metni valiye gönderilir → Vali 7 gün içinde iade etmezse kesinleşir (iade ederse meclisin üye tam sayısının salt çoğunluğuyla ısrarı üzerine kesinleşir, vali 10 gün içinde idari yargıya başvurabilir) → Kesinleşen karar özetleri 7 gün içinde halka duyurulur.',
        ],
        4,
        '5302 sayılı Kanun m.15’te öngörülen kesinleşme, vesayet ve ilan zinciri eksiksiz olarak E seçeneğinde sıralanmıştır: 5 gün içinde valiye gönderme → 7 gün içinde valinin iade hakkı → ısrarda üye tam sayısının salt çoğunluğu → ısrar hâlinde valinin 10 gün içinde idari yargı başvurusu → kesinleşen karar özetlerinin 7 gün içinde duyurulması.',
        '5302 s. K. m. 15'
      ),
    ],
  },
  {
    id: 'kanun-5302-test-14',
    testNumber: 14,
    title: 'Test 14 · Komisyonlar, Denetim Yolları, Üyeliğin Düşmesi ve Meclis Feshi',
    articleRange: 'm. 16–24',
    focusSummary:
      '3–5 kişilik zorunlu/ihtiyari ihtisas komisyonları ve 5/10 iş günü süreleri, Ocak ayında seçilen denetim komisyonunun 45 iş günü Mart sonu raporu, soru-genel görüşme-faaliyet raporunda 3/4 yetersizlik ve İçişleri Bakanlığı, üyeliğin düşmesi ile Danıştay’ca meclis feshi.',
    durationMinutes: 25,
    questions: [
      q(
        14,
        1,
        'İleri',
        'Olay: (A) İl Genel Meclisinde, ihtisas komisyonları oluşturulurken "Eğitim, Kültür ve Sosyal Hizmetler Komisyonu" 4 üyeden, "Tarım ve Hayvancılık Komisyonu" 6 üyeden ve "İmar ve Bayındırlık Komisyonu" da 3 üyeden kurulmuştur.\n\n5302 sayılı Kanun m.16 uyarınca bu komisyon yapılanmasında görülen kanuna aykırılık nedir?',
        [
          'Tarım ve Hayvancılık Komisyonunun 6 üyeden kurulması kanuna aykırıdır; çünkü il genel meclisi ihtisas komisyonları en az 3, en fazla 5 kişiden oluşur.',
          'İmar ve Bayındırlık Komisyonunun 3 üyeden kurulması aykırıdır; en az 5 olmalıdır.',
          'Eğitim ve Kültür Komisyonu 4 üye olamaz.',
          'Tarım Komisyonu kurulması tamamen yasaktır.',
          'Üç komisyonun tamamı 7 kişiden kurulmalıdır.',
        ],
        0,
        '5302 sayılı Kanun m.16’ya göre il genel meclisi, üyeleri arasından en az üç, en fazla beş kişiden oluşan ihtisas komisyonları kurabilir (5216 m.15’teki 5–9 kişilik büyükşehir komisyonlarından farklıdır). 6 üyeli komisyon kurulması m.16’ya aykırıdır.',
        '5302 s. K. m. 16'
      ),
      q(
        14,
        2,
        'İleri',
        '5302 sayılı Kanun m.16 uyarınca il genel meclislerinde kurulması **kanunen zorunlu** olan ihtisas komisyonları aşağıdakilerin hangisinde tam ve doğru olarak verilmiştir?',
        [
          'Yalnızca Plan ve Bütçe Komisyonu ile İmar Komisyonu',
          'Eğitim, kültür ve sosyal hizmetler komisyonu; imar ve bayındırlık komisyonu; çevre ve sağlık komisyonu ile plan ve bütçe komisyonu',
          'Yalnızca İmar, Ulaşım ve Tarım komisyonları',
          'Denetim, Hukuk, Ulaşım ve Gençlik komisyonları',
          'İl genel meclisinde hiçbir zorunlu ihtisas komisyonu yoktur.',
        ],
        1,
        '5302 sayılı Kanun m.16’nın 2. fıkrası uyarınca il genel meclisinde eğitim, kültür ve sosyal hizmetler komisyonu, imar ve bayındırlık komisyonu, çevre ve sağlık komisyonu ile plan ve bütçe komisyonunun kurulması zorunludur (belediyelerde 5393 m.24 gereği yalnızca nüfusu 10.000’i aşanlarda plan-bütçe ve imar zorunluyken, il genel meclisinde bu dört komisyon zorunludur!).',
        '5302 s. K. m. 16'
      ),
      q(
        14,
        3,
        'İleri',
        'Olay: (B) İl Genel Meclisinde İmar ve Bayındırlık Komisyonuna havale edilen bir köy yerleşik alan imar işi 8 iş günüdür beklemekte; Çevre ve Sağlık Komisyonuna havale edilen bir konu ise 6 iş günü geçmesine rağmen meclise sunulmamıştır.\n\n5302 sayılı Kanun m.16 uyarınca ihtisas komisyonlarının rapor sunma süreleri hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Her iki komisyonun da rapor süresi 15 iş günüdür.',
          'Her iki komisyon da 3 iş gününde rapor vermelidir.',
          'İmar ve bayındırlık komisyonu dışındaki ihtisas komisyonları işleri 5 iş günü içinde sonuçlandırır (dolayısıyla Çevre ve Sağlık Komisyonu süresi dolduğu için meclis başkanı konuyu doğrudan meclis gündemine alır); imar işleri için ise süre 10 iş günü olduğundan 8. iş gününde süre henüz dolmamıştır.',
          'İmar komisyonu 5 iş günü, diğerleri 10 iş günüdür.',
          'Süre geçerse konu il encümenine devredilir.',
        ],
        2,
        '5302 sayılı Kanun m.16 gereğince ihtisas komisyonları kendilerine havale edilen işleri, imar işleri hariç en geç **beş iş günü**, imar işlerini ise en geç **on iş günü** içinde sonuçlandırırlar; bu sürelerin sonunda rapor meclise sunulmadığı takdirde konu meclis başkanı tarafından doğrudan meclis gündemine alınır.',
        '5302 s. K. m. 16'
      ),
      q(
        14,
        4,
        'İleri',
        'Olay: (C) İl Genel Meclisi, bir önceki yılın gelir ve giderleriyle hesap ve işlemlerinin denetimi için Denetim Komisyonu seçecektir.\n\n5302 sayılı Kanun m.17 uyarınca Denetim Komisyonunun seçim ayı, oylama usulü, çalışma süresi ve rapor sunum tarihi aşağıdakilerin hangisinde doğru verilmiştir?',
        [
          'Nisan toplantısında açık oyla 5 üye seçilir; 30 iş günü çalışıp Mayıs sonuna kadar rapor verir.',
          'Kasım toplantısında seçilir; 60 iş günü çalışıp Aralık sonunda rapor verir.',
          'Şubat toplantısında seçilir; 20 iş günü çalışıp Mart ortasında rapor verir.',
          'Her yıl Ocak ayı toplantısında gizli oyla 3–5 üye seçilir; en geç 45 iş günü içinde çalışmalarını tamamlar ve raporunu Mart ayının sonuna kadar meclis başkanlığına sunar.',
          'Aralık toplantısında vali tarafından atanır; çalışma süresi sınırsızdır.',
        ],
        3,
        '5302 sayılı Kanun m.17 uyarınca il genel meclisi, her yıl **Ocak ayı** toplantısında il özel idaresinin bir önceki yıl gelir ve giderleri ile hesap ve işlemlerinin denetimi için kendi üyeleri arasından **gizli oyla** ve üye sayısı üçten az beşten çok olmamak üzere bir denetim komisyonu oluşturur. Komisyon çalışmalarını **kırk beş iş günü** içinde tamamlar ve buna ilişkin raporunu **Mart ayının sonuna kadar** meclis başkanlığına sunar.',
        '5302 s. K. m. 17'
      ),
      q(
        14,
        5,
        'İleri',
        'Olay: (D) İl Genel Meclisinin Denetim Komisyonu incelemesi sırasında il özel idaresine ait bir akaryakıt alım ihalesinde sahte fatura düzenlendiğine ilişkin ciddi bulgulara rastlanmıştır.\n\n5302 sayılı Kanun m.17’nin son fıkrası gereğince konusu suç teşkil eden bu hususla ilgili ne yapılır?',
        [
          'Denetim komisyonu doğrudan görevli memurları tutuklama kararı verir.',
          'Konu yalnızca gizli oturumda görüşülüp dosya kapatılır.',
          'Vali izin vermezse savcılığa bildirilemez.',
          'Meclis suçlu gördüğü personele hapis cezası keser.',
          'Konusu suç teşkil eden hususlarla ilgili olarak meclis başkanlığı tarafından yetkili mercilere suç duyurusunda bulunulur.',
        ],
        4,
        '5302 sayılı Kanun m.17’nin son cümlesi uyarınca Denetim Komisyonu raporunda konusu suç teşkil eden hususlarla ilgili olarak **meclis başkanlığı tarafından yetkili mercilere suç duyurusunda bulunulur**.',
        '5302 s. K. m. 17'
      ),
      q(
        14,
        6,
        'İleri',
        'Olay: (E) İl Genel Meclisinin Mart ayı toplantısında Vali tarafından bir önceki yıla ait il özel idaresi faaliyet raporu sunulmuştur. Meclis üyelerinin 40 üyeli mecliste 28’i faaliyet raporundaki açıklamaları yetersiz bularak yetersizlik kararı almıştır.\n\n5302 sayılı Kanun m.18 ve m.39 uyarınca ortaya çıkan hukuki sonuç nedir?',
        [
          '5302 m.18’e göre faaliyet raporundaki açıklamaların meclis üye tam sayısının dörtte üç (3/4) çoğunluğuyla (40 üyede 30 oy) yeterli görülmemesi gerekir; 28 oyla kanuni 3/4 yetersizlik nisabı sağlanamamıştır (sağlansaydı dahi tutanak meclis başkanınca İçişleri Bakanlığına gönderilirdi).',
          '28 oyla (2/3) valinin valilik görevi Danıştay kararıyla düşer.',
          'Yetersizlik oylaması için salt çoğunluk (21 oy) yeterlidir.',
          'Faaliyet raporu belediyelerde olduğu gibi Nisan ayında sunulur.',
          'Valinin faaliyet raporu oylanamaz, yalnızca bilgi için okunur.',
        ],
        0,
        '5302 sayılı Kanun m.18 ve m.39 uyarınca vali **Mart** ayı toplantısında bir önceki yıla ait faaliyet raporunu meclise sunar. Faaliyet raporundaki açıklamalar **meclis üye tam sayısının dörtte üç (3/4) çoğunluğuyla** yeterli görülmezse yetersizlik kararıyla görüşmeleri kapsayan tutanak meclis başkanı tarafından gereği yapılmak üzere **İçişleri Bakanlığına** gönderilir. 40 üyeli mecliste 3/4 çoğunluk 30 oydur; 28 oy yetersizdir.',
        '5302 s. K. m. 18, m. 39'
      ),
      q(
        14,
        7,
        'İleri',
        'Olay: (F) İl Genel Meclisinde üye (X), mazeretsiz ve izinsiz olarak arka arkaya 4 meclis birleşimine katılmamıştır. Meclis yönetimi (X)’in üyeliğinin sona ermesi için işlem başlatacaktır.\n\n5302 sayılı Kanun m.19 uyarınca bu durumda izlenmesi gereken usul ve karar nisabı nedir?',
        [
          'Üye (X)’in üyeliği savunma alınmadan meclis başkanının yazısıyla düşer.',
          'Özürsüz veya izinsiz olarak arka arkaya üç birleşim günü veya bir yıl içinde yapılan toplantıların yarısına katılmayan üyenin üyeliğinin düşmesine, **savunması alındıktan sonra üye tam sayısının salt çoğunluğuyla** il genel meclisi karar verir.',
          'Üyeliğin düşmesine il encümeni karar verir.',
          'Karar için üye tam sayısının üçte iki çoğunluğu gerekir.',
          'Üye düşme kararını yalnızca il seçim kurulu verir.',
        ],
        1,
        '5302 sayılı Kanun m.19 gereğince özürsüz veya izinsiz olarak arka arkaya üç birleşim günü veya bir yıl içinde yapılan toplantıların yarısına katılmayan üyenin üyeliğinin düşmesine, **savunması alındıktan sonra üye tam sayısının salt çoğunluğuyla** meclisçe karar verilir.',
        '5302 s. K. m. 19'
      ),
      q(
        14,
        8,
        'İleri',
        'Olay: (G) İl Genel Meclisinin seçilmiş üyelerinden biri kesinleşmiş yargı kararıyla memuriyete engel bir suçtan mahkûm olarak seçilme yeterliğini kaybetmiştir.\n\n5302 sayılı Kanun m.19 uyarınca seçilme yeterliğini kaybeden il genel meclisi üyesinin üyeliğinin sona ermesine hangi merci karar verir?',
        [
          'İl genel meclisinin kendisi',
          'İl seçim kurulu başkanı',
          'Valinin bildirmesi üzerine Danıştay',
          'İl encümeni',
          'Doğrudan il valisi',
        ],
        2,
        '5302 sayılı Kanun m.19 uyarınca ölüm ve istifa hâlinde üyelik kendiliğinden düşer; devamsızlıkta meclis üye tam sayısının salt çoğunluğuyla karar verir; **seçilme yeterliğini kaybetme** hâlinde ise **valinin bildirmesi üzerine Danıştay** tarafından üyeliğin düşmesine karar verilir.',
        '5302 s. K. m. 19'
      ),
      q(
        14,
        9,
        'İleri',
        'Olay: (H) İl Genel Meclisi, kanunla verilen görevleri süresi içinde yapmayı ihmal ettiği, il özel idaresine ait işleri sürekli geciktirdiği ve bunun üzerine görev alanının dışındaki siyasi bildiriler yayımladığı gerekçesiyle feshedilmek istenmektedir.\n\n5302 sayılı Kanun m.22 uyarınca il genel meclisinin feshi hangi makamın bildirimi üzerine ve hangi yargı/idari merci kararıyla gerçekleşir?',
        [
          'Valinin doğrudan aldığı kararla feshedilir.',
          'Cumhurbaşkanı kararıyla feshedilir.',
          'İl encümeninin bildirimi üzerine Yüksek Seçim Kurulu tarafından feshedilir.',
          'İçişleri Bakanlığının bildirimi üzerine Danıştay kararı ile feshedilir (Danıştay bu sürede en geç 1 ay içinde geçici toplantı erteleme tedbiri de verebilir).',
          'TBMM Genel Kurulu kararıyla feshedilir.',
        ],
        3,
        '5302 sayılı Kanun m.22’ye göre il genel meclisi; kendisine kanunla verilen görevleri süresi içinde yapmayı ihmal edip işleri sekteye/gecikmeye uğratırsa veya il özel idaresine verilen görevlerle ilgisi olmayan siyasi konularla meşgul olursa, **İçişleri Bakanlığının bildirimi üzerine Danıştay kararı ile** feshedilir (ayrıca İçişleri Bakanlığı bildirimle birlikte meclis toplantılarının ertelenmesini de isteyebilir; Danıştay bu hususu 1 ay içinde karara bağlar).',
        '5302 s. K. m. 22'
      ),
      q(
        14,
        10,
        'İleri',
        'Olay: (I) İl Genel Meclisi, Danıştay kararıyla feshedilmiş ve yeni meclis seçimleri yapılana kadar geçici bir yönetim boşluğu ortaya çıkmıştır. Aynı dönemde il özel idaresi adına acil bir taşınır alımı ve bütçe harcaması yapılması zorunludur.\n\n5302 sayılı Kanun m.23 uyarınca yeni meclis seçilinceye kadar meclise ait görevler kim tarafından yürütülür?',
        [
          'Doğrudan il valisi tek başına yürütür.',
          'İçişleri Bakanlığının atadığı kayyum heyeti tarafından yürütülür.',
          'İl merkez belediye meclisi tarafından yürütülür.',
          'Meclisten düşen üyeler seçime kadar göreve devam eder.',
          'Yeni meclis seçilinceye kadar il genel meclisine ait görevler, il encümeninin memur üyeleri tarafından yürütülür.',
        ],
        4,
        '5302 sayılı Kanun m.23’ün açık hükmü uyarınca il genel meclisinin Danıştayca feshi, meclis toplantılarının ertelenmesi veya meclis üye tam sayısının yarıdan fazlasının tutuklanması/yedeklerinin de yetmemesi gibi hâllerde yeni meclis seçilinceye kadar meclis görevi **il encümeninin memur üyeleri** (genel sekreter ve valinin birim amirlerinden seçtiği 2 üye = 3 memur üye + vali başkanlığı) tarafından yürütülür.',
        '5302 s. K. m. 23'
      ),
      q(
        14,
        11,
        'Orta',
        '5302 sayılı Kanun m.16 uyarınca ihtisas komisyonlarına **uzman kişilerin veya diğer kurum temsilcilerinin** katılımı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Mahalle muhtarları ve ildeki kamu kuruluşlarının amirleri ile meslek kuruluşları, üniversiteler, sendikalar ve ilgili sivil toplum örgütlerinin temsilcileri, oy hakkı olmaksızın kendi görev alanlarına giren konularda komisyon toplantılarına katılıp görüş bildirebilir.',
          'Sivil toplum örgütleri ve üniversiteler komisyon toplantılarına oy hakkıyla katılır.',
          'Komisyon toplantılarına dışarıdan hiç kimse katılamaz.',
          'Yalnızca kaymakamlar komisyonlara oy hakkıyla katılabilir.',
          'Komisyon toplantılarında uzman görüşü alınması yasaktır.',
        ],
        0,
        '5302 sayılı Kanun m.16’nın 4. fıkrası gereğince mahalle ve köy muhtarları, kamu kuruluşu amirleri, meslek kuruluşları, üniversiteler, sendikalar ve gündemdeki konularla ilgili sivil toplum örgütlerinin temsilcileri **oy hakkı olmaksızın** ihtisas komisyonu toplantılarına katılabilir ve görüş bildirebilir.',
        '5302 s. K. m. 16'
      ),
      q(
        14,
        12,
        'İleri',
        'Olay: (J) İl Genel Meclisinde, Denetim Komisyonu çalışmalarını yürütürken il özel idaresine ait ihalelerle ilgili bazı muhasebe kayıtlarını yerinde görmek ve diğer kamu kurumlarından (banka/vergi dairesi vb.) bilgi ve belge istemek talep etmiştir.\n\n5302 sayılı Kanun m.17’ye göre Denetim Komisyonunun kamu kurum ve kuruluşları ile diğer kişilerden bilgi-belge isteme ve çalışma esasları hakkında hangisi doğrudur?',
        [
          'Komisyon yalnızca il özel idaresi dışındaki özel şirketlerin hesaplarını inceler.',
          'Komisyon, il özel idaresi birimleri ve bağlı kuruluşlarından her türlü bilgi ve belgeyi isteyebilir; bu istekler geciktirilmeksizin yerine getirilir; ayrıca komisyon vali tarafından il özel idaresi binası içinde belirlenen yerde çalışır ve gerektiğinde diğer kamu kurumları ve uzmanlardan da yararlanabilir.',
          'Komisyon üyeleri belgeleri kendi özel evlerine götürerek inceler.',
          'Birim amirleri denetim komisyonuna gizlilik gerekçesiyle bütçe defterlerini göstermeyebilir.',
          'Komisyon çalışmalarına uzman görevlendirilemez.',
        ],
        1,
        '5302 sayılı Kanun m.17 gereğince Denetim Komisyonu vali tarafından il özel idaresi binası içinde belirlenen yerde çalışır ve çalışmalarında kamu personeli dışındaki uzman kişilerden de yararlanabilir (ücreti meclisçe belirlenir); idare birimleri ve bağlı kuruluşlardan istenen her türlü bilgi ve belge geciktirilmeksizin verilmek zorundadır.',
        '5302 s. K. m. 17'
      ),
      q(
        14,
        13,
        'İleri',
        'Olay: (K) İl Genel Meclisi toplantısında bir meclis üyesi, meclis toplantılarının ve komisyon toplantılarının aynı güne denk gelmesi hâlinde her iki toplantı için ayrı ayrı iki huzur hakkı ödenmesini talep etmiştir.\n\n5302 sayılı Kanun m.24 uyarınca meclis üyelerine ödenecek huzur hakkı kuralı nasıldır?',
        [
          'Aynı gün hem meclis hem komisyon toplantısı varsa iki ayrı huzur hakkı ödenir.',
          'Meclis üyelerine hiçbir huzur hakkı ödenmez.',
          'Meclis üyelerine meclis ve komisyon toplantılarına katıldıkları her gün için huzur hakkı ödenir; ancak birden fazla toplantıya katılsalar dahi aynı gün için yalnızca bir huzur hakkı ödenir (ayrıca hastalık izinleri dışındaki azami yıllık gün sınırları geçerlidir).',
          'Huzur hakkı yalnızca ihtisas komisyonu başkanlarına ödenir.',
          'Huzur hakkı miktarını il encümeni serbestçe artırabilir.',
        ],
        2,
        '5302 sayılı Kanun m.24 uyarınca meclis başkanı ve meclis üyelerine meclis ve komisyon toplantılarına katıldıkları her gün için kanunda gösterilen gösterge rakamının Devlet memurları aylık katsayısıyla çarpımı tutarında huzur hakkı ödenir; bir gün içinde birden fazla toplantıya katılma hâlinde sadece bir huzur hakkı tahakkuk ettirilir.',
        '5302 s. K. m. 24'
      ),
      q(
        14,
        14,
        'İleri',
        'Olay: (L) İl Genel Meclisinde, ihtisas komisyonu kurulurken meclisteki üç siyasi parti grubunun üye sayıları sırasıyla 20, 12 ve 8 olarak dağılmışken; 20 üyeli çoğunluk partisi 5 kişilik Plan ve Bütçe Komisyonunun 5 üyesini de kendi partisinden seçmiştir.\n\n5302 sayılı Kanun m.16 uyarınca bu seçimin hukuki durumu nedir?',
        [
          'Komisyon üyeleri gizli oyla seçildiği için çoğunluk tüm üyeleri alabilir.',
          'Yalnızca en küçük partiye 1 üye verilmesi yeterlidir.',
          'Oranlı temsil yalnızca denetim komisyonunda uygulanır.',
          'İhtisas komisyonları (ve denetim komisyonu) her siyasi parti grubunun ve bağımsız üyelerin il genel meclisindeki üye sayısının meclis üye tam sayısına oranlanması suretiyle oluşturulduğundan (20/40=%50 -> 2 veya 3 üye, 12/40 -> 1 veya 2, 8/40 -> 1 üye), çoğunluğun tüm komisyonu kendi üyelerinden seçmesi Kanun’a açıkça aykırıdır.',
          'Bağımsız üyeler hiçbir oran hesabına katılmaz.',
        ],
        3,
        '5302 sayılı Kanun m.16 ve m.17 gereğince ihtisas komisyonları ile denetim komisyonu, **her siyasi parti grubunun ve bağımsız üyelerin meclisteki üye sayısının meclis üye tam sayısına oranlanması** suretiyle oluşturulur. Tek partinin tüm komisyon koltuklarını alması oranlı temsil hükmüne aykırıdır.',
        '5302 s. K. m. 16, m. 17'
      ),
      q(
        14,
        15,
        'İleri',
        'Olay: (M) İl Genel Meclisi üyelerinden biri, il özel idaresinin yürüttüğü bir hizmet nedeniyle ortaya çıkan mali sorumluluk konusunda "il genel meclisinin gensoru önergesi vererek valiyi görevden alabileceğini" iddia etmiştir.\n\n5302 sayılı Kanun m.18 ve m.39 çerçevesinde bu iddianın hukuki geçerliliği nedir?',
        [
          'Doğrudur; 5302 m.18’de gensoru düzenlenmiştir.',
          'Doğrudur; salt çoğunlukla gensoru kabul edilirse vali düşer.',
          'Yanlıştır; vali meclis oyuyla değil il encümeni oyuyla düşürülür.',
          'Doğrudur; 3/4 çoğunlukla doğrudan meclis valiyi azleder.',
          'Yanlıştır; 5302 sayılı Kanun m.18’de belediyelerdeki (5393 m.26) gibi "gensoru" mekanizması yoktur; meclis bilgi edinme ve denetim yetkisini yalnızca soru, genel görüşme ve faaliyet raporunu değerlendirme yollarıyla kullanabilir (3/4 yetersizlik kararında da vali doğrudan düşmez, tutanak İçişleri Bakanlığına gönderilir).',
        ],
        4,
        '5393 sayılı Belediye Kanunu m.26’da belediye başkanı hakkında **gensoru** öngörülmüşken, vali merkezi idarenin atadığı yüksek mülki amir olduğundan 5302 m.18’de **gensoru yoktur**; yalnızca soru, genel görüşme ve faaliyet raporunu değerlendirme yolları vardır.',
        '5302 s. K. m. 18, m. 39'
      ),
      q(
        14,
        16,
        'Orta',
        '5302 sayılı Kanun m.22’ye göre **feshedilen** il genel meclisinin yerine yeniden seçilen meclisin görev süresi ne kadardır?',
        [
          'Yeni seçilen meclis, yalnızca feshedilen meclisin kalan görev süresini tamamlar.',
          'Yeni seçilen meclis sıfırdan 5 yıl daha görev yapar.',
          'Yeni meclis seçilmez, bir sonraki genel seçime kadar vali meclis yerine bakar.',
          'Yeni meclis 2 yıl görev yapar.',
          'Yeni meclis yalnızca bütçe dönemine kadar görev yapar.',
        ],
        0,
        '5302 sayılı Kanun m.22 uyarınca feshedilen il genel meclisinin yerine seçilen meclis, **kalan süreyi** tamamlar (yerel yönetim seçim takvimi bütünlüğü ilkesi gereği 5 yıllık periyod bozulmaz).',
        '5302 s. K. m. 22'
      ),
      q(
        14,
        17,
        'İleri',
        'Olay: (N) İl Genel Meclisinin feshi istemiyle İçişleri Bakanlığı tarafından Danıştaya başvurulmuş ve aynı yazıyla meclis toplantılarının ertelenmesi (tedbir) talep edilmiştir.\n\n5302 sayılı Kanun m.22’ye göre Danıştayın meclis toplantılarının ertelenmesi talebini en geç ne kadar sürede karara bağlaması gerekir?',
        [
          'En geç 1 ay içinde karara bağlar.',
          'En geç 3 gün içinde karara bağlar.',
          'En geç 6 ay içinde karara bağlar.',
          'Danıştayın toplantı erteleme yetkisi yoktur.',
          'En geç 1 yıl içinde karara bağlar.',
        ],
        0,
        '5302 sayılı Kanun m.22’nin 2. fıkrasına göre İçişleri Bakanlığı, meclisin feshine dair bildirim ile birlikte, karar verilinceye kadar meclis toplantılarının ertelenmesini de isteyebilir; Danıştay bu hususu **en geç bir ay içinde** karara bağlar.',
        '5302 s. K. m. 22'
      ),
      q(
        14,
        18,
        'İleri',
        'Olay: (O) İl Genel Meclisi üyelerinden biri görev süresinin 3. yılında kendi görev alanıyla bağlantılı olarak il özel idaresine karşı taahhütte bulunmuş ve ihale almıştır.\n\n5302 sayılı Kanun m.21 uyarınca il genel meclisi üyelerinin il özel idaresine karşı iş yüklenme ve taahhüt yasağının kapsam ve süresi nedir?',
        [
          'Üyeler yalnızca görevden ayrıldıktan sonra ihaleye girebilirler; görev sırasında yasak yoktur.',
          'İl genel meclisi üyeleri görevleri süresince ve görevlerinin sona ermesinden itibaren **bir yıl** süreyle il özel idaresine ve bağlı kuruluşlarına karşı doğrudan veya dolaylı olarak taahhüde giremez, komisyonculuk ve temsilcilik yapamazlar.',
          'Yasak görevden sonra 5 yıl sürer.',
          'Meclis üyeleri sadece ilk 6 ay yasaklıdır.',
          'Bu yasak yalnızca il encümeninin memur üyelerini kapsar.',
        ],
        1,
        '5302 sayılı Kanun m.21 uyarınca il genel meclisi üyeleri, görevleri süresince ve görevlerinin sona ermesinden itibaren **bir yıl** süreyle il özel idaresi ve bağlı kuruluşlarına karşı doğrudan doğruya veya dolaylı olarak taahhüde giremez, komisyonculuk ve temsilcilik yapamazlar (5393 m.28 ile paraleldir).',
        '5302 s. K. m. 21'
      ),
      q(
        14,
        19,
        'İleri',
        'Olay: (P) İl Genel Meclisinin bir üyesi 5302 sayılı Kanun m.19’da öngörülen devamsızlık nedeniyle meclis kararıyla üyelikten düşürülmek üzeredir; ancak meclis söz konusu üyenin savunmasını istemeden oylama yapmış ve salt çoğunlukla üyeliği düşürmüştür.\n\nİdare hukuku ve 5302 m.19 açısından alınan bu düşme kararının hukuki sonucu nedir?',
        [
          'Salt çoğunluk sağlandığı için karar geçerlidir.',
          'Üyeliğin düşmesinde savunma alınmasına gerek yoktur.',
          '5302 m.19’da "savunması alındıktan sonra" karar verileceği açıkça emredildiğinden, savunma hakkı tanınmadan alınan üyelik düşürme kararı ağır şekil/usul sakatlığı nedeniyle idari yargıda iptal edilir.',
          'Üyenin yalnızca encümen üyeliği düşer.',
          'Savunma yalnızca vali tarafından alınır.',
        ],
        2,
        '5302 sayılı Kanun m.19’da devamsızlık nedeniyle üyeliğin düşürülmesinde **"savunması alındıktan sonra"** üye tam sayısının salt çoğunluğuyla karar verileceği açıkça şart koşulmuştur. Savunma alınmadan yapılan işlem usul yönünden hukuka aykırıdır.',
        '5302 s. K. m. 19'
      ),
      q(
        14,
        20,
        'İleri',
        '5302 sayılı Kanun m.16 uyarınca il genel meclisinde kurulan ihtisas komisyonlarının hazırladığı raporların halka açıklığı ve temini hakkında aşağıdaki ifadelerden hangisi doğrudur?',
        [
          'Komisyon raporları gizli devlet evrakıdır ve yayımlanamaz.',
          'Raporlar yalnızca meclis başkanının odasında tutulur.',
          'Raporlar yalnızca valinin izniyle okunabilir.',
          'İhtisas komisyonlarının raporları alenidir, çeşitli yollarla halka duyurulur ve isteyenlere il genel meclisi tarafından belirlenecek maliyet bedeli karşılığında verilir.',
          'Raporlar yalnızca yüksek yargı organlarına gönderilir.',
        ],
        3,
        '5302 sayılı Kanun m.16’nın son fıkrası gereğince ihtisas komisyonlarının raporları alenidir; çeşitli yollarla halka duyurulur ve isteyenlere il genel meclisi tarafından belirlenecek maliyet bedeli karşılığında verilir.',
        '5302 s. K. m. 16'
      ),
    ],
  },
];
