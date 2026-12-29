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

export const LAW_6360_P11_12: AnayasaTestPack[] = [
  {
    id: 'kanun-6360-test-11',
    testNumber: 11,
    title: 'Test 11 · Yeni Büyükşehirlerin Kurulması, İÖİ, Belde ve Köylerin Kaldırılması',
    articleRange: 'm. 1 & 6447 s. K.',
    focusSummary:
      '6360 sayılı Kanun ile 13 (6447 sayılı Kanunla Ordu dâhil 14) yeni büyükşehir belediyesinin kurulması ve toplam sayının 30’a çıkması, eski 14 büyükşehrin sınırlarının il mülki sınırına genişletilmesi, 30 ilde il özel idareleri, bucaklar, belde belediyeleri ve köylerin kaldırılması ile 51 ilde nüfusu 2.000’in altındaki beldelerin köye dönüştürülmesi.',
    durationMinutes: 25,
    questions: [
      q(
        11,
        1,
        'İleri',
        'Olay: Kaymakamlık sınavına hazırlanan bir aday, 6360 sayılı Kanunun yürürlüğe girmesi öncesindeki ve sonrasındaki büyükşehir belediyesi yapısını karşılaştırmaktadır:\n(I) 6360 sayılı Kanun m. 1 ile doğrudan 14 ilde büyükşehir belediyesi kurulmuştur.\n(II) Önceden büyükşehir statüsünde bulunan 16 ilden yalnız İstanbul ve Kocaeli il mülki sınırına sahipti; kalan 14 büyükşehrin sınırları da 6360 m. 1/2 ile il mülki sınırına genişletilmiştir.\n(III) 6447 sayılı Kanun ile Ordu ilinin de eklenmesiyle Türkiye’deki büyükşehir belediyesi sayısı 30’a ulaşmıştır.\n\nYukarıdaki ifadelerden hangileri doğrudur?',
        [
          'Yalnız I',
          'I ve II',
          'II ve III',
          'I ve III',
          'I, II ve III'
        ],
        2,
        '6360 sayılı Kanunun 1. maddesi ile doğrudan **13 ilde** (Aydın, Balıkesir, Denizli, Hatay, Malatya, Manisa, Kahramanmaraş, Mardin, Muğla, Tekirdağ, Trabzon, Şanlıurfa, Van) büyükşehir belediyesi kurulmuş; Ordu ise 6447 sayılı Kanun ile büyükşehir yapılarak toplam sayı 30’a ulaşmıştır (I yanlıştır). Önceki 16 BŞB’den İstanbul ve Kocaeli dışındaki 14 BŞB’nin sınırları da il mülki sınırına çıkarılmıştır (II ve III doğrudur).',
        '6360 s. K. m. 1; 6447 s. K. m. 1'
      ),
      q(
        11,
        2,
        'İleri',
        'Olay: Büyükşehir olmayan bir ilin (K) belde belediyesinin ADNKS sonuçlarına göre nüfusu 1.840 olarak açıklanmıştır. Aynı ilde nüfusu 2.350 olan başka bir (L) belde belediyesi daha vardır. İlin büyükşehir statüsü bulunmamaktadır.\n\n6360 sayılı Kanun m. 1/4 uyarınca (K) ve (L) belde belediyelerinin hukuki statüsünde nasıl bir değişiklik meydana gelmiştir?',
        [
          'Büyükşehir olmayan 51 ilde dahi nüfusu 2.000’in altında olan belde belediyelerinin tüzel kişiliği 6360 m. 1/4 ile kaldırılarak köye dönüştürülmüştür; dolayısıyla (K) köy statüsüne geçerken, nüfusu 2.000’in üzerindeki (L) belde belediyesi tüzel kişiliğini korur.',
          'Büyükşehir olmayan illerde hiçbir belde belediyesinin tüzel kişiliği kaldırılmamıştır.',
          'Hem (K) hem de (L) belde belediyeleri köye dönüştürülmüştür.',
          '(K) beldesi komşu ilçe belediyesine mahalle olarak katılmıştır.',
          '(K) ve (L) belediyeleri birleştirilerek büyükşehir belediyesi kurulmuştur.'
        ],
        0,
        '6360 sayılı Kanun m. 1 yalnızca 30 büyükşehir ilini değil, diğer 51 ili de etkilemiştir. Kanunun 1. maddesinin 4. fıkrası ile ekli listede yer alan ve nüfusu 2.000’in altında bulunan (büyükşehir olmayan illerdeki) belde belediyelerinin tüzel kişilikleri ilk mahalli idareler genel seçiminde kaldırılarak köye dönüştürülmüştür.',
        '6360 s. K. m. 1/4'
      ),
      q(
        11,
        3,
        'İleri',
        'Olay: 6360 sayılı Kanun uyarınca büyükşehir belediyesi kurulan Aydın ilinin (S) ilçesinde bulunan tüm köy tüzel kişilikleri ile belde belediyelerinin tüzel kişilikleri sona erdirilmiştir. Bu yerleşim birimlerinin yeni idari statüsü ile bağlı oldukları merci hakkında araştırma yapılmaktadır.\n\n6360 sayılı Kanun m. 1/3 uyarınca Aydın ilinde tüzel kişiliği kaldırılan bu köy ve beldeler hakkında hangisi doğrudur?',
        [
          'Köyler doğrudan büyükşehir belediyesinin özel birimine, beldeler ise il özel idaresine devredilmiştir.',
          'Köyler mahalle olurken beldeler ayrı ilçe statüsü kazanmıştır.',
          'Köylerin tüzel kişiliği kalksa da muhtarlık ve köy ihtiyar meclisi statüsü aynen devam etmiştir.',
          'Beldeler tüzel kişiliğini koruyarak büyükşehir belediyesine bağlı alt kademe belediyesi olmuştur.',
          'Köyler mahalle olarak, belde belediyeleri ise belde ismiyle tek mahalle olarak (mevcut mahalleleri aynı isimle kalmak suretiyle) bağlı bulundukları ilçenin belediyesine katılmıştır.'
        ],
        4,
        '6360 sayılı Kanun m. 1/3 uyarınca büyükşehir sınırları içine alınan illerdeki köylerin ve belde belediyelerinin tüzel kişilikleri kaldırılmış; köyler **mahalle olarak**, belediyeler ise **belde ismiyle tek mahalle olarak** (varsa birden fazla mahallesi ilçe belediyesi mahallelerine dönüştürülerek) bağlı oldukları ilçe belediyesine katılmıştır.',
        '6360 s. K. m. 1/3'
      ),
      q(
        11,
        4,
        'Orta',
        '6360 sayılı Kanun m. 1/5 uyarınca Türkiye genelindeki toplam 81 ilden kaç tanesinde il özel idarelerinin tüzel kişiliği kaldırılmıştır ve bu illerde il özel idaresi yerine hangi yapı kurulmuştur?',
        [
          '14 ilde kaldırılmış — Bölge Kalkınma İdaresi',
          '30 büyükşehir ilinde (6447 dâhil) kaldırılmış — Valilik bünyesinde Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB)',
          '30 ilde kaldırılmış — Büyükşehir Özel İdaresi (tüzel kişilikli)',
          '81 ilin tamamında kaldırılmış — İl İdare Kurulu',
          '26 ilde kaldırılmış — Kaymakamlıklar Birliği'
        ],
        1,
        '6360 sayılı Kanun m. 1/5 ve m. 34 (3152 m. 28/A) uyarınca 29 (6447 sayılı Kanunla Ordu’nun eklenmesiyle **30**) büyükşehir belediyesi bulunan ilde il özel idarelerinin tüzel kişilikleri kaldırılmış, bakanlık ve merkezi idare yatırımlarının yürütülmesi ve koordinasyonu için ise tüzel kişiliği bulunmayan ve valiye bağlı **Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB)** kurulmuştur.',
        '6360 s. K. m. 1/5, 34; 6447 s. K.'
      ),
      q(
        11,
        5,
        'İleri',
        'Olay: Bir önceki sorudan hareketle büyükşehir statüsündeki 30 ilde il özel idarelerinin kaldırılması, bu illerdeki mülki idare teşkilatında başka bir yerel kademenin de ortadan kalkmasına yol açmıştır. 6360 sayılı Kanunun 1. maddesinin 6. fıkrası ile büyükşehir il sınırlarında tüzel kişiliği olsun veya olmasın kaldırılan bir başka idari/mülki birim aşağıdakilerden hangisidir?',
        [
          'İlçe özel idareleri',
          'Bölge valilikleri',
          'İlçe kaymakamlıkları',
          'Bucak teşkilatları',
          'Mahalle ihtiyar heyetleri'
        ],
        3,
        '6360 sayılı Kanun m. 1/6 hükmüne göre birinci ve ikinci fıkralarda sayılan illerde (yani 30 büyükşehir belediyesi ilinde) **bucaklar ve bucak teşkilatları kaldırılmıştır**. (Bucak teşkilatının Türkiye genelindeki diğer illerde fiili tasfiyesi de daha sonraki mevzuatla tamamlanmış olmakla birlikte 6360 m. 1/6 hükmü doğrudan 30 büyükşehri kapsar.)',
        '6360 s. K. m. 1/6'
      ),
      q(
        11,
        6,
        'İleri',
        'Olay: 6360 sayılı Kanunun 5. maddesi ile 5216 sayılı Büyükşehir Belediyesi Kanununun 4. maddesinde köklü bir değişiklik yapılarak yeni büyükşehir belediyesi kurulma şartları baştan düzenlenmiştir.\n\n6360 sayılı Kanun sonrası yürürlükte olan 5216 sayılı Kanun m. 4 uyarınca yeni bir büyükşehir belediyesi kurulabilmesi için gereken nüfus ve hukuki işlem şartı nedir?',
        [
          'Belediye sınırları içindeki nüfusu 500.000’i aşan her il Cumhurbaşkanı kararıyla büyükşehir olur.',
          'Toplam nüfusu **750.000’den fazla olan illerin** il belediyeleri **kanunla** büyükşehir belediyesine dönüştürülebilir (artık yalnızca il merkezi nüfusu değil tüm il nüfusu ve fiziksel yerleşim yerine il mülki sınırı esastır).',
          'Toplam nüfusu 1.000.000’u aşan iller İçişleri Bakanlığı onayıyla büyükşehir olur.',
          'En az 3 ilçesi bulunan ve il nüfusu 750.000’i aşan illerde il genel meclisi kararıyla kurulur.',
          '6360 sayılı Kanundan sonra yeni büyükşehir belediyesi kurulması tamamen yasaklanmıştır.'
        ],
        1,
        '6360 sayılı Kanunun 5. maddesi ile değiştirilen 5216 m. 4’e göre: "Toplam nüfusu **750.000’den fazla olan illerin** il belediyeleri **kanunla** büyükşehir belediyesine dönüştürülebilir." Böylece önceki dönemdeki belediye sınırı içinde 750.000 nüfus ve en az 3 ilçe/ilk kademe şartı yerine tüm il mülki sınırları nüfusu esas alınmıştır.',
        '6360 s. K. m. 5; 5216 s. K. m. 4'
      ),
      q(
        11,
        7,
        'İleri',
        'Olay: 6360 sayılı Kanun kapsamında büyükşehir olan iller ile büyükşehir statüsü kazanmayan iller arasında coğrafi ve idari bir sınıflandırma yapılmaktadır. Aşağıdaki beş ilden dördü 6360 sayılı Kanun (ve 6447 s. K.) ile büyükşehir belediyesi kurulmuş iller arasında yer alırken biri büyükşehir değildir.\n\nHangisi 30 büyükşehir ilinden biri DEĞİLDİR?',
        [
          'Malatya',
          'Mardin',
          'Tekirdağ',
          'Sivas',
          'Balıkesir'
        ],
        3,
        '6360 sayılı Kanun ile 13 il (Aydın, Balıkesir, Denizli, Hatay, Malatya, Manisa, Kahramanmaraş, Mardin, Muğla, Tekirdağ, Trabzon, Şanlıurfa, Van) ve 6447 sayılı Kanun ile Ordu büyükşehir yapılmıştır. **Sivas** ise il nüfusu 750.000 eşiğinin altında kaldığından 51 büyükşehir olmayan il (il özel idaresi bulunan il) arasında yer almaktadır.',
        '6360 s. K. m. 1; 6447 s. K.'
      ),
      q(
        11,
        8,
        'İleri',
        'Olay: 6360 sayılı Kanun ile köylerinin tüzel kişiliği kaldırılarak mahalle yapılan bir "orman köyünde" yaşayan köylüler, köy tüzel kişiliği sona erdiği için 6831 sayılı Orman Kanununun orman köylüsüne ve orman kooperatiflerine tanıdığı yakacak/yapacak odun ve istihdam haklarını kaybedip kaybetmeyecekleri konusunda endişelenmektedir.\n\n6360 sayılı Kanun Geçici m. 1/14 ve Ek düzenlemeler uyarınca mahalleye dönüşen orman köylülerinin hakları bakımından hangisi doğrudur?',
        [
          'Bu Kanunla mahalleye dönüşen eski orman köylerindeki köylülerin, şahıslara veya orman köylerini kalkındırma kooperatiflerine mevzuatla tanınmış olan orman hak ve menfaatleri (6831 s. K. m. 31, 32, 34 vd.) mahalleye dönüşseler dahi aynen korunur ve yararlanmaya devam ederler.',
          'Köy tüzel kişiliği kalktığı için orman köylüsü statüsü ve tüm ormancılık hakları tamamen sona erer.',
          'Yalnızca 5 yıl geçici süreyle yararlanırlar, sonrasında belediye meclisi hakları devralır.',
          'Bu haklar YİKOB’a devredilerek köylülere yalnız nakdi yardım yapılır.',
          'Orman köyleri büyükşehirlerde mahalle sayılmaz, eski köy statüsünde bırakılır.'
        ],
        0,
        '6360 sayılı Kanunun Geçici 1. maddesinin 14. fıkrası açıkça düzenlemiştir: Bu Kanuna göre mahalleye dönüşen eski orman köylerinde yaşayanlar ile orman köylerini kalkındırma kooperatiflerinin mevzuattan (6831 s. Kanun) doğan hak ve menfaatleri mahalleye dönüşme sebebiyle kaybolmaz; eskisi gibi devam eder.',
        '6360 s. K. Geçici m. 1/14'
      ),
      q(
        11,
        9,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlük tarihini düzenleyen 36. maddesi, Kanunun tüm maddelerini aynı anda yürürlüğe sokmamıştır; çünkü yeni kurulan büyükşehirlerin, ilçelerin ve kaldırılan tüzel kişiliklerin seçim takvimiyle uyumlu olması gerekmektedir.\n\n6360 sayılı Kanun m. 36 uyarınca büyükşehir ve yeni ilçelerin tüzel kişilik değişiklikleri ile köylerin/il özel idarelerinin kaldırılması hükümleri hangi tarihte yürürlüğe girmiştir?',
        [
          'Kanunun Resmî Gazete’de yayımlandığı gün (6 Aralık 2012) derhâl',
          'Yayımını takip eden 1 Ocak 2013 mali yılbaşında',
          'Yayımından 1 yıl sonra 6 Aralık 2013 tarihinde',
          'Anayasa Mahkemesinin iptal davası kararını verdiği tarihte',
          'Kanunun yayımından sonra yapılacak **ilk mahalli idareler genel seçiminde** (30 Mart 2014 tarihinde); yeni organ seçimleri ile devir hazırlıklarına ilişkin geçici hükümler ise yayımı tarihinde yürürlüğe girmiştir.'
        ],
        4,
        '6360 sayılı Kanun m. 36 uyarınca m. 1 ve m. 2’deki tüzel kişilik değişiklikleri (yeni BŞB ve yeni ilçelerin organlarının faaliyete geçmesi, İÖİ, belde ve köylerin kaldırılması) Kanunun yayımından sonraki **ilk mahalli idareler genel seçimiyle** (30 Mart 2014) yürürlüğe girerken; devir komisyonları, YİKOB altyapısı ve seçim hazırlıkları yayım tarihinde yürürlüğe konulmuştur.',
        '6360 s. K. m. 36'
      ),
      q(
        11,
        10,
        'İleri',
        'Olay: 6360 sayılı Kanun öncesinde (1984–2012 döneminde) bazı büyükşehir belediyelerinde (örneğin İstanbul ve Kocaeli dışındaki 14 eski BŞB’de) BŞB sınırları "merkezden belirli kilometre yarıçaplı pergel kuralı" ile belirleniyor; bu sınırın dışında kalan ilçeler il özel idaresine ve köylere tabi oluyordu.\n\n6360 sayılı Kanun m. 1/2 ile bu eski 14 büyükşehir belediyesi (Ankara, İzmir, Bursa, Adana, Antalya, Konya vb.) açısından getirilen temel yapısal değişiklik nedir?',
        [
          'Eski 14 büyükşehirde yalnızca nüfusu 100.000’in üstündeki ilçeler BŞB sınırına alınmıştır.',
          'Eski 14 büyükşehrin sınırları değiştirilmeyerek yalnızca yeni 13 ilin sınırları il sınırı yapılmıştır.',
          'İstanbul ve Kocaeli’de zaten uygulanmakta olan il mülki sınırı modeli eski 14 büyükşehre de teşmil edilerek 30 büyükşehrin tamamında büyükşehir belediyesi sınırı **il mülki sınırı** hâline getirilmiş ve bu illerdeki tüm ilçe belediyeleri büyükşehir ilçe belediyesine dönüştürülmüştür.',
          'Eski 14 büyükşehirde il özel idareleri korunmuş, yalnız yeni 13 ilde kaldırılmıştır.',
          'Pergel kuralı 50 km sabit yarıçapa çıkarılarak devam ettirilmiştir.'
        ],
        2,
        '6360 sayılı Kanunun en temel yapısal dönüşümü olan m. 1/2 ile eski 14 büyükşehrin pergel/merkez yarıçap sınırları kaldırılarak tüm 30 büyükşehir belediyesinin sınırı **il mülki sınırı** yapılmış, ildeki tüm ilçeler BŞB kapsamına alınmış ve bu illerdeki İÖİ ile köyler kaldırılmıştır.',
        '6360 s. K. m. 1/2'
      ),
      q(
        11,
        11,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 1/4 uyarınca büyükşehir olmayan 51 ilde nüfusu 2.000’in altında kaldığı için tüzel kişiliği kaldırılıp köye dönüştürülmesine karar verilen (Z) belde belediyesinin sınırları içinde 3 ayrı mahalle bulunmaktaydı.\n\nBu beldenin köye dönüştürülmesi sürecinde mahallelerinin ve taşınmazlarının akıbeti 6360 sayılı Kanun m. 1 ve Geçici m. 1’e göre nasıl şekillenmiştir?',
        [
          'Belde 3 ayrı köye bölünerek 3 ayrı muhtarlık kurulmuştur.',
          'Beldenin 3 mahallesi komşu ilçe belediyesine bağlanmıştır.',
          'Belde tüzel kişiliği YİKOB’a devredilmiştir.',
          'Mahalleler köy sayılmayıp doğrudan Tarım İl Müdürlüğüne verilmiştir.',
          'Belde belediyesi tüzel kişiliği kaldırılarak tek bir **köy tüzel kişiliğine** dönüştürülmüş (ancak birden fazla mahalle varsa Kanundaki listeye/kuruluşa göre köy olarak devam etmiş), belediyeye ait taşınır, taşınmaz ve varlıklar kurulan yeni köy tüzel kişiliğine (veya ilgili kamu idaresine/il özel idaresi gözetiminde) devredilmiştir.'
        ],
        4,
        '6360 m. 1/4 ve Geçici m. 1 uyarınca büyükşehir olmayan illerde tüzel kişiliği kaldırılarak köye dönüştürülen belediyelerdeki mahalleler birleştirilerek tek bir köy tüzel kişiliği hâline getirilir (özel liste istisnası saklı kalmak üzere) ve beldenin malvarlığı ile hak ve borçları Geçici m. 1’e göre yeni oluşan köy tüzel kişiliğine / il özel idaresine devir komisyonunca paylaştırılır.',
        '6360 s. K. m. 1/4; Geçici m. 1'
      ),
      q(
        11,
        12,
        'İleri',
        'Olay: 6360 sayılı Kanun öncesinde büyükşehir sınırları içinde görev yapan bazı alt kademe/ilçe belediyeleri bulunmaktaydı; ayrıca büyükşehir ilçe belediyelerinin sınırları içinde köyler yer almamaktaydı (İstanbul ve Kocaeli hariç, diğer 14 BŞB’nin dış ilçelerinde çok sayıda köy vardı).\n\n6360 sayılı Kanunun yürürlüğe girmesinden sonra Türkiye genelindeki mahalli idare türleri (Anayasa m. 127 kapsamındaki yerel yönetimler) açısından aşağıdaki değerlendirmelerden hangisi doğrudur?',
        [
          'Türkiye genelinde köy ve il özel idaresi yerel yönetim birimleri tamamen Anayasa’dan çıkarılarak kaldırılmıştır.',
          'Büyükşehir illerinde belediye dışında yalnızca köyler korunmuştur.',
          '30 büyükşehir ilinde il özel idaresi ve köy yerel yönetimleri kaldırıldığı için sadece büyükşehir belediyesi ve büyükşehir ilçe belediyeleri varken; kalan **51 ilde** Anayasa m. 127’deki üç mahalli idare biriminin tamamı (il özel idaresi, belediye ve köy) varlığını sürdürmektedir.',
          '51 ilde de il özel idareleri kaldırılmış, yalnız köyler bırakılmıştır.',
          '30 büyükşehir ilinde YİKOB, Anayasa m. 127 kapsamında yeni bir yerel yönetim birimi sayılır.'
        ],
        2,
        '6360 sayılı Kanun sonrasında Türkiye’de ikili bir yerel yönetim coğrafyası oluşmuştur: 30 büyükşehir ilinde il özel idaresi ve köy yoktur (sadece BŞB + ilçe belediyeleri vardır; YİKOB yerel yönetim değil merkezi idare taşra birimidir). 51 ilde ise il özel idaresi, belediyeler ve köyler varlığını korumaktadır.',
        '6360 s. K. m. 1; Anayasa m. 127'
      ),
      q(
        11,
        13,
        'Orta',
        '6360 sayılı Kanun m. 1 ve 6447 sayılı Kanun dikkate alındığında, Karadeniz Bölgesi’nde 6360 sayılı Kanunun ilk metninde bulunmayıp sonradan çıkarılan **6447 sayılı Kanun** ile büyükşehir belediyesi kurulan ve Merkez ilçesi "Altınordu" adını alan il aşağıdakilerden hangisidir?',
        [
          'Trabzon',
          'Ordu',
          'Samsun',
          'Rize',
          'Giresun'
        ],
        1,
        '6360 sayılı Kanun 13 ili büyükşehir yapmış, ardından 14 Mart 2013 tarihli ve **6447 sayılı Kanun** ile **Ordu** ili büyükşehir belediyesine dönüştürülerek merkez ilçesi **Altınordu** adını almıştır (Trabzon ise doğrudan 6360 s. K. içinde yer almış ve merkez ilçesi Ortahisar olmuştur).',
        '6360 s. K. m. 1; 6447 s. K. m. 1–2'
      ),
      q(
        11,
        14,
        'İleri',
        'Olay: Büyükşehir olmayan bir ilin sınırları içinde yer alan ve nüfusu 1.650 olduğu için 6360 m. 1/4 ile köye dönüştürülme listesine alınan (X) beldesi, bu duruma düşmemek için seçimden önce komşu (Y) köyünü sınırlarına katmak suretiyle nüfusunu 2.150’ye çıkardığını ileri sürerek tüzel kişiliğinin korunmasını talep etmiştir.\n\n6360 sayılı Kanunun 1. maddesinin 4. fıkrası ile Geçici madde hükümleri çerçevesinde bu durumun hukuki sonucu nedir?',
        [
          '6360 m. 1/4’teki köye dönüşme kararında Kanunun ekli listesi ve Kanunda esas alınan 2011 yılı ADNKS nüfus verisi temel alınmıştır; bu kapsamdaki belediyeler kanunla köye dönüştürülmüştür (yalnızca geçici sürede 5393 m. 8 birleşme işlemleriyle 2.000’in üzerine çıkıp çıkmadığına dair kanuni istisnalar dışında, genel ilçe/köy birleşmesi tek taraflı meclis kararıyla kanunun amir hükmünü bertaraf edemez).',
          'Nüfus 2.150 olduğu için belediye kendiliğinden BŞB statüsü kazanır.',
          'Köye dönüştürme kararı il genel meclisi tarafından otomatik iptal edilir.',
          'Nüfusu 2.000’in üzerine çıkan her yerleşim kaymakam kararıyla yeniden belediye olur.',
          '6360 sayılı Kanunda nüfus ölçütü 2.000 değil 5.000’dir.'
        ],
        0,
        '6360 m. 1/4 hükmü doğrudan ekli listede yer alan ve 2011 ADNKS sonuçlarına göre nüfusu 2.000’in altında kalan beldeleri kanunla köye dönüştürmüştür (5393 m. 8 birleşme prosedürleriyle kanuni süre içinde birleşip statüsünü koruyabilen istisnalar dışında tek taraflı nüfus artırımı talepleri kanuni listeyi değiştirmez; nitekim Danıştay/AYM önünde de bu husus tartışılmış ve kanun hükmü esas alınmıştır).',
        '6360 s. K. m. 1/4; 5393 s. K. m. 8, 11'
      ),
      q(
        11,
        15,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 1 ile büyükşehir statüsüne kavuşan Muğla ve Aydın illerindeki köylerin tüzel kişilikleri kaldırılmıştır. Muğla’daki eski (A) köyünde köy tüzel kişiliğine ait olan köy konağı, mera tahsis hakkı ve köy bütçesindeki nakit para yeni idari dönemde nasıl tasfiye edilmiştir?\n\n6360 sayılı Kanun m. 1 ve Geçici m. 1 çerçevesinde doğru olan işlem hangisidir?',
        [
          'Tüm köy malları doğrudan Hazineye (Maliye Bakanlığına) devredilir.',
          'Köy malları YİKOB’un mülkiyetine geçer.',
          'Köy konağı satılarak parası eski köy sakinlerine dağıtılır.',
          'Köy tüzel kişiliğinin sona ermesiyle köyün taşınır, taşınmaz ve nakit varlıkları ilgili ilçe belediyesine (ve hizmet türüne göre büyükşehir/ilgili kurumlara) Devir, Tasfiye ve Paylaştırma Komisyonu kararıyla devredilir; meralar ise eskisi gibi mahalle halkının yararlanmasına açık ortak mal (5393/4342 s. K.) niteliğini korur.',
          'Köyün borçları silinir, malları ise köy derneğine kalır.'
        ],
        3,
        '6360 m. 1 ve Geçici m. 1 uyarınca büyükşehirlerde tüzel kişiliği kaldırılan köylerin malvarlığı, alacak ve borçları Vali başkanlığındaki Devir, Tasfiye ve Paylaştırma Komisyonu kararıyla ilgili ilçe belediyesine veya büyükşehir/kamu idarelerine devredilir. Geçici m. 1/8 ve 4342 sayılı Mera Kanunu uyarınca köylerin/beldelerin mera ve yaylakları üzerindeki **yararlanma hakları** mahalle sakinleri lehine aynen devam eder.',
        '6360 s. K. m. 1; Geçici m. 1/1–8; 4342 s. K.'
      ),
      q(
        11,
        16,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesinden sonra, 51 büyükşehir olmayan ilde yeni bir belediye kurulması ile ilgili olarak 5393 sayılı Belediye Kanunu m. 4 hükmünde de 6360 sayılı Kanunla bir değişiklik veya sınırlandırma yapılıp yapılmadığı incelenmektedir.\n\n5393 sayılı Kanun m. 4 ve 6360 sayılı Kanun birlikte değerlendirildiğinde yeni belediye kurulabilmesi için gereken asgari nüfus eşiği ve büyükşehirlerdeki durumu nedir?',
        [
          '5393 m. 4’e göre yeni belediye kurulabilmesi için nüfusun **5.000 ve üzerinde** olması gerekir (büyükşehir belediyesi sınırları içinde ise 5216/6360 sistemi gereği yeni köy veya ilçe dışı bağımsız belde belediyesi kurulamaz; yeni belediye ancak ilçe kurulmasıyla birlikte kanunla olabilir).',
          '5393 m. 4’e göre 2.000 nüfusla yeni belediye kurulabilir.',
          '6360 ile büyükşehirlerde belde belediyesi kurulması kolaylaştırılmıştır.',
          'İl genel meclisi kararıyla nüfusu 3.000 olan yerlerde belediye kurulur.',
          '51 ilde yeni belediye kurulması tamamen yasaklanmıştır.'
        ],
        0,
        '5393 sayılı Belediye Kanunu m. 4 uyarınca bir yerleşim biriminde belediye kurulabilmesi için nüfusun **5.000 ve üzerinde** olması şarttır (köylerin veya meskûn sahaların birleşmesi dâhil, ayrıca il/ilçe merkezlerinde nüfusa bakılmaksızın belediye kurulur). Büyükşehir belediyesi sınırları il mülki sınırı olduğundan belde belediyesi statüsü yoktur; BŞB içinde yalnızca kanunla yeni ilçe ve ilçe belediyesi kurulabilir.',
        '6360 s. K. m. 1–2; 5393 s. K. m. 4'
      ),
      q(
        11,
        17,
        'İleri',
        'Olay: 6360 sayılı Kanunla birlikte büyükşehir belediyesi kurulan 13 (ve 6447 ile Ordu) ilde, büyükşehir belediye başkanlığı seçiminden itibaren büyükşehir belediyesinin görev ve yetki alanı ile su ve kanalizasyon idaresi (SKİ) kuruluşuna ilişkin zorunluluk doğmuştur.\n\n6360 sayılı Kanun m. 1 ve 2560 sayılı Kanun Ek m. 5 birlikte değerlendirildiğinde yeni kurulan 14 büyükşehirde su ve kanalizasyon hizmetleri hakkında hangisi doğrudur?',
        [
          'Yeni kurulan 14 büyükşehirde su ve kanalizasyon hizmetleri ilçe belediyelerine bırakılmıştır.',
          'Yeni büyükşehirlerde SKİ kurulması ilçe belediyelerinin onayına tabidir.',
          'SKİ’ler yalnız eski 16 büyükşehirde bulunur; yeni illerde YİKOB su hizmetlerini yürütür.',
          'Köyden mahalleye dönüşen yerlere SKİ hizmet götürmez.',
          '6360 m. 1 ile büyükşehir belediyesi kurulan tüm illerde büyükşehir belediyesine bağlı, kamu tüzel kişiliğine sahip müstakil Su ve Kanalizasyon İdaresi (ör. MASKİ, DESKİ, TESKİ) kurulmuş ve 2560 sayılı Kanun çerçevesinde tüm il mülki sınırında yetkili kılınmıştır.'
        ],
        4,
        '6360 sayılı Kanun m. 1 ve 2560 sayılı İSKİ Kanunu Ek m. 5 uyarınca büyükşehir belediyesi kurulan tüm illerde büyükşehir belediyesine bağlı, ayrı bütçeli ve kamu tüzel kişiliğini haiz Su ve Kanalizasyon İdaresi (SKİ) genel müdürlüğü kurulur ve hizmet alanı il mülki sınırının tamamını kapsar.',
        '6360 s. K. m. 1; 2560 s. K. Ek m. 5'
      ),
      q(
        11,
        18,
        'İleri',
        'Olay: Aşağıdaki illerden hangilerinin tamamı **6360 sayılı Kanun** ile yeni büyükşehir statüsü kazanan 13 il grubunda yer almaktadır (6447 ile sonradan eklenen Ordu ve 6360 öncesinden beri büyükşehir olan iller hariç)?',
        [
          'Samsun, Sakarya, Eskişehir, Kayseri',
          'Ordu, Trabzon, Rize, Erzurum',
          'Aydın, Denizli, Hatay, Manisa, Kahramanmaraş',
          'Bursa, Gaziantep, Konya, Mersin',
          'Van, Mardin, Elazığ, Malatya'
        ],
        2,
        'Aydın, Denizli, Hatay, Manisa ve Kahramanmaraş’ın tamamı doğrudan 6360 sayılı Kanun m. 1 ile büyükşehir belediyesi kurulan 13 il arasında yer alır. (Samsun, Sakarya, Eskişehir, Kayseri, Erzurum, Bursa, Gaziantep, Konya, Mersin eski 16 BŞB’dendir; Ordu 6447 ile eklenmiştir; Rize ve Elazığ ise büyükşehir değildir.)',
        '6360 s. K. m. 1'
      ),
      q(
        11,
        19,
        'İleri',
        'Olay: 6360 sayılı Kanun sonrasında mahalleye dönüştürülen eski bir belde belediyesinin (B Beldesi) meclisi tarafından Kanun yayımlanıp ilk yerel seçim gelmeden önceki geçiş döneminde "mevcut belde taşınmazlarının 30 yıllığına bedelsiz devri" ve "personel alımı" kararı alınmak istenmektedir.\n\n6360 sayılı Kanun Geçici m. 1 ve m. 36’ya göre tüzel kişiliği kaldırılacak olan belde/il özel idaresi organlarının geçiş sürecindeki tasarruf yetkileri hakkında hangisi doğrudur?',
        [
          'İlk yerel seçime kadar tüzel kişiliği süren beldeler tamamen sınırsız tasarruf yetkisine sahiptir.',
          'Bu belediyelerin taşınmaz satış ve devir işlemlerinde kaymakamın tek başına onayı yeterlidir.',
          'Kanun yayımlandığı gün belediye meclisleri derhâl feshedilmiştir.',
          '6360 Geçici m. 1/25–26 vd. hükümleri gereğince tüzel kişiliği kaldırılacak il özel idareleri ve belediyelerin (devir kapsamındaki) taşınmazlarının tahsis, kiralama, devri, borçlanma ve yeni personel/işçi alımı gibi uzun vadeli mali yük doğuran işlemleri İçişleri Bakanlığı veya valilik/devir komisyonu iznine/kısıtlamasına tabi tutulmuştur.',
          'Yalnızca 2972 sayılı Kanun kapsamında YSK izni aranır.'
        ],
        3,
        '6360 sayılı Kanun Geçici m. 1’de tüzel kişiliği sona erecek il özel idareleri ve belde belediyelerinin geçiş döneminde malvarlığını eritmesini veya yeni belediyeye aşırı borç/personel yükü bırakmasını önlemek amacıyla taşınmaz satışı, uzun süreli kiralama, borçlanma ve yeni kadro/personel istihdamı gibi işlemler bakanlık/valilik onayı ve sıkı denetim şartına bağlanmıştır.',
        '6360 s. K. Geçici m. 1'
      ),
      q(
        11,
        20,
        'Orta',
        '6360 sayılı Kanunun yürürlüğe girmesinden sonra Türkiye’deki büyükşehir belediyesi olan illerle ilgili aşağıdakilerden hangisi **YANLIŞTIR**?',
        [
          'Toplam 30 büyükşehir belediyesinin tamamında büyükşehir belediyesinin görev sınırı il mülki sınırıdır.',
          '6360 sayılı Kanun ile büyükşehir statüsüne geçen 14 ilde yalnızca kırsal köylerin tüzel kişiliği kaldırılmış, merkezden uzak ilçelerdeki il genel meclisi üyelikleri ve il özel idareleri varlığını korumuştur.',
          'Büyükşehir illerinde bucak teşkilatları kaldırılmıştır.',
          'Büyükşehir olmayan 51 ilde il özel idareleri ile köy tüzel kişilikleri görev yapmaya devam etmektedir.',
          'Büyükşehirlerde il özel idarelerinin yerine tüzel kişiliği bulunmayan YİKOB kurulmuştur.'
        ],
        1,
        '6360 sayılı Kanun m. 1/5 uyarınca 30 büyükşehir belediyesi bulunan illerin tamamında **il özel idarelerinin tüzel kişiliği tamamen kaldırılmış** ve dolayısıyla **il genel meclisi** de ortadan kalkmıştır. İlin hiçbir ilçesinde il özel idaresi varlığını korumaz.',
        '6360 s. K. m. 1/5'
      )
    ]
  },
  {
    id: 'kanun-6360-test-12',
    testNumber: 12,
    title: 'Test 12 · Yeni Kurulan İlçeler, Merkez İlçelerin Bölünmesi ve Sınır Değişiklikleri',
    articleRange: 'm. 2, Ek Cetveller & 6447 s. K.',
    focusSummary:
      '6360 sayılı Kanun ile kurulan 26 (+ 6447 ile Ordu Altınordu = 27) yeni ilçe, merkez ilçelerin bölünmesiyle oluşan yeni ilçe belediyeleri, büyükşehir olmayan Zonguldak ilinde kurulan Kilimli ve Kozlu ilçeleri, eski il merkez belediyelerinin statü dönüşümü ve sınır/bağlılık değişikliklerinin sonuçları.',
    durationMinutes: 25,
    questions: [
      q(
        12,
        1,
        'İleri',
        'Olay: 6360 sayılı Kanun "On Üç İlde Büyükşehir Belediyesi ve Yirmi Altı İlçe Kurulması..." başlığını taşımaktadır. Sınavda adaylara bu 26 ilçenin hangi illerde kurulduğu sorulmuş ve dikkat çekici bir istisna tartışılmıştır: Büyükşehir olmayan bir ilde de 6360 m. 2 ile **iki yeni ilçe** kurulmuştur.\n\n6360 sayılı Kanun m. 2 ile büyükşehir statüsü verilmediği hâlde sınırları içinde **Kilimli** ve **Kozlu** adlı iki yeni ilçe kurulan il aşağıdakilerden hangisidir?',
        [
          'Bartın',
          'Zonguldak',
          'Karabük',
          'Kocaeli',
          'Sakarya'
        ],
        1,
        '6360 sayılı Kanunun 2. maddesi ile yalnızca yeni büyükşehir yapılan illerde değil, büyükşehir statüsünde olmayan **Zonguldak** ilinde de **Kilimli** ve **Kozlu** adlı iki yeni ilçe kurulmuştur. (Buna karşın 6447 sayılı Kanun ile Ordu ilinde Altınordu ilçesinin kurulmasıyla 6360+6447 toplamında yeni ilçe sayısı 27’ye ulaşmıştır.)',
        '6360 s. K. m. 2'
      ),
      q(
        12,
        2,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 2 uyarınca yeni büyükşehir yapılan illerde eski "Merkez İlçe" ve "İl Belediyesi" yapıları büyükşehir belediyesi ile yeni kurulan merkez ilçe belediyeleri arasında paylaştırılmıştır. Aşağıdaki eşleştirmelerden hangisinde il ve o ilde 6360 (ve 6447) kapsamında kurulan/bölünen merkez ilçeler **TAMAMEN DOĞRU** verilmiştir?',
        [
          'Aydın -> Merkezefendi; Denizli -> Efeler',
          'Muğla -> Ortahisar; Trabzon -> Menteşe',
          'Balıkesir -> Onikişubat; Kahramanmaraş -> Karesi',
          'Balıkesir -> Altıeylül ve Karesi; Kahramanmaraş -> Dulkadiroğlu ve Onikişubat; Manisa -> Şehzadeler ve Yunusemre; Van -> İpekyolu ve Tuşba',
          'Şanlıurfa -> Süleymanpaşa; Tekirdağ -> Haliliye'
        ],
        3,
        '6360 m. 2 kapsamında tek merkez ilçenin bölündüğü/kurulduğu doğru eşleştirmeler: Balıkesir (**Altıeylül, Karesi**), Kahramanmaraş (**Dulkadiroğlu, Onikişubat**), Manisa (**Şehzadeler, Yunusemre**), Van (**İpekyolu, Tuşba**), Şanlıurfa (**Eyyübiye, Haliliye, Karaköprü**), Denizli (**Merkezefendi** + mevcut Pamukkale), Aydın (**Efeler**), Hatay (**Antakya, Defne**), Mardin (**Artuklu**), Muğla (**Menteşe**), Tekirdağ (**Süleymanpaşa**), Trabzon (**Ortahisar**), Ordu (**Altınordu** - 6447 s.K.).',
        '6360 s. K. m. 2; 6447 s. K. m. 2'
      ),
      q(
        12,
        3,
        'İleri',
        'Olay: 6360 sayılı Kanunla büyükşehir olan Hatay, Tekirdağ ve Muğla illerinde yalnızca eski il merkezleri değil, nüfusu ve konumu itibarıyla önemli bazı beldeler/yerleşimler de ilçe statüsüne yükseltilmiştir.\n\nAşağıdaki yeni kurulan ilçe – bağlı olduğu il eşleştirmelerinden hangisi **DOĞRU**dur?',
        [
          'Arsuz ve Payas -> Hatay; Kapaklı ve Ergene -> Tekirdağ; Seydikemer -> Muğla',
          'Arsuz -> Adana; Kapaklı -> Edirne; Seydikemer -> Antalya',
          'Defne -> Mardin; Artuklu -> Hatay; Ergene -> Kırklareli',
          'Pamukkale -> Aydın; Efeler -> Denizli; Tuşba -> Şanlıurfa',
          'Kozlu -> Bartın; Karaköprü -> Van; Altıeylül -> Manisa'
        ],
        0,
        '6360 sayılı Kanun m. 2 ile kurulan 26 ilçe arasında: Hatay’da **Antakya, Arsuz, Defne, Payas** (4 ilçe); Tekirdağ’da **Ergene, Kapaklı, Süleymanpaşa** (3 ilçe); Muğla’da **Menteşe, Seydikemer** (2 ilçe) yer almaktadır.',
        '6360 s. K. m. 2'
      ),
      q(
        12,
        4,
        'İleri',
        'Olay: 6360 sayılı Kanun öncesinde (X) ilinin il merkez belediyesi "X Belediyesi" adı altında tek bir belediye tüzel kişiliğine sahipti. 6360 m. 1 ve m. 2 uyarınca (X) ilinde büyükşehir belediyesi ve merkezde iki yeni ilçe belediyesi kurulmuştur.\n\nBu durumda eski il merkez belediyesinin (X Belediyesi) tüzel kişiliğinin dönüştürülmesi ve yeni ilçe belediyelerinin doğuşu nasıl gerçekleşmiştir?',
        [
          'Eski il belediyesi tamamen kapatılarak tasfiye edilmiş, yerine üç ayrı yeni belediye sıfırdan kurulmuştur.',
          'Eski il belediyesi iki merkez ilçeden büyük olanına dönüşmüş, büyükşehir belediyesi sıfırdan kurulmuştur.',
          'Eski il belediyesi il özel idaresi ile birleştirilmiştir.',
          'Eski il belediyesi tüzel kişiliğini koruyarak üç ilçeyi birden tek meclisle yönetmeye devam etmiştir.',
          'Eski il belediyesinin tüzel kişiliği doğrudan **Büyükşehir Belediyesi**ne dönüşmüş; bölünen merkezde kurulan yeni ilçelerde ise ilk mahalli idareler genel seçimiyle yeni **ilçe belediyesi tüzel kişilikleri** oluşturulmuştur.'
        ],
        4,
        '6360 sayılı Kanunun 1. ve 2. maddeleri ile Geçici 1. maddesi sistematiğine göre büyükşehir statüsü kazanan illerde mevcut il belediyesi **büyükşehir belediyesine** dönüşür; m. 2 ile merkezde kurulan ilçelerde ise ilçe kaymakamlığı ile yeni ilçe belediyesi tüzel kişilikleri ihdas edilir ve ilk yerel seçimde organları seçilir.',
        '6360 s. K. m. 1–2; Geçici m. 1'
      ),
      q(
        12,
        5,
        'İleri',
        'Olay: Yeni kurulan (K) ilçesinin kaymakamlığı ile ilçe belediyesi arasında yetki devri ve ilk kurulum işlemleri yürütülmektedir. Bir aday, yeni kurulan bu ilçenin mülki idare teşkilatının (Kaymakamlık, Malmüdürlüğü, İlçe Emniyet vb.) ne zaman faaliyete geçtiğini sormaktadır.\n\n6360 sayılı Kanun m. 2, m. 36 ve Geçici m. 1 birlikte değerlendirildiğinde yeni ilçelerin belediye teşkilatı ile mülki idare teşkilatının kuruluş zamanlaması hakkında hangisi doğrudur?',
        [
          'Hem kaymakamlık hem belediye meclisi Kanunun yayımlandığı gün seçim yapılmadan kurulmuştur.',
          'Belediye seçimden önce atanmış kayyumla açılmış, kaymakamlık ise seçimden 2 yıl sonra kurulmuştur.',
          'Yeni kurulan ilçelerde belediye organları ilk mahalli idareler genel seçimiyle (30 Mart 2014) oluşup belediye hizmetleri devredilirken; mülki idare amirliği (Kaymakamlık) ve merkezi idare taşra birimlerinin kadro ve teşkilat hazırlıkları m. 2, 36 ve Geçici m. 1 kapsamında seçimden önce atamalarla/Bakanlar Kurulu düzenlemeleriyle başlatılabilmiştir.',
          'Yeni kurulan ilçelere kaymakam atanmaz, vali doğrudan yönetir.',
          'Mülki sınır değişikliği için ayrıca referandum yapılması zorunludur.'
        ],
        2,
        '6360 sayılı Kanun m. 2 ve m. 36 ile Geçici m. 1 çerçevesinde yeni kurulan ilçelerin mülki teşkilatlanmasına ve kadro ihdasına ilişkin hükümler yayım/hazırlık sürecinde yürürlüğe girerek kaymakamlık atamaları ve devir komisyonu çalışmaları seçim öncesi başlatılmış; buna karşın seçime tabi belediye meclisi/başkanlığı organları ilk mahalli idareler genel seçimiyle göreve başlamıştır.',
        '6360 s. K. m. 2, 36; Geçici m. 1'
      ),
      q(
        12,
        6,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 2 uyarınca kurulan 26 yeni ilçe arasında yer alan **Malatya** ilindeki durum incelendiğinde, diğer birçok ilden farklı olarak iki merkez ilçe (Yeşilyurt ve Battalgazi) dikkati çekmektedir. Bu iki isim daha önce Malatya’nın zaten mevcut ilçeleriydi.\n\nMalatya ilindeki merkez ilçenin bölünmesi ve m. 2’deki düzenleme tekniği hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Malatya’da yeni bir ilçe adı ihdas edilmeyip eski Merkez ilçenin mahalle ve köyleri mevcut **Battalgazi** ve **Yeşilyurt** ilçelerine bağlanarak merkez ilçe kaldırılmıştır; dolayısıyla Malatya’da m. 2 kapsamında "yeni ilçe" kurulmamış, mülki sınır düzenlemesi yapılmıştır.',
          'Malatya’da Altınordu ve Ortahisar adlı iki yeni ilçe kurulmuştur.',
          'Malatya Merkez ilçesi üç ilçeye bölünerek üç yeni kaymakamlık açılmıştır.',
          'Malatya büyükşehir yapılmamış, yalnız Battalgazi ilçe yapılmıştır.',
          'Yeşilyurt ilçesi kapatılarak Malatya Merkez ilçesine katılmıştır.'
        ],
        0,
        'Malatya 6360 sayılı Kanunla büyükşehir olan 13 ilden biridir; ancak m. 2’de diğer illerden farklı olarak yeni bir ilçe ismi kurulmamış, eski Malatya Merkez ilçesi kaldırılarak mahalle ve belde/köyleri mevcut **Battalgazi** ve **Yeşilyurt** ilçelerine bağlanmıştır. Benzer şekilde **Denizli**’de mevcut Denizli Merkez’in adı yerine **Pamukkale** (ek olarak yeni **Merkezefendi** ilçesi) kurulmuş/dönüştürülmüştür.',
        '6360 s. K. m. 1–2'
      ),
      q(
        12,
        7,
        'İleri',
        'Olay: 6360 sayılı Kanunla büyükşehir yapılan **Şanlıurfa** ve **Tekirdağ** illerinde eski il merkezlerinin yerini alan yeni ilçeler şunlardır:\n- Şanlıurfa: **Eyyübiye, Haliliye, Karaköprü**\n- Tekirdağ: **Süleymanpaşa** (ayrıca Kapaklı ve Ergene)\n\nEski merkezdeki bu çoklu ilçe bölünmesinde, önceki merkez ilçe belediyesinde çalışan memur ve sözleşmeli personelin yeni kurulan ilçe belediyeleri ile büyükşehir belediyesi arasındaki paylaşımı nasıl yapılmıştır?',
        [
          'Tüm personel yeni ilçeler arasında yaş sırasına göre kura ile bölüştürülür.',
          'Personelin tamamı zorunlu olarak YİKOB kadrosuna geçirilir.',
          'Memurların tamamı yeni ilçelere, işçilerin tamamı büyükşehir belediyesine verilir.',
          'Sözleşmeli personelin sözleşmeleri kanunla doğrudan feshedilir.',
          'Vali başkanlığında kurulan Devir, Tasfiye ve Paylaştırma Komisyonu tarafından personelin hizmet gerekleri, kadro/pozisyon durumu ve birim ihtiyaçları gözetilerek büyükşehir belediyesi, SKİ ve yeni ilçe belediyeleri arasında paylaştırılmıştır (norm kadro fazlası olanlar ise İçişleri/DPB koordinasyonuyla diğer kamu kurumlarına aktarılmıştır).'
        ],
        4,
        '6360 sayılı Kanun Geçici m. 1/1–9 hükümleri uyarınca il özel idareleri, kaldırılan beldeler ve bölünen merkez belediyelerdeki memur, işçi ve sözleşmeli personelin yeni kurulan BŞB, SKİ ve ilçe belediyeleri arasındaki paylaşımı Vali başkanlığındaki **Devir, Tasfiye ve Paylaştırma Komisyonu** eliyle yapılmış; ihtiyaç fazlası personel ise devlet kamu kurumlarına nakledilmiştir.',
        '6360 s. K. Geçici m. 1'
      ),
      q(
        12,
        8,
        'Orta',
        '6360 sayılı Kanun ve 6447 sayılı Kanun kapsamında büyükşehir olan illerdeki yeni kurulan ilçelerin adlarına ilişkin aşağıdaki eşleştirmelerden hangisi YANLIŞTIR?',
        [
          'Aydın -> Efeler',
          'Mardin -> Artuklu',
          'Tekirdağ -> Ortahisar',
          'Muğla -> Menteşe',
          'Ordu -> Altınordu'
        ],
        2,
        '**Ortahisar**, Tekirdağ’da değil **Trabzon**’da kurulan yeni merkez ilçenin adıdır. Tekirdağ’da kurulan yeni merkez ilçenin adı **Süleymanpaşa**’dır (bunun yanında Çorlu’dan ayrılan Ergene ve Çerkezköy’den ayrılan Kapaklı kurulmuştur).',
        '6360 s. K. m. 2; 6447 s. K. m. 2'
      ),
      q(
        12,
        9,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 2 ile **Zonguldak** ilinin merkez ilçesine bağlı iken ayrı birer ilçe hâline getirilen **Kilimli** ve **Kozlu** ilçelerinde il genel meclisi üyeliklerinin durumu incelenmektedir. Zonguldak büyükşehir belediyesi statüsünde değildir.\n\n2972 sayılı Kanun ve 6360 sayılı Kanun birlikte uygulandığında Kilimli ve Kozlu ilçelerinde il özel idaresi ve il genel meclisi temsili hakkında hangisi doğrudur?',
        [
          '6360 m. 2 ile kuruldukları için Kilimli ve Kozlu’da il özel idaresi kaldırılmıştır.',
          'Zonguldak büyükşehir olmadığı için bu ilde il özel idaresi varlığını sürdürmektedir; dolayısıyla yeni kurulan Kilimli ve Kozlu ilçeleri de 2972 m. 5 uyarınca nüfuslarına göre Zonguldak İl Genel Meclisine üye seçerler (ayrıca belediyeleri dışındaki köyler de varlığını korur).',
          'Yeni kurulan ilçelerde 5 yıl boyunca il genel meclisi seçimi yapılmaz.',
          'Yalnızca Zonguldak Merkez ilçe il genel meclisi üyesi çıkarmaya devam eder.',
          'Kilimli ve Kozlu ilçelerinin köyleri otomatik olarak mahalleye dönüştürülmüştür.'
        ],
        1,
        '6360 m. 1/5 uyarınca il özel idareleri ve köylerin kaldırılması yalnızca 30 büyükşehir ilinde geçerlidir. **Zonguldak** büyükşehir olmayan 51 ilden biri olduğundan Kilimli ve Kozlu ilçelerinin kurulması bu ilde il özel idaresini veya köyleri kaldırmamıştır; yeni ilçeler kendi nüfuslarına göre Zonguldak İl Genel Meclisine üye gönderirler.',
        '6360 s. K. m. 1–2; 2972 s. K. m. 5'
      ),
      q(
        12,
        10,
        'İleri',
        'Olay: Yeni kurulan (D) ilçesinde ilk mahalli idareler genel seçiminin hemen ardından belediye meclisi toplanmış ve bütçesini hazırlamaya başlamıştır. Ancak bu yeni ilçenin henüz önceki dönemden kalma kendi yerel gelir tabanı ve nüfus bazlı tahsilat geçmişi bulunmamaktadır.\n\n6360 sayılı Kanun ve 5779 sayılı Kanun çerçevesinde yeni kurulan bir ilçe belediyesinin genel bütçe vergi gelirlerinden alacağı pay (5779 m. 2, 5) hangi esasa göre hesaplanır?',
        [
          'Yeni kurulan ilçe belediyesine ilk 3 yıl genel bütçe vergi gelirlerinden hiç pay verilmez.',
          'Eski merkez ilçenin payı 5 yıl boyunca yeni ilçelere de gönderilmez.',
          'Büyükşehir belediyesi kendi bütçesinden uygun gördüğü miktarda bağış yapar.',
          '5779 sayılı Kanunun 5. maddesi uyarınca nüfus ve gelişmişlik/ilçe belediyesi payı kriterleri (ve yeni kurulan belediyelerde TÜİK tarafından açıklanan yeni ilçe sınırları içindeki güncel nüfus verisi) esas alınarak İller Bankası aracılığıyla payı hesaplanıp aktarılır (%30’u ise büyükşehir belediyesine kesilir).',
          'Yalnızca ilçe sakinlerinin ödediği emlak vergisinin %10’u kadar bütçe yapılır.'
        ],
        3,
        '5779 sayılı Kanunun 6360 m. 25 ile değişik hükümleri uyarınca büyükşehir ilçe belediyelerine ayrılan %4,50 oranındaki genel bütçe vergi gelirleri payının dağıtımında temel ölçüt ilçe nüfusu (%80 nüfus + %20 yüzölçümü — büyükşehir ilçe dağıtımı 5779 m. 5’te) olup yeni kurulan ilçelerin güncellenmiş nüfus ve yüzölçümü üzerinden hesaplama yapılır ve bu payın %30’u büyükşehir belediyesine aktarılır.',
        '6360 s. K. m. 25; 5779 s. K. m. 2, 5'
      ),
      q(
        12,
        11,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 2 ile kurulan yeni ilçelerden bazıları, büyük bir ilçeden ayrılan belde/mahallelerin ilçe statüsü kazanmasıyla ortaya çıkmıştır. Örneğin Tekirdağ’da Çorlu ilçesinden ayrılan **Ergene** ve Çerkezköy’den ayrılan **Kapaklı** ile Hatay’da İskenderun/Dörtyol havzasından ayrılan **Arsuz** ve **Payas** ilçeleri buna örnektir.\n\nBu şekilde bir ana ilçeden bölünerek yeni ilçe kurulması durumunda, bölünen ana ilçe ile yeni kurulan ilçenin taşınmaz/arsa paylaşımında çıkan ihtilafları çözmeye yetkili organ kimdir?',
        [
          'İki ilçe belediye meclisinin ortak komisyonu kesin karar verir.',
          'Büyükşehir belediye meclisi tek başına karar verir.',
          'İçişleri Bakanı bizzat tapu devrini yapar.',
          'Valinin başkanlığında kurulan **Devir, Tasfiye ve Paylaştırma Komisyonu** (Geçici m. 1) taşınır, taşınmaz, hak, alacak ve borçların paylaşımını karara bağlar.',
          'Yargısal paylaştırma yalnızca Sulh Hukuk Mahkemesi tarafından yapılır.'
        ],
        3,
        '6360 sayılı Kanun Geçici m. 1 uyarınca mülki sınır değişikliği, ilçe bölünmesi veya tüzel kişiliğin sona ermesi nedeniyle ortaya çıkan tüm taşınır, taşınmaz, alacak, borç ve personel paylaşımı Valinin başkanlığında görev yapan **Devir, Tasfiye ve Paylaştırma Komisyonu** tarafından karara bağlanır.',
        '6360 s. K. m. 2; Geçici m. 1'
      ),
      q(
        12,
        12,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesi sonrası, daha önce aynı il sınırları içinde başka bir ilçeye bağlı iken coğrafi yakınlık gerekçesiyle Kanun ekindeki listelerle (m. 2) başka bir ilçeye bağlanan bir mahallede (eski köyde) ikamet eden seçmenler, kendi tapu, nüfus ve imar işlemlerinin hangi ilçe belediyesi ve kaymakamlığınca yürütüleceğini araştırmaktadır.\n\nMülki idare bağlılığı 6360 sayılı Kanunla değiştirilen bu yerleşim yeri için aşağıdakilerden hangisi doğrudur?',
        [
          'Tapu ve nüfus işlemleri eski ilçede kalır, yalnız belediye hizmeti yeni ilçeye geçer.',
          'Kanunla yapılan ilçe bağlılık değişikliği uyarınca hem mülki idare işlemleri (kaymakamlık/nüfus/tapu) hem de ilçe belediyesi hizmetleri yeni bağlandığı ilçeye geçer; önceki ilçe belediyesinin bu yer üzerindeki imar planı ve ruhsat yetkileri yeni ilçe belediyesine (ve 5216 kapsamındakiler BŞB’ye) intikal eder.',
          'Seçmenler 5 yıl boyunca eski ilçede oy kullanmaya devam eder.',
          'Bu değişiklik ancak iki belediye meclisinin 2/3 oyuyla kabul edilirse uygulanır.',
          'Eski kaymakamlık 10 yıl boyunca vesayet yetkisini sürdürür.'
        ],
        1,
        '6360 sayılı Kanun m. 2 ile yapılan ilçe bağlılık değişikliği hem mülki sınırları hem belediye sınırlarını birlikte değiştirir. Bu nedenle kanuni yürürlük tarihinden itibaren mülki idare (kaymakamlık) ve ilçe belediyesi yetkileri tamamen yeni bağlanılan ilçeye geçer.',
        '6360 s. K. m. 2; 5442 s. K. m. 2'
      ),
      q(
        12,
        13,
        'İleri',
        'Olay: Bir önceki sorudan bağlantılı olarak, Türkiye’de normal koşullarda yeni bir ilçe kurulması veya bir köy/mahallenin başka bir ilçeye bağlanması işlemleri hangi genel kanuna ve usule tabidir ve 6360 sayılı Kanun bu açıdan ne niteliktedir?\n\n5442 sayılı İl İdaresi Kanunu m. 2 ile 6360 sayılı Kanun m. 2 karşılaştırıldığında aşağıdakilerden hangisi doğrudur?',
        [
          '5442 m. 2’ye göre yeni ilçe kurulması Cumhurbaşkanı kararıyla yapılır; 6360 ise içişleri genelgesidir.',
          'Köyün başka ilçeye bağlanması yalnız il genel meclisi kararıyla gerçekleşir.',
          '5442 m. 2’ye göre yeni ilçe kurulması yalnızca **kanunla** yapılabilir; bir köy veya kasabanın bir ilçeden başka bir ilçeye bağlanması ise normal şartlarda İçişleri Bakanlığının kararı/onayı (veya ilgili müşterek/idari prosedür) ile mümkünken, 6360 sayılı Kanun doğrudan toplu bir **kanuni düzenleme** olarak hem 26 yeni ilçeyi kurmuş hem de mülki bağlılık değişikliklerini ekli listelerle kanunla gerçekleştirmiştir.',
          'Yeni ilçe kurulması için referandum yapılmadan kanun çıkarılamaz.',
          '5442 m. 2’ye göre yeni il ve ilçe kurulması Danıştayın kesin kararıyla olur.'
        ],
        4,
        '5442 sayılı İl İdaresi Kanunu m. 2’ye göre il ve ilçe kurulması, kaldırılması, adlarının ve merkezlerinin değiştirilmesi **kanun ile** olur. Bir köy veya bucağın başka bir ilçeye bağlanması ise idari kararla (5442 m. 2/B: İçişleri Bakanlığı kararı) yapılabilir. 6360 sayılı Kanun ise büyükşehir dönüşümü ile birlikte tüm bu ilçe kurma ve bağlılık değişikliklerini tek bir kanun metni ve ekli cetvellerle doğrudan yasama tasarrufu şeklinde yapmıştır.',
        '6360 s. K. m. 2; 5442 s. K. m. 2'
      ),
      q(
        12,
        14,
        'İleri',
        'Olay: 6360 sayılı Kanunla **Diyarbakır, Erzurum, Mersin** gibi eski büyükşehirlerin dışındaki merkez ilçe yapısı zaten 5747 sayılı Kanunla (2008’de) bölünmüş iken; **Aydın, Muğla, Tekirdağ, Trabzon, Mardin** gibi yeni büyükşehir olan illerde merkez ilçeler **6360 sayılı Kanun** ile dönüştürülmüştür. Buna karşın bu yeni büyükşehirlerden hangisinde eski Merkez ilçenin bölünmesiyle tek değil **üç yeni ilçe** birden kurulmuştur?',
        [
          'Balıkesir',
          'Kahramanmaraş',
          'Şanlıurfa (Eyyübiye, Haliliye, Karaköprü)',
          'Van',
          'Manisa'
        ],
        2,
        '6360 sayılı Kanun m. 2 ile Balıkesir (Altıeylül, Karesi), Kahramanmaraş (Dulkadiroğlu, Onikişubat), Van (İpekyolu, Tuşba) ve Manisa (Şehzadeler, Yunusemre) merkezleri 2’şer yeni ilçeye bölünürken; **Şanlıurfa** il merkezi **Eyyübiye, Haliliye ve Karaköprü** olmak üzere **3 yeni ilçeye** bölünmüştür.',
        '6360 s. K. m. 2'
      ),
      q(
        12,
        15,
        'İleri',
        'Olay: Eski il merkezi belediyesinden 6360 m. 1 ve m. 2 uyarınca dönüşen yeni bir ilçe belediyesi ile yeni kurulan büyükşehir belediyesi arasında, "eski belediye hizmet binasının" kime ait olacağı konusunda tartışma yaşanmıştır. Yeni ilçe belediyesi kendisinin kurulduğu gerekçesiyle eski merkez hizmet binasını talep etmektedir.\n\n6360 sayılı Kanun Geçici m. 1 uyarınca bu tür bir kamu binasının devri ve tahsisinde nihai belirleme yetkisi kimdedir?',
        [
          'Vali başkanlığındaki **Devir, Tasfiye ve Paylaştırma Komisyonu**, taşınmazın niteliğini ve hangi idarenin (BŞB veya ilçe belediyesi) görev alanına ve ihtiyacına daha uygun olduğunu değerlendirerek devir/tahsis kararını verir.',
          'Eski merkez hizmet binası kanun gereği mutlaka ilçe belediyesine kalır.',
          'Hizmet binası mutlaka büyükşehir belediye başkanının tek taraflı kararıyla alınır.',
          'Bina satılarak geliri iki belediye arasında yarı yarıya paylaşılır.',
          'Belediye meclislerinin yapacağı kura ile belirlenir.'
        ],
        0,
        '6360 sayılı Kanun Geçici m. 1 uyarınca büyükşehir belediyesine dönüşen eski il belediyesi ile yeni kurulan ilçe belediyeleri arasındaki tüm taşınır, taşınmaz ve hizmet binalarının paylaşımı, belediyelerin talepleri alınmak suretiyle Vali başkanlığındaki **Devir, Tasfiye ve Paylaştırma Komisyonu** tarafından hakkaniyet ve görev esasına göre karara bağlanır.',
        '6360 s. K. Geçici m. 1'
      ),
      q(
        12,
        16,
        'İleri',
        'Olay: 6360 sayılı Kanunla **Denizli** ilinde büyükşehir belediyesi kurulurken mevcut Denizli Merkez ilçesi bakımından diğer illerden farklı bir yasal düzenleme yapılmıştır. Denizli il merkezinde Pamukkale ve Merkezefendi ilçelerinin ortaya çıkışı hakkında kaynaklarda sıkça sorulan ayrıntı aşağıdakilerden hangisidir?',
        [
          'Denizli ilinde Merkezefendi ile birlikte üçüncü bir merkez ilçe olan Efeler kurulmuştur.',
          'Denizli Merkez ilçesinin adı doğrudan Akköy olarak değiştirilmiştir.',
          '6360 m. 2 ile Denizli Merkez ilçesi sınırlarında **Merkezefendi** adıyla yeni bir ilçe kurulmuş; ayrıca mevcut Akköy ilçesinin sınırları genişletilerek adı **Pamukkale** olarak değiştirilmiştir (böylece Denizli merkezi Pamukkale ve Merkezefendi arasında paylaşılmıştır).',
          'Denizli’de hiç ilçe bölünmesi yapılmamış, Denizli Merkez ilçesi aynen bırakılmıştır.',
          'Pamukkale 6447 sayılı Kanunla sonradan ilçe yapılmıştır.'
        ],
        2,
        '6360 sayılı Kanun m. 2 (ve m. 32/ek cetvel) düzenlemesine göre Denizli’de merkezdeki Akköy ilçesinin adı **Pamukkale** olarak değiştirilip merkez mahallelerin bir kısmı buraya bağlanmış, kalan merkez kesimde ise **Merkezefendi** adıyla yeni bir ilçe kurulmuştur.',
        '6360 s. K. m. 2, Ek Cetvel'
      ),
      q(
        12,
        17,
        'Orta',
        '6360 sayılı Kanun ile 13 ilde büyükşehir kurulup 26 yeni ilçe ihdas edildikten sonra, Mart 2013’te kabul edilen **6447 sayılı Kanun** ile Ordu ilinde büyükşehir belediyesi ve yeni bir merkez ilçe kurulunca 6360 süreciyle birlikte toplam kaç **yeni büyükşehir belediyesi** ve kaç **yeni ilçe** kurulmuş oldu?',
        [
          '14 yeni büyükşehir belediyesi (toplam 30 BŞB) ve 27 yeni ilçe (26 + Altınordu)',
          '13 yeni büyükşehir belediyesi ve 26 yeni ilçe',
          '14 yeni büyükşehir belediyesi ve 26 yeni ilçe',
          '15 yeni büyükşehir belediyesi ve 28 yeni ilçe',
          '30 yeni büyükşehir belediyesi ve 27 yeni ilçe'
        ],
        0,
        '6360 sayılı Kanunla 13 yeni BŞB + 26 yeni ilçe (Zonguldak’taki Kilimli ve Kozlu dâhil) kurulmuştur. 6447 sayılı Kanunla Ordu ili BŞB yapılırken Ordu Merkez ilçesi **Altınordu** adını almıştır. Böylece toplamda 14 yeni BŞB (16 eski + 14 yeni = 30) ve 27 yeni ilçe kurulmuştur.',
        '6360 s. K. m. 1–2; 6447 s. K. m. 1–2'
      ),
      q(
        12,
        18,
        'İleri',
        'Olay: 6360 sayılı Kanunun 2. maddesiyle yeni kurulan (E) ilçesinde 112.000 kişi ikamet etmektedir. İlk mahalli idareler genel seçiminde (E) ilçe belediye meclisine seçilecek üye sayısı ile büyükşehir belediye meclisine gidecek üye sayıları hesaplanırken esas alınacak nüfus verisi nasıl belirlenmiştir?\n\n6360 m. 2, Geçici m. 1 ve 2972 m. 5 birlikte değerlendirildiğinde doğru kural nedir?',
        [
          'Yeni ilçe kurulduğu için 5 yıl boyunca sabit en düşük kademe olan 9 üye seçilir.',
          'Eski bölünmemiş merkez ilçenin toplam nüfusu tüm yeni ilçelere aynı şekilde yazılır.',
          'Nüfus hesabı yapılmaksızın YSK tarafından her yeni ilçeye 25 üye verilir.',
          '6360 sayılı Kanunla sınırları ve mahalleleri/köyleri belirlenen yeni ilçenin sınırları içindeki güncel **ADNKS (TÜİK) nüfus toplamı** YSK tarafından esas alınarak 2972 m. 5’e göre 31 meclis üyesi (1/5’i olan 6 üye BŞB meclisine) belirlenir.',
          'İlçe kaymakamının belirlediği seçmen sayısının iki katı nüfus kabul edilir.'
        ],
        3,
        '2972 sayılı Kanun m. 5 ve YSK kararları uyarınca sınırları 6360 sayılı Kanunla yeni oluşturulan veya değişen ilçelerde meclis üye sayısının tespitinde, TÜİK tarafından yeni idari bölünüşe göre açıklanan son ADNKS nüfus verisi (112.000 -> 100.001–250.000 diliminde 31 üye; 1/5’i = 6 üye) esas alınır.',
        '6360 s. K. m. 2; 2972 s. K. m. 5–6'
      ),
      q(
        12,
        19,
        'İleri',
        'Olay: 6360 sayılı Kanunla yeni kurulan (K) ilçesinin sınırları içinde kalan eski bir belde belediyesinin (M Beldesi) daha önce yürüttüğü ve henüz yapımı devam eden bir kültür merkezi ihalesi bulunmaktadır.\n\n6360 sayılı Kanun Geçici m. 1’e göre yeni ilçe kurulması ve belde tüzel kişiliğinin kaldırılması sonrasında devam eden sözleşme ve ihalelerin hukuki durumu nedir?',
        [
          'Belde tüzel kişiliği sona erdiği için tüm devam eden sözleşmeler ve ihaleler kendiliğinden münfesih (feshedilmiş) sayılır.',
          'Yüklenici firma sözleşmeyi doğrudan YİKOB’a fatura eder.',
          'Devam eden ihaleler yeni seçimden sonra mutlaka iptal edilip tekrar ihale edilir.',
          'Sözleşmeden doğan sorumluluk eski belde başkanının şahsi borcu sayılır.',
          'Tüzel kişiliği kaldırılan belde belediyesinin devam eden sözleşmeleri, hakları ve yükümlülükleri Devir, Tasfiye ve Paylaştırma Komisyonu kararıyla hizmetin görev alanına göre ilgili **ilçe belediyesine veya büyükşehir belediyesine** devredilir ve hak ve borçlarda külli halefiyet (devamlılık) esas alınır.'
        ],
        4,
        '6360 sayılı Kanun Geçici m. 1/1–7 hükümleri gereğince tüzel kişiliği kaldırılan belediye ve köylerin taraf olduğu devam eden sözleşme, taahhüt, alacak, borç ve davalar komisyon kararıyla ilgili ilçe belediyesi veya büyükşehir belediyesine/SKİ’ye intikal eder; hukuki devamlılık ilkesi geçerlidir.',
        '6360 s. K. Geçici m. 1'
      ),
      q(
        12,
        20,
        'Orta',
        '6360 sayılı Kanun m. 2 ile kurulan yeni ilçelerden bazılarıyla ilgili aşağıdaki ifadelerden hangisi YANLIŞTIR?',
        [
          'Balıkesir’de Altıeylül ve Karesi olmak üzere iki yeni merkez ilçe kurulmuştur.',
          'Zonguldak’ta Kilimli ve Kozlu ilçelerinin kurulmasıyla birlikte Zonguldak ili de büyükşehir belediyesine dönüştürülmüştür.',
          'Hatay ilinde Antakya, Defne, Arsuz ve Payas adlarıyla dört yeni ilçe kurulmuştur.',
          'Aydın Merkez ilçesi sınırlarında Efeler adıyla yeni ilçe kurulmuştur.',
          'Kahramanmaraş’ta Dulkadiroğlu ve Onikişubat ilçeleri ihdas edilmiştir.'
        ],
        1,
        '6360 sayılı Kanunun 2. maddesi ile Zonguldak ilinde **Kilimli** ve **Kozlu** adlı iki yeni ilçe kurulmuş olmakla birlikte, Zonguldak iline büyükşehir belediyesi statüsü **verilmemiştir** (Zonguldak hâlen il özel idaresi bulunan 51 ilden biridir). Diğer dört seçenekteki ilçe kuruluş bilgileri doğrudur.',
        '6360 s. K. m. 1–2'
      )
    ]
  }
];
