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

export const LAW_2972_P13_14: AnayasaTestPack[] = [
  {
    id: 'kanun-2972-test-13',
    testNumber: 13,
    title: 'Test 13 · Adaylık Süreci, Eksik Tamamlama ve Kamu Görevlilerinin Çekilmesi',
    articleRange: 'm. 11–18',
    focusSummary:
      'Siyasi partilerin aday tespiti ve listelerin ilçe seçim kuruluna verilmesi, kontenjan adaylığı sütunu, listelerdeki eksikliklerin 2 gün içinde tamamlanması, kamu görevlilerinin seçimden 1 ay önce çekilmesi, göreve dönüş istisnaları (yargı/asker vs. memurlar) ve yerel yöneticilerin istifasız adaylığı.',
    durationMinutes: 25,
    questions: [
      q(
        13,
        1,
        'İleri',
        'Olay: Mahalli idareler genel seçimlerinde aday olmak isteyen dört farklı kamu görevlisi bulunmaktadır:\n(I) İl Milli Eğitim Müdürlüğünde memur statüsünde şube müdürü (A),\n(II) İlçe Adliyesinde görevli Cumhuriyet savcısı (B),\n(III) Halen görevde olan mevcut ilçe belediye başkanı (C),\n(IV) Türk Silahlı Kuvvetlerinde görevli muvazzaf binbaşı (D).\n\n2972 sayılı Kanun m. 17 ve 298 sayılı Kanun Ek m. 7 uyarınca bu kişilerin adaylık için görevlerinden çekilme (istifa) zorunlulukları ve seçilememeleri hâlinde görevlerine geri dönüp dönemeyecekleri hakkında hangisi doğrudur?',
        [
          'Dört kişinin tamamı istifa etmeden aday olabilir ve seçilemezlerse görevlerine dönerler.',
          'Yalnızca belediye başkanı (C) istifa etmek zorundadır; savcı (B) istifa etmeden aday olur.',
          '(A), (B) ve (D) seçilemeseler bile hiçbir koşulda eski görevlerine dönemezler.',
          '(A), (B) ve (D) seçimlerin başlangıcından bir ay önce görevlerinden ayrılmak zorundadır (mevcut belediye başkanı (C) mahalli idare seçiminde istifa etmek zorunda değildir); seçilemeyen memur (A) yasal sürede başvurup görevine dönebilirken, yargı mensubu (B) ve subay (D) eski görevlerine dönemezler.',
          'Yalnızca subay (D) görevine döner, memur (A) geri dönemez.'
        ],
        3,
        '2972 m. 17 ve 298 Ek m. 7 uyarınca memurlar, yargı mensupları, subay-astsubaylar seçim başlangıcından (1 Ocak’tan) 1 ay önce (1 Aralık) görevlerinden ayrılmak zorundadır; ancak belediye başkanları, meclis üyeleri ve muhtarlar yerel seçimlerde aday olurken görevlerinden istifa etmek zorunda değildir. Seçilemeyen memurlar sonuçların ilanından itibaren 1 ay içinde dönebilirken, hâkim-savcılar, yüksek yargı mensupları ile subay ve astsubaylar mesleklerine dönemezler.',
        '2972 s. K. m. 17; 298 s. K. Ek m. 7'
      ),
      q(
        13,
        2,
        'İleri',
        'Olay: (K) ilçesinin belediye meclisi seçiminde (X) Partisi, 15 kişilik asıl aday listesini ve 15 kişilik yedek aday listesini yasal sürenin son günü ilçe seçim kuruluna teslim etmiştir. Kurul yaptığı incelemede asıl listenin 4. ve 7. sırasındaki adayların 6 ay oturma şartını taşımadığını tespit ederek partiye bildirimde bulunmuştur. (X) Partisi ilçe başkanlığı, bildirimden 5 gün sonra yeni iki aday bildirmiştir.\n\n2972 sayılı Kanun m. 14–15 uyarınca partilerin listelerindeki eksiklikleri veya reddedilen adaylıkları tamamlama süresi kaç gündür ve (X) Partisinin 5 gün sonraki başvurusu nasıl sonuçlanır?',
        [
          'Eksikliklerin bildirilmesinden itibaren tamamlanması için tanınan kesin süre 2 gündür; 5 gün sonra yapılan tamamlama başvurusu süresinde olmadığından kabul edilmez ve liste eksik olarak kesinleştirilir.',
          'Tamamlama süresi 7 gündür; başvuru kabul edilir.',
          'Tamamlama süresi 10 gündür; ayrıca 2 gün ek süre verilir.',
          'Parti tek bir aday bile eksik olsa o partinin tüm listesi tamamen iptal edilir.',
          'Eksik adayların yerine ilçe seçim kurulu re’sen seçmen kütüğünden atama yapar.'
        ],
        0,
        '2972 sayılı Kanun m. 15 uyarınca inceleme sonunda aday listelerinde tespit edilen noksanlıklar veya itiraz/ret nedeniyle boşalan yerlerin tamamlanması için ilgili siyasi parti ilçe başkanlığına bildirim yapılır ve partiler bildirimden itibaren **2 gün içinde** bu eksiklikleri tamamlayabilirler. Süresi içinde tamamlanmazsa kalan adaylarla (sıra kaydırılarak) kesinleştirilir.',
        '2972 s. K. m. 14–15'
      ),
      q(
        13,
        3,
        'İleri',
        'Olay: (M) belediyesinin nüfusu 160.000 olup meclis toplam 31 üyeden oluşmaktadır (3 kontenjan + 28 nispi temsil). Seçime katılan (Y) Partisi, ilçe seçim kuruluna verdiği aday listesinde "Kontenjan Adayları" bölümünü boş bırakmış, buna karşılık 31 asıl aday ve 31 yedek aday yazarak "Biz kontenjan kullanmıyoruz, 31’in tamamını asıl listede verdik" demiştir.\n\n2972 sayılı Kanun m. 12 ve m. 23 çerçevesinde bu liste düzeninin sonucu nedir?',
        [
          'Parti 31 asıl aday verdiği için seçimi kazanırsa 3 kontenjanı da otomatik asıl listeden alır.',
          'Kontenjan adaylığı sadece büyükşehir belediyelerinde zorunludur, 160.000’lik ilçede yoktur.',
          'Kontenjan adaylığı uygulanacak belediyelerde asıl aday listesi kontenjan sayısı düşülerek (28 asıl + 28 yedek) ve ayrıca 3 kontenjan adayı olarak ayrı sütunda verilir; (Y) Partisi kontenjan sütununu boş bırakır ve kanuni sürede tamamlamazsa seçimde birinci olsa dahi boş bıraktığı kontenjan üyeliklerinden yararlanamaz (sıralama ve eksik tamamlama m. 15–23’e tabidir).',
          'İlçe seçim kurulu (Y) Partisinin asıl listesindeki son 3 kişiyi otomatik kontenjan sütununa taşır.',
          '(Y) Partisinin listesi bu hata yüzünden belediye başkanlığı seçimine de sokulmaz.'
        ],
        2,
        '2972 m. 5, 12 ve 23 uyarınca kontenjan adaylığı olan belediyelerde siyasi partiler, toplam meclis sayısından kontenjan adedi düşüldükten sonra kalan sayı kadar asıl ve o kadar yedek aday ile ayrıca kontenjan adaylarını ayrı sütun hâlinde bildirirler. Kontenjan adaylığı gösterilmeden süresinde tamamlanmazsa parti o kontenjanları kazanamaz.',
        '2972 s. K. m. 5, 12, 15, 23'
      ),
      q(
        13,
        4,
        'İleri',
        'Olay: Bir siyasi partinin ilçe teşkilat başkanı, mahalli idareler genel seçimlerinde kendi ilçesinin belediye başkanlığına aday olmak istemektedir. Ancak parti tüzüğünde aksine hüküm olmamakla beraber, 2972 sayılı Kanun m. 17 hükmü gereği siyasi parti ilçe yönetim kurulu başkan ve üyelerinin görevlerinden ayrılma zorunluluğunun bulunup bulunmadığı tartışılmaktadır.\n\n2972 sayılı Kanun m. 17’nin son fıkra/kapsam düzenlemesi dikkate alındığında aşağıdakilerden hangisi doğrudur?',
        [
          'Parti il/ilçe yöneticileri hiçbir yerel seçimde aday olamazlar.',
          'Parti yöneticileri yalnızca milletvekili seçiminde istifa eder, yerel seçimde asla istifa etmezler.',
          'Siyasi parti yöneticilerinin istifası seçimden 1 yıl önce verilmelidir.',
          'Parti ilçe başkanı istifa etmese bile YSK kendiliğinden yönetimden düşürür.',
          '2972 m. 17 uyarınca aday olmak isteyen siyasi parti il ve ilçe yönetim kurulu başkan ve üyelerinin de seçimlerin başlangıç tarihinden bir ay önce (belirlenen YSK takviminde) görevlerinden ayrılma isteğinde bulunmaları gerekir (298/2972 m. 17 istifa düzeni).'
        ],
        4,
        '2972 sayılı Kanun m. 17’nin açık sayımında memurlar, yargı mensupları, subay/astsubaylar yanında "...siyasi partilerin il ve ilçe yönetim kurulu başkan ve üyeleri..." de aday olmak istemeleri hâlinde seçimlerin başlangıç tarihinden 1 ay önce görevlerinden ayrılmak zorunda olanlar arasında sayılmıştır.',
        '2972 s. K. m. 17'
      ),
      q(
        13,
        5,
        'İleri',
        'Olay: (P) ilçesi belediye meclisi üyeliğine aday gösterilen (R), parti listesi ilçe seçim kuruluna teslim edildikten 3 gün sonra kendi el yazısıyla ilçe seçim kuruluna dilekçe vererek adaylıktan feragat etmiş (çekilmiş) ve aynı gün bağımsız aday olmak için başvurmuştur.\n\n2972 sayılı Kanun m. 16 ve adaylıktan çekilme/feragat esasları açısından bu durum hakkında hangisi doğrudur?',
        [
          'Aday listeleri verildikten sonra adaylıktan çekilen kişi bağımsız adaylığa geçebilir.',
          'Siyasi parti aday listesinden çekilen/istifa eden kişi yerine parti 2 gün içinde yeni aday gösterebilir; ancak adaylık süresinin dolmasından sonra bağımsız adaylık başvurusu yapılamayacağı gibi bir partiden ayrılıp aynı seçimde bağımsız veya başka partiden aday olmak için de kesin adaylık takvimi/bağdaşmazlık kuralları engeldir.',
          'Aday listesi ilçe seçim kuruluna verildikten sonra hiçbir aday kendi isteğiyle çekilemez.',
          'Adaylıktan çekilen kişinin yerine mutlaka aynı aileden bir yakını aday yazılır.',
          'Adaylıktan çekilen kişiye ilçe seçim kurulu 1 yıl hapis cezası uygular.'
        ],
        1,
        '2972 m. 12–16 uyarınca listeler verildikten sonra istifa veya ölüm nedeniyle boşalan yerler için partiye bildirim yapılarak 2 gün içinde tamamlama imkânı vardır. Öte yandan bağımsız adaylık başvurusu da partilerin liste verme süresi içinde (aynı takvimde) yapılmalıdır; liste teslim süresi kapandıktan sonra bağımsız aday olunamaz.',
        '2972 s. K. m. 12, 15–16'
      ),
      q(
        13,
        6,
        'Orta',
        '2972 sayılı Kanun m. 17’ye göre milletvekili veya memur/kamu görevlisi statüsünden ayrılarak mahalli idare seçimlerine katılacak olan kamu görevlilerinin olağan genel seçimde görevlerinden ayrılma isteğinde bulunmaları gereken yasal zaman sınırı aşağıdakilerden hangisidir?',
        [
          'Seçimlerin başlangıç tarihinden (1 Ocak) bir ay önce (1 Aralık)',
          'Oy verme gününden bir hafta önce',
          'Seçim sonuçlarının ilanından 15 gün sonra',
          'Oy verme gününden üç gün önce',
          'Seçim yılı bütçesinin onaylandığı gün'
        ],
        0,
        '2972 sayılı Kanun m. 17 uyarınca memur, hâkim-savcı, öğretim elemanı, subay-astsubay ve sayılan kamu görevlileri aday olmak istemeleri hâlinde seçimlerin başlangıç tarihinden (1 Ocak) **bir ay önce** (1 Aralık tarihine kadar) görevlerinden ayrılma isteğinde bulunmak zorundadırlar.',
        '2972 s. K. m. 17'
      ),
      q(
        13,
        7,
        'İleri',
        'Olay: (D) ilinin büyükşehir belediye başkanlığı seçimine bağımsız aday olarak katılmak isteyen (Z), 2972 sayılı Kanun m. 18 uyarınca ilçe/il seçim kuruluna başvurmuş ve kanunda öngörülen güvence/emanet parasını Maliye veznesine yatırmıştır. Ancak (Z) oylamada yalnızca %0,4 oy alarak seçimi kaybetmiştir.\n\n2972 sayılı Kanun m. 18 uyarınca seçilemeyen bağımsız adayın yatırdığı emanet parasının hukuki akıbeti nedir?',
        [
          'Seçilemese bile parasının tamamı seçimden 1 hafta sonra kendisine iade edilir.',
          'Paranın %90’ı iade edilir, %10’u masraf olarak kesilir.',
          'Bağımsız aday seçilemezse para o ilin büyükşehir belediye başkanının bütçesine aktarılır.',
          'Bağımsız aday %5 oy alırsa parasını geri alır, aksi hâlde TBB’ye gönderilir.',
          '2972 m. 18 uyarınca bağımsız adaylıktan vazgeçen veya seçimi kazanamayan (seçilemeyen) bağımsız adayların yatırdıkları emanet parası Hazineye irat kaydedilir.'
        ],
        4,
        '2972 sayılı Kanun m. 18 uyarınca bağımsız aday olacakların il/ilçe seçim kurulu/maliye veznesine yatırdıkları güvence parası; aday seçildiği takdirde kendisine geri verilir, adaylıktan vazgeçenlerin veya seçilemeyenlerin yatırdığı emanet paraları ise **Hazineye gelir (irat) kaydedilir**.',
        '2972 s. K. m. 18'
      ),
      q(
        13,
        8,
        'İleri',
        'Olay: (T) ilçesinde yerel seçimlerde bağımsız belediye meclisi adayı olmak isteyen bir vatandaş, adaylık başvurusunu siyasi partilerin listelerini teslim ettiği son günden 3 gün sonra ilçe seçim kuruluna vermiştir. Gerekçe olarak "2972’de bağımsız adaylar seçimden 15 gün öncesine kadar başvurabilir" iddiasını öne sürmüştür.\n\n2972 sayılı Kanun m. 10–12 ve m. 18 uyarınca bağımsız adaylık başvuru süresi hakkında hangisi doğrudur?',
        [
          'Bağımsız adaylar oy verme gününden 24 saat öncesine kadar başvurabilir.',
          'Bağımsız adaylık için hiçbir süre sınırı yoktur.',
          'Bağımsız adaylar da siyasi partilerin aday listelerini verme süresinin son günü saat 17.00’ye kadar (aynı yasal takvim içinde) başvurularını ve emanet dekontlarını seçim kuruluna teslim etmek zorundadır.',
          'Bağımsız adaylar partilerden 10 gün sonra başvurabilir.',
          'Bağımsız adaylar doğrudan YSK’ya Ankara’da başvurur, ilçe seçim kuruluna başvurmaz.'
        ],
        2,
        '2972 sayılı Kanun m. 10–12 ve 18 ile YSK seçim takvimi gereğince bağımsız adayların adaylık başvuruları da siyasi partilerin aday listelerini il/ilçe seçim kurullarına verdikleri son güne (aynı kesin sürenin bitimine) kadar yapılmalıdır. Süre geçtikten sonra yapılan bağımsız adaylık başvurusu reddedilir.',
        '2972 s. K. m. 10, 12, 18'
      ),
      q(
        13,
        9,
        'İleri',
        'Olay: (S) devlet üniversitesinde profesör olarak görev yapan öğretim üyesi (H), büyükşehir belediye başkanlığına aday olmak üzere 1 Aralık tarihinde rektörlüğe istifa/ayrılma dilekçesi vermiştir. Seçimde ikinci sırada kalarak kazanamayan (H), YSK tarafından kesin seçim sonuçlarının ilanından 15 gün sonra üniversitedeki eski kadrosuna dönmek için başvurmuştur.\n\n298 sayılı Kanun Ek m. 7 ve 2972 m. 17 birlikte değerlendirildiğinde öğretim üyesi (H)’nin eski görevine dönüş hakkı hakkında hangisi doğrudur?',
        [
          'Öğretim üyeleri de tıpkı yargı mensupları gibi hiçbir şekilde görevlerine dönemezler.',
          'Öğretim elemanları yargı/TSK istisnaları arasında yer almadığından, yüksek seçim kurulu sonuçlarının ilanından itibaren 1 ay içinde başvurmaları şartıyla (aday adayı olup listeye giremeyenler veya aday olup seçilemeyenler) eski görevlerine veya kazanılmış hak aylık derecelerindeki başka bir göreve dönebilirler.',
          'Yalnızca doçentler dönebilir, profesörler dönemez.',
          'Dönüş hakkı yalnızca belediye meclisi adayları için geçerlidir, belediye başkan adayları dönemez.',
          'Üniversite senatosu oylama yapmadan kesinlikle dönemez.'
        ],
        1,
        '298 sayılı Kanun Ek m. 7’ye göre görevine dönemeyenler yalnızca **hâkimler ve savcılar, yüksek yargı organları mensupları ile subay ve astsubaylardır**. Devlet üniversitelerindeki öğretim elemanları ve diğer kamu görevlileri aday olamama veya seçilememe durumunda kesin seçim sonuçlarının ilanından itibaren **1 ay içinde** başvurarak eski görevlerine dönebilirler.',
        '2972 s. K. m. 17; 298 s. K. Ek m. 7'
      ),
      q(
        13,
        10,
        'İleri',
        'Olay: (E) belediyesinde görev yapan ve 4857 sayılı İş Kanunu’na tabi sürekli işçi kadrosunda çalışan bir belediye temizlik işçisi, aynı ilçenin belediye meclisi üyeliğine aday olmak istemektedir. İnsan kaynakları müdürü, "2972 m. 17 gereği işçi bile olsan 1 Aralık’ta iş akdini feshedip istifa etmen gerekir" demiştir.\n\n2972 sayılı Kanun m. 17’nin açık metni incelendiğinde işçi statüsündeki kamu çalışanlarının istifa zorunluluğu hakkında hangisi doğrudur?',
        [
          'İşçi de olsa istifa etmek zorundadır ve seçilemezse tazminatsız işten atılır.',
          'Belediye işçileri hiçbir yerel seçimde aday olamazlar.',
          'İşçiler yalnızca büyükşehir belediye başkanlığına aday olabilir.',
          '2972 m. 17’de "yaptıkları hizmet bakımından işçi niteliği taşımayan diğer kamu görevlileri" denilerek işçiler çekilme zorunluluğu dışında bırakılmıştır; işçi niteliği taşıyanların aday olmak için önceden işten ayrılması zorunlu değildir (ancak seçildikleri takdirde belediye çalışanının aynı belediye organıyla görev bağdaşmazlığı/5393 m. 28 hükümleri ayrıca uygulanır).',
          'İşçiler yalnızca köy muhtarlığına adaylıkta istifa etmez, diğerlerinde istifa eder.'
        ],
        3,
        '2972 sayılı Kanun m. 17 açıkça "memur statüsündeki görevliler ile yaptıkları hizmet bakımından işçi niteliği taşımayan diğer kamu görevlileri" ifadesini kullanarak kamu kurumlarında işçi statüsünde çalışanları adaylık öncesi çekilme zorunluluğundan hariç tutmuştur (YSK kararları da bu yöndedir; seçilme hâlinde 5393/2972 bağdaşmazlık ve ücretsiz izin/tercih hükümleri işler).',
        '2972 s. K. m. 17; 5393 s. Bel. K. m. 28'
      ),
      q(
        13,
        11,
        'İleri',
        'Olay: (L) ilçe belediyesi seçimlerinde bir siyasi parti, ilçe seçim kuruluna verdiği belediye meclisi aday listesinde toplam 15 üyelik (2 kontenjan + 13 d’Hondt) için 13 asıl, 2 kontenjan ve yalnızca 5 yedek aday göstermiştir. İlçe seçim kurulu listeyi incelemiştir.\n\n2972 sayılı Kanun m. 12–15 çerçevesinde yedek aday eksikliğinin hukuki sonucu nedir?',
        [
          'Yedek aday gösterilmesi tamamen isteğe bağlıdır, eksiklik hiç bildirilmez.',
          'Yedek aday eksikliği yüzünden partinin belediye başkan adayı da otomatik iptal edilir.',
          '2972 m. 12 gereği partiler asıl aday sayısı kadar yedek aday göstermekle yükümlüdür; eksiklik m. 14–15 kapsamında partiye bildirilerek 2 gün içinde tamamlanması istenir, tamamlanmadığı takdirde partinin listesi eksik yedekle veya ilgili tamamlama usulü çerçevesinde seçim kurulu kararıyla işlem görür (aday eksikliğine ilişkin liste/sıra hükümleri uygulanır).',
          'Yedek adayları seçimden sonra belediye başkanı meclis içinden atar.',
          'Eksik 8 yedek aday yerine diğer partilerin yedekleri yazılır.'
        ],
        2,
        '2972 sayılı Kanun m. 12 ve 23 uyarınca siyasi partilerin belediye ve il genel meclisi aday listelerinde asıl aday sayısı kadar yedek aday (kontenjan hariç liste sayısınca) göstermesi öngörülür. Eksiklik hâlinde m. 15 gereği 2 gün içinde tamamlama istenir; tamamlama sonrası kesin listeler ilan edilir.',
        '2972 s. K. m. 12, 15'
      ),
      q(
        13,
        12,
        'İleri',
        'Olay: (G) belediyesinin görevdeki belediye başkanı (A), yaklaşan mahalli idareler genel seçimlerinde yeniden belediye başkanlığına aday gösterilmiştir. Muhalif aday ise "Mevcut başkan kamu imkânlarını kullanıyor, o yüzden m. 17 gereği 1 Aralık’ta istifa etmesi gerekirdi, adaylığı iptal edilsin" itirazında bulunmuştur.\n\n2972 sayılı Kanun m. 17 ve yerleşik YSK içtihadı ışığında mevcut belediye başkanının adaylığı hakkında hangisi doğrudur?',
        [
          'İtiraz haklıdır; mevcut belediye başkanı mutlaka 1 Aralık’ta görevden ayrılmalıdır.',
          'Mevcut başkan ancak başka bir partiden aday olursa istifa eder.',
          'Belediye başkanı istifa etmez ama belediye meclisi üyeleri mutlaka 1 Aralık’ta istifa eder.',
          'Yalnızca büyükşehir belediye başkanları istifa etmek zorundadır.',
          'İtiraz haksızdır; görevdeki belediye başkanları, belediye meclisi ve il genel meclisi üyeleri ile muhtarların mahalli idare seçimlerinde tekrar veya başka bir yerel yönetim organına aday olurken görevlerinden ayrılmaları gerekmez (298 m. 62–66 seçim yasaklarına uymak şartıyla).'
        ],
        4,
        '2972 sayılı Kanun m. 17’de çekilmesi gerekenler arasında belediye başkanları, meclis üyeleri ve muhtarlar sayılmamıştır. Görevdeki yerel yöneticiler mahalli idareler seçimlerinde istifa etmeden aday olabilirler; yalnızca seçim yasakları döneminde makam aracı ve kamu imkânı kullanma yasaklarına (298 s. K.) tabidirler.',
        '2972 s. K. m. 17; 298 s. K. m. 62–66'
      ),
      q(
        13,
        13,
        'İleri',
        'Olay: (B) ilçesinin il genel meclisi ve belediye meclisi aday listeleri ilçe seçim kurulu tarafından incelenip geçici olarak ilan edilmiştir. İlan tarihinden hemen sonra listelere yönelik itiraz süresi işlemeye başlamıştır.\n\n2972 sayılı Kanun m. 14–16 uyarınca geçici aday listelerine itiraz ve kesin listelerin ilanı süreci hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Geçici aday listelerinin ilanından itibaren 2 gün içinde ilçe seçim kuruluna itiraz edilebilir; ilçe seçim kurulu kararlarına karşı il seçim kuruluna itiraz edilir ve kesinleşen aday listeleri ilan edilir.',
          'Geçici listelere itiraz süresi 30 gündür ve doğrudan Anayasa Mahkemesine yapılır.',
          'Siyasi partilerin aday listelerine seçmenler veya rakip partiler hiçbir zaman itiraz edemez.',
          'İtirazları ilçe kaymakamı inceler ve kesin karara bağlar.',
          'Kesin aday listeleri seçimden bir gün sonra Resmî Gazete’de ilan edilir.'
        ],
        0,
        '2972 sayılı Kanun m. 14–16 uyarınca aday listelerinin geçici ilanından itibaren **2 gün içinde** ilçe seçim kuruluna (büyükşehirde il seçim kuruluna) itiraz edilebilir; itirazların karara bağlanması ve eksiklerin 2 gün içinde tamamlanması sonrası kesin aday listeleri ilan edilir.',
        '2972 s. K. m. 14–16'
      ),
      q(
        13,
        14,
        'İleri',
        'Olay: (H) ilinin belediye başkanlığı seçimine katılan siyasi partinin tek bir belediye başkanı adayı, geçici listeler kesinleşip oy pusulaları basılma aşamasına gelmeden önce, kesin listelerin ilanından 5 gün önce vefat etmiştir.\n\n2972 sayılı Kanun m. 15–16 çerçevesinde kesin liste ilanından önce ölüm nedeniyle boşalan adaylıklar için uygulanacak usul hangisidir?',
        [
          'Ölen adayın yerine parti kesinlikle yeni aday gösteremez, seçimde boş kalır.',
          'Bildirim üzerine ilgili siyasi parti, ölüm veya istifa nedeniyle boşalan adaylık için kanuni 2 günlük süre içinde yeni bir aday gösterebilir.',
          'Ölen adayın yerine otomatik olarak o ilçenin en yaşlı muhtarı yazılır.',
          'Bütün seçim o ilde 1 yıl süreyle tamamen iptal edilir.',
          'Ölen adayın adı pusulada bırakılır, seçilirse yerine belediye encümeni geçer.'
        ],
        1,
        '2972 sayılı Kanun m. 15–16 gereğince aday listelerinin verilmesinden sonra ölüm veya istifa (ya da inceleme sonucu ret) nedeniyle adaylıklarda boşalma meydana gelirse, seçim kurulunun bildirimi üzerine ilgili siyasi parti il/ilçe başkanlığı bildirimden itibaren **2 gün içinde** yeni aday bildirerek boşluğu doldurabilir.',
        '2972 s. K. m. 15–16'
      ),
      q(
        13,
        15,
        'Orta',
        '2972 sayılı Kanun m. 11–13 uyarınca siyasi partilerin mahalli idare seçimlerinde belediye başkanı, belediye meclisi ve il genel meclisi adaylarını belirleme yöntemleri bakımından aşağıdakilerden hangisi doğrudur?',
        [
          'Partiler adaylarını yalnızca noter kurası ile belirleyebilir.',
          'Tüm partiler istisnasız sadece hâkim denetiminde ön seçim yapmak zorundadır.',
          'Merkez yoklaması kanunen tamamen yasaklanmıştır.',
          'Siyasi partiler tüzüklerinde öngörülen usullerle (ön seçim, teşkilat yoklaması veya merkez yoklaması yöntemlerinden biri veya birkaçıyla) adaylarını tespit eder ve süresinde seçim kurullarına bildirirler.',
          'Aday listelerini siyasi partiler değil il valilikleri onaylar.'
        ],
        3,
        '2972 sayılı Kanun m. 10–13 ve 2820 sayılı Siyasi Partiler Kanunu çerçevesinde siyasi partiler, kendi tüzük ve yetkili organ kararları doğrultusunda ön seçim, teşkilat yoklaması veya merkez yoklaması usulleriyle adaylarını belirleyerek YSK seçim takvimindeki sürede yetkili seçim kurullarına verirler.',
        '2972 s. K. m. 10–13; 2820 s. SPK m. 37'
      ),
      q(
        13,
        16,
        'İleri',
        'Olay: (N) ilinde görev yapan bir devlet memuru, 1 Aralık tarihinde belediye meclisi üyeliğine aday adayı olmak amacıyla görevinden istifa etmiştir. Ancak partisi kendisini aday listesine hiç koymamış (aday gösterilmemiştir). Bunun üzerine memur, "Ben aday listesine bile giremedim, seçim gününü beklemeden hemen Aralık ayı sonunda görevime döneyim" demiştir.\n\n298 sayılı Kanun Ek m. 7 ve YSK/DPB içtihadı uyarınca aday adayı olup listeye giremeyen memurun göreve dönüş zamanı hakkında hangisi doğrudur?',
        [
          'Aday adayı olup listeye giremeyen memur hemen istifa ettiği gün akşamı görevine döner.',
          'Listeye giremeyen memur bir daha ömür boyu devlet memurluğuna dönemez.',
          'Aday gösterilmediğini belgelediği gün yerine kaymakam tarafından yeni atama yapılır.',
          'Dönüş hakkı yalnızca seçime girip kaybedenlere aittir, aday adaylarına tanınmaz.',
          '298 Ek m. 7 uyarınca aday gösterilmeyen veya seçilemeyen kamu görevlilerinin eski görevlerine dönebilmeleri için Yüksek Seçim Kurulu tarafından seçim sonuçlarının ilanından itibaren en geç bir ay içinde başvurmaları gerekir (aday listelerinin kesinleştiği tarihten sonra dönüş imkânları mevzuattaki süre ve idari yargı/YSK takvim esaslarına tabidir — kanun hükmünde öngörülen kesin zaman ölçütü "Yüksek Seçim Kurulunca seçim sonuçlarının ilanından itibaren bir ay"dır).'
        ],
        4,
        '298 sayılı Kanun Ek m. 7’nin açık lafzı "aday olamayanlar veya seçilemeyenler... Yüksek Seçim Kurulunca seçim sonuçlarının ilanından itibaren bir ay içinde müracaat etmeleri halinde eski görevlerine veya kazanılmış hak aylık derecelerindeki başka bir göreve dönebilirler" şeklindedir (not: YSK’nın kesin aday listelerinin ilanından sonra aday gösterilmeyenlerin seçim sonucunu beklemeden dönebilmesine imkân veren idari karar/uygulamalar olsa da kanuni süre ve esas mercii YSK sonuç ilanı + 1 ay çerçevesidir).',
        '298 s. K. Ek m. 7; 2972 s. K. m. 17'
      ),
      q(
        13,
        17,
        'İleri',
        'Olay: (V) ilçesindeki belediye başkanlığı seçimine katılan iki siyasi parti, seçim ittifakı protokolü kapsamında yalnızca tek bir ortak belediye başkanı adayı üzerinde anlaşmak yerine, aynı belediye başkanı adayını her iki partinin kendi amblemi altında ayrı ayrı iki satırda aynı isimle listeye yazmıştır.\n\n2972 sayılı Kanun ve 298 sayılı Kanun uyarınca aynı kişinin aynı seçim çevresinde iki ayrı siyasi partinin belediye başkan adayı olarak gösterilmesi mümkün müdür?',
        [
          'Hayır; bir kimse aynı seçimde aynı seçim çevresinde birden fazla siyasi partiden aday gösterilemez (ancak partiler ittifak veya ortak adayda bir partinin adayı üzerinden destek verebilir).',
          'Evet; bir kişi üç farklı partinin amblemi altında aynı pusulada üç kez yer alabilir.',
          'Evet; yalnızca büyükşehirlerde üç partiden aynı anda aday olunabilir.',
          'Evet; yeter ki her parti için ayrı ayrı emanet parası yatırılsın.',
          'Hayır; yalnızca bağımsız adaylar aynı anda bir partinin de adayı olabilir.'
        ],
        0,
        '2972 sayılı Kanun ve seçim mevzuatının temel kuralı gereğince bir kimse aynı seçimde birden fazla siyasi partiden, birden fazla seçim çevresinden veya hem parti listesinden hem bağımsız olarak aday olamaz. Bir parti başka bir partinin adayını desteklemek isterse kendi adayını göstermeyerek sahada destek verir.',
        '2972 s. K. m. 10, 16; 2839 s. K. m. 16'
      ),
      q(
        13,
        18,
        'İleri',
        'Olay: (R) ilinde bir siyasi parti, ilçe seçim kuruluna verdiği belediye meclisi aday listesini geçici ilan döneminde değiştirmek istemektedir. Parti ilçe başkanı, "Listenin 1. ve 3. sırasındaki adaylarımız hâlâ sağ ve görevli ama biz parti içi kararla 1. sırayı 5. sıraya, 5. sırayı 1. sıraya almak istiyoruz" diyerek ilçe seçim kuruluna başvurmuştur.\n\n2972 sayılı Kanun m. 12–15 çerçevesinde listeler teslim edildikten sonra adayların kendi rızası veya istifa/ölüm/ret hâli olmaksızın partinin sıralamayı keyfi değiştirmesi mümkün müdür?',
        [
          'Evet; parti seçim gününe kadar her gün sıralamayı değiştirebilir.',
          'Evet; ilçe başkanının dilekçesiyle sıralama her aşamada değiştirilebilir.',
          'Hayır; aday listeleri yasal süresi içinde seçim kuruluna teslim edildikten sonra kanunda sayılan ölüm, istifa veya kurulca yapılan inceleme/itiraz sonucu reddedilme sebebiyle oluşan boşalmaların 2 günde tamamlanması dışında partilerce keyfi olarak sıra değişikliği yapılamaz.',
          'Evet; ancak yalnızca kontenjan adayları sıralaması değiştirilebilir.',
          'Hayır; liste verildikten sonra ölüm hâlinde bile hiç değişiklik yapılamaz.'
        ],
        2,
        '2972 sayılı Kanun m. 12–16 uyarınca listelerin seçim kuruluna teslim edilme süresi geçtikten sonra partilerin serbestçe liste geri çekme veya adayların yerini değiştirme yetkisi yoktur. Yalnızca istifa, ölüm veya kurulun inceleme/itiraz sonucu reddetmesi nedeniyle boşalan yerler m. 15’teki 2 günlük süre içinde tamamlanabilir (ve aday reddi hâlinde sıra aşağıdan yukarıya kayar veya boşluk doldurulur).',
        '2972 s. K. m. 12–16'
      ),
      q(
        13,
        19,
        'İleri',
        'Olay: (Y) ilinde görevli bir vergi dairesi müdürü (657’ye tabi memur), büyükşehir belediye başkanlığı seçimine aday olmak için 1 Aralık’ta görevinden çekilmiş ve partisinden aday olarak seçime girmiştir. Seçimi %48 oyla kazanarak belediye başkanı olmuştur. Ancak seçimden 1 yıl sonra belediye başkanı seçildiği için eski memuriyet kazanılmış hak aylık derecesinin belediye başkanlığı sonrasında ne olacağı sorulmaktadır.\n\n298 sayılı Kanun Ek m. 7 ve 657 sayılı DMK birlikte değerlendirildiğinde aşağıdakilerden hangisi doğrudur?',
        [
          'Seçildiği için önceki memuriyet hizmeti tamamen silinir, emeklilikte sayılmaz.',
          'Belediye başkanlığı görevini tamamladıktan veya ayrıldıktan sonra önceki memuriyet hizmetleri ve sosyal güvenlik/kazanılmış hak aylık hakları ilgili personel ve SGK mevzuatı çerçevesinde korunur/değerlendirilir; ancak görevde bulunduğu sürece belediye başkanlığı statüsünün gerektirdiği kurallara tabidir.',
          'Belediye başkanı olduğu gün aynı zamanda vergi dairesi müdürlüğüne de vekâlet eder.',
          'Seçilse bile 1 ay içinde memuriyete dönmezse belediye başkanlığı düşer.',
          '657’ye tabi memurlar belediye başkanı seçilirse maaş almaksızın çalışır.'
        ],
        1,
        'Belediye başkanlığına seçilen memurun önceki memuriyet hizmet süreleri ve özlük hakları emeklilik/kazanılmış hak açısından korunur; başkanlık süresince 5393/5216 sayılı Kanunlar kapsamındaki belediye başkanı ödenek ve statüsüne tabi olur, önceki idari göreviyle ilişkisi ise seçildiği için sona ermiş sayılır.',
        '2972 s. K. m. 17; 298 s. K. Ek m. 7'
      ),
      q(
        13,
        20,
        'İleri',
        'Olay: (C) ilinde yükseköğretim kurumu bünyesinde görevli bir araştırma görevlisi ile aynı şehirdeki ilçe adliyesinde görevli bir sulh hukuk hâkimi, mahalli idareler genel seçiminde belediye meclisi üyeliğine aday olmak istemişlerdir. Her ikisi de 1 Aralık tarihinde görevlerinden istifa ederek aday olmuş ancak ikisi de seçimi kaybetmiştir.\n\nSeçim sonuçlarının kesinleşmesinden sonraki 15. günde ikisi de eski görevlerine dönmek için başvurduğunda mevzuat açısından nasıl bir sonuç ortaya çıkar?',
        [
          'Her ikisi de eski görevlerine derhal iade edilir.',
          'Her ikisinin de geri dönüş talebi reddedilir.',
          'Sulh hukuk hâkimi geri döner, araştırma görevlisi dönemez.',
          'Araştırma görevlisi (öğretim elemanı) 298 Ek m. 7 kapsamında yasal 1 aylık süre içinde başvurduğu için görevine/kazanılmış hak derecesinde bir göreve dönebilir; ancak sulh hukuk hâkimi (yargı mensubu) 298 Ek m. 7’deki açık istisna gereğince mesleğine geri dönemez.',
          'Yargı mensubu ancak ilçe seçim kurulu başkanı olarak geri dönebilir.'
        ],
        3,
        '298 sayılı Kanun Ek m. 7 uyarınca seçimlere katılmak için görevinden ayrılanlardan "hâkimler ve savcılar, yüksek yargı organları mensupları ile subay ve astsubaylar" aday olamama veya seçilememe hâlinde eski görevlerine dönemezler. Öğretim elemanları (araştırma görevlisi dâhil) ise bu yasağın dışında olduğundan 1 ay içinde başvurarak görevlerine dönebilirler.',
        '2972 s. K. m. 17; 298 s. K. Ek m. 7'
      )
    ]
  },
  {
    id: 'kanun-2972-test-14',
    testNumber: 14,
    title: 'Test 14 · Oy Pusulaları, Oy Verme Usulü ve Sandık Geçerlilik Kuralları',
    articleRange: 'm. 19–22',
    focusSummary:
      'Mahalli idare seçimlerinde tek zarf – çok pusula sistemi, birleşik oy pusulalarının renk ve tertibi, muhtarlık pusulalarının parti amblemi yasağı, engelli ve okuryazar olmayan seçmenlerin oy kullanması, aynı zarftan aynı seçime ait birden fazla pusula çıkması ve zarftan yabancı madde/işaret çıkmasının sonuçları.',
    durationMinutes: 25,
    questions: [
      q(
        14,
        1,
        'İleri',
        'Olay: Büyükşehir statüsündeki (A) ilinin (B) ilçesindeki 1042 numaralı sandıkta oyların sayım ve dökümüne başlanmıştır. Sandıktan çıkan kapalı bir oy zarfının açılmasında içinde şunlar bulunmuştur:\n- Büyükşehir belediye başkanlığına ait 1 geçerli pusula ((X) Partisi),\n- İlçe belediye başkanlığına ait 2 adet farklı partilere ((X) ve (Y) Partileri) mühür basılmış oy pusulası,\n- İlçe belediye meclisine ait 1 geçerli pusula ((X) Partisi),\n- Mahalle muhtarlığına ait 1 geçerli pusula.\n\n2972 sayılı Kanun m. 22 ve 298 sayılı Kanun m. 103 uyarınca bu zarftaki oyların geçerliliği nasıl belirlenir?',
        [
          'Zarftan bir seçim için iki farklı pusula çıktığından zarftaki dört seçimin tamamı geçersiz sayılır.',
          'Yalnızca aynı seçime ait birden fazla (ve farklı partilere ait) oy pusulasının çıktığı "ilçe belediye başkanlığı" oyları geçersiz sayılır; zarftaki diğer seçimlere ait tek ve usulüne uygun oy pusulaları (büyükşehir belediye başkanlığı, ilçe belediye meclisi ve muhtarlık) geçerli sayılır.',
          'İlçe belediye başkanlığı için mühürlerden hangisi daha koyuysa o parti geçerli sayılır.',
          'Zarftaki bütün pusulalar geçersizdir ancak muhtarlık pusulası tek başına kura ile geçer.',
          'Sandık kurulu seçmeni tekrar çağırarak hangi partiyi istediğini sorar.'
        ],
        1,
        '2972 sayılı Kanun m. 22 ve 298 sayılı Kanun m. 103’ün çok önemli ve sık sorulan kuralı uyarınca: Mahalli idareler seçiminde bütün oylar tek bir zarfa konulduğundan, aynı zarftan "aynı seçime ait" farklı aday/partilere ilişkin birden fazla pusula çıkması hâlinde **yalnızca o seçime ait oy pusulaları geçersiz sayılır**; zarftaki diğer tür seçimlere ait tek ve usulüne uygun oy pusulaları geçerliliğini korur.',
        '2972 s. K. m. 22; 298 s. K. m. 103'
      ),
      q(
        14,
        2,
        'İleri',
        'Olay: (K) ilçesindeki 1105 numaralı sandıktan çıkan bir oy zarfında; büyükşehir belediye başkanlığı seçimine ait oy pusulalarının iki adet olduğu, ancak bu iki pusulanın da her ikisinin aynı (Z) Partisine "EVET/TERCİH" mührü basılı olarak zarfa konulduğu (ve zarfta başka bir işaret veya yabancı cisim bulunmadığı) tespit edilmiştir.\n\n298 sayılı Kanun m. 103 (7102 sayılı Kanun değişikliği sonrası) ve YSK uygulaması uyarınca bu durumun hukuki sonucu nedir?',
        [
          'Aynı seçime ait iki pusula bulunduğu için her hâlükârda o seçim geçersiz sayılır.',
          'Zarftaki dört seçimin tamamı iptal edilir ve suç duyurusunda bulunulur.',
          '(Z) Partisine iki oy birden yazılır.',
          'Sandık kurulu başkanı pusulaların birini rakip partiye verir.',
          'Aynı zarftan aynı seçime ait olmakla birlikte aynı siyasi partiye veya aynı bağımsız adaya (aynı muhtara) ait birden fazla oy pusulası çıkması hâlinde, bu pusulalardan yalnızca bir tanesi geçerli oy olarak hesaba katılır, diğerleri imha edilir (geçersiz sayılmaz).'
        ],
        4,
        '298 sayılı Kanun m. 103’te yapılan (7102 sayılı Kanun) değişiklikle, aynı zarftan aynı seçime ait **aynı siyasi partiye veya aynı bağımsız adaya** ait birden fazla oy pusulası çıkması durumunda bunların **bir tanesinin hesaba katılacağı**, diğerlerinin yok sayılacağı hükme bağlanmıştır. Farklı partilere ait iki pusula çıkması durumunda ise o seçim geçersizdir.',
        '298 s. K. m. 103; 2972 s. K. m. 22'
      ),
      q(
        14,
        3,
        'İleri',
        'Olay: (M) mahallesinde muhtar adayı olan (T), seçmenlere dağıtılmak üzere bastırdığı muhtar ve ihtiyar heyeti adaylığı oy pusulasının sol üst köşesine "T.C. İçişleri Bakanlığı Onaylı" ibaresini ve destekçisi olan bir siyasi partinin güneş amblemini bastırmıştır. Rakip adaylar sandık başında itiraz etmiştir.\n\n2972 sayılı Kanun m. 20 ve 30–32 çerçevesinde muhtarlık oy pusulalarının niteliği hakkında hangisi doğrudur?',
        [
          '2972 sayılı Kanun uyarınca köy ve mahalle muhtarlıkları ile ihtiyar meclisi/heyeti seçimlerinde siyasi partiler aday gösteremez, oy pusulalarında siyasi parti adı veya amblemi yer alamaz; bu tür işaretler taşıyan pusulalar geçersizdir.',
          'Muhtar adayları destek gördükleri siyasi partinin amblemini pusulaya basmakta tamamen serbesttir.',
          'Muhtarlık oy pusulaları da ilçe seçim kurulunca birleşik oy pusulası şeklinde parti amblemli basılır.',
          'Yalnızca büyükşehirlerdeki mahalle muhtarları parti amblemi kullanabilir, köyler kullanamaz.',
          'Pusulada amblem olsa bile oy geçerli sayılır, yalnızca adaya para cezası kesilir.'
        ],
        0,
        '2972 sayılı Kanun m. 30–32 uyarınca köy ve mahalle muhtarlıkları ile ihtiyar meclisi/heyeti seçimlerinde siyasi partiler aday gösteremez ve bu seçimler birleşik oy pusulasıyla değil, adayların beyaz kâğıda bastıracağı/yazacağı oy pusulalarıyla yapılır. Bu pusulalarda siyasi parti amblemi, özel işaret veya seçmeni yönlendiren devlet kurumu ibareleri kullanılamaz.',
        '2972 s. K. m. 20, 30–32'
      ),
      q(
        14,
        4,
        'İleri',
        'Olay: Okuma yazma bilmeyen seçmen (E), oy verme kabinine girmeden önce sandık kurulu başkanına "Ben partilerin yerlerini bilmiyorum, benimle kabine gelip mührü basmama yardım et" demiştir. Öte yandan aynı sandıkta görme engelli seçmen (G) ise yanında getirdiği akrabası ile kabine girmek istemektedir.\n\n298 sayılı Kanun m. 93 ve 2972 sayılı Kanun m. 21 uyarınca bu iki seçmenin oy kullanma usulü hakkında hangisi doğrudur?',
        [
          'Sandık kurulu başkanı okuryazar olmayan seçmenle kabine girip mührü bizzat basabilir.',
          'Hem okuryazar olmayan hem de görme engelli seçmenlerin tek başına kabine girmesi zorunludur; hiç kimse eşlik edemez.',
          'Okuma yazma bilmeyen seçmenlerle sandık kurulu başkanı veya başka hiç kimse kapalı oy verme yerine (kabine) giremez, başkan yalnızca kabin dışında partilerin sembollerini/sırasını anlatabilir; görme engelli veya bedensel engelli seçmen ise seçmen yakınının (veya herhangi bir seçmenin) yardımıyla kabine girip oy kullanabilir (ayrıca görme engelliler için şablon da sağlanır).',
          'Sandık kurulu başkanı her iki seçmenin yerine zarfları açık masada kendisi doldurur.',
          'Okuryazar olmayan seçmenlerin yerel seçimlerde oy kullanma hakkı kanunen yoktur.'
        ],
        2,
        '298 sayılı Kanun m. 93 uyarınca okuma yazma bilmeyen seçmenlere sandık kurulu başkanı oy kullanma kabinine girmeden önce dışarıda oy pusulası üzerindeki işaretleri kısaca anlatır; hiç kimse onunla kabine giremez. Buna karşılık görme engelli, felçli veya bunun gibi bedeni engeli açıkça görülen seçmenler o seçim çevresi seçmenlerinden bir akrabası veya başka bir seçmenin yardımıyla (ya da görme engelliler için hazırlanan oy pusulası şablonuyla) oylarını kullanabilirler.',
        '2972 s. K. m. 21; 298 s. K. m. 93'
      ),
      q(
        14,
        5,
        'İleri',
        'Olay: (S) ilçesinde sayım döküm sırasında bir oy zarfı açıldığında içinde 3 adet geçerli birleşik oy pusulasının yanında el yazısıyla "Bu oylar benden, Ali Yılmaz / 145. Sokak" yazılı küçük bir kâğıt not çıkmıştır.\n\n298 sayılı Kanun m. 103 ve 2972 sayılı Kanun m. 22 uyarınca zarftan kimliği belli eden yazı veya yabancı cisim çıkmasının hukuki sonucu nedir?',
        [
          'Yalnızca yazılı kâğıt çıkarılıp çöpe atılır, içindeki üç oy pusulasının tamamı geçerli sayılır.',
          'Yalnızca belediye başkanlığı pusulası geçersiz sayılır, meclis ve muhtarlık geçerli kalır.',
          'Sandık kurulu Ali Yılmaz’ı çağırıp notu yırttırır ve oyları sayar.',
          'Zarftan oy pusulalarından başka el yazısı not, broşür, kimlik belirtici işaret veya herhangi bir yabancı cisim çıkması hâlinde gizli oy ilkesi ihlal edildiğinden o zarfın içindeki oy pusulalarının tamamı geçersiz sayılır.',
          'Notun yalnızca parti ismi içermesi hâlinde zarftaki oylar geçerli kabul edilir.'
        ],
        3,
        '298 sayılı Kanun m. 103’e göre bir zarfın içinden oy pusulalarından başka herhangi bir şey (yazılı/basılı kâğıt, broşür, kimlik belli edici işaret vb.) çıkarsa, anayasal "gizli oy" ilkesi gereği o zarf içinde bulunan **bütün oy pusulaları geçersiz sayılır**.',
        '298 s. K. m. 103; 2972 s. K. m. 22; Anayasa m. 67'
      ),
      q(
        14,
        6,
        'Orta',
        '2972 sayılı Kanun m. 19–20 uyarınca mahalli idareler seçimlerinde seçmenin elindeki birden fazla oy pusulasını (örneğin belediye başkanı, belediye meclisi, il genel meclisi/büyükşehir başkanı ve muhtarlık pusulalarını) sandığa atma şekli nasıldır?',
        [
          'Her seçim türü için ayrı ayrı dört farklı renkte zarf verilir ve dört ayrı sandığa atılır.',
          'Muhtarlık oyu ayrı sandığa, belediye oyları tek sandığa atılır.',
          'Seçmen kendisine verilen ilgili seçimlere ait bütün oy pusulalarını tercihini yaptıktan sonra tek bir oy zarfına koyar ve tek sandığa atar.',
          'Oy pusulaları zarfa konulmadan doğrudan katlanıp sandık deliğinden atılır.',
          'Büyükşehir belediye başkanlığı oy pusulası ilçe seçim kuruluna posta ile gönderilir.'
        ],
        2,
        '2972 sayılı Kanun m. 19–21 ve YSK uygulamasına göre mahalli idareler genel seçimlerinde seçmen, oy kullanacağı tüm mahalli idare türlerine ait oy pusulalarını (farklı renklerde basılan birleşik oy pusulaları + muhtarlık pusulası) **tek bir zarfın** içine koyarak aynı tek seçim sandığına atar.',
        '2972 s. K. m. 19–21'
      ),
      q(
        14,
        7,
        'İleri',
        'Olay: (P) ilçesindeki 1018 numaralı sandıkta bir seçmen, belediye meclisi birleşik oy pusulasında (A) Partisi sütunundaki boş daireye "TERCİH/EVET" mührünü basmış ancak mührün mürekkebi yoğun olduğundan pusulayı ortadan katladığında mürekkep karşı taraftaki (B) Partisi sütununa da iz (bulaşma) bırakmıştır. Karşı taraftaki izde mührün kazınmış/düzgün basılmış şekli yerine ters yansıması açıkça görülmektedir.\n\n298 sayılı Kanun m. 103 ve YSK genelgeleri uyarınca bu oy pusulasının geçerliliği hakkında hangisi doğrudur?',
        [
          'Katlamadan kaynaklanan mürekkep bulaşması veya ters iz, seçmenin gerçek iradesinin açıkça (A) Partisine basılı mühürde olduğunu gösterdiğinden pusula geçerli sayılır ve oy (A) Partisine yazılır.',
          'İki parti sütununda birden mürekkep göründüğü için pusula kesinlikle geçersizdir.',
          'Oy iki partiye yarımşar oy olarak bölünür.',
          'Bu durumdaki bütün pusulalar sandık kurulunca yakılır.',
          'Mühür karşı tarafa bulaştığı için zarftaki diğer seçimler de geçersiz sayılır.'
        ],
        0,
        '298 sayılı Kanun m. 103 ve YSK’nın oy sayım ilkeleri gereğince; birleşik oy pusulasının katlanması sonucu "TERCİH/EVET" mührünün diğer kısma bulaşması (ters iz çıkması) hâlinde, asıl mühür basılan yer açıkça belli oluyorsa o pusula **geçersiz sayılmaz**, asıl basılan parti/aday lehine geçerli sayılır.',
        '298 s. K. m. 103; 2972 s. K. m. 22'
      ),
      q(
        14,
        8,
        'İleri',
        'Olay: (R) mahallesinde muhtarlık seçimi için oy pusulası hazırlanırken adaylardan biri, kendi soyadını ve azalarının isimlerini koyu siyah mürekkeple beyaz kâğıda bastırmış; ancak pusulada hem muhtar adayının adı hem de 4 ihtiyar heyeti üyesi adayının adları alt alta yazılmıştır. Seçmenlerden biri, yalnızca muhtar adayının üstündeki ismin üzerine kalemle tik atıp ihtiyar heyeti adaylarından birinin ismini çizerek yerine başka bir mahalle sakininin adını el yazısıyla yazmıştır.\n\n2972 sayılı Kanun m. 30–32 ve 298 sayılı Kanun çerçevesinde bu muhtarlık pusulasının hukuki durumu nedir?',
        [
          'Muhtarlık pusulası mühürsüz olduğu için tamamen geçersizdir.',
          'Birleşik oy pusulası olmadığı için elle çizme yapılırsa bütün zarf iptal olur.',
          'El yazısı yalnızca muhtarlıkta yasaktır, bu pusula tümüyle çöpe atılır.',
          'Muhtarlık seçiminde seçmenler yalnızca boş kâğıda yazı yazabilir, matbu pusula yasaktır.',
          'Muhtarlık ve ihtiyar heyeti/meclisi seçiminde birleşik oy pusulası bulunmayıp aday pusulaları kullanıldığından, seçmenin elindeki pusulada isim çizip diğer adaydan/seçilme şartını taşıyan kişiden yazması veya değişiklik yapması (özel kimlik belirtici işaret koymamak kaydıyla) usule aykırı değildir ve yazılan/kalan isimler açısından geçerli sayılır.'
        ],
        4,
        '2972 sayılı Kanun m. 20 ve 30–32 gereğince muhtarlık ve ihtiyar heyeti seçiminde birleşik oy pusulası yoktur ve "EVET/TERCİH" mührü basılmaz; seçmen adayların bastırdığı pusulayı kullanabileceği gibi beyaz kâğıda isimleri kendisi de yazabilir veya matbu pusuladaki ihtiyar heyeti üyelerinden istemediklerini çizip başka isim yazabilir (kimliğini belli edici özel işaret koymadıkça).',
        '2972 s. K. m. 20, 30–32'
      ),
      q(
        14,
        9,
        'İleri',
        'Olay: (D) ilçesinin büyükşehir belediye başkanlığı seçimine ait oy pusulasının arka yüzünde sandık kurulu mührünün bulunmadığı, buna karşılık oy zarfının üzerinde sandık kurulu mührü ile ilçe seçim kurulu mührünün tam olduğu sayım sırasında fark edilmiştir.\n\n298 sayılı Kanun m. 103 (7102 sayılı Kanun değişikliği sonrası mühürsüz pusula/zarf kuralı) uyarınca bu oyun geçerliliği hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Arka yüzünde sandık kurulu mührü olmayan her pusula kesinlikle geçersizdir.',
          '298 sayılı Kanun m. 101–103’ün güncel hükmü uyarınca, sandık kurulunca verilen biçim ve renkteki oy pusulasının arka yüzünün sandık kurulunca mühürlenmesinin unutulmuş/ihmal edilmiş olması tek başına o pusulayı geçersiz kılmaz (ancak zarfta YSK filigranı ve ilçe seçim kurulu mührünün eksikliği ile sandık kurulu ihmali dışı sahte/dışarıdan getirilmiş pusulalar geçersizdir).',
          'Mühür unutulduğu için seçmenlerin tamamı bir hafta sonra tekrar oy kullanır.',
          'Sandık başkanı pusulanın arkasını sayım masasında hemen imzalayıp mühürlerse ancak o zaman geçer.',
          'Sadece muhtarlık pusulası geçersiz sayılır, diğerleri sayılır.'
        ],
        1,
        '298 sayılı Kanun m. 101 ve 103’te yapılan 7102 sayılı Kanun değişikliğiyle, yetkili seçim kurulunca bastırılmış ve sandık kurulunca seçmene verildiği anlaşılan oy pusulalarının arkasının sandık kurulu tarafından mühürlenmesinin ihmal edilmesi tek başına geçersizlik sebebi olmaktan çıkarılmıştır (mühürsüz zarflarda ise sandık kurulunun ihmali dışında dışarıdan getirildiği anlaşılanlar geçersiz sayılır).',
        '298 s. K. m. 101, 103; 2972 s. K. m. 22'
      ),
      q(
        14,
        10,
        'İleri',
        'Olay: (L) ilçesindeki sandıkta belediye meclisi seçimine ait oy pusulası incelenirken, seçmenin bir siyasi partinin sütunu içinde yer alan "TERCİH" mührünü, hem partinin ambleminin altına hem de aynı partinin sütunu içindeki daireye (aynı partinin alanı içinde kalmak şartıyla iki kez) bastığı görülmüştür.\n\n298 sayılı Kanun m. 103 ve YSK sayım kuralları gereğince aynı parti alanına birden fazla mühür basılmasının sonucu nedir?',
        [
          'Bir pusulaya iki kez mühür basıldığı için oy kesinlikle geçersizdir.',
          'O partiye bu pusula nedeniyle 2 oy birden yazılır.',
          'Seçmen aynı partiye vurduğu için yalnızca %50’si (yarım oy) geçerlidir.',
          'Aynı siyasi partiye veya aynı bağımsız adaya ayrılan alan içine birden fazla "TERCİH/EVET" mührü basılmış olması seçmenin iradesini tereddütsüz biçimde o parti lehine gösterdiğinden pusula geçerli sayılır (tek oy yazılır).',
          'Sandık kurulu tutanakla bunu karakola bildirir ve oy iptal edilir.'
        ],
        3,
        '298 sayılı Kanun m. 103 gereğince aynı siyasi partinin veya aynı bağımsız adayın ayrılan alanı (sütunu) içinde kalmak şartıyla birden fazla kez "EVET/TERCİH" mührü basılmış olması oyunu geçersiz kılmaz; başka bir partinin alanına taşmadıkça seçmenin tercihi açık olduğu için o partiye 1 geçerli oy olarak sayılır.',
        '298 s. K. m. 103; 2972 s. K. m. 22'
      ),
      q(
        14,
        11,
        'İleri',
        'Olay: (G) ilçesinde ilçe belediye meclisi seçiminde bir seçmen, (A) Partisi sütununun üst tarafına ve (B) Partisi sütununun üst tarafına ayrı ayrı iki "TERCİH" mührü basarak iki partiye birden oy vermiş, ancak büyükşehir belediye başkanlığı pusulasına tek mühür basmıştır.\n\n2972 sayılı Kanun m. 22 ve 298 sayılı Kanun m. 103 çerçevesinde bu zarftaki pusulaların değerlendirmesi nasıldır?',
        [
          'İlçe belediye meclisi pusulası birden fazla partiye mühür basıldığı için geçersiz sayılır; büyükşehir belediye başkanlığı pusulası ise usulüne uygun olduğundan geçerli sayılır.',
          'İki partiye basıldığı için o zarftaki bütün seçimler (büyükşehir dâhil) geçersiz sayılır.',
          'Belediye meclisi pusulasında soldaki parti tercih edilmiş sayılır.',
          'Her iki partiye de yarımşar oy yazılır.',
          'Büyükşehir başkanlığı pusulası da yalnızca meclis oyu geçerliyse geçerli olur.'
        ],
        0,
        '298 m. 103 ve 2972 m. 22 uyarınca birleşik oy pusulasında birden fazla partinin/bağımsız adayın sütununa (veya aradaki boş çizgiye hangi partiye olduğu anlaşılmayacak şekilde) mühür basılması o pusulayı geçersiz kılar. Ancak aynı zarf içindeki diğer mahalli idare seçimine ait (büyükşehir belediye başkanlığı) usulüne uygun tek pusula bundan etkilenmez ve geçerli sayılır.',
        '2972 s. K. m. 22; 298 s. K. m. 103'
      ),
      q(
        14,
        12,
        'İleri',
        'Olay: (H) ilçesi seçim sandığında oy kullanma saati bitiminden 15 dakika önce sandık başına gelen seçmenlerin kapıda uzun bir kuyruk oluşturduğu görülmüştür. Saat 17.00’ye geldiğinde sırada hâlen 25 seçmen beklemektedir. Sandık kurulu başkanı "Saat 17.00 oldu, kapıyı kapatıyorum, kimse oy veremez" demiştir.\n\n298 sayılı Kanun m. 96 ve 2972 m. 21 uyarınca oy verme süresinin bitiminde sırada bekleyen seçmenler hakkındaki kural nedir?',
        [
          'Saat tam 17.00’de kuyrukta bekleyenler kesinlikle oy kullanamaz.',
          'Kuyruktakiler ertesi gün gelip oy kullanırlar.',
          'Oy verme süresinin bittiği saatte sandık başında oy vermek üzere bekleyen seçmenler varsa, sandık kurulu başkanı bunları sayar ve kimliklerini alıp sırayla oylarını kullandırdıktan sonra sandığı kapatır; saat 17.00’den sonra gelenler ise oy veremez.',
          'Kuyruktaki seçmenlerin yalnızca yarısı kurayla oy kullanabilir.',
          'Sandık kurulu oybirliğiyle karar alırsa oy verme süresini gece 24.00’e kadar yeni gelenlere de açabilir.'
        ],
        2,
        '298 sayılı Kanun m. 96 uyarınca oy verme süresinin (örneğin 17.00 veya doğu illerinde 16.00) sona erdiği anda sandık başında oy vermek üzere sırada bekleyen seçmenler varsa, sandık kurulu başkanı bunları sayarak adlarını ve kimliklerini tespit eder ve oylarını kullandırmaya devam eder; süre bitiminden sonra gelenlere ise oy kullandırılmaz.',
        '298 s. K. m. 96; 2972 s. K. m. 21'
      ),
      q(
        14,
        13,
        'İleri',
        'Olay: (N) ilindeki bir seçim sandığında sayım yapılırken il genel meclisi oy pusulasının zarfın içinden hiç çıkmadığı, zarfta yalnızca belediye başkanı ve belediye meclisi oy pusulalarının bulunduğu görülmüştür. Bu durumun sebebi seçmenin il genel meclisi pusulasını bilerek zarfa koymamasıdır.\n\n2972 sayılı Kanun m. 22 ve sayım esaslarına göre zarfta dört pusuladan birinin eksik çıkmasının hukuki sonucu nedir?',
        [
          'Bütün pusulalar tam olmadığı için zarftaki diğer iki oy da geçersiz sayılır.',
          'Sandık kurulu seçmeni bulup il genel meclisi pusulasını sonradan tamamlattırır.',
          'Eksik olan il genel meclisi oyu otomatik olarak birinci partiye yazılır.',
          'Seçmene oy kullanmadığı için derhal hapis cezası verilir.',
          'Zarftan dört seçimden yalnızca ikisine ait geçerli oy pusulası çıkması o zarftaki mevcut pusulaları geçersiz kılmaz; çıkan geçerli pusulalar kendi seçim türleri için sayılır, zarfa konulmayan seçimde ise o seçmen oy kullanmamış (sayılmamış) olur.'
        ],
        4,
        'Mahalli idareler seçiminde tek zarfta birden fazla seçim türüne ait pusula bulunur. Seçmenin bunlardan birini zarfa koymaması (veya yalnızca bir kısmı için tercih yapıp diğerlerini zarfa koymaması) zarf içindeki diğer usulüne uygun pusulaların geçerliliğini etkilemez.',
        '2972 s. K. m. 21–22; 298 s. K. m. 103'
      ),
      q(
        14,
        14,
        'Orta',
        '2972 sayılı Kanun m. 20 ve m. 22 uyarınca belediye başkanı, belediye meclisi ve il genel meclisi birleşik oy pusulalarının basımı ve partilerin oy pusulasındaki sırasının belirlenmesiyle ilgili aşağıdakilerden hangisi doğrudur?',
        [
          'Partilerin sırası alfabe sırasına göre kaymakamlıkça belirlenir.',
          'Siyasi partilerin birleşik oy pusulasındaki yerleri Yüksek Seçim Kurulu tarafından çekilen ad çekme (kura) ile belirlenir ve pusulalar YSK/ilçe seçim kurullarınca bastırılır.',
          'En çok oyu olan parti her zaman birinci sırada yer alır.',
          'Oy pusulalarını her siyasi parti kendi matbaasında bastırıp sandıklara bırakır.',
          'Bağımsız adayların adı daima partilerin sol başında en ilk sıraya yazılır.'
        ],
        1,
        '2972 m. 20 ve 298 sayılı Kanun uyarınca seçime katılacak siyasi partilerin birleşik oy pusulasındaki sıralaması YSK tarafından yapılan ad çekme (kura) ile belirlenir; bağımsız adaylar ise partilerin sağında (sonunda) yer alır. Birleşik oy pusulalarının basımı ve dağıtımı yetkili seçim kurullarınca (YSK koordinasyonunda) gerçekleştirilir.',
        '2972 s. K. m. 20; 298 s. K.'
      ),
      q(
        14,
        15,
        'İleri',
        'Olay: (V) ilçesinin bir sandığında sayım döküm esnasında sandıktan çıkan toplam zarf sayısının 312 olduğu, buna karşılık sandık seçmen listesinde oy kullanan seçmen imzası sayısının 310 olduğu tespit edilmiştir (2 adet fazla zarf çıkmıştır).\n\n298 sayılı Kanun m. 98 ve 2972 m. 21–22 uyarınca sandıktan çıkan zarf sayısı ile oy kullanan seçmen sayısının tutmaması durumunda sandık kurulunun izleyeceği yasal yöntem nedir?',
        [
          'Sandıktaki bütün oylar (312 zarfın tamamı) iptal edilip o sandıkta yeniden seçim yapılır.',
          'En son oy kullanan 2 seçmenin imzası silinir.',
          'Fazla çıkan 2 zarfın içindeki oylar yalnızca muhtarlık seçiminden düşülür.',
          'Önce usulüne uygun olmayan (mühürsüz/sahte vb.) zarflar varsa ayrılır; buna rağmen zarf sayısı imza sayısından hâlâ fazla ise (örneğin 2 fazla) sandık kurulu başkanı kapalı zarflar arasından gelişigüzel fazla çıkan sayıda (2) zarfı açmadan çekip yakarak imha eder ve tutanağa geçirir.',
          'Fazla zarflar açılır, içindeki boş olanlar atılıp dolu olanların tamamı sayılır.'
        ],
        3,
        '298 sayılı Kanun m. 98’in kesin emri uyarınca sandıktan çıkan zarf sayısı oy veren seçmen sayısını aşarsa önce geçersiz/usulüne aykırı zarflar ayrılır; hâlen fazlalık varsa eşitliği sağlamak üzere sandık kurulu başkanı tarafından zarflar açılmadan gelişigüzel fazla sayı kadar zarf çekilip derhal yakılarak imha edilir ve durum tutanağa yazılır.',
        '298 s. K. m. 98; 2972 s. K. m. 22'
      ),
      q(
        14,
        16,
        'İleri',
        'Olay: (Z) ilçesinde yapılan seçimlerde sandık kurulu, oy verme saatleri boyunca hiçbir seçmenin oy pusulasının fotoğrafını çekmemesi için kabinlere cep telefonuyla girilmesini yasaklamıştır. Buna rağmen bir seçmen kabinde oy pusulasının fotoğrafını çekerken görevlilerce fark edilmiştir.\n\n298 sayılı Kanun m. 92–93 ve gizli oy ilkesi uyarınca cep telefonu/fotoğraf çekimi yasağı hakkında hangisi doğrudur?',
        [
          'Her seçmen kendi oyunun fotoğrafını çekip sosyal medyada paylaşma hakkına sahiptir.',
          '298 m. 92 ve YSK kararları uyarınca cep telefonu, fotoğraf veya film makinesi gibi görüntü kaydedici cihazlarla oy verme kabinine girilmesi kesinlikle yasaktır; ihlal edenin oy kullanma sırasındaki bu eylemi suç/kabahat ve oy gizliliğinin ihlali niteliğindedir (görüntüsü tespit edilen pusula sayım öncesi usulüne göre iptal/tutanak işlemine konu olur).',
          'Fotoğraf çekmek yalnızca bağımsız adaylara oy verilirken yasaktır.',
          'Sandık kurulu seçmenin telefonuna el koyup 1 yıl boyunca saklama hakkına sahiptir.',
          'Fotoğraf çekilmesi o sandıktaki bütün diğer seçmenlerin oylarını da iptal ettirir.'
        ],
        1,
        '298 sayılı Kanun ve YSK’nın her seçim öncesi yayımladığı genelgeler uyarınca oy satın alma ve baskıyı önlemek (gizli oy ilkesini korumak) için kapalı oy verme yerine cep telefonu, fotoğraf makinesi vb. cihazlarla girmek ve görüntü almak kesin olarak yasaktır.',
        '298 s. K. m. 92–93; Anayasa m. 67'
      ),
      q(
        14,
        17,
        'İleri',
        'Olay: (C) belediyesi seçiminde, birleşik oy pusulasının üzerinde yer alan (B) Partisinin belediye başkanı adayı seçimlere 4 gün kala trafik kazasında vefat etmiştir. Oy pusulaları çoktan basılıp sandıklara dağıtıldığı için pusuladan ismin çıkarılması mümkün olmamıştır; buna karşılık parti yeni adayını kanuni sürede bildirmiştir.\n\n2972 sayılı Kanun ve YSK uygulaması uyarınca oy pusulalarının yeniden basılamadığı son günlerdeki aday değişikliği veya vefat durumunda oy pusulalarının geçerliliği nasıl sağlanır?',
        [
          'Ölen adayın adı pusulada kaldığı için o partiye verilen bütün oylar geçersiz sayılır.',
          'Oy verme günü il genelinde 1 ay ertelenir.',
          'Seçmenler ölen adayın üzerini tükenmez kalemle çizip yeni adayı yazmak zorundadır.',
          'Siyasi partinin süresinde bildirdiği yeni aday geçerli sayılır; yeniden oy pusulası basımına yetişilmeyen hâllerde YSK kararıyla eski pusuladaki o parti sütununa basılan oylar partinin bildirdiği yeni aday için geçerli kabul edilerek sandık kurullarınca tutanakla ilan edilir.',
          'Yeni aday bildirilemez, seçimde yalnızca diğer partiler yarışır.'
        ],
        3,
        '2972 sayılı Kanun m. 15–16 ve 298 sayılı Kanun kapsamında oy pusulalarının basımından sonra meydana gelen ölüm veya kesin aday değişikliğinde, partinin yasal süre içinde bildirdiği yeni adayın seçime katılması sağlanır ve YSK kararıyla mevcut basılı oy pusulalarında o partiye atılan oylar yeni adaya yazılmış sayılır.',
        '2972 s. K. m. 15–16, 20'
      ),
      q(
        14,
        18,
        'İleri',
        'Olay: (F) ilinin bir köyünde yapılan muhtarlık ve ihtiyar meclisi seçimlerinde, köyün tek muhtar adayı bulunmakta olup seçim sabahı başka bir aday da ortaya çıkmamıştır. Bazı köylüler "Tek aday varsa seçim yapmaya gerek yok, direkt mazbata verilsin" demiştir.\n\n2972 sayılı Kanun ve Anayasa m. 67–127 uyarınca tek adaylı seçimde sandık kurulması ve oylama zorunluluğu hakkında hangisi doğrudur?',
        [
          'Tek aday dahi olsa seçim demokratik meşruiyetin ve seçme hakkının gereği olarak sandık kurularak yapılır; en az bir geçerli oy almasıyla seçim sonuçlanır ve tutanağa bağlanır (sandık kurulmadan mazbata verilemez).',
          'Tek adaylı seçimlerde sandık kurulmaz, kaymakam mazbatayı doğrudan imzalar.',
          'Tek aday olduğu için köy muhtarlığı 5 yıllığına il özel idaresine devredilir.',
          'Tek adayın seçilebilmesi için köydeki seçmenlerin %100’ünün oy vermesi şarttır.',
          'Tek aday varsa ihtiyar meclisi muhtarı kura ile belirler.'
        ],
        0,
        'Anayasa m. 67 ve 127 ile 2972 sayılı Kanun’da seçimsiz atama yoktur. Bir mahalli idare biriminde (muhtarlıkta veya belediye başkanlığında) tek aday kalmış olsa dahi oy verme günü sandık kurulur, seçmenler oylarını kullanır ve en az bir geçerli oyla dahi olsa seçim sonuçları sandık tutanağı ile belirlenerek mazbata verilir.',
        '2972 s. K. m. 2, 21, 30; Anayasa m. 67'
      ),
      q(
        14,
        19,
        'İleri',
        'Olay: (E) ilçesinde oy sayımı yapılırken ilçe belediye meclisi birleşik oy pusulasında bir seçmenin "TERCİH" mührünü hiç basmadığı, bunun yerine kendi şahsi tükenmez kalemiyle (A) Partisinin kutucuğunun içine "EVET" yazdığı görülmüştür.\n\n298 sayılı Kanun m. 103 uyarınca mühür yerine kalemle "EVET" yazılmış birleşik oy pusulasının akıbeti nedir?',
        [
          'Seçmenin iradesi anlaşıldığı için pusula geçerlidir.',
          'Sandık başkanı tükenmez kalemin üstüne mühür basarsa geçerli sayılır.',
          '298 m. 103 uyarınca birleşik oy pusulalarında yalnızca sandık kurulunca verilen "TERCİH" veya "EVET" mührünün basılması zorunludur; mühür yerine kalemle yazı yazılması, işaret konması veya çizik atılması o oy pusulasını geçersiz kılar.',
          'Tükenmez kalem siyah renkliyse geçerli, kırmızıysa geçersiz sayılır.',
          'Yalnızca muhtarlık değil belediye meclisi pusulaları da elle yazılabilir.'
        ],
        2,
        '298 sayılı Kanun m. 103’ün açık hükmü uyarınca birleşik oy pusulalarında "TERCİH" veya "EVET" mührü dışında herhangi bir imza, yazı, özel işaret veya kalemle işaretleme bulunması oy pusulasını geçersiz kılar (sadece birleşik oy pusulası kullanılmayan muhtarlık pusulalarında el yazısı geçerlidir).',
        '298 s. K. m. 103; 2972 s. K. m. 20–22'
      ),
      q(
        14,
        20,
        'İleri',
        '2972 sayılı Kanun’un 19–22. maddeleri ve 298 sayılı Kanun’un sayım kuralları birlikte değerlendirildiğinde aşağıdaki durumların hangisinde o zarftaki "bütün seçim türlerine ait oylar" istisnasız geçersiz sayılır?',
        [
          'Aynı zarftan ilçe belediye başkanlığına ait iki farklı partinin oy pusulasının çıkması',
          'Aynı zarftan yalnızca belediye başkanı ve belediye meclisi pusulasının çıkıp muhtarlık pusulasının hiç çıkmaması',
          'Birleşik oy pusulasının katlanması sırasında "EVET" mührünün karşıdaki partinin alanına bulaşarak ters iz bırakması',
          'Aynı zarftan aynı seçime ait aynı siyasi partinin iki adet mühürlü oy pusulasının çıkması',
          'Aynı zarftan oy pusulalarının yanında seçmenin kimliğini veya özel bir işareti/propagandayı gösteren yazılı bir not kâğıdının çıkması'
        ],
        4,
        '298 m. 103 ve 2972 m. 22 ayrımı çok nettir: (A) şıkkında yalnızca ilçe belediye başkanlığı geçersizdir, diğer seçimler geçerlidir; (B) şıkkında çıkan 2 pusula geçerlidir; (C) şıkkında katlama izi pusulayı geçersiz kılmaz; (D) şıkkında aynı partiye ait iki pusulanın biri geçerli sayılır. Ancak (E) şıkkında zarftan oy pusulası dışında yazılı not/yabancı madde çıkması gizli oy ihlali olduğu için **zarftaki tüm oy pusulalarını geçersiz kılar**.',
        '2972 s. K. m. 22; 298 s. K. m. 103'
      )
    ]
  }
];
