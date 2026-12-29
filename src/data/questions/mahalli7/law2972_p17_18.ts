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
) => qMahalliLaw('2972', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_2972_P17_18: AnayasaTestPack[] = [
  {
    id: 'kanun-2972-test-17',
    testNumber: 17,
    title: 'Test 17 · Köy ve Mahalle Muhtarlıkları ile İhtiyar Meclisi ve Heyeti Seçimleri',
    articleRange: 'm. 30–33',
    focusSummary:
      'Köylerde nüfusa göre ihtiyar meclisi üye sayısı (8, 10, 12) ve mahallelerde sabit üye sayısı (8), muhtarlık ve ihtiyar heyeti seçilme şartları (18 yaş, 6 ay ikamet, okuryazarlık), siyasi parti yasağı, adaylık başvurusunun olmaması, oy pusulası ve boşalma hâlinde Haziran seçimi.',
    durationMinutes: 25,
    questions: [
      q(
        17,
        1,
        'İleri',
        'Olay: (K) iline bağlı iki yerleşim biriminde mahalli idareler genel seçimi yapılacaktır:\n(I) Son genel nüfus sayımına göre nüfusu 1.850 olan (A) köyü,\n(II) Büyükşehir statüsündeki başka bir ilde nüfusu 42.000 olan (B) mahallesi.\n\n2972 sayılı Kanun m. 30 uyarınca (A) köyünün ihtiyar meclisi ile (B) mahallesinin ihtiyar heyetine seçilecek asıl ve yedek üye sayıları sırasıyla kaçtır?',
        [
          '(A) köyüne 5 asıl ve 5 yedek olmak üzere toplam 10 üye; (B) mahallesine ise nüfusuna bakılmaksızın 4 asıl ve 4 yedek olmak üzere toplam 8 üye seçilir.',
          '(A) köyüne 4 asıl ve 4 yedek (8 üye); (B) mahallesine 6 asıl ve 6 yedek (12 üye) seçilir.',
          'Her iki yerleşim yerine de nüfus 1.000’i aştığı için 6 asıl ve 6 yedek (12 üye) seçilir.',
          '(B) mahallesinin nüfusu 20.000’i aştığı için belediye meclisi gibi 15 asıl üye seçilir.',
          '(A) köyüne 10 asıl ve 10 yedek; (B) mahallesine 4 asıl ve 4 yedek üye seçilir.'
        ],
        0,
        '2972 sayılı Kanun m. 30’a göre köy ihtiyar meclisine son genel nüfus sayımına göre nüfusu 1.000’e kadar olan köylerde 8 (4 asıl, 4 yedek), 1.001’den 2.000’e kadar olan köylerde 10 (5 asıl, 5 yedek), 2.000’den fazla olan köylerde 12 (6 asıl, 6 yedek) üye seçilir. Mahalle ihtiyar heyetlerine ise nüfusa bakılmaksızın her zaman 8 üye (4 asıl, 4 yedek) seçilir.',
        '2972 s. K. m. 30'
      ),
      q(
        17,
        2,
        'İleri',
        'Olay: Büyükşehir olmayan bir ilin (T) ilçesine bağlı (M) köyünde ikamet eden (Z), köy muhtarlığı seçimlerinde aday olmayı istemektedir. (Z), 22 yaşındadır, 9 aydır kesintisiz (M) köyünde ikamet etmektedir; ancak ilkokul diploması bulunmamakta olup yalnızca Türkçe okuryazardır.\n\n2972 sayılı Kanun m. 31 uyarınca (Z)’nin muhtarlığa seçilme yeterliliği hakkında hangisi doğrudur?',
        [
          '25 yaşını doldurmadığı için muhtar seçilemez.',
          'En az ilkokul mezunu olma şartını taşımadığı için muhtarlığa seçilemez.',
          '18 yaşını doldurmuş, en az 6 aydır köyde oturmakta ve Türkçe okuryazar olduğundan (muhtarlıkta ilkokul diploması şartı aranmadığından) muhtar seçilebilir.',
          'Köyde en az 1 yıl kesintisiz ikamet etmediği için seçilme yeterliliği yoktur.',
          'İlkokul mezunu olmayanlar muhtar olamaz; ancak ihtiyar meclisi yedek üyesi seçilebilir.'
        ],
        2,
        '2972 sayılı Kanun m. 31’e göre köy ve mahalle muhtarlığı ile ihtiyar meclisi/heyeti üyeliğine seçilebilmek için en az 6 aydan beri o mahalle veya köyde oturmak, 18 yaşını doldurmuş Türk vatandaşı olmak ve **Türkçe okuryazar olmak** yeterlidir. Belediye meclisi ve il genel meclisinde aranan en az ilkokul mezunu olma şartı muhtarlık seçimlerinde aranmaz.',
        '2972 s. K. m. 31'
      ),
      q(
        17,
        3,
        'İleri',
        'Olay: Bir siyasi partinin ilçe başkanı, ilçedeki tüm mahallelerde kendi partisinin amblemini taşıyan ve "X Partisi Muhtar Adayı" ibaresinin yazılı olduğu oy pusulaları bastırarak sandık kurulu önünde seçmenlere dağıtmıştır.\n\n2972 sayılı Kanun m. 32 uyarınca bu durumun hukuki değerlendirmesi nedir?',
        [
          'Muhtar adayları yalnızca büyükşehir belediyesi sınırları içindeki mahallelerde parti amblemi kullanabilir.',
          'İhtiyar heyeti üyeleri parti listesinden gösterilebilir, yalnız muhtar bağımsız olmalıdır.',
          'Siyasi partiler ilçe seçim kuruluna 1 ay önceden bildirerek muhtar adayı gösterebilir.',
          'Yalnızca muhtarlığın boşalması durumunda yapılan ara seçimlerde parti adaylığı mümkündür.',
          'Köy ve mahalle muhtarlıkları ile ihtiyar meclisi ve heyeti seçimlerinde siyasi partiler aday gösteremez; bu seçimlerde parti amblemi ve sıfatı kullanılamaz.'
        ],
        4,
        '2972 sayılı Kanun m. 32 uyarınca köy muhtarlığı ve köy ihtiyar meclisi üyeliği ile mahalle muhtarlığı ve mahalle ihtiyar heyeti üyeliği seçimlerinde **siyasi partiler aday gösteremez**. Bu seçimler tamamen şahsi adaylık ve parti dışı niteliktedir.',
        '2972 s. K. m. 32'
      ),
      q(
        17,
        4,
        'İleri',
        'Olay: (P) mahallesinde yapılacak muhtarlık seçimi öncesinde mahalle sakinlerinden (A), ilçe seçim kuruluna başvurarak "Resmî Muhtar Adaylığı Tescil Belgesi" verilmesini talep etmiştir. Ayrıca (B)’nin adaylık başvurusu yapmadığı hâlde seçmenlerin oy pusulasına (B)’nin adını yazıp sandığa attıkları görülmüştür.\n\n2972 sayılı Kanun m. 32 uyarınca muhtarlık ve ihtiyar heyeti seçimlerinde adaylık usulü hakkında hangisi doğrudur?',
        [
          'İlçe seçim kuruluna seçimden 30 gün önce adaylık dilekçesi vermeyen hiçbir kişi muhtar seçilemez.',
          'Bu seçimlerde kanuni bir "adaylık başvurusu ve aday listesi kesinleştirme" dönemi yoktur; seçilme yeterliliğini taşıyan herhangi bir kişi seçmenlerin pusulada adını yazmasıyla veya kendi bastırdığı pusulayla aday olup seçilebilir.',
          'Aday olabilmek için en az 50 seçmenin ıslak imzalı teklifi ilçe seçim kuruluna sunulmalıdır.',
          'Muhtarlık için başvuru şarttır, ihtiyar heyeti üyeliği için başvuru şart değildir.',
          'Elle yazılan oy pusulaları muhtarlık seçimlerinde mutlak surette geçersiz sayılır.'
        ],
        1,
        '2972 sayılı Kanun m. 32 uyarınca muhtarlık ve ihtiyar meclisi/heyeti seçimlerinde belediye veya meclis seçimlerindeki gibi ilçe seçim kuruluna resmi adaylık başvurusu ve birleşik oy pusulası usulü bulunmamaktadır. Seçilme yeterliliğine sahip kişilerin isimlerinin yer aldığı basılı veya el yazısı oy pusulaları geçerli kabul edilir.',
        '2972 s. K. m. 32'
      ),
      q(
        17,
        5,
        'Orta',
        '2972 sayılı Kanun m. 30 uyarınca nüfusu 2.400 olan bir köyde seçilecek ihtiyar meclisi üyelerinin toplam sayısı ile asıl-yedek ayrımı aşağıdakilerden hangisidir?',
        [
          'Toplam 8 üye (4 asıl, 4 yedek)',
          'Toplam 10 üye (5 asıl, 5 yedek)',
          'Toplam 14 üye (7 asıl, 7 yedek)',
          'Toplam 12 üye (6 asıl, 6 yedek)',
          'Toplam 16 üye (8 asıl, 8 yedek)'
        ],
        3,
        '2972 sayılı Kanun m. 30 hükmüne göre son genel nüfus sayımı sonuçlarına göre nüfusu **2.000’den fazla** olan köylerde ihtiyar meclisine **12 üye** seçilir ve bunların ilk yarısı (6) asıl, ikinci yarısı (6) yedek üye olur.',
        '2972 s. K. m. 30'
      ),
      q(
        17,
        6,
        'İleri',
        'Olay: (D) köyünde yapılan seçimlerde muhtarlık için iki aday yarışmış, sayım sonucunda (K) ve (L) isimli adayların ikisi de 214’er geçerli oy almıştır. İhtiyar meclisi üyeliği oylamasında ise 10. ve 11. sıradaki adaylar da eşit oy almıştır.\n\n2972 sayılı Kanun m. 32 uyarınca bu eşitlik durumu nasıl çözümlenir?',
        [
          'Yaşı daha büyük olan aday doğrudan muhtar ilan edilir.',
          'İki aday arasında gelecek ay tekrar oylama yapılır.',
          'Sandık kurulu tarafından oyları eşit çıkan muhtar adayları ve ihtiyar meclisi üyeleri arasında **ad çekme (kura)** suretiyle kazanan (ve sıra) belirlenir.',
          'Önceki dönem muhtarı olan adaya öncelik tanınır.',
          'Köydeki kadın seçmen oyları fazla olan aday seçilmiş sayılır.'
        ],
        2,
        '2972 sayılı Kanun m. 32’ye göre köy ve mahalle muhtarlıkları ile ihtiyar meclisi/heyeti üyeliklerinde en çok oy alan aday seçilmiş olur; oyların eşitliği hâlinde (ilçe seçim kurulu/sandık tutanağı aşamasında) ad çekme (kura) usulü uygulanır.',
        '2972 s. K. m. 32'
      ),
      q(
        17,
        7,
        'İleri',
        'Olay: (H) mahallesinde muhtar seçilen (M)’nin seçildikten 1 yıl sonra vefat etmesi üzerine mahalle muhtarlığı boşalmıştır. Mahalli idareler genel seçimlerine 2 yıl 5 ay süre bulunmaktadır. Kaymakam durumu ilçe seçim kuruluna bildirmiştir.\n\n2972 sayılı Kanun m. 33 uyarınca (H) mahallesinde yeni muhtar seçimi ne zaman yapılır ve seçim tarihine kadar muhtarlık görevini kim yürütür?',
        [
          'Bildirimden itibaren 30 gün içinde seçim yapılır; bu sürede belediye başkanı vekil atar.',
          'Genel seçime kadar ara seçim yapılmaz; ihtiyar heyeti kendi aralarından yeni muhtar seçer.',
          'Her yılın Ekim ayının ilk Pazar günü seçim yapılır.',
          'Belediye meclisi üyelerinden biri kaymakamca muhtarlığa atanır.',
          'Boşalmayı takip eden ilk Haziran ayının ilk Pazar günü muhtarlık seçimi yapılır; bu tarihe kadar yeni muhtar seçilinceye kadar mülki amir (kaymakam/vali) tarafından ihtiyar heyeti üyelerinden veya mahalleye uygun bir kişi (4541 s. K. uyarınca) muhtar vekili olarak görevlendirilir.'
        ],
        4,
        '2972 sayılı Kanun m. 33’e göre herhangi bir nedenle boşalan muhtarlıklar için (genel seçimlere 1 yıldan az süre kalmamışsa) durumun mülki amir tarafından ilçe seçim kuruluna bildirilmesi üzerine her yıl **Haziran ayının ilk Pazar günü** seçim yapılır. Yeni muhtar seçilinceye kadar 4541 s. Kanun ve Köy Kanunu hükümlerine göre kaymakam/vali tarafından vekil görevlendirilir.',
        '2972 s. K. m. 33; 4541 s. K.'
      ),
      q(
        17,
        8,
        'İleri',
        'Olay: (N) mahallesi muhtarı 15 Kasım 2028 tarihinde görevinden istifa etmiştir. Bir sonraki olağan mahalli idareler genel seçimleri 31 Mart 2029 tarihinde yapılacaktır.\n\n2972 sayılı Kanun m. 33 uyarınca (N) mahallesinde muhtarlık ara seçimi yapılıp yapılmayacağı konusunda hangisi doğrudur?',
        [
          'Mahalli idareler genel seçimlerine bir yıldan az süre kalmış olduğu için (N) mahallesinde muhtarlık ara seçimi yapılmaz; genel seçime kadar vekâleten yürütülür.',
          'Boşalmadan 45 gün sonra Ocak 2029’da mutlaka muhtarlık seçimi yapılır.',
          'Muhtarlık seçimlerinde 1 yıl istisnası yoktur; yalnız belediye meclisinde vardır.',
          'İhtiyar heyetinin birinci üyesi seçim yapılmaksızın 5 yıllık asıl muhtar olur.',
          'Haziran 2029 beklenir ve genel seçimden ayrı bir günde seçim yapılır.'
        ],
        0,
        '2972 sayılı Kanun m. 33 açıkça mahalli idareler genel seçimlerine **bir yıldan az bir süre kalmışsa** muhtarlık ve ihtiyar heyeti ara seçiminin yapılmayacağını hükme bağlamıştır. Bu durumda olağan genel seçime kadar görev vekâleten yürütülür.',
        '2972 s. K. m. 33'
      ),
      q(
        17,
        9,
        'İleri',
        'Olay: Nüfusu 900 olan (V) köyünde ihtiyar meclisi 4 asıl ve 4 yedek üyeden oluşmaktadır. Görev süresi içinde 4 asıl üyenin tamamı ile 2 yedek üye şehre göç ederek istifa etmiş veya köy ikametini kapatmıştır. Böylece tüm yedekler devreye girdikten sonra ihtiyar meclisinde yalnızca 2 asıl üye kalmıştır (üye tam sayısı 4’ün yarısına/yarısından aşağı düşmüş müdür? Dikkat: üye tam sayısı 4 asıl olup 2 asıl kalmış; sonra 1 üye daha vefat ederek yalnızca 1 üye kalmıştır).\n\n2972 sayılı Kanun m. 33 uyarınca ihtiyar meclisi üye sayısı 4 asıl iken yedekler de geldikten sonra 1 üyeye (yarıdan aşağı) düştüğünde ne yapılır?',
        [
          'Köy muhtarı kalan 1 üye ile birlikte 3 kişiyi köy derneğinden kendisi atar.',
          'Yalnızca boşalan 3 üyelik için köy derneği toplanıp seçim yapar.',
          'Hiçbir seçim yapılmaz, muhtar tek başına ihtiyar meclisi yetkilerini kullanır.',
          'Yedekler getirildikten sonra ihtiyar meclisi üye sayısı tam sayısının (4 asıl) yarısından aşağı düştüğü için, genel seçime 1 yıldan az kalmamışsa Haziran ayının ilk Pazar günü ihtiyar meclisi seçimi yapılır.',
          'Köy tüzel kişiliği il özel idaresine devredilir.'
        ],
        3,
        '2972 sayılı Kanun m. 33’e göre ihtiyar meclisi ve ihtiyar heyetlerinde boşalma hâlinde yedekler sırayla göreve çağrılır; yedekler getirildikten sonra dahi meclis/heyet üye sayısı üye tam sayısının (asıl üye tam sayısının) yarısından aşağı düşerse (ve genel seçime 1 yıldan az kalmamışsa) Haziran ayının ilk Pazar günü yeniden seçim yapılır.',
        '2972 s. K. m. 33'
      ),
      q(
        17,
        10,
        'İleri',
        'Olay: Büyükşehir belediye sınırları içinde yeni bir mahalle (Y Mahallesi) belediye meclisinin kararı ve kaymakam/valinin onayı (5393 m. 9) ile Mayıs ayında kurulmuştur. Mahallenin tüzel kişilik/idari birim olarak kesinleşmesi sonrası ilk muhtar ve ihtiyar heyeti seçimi ne zaman yapılacaktır?\n\n2972 sayılı Kanun m. 33 çerçevesinde yeni kurulan mahalle veya köyde seçim zamanı hakkında hangisi doğrudur?',
        [
          'Yeni kurulan mahallede ilk mahalli idareler genel seçimi beklenir; ara dönemde seçim yapılmaz.',
          'Yeni mahalle veya köy kurulması hâlinde de durumun ilçe seçim kuruluna bildirilmesinden sonra, genel seçimlere 1 yıldan az süre kalmamış olmak şartıyla, takip eden ilk Haziran ayının ilk Pazar günü muhtar ve ihtiyar heyeti seçimi yapılır.',
          'Kuruluş kararının yayımlandığı gün belediye başkanı geçici bir muhtar atar ve 5 yıl görev yapar.',
          'Kuruluş kararından itibaren 15 gün içinde olağanüstü seçim yapılır.',
          'Yeni mahallede yalnız muhtar seçilir, ihtiyar heyeti genel seçime bırakılır.'
        ],
        1,
        '2972 sayılı Kanun m. 33’te "Yeni mahalle veya köy kurulması ya da muhtarlığın boşalması hâlinde" seçimlerin genel seçimlere 1 yıldan az kalmamış olması kaydıyla Haziran ayının ilk Pazar günü yapılacağı açıkça hükme bağlanmıştır. Dolayısıyla yeni kurulan mahalle/köy ilk genel seçimi beklemeden Haziran seçimine gider.',
        '2972 s. K. m. 33; 5393 s. K. m. 9'
      ),
      q(
        17,
        11,
        'İleri',
        'Olay: (C) mahallesinde muhtarlık seçimi oy sayımında, seçmenlerin bir kısmının muhtarlık için birleşik olmayan farklı basılı kâğıtlara elle yalnızca muhtar adayı (K)’nın adını yazdığı, ihtiyar heyeti üyelerini ise boş bıraktığı tespit edilmiştir.\n\n2972 sayılı Kanun m. 32 ve YSK’nın yerleşik muhtarlık seçimi kararları uyarınca bu oy pusulalarının geçerliliği nasıldır?',
        [
          'İhtiyar heyeti yazılı olmayan pusulalar muhtar için de tamamen geçersizdir.',
          'Oy pusulasında yalnızca muhtar adayı yazılı olsa dahi seçmenin iradesi muhtar yönünden açık olduğundan bu oy muhtar adayı (K) için geçerli sayılır (ihtiyar heyeti yönünden oy kullanılmamış kabul edilir).',
          'Elle yazılmış pusulalar muhtarlık seçiminde kesinlikle kabul edilmez.',
          'Bu pusulalar boş oy sayılıp en çok oy alan adayın toplamına bölünür.',
          'Sadece matbaada basılmış resmi sarı zarf ve birleşik pusula geçerlidir.'
        ],
        1,
        '2972 m. 32 ve YSK kararları uyarınca muhtarlık ve ihtiyar heyeti seçimi şahıs esasına dayalı olup pusulada yalnızca muhtar adayı veya yalnızca ihtiyar heyeti yazılmış olsa bile seçmenin iradesi yazılan kısım bakımından tereddütsüz anlaşılıyorsa ilgili kısım için geçerli sayılır.',
        '2972 s. K. m. 32; YSK Kararları'
      ),
      q(
        17,
        12,
        'İleri',
        'Olay: (R) köyünde 12 Ekim tarihinde köy muhtarlığının kesinleşmiş mahkûmiyet nedeniyle boşaldığı kaymakamlıkça ilçe seçim kuruluna bildirilmiştir. Bununla birlikte aynı gün (R) köyünün 3 km ötesindeki (S) köyünde de muhtarlık 4 ay önce istifa nedeniyle boşalmış ve henüz Haziran ayı gelmemiştir. İki köy aynı ilçededir ve genel seçimlere 3 yıl vardır.\n\n2972 sayılı Kanun m. 33’e göre (R) ve (S) köylerindeki muhtarlık seçimlerinin tarihi hakkında hangisi doğrudur?',
        [
          '(S) köyü 4 ay önce boşaldığı için Aralık ayında, (R) köyü ise Mayıs ayında ayrı ayrı seçim yapar.',
          'Her iki köy için de bildirimden itibaren 60. gün seçim yapılır.',
          'İlçe seçim kurulu ikisinden nüfusu büyük olanı öne alır.',
          'Her iki köydeki boşalma da aynı yasama/seçim takvimi içinde olduğundan, her ikisinin muhtarlık seçimi de takip eden Haziran ayının ilk Pazar günü birlikte yapılır.',
          'Aynı ilçede birden fazla köyde boşalma olunca il genel meclisi seçim gününü belirler.'
        ],
        3,
        '2972 sayılı Kanun m. 33 uyarınca ara seçimler farklı tarihlerde dağınık biçimde yapılmaz; yıl içinde boşalan veya yeni kurulan tüm muhtarlık ve ihtiyar meclisleri için (genel seçime 1 yıldan az kalmamışsa) takip eden **Haziran ayının ilk Pazar günü** topluca seçim yapılır.',
        '2972 s. K. m. 33'
      ),
      q(
        17,
        13,
        'İleri',
        'Olay: (E) mahallesinde 658 seçmen bulunmaktadır. Mahalle muhtarlığı seçiminde (A) 150 oy, (B) 140 oy, (C) 130 oy, diğer adaylar toplam 180 oy almıştır. (B) ve (C), muhtar seçilen (A)’nın geçerli oyların %50’sini alamadığını ileri sürerek ikinci tur talep etmiştir.\n\n2972 sayılı Kanun m. 32 uyarınca muhtar ve ihtiyar heyeti seçimlerinde uygulanan seçim sistemi nedir?',
        [
          'Mutlak çoğunluk (%50+1) aranır; sağlanamazsa bir hafta sonra ikinci tur yapılır.',
          '%10 barajlı d’Hondt nispi temsil sistemi uygulanır.',
          'Çoğunluk (basit çoğunluk) usulü uygulanır; geçerli oyların en çoğunu alan aday (A) muhtar, en çok oy alan ilk 4/5/6 kişi asıl ve sonraki 4/5/6 kişi yedek ihtiyar heyeti üyesi seçilir.',
          'Belediye meclisindeki gibi muhtara 2 kontenjan ihtiyar üyesi hakkı tanınır.',
          'Geçerli oyların en az üçte birini (%33,3) almayan aday seçilmiş sayılmaz.'
        ],
        2,
        '2972 sayılı Kanun m. 32 uyarınca köy ve mahalle muhtarlıkları ile ihtiyar meclisi/heyeti seçimlerinde tek dereceli basit (nispi) çoğunluk sistemi uygulanır. Muhtarlıkta en çok oy alan aday seçilirken ihtiyar heyetinde de en çok oy alandan başlanarak asıl ve yedek üyeler sıralanır.',
        '2972 s. K. m. 32'
      ),
      q(
        17,
        14,
        'İleri',
        'Olay: (F) mahallesinde son genel seçimde (X) kişisi muhtarlığa adaylığını açıklamış, ancak seçmen kütüğünün askıya çıkarıldığı tarihten yalnızca 2 ay önce başka bir ilçeden (F) mahallesine ikametini taşımıştır. (X) seçimde en çok oyu alarak muhtar seçilmiştir.\n\n2972 sayılı Kanun m. 31 çerçevesinde (X)’in ikamet süresi şartı bakımından hukuki durumu aşağıdakilerden hangisidir?',
        [
          'Muhtar seçilebilmek için seçim tarihinden önce o köy veya mahallede en az 6 ay oturmuş olma şartı arandığından (X) seçilme yeterliliği şartlarından birini taşımamaktadır.',
          'Aynı ilçe içinde olmasa bile aynı il sınırında 6 ay oturmuş olmak yeterlidir.',
          'Muhtarlık için ikamet şartı 3 aydır; 6 ay şartı yalnızca belediye başkanı içindir.',
          'En çok oyu aldığı için 6 ay ikamet eksikliği seçimle birlikte otomatik olarak ortadan kalkar.',
          'İhtiyar heyetinin oy birliğiyle muafiyet vermesi hâlinde muhtarlığa devam eder.'
        ],
        0,
        '2972 sayılı Kanun m. 31 uyarınca köy ve mahalle muhtarlıkları ile ihtiyar meclisi/heyeti üyeliğine seçilebilmek için **en az altı aydan beri o mahalle veya köyde oturmak** şarttır. (Not: YSK içtihadında 6 aylık ikamet şartı yokluğu, mutlak tam kanunsuzluk sayılan yaş/kısıtlılık gibi süresiz itiraz nedeni değil, kanuni itiraz süreleri içinde incelenen bir şart olmakla birlikte m. 31 bakımından aranan açık kanuni koşuldur).',
        '2972 s. K. m. 31'
      ),
      q(
        17,
        15,
        'Orta',
        '2972 sayılı Kanun m. 32’de öngörülen "Köy ve mahalle muhtarlıkları ile ihtiyar meclisi ve heyeti seçimlerinde aynı kişi hem muhtar hem de ihtiyar heyeti üyesi olarak oy pusulasında yazılırsa ve her ikisinden de en çok oyu alırsa ne olur?" sorusunun YSK içtihatları ve 2972 m. 30–32 çerçevesindeki çözümü nedir?',
        [
          'Her iki sıfatı aynı anda taşıyarak çift maaş ve çift oy hakkı elde eder.',
          'Aynı pusulada iki görevde de adı yazdığı için pusulaların tamamı iptal edilir.',
          'Muhtarlığı reddedip ihtiyar heyeti üyeliğini tercih etmek zorundadır.',
          'Her iki görevi de kaybeder; sonraki adaylara mazbata verilir.',
          'Muhtar aynı zamanda ihtiyar meclisi/heyetinin doğal başkanı olduğundan en çok oyu alarak muhtar seçilen kişinin ihtiyar meclisi/heyeti üyeliği kendiliğinden düşer ve sıradaki bir sonraki kişi asıl üyeliğe yükselir.'
        ],
        4,
        'Köy Kanunu ve 4541 sayılı Kanun ile 2972 m. 30–32 çerçevesindeki YSK kararlarına göre muhtar zaten ihtiyar meclisinin/heyetinin başkanıdır; aynı kişinin hem muhtar hem ihtiyar üyesi olması mümkün değildir. Dolayısıyla muhtar seçilen kişi o sıfatı alır, ihtiyar heyetindeki sıralamadan çıkarılarak sıradaki üye asıl olarak kaydırılır.',
        '2972 s. K. m. 30–32; YSK Kararı'
      ),
      q(
        17,
        16,
        'İleri',
        'Olay: 5393 sayılı Kanun m. 9 uyarınca (A) köyünün tüzel kişiliği kaldırılarak komşu (B) belediyesine mahalle olarak katılması kararlaştırılmış ve katılma kesinleşmiştir. Bir sonraki genel seçimde (A) yerleşim birimi artık belediye mahallesi statüsüyle seçime katılacaktır. Önceki dönemde köy iken nüfusu 2.500 olan bu birimde 12 ihtiyar üyesi bulunmaktaydı.\n\n2972 sayılı Kanun m. 30’a göre mahalle statüsüne geçtikten sonraki genel seçimde bu birime seçilecek ihtiyar heyeti üye sayısı kaç olacaktır?',
        [
          'Nüfus 2.000’in üstünde kalmaya devam ettiği için 12 üye (6 asıl, 6 yedek) seçilmeye devam eder.',
          'Belediye mahallesi olduğu için nüfusa göre 15 üyeye çıkarılır.',
          'Büyükşehir olmayan illerde mahallelerde 10 üye seçilir.',
          'Mahalle statüsüne geçtiği için artık nüfusa bakılmaksızın sabit 8 üye (4 asıl, 4 yedek) seçilir.',
          'Belediye meclisi üyeleri aynı zamanda mahallenin ihtiyar heyetini oluşturur.'
        ],
        3,
        '2972 sayılı Kanun m. 30’da 8–10–12 şeklindeki kademeli nüfus hesabı yalnızca **köy ihtiyar meclisi** için öngörülmüştür; **mahalle ihtiyar heyetlerinde** ise nüfusu ne olursa olsun her mahallede **4 asıl ve 4 yedek olmak üzere toplam 8 üye** seçilir.',
        '2972 s. K. m. 30'
      ),
      q(
        17,
        17,
        'İleri',
        'Olay: (K) köyünde köy korucusu olarak görev yapan (T), görevinden ayrılmadan köy muhtarlığı seçimlerinde aday olmuştur.\n\n2972 sayılı Kanun m. 17 ve m. 31 ile YSK uygulamaları çerçevesinde köyde/mahallede muhtar ve ihtiyar heyeti adaylığı bakımından 17. maddedeki memur ve kamu görevlilerinin 1 ay önce istifa etme zorunluluğu hakkında hangisi doğrudur?',
        [
          'Köy veya mahalle muhtarlıklarına aday olacak tüm kamu görevlileri mutlaka 1 yıl önce istifa etmelidir.',
          '2972 sayılı Kanun m. 31 uyarınca muhtarlık ve ihtiyar heyeti seçimlerinde resmi adaylık süreci olmadığı gibi muhtar/ihtiyar üyesi seçilmek isteyen memur ve kamu görevlileri (özel yasak bulunan yargı/asker hariç veya 657 m. 125/ek görev yasağı saklı kalmak üzere) seçim öncesi 2972 m. 17’deki zorunlu istifa kuralına tabi tutulmaz; ancak seçilirlerse görevden çekilme/bağdaşmazlık kuralları işler.',
          'Yalnızca muhtarlar 2972 m. 17 kapsamında istifa etmelidir, ihtiyar heyeti etmez.',
          'Köy korucuları 2972 m. 9 gereği hiçbir mahalli seçimde oy bile kullanamaz.',
          'Muhtarlıkta istifa zorunluluğu yalnız büyükşehir belediyelerindeki mahallelerde geçerlidir.'
        ],
        1,
        'YSK’nın yerleşik içtihadına ve 2972 m. 17 ile m. 31’in sistematiğine göre 17. maddedeki "seçimden 1 ay önce görevden ayrılma" şartı belediye başkanı, belediye meclisi ve il genel meclisi adayları için düzenlenmiştir; adaylık başvurusunun dahi bulunmadığı muhtar ve ihtiyar heyeti seçimlerinde 17. maddedeki ön istifa şartı aranmaz (seçilmeleri hâlinde memuriyetle bağdaşmazlık hükümleri ayrıca uygulanır).',
        '2972 s. K. m. 17, 31; YSK İçtihadı'
      ),
      q(
        17,
        18,
        'İleri',
        'Olay: (M) mahallesinde yapılan seçimde seçilen muhtar (A) hakkında, rakibi (B), seçim tutanaklarının düzenlenmesinden 4 gün sonra "seçilen muhtar (A)’nın Türkçe okuryazar olmadığı" gerekçesiyle YSK’ya başvurmuştur. İlçe seçim kurulu başlangıçta süre geçtiği gerekçesiyle konuyu incelememiştir.\n\n2972 sayılı Kanun m. 31 ve 298 sayılı Kanun m. 130 uyarınca okuryazarlık şartının eksikliği itiraz süresi bakımından nasıl değerlendirilir?',
        [
          'Süre 2 gün olduğu için başvuru kesinlikle reddedilir ve okuryazar olmasa bile görevde kalır.',
          'Muhtarlık seçimlerinde YSK’ya başvurulamaz; son merci ilçe seçim kuruludur.',
          'Okuryazarlık şartı sadece adaylık döneminde ileri sürülebilir.',
          'Kaymakamlık okul diploması yoksa re’sen görevden alır, YSK karışmaz.',
          'Türkçe okuryazar olmamak 2972 m. 31’de öngörülen mutlak bir seçilme yeterliliği eksikliği olduğundan süreye bağlı olmaksızın **tam kanunsuzluk** kapsamında YSK tarafından her aşamada incelenir ve tespiti hâlinde mazbatası iptal edilir.'
        ],
        4,
        'YSK içtihatlarına göre yaş küçüklüğü, Türk vatandaşı olmama, kısıtlılık, yasaklı mahkûmiyet ve muhtarlıkta **okuryazar olmama** gibi mutlak seçilme yeterliliği yoklukları "tam kanunsuzluk" teşkil eder. Tam kanunsuzluk iddiaları olağan itiraz sürelerine tabi olmaksızın seçimden sonra dahi YSK tarafından incelenip mazbata iptaline karar verilebilir.',
        '2972 s. K. m. 31; 298 s. K. m. 130; YSK İçtihadı'
      ),
      q(
        17,
        19,
        'İleri',
        'Olay: (S) köyü muhtarı göreve başladıktan 6 ay sonra 442 sayılı Köy Kanunu m. 41 kapsamında köy işlerini görmediği gerekçesiyle ilçe idare kurulunca görevden uzaklaştırılmıştır/görevine son verilmiştir.\n\n2972 sayılı Kanun m. 33 ile 442 sayılı Köy Kanunu birlikte değerlendirildiğinde bu işlem sonrasında (S) köyünde yeni muhtar seçimi ne zaman yapılır?',
        [
          'Görevden alma kararının kesinleşip mülki amirce ilçe seçim kuruluna bildirilmesini izleyen ilk Haziran ayının ilk Pazar günü (genel seçime 1 yıldan az kalmamışsa) yeni muhtar seçilir.',
          'İlçe idare kurulu yeni muhtarı doğrudan 5 yıllığına atar; seçim yapılmaz.',
          'Köy derneği toplanarak 7 gün içinde kendi arasında yeni muhtar seçer.',
          'Sadece belediye sınırındaki köylerde seçim yapılır; diğerlerinde vali atar.',
          'Muhtarlık seçimi görevden almalarda Haziran beklenmeden 15 gün içinde yapılır.'
        ],
        0,
        'Muhtarlığın ölüm, istifa, mazbata iptali veya 442 sayılı Kanun/5393/ilçe idare kurulu kararıyla boşalması hallerinin tamamında 2972 sayılı Kanun m. 33 devreye girer: Durumun mahallin en büyük mülki amirince ilçe seçim kuruluna bildirilmesi üzerine genel seçime 1 yıldan az süre kalmamışsa takip eden Haziran ayının ilk Pazar günü seçim yapılır.',
        '2972 s. K. m. 33; 442 s. K. m. 41'
      ),
      q(
        17,
        20,
        'Orta',
        '2972 sayılı Kanun m. 30–32 uyarınca köy ve mahalle muhtarlık seçimleriyle ilgili olarak aşağıdakilerden hangisi YANLIŞTIR?',
        [
          'Her köy ve her mahalle ayrı birer seçim çevresidir.',
          'Mahalle ihtiyar heyetine nüfusu kaç olursa olsun 4 asıl ve 4 yedek olmak üzere 8 üye seçilir.',
          'Nüfusu 1.500 olan bir köyde muhtarlık seçimiyle birlikte siyasi partiler ihtiyar meclisine aday listesi sunabilir.',
          'Muhtar olabilmek için en az 6 aydan beri o köy veya mahallede oturmak ve 18 yaşını doldurmuş olmak gerekir.',
          'Oy sayımında en çok oy alan aday muhtar seçilmiş olur; eşitlikte ad çekilir.'
        ],
        2,
        '2972 sayılı Kanun m. 32 uyarınca köy ve mahalle muhtarlıkları ile ihtiyar meclisi ve heyeti seçimlerinde **siyasi partiler aday gösteremezler**. Nüfusu 1.001–2.000 arası olan köyde 10 (5 asıl, 5 yedek) ihtiyar üyesi seçilir ve seçim tamamen partisiz yürütülür.',
        '2972 s. K. m. 30–32'
      )
    ]
  },
  {
    id: 'kanun-2972-test-18',
    testNumber: 18,
    title: 'Test 18 · Seçim İtirazları, Seçim Kurulları, Mazbata ve Tam Kanunsuzluk',
    articleRange: 'm. 34–39 & 298 s. K.',
    focusSummary:
      'Sandık kurulu, ilçe seçim kurulu ve il seçim kurulu kararlarına itiraz süreleri (2 gün ve 3 gün), Yüksek Seçim Kurulunun kesin karar yetkisi (Anayasa m. 79), olağanüstü itiraz (7 gün) ile tam kanunsuzluk hâllerinin ayrımı, mazbata iptali ve seçim yargısı – idari yargı sınırı.',
    durationMinutes: 25,
    questions: [
      q(
        18,
        1,
        'İleri',
        'Olay: (A) ilçesi belediye başkanlığı seçiminin oy sayım tutanağına yönelik itirazı değerlendiren ilçe seçim kurulu, itirazı reddeden bir karar vermiştir. İtirazcı siyasi parti ilçe başkanı, bu karara karşı il seçim kuruluna başvurmuş; il seçim kurulu da talebi reddetmiştir.\n\n2972 sayılı Kanun m. 34 ve 298 sayılı Kanun m. 129–130 uyarınca ilçe seçim kurulundan il seçim kuruluna ve il seçim kurulundan Yüksek Seçim Kuruluna yapılacak olağan itiraz süreleri sırasıyla kaç gündür?',
        [
          'İlçe -> İl: 5 gün; İl -> YSK: 7 gün',
          'İlçe -> İl: 1 gün; İl -> YSK: 2 gün',
          'İlçe -> İl: 3 gün; İl -> YSK: 5 gün',
          'İlçe -> İl: kararın tefhim veya tebliğinden itibaren 2 gün; İl -> YSK: kararın tefhim veya tebliğinden itibaren 3 gün (veya seçim takviminde YSK’nın belirlediği kesin saat/süreler)',
          'İlçe -> İl: 7 gün; İl -> YSK: 15 gün'
        ],
        3,
        '298 sayılı Kanun m. 128–130 ve 2972 sayılı Kanun m. 34 yollaması uyarınca olağan itiraz kademelerinde; sandık kurulu kararlarına karşı ilçe seçim kuruluna yapılan itiraz sonrası ilçe seçim kurulu kararlarına karşı **2 gün** içinde il seçim kuruluna, il seçim kurulu kararlarına karşı ise **3 gün** içinde Yüksek Seçim Kuruluna itiraz edilebilir (YSK seçim takviminde saat sınırlaması getirebilir).',
        '2972 s. K. m. 34; 298 s. K. m. 128–130'
      ),
      q(
        18,
        2,
        'İleri',
        'Olay: (K) ili belediye başkanlığı seçiminde seçimin sonuçlarına etki edecek düzeyde mükerrer oy kullanıldığı iddiasıyla bir siyasi parti, il seçim kurulunun mazbata düzenlediği tarihten 5 gün sonra doğrudan Yüksek Seçim Kuruluna olağanüstü itiraz başvurusunda bulunmuştur.\n\n298 sayılı Kanun m. 130 ve 2972 sayılı Kanun çerçevesinde olağanüstü itiraz yolu ve süresi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'YSK’ya doğrudan başvurulamaz; önce ilçe ve il seçim kurulları tüketilmelidir.',
          'Seçimin neticesine müessir (sonucu etkileyecek) olaylar sebebiyle il seçim kurulu tutanaklarının düzenlenmesinden sonraki 7 gün içinde doğrudan Yüksek Seçim Kuruluna olağanüstü itiraz yapılabilir; dolayısıyla 5. günde yapılan başvuru süresindedir.',
          'Olağanüstü itiraz süresi 24 saatle sınırlıdır.',
          'Olağanüstü itiraz yalnızca Cumhurbaşkanlığı ve milletvekili seçimlerinde vardır, mahalli seçimlerde yoktur.',
          'Başvuru YSK’ya değil Danıştaya yapılır.'
        ],
        1,
        '298 sayılı Kanun m. 130/2 uyarınca, seçimin neticesine müessir (etki eden) olaylar veya yolsuzluklar sebebiyle yapılan itirazlarda, tutanakların düzenlenmesinden sonraki **7 gün içinde** alt kurullara itiraz edilip edilmediğine bakılmaksızın doğrudan **Yüksek Seçim Kuruluna** olağanüstü itirazda bulunulabilir.',
        '2972 s. K. m. 34; 298 s. K. m. 130'
      ),
      q(
        18,
        3,
        'İleri',
        'Olay: (B) ilçesi belediye başkanı seçilen (Z)’nin, seçimlerden 3 yıl önce işlediği rüşvet suçundan aldığı mahkûmiyetin seçim günü itibarıyla kesinleşmiş ve infaz edilmemiş olduğu (TCK m. 53 / 2839 m. 11 kapsamında seçilme yeterliliği engeli bulunduğu) seçimlerden 1 yıl sonra ortaya çıkmıştır. Rakibi (R), itiraz sürelerinin çoktan geçtiğini bilmesine rağmen YSK’ya başvurmuştur.\n\nYSK’nın yerleşik "tam kanunsuzluk" içtihadı açısından bu başvurunun sonucu ne olur?',
        [
          'Olağan (2–3 gün) ve olağanüstü (7 gün) itiraz süreleri geçtiği için başvuru süre aşımından reddedilir.',
          'Konu artık seçim hukukunun değil, yalnızca Adalet Bakanlığının yetki alanına girer.',
          'Mahkûmiyet seçimden önce olduğundan Danıştayda iptal davası açılması gerekir.',
          'Başkan (Z)’nin görevden alınması için ilçe belediye meclisinin 2/3 çoğunlukla karar alması şarttır.',
          'Seçilme yeterliliğini ortadan kaldıran kesinleşmiş yasaklı mahkûmiyet "tam kanunsuzluk" hâli oluşturduğundan süreye tabi olmaksızın YSK tarafından incelenir ve (Z)’nin mazbatası iptal edilir.'
        ],
        4,
        'YSK’nın Anayasa m. 79 ve 298 s. Kanun m. 130/son’dan türettiği yerleşik "tam kanunsuzluk" içtihadına göre; seçilen kişinin seçilme yeterliliği şartlarından (TC vatandaşı olma, yaş, öğrenim, kısıtlılık, yasaklı mahkûmiyet vb.) yoksun olması tam kanunsuzluktur ve hiçbir hak düşürücü süreye tabi olmaksızın seçimden sonra dahi YSK tarafından incelenip mazbata iptal edilebilir.',
        'Anayasa m. 79; 298 s. K. m. 130; YSK Tam Kanunsuzluk İçtihadı'
      ),
      q(
        18,
        4,
        'İleri',
        'Olay: (M) ilçesi belediye meclisi üyeliğine seçilen (T) hakkında seçimden 8 ay sonra iki ayrı iddia ile YSK’ya tam kanunsuzluk başvurusu yapılmıştır:\n(I) İddia: (T), devlet memuru iken 2972 m. 17 uyarınca seçimden 1 ay önce istifa etmeyip seçimden 10 gün önce istifa etmiştir.\n(II) İddia: (T), 2972 m. 9 ve 298 m. 11 kapsamında vesayet altında kısıtlı bir kişidir.\n\nYSK’nın tam kanunsuzluk kavramına ilişkin yerleşik içtihatları uyarınca (I) ve (II) numaralı iddialar nasıl sonuçlanır?',
        [
          '(I) numaralı "süresinde istifa etmeme" iddiası adaylık döneminde itiraz edilmesi gereken bir husus olup tam kanunsuzluk sayılmaz (süresinde itiraz edilmediyse seçim sonrası incelenmez); buna karşın (II) numaralı "kısıtlılık" hâli mutlak seçilme engeli ve tam kanunsuzluk olduğundan süreye bağlı olmaksızın incelenerek mazbata iptaline yol açar.',
          'Her iki iddia da tam kanunsuzluktur ve süreye tabi olmadan mazbata iptalini gerektirir.',
          'Her iki iddia da aday kesinleşmesi aşamasında kaldığı için ikisi de reddedilir.',
          '(I) numaralı iddia tam kanunsuzluk sayılır, (II) numaralı kısıtlılık sayılmaz.',
          'Her iki iddia da YSK tarafından incelenmeyip idare mahkemesine gönderilir.'
        ],
        0,
        'YSK’nın kökleşmiş içtihat ayrımına göre; memurların 2972 m. 17’deki **1 ay önce çekilme süresi** veya muhtarlıkta **6 ay ikamet** gibi hususlar "adaylık şartı/usulü" niteliğinde olup aday listelerinin kesinleşme sürecinde itiraz edilmezse seçim sonrası tam kanunsuzluk sayılmaz. Buna karşın **kısıtlılık, yaş eksikliği, öğrenim şartı yokluğu ve yasaklı mahkûmiyet** mutlak seçilme yeterliliği yokluğu olup her zaman tam kanunsuzluk nedeniyle mazbata iptali sebebidir.',
        '2972 s. K. m. 9, 17; YSK Tam Kanunsuzluk İçtihatları'
      ),
      q(
        18,
        5,
        'İleri',
        'Olay: (P) ilçesi belediye başkanlığı seçimi sonucunda mazbata alan (K)’nın, daha sonra tam kanunsuzluk nedeniyle YSK tarafından mazbatası iptal edilmiştir. Seçimde (K) %42, ikinci sıradaki aday (L) %41, üçüncü sıradaki aday (M) %17 oy almıştır.\n\nYSK seçimi tümden iptal etmeyip yalnızca (K)’nın mazbatasını iptal ettiğinde, (L) mazbatanın kendisine verilmesini talep ederse sonuç ne olur?',
        [
          '(L) en yüksek ikinci oyu aldığı için mazbata doğrudan (L)’ye verilir.',
          'İlk iki sıradaki (L) ve (M) arasında ikinci tur seçim yapılır.',
          'Belediye başkanlığı gibi tek kişilik makamlarda seçilen kişinin seçilme yeterliliği yokluğu nedeniyle mazbatasının iptali hâlinde mazbata ikinci en çok oy alan adaya verilmez; 5393 m. 45 uyarınca makam boşalmış sayılarak belediye meclisi yeni başkanı seçer (veya muhtarlıksa 2972 m. 33 gereği Haziran’da seçim yapılır).',
          'Seçim kurulu seçimi tümden iptal edip 60 gün sonra halk oylamasını tekrarlamak zorundadır.',
          'Meclis başkanı otomatik olarak belediye başkanı olur.'
        ],
        2,
        'YSK içtihatlarına göre tek dereceli çoğunlukla seçilen belediye başkanı veya muhtarın mazbatası, adayın seçilme yeterliliği eksikliği (tam kanunsuzluk) sebebiyle iptal edildiğinde seçimde ikinci olan adaya mazbata **verilmez**. Belediye başkanlığı boşalmış sayılır ve 5393 m. 45’e göre meclis yeni başkanı seçer (muhtarlıksa 2972 m. 33 uyarınca Haziran’da ara seçim yapılır).',
        '2972 s. K. m. 34; 5393 s. K. m. 45; YSK İçtihadı'
      ),
      q(
        18,
        6,
        'Orta',
        'Olay: Yüksek Seçim Kurulu, (S) ilçesindeki belediye başkanlığı seçim sonuçlarına yapılan itiraz üzerine 12 sandığın oylarının yeniden sayılmasına ve tutanağın düzeltilmesine kesin olarak karar vermiştir. Zarar gördüğünü düşünen aday (Y), YSK kararının hukuka aykırı olduğu iddiasıyla Danıştayda iptal davası ve Anayasa Mahkemesine bireysel başvuru yapmıştır.\n\nAnayasa m. 79 ve m. 148 uyarınca bu başvuruların akıbeti nedir?',
        [
          'Danıştay esastan inceleme yaparak YSK kararını iptal edebilir.',
          'Anayasa Mahkemesi bireysel başvuru kapsamında YSK kararlarını denetleyip bozabilir.',
          'Danıştay inceleyemez, ancak bölge idare mahkemesi yürütmeyi durdurma verebilir.',
          'Yalnızca sayım hataları için adli yargı asliye hukuk mahkemesine başvurulabilir.',
          'Anayasa m. 79 gereği Yüksek Seçim Kurulunun kararları kesindir; bu kararlar aleyhine Danıştay dâhil hiçbir idari veya yargısal mercie başvurulamaz ve Anayasa Mahkemesinin yerleşik içtihadına göre YSK kararları bireysel başvuruya da konu edilemez.'
        ],
        4,
        'Anayasa m. 79/2 açıkça "Yüksek Seçim Kurulunun kararları aleyhine başka bir mercie başvurulamaz" hükmünü içerir. Bu nedenle YSK kararlarına karşı Danıştayda iptal davası açılamadığı gibi, Anayasa Mahkemesi de Anayasa m. 79’daki mutlak kesinlik sebebiyle YSK kararlarına karşı yapılan bireysel başvuruları konu bakımından yetkisizlik nedeniyle kabul edilemez bulmaktadır.',
        'Anayasa m. 79; AYM Bireysel Başvuru İçtihadı'
      ),
      q(
        18,
        7,
        'İleri',
        'Olay: (C) ilçesinde bir sandıkta oy verme saat 17.00’de sona erdikten sonra sayım sırasında sandık kurulu başkanı, pusulaların bir bölümünü geçersiz saymıştır. Sandık müşahitlerinden biri, bu geçersiz sayma işlemine sandık kurulu nezdinde derhâl itiraz etmiştir.\n\n298 sayılı Kanun m. 119–128 ve 2972 m. 34 uyarınca sandık kurulu işlem ve kararlarına karşı yapılacak şikâyet/itirazın mercii ve ilçe seçim kuruluna başvuru yolu hakkında hangisi doğrudur?',
        [
          'Sandık kurulunun kararlarına karşı ilçe seçim kuruluna itiraz edilir; sandık başı işlemine tutanağa şerh düşülerek veya belirlenen yasal sürede (en geç ertesi gün veya tutanak düzenleme sürecinde ilçe seçim kuruluna) itiraz edilebilir.',
          'Sandık kurulu kararlarına karşı doğrudan il seçim kuruluna başvurulur.',
          'Sandık kurulunun geçersiz saydığı oylara hiçbir şekilde itiraz edilemez.',
          'İtirazlar ilçe kaymakamlığına yapılır; kaymakam sandık kurulunu toplar.',
          'Müşahitlerin itiraz hakkı yoktur; yalnızca parti il genel başkanları itiraz edebilir.'
        ],
        0,
        '298 sayılı Kanun m. 116–128 uyarınca sandık kurullarının işlemlerine ve kararlarına karşı sandık kuruluna şikâyet edilebileceği gibi, bu kurulun kararlarına karşı **ilçe seçim kuruluna** itiraz edilir. İtirazların sandık tutanağı düzenlenirken veya kanuni kısa takvim içinde ilçe seçim kuruluna sunulması gerekir.',
        '2972 s. K. m. 34; 298 s. K. m. 116–128'
      ),
      q(
        18,
        8,
        'İleri',
        'Olay: (D) ilçesi belediye meclisi üyeliğine seçilen (E), mazbatasını alıp göreve başladıktan 14 ay sonra işlediği bir ihale fesadı suçundan kesinleşmiş hapis cezasına mahkûm olmuştur. Öte yandan, aynı meclisteki diğer üye (F)’nin ise seçim tarihinden önce ilkokul diplomasının sahte olduğu tespit edilmiştir.\n\nGörevdeki meclis üyeleri (E) ve (F)’nin üyeliklerinin sona erdirilmesinde yetkili merciler (idari yargı / Danıştay vs. YSK) arasındaki görev ayrımı nasıldır?',
        [
          'Her iki üyenin üyeliğini de yalnızca ilçe belediye meclisi düşürür.',
          'Her iki üye için de tek yetkili merci Danıştaydır.',
          'Seçim sonrası işlenen suç veya devamsızlık/uyuşmazlık nedeniyle üyeliğin düşmesi 5393 m. 29 veya m. 44–46/Danıştay (idari yargı) veya yetkili organ sürecine tabiyken; (F)’nin seçim öncesindeki sahte diploma nedeniyle öğrenim şartı yokluğu "tam kanunsuzluk" teşkil ettiğinden mazbatasının iptaline YSK karar verir.',
          'Her iki üye için de yalnızca YSK yetkilidir.',
          'Kaymakamlık her iki üyenin de üyeliğini doğrudan idari kararla sona erdirir.'
        ],
        2,
        'Seçim hukuku ile yerel yönetim yargısı arasındaki sınır kritik öneme sahiptir: Adaylık ve seçim tarihindeki **mutlak seçilme yeterliliği eksikliği** (sahte diploma, yaş, kısıtlılık vb.) seçim hukuku kapsamında **YSK**’nın tam kanunsuzluk yetkisine girer. Buna karşın seçildikten sonra meydana gelen devamsızlık, istifa dışı düşme sebepleri veya meclis/organ fesihleri **idari yargı (Danıştay)** ve ilgili yerel yönetim kanunu süreçlerine tabidir.',
        '2972 s. K. m. 9, 34; 5393 s. K. m. 29; YSK İçtihadı'
      ),
      q(
        18,
        9,
        'İleri',
        'Olay: Bir siyasi parti, (G) ilçesinde belediye meclisi aday listesini ilçe seçim kuruluna vermiş; kurul, adaylardan (3). sıradaki kişinin seçilme yaşını doldurmadığı gerekçesiyle listeden çıkarılmasına karar vermiştir. Parti ilçe başkanı bu karara karşı itiraz etmek istemektedir.\n\n2972 sayılı Kanun m. 15–16 ve 298 sayılı Kanun çerçevesinde adaylıklara ve geçici aday listelerine itiraz mercii ve kesinleşme süreci nasıldır?',
        [
          'Parti yalnızca seçim sonuçlandıktan sonra YSK’ya başvurabilir.',
          'Geçici aday listelerinin ilanından itibaren 2 gün içinde ilçe seçim kuruluna (ilçe seçim kurulunun kararına karşı da 2 gün içinde il seçim kuruluna) itiraz edilebilir; il seçim kurulu kararı üzerine YSK süreciyle kesin aday listeleri ilan edilir.',
          'Adaylık reddi kararlarına karşı idare mahkemesinde tam yargı davası açılır.',
          'İtiraz mercii ilçe kaymakamıdır.',
          'Listeden çıkarılan adayın yerine 10 gün içinde bağımsız aday başvurusu yapılır.'
        ],
        1,
        '2972 sayılı Kanun m. 15 ve 16 hükümleri ile 298 s. Kanun çerçevesinde ilçe seçim kurulu tarafından incelenip ilan edilen geçici aday listelerine ve ret kararlarına karşı **2 gün** içinde itiraz edilir; ilçe ve il seçim kurullarınca karara bağlanan itirazlar neticesinde kesin aday listeleri ilan edilir.',
        '2972 s. K. m. 15–16'
      ),
      q(
        18,
        10,
        'İleri',
        'Olay: (H) ilçesinde belediye meclisi seçiminde bir partiden aday olan (V) seçilmiş ve mazbatasını almıştır. Ancak mazbata verilmeden hemen önce il seçim kurulu, seçim günü bir sandık kurulunun görev yaparken yemin etmediğini tespit ederek seçimi iptal etme yoluna gitmiştir.\n\nYSK’nın yerleşik içtihatlarına göre seçimlerdeki usulsüzlüklerin seçimin iptaline yol açabilmesinin temel kriteri nedir?',
        [
          'Sandık başında tespit edilen en küçük şekil eksikliği dahi istisnasız tüm ilçedeki seçimi iptal ettirir.',
          'Yalnızca sandık kurulundaki parti üyelerinin talebi yeterlidir.',
          'Sadece seçim kurulunun başkanı isterse seçimi durdurabilir.',
          'Usulsüzlük iddiasının seçimin sonucuna müessir (oy farkını ve kazananı değiştirebilecek ağırlıkta) olması gerekir; salt sonucun değişmesine etkisi bulunmayan şekli eksiklikler seçimin iptalini gerektirmez.',
          'İptal kararı ancak o ilçedeki seçmenlerin %51’inin imzasıyla alınabilir.'
        ],
        3,
        '298 sayılı Kanun m. 130 ve kökleşmiş YSK içtihatlarına göre "seçim hukukunda sonuca müessiriyet (etkililik)" ilkesi esastır. Seçim sonucunu (örneğin kazanan parti veya adayı ya da milletvekili/meclis üyesi dağılımını) etkileme ihtimali olmayan münferit veya şekli aksaklıklar sebebiyle halkın ortaya çıkan iradesi iptal edilmez.',
        '298 s. K. m. 130; YSK İçtihadı'
      ),
      q(
        18,
        11,
        'İleri',
        'Olay: (Y) ilinin (T) ilçesinde il genel meclisi seçiminde seçmen listesinde kaydı olmayan 14 kişinin sandık kurulu hatasıyla oy kullandığı tespit edilmiş; seçimde birinci ve ikinci partiler arasındaki oy farkı ise 9 oydur.\n\nBu vakada YSK’nın "sonuca müessiriyet" ve 298 s. K. m. 130 yaklaşımı çerçevesinde nasıl bir karar verilmesi beklenir?',
        [
          'Usulsüz kullandırılan oy sayısı (14), birinci ile ikinci arasındaki farktan (9) büyük olduğu için seçimin neticesine müessir kabul edilir ve (yalnız o sandık veya ilçe çevresi itibarıyla) seçimin iptal edilip yenilenmesine karar verilir.',
          'Fark 9 oy olsa da 14 oy doğrudan birinci partiden düşülerek ikinciye mazbata verilir.',
          'Sandık kurulu üyeleri cezalandırılır ancak seçime dokunulmaz.',
          'Bu 14 kişinin hangi partiye oy verdiği kamera kaydı veya sorguyla tespit edilir.',
          'Seçim iptal edilmez, iki parti arasında kura çekilir.'
        ],
        0,
        'Gizli oy ilkesi gereği kimin hangi partiye oy verdiği bilinemeyeceğinden, usulsüz veya kısıtlı kişilere kullandırılan oy sayısı (14), seçimi etkileyen oy farkından (9) fazla ise bu oyların sonucu değiştirme ihtimali doğar. YSK içtihadında bu durum "sonuca müessiriyet" sayılır ve ilgili sandık/seçim çevresinde seçimin yenilenmesine karar verilir.',
        '298 s. K. m. 130; YSK İçtihadı'
      ),
      q(
        18,
        12,
        'İleri',
        'Olay: (Z) ilçesinde yapılan belediye başkanlığı seçiminde seçmenler oy kullanırken bazı sandıklarda seçmen kütüğünde yazılı adresle gerçek ikametin uyuşmadığı ve "hayali/taşıma seçmen" yazıldığı ileri sürülmüş, ancak kütüklerin askı döneminde hiçbir itiraz yapılmamıştır. Seçim bittikten sonra kaybeden parti bu nedenle seçimin iptalini talep etmiştir.\n\n298 sayılı Kanun ve YSK’nın yerleşik kararları uyarınca seçmen kütüklerinin kesinleşmesinden sonra yapılan "seçmen kaydına itiraz" talebi nasıl karşılanır?',
        [
          'Askı dönemi geçse bile seçimden sonra tüm seçmen kayıtları YSK tarafından sil baştan denetlenir.',
          'Seçmen kütüğü iptal edilirse belediye meclisi yeni kütük oluşturur.',
          'Seçmen kütükleri askı süresinde yapılacak itirazların karara bağlanmasıyla kesinleşir; kütükler kesinleştikten ve seçim yapıldıktan sonra kütüğe yazılan seçmenlerin ikametine yönelik itirazlar dinlenmez (özel/örgütlü sahtecilik yargı kararıyla sabit olmadıkça askıdaki kesinleşme geçerlidir).',
          'Yalnızca kaymakamın onayıyla seçimden sonra kütük değişikliği iptal edilir.',
          'Seçmen sayısı 100’ün altındaki mahallelerde askı sonrası itiraz serbesttir.'
        ],
        2,
        '298 sayılı Kanun uyarınca seçmen kütükleri belirli bir takvimde muhtarlıklarda askıya çıkarılır; itirazlar ilçe seçim kurulunca karara bağlanarak **kesinleşir**. Kesinleşmiş kütüğe dayanılarak oy verildikten sonra "ikametgâh uyuşmazlığı" iddiasıyla seçimin iptali istenemez; seçmen kütüğü aşaması artık geride kalmış ve kesinleşmiştir.',
        '298 s. K. m. 38–42, 122–130; YSK İçtihadı'
      ),
      q(
        18,
        13,
        'İleri',
        'Olay: (N) ilçesinde yapılan mahalli idareler seçiminde bağımsız aday olarak belediye meclisi seçimine giren ve kazanan (K)’ya mazbata verilmiştir. 3 ay sonra (K)’nın adaylık döneminde 2972 m. 17 uyarınca memuriyetten çekilmediği değil, seçim günü itibarıyla kesinleşmiş hapis cezası sebebiyle TCK m. 53 hak yoksunluğu içinde olduğu anlaşılmış ve YSK mazbatasını iptal etmiştir.\n\n2972 sayılı Kanun m. 27 ve m. 29 uyarınca bağımsız üye (K)’nın mazbatasının iptali sonrası bu üyelik nasıl doldurulur?',
        [
          'Bağımsız adayın iptal edilen mazbatası, seçimde en çok oy almış bir sonraki siyasi partiye verilir.',
          '60 gün içinde sadece o 1 üyelik için ara seçim yapılır.',
          'Belediye meclisi dışarıdan bir vatandaş seçer.',
          'Bağımsız adayın yedek listesi olmadığından ve meclis üye tam sayısının yarısından aşağı düşülmediğinden o koltuk dönem sonuna kadar boş kalır.',
          'İlçe seçim kurulu (K)’nın akrabalarından birini yedek atar.'
        ],
        3,
        '2972 sayılı Kanun m. 27 uyarınca yedek çağırma yalnız siyasi parti listelerinden seçilen üyeler için mümkündür; bağımsız adayın yedeği bulunmadığından mazbatasının iptali veya istifası hâlinde koltuk boş kalır ve meclis üye tam sayısının yarısından aşağı düşmediği sürece (m. 29) yenileme seçimi yapılmaz.',
        '2972 s. K. m. 27, 29'
      ),
      q(
        18,
        14,
        'İleri',
        'Olay: (P) ilçesi belediye meclisi seçiminde (X) Partisi listesinden seçilen 3. sıradaki asıl üyenin mazbatası, tam kanunsuzluk (18 yaşını doldurmamış olması) nedeniyle YSK tarafından iptal edilmiştir. Bu durumda (X) Partisinin listesinde yeterli sayıda aday ve yedek aday bulunmaktadır.\n\n2972 sayılı Kanun m. 23 ve 27 ile YSK kararları ışığında bir parti listesindeki tek bir üyenin mazbatası tam kanunsuzlukla iptal edilirse sonuç ne olur?',
        [
          'Tüm belediye meclisi seçimi iptal edilir ve sandık tekrar kurulur.',
          '(X) Partisinin kazandığı sandalye sayısı 1 eksilerek diğer partilere aktarılır.',
          'Belediye başkanı o sandalyeyi kendi partisine alır.',
          'Koltuk dönem sonuna kadar kesinlikle boş bırakılır.',
          'Seçim iptal edilmez; yalnızca ehliyetsiz olan 3. sıradaki üyenin mazbatası iptal edilir ve boşalan bu üyeliğe 2972 m. 27 uyarınca (X) Partisinin yedek listesindeki sıradaki aday çağrılarak mazbata verilir.'
        ],
        4,
        'YSK içtihadına göre parti listesindeki bir adayın tam kanunsuzluk nedeniyle seçilemeyeceğinin sonradan anlaşılması hâlinde tüm parti listesi veya seçimin tamamı iptal edilmez. Yalnızca o kişinin mazbatası iptal edilir ve ortaya çıkan boşluk 2972 m. 27 gereğince aynı partinin yedek aday listesindeki sıradaki adayla doldurulur.',
        '2972 s. K. m. 27; YSK İçtihadı'
      ),
      q(
        18,
        15,
        'Orta',
        '2972 sayılı Kanun m. 35 ve 298 sayılı Kanun uyarınca seçim iş ve işlemlerinde seçim kurullarının ve kurullarda görev yapan kamu görevlilerinin görev alanına giren suç ve cezaların uygulanması ile seçim yargılaması hakkında hangisi doğrudur?',
        [
          'Seçim suçları doğrudan Yüksek Seçim Kurulu tarafından hapis cezasına bağlanıp infaz edilir.',
          'Seçim suçları özel ceza hükümlerine tabi olup adli yargı ceza mahkemelerinde kovuşturulur; ancak seçim kurullarının seçim hukukuna ilişkin kararlarına karşı yalnızca üst seçim kurullarına ve son olarak YSK’ya başvurulabilir.',
          'Sandık kurulu başkanlarına karşı yalnızca disiplin cezası verilebilir, ceza davası açılamaz.',
          'Seçim sonuçlarına dair her türlü uyuşmazlık asliye ceza mahkemesinde görülür.',
          'Seçim suçlarında zaman aşımı işlememekte, kovuşturmayı il seçim kurulu yürütmektedir.'
        ],
        1,
        '2972 sayılı Kanun m. 36 yollamasıyla uygulanan 298 sayılı Kanunun seçim suçları bölümü uyarınca oy hileleri, sahtecilik veya görev ihmali gibi seçim suçlarının yargılaması genel ceza mahkemelerinde (adli yargıda) yapılır; buna karşın sandık sonuçları, tutanaklar ve seçim kurulu işlemlerinin iptali seçim kurulları hiyerarşisinde ve nihai olarak Yüksek Seçim Kurulunda karara bağlanır.',
        '2972 s. K. m. 34–36; 298 s. K. m. 133–179'
      ),
      q(
        18,
        16,
        'İleri',
        'Olay: (L) ilçesinde yapılan mahalli idareler seçiminde oy pusulaları üzerindeki parti mühür/evet basımlarının yorumlanmasında sandık kurulu ile ilçe seçim kurulu arasında görüş ayrılığı çıkmıştır. Örneğin seçmen, pusulada (A) Partisinin altındaki "EVET" yerine aynı partinin ambleminin üzerine mührü basmış, ancak mürekkep taşmamıştır.\n\n298 sayılı Kanun m. 101–103 ve YSK ilke kararları çerçevesinde bu oy pusulasının geçerliliği hakkında hangisi doğrudur?',
        [
          'Mühür yalnız "EVET/TERCİH" dairesine basılmadığı için oy mutlak surette geçersiz sayılır.',
          'Bu oy pusulası hem (A) Partisine hem de boş oylara yarı yarıya eklenir.',
          'Mührün (A) Partisine ayrılan dikey/sütun alanı içinde kalması ve başka bir partinin alanına taşmaması koşuluyla seçmenin iradesi tereddütsüz (A) Partisi yönünde olduğundan bu oy **geçerli** sayılır.',
          'Amblemin üzerine mühür basılırsa pusula yırtılarak tutanağa geçirilir.',
          'Bu tür pusulaların geçerliliğine yalnızca Danıştay karar verir.'
        ],
        2,
        '298 sayılı Kanun m. 101–103 ve YSK’nın oy pusulası geçerlilik ilke kararlarına göre; "EVET" veya "TERCİH" mührünün bir siyasi partiye ya da bağımsız adaya ayrılan alanın herhangi bir yerine (örneğin amblem veya ismin üzerine) basılmış olması ve diğer aday/partilerin sınırına taşmaması hâlinde seçmenin tercihi açık olduğu için oy **geçerli** sayılır.',
        '298 s. K. m. 101–103; YSK İlke Kararı'
      ),
      q(
        18,
        17,
        'İleri',
        'Olay: (R) ilçesi belediye başkanlığı seçiminde kazanan adaya ilçe seçim kurulunca mazbatası teslim edilmiştir. Ancak ilçe seçim kurulu 3 gün sonra kendi kararından dönerek re’sen mazbatayı geri almaya ve seçimi iptal etmeye karar vermiştir (ortada yeni bir üst kurul kararı veya itiraz yoktur).\n\n298 sayılı Kanun ve seçim kurullarının görev/yetki sınırları çerçevesinde ilçe seçim kurulunun bu işlemi hakkında hangisi doğrudur?',
        [
          'İlçe seçim kurulu verdiği mazbatayı 7 gün içinde her zaman re’sen geri alabilir.',
          'Mazbata alındıktan sonra yalnız belediye meclisi mazbatayı iptal edebilir.',
          'Mazbatayı geri alma yetkisi kaymakama aittir.',
          'İlçe seçim kurulu seçimi iptal edemez ama belediye başkanının maaşını kesebilir.',
          'İlçe seçim kurulu kesinleştirdiği ve mazbatayı verdiği bir işlemle görevini tamamlamış olduğundan kendiliğinden (re’sen) dönerek kesinleşmiş mazbatayı iptal edemez; bu yetki ancak yasal itiraz veya tam kanunsuzluk incelemesi çerçevesinde üst kurullara (YSK’ya) aittir.'
        ],
        4,
        'Seçim hukuku ilkelerine ve YSK kararlarına göre ilçe seçim kurulu, seçim sonuçlarını tespit edip mazbatayı düzenledikten sonra elini dosyadan çekmiş sayılır; kendiliğinden (re’sen) geri dönerek kesinleştirdiği mazbatayı iptal edemez. Mazbata iptali yalnızca süresindeki itiraz üzerine üst kurullarca veya tam kanunsuzluk yoluyla YSK tarafından yapılabilir.',
        '2972 s. K. m. 34; 298 s. K. m. 129–130; YSK İçtihadı'
      ),
      q(
        18,
        18,
        'İleri',
        'Olay: (T) ilinde seçimlerin güvenliğini ve düzenini sağlamak üzere seçim günü sandık çevresinde görev yapacak kolluk kuvvetlerinin emir ve komutası konusunda, sandık kurulu başkanı ile ilçe emniyet müdürü arasında yetki tartışması yaşanmıştır.\n\n298 sayılı Kanun m. 82–85 uyarınca oy verme günü sandık çevresinde düzeni sağlama ve kolluğa çağrı yapma yetkisi kime aittir?',
        [
          'İlçe emniyet müdürü sandık başkanına danışmadan oy verme odasının içine doğrudan polis yerleştirebilir.',
          'Sandık çevresinde düzeni sağlama yetkisi **sandık kurulu başkanına** (kurul adına) aittir; kolluk kuvvetleri sandık başkanı veya kurul tarafından çağrılmadıkça oy verme yerine giremez, yalnızca çağrı üzerine düzeni sağlayıp dışarı çıkar.',
          'Sandık içindeki düzeni sağlama yetkisi belediye zabıtasına aittir.',
          'Kolluk kuvvetleri sandık başındaki sayımı bizzat yönetir.',
          'Kaymakamlık seçim günü tüm sandık başkanlarını görevden alabilir.'
        ],
        1,
        '298 sayılı Kanun m. 82–85 hükümleri uyarınca seçim sandığı çevresinde asayiş ve düzeni sağlama yetkisi **sandık kurulu başkanına** aittir. Zabıtaya/kolluğa ihtiyaç duyulduğunda başkanın çağrısı üzerine müdahale edilir; çağrı olmadan kolluk kuvvetleri sandık mahalline müdahale edemez.',
        '298 s. K. m. 82–85'
      ),
      q(
        18,
        19,
        'İleri',
        'Olay: (U) ilçesi belediye başkanlığı seçimine itiraz sürecinde il seçim kurulu, ilçe seçim kurulunun kararını kaldırarak yeniden oylama yapılmasına karar vermiştir. İlgili parti 3 gün içinde YSK’ya başvurmuştur. Bu arada mazbata bekleyen aday görevine başlayıp başlayamayacağını sormaktadır.\n\n2972 sayılı Kanun ve 298 sayılı Kanun uyarınca itirazların devamı ve mazbatanın icrası hakkında hangisi doğrudur?',
        [
          'İtiraz edilmiş olması mazbatanın verilmesini ve belediye başkanının göreve başlamasını kesin olarak süresiz durdurur.',
          'İl seçim kurulu kararı üzerine mutlaka 15 gün beklenmesi zorunludur.',
          'Kaymakam itiraz sonuçlanana kadar başkanlığa vekâlet eder.',
          'Kanun veya YSK aksine karar vermedikçe, olağan itiraz süreçleri devam ederken seçim sonuçlarına göre mazbatasını almış olan aday (kesinleşen tutanak veya YSK’nın aksine tedbiri olmadıkça) YSK kesin kararını verinceye kadar görevini yürütür; ancak il seçim kurulu mazbatayı iptal edip yeniden seçim kararı vermişse YSK incelemesi sonucu beklenir.',
          'İtiraz edildiğinde belediye bütçesi Hazineye bloke edilir.'
        ],
        3,
        '298 sayılı Kanun uyarınca tutanakların/mazbataların düzenlenmesinden sonra itiraz edilmesi durumunda, YSK tarafından mazbata iptal edilmedikçe veya yürütme/düzenleme kararı verilmedikçe seçim hukukunda istikrar ilkesi gereği mazbata sahibi görevde kalır; ancak il seçim kurulu yeniden seçim kararı vermişse bu karar YSK denetimi sonucu kesinleştiğinde yeni seçim süreci işler.',
        '2972 s. K. m. 34; 298 s. K. m. 129–134'
      ),
      q(
        18,
        20,
        'Orta',
        '2972 sayılı Kanun m. 36 ve 298 sayılı Kanun çerçevesinde seçim kurullarında (YSK, il ve ilçe seçim kurulları) görev yapan yargıçlar ve memurların hukuki statüsü ile 2972 sayılı Kanunda hüküm bulunmayan hallerde uygulanacak genel kanun aşağıdakilerden hangisidir?',
        [
          '2972 sayılı Kanunda özel hüküm bulunmayan hallerde **298 sayılı Seçimlerin Temel Hükümleri ve Seçmen Kütükleri Hakkında Kanun** hükümleri uygulanır.',
          '2972 sayılı Kanunda hüküm yoksa doğrudan 5393 sayılı Belediye Kanunu uygulanır.',
          'Boşluk hâlinde 6100 sayılı Hukuk Muhakemeleri Kanunu kıyasen uygulanır.',
          'Hüküm bulunmayan konularda İçişleri Bakanlığı genelgesi esas alınır.',
          'Boşluk hâlinde 2839 sayılı Milletvekili Seçimi Kanunu doğrudan uygulanır.'
        ],
        0,
        '2972 sayılı Kanun m. 36 hükmü uyarınca bu Kanunda özel hüküm bulunmayan hallerde seçimlerin yönetimi, kurulların görevleri, oy verme, sayım, döküm, itirazlar ve seçim suçları bakımından **298 sayılı Seçimlerin Temel Hükümleri ve Seçmen Kütükleri Hakkında Kanun** (ve ilgili atıflar) uygulanır.',
        '2972 s. K. m. 36'
      )
    ]
  }
];
