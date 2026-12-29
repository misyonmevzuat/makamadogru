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

export const LAW_6360_P19_20: AnayasaTestPack[] = [
  {
    id: 'kanun-6360-test-19',
    testNumber: 19,
    title: 'Test 19 · Anayasa Mahkemesi E.2013/19 K.2013/100 ve Yerel Özerklik Tartışmaları',
    articleRange: 'Anayasa m. 127 & AYM İçtihadı',
    focusSummary:
      'Anayasa Mahkemesinin 6360 sayılı Kanunun iptali istemini reddeden E.2013/19 K.2013/100 sayılı kararı, Anayasa m. 127 kapsamında il özel idareleri ile köylerin kaldırılmasının takdir yetkisi içinde değerlendirilmesi, Avrupa Yerel Yönetimler Özerklik Şartı m. 5 (danışma) ve Anayasa m. 90/5 incelemesi, YİKOB ve idari vesayet.',
    durationMinutes: 25,
    questions: [
      q(
        19,
        1,
        'İleri',
        'Olay: 6360 sayılı Kanunun kabul edilmesinin ardından Anayasa’nın 127. maddesinde "il, belediye veya köy" olmak üzere üç yerel yönetim biriminin sayıldığı, dolayısıyla büyükşehir olan 30 ilde il özel idareleri ile köylerin kanunla kaldırılmasının Anayasa’ya aykırı olduğu ileri sürülerek Anayasa Mahkemesinde iptal davası açılmıştır (AYM E.2013/19, K.2013/100).\n\nAnayasa Mahkemesi bu iddiayı hangi temel gerekçeyle **reddetmiştir**?',
        [
          'Anayasa m. 127’de il özel idaresinin kaldırılmasına ilişkin gizli bir geçici madde bulunduğu için',
          'Büyükşehir belediyelerinin Anayasa’da devletin merkezî idare organı sayıldığı için',
          'Anayasa m. 127/1’de "il, belediye veya köy halkının mahalli müşterek ihtiyaçlarını karşılamak üzere..." denilerek "veya" bağlacının kullanıldığı, bunun her coğrafi alanda mutlaka üç yerel yönetim biriminin birden kurulmasını anayasal bir zorunluluk kılmadığı; kanun koyucunun mahalli ihtiyaçları büyükşehir belediyesi modeliyle karşılamayı seçebileceği ve Anayasa m. 127/3’teki "büyük yerleşim merkezleri için özel yönetim biçimleri" hükmünün buna imkân tanıdığı gerekçesiyle',
          'YİKOB’un seçilmiş meclisi bulunan gerçek bir il özel idaresi sayıldığı gerekçesiyle',
          '6360 sayılı Kanunun Anayasa’nın 127. maddesini zımnen değiştirdiği gerekçesiyle'
        ],
        2,
        'Anayasa Mahkemesi E.2013/19, K.2013/100 sayılı kararında, Anayasa m. 127/1’de sayılan "il, belediye veya köy" ibaresinin her yerde bu üç birimin eş zamanlı bulunmasını şart koşmadığını, Anayasa m. 127/3’ün kanun koyucuya büyük yerleşim merkezleri için özel yönetim biçimleri getirme yetkisi verdiğini ve karar organlarının yine halkoyuyla seçildiğini belirterek iptal istemini reddetmiştir.',
        'AYM E.2013/19, K.2013/100; Anayasa m. 127'
      ),
      q(
        19,
        2,
        'İleri',
        'Olay: Aynı iptal davasında (AYM E.2013/19, K.2013/100), davacılar 6360 sayılı Kanunun Türkiye tarafından onaylanan **Avrupa Yerel Yönetimler Özerklik Şartı (AYYÖŞ)** m. 5’te yer alan "Yerel yönetimlerin sınırlarında, ilgili yerel topluluklara önceden danışılmadan, mümkünse referandum yapılmadan değişiklik yapılamaz" kuralını ihlal ettiğini ileri sürmüşlerdir.\n\nAnayasa Mahkemesinin **AYYÖŞ ve Anayasa m. 90/5** yönünden ortaya koyduğu hukuki yaklaşım nedir?',
        [
          'Anayasa m. 90/5 uyarınca kanunların anayasaya uygunluk denetiminde milletlerarası antlaşmalar doğrudan ölçü norm oluşturmaz (temel hak ve özgürlüklere ilişkin antlaşmalarla kanun çatışması olsa dahi AYYÖŞ yerel yönetim teşkilatını düzenleyen bir idari yapılanma şartı olup Anayasa’nın yerine geçen bir norm değildir); ayrıca yerel yönetim sınırlarının kanunla düzenlenmesinde Anayasa m. 127’de zorunlu halk oylaması şartı öngörülmemiştir.',
          'Anayasa Mahkemesi, AYYÖŞ m. 5’in ihlal edildiğini tespit etmiş ancak 10 yıl sonra uygulanmak üzere yürürlüğü durdurmuştur.',
          'Türkiye AYYÖŞ’ten tamamen çekildiği için Şart incelenmemiştir.',
          'AYM, köylerin kapatılmasının AYYÖŞ’e aykırı olduğunu kabul ederek yalnız belde kapanmalarını iptal etmiştir.',
          'AYM, her köy kapatma işlemi için 5393 m. 8 uyarınca referandum zorunluluğu getirmiştir.'
        ],
        0,
        'AYM E.2013/19, K.2013/100 kararında uluslararası antlaşmaların (AYYÖŞ dâhil) kanunların anayasaya uygunluk denetiminde tek başına ölçü norm olarak kullanılamayacağını; Anayasa m. 127’de yerel yönetim birimlerinin kurulması ve kaldırılmasının kanun koyucunun takdirinde olduğunu ve anayasal bir halkoylaması zorunluluğu bulunmadığını vurgulamıştır.',
        'AYM E.2013/19, K.2013/100; Anayasa m. 90, 127; AYYÖŞ m. 5'
      ),
      q(
        19,
        3,
        'İleri',
        'Olay: 6360 sayılı Kanunun Anayasa’nın **eşitlik ilkesine (m. 10)** ve **hukuk devleti ilkesine (m. 2)** aykırı olduğu iddiasıyla: (1) İl nüfusu 750.000’in üzerindeki illerin büyükşehir yapılıp 750.000’in altındakilerin il özel idaresi statüsünde bırakılmasının, (2) 51 ilde nüfusu 2.000’in altındaki belde belediyelerinin köye dönüştürülmesinin ayrımcılık oluşturduğu öne sürülmüştür.\n\nAYM’nin E.2013/19 K.2013/100 kararında **750.000 ve 2.000 nüfus eşikleri** hakkındaki değerlendirmesi nasıldır?',
        [
          '750.000 sınırı keyfî bulunmuş, 500.000’e indirilmiştir.',
          '2.000 nüfus altındaki beldelerin kapatılması eşitlik ilkesine aykırı görülüp iptal edilmiştir.',
          'Yalnızca Doğu Anadolu illeri için 750.000 sınırı iptal edilmiştir.',
          'Eşitlik ilkesi gereği tüm 81 ilin büyükşehir yapılması zorunlu tutulmuştur.',
          'Kanun koyucunun hizmet maliyetleri, ölçek ekonomisi ve yönetsel verimlilik gerekçeleriyle **750.000** ve **2.000** gibi objektif ve genel nüfus ölçütleri belirlemesi, farklı hukuki durumdaki yerleşimlere aynı olmayan kurallar getirdiği için Anayasa m. 2 ve m. 10’a aykırı görülmemiştir.'
        ],
        4,
        'Anayasa Mahkemesi E.2013/19, K.2013/100 kararında kanun koyucunun yerel yönetimlerde ölçek ekonomisini ve hizmet etkinliğini sağlamak amacıyla 750.000 ve 2.000 gibi nesnel, genel ve açık nüfus kriterleri koymasının hukuk devleti ve eşitlik ilkeleriyle çelişmediğine hükmetmiştir.',
        'AYM E.2013/19, K.2013/100; Anayasa m. 2, 10'
      ),
      q(
        19,
        4,
        'İleri',
        'Olay: 6360 sayılı Kanunun getirdiği "İl Mülki Sınırı Büyükşehir Modeli" kamu yönetimi ve yerel yönetimler doktrininde ("hizmette yerellik / subsidiarite" ilkesi ile "ölçek ekonomisi / verimlilik" ilkesi ekseninde) yoğun biçimde tartışılmıştır. Bir Kaymakamlık adayı, 6360 modelinin **hizmette yerellik (subsidiarite)** ilkesi açısından eleştirilen yönünü açıklamaktadır.\n\nYerel yönetimler doktrininde 6360 sayılı Kanuna yöneltilen **hizmette yerellik (yerindenlik) ve demokratik katılım** merkezli temel eleştiri aşağıdakilerden hangisidir?',
        [
          'Büyükşehirlerin mali kaynaklarının tamamen sıfırlanması',
          'İl merkezine yüzlerce kilometre uzaklıktaki kırsal köylerin tüzel kişiliklerinin ve kendi bütçe/karar organlarının kaldırılarak uzaktaki ilçe ve büyükşehir merkezlerine bağlanmasının, yerel karar alma mekanizmalarını vatandaştan uzaklaştırdığı ve kırsal temsil ağırlığını zayıflattığı eleştirisi',
          'Köylerin aşırı güçlenerek il merkezlerini yönetmeye başlaması',
          'İlçe belediye başkanlarının halk tarafından seçilmesinin kaldırılması',
          'Büyükşehir meclislerinin doğrudan Vali tarafından atanması'
        ],
        1,
        'Doktrinde 6360 sayılı Kanun, bir yandan **ölçek ekonomisi, planlama bütünlüğü ve hizmet kalitesi** (özellikle itfaiye, su, atık, ulaşım planlaması) açısından savunulurken; diğer yandan köylerin ve küçük beldelerin tüzel kişiliklerinin kaldırılmasının **hizmette yerellik (subsidiarite)** ilkesini ve kırsal halkın doğrudan kendi yakın çevresini yönetme katılımını zayıflattığı yönünde eleştirilmektedir.',
        'Anayasa m. 127; AYYÖŞ m. 4/3'
      ),
      q(
        19,
        5,
        'İleri',
        'Olay: 6360 sayılı Kanunun 1. maddesi ile 30 ilde il özel idareleri kaldırılırken, 34. maddesi ile Valilik bünyesinde **YİKOB** ihdas edilmiştir. Bir anayasa hukukçusu, YİKOB’un kuruluşunu Anayasa’nın 123. ve 126. maddelerindeki "merkezden yönetim, yetki genişliği ve idarenin bütünlüğü" ilkeleriyle ilişkilendirmektedir.\n\nYİKOB’un Anayasa’daki idari teşkilat ilkeleri (m. 123, 126, 127) içindeki doğru yeri nedir?',
        [
          'Anayasa m. 127 anlamında bir yerel yönetim (yerinden yönetim) kuruluşudur.',
          'Anayasa m. 127/6 anlamında zorunlu bir mahalli idare birliğidir.',
          'Hem merkezden yönetim hem de yerinden yönetim organı niteliğinde karma bir belediyedir.',
          'Anayasa m. 123 ve m. 126 çerçevesinde merkezi idarenin taşra teşkilatı (Valilik/yetki genişliği) içinde konumlanan, ancak il özel idarelerinin kaldırıldığı 30 büyükşehirde merkezi idare yatırımlarının yürütülmesi ve izlenmesi boşluğunu dolduran bir merkezî idare birimidir.',
          'Yargısal denetim dışında tutulan bir Cumhurbaşkanlığı kuruludur.'
        ],
        3,
        'Anayasa’nın 123. maddesi idarenin kuruluş ve görevleriyle merkezden yönetim ve yerinden yönetim esaslarına dayandığını, 126. maddesi illerin idaresinin yetki genişliği esasına dayandığını hükme bağlar. YİKOB, Anayasa m. 127 kapsamında seçilmiş organlı bir mahalli idare olmayıp, m. 126’daki **yetki genişliğine sahip Valiye bağlı merkezi idare taşra birimidir**.',
        'Anayasa m. 123, 126, 127; 6360 s. K. m. 34'
      ),
      q(
        19,
        6,
        'İleri',
        'Olay: (P) Büyükşehir Belediyesi ile kendisine bağlı (K) ilçe belediyesi arasında bir hizmet yetkisi tartışması çıkmış ve büyükşehir belediye başkanı, ilçe belediye başkanına yazılı bir talimat göndererek "hiyerarşik üstün olarak bu kararı derhâl uygulamanızı emrediyorum" demiştir.\n\nAnayasa m. 127 ve 5216 sayılı Kanun m. 27 çerçevesinde **büyükşehir belediyesi ile büyükşehir ilçe belediyeleri** arasındaki hukuki ilişki hakkında hangisi doğrudur?',
        [
          'Büyükşehir belediyesi ile ilçe belediyeleri arasında sıkı bir hiyerarşik ast-üst ilişkisi vardır.',
          'Her ikisi de ayrı kamu tüzel kişiliğine ve halk tarafından seçilmiş organlara sahip yerel yönetim birimleri olduğundan aralarında **hiyerarşi ilişkisi yoktur**; BŞB’nin ilçe belediyeleri üzerindeki denetimi ancak 5216 sayılı Kanunda (m. 7/b imar onayı, m. 11 imar denetimi, m. 14/27 uyuşmazlık ve bütçe görüşü vb.) açıkça öngörülen sınırlı **idari vesayet/koordinasyon** yetkileriyle sınırlıdır.',
          'İlçe belediyeleri büyükşehir belediyesinin şube müdürlükleridir.',
          'Büyükşehir belediyesinin ilçe belediyeleri üzerinde hiçbir kanuni koordinasyon veya denetim yetkisi yoktur.',
          'İlçe belediyesi, büyükşehir belediyesi üzerinde idari vesayet yetkisine sahiptir.'
        ],
        1,
        'Anayasa m. 127 uyarınca her belediye ayrı kamu tüzel kişisidir. İki ayrı kamu tüzel kişisi arasında hiçbir zaman **hiyerarşi** bulunmaz. 5216 m. 7/b, m. 11 ve m. 27 ile büyükşehir belediyesine ilçe belediyeleri üzerinde tanınan plan onayı, imar denetimi ve hizmet koordinasyonu yetkileri ise kanunla çerçevesi çizilmiş istisnai **koordinasyon ve idari vesayet** yetkileridir.',
        'Anayasa m. 127; 5216 s. K. m. 7, 11, 27'
      ),
      q(
        19,
        7,
        'İleri',
        'Olay: 6360 sayılı Kanunla getirilen 30 büyükşehir – 51 il özel idareli il şeklindeki **ikili yerel yönetim sisteminde**, büyükşehir belediyesi meclisinin doğrudan il seçmenlerince değil, büyükşehir belediye başkanı + ilçe belediye başkanları + ilçe meclis üyelerinin 1/5’i şeklinde **iki kademeli (dolaylı)** olarak oluşmasının anayasal dayanağı tartışılmıştır.\n\nAYM kararları ve Anayasa m. 127/3 açısından büyükşehir belediye meclisinin dolaylı (ilçeler üzerinden) oluşumu hakkında hangisi doğrudur?',
        [
          'Büyükşehir belediye meclisinin doğrudan tek sandıkla seçilmemesi AYM tarafından Anayasa m. 127’ye aykırı bulunup iptal edilmiştir.',
          'Büyükşehir belediye meclisinde yalnız atanmış bürokratlar yer alır.',
          'İlçe belediye başkanları BŞB meclisinde oy hakkına sahip değildir.',
          'Anayasa m. 127/3’te **"Kanun, büyük yerleşim merkezleri için özel yönetim biçimleri getirebilir"** hükmü yer aldığından, büyükşehir belediye meclisinin yine doğrudan halk tarafından seçilmiş ilçe belediye başkanları ve ilçe meclis üyelerinin 1/5’inden teşkil edilmesi Anayasa’nın demokratik seçim ilkesine uygundur.',
          'Büyükşehir belediye başkanı da halk tarafından değil ilçe belediye başkanlarınca seçilir.'
        ],
        3,
        'Anayasa m. 127/3 büyük yerleşim merkezleri için özel yönetim biçimlerine açıkça izin verir. Büyükşehir belediye başkanı doğrudan tüm il seçmenlerince, BŞB meclisi üyeleri ise yine halkın ilçe meclislerine ve belediye başkanlıklarına doğrudan seçtiği temsilcilerden (5216 m. 12, 2972 m. 6) oluştuğu için AYM demokratik meşruiyet ve m. 127 yönünden anayasaya uygunluk kabul etmiştir.',
        'Anayasa m. 127/1, 3; 5216 s. K. m. 12; 2972 s. K. m. 6'
      ),
      q(
        19,
        8,
        'İleri',
        'Olay: AYYÖŞ (Avrupa Yerel Yönetimler Özerklik Şartı) Türkiye tarafından 1991 yılında onaylanırken bazı maddelere veya fıkralara **çekince (ihtirazi kayıt)** konulmuştur. Kaymakamlık sınavlarında 6360 sonrası yerel özerklik tartışmalarında Türkiye’nin AYYÖŞ hükümleri karşısındaki çekinceleri sıklıkla sorulmaktadır.\n\nAşağıdaki AYYÖŞ ilkelerinden hangisi Türkiye’nin **çekince koyduğu** konular arasında yer alır?',
        [
          'Anayasa m. 127’de yer alan yerel yönetimlerin kendi iç örgütlerini ve personel rejimini tamamen kendilerinin belirlemesi (m. 6/1), merkezî vesayetin yalnız kanunla sınırlandırılan yerindelik denetimi dışındaki yönü veya yerel yönetimlere danışma/mali kaynak paylaşımı ve uluslararası birlik kurma (m. 10/2–3) ile yargı yolu/kendi aralarında birlik kurma kısıtları (örneğin **m. 4/6, 6/1, 7/3, 8/3, 9/4-6-7, 10/2-3, 11** gibi maddelere çekince konulmuştur).',
          'Yerel yönetimlerin karar organlarının serbest seçimle işbaşına gelmesi (m. 3/2)',
          'Yerel yönetim sınırlarının değiştirilmesinde danışma (m. 5)',
          'Yerel yönetimlerin varlığının anayasa veya kanunda tanınması ilkesi (m. 2)',
          'Seçilmiş temsilcilerin görevlerinin serbestçe yürütülmesi için mali tazminat ilkesinin tamamı (m. 7/1)'
        ],
        0,
        'Türkiye, AYYÖŞ’ü onaylarken m. 2, m. 3, m. 5 gibi temel ilkelere çekince koymamış; buna karşın yerel yönetimlerin idari örgütlenmesini serbestçe kurma (m. 6/1), yerindelik denetimi/vesayet (m. 8/3), mali kaynak çeşitliliği (m. 9/4-6-7), uluslararası yerel birliklere katılma izni (m. 10/2-3) ve doğrudan yargısal başvuru hakkı (m. 11) gibi maddelere çekince koymuştur.',
        'AYYÖŞ; 3723 s. Onay Kanunu'
      ),
      q(
        19,
        9,
        'İleri',
        'Olay: 6360 sayılı Kanunla kaldırılan bir belde belediyesinin (B Beldesi) seçilmiş belediye başkanı ve belediye meclisi üyeleri, 5 yıllık görev süreleri devam ederken kanunla görevlerinin ilk genel seçimde sona erdirilmesinin ve tüzel kişiliğin kaldırılmasının "seçmen iradesinin ve kazanılmış hakların ihlali" olduğunu ileri sürerek hak iddiasında bulunmuştur.\n\nAYM E.2013/19, K.2013/100 kararında tüzel kişiliklerin ve mevcut organların **ilk mahalli idareler genel seçimi tarihinde** sona erdirilmesinin anayasal değerlendirmesi nasıldır?',
        [
          'Görevdeki belediye başkanlarının 10 yıl daha maaş almasına karar verilmiştir.',
          'Tüzel kişilik kaldırılmasının mutlaka derhâl Kanunun yayımlandığı gün yapılması gerektiği belirtilmiştir.',
          'Seçilmiş organların görev sürelerinin 3 yıl kısaltıldığı tespit edilip tazminata hükmedilmiştir.',
          'Köylerin kaldırılması hukuka aykırı bulunmuştur.',
          '6360 sayılı Kanun m. 1 ve m. 36 ile tüzel kişilik kaldırılmasının mevcut görev dönemi içinde değil, 5 yıllık dönemin tamamlandığı **ilk mahalli idareler genel seçimi tarihinde** yürürlüğe konulmuş olması, hem seçmen iradesine hem de görevdeki organların 5 yıllık görev süresine saygı gösterildiğini ortaya koyduğundan Anayasa’ya aykırı bulunmamıştır.'
        ],
        4,
        'AYM E.2013/19, K.2013/100 kararında 6360 sayılı Kanunun 1. ve 36. maddeleriyle il özel idareleri, belde belediyeleri ve köylerin tüzel kişiliklerinin hemen değil, mevcut 5 yıllık seçim döneminin sona erdiği **ilk mahalli idareler genel seçiminde** (30 Mart 2014) kaldırılmasının seçilmişlerin görev güvencesi ve belirlilik ilkesiyle uyumlu olduğuna hükmedilmiştir.',
        'AYM E.2013/19, K.2013/100; 6360 s. K. m. 1, 36'
      ),
      q(
        19,
        10,
        'İleri',
        'Olay: 6360 sayılı Kanunla birlikte büyükşehir belediyelerinin görev alanına alınan kırsal mahallelerin (eski köylerin) imar, yol, su ve katı atık ihtiyaçlarının karşılanmasında "büyükşehir ilçe belediyesi ile büyükşehir belediyesinin aynı alana farklı projelerle girmesi veya görev boşluğu oluşması" riskine karşı 5216 sayılı Kanunun 27. maddesi önemli bir çözüm mekanizması öngörmektedir.\n\n5216 sayılı Kanun m. 27 uyarınca büyükşehir belediyesi ile ilçe belediyeleri arasında hizmetlerin yürütülmesiyle ilgili olarak çıkan **anlaşmazlıkların giderilmesi** usulü nasıldır?',
        [
          'Uyuşmazlıkları doğrudan il valisi kesin olarak çözer.',
          'Uyuşmazlıkları YİKOB çözer.',
          '5216 m. 27 uyarınca büyükşehir kapsamındaki belediyeler arasında hizmetlerin yerine getirilmesi bakımından uyum ve koordinasyonu sağlamak büyükşehir belediyesinin görevidir; büyükşehir belediyesi ile ilçe belediyeleri veya ilçe belediyelerinin kendi aralarında hizmetlerin yürütülmesiyle ilgili ihtilaf çıkması hâlinde **büyükşehir belediye meclisi yönlendirici ve düzenleyici kararlar almaya yetkilidir** (hukuka aykırılık iddiasında yargı yolu açıktır).',
          'Uyuşmazlıklar yalnızca Danıştay 1. Dairesince idari görüşle çözülür.',
          'İlçe belediye başkanlarının oylarıyla kurulan hakem heyeti çözer.'
        ],
        2,
        '5216 sayılı Kanun m. 27’ye göre büyükşehir kapsamındaki belediyeler arasında hizmetlerin yürütülmesinde uyum ve koordinasyonu sağlamak büyükşehir belediyesine aittir; BŞB ile ilçe belediyeleri veya ilçeler kendi aralarında ihtilafa düşerse **büyükşehir belediye meclisi yönlendirici ve düzenleyici kararlar alır** (tabii ki bu kararların idari yargı denetimi açıktır).',
        '5216 s. K. m. 27'
      ),
      q(
        19,
        11,
        'İleri',
        'Olay: 6360 sayılı Kanunun uygulanmasıyla büyükşehir statüsüne kavuşan bir ilde, daha önce il özel idaresine ve köylere devlet bütçesinden **KÖYDES (Köylerin Altyapısını Destekleme Projesi)** kapsamında kaynak aktarılıyordu. 6360 sonrasında bu kaynağın yeni büyükşehirlerdeki kırsal mahallelere akışının kesilmesi üzerine yeni destek mekanizmaları tartışılmıştır.\n\n6360 sayılı Kanun sonrası büyükşehir illerindeki kırsal alan finansmanı ile 51 ildeki KÖYDES finansmanı arasındaki kurumsal fark hangisidir?',
        [
          '30 büyükşehir ilinde de Köylere Hizmet Götürme Birlikleri KÖYDES ödeneği almaya devam etmiştir.',
          '51 ildeki tüm KÖYDES ödenekleri 30 büyükşehire aktarılmıştır.',
          'Büyükşehir illerinde kırsal alanlara su ve yol hizmeti götürmek tamamen yasaklanmıştır.',
          'KÖYDES ödenekleri 51 ilde de 6360 ile tamamen kaldırılmıştır.',
          '51 ilde il özel idareleri ve Köylere Hizmet Götürme Birlikleri aracılığıyla KÖYDES yatırımları sürmekteyken; **30 büyükşehir ilinde** köy ve İÖİ kalktığı için kırsal mahalle yatırımları büyükşehir belediyesinin (Geçici m. 1/29 uyarınca yatırım bütçesinin en az %10’u), SKİ’nin, ilçe belediyelerinin ve gerektiğinde merkezi idare ödenekli **YİKOB** projelerinin sorumluluğuna geçmiştir.'
        ],
        4,
        '6360 sonrasında **51 büyükşehir olmayan ilde** köyler ve Köylere Hizmet Götürme Birlikleri (5355 m. 18) KÖYDES projelerini sürdürürken, **30 büyükşehirde** KHGB’ler kaldırıldığı için kırsal mahallelerin altyapı sorumluluğu BŞB (10 yıl %10 yatırım bütçesi güvencesiyle), SKİ ve ilçe belediyelerine (merkezi yatırımlar ise YİKOB’a) verilmiştir.',
        '6360 s. K. m. 1, 34, Geçici m. 1; 5355 s. K. m. 18'
      ),
      q(
        19,
        12,
        'İleri',
        'Olay: Anayasa’nın 127. maddesinin 4. fıkrası, mahalli idarelerin seçilmiş organlarının organlık sıfatını kazanmalarına ilişkin itirazların çözümünün ve bunların görevden uzaklaştırılmalarının şartlarını düzenlemiştir. 6360 sayılı Kanunla ilçe belediyelerinin sayısı ve kapsamı genişlemiş olup tüm büyükşehir ilçe belediyeleri de Anayasa m. 127/4 güvencesi altındadır.\n\nAnayasa m. 127/4 uyarınca bir belediye başkanı veya belediye meclisinin **organlık sıfatını kaybetmesine** karar verme yetkisi ile geçici olarak **görevden uzaklaştırma** yetkisi sırasıyla hangi makamlara aittir?',
        [
          'Her ikisi de İçişleri Bakanına aittir.',
          'Her ikisi de Valiye aittir.',
          'Organlık sıfatını kaybetme konusundaki kesin karar **yargı merciine** (Danıştaya / Seçim Kuruluna) aittir; ancak hakkında görevleriyle ilgili bir suç sebebi ile soruşturma veya kovuşturma açılan mahalli idare organları veya bu organların üyeleri, **İçişleri Bakanı** tarafından geçici bir tedbir olarak kesin hükme kadar **görevden uzaklaştırılabilir**.',
          'Görevden uzaklaştırma yetkisi büyükşehir belediye başkanına, kaybetme kararı il meclisine aittir.',
          'Organlık sıfatını kaybetmeye YİKOB, görevden uzaklaştırmaya Kaymakam karar verir.'
        ],
        2,
        'Anayasa m. 127/4 uyarınca mahalli idarelerin seçilmiş organlarının organlık sıfatını kaybetmeleri **yargı yoluyla** (Danıştay/YSK) kesinleşir. Ancak görevleriyle ilgili suç sebebiyle soruşturma veya kovuşturma açılan mahalli idare organları veya üyeleri, **İçişleri Bakanı** tarafından kesin hükme kadar geçici bir tedbir olarak **görevden uzaklaştırılabilir**.',
        'Anayasa m. 127/4; 5393 s. K. m. 44, 47'
      ),
      q(
        19,
        13,
        'İleri',
        'Olay: 6360 sayılı Kanunla birlikte büyükşehir belediyelerinin sınırları il mülki sınırı hâline gelirken, Anayasa m. 127/5’te düzenlenen **"merkezi idarenin mahalli idareler üzerindeki idari vesayet yetkisi"**nin sınırları ve amacı da yeniden değerlendirilmektedir.\n\nAnayasa m. 127/5 uyarınca **idari vesayetin** (merkezi idarenin yerel yönetimler üzerindeki denetiminin) anayasal amacı aşağıdakilerden hangisidir?',
        [
          'Yerel yönetimlerin bütün bütçelerini doğrudan merkezî bütçeye aktarmak',
          'Mahalli hizmetlerin **idarenin bütünlüğü ilkesine** uygun şekilde yürütülmesi, kamu görevlerinde **birliğin sağlanması**, toplum yararının korunması ve mahalli ihtiyaçların gereği gibi karşılanması (kanunda gösterilen esas ve usuller dairesinde)',
          'Seçilmiş belediye başkanlarının siyasi programlarını denetlemek',
          'Belediye meclislerinin yerine doğrudan bakanlık kararnamesiyle karar almak',
          'Köylerde sadece muhtarların maaşlarını belirlemek'
        ],
        1,
        'Anayasa m. 127/5’e göre merkezi idare, mahalli idareler üzerinde **mahalli hizmetlerin idarenin bütünlüğü ilkesine uygun şekilde yürütülmesi, kamu görevlerinde birliğin sağlanması, toplum yararının korunması ve mahalli ihtiyaçların gereği gibi karşılanması amacıyla**, kanunda belirtilen esas ve usuller dairesinde idari vesayet yetkisine sahiptir.',
        'Anayasa m. 127/5'
      ),
      q(
        19,
        14,
        'Orta',
        '6360 sayılı Kanunun yürürlüğe girmesi sonrası Anayasa Mahkemesi E.2013/19, K.2013/100 sayılı kararında aşağıdaki hükümlerden hangisi için **iptal kararı VERMİŞTİR**?',
        [
          'Hiçbiri — Anayasa Mahkemesi 6360 sayılı Kanunun dava konusu edilen bütün maddelerine yönelik iptal istemlerini **reddetmiştir**.',
          'Yalnızca 13 ilde büyükşehir kurulması hükmünü iptal etmiştir.',
          'Yalnızca il özel idarelerinin kaldırılması hükmünü iptal etmiştir.',
          'Yalnızca YİKOB’un kurulmasına ilişkin 34. maddeyi iptal etmiştir.',
          'Yalnızca 51 ilde nüfusu 2.000’in altındaki beldelerin köye dönüşmesi hükmünü iptal etmiştir.'
        ],
        0,
        'Anayasa Mahkemesi **12.09.2013 tarihli ve E.2013/19, K.2013/100** sayılı kararıyla 6360 sayılı Kanunun dava konusu edilen hükümlerinin tamamının Anayasa’ya uygun olduğuna hükmederek iptal davasını tamamen **reddetmiştir** (sadece sonradan farklı kanunlarda yapılan teknik değişiklikler dışında 6360’ın ana yapısı korunmuştur).',
        'AYM E.2013/19, K.2013/100'
      ),
      q(
        19,
        15,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 5 ile değiştirilen 5216 m. 4 uyarınca "toplam nüfusu 750.000’den fazla olan illerin il belediyeleri kanunla büyükşehir belediyesine dönüştürülebilir" kuralı getirilmiştir. Günümüzde nüfusu 750.000’i aşan bazı iller (örneğin Afyonkarahisar, Çorum, Sivas’a yakın ölçekte veya 750.000 sınırını geçen iller) mevcut olsa bile neden otomatik olarak büyükşehir olmamaktadır?\n\n5216 sayılı Kanun m. 4 (6360 m. 5 ile değişik) ve Anayasa m. 127/3 açısından yeni bir büyükşehir belediyesinin kurulma usulü nedir?',
        [
          'TÜİK nüfusunun 750.000’i geçtiği yıl İçişleri Bakanlığı genelgesiyle otomatik olarak büyükşehir olurlar.',
          'İl genel meclisinin oy çokluğu kararıyla büyükşehire geçerler.',
          'Vali kararıyla doğrudan büyükşehir statüsü kazanırlar.',
          '750.000 nüfus şartı tek başına otomatik sonuç doğurmaz; kanunda "kanunla büyükşehir belediyesine dönüştürülebilir" ifadesi (takdiri/ihtiyari yetki) yer aldığından ancak **TBMM tarafından ayrıca bir kanun çıkarılması** hâlinde yeni bir il büyükşehir belediyesine dönüşebilir.',
          'Cumhurbaşkanı kararnamesiyle tüm 750.000 üstü iller zorunlu olarak büyükşehir olur.'
        ],
        3,
        '5216 sayılı Kanun m. 4’teki (6360 m. 5 değişikliği) hüküm emredici/otomatik bir dönüşüm değil, **"kanunla büyükşehir belediyesine dönüştürülebilir"** şeklinde yasama organına tanınmış bir yetki/kriterdir. Dolayısıyla nüfusu 750.000’i aşan bir ilin büyükşehir olabilmesi için mutlaka TBMM tarafından yeni bir **kanun** çıkarılması gerekir.',
        '5216 s. K. m. 4; 6360 s. K. m. 5; Anayasa m. 127'
      ),
      q(
        19,
        16,
        'İleri',
        'Olay: (B) Büyükşehir İlinde ilçe belediyesi olan (A) ilçesinin belediye meclisinde alınan ve kesinleşen bir bütçe/harcama kararına karşı büyükşehir belediye meclisinin doğrudan iptal kararı alıp alamayacağı tartışılmaktadır.\n\n5216 sayılı Kanun m. 14 ve m. 25 çerçevesinde **ilçe belediye meclislerinin bütçe ve diğer kararlarının büyükşehir belediyesince incelenmesi** usulü nasıldır?',
        [
          '5216 m. 25 uyarınca ilçe belediyelerinin **bütçeleri** büyükşehir belediye meclisine sunulur ve BŞB meclisi ilçe bütçelerini aynen veya değiştirerek kabul eder; buna karşılık ilçe meclislerinin **imar dışındaki olağan idari kararları** BŞB meclisinin onayına tabi değildir (ilçe kararlarının hukukilik denetimi mülki idare amirine gönderme ve yargı yoluna tabidir).',
          'İlçe belediye meclisinin aldığı bütün kararlar büyükşehir meclisi onaylamadıkça yürürlüğe giremez.',
          'İlçe bütçeleri yalnız YİKOB tarafından onaylanır.',
          'Büyükşehir belediye meclisi ilçe meclisinin tüm üyelerini görevden alabilir.',
          'İlçe bütçesi büyükşehir meclisine hiç sunulmaz.'
        ],
        0,
        '5216 sayılı Kanunun 25. maddesi uyarınca ilçe belediyelerinin **bütçeleri** büyükşehir belediye meclisinde görüşülerek (uyum ve koordinasyon amacıyla) aynen veya değiştirilerek kabul edilir. Ayrıca 1/1000 imar planları (m. 7/b) BŞB meclisi onayına tabidir; bunların dışındaki ilçe meclis kararları ise 5393 m. 23 gereği mülki amire gönderilir, BŞB’nin genel onayına tabi değildir.',
        '5216 s. K. m. 7/b, 14, 25; 5393 s. K. m. 23'
      ),
      q(
        19,
        17,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlük ve uygulama felsefesi incelenirken Türkiye’de 1984 (3030 s. KHK/Kanun) -> 2004 (5216 s. K.) -> 2012 (6360 s. K.) süreçlerindeki büyükşehir evrimi karşılaştırılmaktadır.\n\nTürk yerel yönetim tarihinde **6360 sayılı Kanun** ile kırılan ve büyükşehir sistemini kökten değiştiren **en belirgin iki eşik** aşağıdakilerden hangisidir?',
        [
          'Büyükşehir belediye başkanlarının atanmaya başlanması ve ilçe belediyelerinin tamamen kapatılması',
          'Büyükşehir belediyelerinin 81 ilin tamamına kurulması ve köylerin güçlendirilmesi',
          'İlçe meclislerinin tamamen kapatılıp yalnız büyükşehir meclisinin bırakılması',
          'Belediye gelirlerinin tamamının il özel idarelerine aktarılması',
          '(1) **Pergel/yarıçap ve merkez yerleşim kriterinin terk edilip il mülki sınırının tüm 30 büyükşehirde esas alınması** (bütüncül il büyükşehir modeli), (2) **İl özel idaresi ve köy tüzel kişiliklerinin 30 ilde kaldırılıp yerlerine merkezi taşra koordinasyon birimi (YİKOB) ve kırsal belediye hizmet sisteminin kurulması**.'
        ],
        4,
        '1984’te merkez ilçe sınırlarıyla başlayan ve 2004’te (5216 s. K.) yalnızca İstanbul ve Kocaeli’de il sınırı, diğerlerinde 20–30–50 km’lik **pergel kuralı** uygulanan sistem, 2012 tarihli **6360 sayılı Kanun** ile köklü biçimde değişerek tüm 30 büyükşehri il mülki sınırına yaymış, bu illerde İÖİ ile köyleri kaldırmış ve YİKOB’u kurmuştur.',
        '6360 s. K. m. 1, 6, 34'
      ),
      q(
        19,
        18,
        'İleri',
        'Olay: 6360 sayılı Kanunla **kırsal alanlardaki köy ve belde tüzel kişiliklerinin** kaldırılması üzerine, Anayasa m. 127’de yer alan "mahalli idarelere görevleri ile orantılı gelir kaynakları sağlanır" (m. 127/son) ilkesi ışığında büyükşehir ve ilçe belediyelerinin kırsal alanlara hizmet götürme kapasitesi değerlendirilmiştir.\n\n6360 sayılı Kanunun büyükşehir ve ilçe belediyelerinin **görev-gelir dengesini (Anayasa m. 127/son)** sağlamak amacıyla getirdiği mali tedbirler arasında aşağıdakilerden hangisi **YER ALMAZ**?',
        [
          '5779 m. 2’deki büyükşehir il tahsilatı payının %5’ten %6’ya çıkarılması',
          'Büyükşehir ilçe belediyelerinin 5779 m. 2’deki payının %2,50’den %4,50’ye yükseltilmesi',
          'İl özel idarelerinin %0,50’lik genel bütçe vergi payının tamamının büyükşehirlerde YİKOB yerine büyükşehir belediyelerinin bütçesine bağlanması ve ilçe payının %30 BŞB kesintisinin kaldırılması',
          'BŞB %6 payının %40’lık havuz dağıtımına %30 oranında "yüzölçümü" kriterinin eklenmesi',
          'Büyükşehir belediyelerinin yatırım bütçelerinin en az %10’unu 10 yıl boyunca yeni bağlanan kırsal yerlere ayırma yükümlülüğü'
        ],
        2,
        'C seçeneğindeki iddia yanlıştır: 5779’daki %0,50’lik İÖİ payı büyükşehirlerde kaldırılmış ve yalnızca 51 ile bırakılmıştır (BŞB bütçesine aktarılmamıştır); ayrıca ilçe belediyelerinin %4,50’lik payından **%30 oranında BŞB’ye aktarım** yapılması kuralı kaldırılmamış, aksine korunmuştur! Diğer dört seçenek 6360 ile getirilen gerçek mali düzenlemelerdir.',
        '6360 s. K. m. 25–26, Geçici m. 1/29; Anayasa m. 127/6'
      ),
      q(
        19,
        19,
        'İleri',
        'Olay: 6360 sayılı Kanunun 1. maddesinde yer alan **"büyükşehir belediye sınırlarının il mülki sınırı olması"** sonrasında, 5302 sayılı İl Özel İdaresi Kanunu m. 6 uyarınca **büyükşehir olmayan 51 ilde** belediye sınırları dışındaki alanlarda (mücavir alanlar hariç) imar, yol, su ve ruhsat hizmetlerini kimin yürüteceği sorusu önem kazanmıştır.\n\n6360 sonrası Türkiye’nin **51 büyükşehir olmayan ilinde** belediye ve mücavir alan sınırları dışında kalan kırsal ve köy alanlarındaki imar/ruhsat ve altyapı yetkisi hangi yerel yönetim birimine aittir?',
        [
          'YİKOB’a aittir.',
          'Komşu büyükşehir belediyesine aittir.',
          'Doğrudan Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğüne aittir.',
          '5302 sayılı Kanun m. 6 uyarınca **İl Özel İdaresine** (ve köy içi müşterek işlerde ilgili köy tüzel kişiliğine) aittir.',
          'İlçe kaymakamlıklarının belediye birimine aittir.'
        ],
        3,
        '6360 sayılı Kanun sonrası **51 ilde** il özel idareleri ve köyler varlığını korumaktadır. 5302 sayılı Kanun m. 6 uyarınca il özel idaresi ilin tamamında il genelindeki hizmetlerin yanında, **belediye sınırları dışında kalan** kırsal alanlarda imar, yol, su, kanalizasyon, katı atık, çevre ve işyeri ruhsatlandırma hizmetlerinden münhasıran sorumludur.',
        '5302 s. K. m. 6; 6360 s. K. m. 1'
      ),
      q(
        19,
        20,
        'Orta',
        'Anayasa Mahkemesinin 6360 sayılı Kanun hakkındaki **E.2013/19, K.2013/100** sayılı kararı ile ilgili olarak aşağıdaki ifadelerden hangisi doğrudur?',
        [
          'Karar oybirliğiyle 6360 sayılı Kanunun tümüyle iptali yönünde verilmiştir.',
          'Anayasa Mahkemesi, büyükşehir belediyesi sınırlarının il mülki sınırına genişletilmesini, 30 ilde il özel idareleri ile köylerin kaldırılmasını ve YİKOB’un kurulmasını Anayasa’nın 2., 10., 123. ve 127. maddelerine aykırı görmeyerek iptal istemlerini reddetmiştir.',
          'Karar yalnızca 6447 sayılı Kanun ile Ordu iline ilişkin kısmı iptal etmiştir.',
          'Karar Avrupa İnsan Hakları Mahkemesinin onayıyla yürürlüğe girmiştir.',
          'Anayasa Mahkemesi, köyden mahalleye dönüşen yerlerde mutlaka referandum yapılması gerektiğini hükme bağlayarak 1. maddeyi kısmen iptal etmiştir.'
        ],
        1,
        'Anayasa Mahkemesi **E.2013/19, K.2013/100** (12.09.2013) kararında, 6360 sayılı Kanunla getirilen büyükşehir belediye sınırlarının il mülki sınırına çıkarılması, il özel idareleri ile köylerin kaldırılması, belde kapatmaları ve YİKOB teşkilatı gibi temel düzenlemelerin Anayasa’ya aykırı olmadığına karar vererek iptal taleplerini reddetmiştir.',
        'AYM E.2013/19, K.2013/100'
      )
    ]
  },
  {
    id: 'kanun-6360-test-20',
    testNumber: 20,
    title: 'Test 20 · Karma Kaymakamlık Sınavı ve Mevzuat Sentezi',
    articleRange: '6360 · 5216 · 5393 · 5302 · 5779 · 5355 · 2972',
    focusSummary:
      '6360 sayılı Kanunun mahalli idareler mevzuatının bütünü üzerindeki etkilerini ölçen ileri düzey sentez testidir: nüfus eşikleri matrisi, 30 büyükşehir vs. 51 il karşılaştırması, 5779 mali paylaşımı, 5355 birliklerin akıbeti, 2972 seçim yansımaları, Kırsal Mahalle Ek m. 3 ve YİKOB/SKİ/UKOME/AYKOME.',
    durationMinutes: 25,
    questions: [
      q(
        20,
        1,
        'İleri',
        'Olay: Kaymakamlık sınavına hazırlanan bir aday, 6360 sayılı Kanun sonrası mahalli idareler mevzuatındaki **kritik nüfus eşiklerini** tablo hâline getirmiştir:\n(I) 5393 m. 4 — Yeni belediye kurulabilmesi için gereken asgari nüfus: 5.000\n(II) 5393 m. 11 — Büyükşehir dışı ilde beldenin köye dönüştürülmesi sınırı: 2.000’in altı\n(III) 5393 m. 9 — Belediye sınırları içinde yeni mahalle kurulabilmesi asgari nüfusu: 500\n(IV) 5393 m. 14 — Kadınlar ve çocuklar için konukevi açma zorunluluğu eşiği: 100.000’in üzeri (+ BŞB)\n(V) 5216 m. 4 — Bir ilin kanunla büyükşehir belediyesine dönüştürülmesi eşiği: 750.000’in üzeri\n\nYukarıdaki nüfus eşiklerinden hangileri **TAMAMEN DOĞRU**dur?',
        [
          'I, II ve V',
          'I, II, III, IV ve V',
          'II, III ve IV',
          'I, III, IV ve V',
          'Yalnız I ve IV'
        ],
        1,
        'Listelenen beş eşik de 6360 sonrası güncel mevzuatla birebir örtüşmektedir: (I) Yeni belediye 5.000+ (`5393 m. 4`), (II) Köye dönüşme <2.000 (`5393 m. 11` & `6360 m. 1/4`), (III) Yeni mahalle >=500 (`5393 m. 9` — 6360 değişikliği), (IV) Konukevi BŞB + >100.000 (`5393 m. 14` — 6360 m. 17 değişikliği), (V) Büyükşehir il nüfusu >750.000 (`5216 m. 4` — 6360 m. 5 değişikliği).',
        '6360 s. K. m. 1, 5, 17–18; 5393 s. K.; 5216 s. K.'
      ),
      q(
        20,
        2,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesinin ardından Türkiye’de büyükşehir olan 30 il ile büyükşehir olmayan 51 ildeki **5355 sayılı Mahalli İdare Birlikleri Kanunu** kapsamındaki birliklerin durumu incelenmektedir. Örneğin büyükşehir olan (A) ilinde iki ayrı birlik bulunmaktadır:\n- Birlik 1: (A) ilinin ilçelerine bağlı **Köylere Hizmet Götürme Birliği (KHGB)**\n- Birlik 2: (A) ilinin büyükşehir ve ilçe belediyeleri ile komşu bir başka ildeki belediyelerin birlikte üye olduğu **Bölgesel Katı Atık/Turizm Altyapı Birliği**\n\n6360 sayılı Kanun ve 5355 sayılı Kanun çerçevesinde Birlik 1 ve Birlik 2’nin hukuki akıbeti hakkında hangisi doğrudur?',
        [
          'Her iki birlik de kanunla tamamen kapatılmıştır.',
          'Her iki birlik de hiçbir değişiklik olmadan aynen faaliyetine devam eder.',
          'Birlik 1 (KHGB) YİKOB’a dönüşerek devam eder, Birlik 2 kapatılır.',
          'Birlik 1 (KHGB), 30 büyükşehir ilinde köy ve İÖİ tüzel kişilikleri kaldırıldığı için 6360 Geçici m. 1 uyarınca **kaldırılmış** ve malvarlığı/personeli komisyonca devredilmiştir; buna karşın üyeleri belediyelerden oluşan ve görev alanı devam eden Birlik 2 (**5355 sayılı Kanun kapsamındaki belediyeler birliği**) tüzel kişiliğini koruyarak faaliyetini sürdürebilir (tüm üyeleri kapanan birlikler ise tasfiye edilir).',
          'Her iki birlik de büyükşehir belediyesi bünyesinde daire başkanlığına çevrilir.'
        ],
        3,
        '6360 sayılı Kanun büyükşehirlerde köy ve il özel idarelerini kaldırdığı için il özel idaresi ve köylerden oluşan **Köylere Hizmet Götürme Birlikleri (5355 m. 18)** 30 büyükşehir ilinde sona ermiştir. Buna karşın belediyelerin üye olduğu diğer mahalli idare birlikleri (ör. katı atık, sulama, turizm, Türkiye Belediyeler Birliği) tüzel kişiliklerini korur.',
        '6360 s. K. m. 1, Geçici m. 1; 5355 s. K. m. 18'
      ),
      q(
        20,
        3,
        'İleri',
        'Olay: Bir büyükşehir ilinin (X) ilçesinde 5216 Ek m. 3 kapsamında "kırsal mahalle" ilan edilen eski bir köy yerleşiminde yaşayan çiftçi (M), hem 6360 Geçici m. 1/14 hem de 5216 Ek m. 3, 2972 m. 30 ve 4342 sayılı Mera Kanunu kapsamındaki haklarını araştırmaktadır.\n\nAşağıdaki hukuki tespitlerden hangisi **DOĞRUDUR**?',
        [
          'Bu yerleşimde muhtarlık ve 8 üyeli (4 asıl, 4 yedek) mahalle ihtiyar heyeti seçimi yapılır; çiftçinin konut ve zirai arazisi emlak vergisinden muaftır; konut içme suyu tarifesi en düşük konut tarifesinin %25’ini geçemez ve eski köy merasından mahalle sakinleri lehine yararlanma hakkı aynen devam eder.',
          'Bu yerleşimde nüfusu 1.500 olduğu için 10 üyeli köy ihtiyar meclisi seçilir.',
          'Kırsal mahalle ilan edildiği için köy tüzel kişiliği geri kazanılır ve il genel meclisi üyesi seçilir.',
          'Mera arazisi kırsal mahalle olduğu için ilçe belediyesince konut arsasına dönüştürülüp satılabilir.',
          'Konut içme suyu tarifesi işyerleriyle aynı şekilde en düşük tarifenin %50’sini geçemez.'
        ],
        0,
        'Kırsal mahalle statüsü köy tüzel kişiliğini geri getirmez; yerleşim hâlâ büyükşehir ilçe belediyesinin bir **mahallesidir**. Bu nedenle 2972 m. 30’a göre nüfustan bağımsız **8 üyeli (4 asıl, 4 yedek)** mahalle ihtiyar heyeti seçilir; 5216 Ek m. 3 gereği konut/tarım emlak vergisi muaf, konut suyu <= %25’tir ve 6360 Geçici m. 1/8 uyarınca mera yararlanma hakkı korunur.',
        '5216 s. K. Ek m. 3; 6360 s. K. Geçici m. 1/8; 2972 s. K. m. 30'
      ),
      q(
        20,
        4,
        'İleri',
        'Olay: Türkiye’deki 3 farklı yerel yönetim organının **encümen (yürütme kurulu) üye sayıları ve bileşimleri** karşılaştırılmaktadır:\n(I) **Büyükşehir Belediye Encümeni** (5216 m. 16)\n(II) **Nüfusu 100.000’in üzerindeki İl/İlçe Belediye Encümeni** (5393 m. 33)\n(III) **İl Encümeni** (51 ildeki İl Özel İdaresi Encümeni — 5302 m. 25)\n\n6360 sonrası yürürlükteki mevzuata göre (I), (II) ve (III) numaralı encümenlerin **başkan dâhil toplam üye sayıları** sırasıyla kaçtır?',
        [
          '7 — 5 — 7',
          '9 — 7 — 5',
          '11 — 5 — 7',
          '11 — 7 — 9',
          '11 — 7 — 7 (BŞB Encümeni: Başkan + 5 meclis + genel sekreter dâhil 5 memur = 11; 100.000+ Belediye Encümeni: Başkan + 3 meclis + 3 memur = 7; İl Encümeni: Vali + 3 İGM + 3 birim amiri = 7)'
        ],
        4,
        'Kaymakamlık sınavlarının temel karşılaştırma sorusudur: **5216 m. 16** BŞB Encümeni = Başkan + 5 meclis + 5 memur (genel sekreter dâhil) = **11 üye**. **5393 m. 33** İl ve nüfusu >100.000 belediye encümeni = Başkan + 3 meclis + 3 memur = **7 üye** (diğer belediyelerde 5 üye). **5302 m. 25** İl Encümeni = Vali + 3 İGM + 3 birim amiri (genel sekreter hariç değil, vali tarafından her yıl birim amirleri arasından seçilen biri mali hizmetler birim amiri olmak üzere 3 üye; genel sekreter encümene katılır ama üye sayısı 1+3+3=7’dir!).',
        '5216 s. K. m. 16; 5393 s. K. m. 33; 5302 s. K. m. 25'
      ),
      q(
        20,
        5,
        'İleri',
        'Olay: 6360 sayılı Kanunla birlikte büyükşehir olmayan 51 ilde nüfusu 2.000’in altına düşen çok sayıda belde belediyesi köye dönüştürülmüştür. Buna karşılık aynı 51 ilde hâlen tüzel kişiliğini koruyan ve nüfusu 3.500 ile 8.000 arasında değişen küçük ilçe/belde belediyeleri mevcuttur. Maliye ve İçişleri Bakanlığı uzmanları 5779 sayılı Kanunun bu belediyelere sunduğu iki özel mali imkânı değerlendirmektedir.\n\n5779 sayılı Kanun m. 2, m. 5 ve m. 6 uyarınca **büyükşehir olmayan bir ildeki nüfusu 4.500 olan bir belde belediyesinin** yararlandığı genel bütçe kaynakları hakkında hangisi doğrudur?',
        [
          'Yalnızca %4,50 büyükşehir ilçe payından yararlanır.',
          'Nüfusu 5.000’in altında olduğu için hiçbir genel bütçe vergi payı alamaz.',
          'Diğer belediyelere ayrılan **%1,50’lik** genel bütçe vergi gelirleri payından (%80 nüfus + %20 gelişmişlik endeksi ölçütüne göre) pay alır **VE** nüfusu 5.000’in altında kaldığı için **‰1’lik denkleştirme ödeneğinin %60’lık diliminden** (eşit olarak) ayrıca yararlanır.',
          'Yalnızca denkleştirme ödeneğinin %40’lık diliminden yararlanır.',
          '5779 m. 2’deki %0,50 il özel idaresi payından doğrudan alır.'
        ],
        2,
        'Büyükşehir dışındaki belediyeler 5779 m. 2’de öngörülen **%1,50** paydan (%80 nüfus, %20 gelişmişlik endeksi) pay alırlar. Ayrıca 5779 m. 6 uyarınca nüfusu 5.000’e kadar olan belediyeler **‰1 denkleştirme ödeneğinin %60’lık diliminden**, 5.001–10.000 arasındakiler ise **%40’lık diliminden** eşit olarak yararlanır.',
        '5779 s. K. m. 2, 5, 6; 6360 s. K. m. 25–27'
      ),
      q(
        20,
        6,
        'İleri',
        'Olay: 6360 sayılı Kanun sonrası büyükşehir olan 30 ilde dört ayrı kurum/organ aynı il sınırında kamu hizmeti sunmaktadır:\n(1) Büyükşehir Belediyesi\n(2) SKİ Genel Müdürlüğü\n(3) İlçe Belediyesi\n(4) YİKOB (Valilik)\n\nAşağıdaki görev–yetkili kurum eşleştirmelerinden hangisi **TÜMÜYLE DOĞRU**dur?',
        [
          '1. Sınıf Gayrisıhhi Müessese ruhsatı -> Büyükşehir Belediyesi; Su ve atık su tarifesi onayı -> SKİ Genel Kurulu (BŞB Meclisi); Evsel katı atıkların konutlardan toplanması -> İlçe Belediyesi; 112 Acil Çağrı Merkezi ve 2863 katkı payı özel hesabı -> YİKOB',
          'İtfaiye ve acil yardım -> İlçe Belediyesi; 112 Acil Çağrı -> BŞB; İçme suyu şebekesi -> YİKOB; 2. Sınıf GSM ruhsatı -> BŞB',
          'Mezarlık alan tespiti -> YİKOB; Hafriyat döküm sahası -> İlçe Belediyesi; 1/1000 uygulama imar planı hazırlama -> SKİ; Jeotermal ruhsat -> BŞB',
          'Toptancı hali yapma -> İlçe Belediyesi; Evsel çöp toplama -> BŞB; 1. Sınıf GSM -> YİKOB; Temsil tören ağırlama -> SKİ',
          '5686 Jeotermal ruhsatı -> İlçe Belediyesi; UKOME kararı -> YİKOB; Sokak temizliği -> BŞB; 112 Acil Çağrı -> SKİ'
        ],
        0,
        'A seçeneğindeki dört eşleştirme de eksiksiz doğrudur: (1) 1. Sınıf GSM ruhsatı -> BŞB (`5216 m. 7/j`); (2) Su/atık su tarifesi -> SKİ Genel Kurulu yani BŞB Meclisi (`2560 m. 6, 23`); (3) Evsel çöp toplama -> İlçe Belediyesi (`5216 m. 7/i`); (4) 112 Acil Çağrı + 2863 katkı payı hesabı -> YİKOB (`6360 m. 28–34; 3152 m. 28/A`).',
        '6360 s. K. m. 28–34; 5216 s. K. m. 7; 2560 s. K. m. 6'
      ),
      q(
        20,
        7,
        'İleri',
        'Olay: Türkiye’deki 30 büyükşehir ilinden bazıları 6360 sayılı Kanun ve 6447 sayılı Kanun kapsamındaki **özel istisnaları** nedeniyle sınavlarda karşılaştırmalı olarak sorulmaktadır:\n- İki il **6360 öncesinde de** il mülki sınırı esasına sahipti.\n- Bir ilde **büyükşehir kurulmamasına rağmen** 6360 m. 2 ile iki yeni ilçe kuruldu.\n- Bir il **6360 ile büyükşehir oldu ancak** m. 2’de yeni bir ilçe adı kurulmayıp eski merkez mahalleleri mevcut iki ilçeye dağıtıldı.\n- Bir il **6360’ta değil 6447 sayılı Kanunla** büyükşehir oldu ve merkez ilçesi "Altınordu" adını aldı.\n\nYukarıda özellikleri verilen iller sırasıyla aşağıdakilerden hangisidir?',
        [
          'Ankara-İzmir / Bartın / Denizli / Trabzon',
          'İstanbul-Ankara / Karabük / Aydın / Muğla',
          'İzmir-Kocaeli / Zonguldak / Şanlıurfa / Trabzon',
          'Adana-Bursa / Samsun / Van / Mardin',
          'İstanbul ve Kocaeli / Zonguldak (Kilimli, Kozlu) / Malatya (Battalgazi, Yeşilyurt) / Ordu (Altınordu)'
        ],
        4,
        'Sırasıyla: 6360 öncesi il mülki sınırı yalnız **İstanbul ve Kocaeli**’deydi (5216 Geçici m. 2); büyükşehir olmayan **Zonguldak**’ta **Kilimli ve Kozlu** ilçeleri kuruldu (6360 m. 2); **Malatya**’da yeni ilçe adı yaratılmayıp merkez kaldırılarak mevcut **Battalgazi ve Yeşilyurt** ilçelerine bağlandı; **Ordu** ise **6447 sayılı Kanunla** BŞB olup merkez ilçesi **Altınordu** adını aldı.',
        '6360 s. K. m. 1–2; 6447 s. K. m. 1–2; 5216 s. K. Geçici m. 2'
      ),
      q(
        20,
        8,
        'İleri',
        'Olay: 6360 sayılı Kanunla büyükşehir olan (M) ilinde eski bir köy olan (K) Mahallesi, 2022 yılında 5216 Ek m. 3 uyarınca "kırsal mahalle" ilan edilmiştir. Bu arada (K) Mahallesinde ikamet eden ve sonradan büyükşehir merkezine taşınıp tekrar köye dönen bir vatandaş, mahalle muhtarlık seçiminde aday olmak istemektedir. Mahallede 3 ay önce ikamet kaydını yenilemiştir.\n\n2972 sayılı Kanun m. 30–31 ve 5216 Ek m. 3 çerçevesinde bu vatandaşın muhtar adaylığı ve mahalle organları hakkında hangisi doğrudur?',
        [
          'Kırsal mahallelerde 6 ay oturma şartı aranmaz, 1 ay yeterlidir.',
          'Kırsal mahallede köy muhtarlığı seçimi yapıldığı için ihtiyar meclisi nüfusa göre 12 kişi olabilir.',
          'Kırsal mahalle de hukuken büyükşehir ilçe belediyesine bağlı bir mahalle statüsünde olduğundan 2972 m. 31 uyarınca **en az 6 aydan beri o mahallede oturmak** şartı aynen geçerlidir (3 aylık ikameti olan kişi m. 31 şartını taşımaz) ve mahalle ihtiyar heyeti nüfustan bağımsız sabit **8 üyeden (4 asıl, 4 yedek)** oluşur.',
          'Kırsal mahalle muhtarı ilçe belediye başkanınca atanır.',
          'Kırsal mahallede adaylık için mutlaka üniversite mezunu olmak gerekir.'
        ],
        2,
        '5216 Ek m. 3 kapsamındaki "kırsal mahalle" statüsü yalnızca mali (vergi, harç, su indirimi) ve imar kolaylıkları (3194 m. 27) getirir; idari ve seçim hukuku bakımından birim hâlen **mahalledir**. Dolayısıyla 2972 m. 30 gereğince sabit 8 üyeli (4 asıl, 4 yedek) ihtiyar heyeti seçilir ve m. 31 gereği muhtar adaylığı için en az 6 ay o mahallede oturma şartı aranır.',
        '2972 s. K. m. 30–31; 5216 s. K. Ek m. 3'
      ),
      q(
        20,
        9,
        'İleri',
        'Olay: 6360 sayılı Kanun sonrasında büyükşehir belediyesi bulunan (D) ilinde belediye meclisi üyelikleri ve büyükşehir belediye meclisine katılım hesaplanmaktadır. İlde toplam 8 ilçe bulunmaktadır; bu ilçelerden 5’i kırsal olup her birinin meclis üye tam sayısı **9** (en küçük kademe), diğer 3 büyük ilçenin meclis üye tam sayıları ise sırasıyla **37**, **31** ve **25**’tir.\n\n2972 sayılı Kanun m. 6 ve 5216 sayılı Kanun m. 12 uyarınca (D) Büyükşehir Belediye Meclisinin toplam **doğal + ilçe meclisinden gelen** üye sayısı (BŞB Başkanı dâhil) kaçtır?',
        [
          '23 üye',
          '32 üye (5 kırsal ilçeden 9/5=1’er -> 5; büyük ilçelerden 37/5=7 + 31/5=6 + 25/5=5 -> 18; toplam 23 meclis üyesi + 8 ilçe belediye başkanı + 1 BŞB başkanı = 32 üye)',
          '31 üye',
          '24 üye',
          '34 üye'
        ],
        1,
        '2972 m. 6’ya göre her ilçeden meclis üye tam sayısının beşte biri (kesirler atılır) BŞB meclisine katılır: 5 ilçeden 9/5 = 1’er üye (5), 37/5 = 7, 31/5 = 6, 25/5 = 5 olmak üzere ilçe meclislerinden **23 üye** gelir. 5216 m. 12 uyarınca 8 ilçe belediye başkanı (8) ve 1 büyükşehir belediye başkanı (1) da doğal üye/başkandır. Genel toplam = 23 + 8 + 1 = **32 üye**.',
        '2972 s. K. m. 6; 5216 s. K. m. 12'
      ),
      q(
        20,
        10,
        'İleri',
        'Olay: (R) Büyükşehir Belediyesinde büyükşehir belediye başkanı istifa ederek milletvekili adayı olmuştur. Mahalli idareler genel seçimlerine ise henüz 2 yıl 2 ay vardır.\n\n5216 sayılı Kanun m. 17–18, 5393 sayılı Kanun m. 45 ve 2972 sayılı Kanun m. 29 birlikte değerlendirildiğinde boşalan büyükşehir belediye başkanlığı nasıl doldurulur?',
        [
          '2972 m. 29 uyarınca takip eden ilk Haziran ayının ilk Pazar günü halkoyuyla ara seçim yapılır.',
          '60 gün içinde tüm ilde büyükşehir başkanlığı seçimi yenilenir.',
          'Vali görev süresinin sonuna kadar büyükşehir belediye başkanlığına vekâlet eder.',
          'Halk oyuyla ara seçim yapılmaz; Vali’nin (10 gün içinde) çağrısı üzerine toplanan **Büyükşehir Belediye Meclisi** kendi üyeleri arasından (yani ilçe başkanları dâhil BŞB meclisi üyelerinden) gizli oyla yeni büyükşehir belediye başkanını seçer.',
          'En yüksek oyu almış merkez ilçe belediye başkanı doğrudan BŞB başkanı olur.'
        ],
        3,
        '5216 sayılı Kanun m. 28’in atfı ile uygulanan 5393 sayılı Kanun m. 45 uyarınca büyükşehir belediye başkanlığının boşalması hâlinde (terör suçları kaynaklı uzaklaştırma/kayyım istisnası hariç) halk tarafından ara seçim yapılmaz; Valinin çağrısıyla 10 gün içinde toplanan **büyükşehir belediye meclisi** kendi üyeleri arasından gizli oyla yeni büyükşehir belediye başkanını seçer.',
        '5216 s. K. m. 17, 28; 5393 s. K. m. 45'
      ),
      q(
        20,
        11,
        'İleri',
        'Olay: Büyükşehir statüsündeki 30 il ile büyükşehir olmayan 51 il arasındaki mali, idari ve seçimsel farkları özetleyen bir Kaymakam adayı aşağıdaki beş cümleyi kurmuştur. Bunlardan **hangisi YANLIŞTIR**?',
        [
          '30 büyükşehir ilinde il özel idaresi ve köy tüzel kişilikleri kaldırılmıştır; 51 ilde ise il özel idaresi ve köyler vardır.',
          '30 büyükşehir ilinde Valilik bünyesinde ayrı tüzel kişiliği olmayan YİKOB kurulmuştur; 51 ilde YİKOB yoktur.',
          '30 büyükşehir ilinde 2863 sayılı Kanunun %10 kültür varlıkları katkı payı YİKOB özel hesabına yatırılırken, 51 ilde il özel idaresine yatırılır.',
          '30 büyükşehir ilinde belediyelerin bütçeleri ile kesin hesapları Sayıştay yerine YİKOB tarafından denetlenir ve onaylanır.',
          '30 büyükşehir ilinde Köylere Hizmet Götürme Birlikleri kaldırılmışken, 51 ilde köylerin altyapısı için bu birlikler görev yapmaya devam etmektedir.'
        ],
        3,
        '6360 sonrasında 30 büyükşehir ilindeki büyükşehir belediyeleri ile ilçe belediyelerinin mali denetimi de tıpkı diğer belediyeler gibi **Sayıştay** tarafından (dış denetim) ve meclis denetim komisyonu ile iç denetim birimlerince yapılır; YİKOB’un belediye bütçelerini onaylama veya denetleme yetkisi yoktur!',
        '6360 s. K. m. 1, 28–34; 5393 s. K. m. 54–55; 6085 s. K.'
      ),
      q(
        20,
        12,
        'İleri',
        'Olay: (K) ilinin 6360 sayılı Kanun m. 1/4 uyarınca belde belediyesi statüsü kaldırılıp köye dönüştürülen bir yerleşimi (büyükşehir olmayan bir ilde bulunmaktadır), 5 yıl sonra kendi çevresindeki köylerle birleşerek nüfusunu 5.600’e çıkarmış ve **yeniden belediye kurulması** için başvuruda bulunmak istemektedir.\n\n5393 sayılı Kanun m. 4 uyarınca büyükşehir olmayan 51 ilde meskûn saha/köy birleşmesiyle yeniden belediye kurulabilmesinin şartı ve yetkili kararı nedir?',
        [
          '6360 ile köye düşen yerleşim bir daha asla belediye olamaz.',
          '5393 m. 4 uyarınca bir veya birden fazla köyün/yerleşimin **nüfusunun 5.000 ve üzerinde** olması (meskûn sahaların merkezden en fazla 5.000 m mesafede birleşmesi, il/ilçe merkezine uzaklık ve coğrafi/ekonomik şartların oluşması + halk oylaması/il genel meclisi görüşü vb. süreçlerin tamamlanması) ve **Cumhurbaşkanı kararıyla** (önceki müşterek kararname) onaylanması gerekir (ancak kanuni özel kısıtlar veya içme suyu havzası engeli bulunmamalıdır).',
          'Nüfus 2.000’i geçer geçmez il genel meclisi kararıyla belediye kurulur.',
          'Vali kararıyla doğrudan belediye kurulabilir.',
          'Yalnızca TBMM’nin özel kanunuyla köy belediye yapılabilir (5393 m. 4 işlemez).'
        ],
        1,
        '5393 sayılı Kanun m. 4’e göre yeni belediye kurulabilmesi (ilçe merkezleri hariç) **5.000 ve üzeri nüfus** koşuluna bağlıdır; ayrıca köylerin/kısımların birleşerek belediye kurmasında yerleşim merkezlerinin meskûn sahaları arası mesafe, il genel meclisi görüşü, halk oylaması/valilik incelemesi sonrasında **Cumhurbaşkanı kararı** (703 s. KHK öncesi müşterek kararname) gerekir. (Not: İlçe kurulması 5442 m. 2 gereği kanunla, 5393 m. 4 belde belediyesi kurulması ise Cumhurbaşkanı kararıyla olur.)',
        '5393 s. K. m. 4; 6360 s. K. m. 1/4, 14'
      ),
      q(
        20,
        13,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 29 ve 5216 m. 7 çerçevesinde bir büyükşehir belediyesinin **uluslararası kuruluşlara üye olması**, **kardeş şehir ilişkisi kurması** veya **yurt dışında proje/yardım yapması** için gereken yasal izin prosedürü incelenmektedir.\n\n5393 sayılı Kanunun 74. maddesi (ve 5216 m. 28 yollaması) uyarınca büyükşehir ve ilçe belediyelerinin yurt dışı ilişkileri ve kardeş şehir anlaşmaları hangi bakanlığın iznine tabidir?',
        [
          'Dışişleri Bakanlığının tek başına iznine',
          'YİKOB ve Valiliğin iznine',
          'Büyükşehir belediyesi izne tabi değildir, doğrudan yapar.',
          'TBMM Dışişleri Komisyonunun iznine',
          'Belediye meclisinin kararına bağlı olarak **Çevre, Şehircilik ve İklim Değişikliği Bakanlığının** (703 s. KHK/CBK öncesi İçişleri Bakanlığının; dış politika/uluslararası anlaşmalarla uyum yönünden Dışişleri görüşü de alınarak ilgili Bakanlık/Cumhurbaşkanlığı düzenlemeleri çerçevesinde **ÇŞİB** izni ile) iznine tabidir.'
        ],
        4,
        '5393 sayılı Kanun m. 74 (5216 m. 28 atfı ile) ve 1 no.lu CBK/703 sayılı KHK uyarlaması uyarınca belediyelerin yurt içi dış ilişkileri, uluslararası teşekküllere üye olması ve kardeş kent ilişkisi kurabilmesi için belediye meclisi kararı üzerine **Çevre, Şehircilik ve İklim Değişikliği Bakanlığının izni** gerekir (eski metinde İçişleri Bakanlığı idi; yerel yönetimler genel müdürlüğü ÇŞİB’e bağlandığı için izin yetkisi ÇŞİB’dedir).',
        '5393 s. K. m. 74; 5216 s. K. m. 28; 703 s. KHK'
      ),
      q(
        20,
        14,
        'İleri',
        'Olay: (T) Büyükşehir Belediyesinde il mülki sınırının tamamını kapsayan bir **acil afet planı** hazırlanırken büyükşehir belediyesi itfaiyesi, ilçe belediyesi zabıtası, SKİ teknik ekipleri ve YİKOB/AFAD birimleri aynı anda sahada görev yapmaktadır. Bu dört kurumun büyükşehirdeki **afet, yangın ve altyapı** koordinasyonundaki hukuki sorumluluğu incelenmektedir.\n\n5216, 5393, 2560 ve 6360 sayılı Kanunlar birlikte ele alındığında büyükşehir ilinde görev ayrımı nasıl işler?',
        [
          'Tüm afet ve yangın müdahalesi sadece ilçe zabıtasına aittir.',
          'YİKOB yalnızca büyükşehir itfaiyesinin maaşlarını öder.',
          'İtfaiye ve acil yardım hizmetleri **Büyükşehir Belediyesinin**, su/kanalizasyon şebeke hasar onarımı **SKİ’nin**, yerel zabıta ve destek hizmeti **ilçe belediyesinin**, merkezi idare afet/acil durum kaynakları ile 112 Acil Çağrı Merkezi koordinasyonu ise **Valilik (AFAD ve YİKOB)** koordinasyonunun kapsamındadır.',
          'AFAD ve YİKOB büyükşehirlerde tamamen kaldırılmıştır.',
          '6360 sonrası ilçe belediyelerinde zabıta teşkilatı kapatılmıştır.'
        ],
        2,
        'Büyükşehir illerinde itfaiye münhasıran **BŞB**’nin (`5216 m. 7/u`), su/kanalizasyon altyapı arızaları **SKİ**’nin (`2560`), ilçe düzen ve zabıta desteği **ilçe belediyesinin** (`5393`), 112 Acil Çağrı ve merkezi idare afet/acil kaynak koordinasyonu ise **Valilik/AFAD/YİKOB** yapısının (`6360 m. 34`) görev alanındadır.',
        '6360 s. K. m. 34; 5216 s. K. m. 7; 2560 s. K.'
      ),
      q(
        20,
        15,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 19–24 ve Ek hükümlerle düzenlenen çeşitli kanun değişiklikleri (442, 5355, 6831, 4342 vb.) çerçevesinde büyükşehir olan bir ilde **köyden mahalleye dönüşen** ve aynı zamanda **orman köyü** niteliğinde bulunan bir mahallenin hak ve yükümlülükleri özetlenmektedir.\n\nBu yerleşim birimi için aşağıdakilerden hangisi **YANLIŞTIR**?',
        [
          'Köy tüzel kişiliği kaldırıldığı için bu yerleşim biriminin sakinleri 442 sayılı Köy Kanunu uyarınca yılda bir kez **imece ve köy salması** ödemeye yasal olarak devam etmek zorundadır.',
          'Orman köylüsü ve kooperatiflerinin 6831 sayılı Orman Kanunundan doğan hak ve menfaatleri (Geçici m. 1/14 gereği) aynen devam eder.',
          'Köy merasından yararlanma hakları (Geçici m. 1/8 ve 4342 s. K.) mahalle halkı lehine korunur.',
          'Belediye sınırları içinde olduğundan ilçe belediyesi meclisi kararı ve BŞB meclisi kararıyla "Kırsal Mahalle" statüsüne (5216 Ek m. 3) alınabilir.',
          'Vatandaşlar seçimlerde köy muhtarı değil mahalle muhtarı ve ilçe/BŞB organları için oy kullanırlar.'
        ],
        0,
        'Köy tüzel kişiliği 6360 m. 1 ile kaldırılıp yerleşim mahalle statüsüne geçirildiği için artık 442 sayılı Köy Kanununun köy tüzel kişiliğine özgü **köy salması** ve **zorunlu imece** yükümlülükleri uygulanamaz! Bunun yerine mahalle sakinleri belediye mevzuatına (2464 ve 5216 Ek m. 3 indirim/muafiyetlerine) tabi olur. Diğer dört ifade tamamen doğrudur.',
        '6360 s. K. m. 1, Geçici m. 1/8, 1/14; 442 s. K.; 5216 s. K. Ek m. 3'
      ),
      q(
        20,
        16,
        'İleri',
        'Olay: 5779 sayılı Kanunun 2. ve 5. maddeleri kapsamında hesaplanan büyükşehir paylarını karşılaştıran bir maliye müfettişi iki ilin verilerini incelemektedir:\n- (X) İli: Büyükşehir belediyesi ilidir. İl sınırında ÖTV (I) hariç genel bütçe vergi tahsilatı **50 milyar TL**’dir.\n- (Y) İli: Büyükşehir **olmayan** ildir. İl sınırında genel bütçe vergi tahsilatı **50 milyar TL**’dir.\n\n5779 sayılı Kanun m. 2 ve m. 5 (6360 sonrası) uyarınca iki ildeki vergi tahsilatının doğrudan o illerin belediyelerine ve il özel idaresine ayrılma mantığı arasındaki en temel fark nedir?',
        [
          'Her iki ilde de il tahsilatının %6’sı doğrudan il belediyesine veya il özel idaresine verilir.',
          '(Y) ilindeki il özel idaresi il tahsilatının %6’sını alır.',
          '(X) ilinde tahsil edilen tutarın **%6’sı** (3 milyar TL) doğrudan büyükşehir belediyesi payına ayrılır (%60’ı doğrudan X BŞB’ye, %40’ı tüm BŞB havuzuna gider) ve ayrıca ilçeleri %4,50 ulusal havuzdan pay alır; buna karşın (Y) ilinde "il tahsilatının %6’sı" diye bir pay yoktur, (Y) ilinin belediyeleri **%1,50** ve il özel idaresi **%0,50** ulusal havuzdan nüfus/gelişmişlik kriterlerine göre pay alır.',
          '(X) ilindeki tahsilatın tamamı sadece ilçe belediyelerine bırakılır.',
          '6360 sonrası 5779 sayılı Kanun tamamen yürürlükten kaldırılmıştır.'
        ],
        2,
        '5779 sayılı Kanun m. 2 ve m. 5 sisteminde büyükşehir illerinde o ilde yapılan vergi tahsilatının **%6**’sı büyükşehir payı olarak ayrılır (%60 doğrudan o ile, %40 BŞB havuzuna); ilçeler ise %4,50 pay alır. Büyükşehir olmayan 51 ilde ise il içi tahsilatından doğrudan %6’lık bir pay alınmaz; o illerdeki belediyeler %1,50’lik ve il özel idareleri %0,50’lik genel ulusal havuzlardan kanuni katsayılarla pay alırlar.',
        '5779 s. K. m. 2, 5; 6360 s. K. m. 25–26'
      ),
      q(
        20,
        17,
        'İleri',
        'Olay: 6360 sayılı Kanun ile 5216 sayılı Kanunun **7. maddesine eklenen veya güncellenen** görevler ışığında, yeni büyükşehir belediyelerinin **ulaşım, kültür, sosyal yardım ve tarım** alanlarındaki yetkileri değerlendirilmektedir. Bir ilçe belediye başkanı, "5216 m. 7’deki görevlerin hiçbirini büyükşehir belediyesi ilçe belediyesine devredemez" iddiasında bulunmuştur.\n\n5216 sayılı Kanun m. 7/2 ve m. 7/son uyarınca büyükşehir belediyesinin kendi görevlerinden bazılarını **ilçe belediyelerine devretmesi veya ortaklaşa yürütmesi** mümkün müdür?',
        [
          'Evet; 5216 m. 7’de düzenlenen belirli büyükşehir görevleri (ör. mezarlıklar/defin hizmetleri, semt spor tesisleri, bazı yol ve temizlik işleri, sosyal/kültürel tesisler vb.) **büyükşehir belediye meclisinin kararıyla ilçe belediyelerine devredilebilir veya birlikte yapılabilir** (ancak 1/5000 nazım plan, itfaiye, toptancı hali, UKOME gibi merkezi koordinasyon görevleri kural olarak BŞB’de kalır).',
          'Hayır, büyükşehir belediyesi görevlerinin hiçbirini ilçe belediyelerine devredemez.',
          'Görev devri yalnız İçişleri Bakanının onayıyla 1 yıllığına yapılabilir.',
          'İlçe belediye meclisi tek taraflı kararla büyükşehirin görevlerine el koyabilir.',
          'Görev devri yalnızca YİKOB’a yapılabilir, ilçe belediyesine yapılamaz.'
        ],
        0,
        '5216 sayılı Kanunun 7. maddesinin ilgili bentlerinde (ör. otopark, mezarlık/defin, park/rekreasyon, kültürel/sosyal tesisler, terminal/mezbaha gibi belirli işletmeler) büyükşehir belediyesinin **meclis kararıyla bu görevleri ilçe belediyelerine devredebileceği veya ortaklaşa yapabileceği** açıkça düzenlenmiştir.',
        '5216 s. K. m. 7'
      ),
      q(
        20,
        18,
        'İleri',
        'Olay: (M) Büyükşehir İlinde 6360 sayılı Kanunun yürürlüğe girmesinden sonra, eski il özel idaresine ait 40 km’lik kırsal bir yolun iyileştirilmesi için **hem büyükşehir belediyesi hem de o ilçenin belediyesi** ayrı ayrı ihale hazırlığına başlamıştır. Durumu öğrenen ilçe kaymakamı koordinasyonsuzluğu ve mükerrer harcamayı önlemek istemektedir.\n\n5216 sayılı Kanun m. 7/g ve m. 27 uyarınca büyükşehir ilindeki cadde/ana yol/bağlantı yollarının hangi belediyeye ait olduğu konusundaki ihtilafı çözme ve yol ağını kesinleştirme yetkisi hangi organdadır?',
        [
          'İlçe kaymakamının tek başına kararına aittir.',
          'YİKOB’un kesin kararına aittir.',
          'Karayolları Bölge Müdürlüğüne aittir.',
          '5216 m. 7/g ve m. 27 uyarınca hangi meydan, bulvar, cadde ve ana yolların büyükşehir belediyesinin sorumluluğunda olduğunun belirlenmesi ile belediyeler arasındaki hizmet uyumsuzluğunun çözümü **büyükşehir belediye meclisinin** yetkisindedir.',
          'Sayıştay tarafından kura ile belirlenir.'
        ],
        3,
        '5216 sayılı Kanun m. 7/1-g gereğince büyükşehir belediyesinin yapım ve bakımından sorumlu olduğu meydan, bulvar, cadde ve ana yollar **büyükşehir belediye meclisince belirlenir**; ayrıca m. 27 uyarınca hizmetlerin yürütülmesinde BŞB ile ilçe belediyeleri arasındaki uyuşmazlıkları giderici ve yönlendirici kararları da büyükşehir belediye meclisi alır.',
        '5216 s. K. m. 7/1-g, 27'
      ),
      q(
        20,
        19,
        'Orta',
        '6360 sayılı Kanun m. 1 ile büyükşehir statüsüne kavuşan 13 ilden ve 6447 sayılı Kanunla eklenen Ordu’dan sonra Türkiye’deki büyükşehir belediyesi sayısı 30’a ulaşmıştır. Buna göre aşağıdaki seçeneklerin hangisinde yer alan **tüm iller** hâlen **il özel idaresi ile köy tüzel kişiliklerinin korunduğu 51 ilden** biridir?',
        [
          'Trabzon, Rize, Artvin',
          'Ordu, Giresun, Tokat',
          'Sivas, Malatya, Elazığ',
          'Muğla, Burdur, Isparta',
          'Zonguldak, Sivas, Afyonkarahisar, Çanakkale, Tokat'
        ],
        4,
        '**Zonguldak, Sivas, Afyonkarahisar, Çanakkale ve Tokat** illerinin hiçbiri büyükşehir değildir; bu beş ilin tamamında il özel idareleri ve köy tüzel kişilikleri varlığını korumaktadır. (Diğer seçeneklerdeki Trabzon, Ordu, Malatya ve Muğla ise büyükşehir belediyesi olan illerdir.)',
        '6360 s. K. m. 1–2; 6447 s. K. m. 1'
      ),
      q(
        20,
        20,
        'İleri',
        '6360 sayılı Kanun ve bu Kanunla değiştirilen 5216, 5393, 5779 ve 3152 sayılı Kanunların oluşturduğu bütünleşik büyükşehir yönetim mimarisi hakkında aşağıdakilerden hangisi **YANLIŞTIR**?',
        [
          '6360 sayılı Kanunla 30 büyükşehir ilinde il özel idaresi ve köyler kaldırılmış, il mülki sınırının tamamında büyükşehir belediyesi, SKİ ve ilçe belediyeleri yetkili kılınmıştır.',
          '6360 sayılı Kanunla kurulan Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB), il genel meclisinin yerine geçen ve belediye meclis üyeleri arasından seçilen 7 üyeli ayrı tüzel kişilikli bir mahalli idaredir.',
          '5216 sayılı Kanun Ek m. 3 uyarınca kırsal mahalle ve kırsal yerleşik alan tespiti, ilgili ilçe belediye meclisinin kararı ve teklifi üzerine büyükşehir belediye meclisinin kararı ile yapılır.',
          '5779 sayılı Kanun uyarınca büyükşehir ilçe belediyelerine ayrılan %4,50’lik vergi payı %90 nüfus ve %10 yüzölçümüne göre dağıtılır ve hesaplanan ilçe payının %30’u büyükşehir belediyesine aktarılır.',
          '6360 sayılı Kanun Geçici m. 1 uyarınca Vali başkanlığındaki Devir, Tasfiye ve Paylaştırma Komisyonunun yaptığı tapu ve devir işlemleri her türlü vergi, resim ve harçtan muaftır.'
        ],
        1,
        'B seçeneği iki büyük kavramsal yanlışı bir arada barındırmaktadır: YİKOB ne ayrı kamu tüzel kişiliğine sahip bir **mahalli idaredir** ne de belediye meclis üyelerinden oluşan bir seçilmiş organı vardır! YİKOB, **tüzel kişiliği bulunmayan, Valiye bağlı bir merkezi idare taşra birimidir**. Diğer dört şık tamamen doğrudur.',
        '6360 s. K. m. 1, 25–26, 34, Geçici m. 1; 5216 s. K. Ek m. 3'
      )
    ]
  }
];
