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

export const LAW_5393_P11_12: AnayasaTestPack[] = [
  {
    id: 'kanun-5393-test-11',
    testNumber: 11,
    title: 'Test 11 · Kuruluş, Birleşme, Sınır İhtilafları ve Tüzel Kişilik Değişiklikleri',
    articleRange: 'm. 4–12',
    focusSummary:
      'Yeni belediye kurulması, 5.000 metre mesafe ve havza yasakları, köy/belediye birleşmesi halkoylaması, sınır ihtilaflarının çözümü ve tüzel kişiliğin sona erdirilmesi usulleri.',
    durationMinutes: 25,
    questions: [
      q(
        11,
        1,
        'İleri',
        'Olay: Nüfusu 6.400’e ulaşan (A) köyünün sakinleri belediye statüsü kazanmak için başvuru yapmıştır. İncelemede köyün yerleşik alanının mevcut (B) ilçe belediyesinin sınırına 3.800 metre uzaklıkta kaldığı ve köy merasının bir bölümünün içme suyu havzası koruma kuşağına girdiği saptanmıştır.\n\n5393 sayılı Kanun m.4 çerçevesinde bu başvurunun hukuki akıbeti nedir?',
        [
          'Nüfusu 5.000’i aştığı için valilik onayıyla doğrudan yeni belediye kurulur.',
          'Kurulu bir belediye sınırına 5.000 metreden daha yakın olduğundan ve içme suyu havzası koruma alanı kapsamında yer aldığından yeni belediye kurulamaz.',
          'Yalnızca Çevre Bakanlığının vereceği özel ruhsatla köy belde belediyesine dönüştürülür.',
          'İl genel meclisinin üçte iki oyuyla mesafe şartı aşılabilir.',
          'Köy ihtiyar meclisi halkoylaması yaparsa yeni belediye tüzel kişiliği kazanır.',
        ],
        1,
        '5393 sayılı Kanun m.4 uyarınca nüfusu 5.000 ve üzerinde olan yerleşim birimlerinde belediye kurulabilmesi için yerleşik alanın kurulu bir belediye sınırına 5.000 metreden yakın olmaması ve içme-kullanma suyu havzaları ile sit veya koruma alanlarında bulunmaması şarttır.',
        '5393 s. K. m. 4'
      ),
      q(
        11,
        2,
        'İleri',
        'Olay: Merkez ilçe niteliği taşımayan yeni kurulan bir ilçenin merkez yerleşiminin nüfusu son nüfus sayımında 3.200 olarak tespit edilmiştir.\n\n5393 sayılı Kanun m.4 hükümleri gözetildiğinde bu ilçe merkezinde belediye kurulmasına ilişkin doğru kural aşağıdakilerden hangisidir?',
        [
          'Nüfusu 5.000’in altında kaldığı için belediye kurulamaz; köy muhtarlığı devam eder.',
          'İl ve ilçe merkezlerinde herhangi bir nüfus eşiği aranmaksızın belediye kurulması zorunludur.',
          'Nüfus 5.000’e ulaşana kadar yalnızca köylere hizmet götürme birliği görev yapar.',
          'Bölge halkının salt çoğunluğunun sandıkta onay vermesi gerekir.',
          'Belediye kurulması için çevre köylerin ilçe merkezine zorla bağlanması şarttır.',
        ],
        1,
        '5393 sayılı Kanun m.4/son uyarınca il ve ilçe merkezlerinde nüfus şartına bakılmaksızın belediye kurulması yasal zorunluluktur.',
        '5393 s. K. m. 4'
      ),
      q(
        11,
        3,
        'İleri',
        'Olay: (X) köyü ile komşu (Y) köyünün birleşerek tek bir belediye kurma talebinde bulunabilmeleri için yerleşim merkezlerinin birbirine azami uzaklığı ve toplam nüfus ölçütü 5393 sayılı Kanun m.4’te sıkı koşullara bağlanmıştır.\n\nBu birleşme yoluyla belediye kurulması için aranan yerleşim merkezleri arası azami mesafe ve toplam nüfus koşulu hangisidir?',
        [
          'En fazla 5.000 metre mesafe ve toplam 5.000 ve üzeri nüfus',
          'En fazla 3.000 metre mesafe ve toplam 7.500 ve üzeri nüfus',
          'En fazla 10.000 metre mesafe ve toplam 2.000 ve üzeri nüfus',
          'En fazla 2.500 metre mesafe ve toplam 10.000 ve üzeri nüfus',
          'En fazla 1.000 metre mesafe ve toplam 3.000 ve üzeri nüfus',
        ],
        0,
        '5393 sayılı Kanun m.4/2’ye göre bir veya birden fazla köyün köy ihtiyar meclisinin kararı veya seçmenlerinin en az yarısının yazılı başvurusu üzerine, yerleşim merkezlerinin meskûn saha sınırından itibaren en fazla 5.000 metre mesafede birleşerek toplam 5.000 ve üzeri nüfusa ulaşmaları hâlinde belediye kurulması süreci başlatılabilir.',
        '5393 s. K. m. 4'
      ),
      q(
        11,
        4,
        'Orta',
        '5393 sayılı Kanun m.4 uyarınca köylerin veya muhtelif yerleşim birimlerinin birleşerek yeni belediye kurması sürecinde halkoylamasını (plebisiti) organize edip sonucunu bildiren makam aşağıdakilerden hangisidir?',
        [
          'İlçe seçim kurulu başkanı, doğrudan YSK onayıyla',
          'Vali, mahallin en büyük seçim kurulu gözetiminde yaptırdığı oylamayı İçişleri Bakanlığına bildirir',
          'Kaymakam, belediye encümeni üyeleriyle birlikte',
          'Köy muhtarı, köy derneğini toplayarak',
          'Büyükşehir belediye başkanı, meclis kararıyla',
        ],
        1,
        '5393 sayılı Kanun m.4 çerçevesinde valinin bildirimi üzerine mahallî seçim kurullarınca on beş gün içinde oylama yapılır; sonuç vali tarafından görüşüyle birlikte Çevre, Şehircilik ve İklim Değişikliği Bakanlığına (ilgili bakanlık / müşterek süreçle Cumhurbaşkanı kararına) intikal ettirilir.',
        '5393 s. K. m. 4'
      ),
      q(
        11,
        5,
        'İleri',
        'Olay: (K) iline bağlı iki farklı belediyenin mülki sınırlarının tam olarak nereden geçtiği konusunda kadastro ve harita kayıtlarından kaynaklanan bir sınır uyuşmazlığı ortaya çıkmıştır.\n\n5393 sayılı Kanun m.6 ve m.7 uyarınca aynı il içindeki belediyeler arası sınır ihtilaflarının kesinleştirilme usulü aşağıdakilerden hangisidir?',
        [
          'Belediye meclislerinin görüşleri, kaymakamın ve valinin mütalaası alındıktan sonra İçişleri Bakanlığı/ilgili Bakanlık onayı aranmaksızın valinin kesin kararıyla sonuçlandırılır.',
          'İlgili belediye meclisleri ile ilçe veya il idare kurullarının görüşleri alınır; sınırın kesinleşmesi için valinin kararı ve İçişleri Bakanlığı (ilgili bakanlık) onayı süreci işler.',
          'Uyuşmazlık doğrudan Yargıtay Hukuk Genel Kurulunca çözümlenir.',
          'Sınır anlaşmazlığını çözecek tek merci Sayıştaydır.',
          'Halkoylaması yapılmadan aynı il içindeki sınırlar hiçbir biçimde tespit edilemez.',
        ],
        1,
        '5393 sayılı Kanun m.6 ve m.7 uyarınca kesinleşen sınırlar idare kurulu, kaymakam/vali ve ilgili meclis görüşleri alınarak valinin kararı ve Bakanlık onayı ile kesinleşir; ihtilaflı durumda vali tarafların görüşlerini alıp Bakanlığa sunar.',
        '5393 s. K. m. 6–7'
      ),
      q(
        11,
        6,
        'İleri',
        '5393 sayılı Kanun m.8 uyarınca bir beldenin veya köyün ya da bunların bazı kısımlarının komşu bir belediyeye katılabilmesi için mesafe şartı yanında katılacak yerdeki seçmen iradesinin veya meclis kararının nasıl oluşması gerekir?',
        [
          'Katılacak yerdeki seçmenlerin oylamasıyla salt çoğunluk sağlanması ve katılınacak belediye meclisinin bu talebi kabul etmesi gerekir.',
          'Yalnızca komşu belediye başkanının yazılı daveti yeterlidir.',
          'Her iki yerleşimde de beşte dört çoğunlukla onay alınması şarttır.',
          'Katılacak köyde oylama yapılmaz; muhtar tek başına karar verir.',
          'Katılma kararı ancak TBMM kanunuyla yürürlüğe girebilir.',
        ],
        0,
        '5393 sayılı Kanun m.8 uyarınca meskûn sahası bir belediye sınırına 5.000 metreden yakın olan belde/köy veya kısımlarının katılması, katılacak yerde yapılacak oylamada oyların çoğunluğunun sağlanması ve katılınacak belediye meclisinin uygun kararı ile gerçekleşir.',
        '5393 s. K. m. 8'
      ),
      q(
        11,
        7,
        'İleri',
        'Olay: Yeni kurulan bir büyükşehir dışı belde belediyesinde sınırların çizilmesi ve ilk belediye organları seçiminin yapılmasının ardından yeni kurulan belediyenin mevcut belediyeden veya köyden devralacağı mal varlığı ile borçların paylaşımında anlaşmazlık çıkmıştır.\n\n5393 sayılı Kanun m.12 uyarınca bu devir, tasfiye ve paylaştırma uyuşmazlığında kararı bağlayıcı biçimde hangi makam verir?',
        [
          'Asliye ticaret mahkemesi başkanı',
          'Valinin görevlendireceği komisyon marifetiyle yapılacak düzenleme vali onayıyla yürürlüğe girer.',
          'Belediye encümenleri kendi aralarında kura çeker.',
          'Yüksek Seçim Kurulu kesin karar verir.',
          'Köylere hizmet götürme birliği başkanı paylaşımı belirler.',
        ],
        1,
        '5393 sayılı Kanun m.12 ve m.8/son çerçevesinde birleşme, katılma veya ayrılma sonucu ortaya çıkan devir-tasfiye işlemleri valinin görevlendireceği komisyon veya valilik denetimi altında düzenlenerek sonuçlandırılır.',
        '5393 s. K. m. 8, m. 12'
      ),
      q(
        11,
        8,
        'İleri',
        '5393 sayılı Kanun m.11’e göre meskûn sahası bağlı olduğu il veya ilçe belediyesi ile aynı sınırda birleşen veya nüfusu 2.000’in altına düşen belediyelerin tüzel kişiliğinin kaldırılması işleminde hangi süre ve usul uygulanır?',
        [
          'Danıştayın görüşü alınarak Cumhurbaşkanı kararıyla tüzel kişilik kaldırılır ve ilk mahalli idareler genel seçiminde uygulanır.',
          'Kaymakamın teklifiyle belediye meclisi kendini fesheder.',
          'Valinin kararıyla ertesi gün köy statüsüne indirilir.',
          'Nüfusu 2.000’in altına düşen belediye sadece büyükşehir belediyesine dönüşür.',
          'Belediye başkanının istifasıyla tüzel kişilik kendiliğinden sona erer.',
        ],
        0,
        '5393 sayılı Kanun m.11 uyarınca nüfusu 2.000’in altına düşen veya meskûn sahası il/ilçe belediyesi sınırına 5.000 metreden yakın duruma gelen belediyelerin tüzel kişiliği, ilgili bakanlık teklifi ve Danıştay görüşü alınarak müşterek/Cumhurbaşkanı kararıyla kaldırılır; birleşme/köye dönüşme ilk genel yerel seçimden itibaren geçerli olur.',
        '5393 s. K. m. 11'
      ),
      q(
        11,
        9,
        'Orta',
        '5393 sayılı Kanun m.5 uyarınca sınırları kesinleşen ve kurulan yeni bir belediyede ilk mahalli idareler seçiminden önce kurucu belediye meclisi ve başkanı atanana veya seçilene kadar hizmetlerin aksamaması için geçici düzenleme nasıl yapılır?',
        [
          'Kurulmasına karar verilen belediyelerde ilk genel seçime kadar yeni belediye kurulmuş sayılmaz; mahalli idareler genel seçiminin yapılacağı yılın başından önce kuruluş kararı tamamlanır ve tüzel kişilik ilk seçimle organların oluşmasıyla fiilen işlerlik kazanır.',
          'Cumhurbaşkanı ilk beş yıl boyunca meclisi atar.',
          'Seçim yapılmadan mevcut köy muhtarı beş yıl belediye başkanı olur.',
          'Vali tek başına belediye meclisi üyelerini belirler.',
          'İlk üç yıl boyunca belediye bütçesi hazırlanmaz.',
        ],
        0,
        '5393 sayılı Kanun m.4–5 ve 12 gereğince yeni kurulan belediyelerde organların seçimi ilk mahalli idareler genel seçimiyle yapılır ve yeni belediyenin organları göreve başlayıncaya kadar mevcut idari yapı hizmetleri sürdürür.',
        '5393 s. K. m. 4–5, m. 12'
      ),
      q(
        11,
        10,
        'İleri',
        'Olay: (M) belediyesi, mücavir alan dışında kalan bir organize sanayi bölgesi parseli için belediye sınırlarını genişletme talebinde bulunmuştur.\n\n5393 sayılı Kanun’da belediye sınırlarının değiştirilmesi ile 3194 sayılı İmar Kanunu kapsamındaki "mücavir alan" kavramı karşılaştırıldığında aşağıdakilerden hangisi doğrudur?',
        [
          'Mücavir alan belediye sınırıyla bire bir aynıdır ve tüm belediye vergileri mücavir alanda da eksiksiz tahsil edilir.',
          'Mücavir alan, imar mevzuatı bakımından belediyelerin kontrol ve sorumluluğu altına verilmiş olan belediye sınırı dışındaki alanlardır; belediye idari sınırı ise belediye hizmetlerinin, meclis yetkilerinin ve seçim çevresinin asli coğrafi çerçevesidir.',
          'Belediye sınırları belediye başkanının tek yanlı kararıyla komşu ili kapsayacak şekilde genişletilebilir.',
          'Mücavir alan kararı yalnız köy ihtiyar meclisince verilir.',
          'İlçe merkezlerinde mücavir alan hiçbir kanunda yer almaz.',
        ],
        1,
        'Belediye sınırı belediye tüzel kişiliğinin asli yetki ve seçim alanını belirlerken, mücavir alan 3194 sayılı İmar Kanunu çerçevesinde imar denetimi amacıyla belediye sorumluluğuna bırakılan komşu dış alandır.',
        '5393 s. K. m. 5–7 · 3194 s. K. m. 45'
      ),
      q(
        11,
        11,
        'İleri',
        '5393 sayılı Kanun m.9 uyarınca belediye sınırları içinde yeni bir mahalle kurulması, mahallelerin birleştirilmesi, bölünmesi veya adlarının değiştirilmesi işlemlerinin yetki zinciri sırasıyla nasıl işler?',
        [
          'Belediye encümeni kararı ve kaymakam onayı ile',
          'Belediye meclisinin kararı ve kaymakamın görüşü üzerine valinin onayı ile',
          'Yalnızca mahalle muhtarlarının ortak protokolü ile',
          'İl genel meclisi kararı ve bakanlık onayı ile',
          'Mahalle sakinlerinin noter onaylı dilekçesi ve asliye hukuk hâkimi kararı ile',
        ],
        1,
        '5393 sayılı Kanun m.9/2’ye göre belediye sınırları içinde mahalle kurulması, kaldırılması, birleştirilmesi, bölünmesi, adlarıyla sınırlarının tespiti ve değiştirilmesi belediye meclisinin kararı ve kaymakamın görüşü üzerine valinin onayı ile olur.',
        '5393 s. K. m. 9'
      ),
      q(
        11,
        12,
        'İleri',
        'Olay: Nüfusu 400 kişiye düşen bir mahallenin belediye sınırları içindeki idari varlığının sürdürülüp sürdürülemeyeceği belediye meclisinde tartışılmaktadır.\n\n5393 sayılı Kanun m.9/son hükmüne göre belediye sınırları içinde yeni bir mahalle kurulabilmesi için aranan asgari nüfus sınırı kaçtır?',
        [
          '150',
          '500',
          '1.000',
          '2.000',
          '5.000',
        ],
        1,
        '5393 sayılı Kanun m.9/3’e göre belediye sınırları içinde nüfusu 500’ün altında mahalle kurulamaz.',
        '5393 s. K. m. 9'
      ),
      q(
        11,
        13,
        'İleri',
        '5393 sayılı Kanun m.10 uyarınca belediyenin adı hangi hukuki usulle değiştirilebilir?',
        [
          'Belediye meclisi üye tam sayısının en az dörtte üç çoğunluğunun kararı ve valinin görüşü üzerine Çevre, Şehircilik ve İklim Değişikliği Bakanlığının (ilgili bakanlık / Cumhurbaşkanı onay süreciyle) onayı ile',
          'Yalnızca belediye başkanının genelgesiyle',
          'Toplantıya katılan meclis üyelerinin basit çoğunluğuyla kesinleşir.',
          'Mahalle muhtarlarının üçte iki oyuyla',
          'Belediyenin adı hiçbir surette değiştirilemez; yalnızca TBMM kanunuyla değiştirilir.',
        ],
        0,
        '5393 sayılı Kanun m.10 uyarınca bir beldenin adının değiştirilmesi, belediye meclisi üye tam sayısının en az dörtte üç (3/4) çoğunluğunun kararı ve valinin görüşü üzerine ilgili Bakanlığın onayı (ve Resmî Gazete’de yayımlanması) ile olur.',
        '5393 s. K. m. 10'
      ),
      q(
        11,
        14,
        'İleri',
        'Olay: (Z) beldesinin tüzel kişiliği 5393 sayılı Kanun m.11 kapsamında kaldırılarak komşu ilçe belediyesine katılmasına karar verilmiştir. Bu süreçte belediye encümeni, mevcut belediye taşınmazlarından birini katılma tarihinden 15 gün önce düşük bedelle üçüncü kişiye satmak istemektedir.\n\n5393 sayılı Kanun m.11 ve m.12 koruma hükümleri çerçevesinde bu tür taşınmaz devirleri ve borçlanmalar hangi denetime tabidir?',
        [
          'Tüzel kişiliği kaldırılacak belediyelerde katılma/kaldırılma kararının Resmî Gazete’de yayımından sonra taşınmaz devri, uzun vadeli borçlanma ve yeni personel alımı gibi yükümlülük doğurucu işlemler katılınacak belediyenin veya valiliğin/ilgili kurumun izni ve tasfiye ilkelerine tabidir.',
          'Belediye başkanı son güne kadar tüm belediye mülklerini izinsiz elden çıkarabilir.',
          'Taşınmazlar yalnızca yerel müzayede ile muhtarlara devredilir.',
          'Katılma kararından sonra belediye meclisi olağanüstü yetkilerle vergi muafiyeti dağıtabilir.',
          'Borçlar katılınacak belediyeye geçmeyip devlet hazinesince silinir.',
        ],
        0,
        '5393 sayılı Kanun m.12 (ve m.8/11) uyarınca tüzel kişiliği sona erecek belediyelerin devir tarihine kadar mal varlığını eksiltecek tasarrufları, personel atamaları ve yükümlülük doğuran işlemleri valilik/katılınacak idare gözetimi ve yasal koruma sınırlamalarına tabidir.',
        '5393 s. K. m. 11–12'
      ),
      q(
        11,
        15,
        'Orta',
        '5393 sayılı Kanun m.7’de düzenlenen "sınırların kesinleşmesi" sürecinde belirlenecek yeni belediye sınırları hangi kuruma ve makamlara bildirilir?',
        [
          'Yalnızca ilçe tarım müdürlüğüne',
          'Kesinleşen sınır kararları valilikçe ilgili belediyeye, tapu dairesine, mahallî seçim kuruluna ve istatistik kurumlarına bildirilir ve mahallinde ilan edilir.',
          'Yalnızca Sayıştaya gönderilir.',
          'Sadece mahalle muhtarlıklarına sözlü tebliğ edilir.',
          'Adli yargı ağır ceza mahkemesine tescil ettirilir.',
        ],
        1,
        '5393 sayılı Kanun m.7 uyarınca kesinleşen sınır kararları valilik tarafından ilgili belediye, tapu sicil müdürlüğü, ilgili bakanlıklar ve seçim/istatistik birimlerine bildirilir.',
        '5393 s. K. m. 7'
      ),
      q(
        11,
        16,
        'İleri',
        '5393 sayılı Kanun m.8’e göre bir beldenin veya köyün ya da bunların bir kısmının komşu belediyeye katılmasında "belediye meclisinin katılmayı kabul etmemesi" hâlinde ortaya çıkan hukuki sonuç nedir?',
        [
          'Katılacak yer seçmenleri oy çokluğuyla istese dahi katılınacak belediyenin meclisi kabul kararı vermedikçe katılma işlemi tamamlanamaz.',
          'Vali belediye meclisinin yerine geçerek katılmayı zorla onaylar.',
          'Kaymakam meclis kararını iptal edip katılmayı başlatır.',
          'Köy muhtarı Danıştaya yürütmeyi durdurma davası açarak birleşmeyi kesinleştirir.',
          'Katılma kendiliğinden yürürlüğe girer.',
        ],
        0,
        '5393 sayılı Kanun m.8/2 uyarınca komşu belediyeye katılmak için katılacak yer seçmenlerinin olumlu iradesi yanında katılınacak belediye meclisinin de uygun karar alması gerekir; meclisin reddi hâlinde bu rızai katılma gerçekleşmez.',
        '5393 s. K. m. 8'
      ),
      q(
        11,
        17,
        'İleri',
        'Olay: İki farklı ilin sınırında bulunan bir köyün, sınırı olduğu diğer ildeki bir belediyeye katılması talep edilmektedir.\n\n5393 sayılı Kanun m.8 ve 5442 sayılı İl İdaresi Kanunu birlikte değerlendirildiğinde bu işlem için izlenecek doğru yöntem hangisidir?',
        [
          'Yalnızca belediye meclisi kararıyla il sınırı da kendiliğinden değişir.',
          'İl sınırının değişmesi sonucunu doğuracak idari bağlılık değişiklikleri 5442 sayılı Kanun m.2 uyarınca kanun düzenlemesini (veya idari bağlılık prosedürünü) gerektirdiğinden yalnızca iki belediye arasında m.8 oylamasıyla tek başına sonuçlandırılamaz.',
          'Valilerin karşılıklı protokol imzalaması yeterlidir.',
          'Kaymakamlıkların ortak komisyon kararıyla il sınırı değiştirilir.',
          'Köy derneği kararı doğrudan il sınırını değiştirir.',
        ],
        1,
        '5442 sayılı İl İdaresi Kanunu m.2 uyarınca bir ilçenin veya köyün başka bir ile bağlanması (il sınırını değiştiren tasarruflar) kanun/ilgili üst prosedür gerektirdiğinden, iki il sınırını değiştirecek katılma yalnızca tek il içi m.8 işlemiyle bitirilemez.',
        '5393 s. K. m. 8 · 5442 s. K. m. 2'
      ),
      q(
        11,
        18,
        'Orta',
        '5393 sayılı Kanun m.6 uyarınca belediye sınırlarının tespitinde aşağıdakilerden hangisi gözetilen teknik ve hukuki esaslar arasında yer alır?',
        [
          'Sınırların akarsu, tepe, yol veya sabit nirengi noktaları gibi arazi üzerinde açıkça izlenebilir doğal ya da yapay hatlardan geçirilmesi ve yerleşim bütünlüğünün korunması',
          'Yalnızca alfabetik sıraya göre parsellerin ikiye bölünmesi',
          'Bir binanın ortasından geçecek şekilde keyfî çizgiler çekilmesi',
          'Her yıl tüm belediye sınırlarının otomatik olarak %10 büyütülmesi',
          'Sınır tespitinde tapu ve kadastro verilerinin dikkate alınmaması',
        ],
        0,
        '5393 sayılı Kanun m.6 uyarınca sınırların arazi üzerinde kolayca tanınabilen dere, sırt, yol gibi sabit noktalardan geçirilmesi, meskûn sahaların ve tarımsal bütünlüğün bölünmemesi esastır.',
        '5393 s. K. m. 6'
      ),
      q(
        11,
        19,
        'İleri',
        'Olay: İki komşu ilçe belediyesi arasındaki sınır uyuşmazlığında vali, 5393 sayılı Kanun m.7 kapsamında her iki belediye meclisinin ve ilgili birimlerin görüşünü alarak bir sınır kararı vermiş ve onay için Bakanlığa sunmuştur. Belediye meclislerinden biri valinin ve Bakanlığın sınır kararına karşı iptal davası açmak istemektedir.\n\nBu sınır belirleme işlemine karşı başvurulacak yargı mercii aşağıdakilerden hangisidir?',
        [
          'Yetkili idari yargı mercii (İdare Mahkemesi / Danıştay görev kurallarına göre idari yargı)',
          'Asliye Hukuk Mahkemesi',
          'Sulh Ceza Hâkimliği',
          'Sayıştay Temyiz Kurulu',
          'Yüksek Seçim Kurulu',
        ],
        0,
        '5393 sayılı Kanun m.6–7 uyarınca sınır tespit ve ihtilaf çözüm kararları idari işlem niteliğinde olduğundan Anayasa m.125 gereğince idari yargının (2576/2575 sayılı Kanunlar çerçevesinde idare mahkemesi veya Danıştay) denetimine tabidir.',
        '5393 s. K. m. 6–7 · Anayasa m. 125'
      ),
      q(
        11,
        20,
        'İleri',
        '5393 sayılı Kanun m.11’e göre nüfusu 2.000’in altına düştüğü gerekçesiyle belediye tüzel kişiliğinin kaldırılıp köye dönüştürülmesi kararının yürürlüğe girmesinden önce, ilgili belediye hangi idari işlemi yaparak tüzel kişiliğini koruyamaz?',
        [
          'Komşu belediye veya köylerle yasal koşulları sağlamadan geriye dönük hayali ikametgâh nakli düzenleyerek nüfus kaydını suni biçimde artırmak',
          'Katılma oylaması ve 5.000’i aşan gerçek yerleşim birleşmesi usulünü işletmek',
          'TÜİK adrese dayalı nüfus kayıt sistemi verilerinin maddi hataya dayalı olduğunu ispatlayarak yargı yoluna başvurmak',
          'Kanunların öngördüğü süre içinde yasal birleşme prosedürünü tamamlamak',
          'Danıştay incelemesi aşamasında hukuka uygun belge ve itirazları sunmak',
        ],
        0,
        '5393 sayılı Kanun m.11 uyarınca nüfus tespitinde TÜİK Adrese Dayalı Nüfus Kayıt Sistemi esas alınır; gerçeğe aykırı ikametgâh nakilleri hukuka aykırıdır ve geçerli sayılmaz.',
        '5393 s. K. m. 11'
      ),
    ],
  },
  {
    id: 'kanun-5393-test-12',
    testNumber: 12,
    title: 'Test 12 · Hemşehri Hukuku, Kent Konseyi ve Belediyenin Görev-Sorumlulukları',
    articleRange: 'm. 13–15, m. 76–77',
    focusSummary:
      'Hemşehri hakları, belediye hizmetlerinin görülüş ilkeleri, mecburi ve ihtiyari görev ayrımı, kent konseyinin karar değeri, gönüllü katılım ve sosyal belediyecilik sınırları.',
    durationMinutes: 25,
    questions: [
      q(
        12,
        1,
        'İleri',
        '5393 sayılı Kanun m.13’te düzenlenen "hemşehri hukuku" çerçevesinde belediye sınırları içinde ikamet eden herkesin sahip olduğu anayasal ve yasal haklar arasında aşağıdakilerden hangisi YER ALMAZ?',
        [
          'Belediye karar ve hizmetlerine katılma hakkı',
          'Belediye faaliyetleri hakkında bilgilenme hakkı',
          'Belediye idaresinin yardımlarından insan onurunu zedelemeyecek koşullarda yararlanma hakkı',
          'Belediye encümeninin gizli oylamayla alacağı ihale kararlarına doğrudan oy vererek katılma hakkı',
          'Kent yaşamında dayanışma ve uzlaşma temelinde mahalli hizmetlerden eşit yararlanma hakkı',
        ],
        3,
        '5393 sayılı Kanun m.13 uyarınca herkes ikamet ettiği beldenin hemşehrisidir ve belediye karar/hizmetlerine katılma, bilgilenme ve yardımlardan onurlu biçimde yararlanma haklarına sahiptir; ancak belediye encümeni kapalı bir yürütme/karar organı olup hemşehriler encümen oylamasına doğrudan oy vererek katılamazlar.',
        '5393 s. K. m. 13'
      ),
      q(
        12,
        2,
        'İleri',
        '5393 sayılı Kanun m.13/3 uyarınca belediyenin beldede bulunan üniversiteler, kamu kurumu niteliğindeki meslek kuruluşları, sendikalar, sivil toplum kuruluşları ve uzman kişilerle ortak çalışmalar yapmasının hukuki çerçevesi nasıldır?',
        [
          'Belediye yalnızca büyükşehir sınırları içindeyse bu kuruluşlarla iş birliği yapabilir.',
          'Belediye, belde sakinlerinin belediye hizmetleriyle ilgili görüş ve düşüncelerini tespit etmek amacıyla kamuoyu yoklaması ve araştırması yapabilir; belirtilen kurumların katılımıyla ortak çalışmalar yürütebilir.',
          'Kamuoyu yoklaması yapabilmesi için her defasında Yüksek Seçim Kurulunun yazılı iznini alması şarttır.',
          'Sivil toplum kuruluşlarıyla ortak çalışma yapılması 5393 sayılı Kanunla yasaklanmıştır.',
          'Üniversitelerle yapılan çalışmaların sonucu belediye meclisini hukuken bağlayan bir yasa hükmü doğurur.',
        ],
        1,
        '5393 sayılı Kanun m.13 uyarınca belediye belde içi dayanışma ve katılımı geliştirmek üzere üniversite, meslek kuruluşu, sendika ve STK’larla ortak çalışmalar yürütür ve hizmetlere ilişkin kamuoyu yoklaması/araştırması yapabilir.',
        '5393 s. K. m. 13, m. 15/p'
      ),
      q(
        12,
        3,
        'İleri',
        'Olay: (T) İlçe Belediyesi kent konseyinin olağan genel kurul toplantısında, ilçe merkezindeki tarihî meydanın araç trafiğine kapatılarak yayalaştırılması yönünde bir tavsiye kararı alınmıştır.\n\n5393 sayılı Kanun m.76 uyarınca kent konseyinin bu kararının belediye meclisi önündeki hukuki bağlayıcılığı aşağıdakilerden hangisidir?',
        [
          'Kent konseyi kararı doğrudan idari işlem sayılır ve belediye başkanı meclise sunmadan uygulamak zorundadır.',
          'Kent konseyinde oluşturulan görüşler belediye meclisinin ilk toplantısında gündeme alınarak değerlendirilir; ancak karar alma yetkisi yine belediye meclisine aittir.',
          'Kent konseyi kararları ancak kaymakam veto etmezse yürürlüğe girer.',
          'Belediye meclisi kent konseyinin görüşünü gündeme alıp almamakta tamamen serbesttir ve yok sayabilir.',
          'Kent konseyi kararları Sayıştay onayıyla bütçe hükmü kazanır.',
        ],
        1,
        '5393 sayılı Kanun m.76/2 gereğince kent konseyinde oluşturulan görüşler belediye meclisinin ilk toplantısında gündeme alınarak değerlendirilir. Kent konseyi danışma ve yönetişim organıdır; nihai karar alma yetkisi seçilmiş belediye meclisine aittir.',
        '5393 s. K. m. 76'
      ),
      q(
        12,
        4,
        'İleri',
        '5393 sayılı Kanun m.14 uyarınca belediyenin görev ve sorumluluk alanları incelendiğinde "nüfus ölçütüne bağlı olarak zorunlu tutulan" görevlerden biri aşağıdakilerden hangisidir?',
        [
          'Nüfusu 10.000’in üzerindeki bütün belediyelerde metro hattı inşa etmek',
          'Büyükşehir belediyeleri ile nüfusu 100.000’in üzerindeki belediyelerin kadınlar ve çocuklar için konukevi açması',
          'Nüfusu 5.000’in altındaki beldelerde uluslararası havaalanı işletmek',
          'Tüm ilçe belediyelerinde tıp fakültesi hastanesi kurmak',
          'Nüfusu 50.000’in üzerindeki belediyelerde üniversite kurmak',
        ],
        1,
        '5393 sayılı Kanun m.14/a’nın ek hükmü (6360 sayılı Kanun ile değişik) uyarınca büyükşehir belediyeleri ile nüfusu 100.000’in üzerindeki belediyeler kadınlar ve çocuklar için konukevi açmak zorundadır (diğer belediyeler mali durumları ve hizmet önceliklerine göre değerlendirebilir).',
        '5393 s. K. m. 14/a'
      ),
      q(
        12,
        5,
        'Orta',
        '5393 sayılı Kanun m.14/b kapsamında belediyelerin "ihtiyari" (mali durumu ve önceliklerine göre yapabileceği) görevleri arasında yer alan faaliyetlerden biri aşağıdakilerden hangisidir?',
        [
          'Okul öncesi eğitim kurumları açabilmek, Devlete ait her derecedeki okul binalarının inşaatı ile bakım ve onarımını yapabilmek veya yaptırabilmek ve her türlü araç, gereç ve malzeme ihtiyaçlarını karşılayabilmek',
          'Belediye sınırları dışında yabancı ülkelere resmî askeri birlik göndermek',
          'Genel adliye mahkemelerine hâkim atamak',
          'Özel bankalara doğrudan zorunlu karşılık oranı belirlemek',
          'TBMM adına merkezî vergi tarifelerini artırmak',
        ],
        0,
        '5393 sayılı Kanun m.14/b uyarınca belediyeler okul öncesi eğitim kurumları açabilir, devlete ait her derecedeki okul binalarının yapım-bakım-onarımını ve araç-gereç ihtiyaçlarını karşılayabilir, sağlıkla ilgili tesisler açıp işletebilir, kültür-sanat ve sporu teşvik edebilir (Anayasa Mahkemesinin okul öncesi açma yetkisine dair içtihatları saklı kalmak üzere m.14/b metnindeki eğitim-sağlık destek yetkileri bu gruptadır).',
        '5393 s. K. m. 14/b'
      ),
      q(
        12,
        6,
        'İleri',
        '5393 sayılı Kanun m.14/son çerçevesinde belediye hizmetlerinin vatandaşlara sunumunda gözetilmesi emredilen temel idari ilke aşağıdakilerden hangisidir?',
        [
          'Hizmetler, vatandaşlara en yakın yerlerde ve en uygun yöntemlerle sunulur; engelli, yaşlı, düşkün ve dar gelirlilerin durumuna uygun yöntemler uygulanır.',
          'Bütün hizmetlerin yalnızca il merkezindeki tek bir ana binadan yürütülmesi zorunludur.',
          'Vatandaşların yalnızca dijital başvuru yapması şart koşulur.',
          'Mali gücü yetersiz olanlar belediye altyapı hizmetlerinin tamamından hariç tutulur.',
          'Hizmet öncelikleri kura yöntemiyle belirlenir.',
        ],
        0,
        '5393 sayılı Kanun m.14’ün son fıkraları yerindelik/yerellik ("hizmette halka yakınlık / subsidiarite") ilkesini benimseyerek hizmetlerin vatandaşlara en yakın yerlerde, en uygun yöntemlerle ve dezavantajlı grupların (engelli, yaşlı, dar gelirli) durumuna uygun biçimde sunulmasını hükme bağlar.',
        '5393 s. K. m. 14'
      ),
      q(
        12,
        7,
        'İleri',
        'Olay: (H) İlçe Belediyesi, mülki sınırları dışındaki bir köyde kurulan tarım pazarına belediye bütçesinden doğrudan asfalt yol ve altyapı hizmeti götürmek istemektedir.\n\n5393 sayılı Kanun m.14 ve m.15 çerçevesinde belediyenin görev ve hizmet alanının coğrafi sınırı hakkında aşağıdaki yargılardan hangisi doğrudur?',
        [
          'Belediye sınırları dışında hiçbir durumda işlem yapılamaz.',
          'Belediyenin görev, sorumluluk ve yetki alanı kural olarak belediye sınırlarını kapsar; ancak belediye meclisinin kararıyla mücavir alanlara da belediye hizmetleri götürülebilir (ayrıca komşu idarelerle ortak hizmet/yardım projeleri m.75 çerçevesinde yürütülebilir).',
          'İlçe belediyesi bütçesiyle ülkenin herhangi bir şehrinde tek taraflı hizmet binası inşa edebilir.',
          'Belediye mücavir alan dışında zabıta ceza tutanağı düzenleyemese bile vergi koyabilir.',
          'Belediye başkanı kendi inisiyatifiyle başka bir ilin köyüne harcama yapabilir.',
        ],
        1,
        '5393 sayılı Kanun m.14/3’e göre belediye hizmetleri belediye sınırlarını kapsamakla birlikte belediye meclisinin kararı ile mücavir alanlara da götürülebilir; ayrıca m.75 kapsamında diğer kamu kurum ve mahalli idarelerle ortak hizmet projeleri ve yardımlar yapılabilir.',
        '5393 s. K. m. 14, m. 75'
      ),
      q(
        12,
        8,
        'İleri',
        '5393 sayılı Kanun m.77’de düzenlenen "belediye hizmetlerine gönüllü katılım" uygulamasıyla ilgili aşağıdaki ifadelerden hangisi YANLIŞTIR?',
        [
          'Belediye sağlık, eğitim, spor, çevre, sosyal hizmet ve yardım, kütüphane, park, trafik ve kültür hizmetleriyle yaşlılara, kadın ve çocuklara, engellilere, yoksul ve düşkünlere yönelik hizmetlerde gönüllü kişilerin katılımını sağlayacak programlar uygulayabilir.',
          'Gönüllü katılım programı kapsamında görev alan kişilere yaptıkları hizmetin karşılığı olarak belediye bütçesinden düzenli memur maaşı ve ikramiye ödenmesi zorunludur.',
          'Belediye gönüllü hizmetlere ilişkin usul ve esasları belirleyen düzenlemeler çerçevesinde çalışma düzeni kurar.',
          'Gönüllülük uygulamalarında beldede dayanışma ve katılımın artırılması amaçlanır.',
          'Gönüllüler kolluk veya icra memuru gibi cebri yetki kullanamazlar.',
        ],
        1,
        '5393 sayılı Kanun m.77 kapsamındaki gönüllü katılım esası karşılıksız sivil dayanışmaya dayanır; gönüllülere kadrolu memur statüsü veya düzenli maaş/ikramiye ödenmesi söz konusu değildir.',
        '5393 s. K. m. 77'
      ),
      q(
        12,
        9,
        'İleri',
        '5393 sayılı Kanun m.15’te sayılan belediyenin yetki ve imtiyazları arasında su, kanalizasyon, doğal gaz ve toplu taşıma gibi altyapı/hizmetlerin özel kişilere devri ya da işletilmesi yöntemleri yer almaktadır.\n\nBelediyenin bu hizmetleri imtiyaz yoluyla veya devir suretiyle özel kişilere gördürebilmesi için izlenmesi gereken temel yetki ve görüş/onay mekanizması aşağıdakilerden hangisidir?',
        [
          'Belediye meclisi kararı üzerine Çevre, Şehircilik ve İklim Değişikliği Bakanlığının görüşü ve Danıştayın incelemesi (49 yıl sınırı ve idari imtiyaz sözleşmesi usulleri kapsamında)',
          'Yalnızca belediye başkanının noter sözleşmesi imzalaması',
          'İlçe idare kurulunun gizli oylaması',
          'Sayıştay başkanının tek başına vereceği ruhsat',
          'Mahalle muhtarlarının onay belgesi',
        ],
        0,
        '5393 sayılı Kanun m.15/e-f ve Anayasa m.155 uyarınca belediyeler su, atık su, doğalgaz ve toplu taşıma gibi imtiyaz konusu hizmetleri belediye meclisi kararı, ilgili bakanlık/Danıştay görüşü (imtiyaz şartlaşma ve sözleşmelerinde Danıştay incelemesi, kırk dokuz yılı geçmemek şartıyla) çerçevesinde özel hukuk kişilerine gördürebilir.',
        '5393 s. K. m. 15 · Anayasa m. 155'
      ),
      q(
        12,
        10,
        'İleri',
        'Olay: Bir ilçe belediyesi, mülkiyetindeki bir arsayı özel mülkiyete konu "arsa tahsisi" kapsamında satmak istemekte; ancak aynı parsel üzerinde daha önce halkın ortak kullanımına açık bir park alanı tesis edilmiş bulunmaktadır.\n\n5393 sayılı Kanun m.15/son ve kamu malları hukuku açısından bu park alanının hukuki rejimi nedir?',
        [
          'Park alanı belediyenin orta/kamu yararına tahsisli malı olduğundan tahsis amacı kaldırılmadıkça (imar planı ve meclis tasarrufuyla tahsis değişikliği yapılmadıkça) doğrudan özel kişiye satılamaz ve haczedilemez.',
          'Belediyenin bütün malları her zaman icra yoluyla haczedilebilir.',
          'Park alanları belediye başkanının sözlü kararıyla konut parseline çevrilebilir.',
          'Vatandaşlar park alanı üzerinde kazandırıcı zamanaşımıyla mülkiyet edinebilir.',
          'Kamu hizmetine ayrılmış malların satışı için meclis kararına gerek yoktur.',
        ],
        0,
        '5393 sayılı Kanun m.15/son uyarınca belediyenin proje karşılığı borçlanma dışında kamu hizmetinde fiilen kullanılan malları ile belediye tarafından tahsil edilen vergi, resim ve harç gelirleri haczedilemez; ayrıca kamuya tahsisli orta/hizmet malları tahsis kaldırılmadıkça özel mülkiyete devredilemez.',
        '5393 s. K. m. 15/son'
      ),
      q(
        12,
        11,
        'Orta',
        '5393 sayılı Kanun m.15/a uyarınca belediyenin belde sakinlerinin mahalli müşterek nitelikteki ihtiyaçlarını karşılamak amacıyla her türlü faaliyet ve girişimde bulunmasının yanında kanunların verdiği yetki çerçevesinde çıkarabileceği düzenleyici işlemler hangileridir?',
        [
          'Kanun hükmünde kararname ve uluslararası antlaşma',
          'Yönetmelik çıkarmak, belediye emir ve yasakları koymak ve uygulamak, kanunlarda belirtilen cezaları vermek',
          'Yargısal içtihadı birleştirme kararı almak',
          'Cumhurbaşkanlığı kararnamesini ilga etmek',
          'Anayasaya aykırılık nedeniyle doğrudan soyut norm denetimi davası açmak',
        ],
        1,
        '5393 sayılı Kanun m.15/b ve Anayasa m.124 uyarınca belediyeler kendi görev alanlarına giren konularda yönetmelik çıkarabilir, belediye emir ve yasakları koyup uygulayabilir ve kanunların öngördüğü idari yaptırımları tesis edebilir.',
        '5393 s. K. m. 15/b · Anayasa m. 124'
      ),
      q(
        12,
        12,
        'İleri',
        '5393 sayılı Kanun m.14 kapsamında belediyelerin itfaiye, acil yardım ve kurtarma hizmetlerinin yanı sıra kültür-tabiat varlıklarının korunmasıyla ilgili rolü aşağıdakilerden hangisinde doğru özetlenmiştir?',
        [
          'Kültür ve tabiat varlıkları ile tarihî dokunun ve kent tarihi bakımından önem taşıyan mekânların ve işlevlerinin korunmasını sağlamak; bu amaçla bakım ve onarımını yapmak, korunması mümkün olmayanları aslına uygun olarak yeniden inşa etmek',
          'Tarihî binaları hiçbir kurul izni almadan tamamen yıkıp alışveriş merkezi yapmak',
          'Kültür varlıklarının denetimini yalnızca yabancı vakıflara bırakmak',
          'Tarihî eserleri kendi bütçesinden ayırıp vergi muafiyeti dışına çıkarmak',
          'Tabiat varlıklarını özel maden şirketlerine bedelsiz devretmek',
        ],
        0,
        '5393 sayılı Kanun m.14/b uyarınca belediyeler kültür ve tabiat varlıkları ile tarihî dokunun korunmasını sağlama, bakım/onarım yapma ve aslına uygun yeniden inşa etme görev ve yetkisine sahiptir (2863 sayılı Kanun kapsamındaki Koruma Bölge Kurulu hükümleri saklı kalmak üzere).',
        '5393 s. K. m. 14/b'
      ),
      q(
        12,
        13,
        'İleri',
        'Olay: (P) Belediyesi sınırları içindeki bir akaryakıt istasyonunda ölçüm standartlarına aykırı satış yapıldığı belirlenmiş ve belediye görevlilerince tutanak tutulmuştur.\n\n5393 sayılı Kanun m.15’e göre belediyelerin ticari iş yerleri üzerindeki ruhsat ve denetim yetkisi kapsamında aşağıdakilerden hangisi yanlıştır?',
        [
          'Gayrisıhhî müesseseler ile umuma açık istirahat ve eğlence yerlerini ruhsatlandırmak ve denetlemek belediyenin yetkileri arasındadır.',
          'Belediye sınırları içinde ölçü ve tartı aletlerinin kanuna uygunluğunu kontrol etmek belediyenin yetkisindedir.',
          'Ruhsatsız veya ruhsat şartlarına aykırı çalışan iş yerleri hakkında faaliyetten men (mühürleme) işlemi belediyece uygulanabilir.',
          'Birinci sınıf gayrisıhhî müesseselere ilişkin ruhsat verme yetkisi büyükşehir belediyesi bulunmayan illerde ilçe belediyesi yerine münhasıran köy muhtarlığına aittir.',
          'Belediye yasaklarına aykırı davrananlara 5326 sayılı Kabahatler Kanunu ve 1608 sayılı Kanun kapsamında idari para cezası kesilebilir.',
        ],
        3,
        'Köy muhtarlıklarının birinci sınıf gayrisıhhî müessese ruhsatlandırma yetkisi yoktur; büyükşehirlerde bu yetki büyükşehir belediyesine, büyükşehir olmayan yerlerde belediye sınırlarında belediyeye, belediye dışı alanlarda il özel idaresine aittir.',
        '5393 s. K. m. 15/c · 5216 s. K. m. 7 · 5302 s. K. m. 7'
      ),
      q(
        12,
        14,
        'İleri',
        '5393 sayılı Kanun m.76 uyarınca oluşturulan "Kent Konseyi"nin bileşenleri ve mali/idari destek ilişkisi hakkında aşağıdaki ifadelerden hangisi doğrudur?',
        [
          'Kent konseyine kamu kurumu niteliğindeki meslek kuruluşları, sendikalar, noterler, varsa üniversiteler, ilgili sivil toplum örgütleri, siyasi partiler, kamu kurum ve kuruluşları ve mahalle muhtarlarının temsilcileri ile diğer ilgililer katılır; belediyeler kent konseyine etkili çalışması için yardım ve destek sağlar.',
          'Kent konseyinin üyeleri yalnızca belediye meclisi üyelerinden oluşur.',
          'Kent konseyi üyelerine belediye bütçesinden her toplantı için milletvekili maaşı tutarında huzur hakkı ödenir.',
          'Kent konseyinin ayrı bir kamu tüzel kişiliği ve vergi toplama yetkisi vardır.',
          'Kent konseyi yalnız büyükşehir belediyelerinde kurulabilir.',
        ],
        0,
        '5393 sayılı Kanun m.76 uyarınca kent konseyi tüm yerel paydaşların (meslek kuruluşları, sendikalar, noterler, üniversiteler, STK, siyasi partiler, kamu kurumları ve muhtarlar) katılımıyla oluşur ve belediye bu konseyin faaliyetlerine ayni/idari destek sağlar.',
        '5393 s. K. m. 76'
      ),
      q(
        12,
        15,
        'İleri',
        '5393 sayılı Kanun m.15/1-i uyarınca belediye tarafından yapılacak "borç alma" ve "bağış kabulü" yetkileri aşağıdakilerin hangisinde doğru belirtilmiştir?',
        [
          'Belediye meclis kararı olmaksızın belediye başkanı dilediği her bağışı ve şartsız borçlanmayı tek başına kabul edebilir.',
          'Borç almak ve şartsız bağışlar dışındaki şartlı bağışları kabul etmek belediyenin yetkileri arasındadır; şartlı bağışların kabulü belediye meclisi kararına tabidir.',
          'Belediyeler hiçbir kişi ve kuruluştan bağış kabul edemezler.',
          'Şartsız bağışların kabulü için dahi TBMM Plan ve Bütçe Komisyonu izni gerekir.',
          'Belediye sadece yabancı devletlerden borç alabilir.',
        ],
        1,
        '5393 sayılı Kanun m.15/i ve m.18/g gereğince şartsız bağışları kabul etme yetkisi belediye başkanına (m.38/l), şartlı bağışları kabul etme ve borçlanmaya karar verme yetkisi ise belediye meclisine (m.18/d-g) aittir.',
        '5393 s. K. m. 15, m. 18, m. 38'
      ),
      q(
        12,
        16,
        'Orta',
        '5393 sayılı Kanun m.16 uyarınca belediyenin belde halkına sunduğu hizmetler nedeniyle sahip olduğu "vergiden ve harçtan muafiyet" kapsamı hangi mallar için geçerlidir?',
        [
          'Belediyenin kamu hizmetine ayrılan veya kamunun yararlanmasına açık olan ve gelir getirmeyen taşınmazları ile bunların inşa ve kullanımları her türlü vergi, resim, harç, katılma ve katkı paylarından muaftır.',
          'Belediyenin ticari şirketlerinin elde ettiği tüm kurumlar vergisi kazançları da tamamen muaftır.',
          'Belediyeler elektrik ve su tüketiminde dahi özel şirketlerle aynı KDV dışı muafiyete sahiptir.',
          'Muafiyet yalnızca büyükşehir belediyelerine tanınmıştır.',
          'Belediyenin kiraya verdiği ticari dükkânlar dahi emlak ve gelir vergisinden tamamen muaftır.',
        ],
        0,
        '5393 sayılı Kanun m.16 uyarınca belediyenin kamu hizmetine ayrılan veya kamunun yararlanmasına açık olan ve gelir getirmeyen taşınmazları ile bunların inşa ve kullanımları vergi, resim, harç, katılma ve katkı paylarından muaftır (ticari/gelir getirici faaliyetler muafiyet dışındadır).',
        '5393 s. K. m. 16'
      ),
      q(
        12,
        17,
        'İleri',
        'Olay: (R) İlçe Belediyesi, beldede dar gelirli öğrencilere düzenli eğitim desteği ve gıda yardımı sağlamak amacıyla bütçe ödeneği ayırmış, ancak dağıtım sırasında yalnızca belirli bir derneğin üyelerine öncelik verileceği ilan edilmiştir.\n\n5393 sayılı Kanun m.13 ve m.14 ile idare hukuku ilkeleri ışığında bu uygulamanın hukuka aykırılığı hangi temel ilkeye dayanır?',
        [
          'Yetki genişliği ilkesine',
          'Sosyal yardımların objektif kriterlere dayalı olarak muhtaçlık esasına göre ve eşitlik-tarafsızlık ilkesi çerçevesinde yürütülmesi zorunluluğuna',
          'İdarenin resen icra ayrıcalığına',
          'Görevsizlik ve yetki gaspı ilkesine',
          'İmtiyaz sözleşmelerinde mali denge kuralına',
        ],
        1,
        '5393 sayılı Kanun m.13/2 ve Anayasa m.10 gereğince belediye yardımları hemşehri hukuku ve eşitlik ilkesine uygun, kayırmacılıktan uzak ve objektif ihtiyaç ölçütleriyle yürütülmek zorundadır.',
        '5393 s. K. m. 13–14 · Anayasa m. 10'
      ),
      q(
        12,
        18,
        'İleri',
        '5393 sayılı Kanun m.15/1-h kapsamında mahalli müşterek nitelikteki hizmetlerin yerine getirilmesi amacıyla belediyenin her türlü taşınır ve taşınmaz malları edinmesi, satması, kiralaması veya bunlar üzerinde sınırlı ayni hak tesis etmesi sürecinde karar alma organı aşağıdakilerden hangisidir?',
        [
          'Taşınmaz mal alımına, satımına, takasına, tahsisine, tahsis şeklinin değiştirilmesine ve üç yıldan fazla kiralanması ile süresi otuz yılı geçmemek kaydıyla bunlar üzerinde sınırlı ayni hak tesisine karar vermek belediye meclisinin yetkisindedir.',
          'Bütün taşınmaz satışlarını belediye başkanı meclise sormadan yapar.',
          'Yalnızca mahalle muhtarları taşınmazları üçüncü şahıslara kiralar.',
          'Taşınmazların üç yıldan uzun süreli kiralanmasına yalnız kaymakam karar verir.',
          'Sınırlı ayni hak tesisi için Sayıştay Genel Kurulu kararı gerekir.',
        ],
        0,
        '5393 sayılı Kanun m.18/e uyarınca taşınmaz mal alım-satımı, takası, tahsisi, üç yıldan fazla kiralanması ve süresi otuz yılı geçmemek şartıyla sınırlı ayni hak tesisi belediye meclisinin görev ve yetkileri arasındadır (3 yıla kadar kiralama ise m.34/g gereği encümen yetkisindedir).',
        '5393 s. K. m. 15/h, m. 18/e, m. 34/g'
      ),
      q(
        12,
        19,
        'İleri',
        '5393 sayılı Kanun m.14/a uyarınca belediyenin mahalli müşterek ihtiyaçlar kapsamında mutlaka yürütmekle yükümlü olduğu "asli görevler" arasında aşağıdakilerden hangisi YER ALMAZ?',
        [
          'İmar, su ve kanalizasyon, ulaşım gibi kentsel altyapı hizmetleri',
          'Çevre ve çevre sağlığı, temizlik ve katı atık hizmetleri',
          'Zabıta, itfaiye, acil yardım, kurtarma ve ambulans hizmetleri',
          'Defin ve mezarlıklar ile ağaçlandırma, park ve yeşil alan hizmetleri',
          'Asayiş suçlarında ceza kovuşturması açıp iddianame düzenlemek',
        ],
        4,
        'Ceza soruşturması ve iddianame düzenleme yetkisi yargı/savcılık makamlarına aittir; m.14/a’da sayılan altyapı, temizlik, zabıta, itfaiye, mezarlık ve park hizmetleri ise belediyenin mahalli müşterek görevleridir.',
        '5393 s. K. m. 14/a'
      ),
      q(
        12,
        20,
        'İleri',
        'Olay: (D) Belediyesi, belediye sınırları içindeki tarihi bir hamamı restore edip kültürel etkinlik merkezi olarak işletmek üzere Kültür ve Turizm Bakanlığından kaynak ve teknik destek talep etmiştir.\n\n5393 sayılı Kanun m.14 ve m.75 hükümleri uyarınca belediyenin diğer kamu kurum ve kuruluşlarıyla yürüteceği bu tür ortak hizmet projeleriyle ilgili doğru ifade aşağıdakilerden hangisidir?',
        [
          'Belediyeler belediye meclisinin kararı üzerine diğer kamu kurum ve kuruluşları ile görev alanlarına giren konularda ortak hizmet projeleri gerçekleştirebilir ve karşılıklı ayni/mali devir ve tahsis işlemlerini yürütebilirler.',
          'Belediyelerin merkezî idare bakanlıklarıyla protokol imzalaması kanunen yasaktır.',
          'Ortak hizmet projeleri için yalnızca büyükşehir belediyesi yetkili olup il/ilçe belediyeleri taraf olamaz.',
          'Bakanlıklara ait taşınmazlar hiçbir şekilde belediyelere bedelsiz tahsis edilemez.',
          'Bu projelerin finansmanı için yalnızca yurt dışından tahvil ihracı zorunludur.',
        ],
        0,
        '5393 sayılı Kanun m.75/1-a ve d uyarınca belediyeler meclis kararı üzerine mahallî idareler ile diğer kamu kurum ve kuruluşlarıyla görev alanlarına giren konularda ortak hizmet projeleri yapabilir ve kamu yararına taşınmaz tahsisinden faydalanabilirler.',
        '5393 s. K. m. 14, m. 75'
      ),
    ],
  },
];
