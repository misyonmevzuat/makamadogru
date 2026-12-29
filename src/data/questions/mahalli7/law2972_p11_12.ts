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

export const LAW_2972_P11_12: AnayasaTestPack[] = [
  {
    id: 'kanun-2972-test-11',
    testNumber: 11,
    title: 'Test 11 · Seçim Sistemleri, Seçim Çevreleri, Üye Sayıları ve 1/5 BŞB Temsili',
    articleRange: 'm. 1–7',
    focusSummary:
      '2972 sayılı Kanun’da çoğunluk sistemi vs. %10 seçim çevresi barajlı d’Hondt nispi temsil sistemi ayrımı, seçim çevrelerinin belirlenmesi, nüfusa göre il genel meclisi üye sayısı (100.000 üstünde 50.000 artığı kuralı), belediye meclisi asıl ve kontenjan sayıları ile büyükşehir belediye meclisine 1/5 üye aktarımı.',
    durationMinutes: 25,
    questions: [
      q(
        11,
        1,
        'İleri',
        'Olay: Büyükşehir statüsünde olmayan (A) ilinin (B) ilçesinin en son nüfus sayımına göre nüfusu 248.000 olarak tespit edilmiştir. İlçeden il genel meclisine kaç üye seçileceğinin hesaplanması sırasında ilçe seçim kurulu üyeleri arasında artık nüfus hesabında anlaşmazlık çıkmıştır.\n\n2972 sayılı Kanun m. 4 uyarınca 248.000 nüfuslu bu ilçeden seçilecek il genel meclisi üye sayısı kaçtır?',
        [
          '5 üye',
          '7 üye',
          '6 üye',
          '8 üye',
          '9 üye'
        ],
        2,
        '2972 sayılı Kanun m. 4’e göre il genel meclisi üye sayısı: 25.000’e kadar 2; 50.000’e kadar 3; 75.000’e kadar 4; 100.000’e kadar 5 üyedir. 100.000’den yukarı nüfus için her 100.000 nüfusa 1 üye eklenir; artık nüfusun ek üye getirebilmesi için 50.000’den az olmaması gerekir. 248.000 = 100.000 (5 üye) + 100.000 (+1 üye) + 48.000 (50.000’den az olduğundan ilave yok) = toplam 6 üye.',
        '2972 s. K. m. 4'
      ),
      q(
        11,
        2,
        'İleri',
        'Olay: (K) ilçe belediyesinin son nüfusa göre belediye meclisi üye sayısı ve büyükşehir belediye meclisine göndereceği üye sayısı hesaplanmaktadır. (K) ilçesinin nüfusu 460.000 olup büyükşehir sınırları içerisindedir.\n\n2972 sayılı Kanun m. 5 ve m. 6 uyarınca (K) ilçesinin belediye meclisi toplam üye sayısı, bunun içindeki kontenjan üye sayısı ve ilçe belediye başkanı dışında büyükşehir belediye meclisine göndereceği üye sayısı sırasıyla kaçtır?',
        [
          'Toplam 37 meclis üyesi (4 kontenjan + 33 d’Hondt) — Büyükşehir meclisine ayrıca 7 üye (başkan dâhil 8)',
          'Toplam 31 meclis üyesi (3 kontenjan + 28 d’Hondt) — Büyükşehir meclisine ayrıca 6 üye (başkan dâhil 7)',
          'Toplam 45 meclis üyesi (5 kontenjan + 40 d’Hondt) — Büyükşehir meclisine ayrıca 9 üye (başkan dâhil 10)',
          'Toplam 37 meclis üyesi (3 kontenjan + 34 d’Hondt) — Büyükşehir meclisine ayrıca 8 üye (başkan dâhil 9)',
          'Toplam 55 meclis üyesi (6 kontenjan + 49 d’Hondt) — Büyükşehir meclisine ayrıca 11 üye (başkan dâhil 12)'
        ],
        0,
        '2972 m. 5’e göre nüfusu 250.001–500.000 arasında olan (460.000 nüfuslu) belediyede toplam meclis üye sayısı 37, bunun 4’ü kontenjan, 33’ü nispi temsil (d’Hondt) üyesidir. 2972 m. 6’ya göre büyükşehir belediye meclisine her ilçe belediye meclisi üye tam sayısının beşte biri (37 / 5 = 7,4 → kesirler dikkate alınmaz, 7 üye) katılır (ilçe belediye başkanı da doğal üye olduğundan büyükşehre toplam 8 temsilci katılır).',
        '2972 s. K. m. 5–6'
      ),
      q(
        11,
        3,
        'İleri',
        'Olay: (M) belediyesinin nüfusu 19.500 olup son yerel seçimlerde belediye başkanlığı, belediye meclisi üyeliği ve mahalle muhtarlığı seçimleri aynı gün yapılmıştır. Seçim sonuçlarına göre (X) Partisi belediye başkanlığını %38 oyla kazanmış, ancak belediye meclisi seçiminde yalnızca %34 oy almış, (Y) Partisi ise %39 oyla belediye meclisinde birinci parti olmuştur. Öte yandan bir mahalle muhtarlığında seçimi %26 oy alan aday önde tamamlamıştır.\n\n2972 sayılı Kanun m. 2’deki seçim sistemleri dikkate alındığında aşağıdakilerden hangisi doğrudur?',
        [
          'Belediye başkanlığında ve muhtarlıkta adayların %50+1 oy alması şart olduğundan ikinci tura gidilir.',
          'Kontenjan üyelikleri belediye başkanlığını kazanan (X) Partisine verilir.',
          'Belediye meclisi seçiminde de %10 barajı değil, salt çoğunluk sistemi uygulanır.',
          'Belediye başkanı seçilebilmek için o beldede 2/3 çoğunluk şarttır.',
          'Belediye başkanlığı ve muhtarlıkta tek turlu çoğunluk (en çok oy alanın kazandığı basit çoğunluk) sistemi uygulandığından %38 ile başkan, %26 ile muhtar seçilir; belediye meclisinde ise %10 barajlı d’Hondt sistemi uygulanır ve kontenjan üyesi (1 üye) belediye meclisi oylamasında birinci olan (Y) Partisine verilir.'
        ],
        4,
        '2972 sayılı Kanun m. 2 ve 23 gereğince belediye başkanı ve muhtar/ihtiyar heyeti seçimlerinde tek turlu en yüksek oyu alanın kazandığı çoğunluk sistemi uygulanır. Belediye meclisi (ve il genel meclisi) ise %10 seçim çevresi barajlı d’Hondt sistemine tabidir ve m. 23 gereği kontenjan üyelikleri belediye meclisi seçiminde en çok oyu alan partiye verilir (belediye başkanlığını başka parti kazanmış olsa dahi).',
        '2972 s. K. m. 2, 23'
      ),
      q(
        11,
        4,
        'İleri',
        'Olay: Büyükşehir belediyesi statüsünde bulunan (Z) ilinde büyükşehir belediye başkanlığı seçimi yapılacaktır. İl sınırları içinde 14 ilçe bulunmaktadır. İlçelerden biri il merkezine 110 km uzaklıktaki kırsal bir ilçedir ve bu ilçedeki bazı seçmenler "Biz büyükşehir merkezinde oturmuyoruz, büyükşehir belediye başkanı seçiminde oy pusulamız olmamalı" iddiasında bulunmuşlardır.\n\n2972 sayılı Kanun m. 3 (6360 sayılı Kanun değişikliği sonrası) uyarınca büyükşehir belediye başkanlığı seçiminde "seçim çevresi" neresidir?',
        [
          'Yalnızca büyükşehir merkez ilçelerinin belediye sınırları içi',
          'Büyükşehir belediyesi sınırları (il mülki sınırları) bir bütün olarak tek seçim çevresidir; ildeki bütün seçmenler büyükşehir belediye başkanı seçiminde oy kullanır.',
          'İl sınırındaki yalnızca nüfusu 50.000’i aşan ilçeler',
          'Yalnızca kırsal mahalle statüsünde olmayan merkez mahalleler',
          'Her ilçe kendi içinde ayrı bir büyükşehir seçim çevresidir.'
        ],
        1,
        '6360 sayılı Kanun’la büyükşehir belediyelerinin görev ve yetki sınırları il mülki sınırlarına genişletilmiş, 2972 sayılı Kanun m. 3’teki düzenlemeyle de büyükşehir belediye başkanlığı seçiminde seçim çevresinin "il mülki sınırları içindeki büyükşehir belediyesi sınırları" olduğu kesinleşmiştir. Dolayısıyla ildeki bütün seçmenler büyükşehir başkanlığı için oy kullanır.',
        '2972 s. K. m. 3; 6360 s. K. m. 1'
      ),
      q(
        11,
        5,
        'İleri',
        'Olay: Büyükşehir olmayan bir ilin (T) ilçesinde nüfus 151.000 olarak tespit edilmiştir. Komşu (U) ilçesinin nüfusu ise 149.000’dir. Her iki ilçenin seçeceği il genel meclisi üye sayısı karşılaştırılmaktadır.\n\n2972 sayılı Kanun m. 4 uyarınca (T) ve (U) ilçelerinden il genel meclisine seçilecek üye sayıları aşağıdakilerden hangisinde doğru verilmiştir?',
        [
          '(T) ilçesi 5 üye — (U) ilçesi 5 üye',
          '(T) ilçesi 7 üye — (U) ilçesi 6 üye',
          '(T) ilçesi 6 üye — (U) ilçesi 6 üye',
          '(T) ilçesi 6 üye — (U) ilçesi 5 üye',
          '(T) ilçesi 8 üye — (U) ilçesi 7 üye'
        ],
        3,
        '2972 sayılı Kanun m. 4 uyarınca 100.000’e kadar nüfusta 5 üye seçilir; 100.000’in üzerindeki artık nüfusun ilave +1 üye getirebilmesi için 50.000’den az olmaması gerekir. (T) ilçesi 151.000 nüfusla 100.000 üzeri artığı 51.000 (≥ 50.000) olduğu için 6 üye, (U) ilçesi ise 149.000 nüfusla artığı 49.000 (< 50.000) kaldığı için 5 üye çıkarır.',
        '2972 s. K. m. 4'
      ),
      q(
        11,
        6,
        'Orta',
        '2972 sayılı Kanun m. 5 uyarınca nüfusu 10.000’e kadar olan bir belde/ilçe belediyesinin belediye meclisi toplam üye sayısı ve bunun içindeki kontenjan üye sayısı aşağıdakilerden hangisidir?',
        [
          'Toplam 9 üye (8 d’Hondt + 1 kontenjan)',
          'Toplam 11 üye (10 d’Hondt + 1 kontenjan)',
          'Toplam 15 üye (13 d’Hondt + 2 kontenjan)',
          'Toplam 7 üye (6 d’Hondt + 1 kontenjan)',
          'Toplam 9 üye (kontenjan üyesi yoktur)'
        ],
        0,
        '2972 sayılı Kanun m. 5 ve m. 23 uyarınca en alt nüfus basamağı olan "10.000’e kadar" nüfuslu belediyelerde toplam belediye meclisi üye sayısı 9 olup, bunun 1’i kontenjan adayı (en çok oyu alan partiye verilir), kalan 8’i ise %10 barajlı d’Hondt sistemiyle dağıtılır.',
        '2972 s. K. m. 5, 23'
      ),
      q(
        11,
        7,
        'İleri',
        'Olay: (P) ilinde kurulu bir büyükşehir belediyesinin sınırları içinde 3 ilçe bulunmaktadır: Nüfusu 800.000 olan (X) ilçesi, nüfusu 180.000 olan (Y) ilçesi ve nüfusu 25.000 olan (Z) ilçesi. Her üç ilçede de seçimler yapılmış ve ilçe belediye meclisleri teşekkül etmiştir.\n\n2972 sayılı Kanun m. 5–6 ve 5216 m. 12 uyarınca bu büyükşehir belediye meclisinin toplam üye sayısı (büyükşehir belediye başkanı dâhil) kaç olur?',
        [
          '15 üye',
          '19 üye',
          '22 üye',
          '24 üye',
          '26 üye'
        ],
        2,
        '2972 m. 5–6 gereği: (X) ilçesi 800.000 nüfus → 45 meclis üyesi → 1/5’i = 9 üye (+ 1 ilçe belediye başkanı = 10); (Y) ilçesi 180.000 nüfus → 31 meclis üyesi → 31/5 = 6 üye (+ 1 ilçe belediye başkanı = 7); (Z) ilçesi 25.000 nüfus → 15 meclis üyesi → 15/5 = 3 üye (+ 1 ilçe belediye başkanı = 4). Bunlara 1 de Büyükşehir Belediye Başkanı eklenince toplam = 10 + 7 + 4 + 1 = 22 üye olur.',
        '2972 s. K. m. 5–6; 5216 s. K. m. 12'
      ),
      q(
        11,
        8,
        'İleri',
        'Olay: (R) ilçe belediye meclisi 25 üyeden oluşmaktadır. 2972 sayılı Kanun m. 6’ya göre büyükşehir belediye meclisine bu ilçeden seçilecek 5 üye (25 / 5 = 5), asıl üyelerin seçilme sırasına göre belirlenmektedir. Seçim sonuçlarında (A) Partisi belediye meclisinde birinci olarak 3 kontenjan üyeliğinin tamamını ve nispi temsilden 11 üyeliği kazanmıştır.\n\n2972 sayılı Kanun m. 6 uyarınca bu ilçeden büyükşehir belediye meclisine gidecek ilk 5 üyenin belirlenme sırası nasıl uygulanır?',
        [
          'Önce d’Hondt ile seçilen son sıradaki üyeler büyükşehir meclisine gönderilir.',
          'Büyükşehir meclisine gidecek 5 üyeyi ilçe belediye başkanı kişisel takdiriyle atar.',
          'Kontenjan üyeleri hiçbir zaman büyükşehir belediye meclisine giremez.',
          'Beş üyenin tamamı ilçedeki tüm partilerin eşit kurasıyla seçilir.',
          '2972 m. 6 uyarınca her ilçe belediyesinin asıl üyeliğine seçilenlerden — en yüksek oyu alan partinin kontenjan adayları ilk sıraya alınmak şartıyla — seçilme sırasına göre en baştaki beşte biri (3 kontenjan + d’Hondt sıralamasındaki ilk 2 üye) büyükşehir meclisine üye olur.'
        ],
        4,
        '2972 sayılı Kanun m. 6 uyarınca ilçe belediye meclislerinden büyükşehir belediye meclisine katılacak 1/5 oranındaki üyeler belirlenirken, kontenjan adaylıklarından seçilenler asıl üye sıralamasının en başında yer alır; kalan kısım ise ilçe belediye meclisi üyeliği seçiminde d’Hondt bölme katsayılarına göre en üst sıradan seçilen üyelerden tamamlanır.',
        '2972 s. K. m. 6, 23'
      ),
      q(
        11,
        9,
        'İleri',
        'Olay: (C) ilinin büyükşehir sınırları içinde olmayan (S) ilçesinde iki belde belediyesi ve 30 köy bulunmaktadır. Mahalli idareler genel seçimlerinde (S) ilçesinin bir beldesinde yaşayan seçmen (V), sandık başına gittiğinde kendisine hangi seçimler için oy pusulası verileceğini sormaktadır.\n\n2972 sayılı Kanun m. 1 ve m. 3 çerçevesinde büyükşehir olmayan bir ilin ilçe veya belde merkezinde oturan seçmenin kullanacağı oy pusulası seti aşağıdakilerden hangisidir?',
        [
          'Yalnızca belediye başkanı ve köy muhtarı oy pusulaları',
          'İl genel meclisi üyeliği, belediye başkanlığı, belediye meclisi üyeliği ile mahalle muhtarlığı ve ihtiyar heyeti seçimi oy pusulaları',
          'Büyükşehir belediye başkanı, belediye meclisi ve il genel meclisi oy pusulaları',
          'İl özel idaresi genel sekreteri, belediye başkanı ve kaymakam oy pusulaları',
          'Yalnızca belediye meclisi ve il genel meclisi oy pusulaları (muhtarlık ayrı tarihte yapılır)'
        ],
        1,
        'Büyükşehir olmayan 51 ilde ilçe/belde belediye sınırları içinde (mahallelerde) oturan seçmen; (1) İl genel meclisi üyeliği, (2) Belediye başkanlığı, (3) Belediye meclisi üyeliği ve (4) Mahalle muhtarlığı/ihtiyar heyeti için oy kullanır. Büyükşehir olmayan illerin köylerinde oturan seçmen ise yalnızca il genel meclisi ile köy muhtarlığı/ihtiyar meclisi için oy verir.',
        '2972 s. K. m. 1, 3, 19'
      ),
      q(
        11,
        10,
        'İleri',
        'Olay: Büyükşehir statüsündeki (D) ilinin merkeze 95 km uzaklıktaki kırsal mahallesinde (eski köyünde) oturan seçmen (E), mahalli idareler genel seçiminde sandığa gitmiştir. Önceki yıllarda köyken sadece il genel meclisi ve muhtarlık için oy kullanan (E), 6360 sonrası büyükşehir sisteminde hangi seçimler için oy kullanacağını öğrenmek istemektedir.\n\n6360 sayılı Kanun ve 2972 sayılı Kanun m. 1–3 uyarınca büyükşehir sınırları içindeki bir ilçenin mahallesinde oturan (E)’nin oy kullanacağı seçimler hangileridir?',
        [
          'İl genel meclisi, ilçe belediye başkanı, köy ihtiyar meclisi',
          'Yalnızca büyükşehir belediye başkanı ve mahalle muhtarı',
          'Büyükşehir belediye başkanı, il genel meclisi ve ilçe belediye meclisi',
          'Büyükşehir belediye başkanlığı, ilçe belediye başkanlığı, ilçe belediye meclisi üyeliği ile mahalle muhtarlığı ve ihtiyar heyeti',
          'Yalnızca ilçe belediye başkanlığı ve kırsal mahalle derneği başkanlığı'
        ],
        3,
        '6360 sayılı Kanun ile 30 büyükşehir ilinde il özel idareleri (dolayısıyla il genel meclisi seçimleri) ve köyler (mahalleye dönüştü) kaldırılmıştır. Bu nedenle büyükşehir ilindeki her seçmen (kırsal mahalle dâhil) (1) Büyükşehir belediye başkanı, (2) İlçe belediye başkanı, (3) İlçe belediye meclisi üyeliği ve (4) Mahalle muhtarlığı/ihtiyar heyeti için oy kullanır.',
        '2972 s. K. m. 1, 3; 6360 s. K. m. 1'
      ),
      q(
        11,
        11,
        'İleri',
        'Olay: (N) belediyesinin nüfusu 1.250.000’dir. Bu belediyenin belediye meclisi üye tam sayısı ile kontenjan üye sayısı ve %10 barajlı d’Hondt sistemiyle dağıtılacak üye sayısı hesaplanmaktadır.\n\n2972 sayılı Kanun m. 5 uyarınca nüfusu 1.000.000’dan fazla olan belediyeler için geçerli olan doğru sayılar hangisinde verilmiştir?',
        [
          'Toplam 45 üye — 5 kontenjan — 40 d’Hondt',
          'Toplam 55 üye — 6 kontenjan — 49 d’Hondt',
          'Toplam 65 üye — 7 kontenjan — 58 d’Hondt',
          'Toplam 55 üye — 5 kontenjan — 50 d’Hondt',
          'Toplam 60 üye — 6 kontenjan — 54 d’Hondt'
        ],
        1,
        '2972 sayılı Kanun m. 5 ve 23’e göre nüfusu 1.000.000’dan fazla olan belediyelerde toplam belediye meclisi üye sayısı 55 (üst sınır), kontenjan üye sayısı 6 ve d’Hondt nispi temsil usulüyle dağıtılacak üye sayısı 55 − 6 = 49’dur.',
        '2972 s. K. m. 5, 23'
      ),
      q(
        11,
        12,
        'İleri',
        'Olay: (F) ilçe belediye meclisi seçiminde (A) Partisi 100.000, (B) Partisi 45.000, (C) Partisi 18.000 ve Bağımsız aday 5.000 geçerli oy almıştır. Toplam geçerli oy 168.000’dir. Seçim çevresi barajı hesaplanırken (C) Partisi yetkilileri, "Biz il genelinde %10’u geçtik ama bu ilçede %10,71 aldık, diğer ilçede %8 aldık" tartışması yapmaktadır.\n\n2972 sayılı Kanun m. 23’te düzenlenen "%10 barajı"nın uygulanma ölçeği aşağıdakilerden hangisidir?',
        [
          'Ülke genelindeki bütün yerel seçim oylarının %10’udur.',
          'İl sınırları içindeki tüm ilçelerin toplam oylarının %10’udur.',
          'Kontenjan oylarının %10’udur.',
          'Bağımsız adayların toplamının %10’udur.',
          'Her bir seçim çevresinde (ilçe il genel meclisi veya belde/ilçe belediye meclisi seçim çevresi) o seçim çevresinde kullanılan toplam geçerli oyların %10’udur (onda birlik seçim çevresi barajı).'
        ],
        4,
        '2972 sayılı Kanun m. 23 uyarınca il genel meclisi ve belediye meclisi üyeliklerinde uygulanan baraj, milletvekili genel seçimindeki ülke barajından farklı olarak seçim çevresi onda bir (%10) barajıdır. Her ilçe/belde seçim çevresinde o seçim çevresindeki toplam geçerli oyların %10’unu aşan partiler d’Hondt hesabına girer (bağımsız adaylar baraja tabi değildir).',
        '2972 s. K. m. 23'
      ),
      q(
        11,
        13,
        'İleri',
        'Olay: 2972 sayılı Kanun m. 6 uyarınca büyükşehir belediye meclisine seçilecek üyelerin belirlenmesinde "ilçe belediye meclisi üye tam sayısının beşte biri (1/5)" formülü uygulanmaktadır. (G) ilçesinin nüfusu 72.000 olduğu için ilçe belediye meclisi 25 üyeden, komşu (H) ilçesinin nüfusu ise 120.000 olduğu için ilçe belediye meclisi 31 üyeden oluşmaktadır.\n\nHer iki ilçeden ilçe belediye başkanları haricinde büyükşehir belediye meclisine katılacak meclis üyesi sayısı aşağıdakilerden hangisidir?',
        [
          '(G) ilçesinden 5 üye — (H) ilçesinden 6 üye (31/5 = 6,2’de kesir dikkate alınmaz)',
          '(G) ilçesinden 5 üye — (H) ilçesinden 7 üye (yukarı yuvarlanır)',
          '(G) ilçesinden 6 üye — (H) ilçesinden 7 üye',
          '(G) ilçesinden 4 üye — (H) ilçesinden 6 üye',
          '(G) ilçesinden 5 üye — (H) ilçesinden 5 üye'
        ],
        0,
        '2972 sayılı Kanun m. 6 uyarınca her ilçe belediye meclisinin üye tam sayısının beşte biri büyükşehir belediye meclisi üyesi olur ve artık kesirler nazara alınmaz (aşağı tam sayı alınır). 25 / 5 = 5; 31 / 5 = 6,2 → kesir atılır = 6 üye. (Ayrıca ilçe belediye başkanları doğal üyedir.)',
        '2972 s. K. m. 6'
      ),
      q(
        11,
        14,
        'Orta',
        '2972 sayılı Kanun m. 2 uyarınca aşağıdaki seçim türlerinden hangisinde nispi temsil (d’Hondt) yerine "çoğunluk sistemi" uygulanır?',
        [
          'İlçe il genel meclisi üyeliği seçimi',
          'Belediye meclisi üyeliği seçimi',
          'Büyükşehir ve ilçe belediye başkanlığı ile muhtarlık ve ihtiyar heyeti/meclisi seçimleri',
          'Yalnızca büyükşehir belediye meclisinin 1/5 temsilci tespiti',
          'İl özel idarelerinin bütçe komisyonu seçimi'
        ],
        2,
        '2972 sayılı Kanun m. 2’ye göre belediye başkanlığı, büyükşehir belediye başkanlığı, köy ve mahalle muhtarlıkları ile ihtiyar meclisi/heyeti seçimlerinde çoğunluk sistemi; il genel meclisi ve belediye meclisi üyelikleri seçimlerinde ise onda birlik (%10) barajlı nispi temsil (d’Hondt) sistemi uygulanır.',
        '2972 s. K. m. 2, 23'
      ),
      q(
        11,
        15,
        'İleri',
        'Olay: Bir ilçede 42.000 nüfuslu (L) belediyesinin meclisi için seçim yapılmıştır. Mecliste (X) Partisi oyların %55’ini, (Y) Partisi %35’ini, (Z) Partisi %7’sini ve Bağımsız Aday (B) %13’ünü (gerçek dağılımda toplam %100 içinde (X) %48, (Y) %32, (Z) %7, Bağımsız (B) %13) almıştır.\n\n2972 sayılı Kanun m. 5 ve m. 23 ışığında bağımsız adayın (B) durumu ile meclisteki toplam sandalye sayısı hakkında hangisi doğrudur?',
        [
          '42.000 nüfusta meclis üyesi 25’tir ve bağımsız aday her durumda yalnızca 1 oy alırsa kazanır.',
          '42.000 nüfusta meclis üyesi 15’tir (2 kontenjan + 13 d’Hondt) ve bağımsız adaylar da %10 barajına tabi oldukları için %13’le ancak barajı geçmiştir.',
          'Bağımsız adaylar hiçbir seçim çevresinde belediye meclisine aday olamazlar.',
          '42.000 nüfuslu belediyede meclis toplam 15 üyeden oluşur (2 kontenjan (X) Partisine verilir, kalan 13 üye d’Hondt ile dağıtılır); (Z) Partisi %10 barajının altında kaldığı için hesaba katılmaz; Bağımsız Aday (B) ise %10 barajına tabi olmadan kendi oyu (1’e bölünmüş hâli) d’Hondt sıralamasına girdiğinden yüksek oyuyla sandalye kazanır.',
          'Kontenjan adaylıkları (X) ve (Y) partileri arasında 1’er olarak paylaştırılır.'
        ],
        3,
        '2972 m. 5’e göre 20.001–50.000 nüfusta belediye meclisi 15 üyeden (2 kontenjan + 13 d’Hondt) oluşur. M. 23 gereğince %10 seçim çevresi barajı siyasi partiler için geçerlidir; bağımsız adaylar baraja tabi değildir (d’Hondt bölmesinde sadece 1’e bölünen oyları sıraya girer ve ilk 13 içine girerse seçilir). Kontenjan (2 üye) ise tamamıyla en çok oyu alan (X) Partisine verilir.',
        '2972 s. K. m. 5, 23'
      ),
      q(
        11,
        16,
        'İleri',
        'Olay: (V) ilçesinin nüfusu son genel nüfus/ADNKS sonuçlarına göre 99.500’den 101.200’e yükselmiştir. Ancak YSK tarafından mahalli idareler genel seçimlerinden önce ilan edilen üye sayısı cetvelinde (V) belediyesinin meclis üye sayısı belirlenmiştir.\n\n2972 sayılı Kanun m. 5 ve m. 7 uyarınca (V) belediyesinin meclis üye sayısı ile nüfus esasının tespit zamanı hakkında hangisi doğrudur?',
        [
          'Nüfus 101.200 olduğundan 31 meclis üyesi çıkar; üye sayıları seçimin ertesi günü belirlenir.',
          '100.000 sınırını geçtiği için 45 meclis üyesi çıkar.',
          '2972 m. 7 gereği üye sayıları son 5 yılın ortalamasına göre kaymakamlıkça belirlenir.',
          'Meclis üye sayısı her yıl Ocak ayında nüfus arttıkça ara seçimle büyütülür.',
          'Nüfusu 100.001–250.000 arasında olan (V) belediyesinde toplam 31 meclis üyesi (3 kontenjan + 28 d’Hondt) seçilir; üye sayılarının tespitinde seçimlerden önce TÜİK verileri (son genel nüfus sayımı/ADNKS) esas alınarak Yüksek Seçim Kurulu tarafından ilan edilen nüfus esas alınır.'
        ],
        4,
        '2972 sayılı Kanun m. 5 ve 7’ye göre il genel meclisi ve belediye meclisi üye sayılarının tespitinde, seçim dönemi başlangıcından önce açıklanmış olan en son genel nüfus sayımı (güncel ADNKS) sonuçları esas alınır ve YSK tarafından ilan edilir. 100.001–250.000 aralığı için belediye meclisi 31 (3 kontenjan + 28 d’Hondt) üyedir.',
        '2972 s. K. m. 5, 7'
      ),
      q(
        11,
        17,
        'İleri',
        'Olay: 2972 sayılı Kanun m. 7 çerçevesinde bir ilin ilçelerinden biri olan (Y) ilçesinin nüfusu 40.000 olduğu hâlde, seçimler yapıldıktan 1 yıl sonra yapılan yeni ADNKS sayımında bu ilçeye büyük bir üniversite yerleşkesi açıldığı için nüfus 82.000’e fırlamıştır. İlçe halkı "İl genel meclisindeki 3 üyemiz artık yetersiz, derhal +2 ek üye için ara seçim yapılsın" başvurusunda bulunmuştur.\n\n2972 sayılı Kanun m. 7 ve seçim dönemi istikrarı açısından bu talep neden kabul edilemez?',
        [
          'İl genel meclisi üye sayısı tüm ilçelerde 10 kişi olarak sabittir.',
          'Seçilecek üye sayıları seçim öncesi ilan edilen nüfus verilerine göre o 5 yıllık seçim dönemi için bir kez tespit edilir; dönem içinde nüfusun artması veya azalması ara seçimle yeni üyelik ihdasını gerektirmez.',
          'Nüfus artışı ancak belediye başkanını düşürür, il genel meclisine etki etmez.',
          'Ara seçim talebi yalnızca İçişleri Bakanının imzasıyla YSK’ya yapılabilir.',
          'Üniversite öğrencileri seçmen sayılsa da hiçbir ilçenin nüfus hesabına katılmazlar.'
        ],
        1,
        '2972 sayılı Kanun m. 4, 5 ve 7’ye göre meclis üye sayıları genel seçim başlangıcından önce kesinleşmiş en son nüfus verilerine göre belirlenir ve bir sonraki genel seçime kadar o dönemin meclis tam sayısı olarak sabit kalır. Dönem içindeki nüfus dalgalanmaları nedeniyle meclis üye sayısında artırma veya eksiltme yapılmaz.',
        '2972 s. K. m. 4–5, 7–8'
      ),
      q(
        11,
        18,
        'İleri',
        'Olay: Büyükşehir belediyesi sınırları içindeki bir ilçede (A) Partisi %42 oyla ilçe belediye başkanlığını kazanmış; ancak ilçe belediye meclisi seçiminde (B) Partisi %44 ile birinci, (A) Partisi %41 ile ikinci olmuştur. Toplam 31 üyeli mecliste 1/5 oranı olan 6 üye büyükşehir meclisine gönderilecektir (kontenjan = 3 üye).\n\n2972 sayılı Kanun m. 6 ve 23 birlikte değerlendirildiğinde büyükşehir meclisine gidecek bu 6 üyenin parti dağılımı nasıl oluşur?',
        [
          'İlçe belediye meclisinde birinci olan (B) Partisi 3 kontenjan üyeliğinin tamamını alır ve kontenjan üyeleri ilk sırada yer aldığı için büyükşehir meclisine giden 6 üyenin ilk 3’ü doğrudan (B) Partisinin kontenjan üyeleri, kalan 3’ü ise d’Hondt sıralamasındaki ilk 3 meclis üyesi olur (ilçe belediye başkanı olan (A) Partili başkan da doğal üyedir).',
          'Büyükşehir meclisine gidecek 6 üyenin tamamını belediye başkanlığını kazanan (A) Partisi seçer.',
          'Kontenjan üyeleri ilçe belediye başkanını seçen (A) Partisine yazılır.',
          'Büyükşehir belediye meclisine yalnızca (B) Partisi üyeleri girebilir, (A) Partili ilçe başkanı giremez.',
          '6 üye iki parti arasında 3–3 eşit olarak zorunlu paylaştırılır.'
        ],
        0,
        '2972 m. 23 gereğince kontenjan üyelikleri (burada 31 üyeli mecliste 3 üye) belediye meclisi seçiminde en çok oyu alan (B) Partisine verilir. M. 6 uyarınca da ilçe belediye meclisinden büyükşehre gidecek 1/5 (6) üye belirlenirken kontenjan üyeleri ilk sırada yer alır; kalan 3 üye ise d’Hondt sırasındaki en üstteki üyelerden alınır. Ayrıca ilçe belediye başkanı ((A) Partili) doğal büyükşehir meclis üyesidir.',
        '2972 s. K. m. 6, 23'
      ),
      q(
        11,
        19,
        'Orta',
        '2972 sayılı Kanun m. 5’te sayılan nüfus dilimleri ile belediye meclisi toplam üye sayıları ve kontenjan sayıları eşleştirmelerinden hangisi yanlıştır?',
        [
          '10.001 – 20.000 arası → 11 üye (1 kontenjan)',
          '20.001 – 50.000 arası → 15 üye (2 kontenjan)',
          '50.001 – 100.000 arası → 21 üye (2 kontenjan)',
          '100.001 – 250.000 arası → 31 üye (3 kontenjan)',
          '500.001 – 1.000.000 arası → 45 üye (5 kontenjan)'
        ],
        2,
        '2972 sayılı Kanun m. 5’e göre 50.001 – 100.000 nüfus aralığında belediye meclisi üye sayısı 21 değil 25’tir (kontenjan üye sayısı da 2 değil 3’tür). Diğer tüm eşleştirmeler doğrudur.',
        '2972 s. K. m. 5'
      ),
      q(
        11,
        20,
        'İleri',
        'Olay: Büyükşehir olmayan bir ilin merkez ilçesinin nüfusu 320.000 olarak açıklanmıştır. Merkez ilçeden seçilecek il genel meclisi üye sayısının hesaplanmasında bir uzman "Her 100.000 için +1 eklenir, artık nüfus 20.000 olduğundan ve 50.000’in altında kaldığından toplam 7 üye seçilir" derken; bir başka uzman "320.000’de 3 tane 100.000 var, o yüzden 5 + 3 = 8 üye olmalı" demiştir.\n\n2972 sayılı Kanun m. 4’ün açık formülü uygulandığında doğru il genel meclisi üye sayısı kaçtır?',
        [
          '5 üye',
          '6 üye',
          '8 üye',
          '7 üye (ilk 100.000 için 5 + sonraki iki tam 100.000 için +2 = 7; kalan 20.000 artık nüfus 50.000’in altında olduğu için ilave edilmez)',
          '9 üye'
        ],
        3,
        '2972 sayılı Kanun m. 4 formülünde ilk 100.000 nüfusa 5 üye verilir; 100.000’den fazla her 100.000 için +1 üye eklenir (yani 200.000 için +1 = 6; 300.000 için +1 = 7). Kalan 20.000 artık nüfus ise 50.000 eşiğinin altında kaldığından ilave üye getirmez. Sonuç: 7 üye.',
        '2972 s. K. m. 4'
      )
    ]
  },
  {
    id: 'kanun-2972-test-12',
    testNumber: 12,
    title: 'Test 12 · Seçim Dönemi, Takvim ve Seçilme Yeterliliği Şartları',
    articleRange: 'm. 8–10',
    focusSummary:
      '5 yıllık seçim dönemi ve 1 Ocak başlangıç – Mart ayının son Pazar günü oy verme kuralı, seçilme yaşının 18’e indirilmesi, 6 ay ikamet şartının yalnızca meclis üyelikleri ve muhtarlıklarda aranıp belediye başkanlığında aranmaması, seçilme engelleri (askerlik, kısıtlılık, suç mahkûmiyetleri) ve adaylık başvurusu.',
    durationMinutes: 25,
    questions: [
      q(
        12,
        1,
        'İleri',
        'Olay: (A) ilinin büyükşehir belediye başkanlığı ve (B) ilçesinin belediye meclisi üyeliği seçimlerinde aday olmak isteyen 22 yaşındaki hukuk mezunu (K), 10 yıldır Ankara’da ikamet etmektedir ve (A) ili ile (B) ilçesine yalnızca seçimlerden 15 gün önce nüfus/adres kaydını aldırmıştır. İlçe seçim kurulu her iki adaylığı da "6 ay oturma şartını taşımadığı" gerekçesiyle reddetmiştir.\n\n2972 sayılı Kanun m. 9 çerçevesinde ilçe seçim kurulunun bu iki ret kararının hukuki durumu nedir?',
        [
          'Belediye meclisi üyeliği adaylığı için 6 ay oturma şartı arandığından bu adaylığın reddi hukuka uygundur; ancak belediye başkanlığı (ve büyükşehir belediye başkanlığı) adaylığında 6 ay oturma şartı aranmadığından başkan adaylığının bu gerekçeyle reddi hukuka aykırıdır.',
          'Her iki adaylığın da reddi tamamen hukuka uygundur; başkanlıkta da 6 ay oturma şartı vardır.',
          'Her iki adaylığın da reddi hukuka aykırıdır; hiçbir mahalli seçimde ikamet şartı aranmaz.',
          '22 yaşındaki bir kişi ne belediye başkanı ne de meclis üyesi olabilir (yaş sınırı 25’tir).',
          'Yalnızca büyükşehir belediye başkanlığında 1 yıl ikamet şartı vardır, mecliste yoktur.'
        ],
        0,
        '2972 sayılı Kanun m. 9 uyarınca il genel meclisi ve belediye meclisi üyeliğine seçilebilmek için seçim çevresinde en az 6 ay oturmuş olmak şarttır (muhtarlık için de m. 31’de aynı şart vardır). Buna karşılık belediye başkanlığı (büyükşehir dâhil) adaylığı için seçim çevresinde 6 ay oturma şartı aranmaz. Ayrıca 7062 sayılı Kanun’la seçilme yaşı 18’e indirilmiştir.',
        '2972 s. K. m. 9, 31'
      ),
      q(
        12,
        2,
        'İleri',
        'Olay: 2972 sayılı Kanun m. 8 uyarınca mahalli idareler genel seçimleri 5 yılda bir yapılır. Bir sonraki mahalli idareler genel seçiminin takvim yılı olan 2029 yılında seçim döneminin başlangıç tarihi ile olağan oy verme günü tespit edilmektedir.\n\n2972 sayılı Kanun m. 8’de öngörülen seçim başlangıç tarihi ve oy verme günü kuralı aşağıdakilerden hangisidir?',
        [
          'Seçim başlangıcı 1 Şubat, oy verme günü Nisan ayının ilk Pazar günüdür.',
          'Seçim başlangıcı 1 Aralık (önceki yıl), oy verme günü Mayıs ayının son Pazar günüdür.',
          'Seçim başlangıcı seçimden 60 gün önce, oy verme günü ise Haziran ayının ilk Pazar günüdür.',
          'Her seçim döneminin beşinci yılının 1 Ocak günü seçimlerin başlangıç tarihidir; aynı yılın Mart ayının son Pazar günü oy verme günüdür.',
          'Seçim tarihi her defasında TBMM kararıyla Mart veya Ekim aylarına ertelenerek belirlenir.'
        ],
        3,
        '2972 sayılı Kanun m. 8’in açık hükmüne göre mahalli idare seçimleri beş yılda bir yapılır; her seçim döneminin beşinci yılının 1 Ocak günü seçimlerin başlangıç tarihidir ve aynı yılın Mart ayının son Pazar günü oy verme günüdür.',
        '2972 s. K. m. 8'
      ),
      q(
        12,
        3,
        'İleri',
        'Olay: 1999 doğumlu olan 25 yaşındaki (E), il genel meclisi üyeliğine aday olmuştur. Seçim kurulu askerlik yükümlülüğü bakımından (E)’nin yoklama kaçağı olmadığını ve kanunen tecilli bulunduğunu tespit etmiştir; buna rağmen bir rakip aday "fiilen askere gidip terhis olmadığı için seçilemez" itirazını yapmıştır.\n\nAnayasa m. 76 ve 2972 sayılı Kanun m. 9 (2017–2018 Anayasa/7062 uyumu sonrası) çerçevesinde askerlik şartının güncel anlamı nedir?',
        [
          'Askerliğini fiilen 12 ay er olarak yapmayan hiç kimse 30 yaşına kadar belediye meclisine aday olamaz.',
          'Anayasa m. 76 değişikliği ve 7062 sayılı Kanun uyumu sonrasında "yükümlü olduğu askerlik hizmetini yapmamış olanlar" ibaresi "askerlikle ilişiği olanlar" şeklinde değiştirilmiş olduğundan, yoklama kaçağı/bakaya olmayan ve kanunen askerlikle ilişiği bulunmayan (tecilli, muaf veya tamamlamış) 18 yaşını doldurmuş vatandaşlar seçilme hakkına sahiptir.',
          'Askerlik şartı yalnızca köy muhtarları için aranır, meclis üyelerinde aranmaz.',
          'Tecilli olmak adaylığa kesin engeldir, yalnızca çürük raporu olanlar aday olabilir.',
          'Seçilme yaşı kadınlarda 18, erkeklerde askerlik sebebiyle 25 olarak uygulanır.'
        ],
        1,
        '2017 Anayasa değişikliği ve 7062 sayılı Kanun ile seçilme yaşı 18’e indirilmiş ve "yükümlü olduğu askerlik hizmetini yapmamış olanlar" şartı "askerlikle ilişiği olanlar" biçiminde güncellenmiştir. Buna göre askerlik yükümlülüğünü ertelemiş (tecilli), muaf veya tamamlamış olup yoklama kaçağı/bakaya durumunda olmayan 18 yaşını doldurmuş kişiler aday olabilir.',
        '2972 s. K. m. 9; Anayasa m. 76'
      ),
      q(
        12,
        4,
        'İleri',
        'Olay: (T) ilçesinde yapılacak belediye meclisi seçimleri öncesinde 19 yaşındaki üniversite öğrencisi (Z), doğup büyüdüğü ve ailesiyle kesintisiz ikamet ettiği ilçeden meclis üyeliğine adaylığını koymuştur. Aynı ilçedeki bir diğer aday olan (M) ise 17 yaşında olup seçim günü olan Mart ayının son Pazar gününden 10 gün sonra 18 yaşını dolduracaktır.\n\n2972 sayılı Kanun m. 9 ve seçilme yaşı kuralı bakımından (Z) ve (M)’nin adaylık durumları nedir?',
        [
          'Her ikisi de 25 yaşını doldurmadıkları için aday olamazlar.',
          'Her ikisi de aday olabilir; (M) mazbata alacağı tarihte 18’i dolduracağı için yeterlidir.',
          '18 yaş yalnızca köy muhtarlığında geçerlidir; belediye meclisinde 21 yaş şartı vardır.',
          '(Z) öğrenci olduğu için seçilme yeterliliğini kaybeder.',
          '(Z) 18 yaşını doldurduğu için aday olabilir; (M) ise oy verme gününde henüz 18 yaşını doldurmamış olduğundan aday olamaz.'
        ],
        4,
        '7062 sayılı Kanun ve Anayasa m. 76 uyarınca mahalli idareler seçimlerinde seçilme yaşı 18’dir ve bu yaş şartının en geç seçim/oy verme gününde (YSK adaylık kesinleşme/oy verme kriterine göre oy verme gününde) tamamlanmış olması gerekir. 19 yaşındaki (Z) aday olabilirken, seçim günü hâlâ 17 yaşında olan (M) aday olamaz.',
        '2972 s. K. m. 9; Anayasa m. 76'
      ),
      q(
        12,
        5,
        'İleri',
        'Olay: (P) ilçesi belediye meclisi üyeliğine aday olan (S)’nin taksirli bir trafik kazasından dolayı 1 yıl 6 ay kesinleşmiş hapis cezası bulunmaktadır. Öte yandan aynı ilçedeki diğer aday (R)’nin ise kasten işlediği bir yaralama suçundan dolayı 1 yıl 2 ay kesinleşmiş hapis cezası vardır (TCK m. 53 hak yoksunluğu kapsamı hariç ceza süresi açısından 2839/2972 ölçütü incelenmektedir).\n\n2972 sayılı Kanun m. 9’un atıf yaptığı 2839 sayılı Kanun m. 11 ve Anayasa m. 76 çerçevesinde taksirli ve kasıtlı suç mahkûmiyetlerinin seçilmeye etkisi nedir?',
        [
          'Hem (S) hem de (R) 1 yıldan fazla hapis cezası aldığı için kesinlikle seçilemez.',
          'Her iki aday da cezalarını çektikleri takdirde sınırsız seçilme hakkına sahiptir.',
          'Taksirli suçlardan verilen hapis cezaları süre sınırına bakılmaksızın seçilme yeterliliğini ortadan kaldırmaz (dolayısıyla (S) seçilebilir); buna karşılık taksirli suçlar hariç toplam 1 yıl veya daha fazla hapis cezası alan (R) seçilme yeterliliğini kaybeder.',
          'Kasıtlı suçlarda sınır 5 yıl, taksirli suçlarda sınır 6 aydır.',
          'Yalnızca zimmet ve rüşvet suçları engeldir, 1 yıl 2 ay kasıtlı yaralama engel değildir.'
        ],
        2,
        'Anayasa m. 76 ve 2972 m. 9’un yollamasıyla 2839 sayılı Milletvekili Seçimi Kanunu m. 11 uyarınca "taksirli suçlar hariç toplam bir yıl veya daha fazla hapis ile ağır hapis cezasına hüküm giymiş olanlar" (ayrıca affa uğramış olsalar bile sayılan katalog suçlardan hüküm giyenler) seçilemezler. Taksirli suç mahkûmiyeti engel oluşturmaz.',
        '2972 s. K. m. 9; 2839 s. K. m. 11; Anayasa m. 76'
      ),
      q(
        12,
        6,
        'İleri',
        'Olay: (K) ilçe belediye başkanlığına seçilen (B)’nin, seçimden 3 yıl önce işlediği bir resmi belgede sahtecilik / rüşvet suçundan dolayı yargılandığı ceza davasında mahkûmiyet kararı seçimlerden 8 ay sonra Yargıtay tarafından onanarak kesinleşmiştir.\n\n2972 sayılı Kanun m. 9, 2839 m. 11 ve 5393 m. 44 birlikte değerlendirildiğinde bu durumda (B)’nin başkanlık sıfatı nasıl sona erer?',
        [
          'Suç seçimden önce işlendiği için hiçbir şekilde görevden düşürülemez.',
          'Mahkûmiyet kesinleştiği gün ilçe seçim kurulu tarafından yeni genel seçim yapılır.',
          'Sadece belediye meclisi isterse 2/3 oyla düşürür.',
          'Seçilmeye engel bir suçtan kesinleşen mahkûmiyet (kısıtlanma/seçilme yeterliliğinin kaybı) hâlinde 5393 m. 44 uyarınca İçişleri Bakanlığının başvurusu üzerine Danıştay kararıyla belediye başkanlığı sıfatı sona erer ve ardından meclis kalan süre için yeni başkan seçer.',
          'Seçim kurulu başkanı aynı gün mazbatayı ikinci olan adaya devreder.'
        ],
        3,
        'Seçildikten sonra seçilmeye engel bir suçtan kesin hüküm giyilmesi hâlinde seçilme yeterliliği kaybedilmiş olur. 5393 sayılı Kanun m. 44 uyarınca belediye başkanının seçilme yeterliliğini kaybetmesi durumunda İçişleri Bakanlığının bildirimi üzerine Danıştay tarafından başkanlık sıfatının sona erdirilmesine karar verilir (tam kanunsuzluk kapsamındaki seçim öncesi kesinleşmiş mahkûmiyetlerde ise YSK mazbata iptali de gündeme gelebilir).',
        '2972 s. K. m. 9; 5393 s. Bel. K. m. 44–45'
      ),
      q(
        12,
        7,
        'İleri',
        'Olay: (L) ilçesinde yapılan mahalli idareler seçiminde, ilçe merkezindeki bir devlet hastanesinde 5 yıldır başhekim olarak görev yapan doktor (Y), görevli olduğu ilçenin belediye meclisi üyeliğine aday olmak istemiştir. Ancak ikametgâh adresi 5 yıldır komşu ilçede görünmektedir ve seçime 2 ay kala ikametgâhını (L) ilçesine taşımıştır.\n\n2972 sayılı Kanun m. 9 çerçevesinde (Y)’nin belediye meclisi üyeliği adaylığı hakkında hangisi doğrudur?',
        [
          '2972 m. 9 uyarınca belediye meclisi üyeliğine seçilebilmek için o seçim çevresinde (L ilçesi/beldesinde) fiilen en az 6 ay oturmuş olmak şart olduğundan, 2 ay önce ikametini taşıyan (Y) bu şartı sağlamamıştır.',
          '(Y) kamu görevlisi olduğu için görev yaptığı ilçede hiç oturmasa da otomatik 6 ay ikametli sayılır.',
          'Sağlık çalışanları belediye meclisi seçimlerinde ikamet şartından muaftır.',
          'Başhekim komşu ilçeden yalnızca il genel meclisine değil büyükşehir meclisine doğrudan girer.',
          'İkamet şartı yalnızca 1 aydır, 2 ay oturması fazlasıyla yeterlidir.'
        ],
        0,
        '2972 sayılı Kanun m. 9 gereğince il genel meclisi ve belediye meclisi üyeliğine seçilebilmek için seçim çevresinde en az 6 ay oturmuş olmak (ikamet şartı) zorunludur. Görev yeri başka bir ilçede olup ikametini seçime 2 ay kala taşıyan aday 6 ay şartını karşılamaz (yalnızca belediye başkanlığında 6 ay oturma şartı aranmaz).',
        '2972 s. K. m. 9'
      ),
      q(
        12,
        8,
        'Orta',
        '2972 sayılı Kanun m. 9 ve 2839 sayılı Kanun m. 11’e göre aşağıdakilerden hangisi mahalli idare seçimlerinde seçilme engellerinden biri değildir?',
        [
          'Kısıtlı olmak',
          'En az ilkokul mezunu olmamak',
          'Yükseköğrenim (üniversite) mezunu olmamak',
          'Kamu hizmetlerinden yasaklı olmak',
          'Affa uğramış olsalar bile zimmet, ihtilas, irtikâp, rüşvet, hırsızlık ve dolandırıcılık suçlarından hüküm giymiş olmak'
        ],
        2,
        '2972 m. 9 ve Anayasa m. 76 gereğince seçilebilmek için "en az ilkokul mezunu olmak" yeterlidir; belediye başkanı, il genel meclisi veya belediye meclisi üyeliği için yükseköğrenim mezunu olma şartı aranmamaktadır.',
        '2972 s. K. m. 9; Anayasa m. 76'
      ),
      q(
        12,
        9,
        'İleri',
        'Olay: (D) ilçesinin belediye başkanlığı seçiminde, seçime katılan (X) Partisinin adayı seçimlerden 10 gün önce kesinleşmiş rüşvet suçundan mahkûmiyet almıştır; ancak ilçe seçim kurulu oy pusulaları basıldığı için durumu fark etmemiş ve (X) Partisinin adayı sandıkta en çok oyu almıştır.\n\n298 sayılı Kanun ve 2972 sayılı Kanun ışığında seçilme yeterliliği bulunmayan adayın durumu ve mazbata süreci hakkında hangisi doğrudur?',
        [
          'Oyların çoğunu aldığı için mutlaka mazbatası verilir ve 5 yıl görev yapar.',
          'Mazbatası verilir ancak yalnızca belediye meclisinde oy kullanamaz.',
          'Seçilme yeterliliği olmayan adayın yerine otomatik olarak kendi partisinin ilçe başkanı geçer.',
          'Sadece 10 gün önce kesinleşen hükümler sonraki seçime ertelenir.',
          'Seçim günü itibarıyla seçilme yeterliliğini taşımadığı kesin mahkûmiyetle sabit olduğundan tam kanunsuzluk kapsamında mazbatası iptal edilir/verilmez ve ilgili seçim mevzuatı uyarınca boşalan/yenilenen seçim prosedürü uygulanır.'
        ],
        4,
        'Seçim yeterliliğinin yokluğu (örneğin adaylık/seçim tarihinde kesinleşmiş seçilmeye engel mahkûmiyet) YSK içtihadında süreye bağlı olmayan "tam kanunsuzluk" sebebidir. Seçilme yeterliliği bulunmayan kişiye mazbata verilmez, verilmişse YSK tarafından iptal edilir ve kanunda öngörülen ara/yenileme seçimi usulü işletilir.',
        '2972 s. K. m. 9, 29; 298 s. K. m. 130'
      ),
      q(
        12,
        10,
        'İleri',
        'Olay: (H) ilçesinin belediye başkanlığı seçimine katılmak isteyen 20 yaşındaki bir genç, lise eğitimini yurt dışında tamamlamış ve diploma denkliğini almış; ayrıca Türkçe okuryazarlığı yanında belediye mevzuatına hâkimdir. Ancak ilçe seçim kurulu "belediye başkanı olmak için en az lisans mezunu olmak gerekir" diyerek başvurusunu reddetmiştir.\n\nAnayasa m. 76 ve 2972 m. 9 uyarınca seçim kurulunun ret kararı hakkında hangisi doğrudur?',
        [
          'Ret kararı hukuka uygundur; büyükşehir/ilçe belediye başkanı için lisans şarttır.',
          'Ret kararı hukuka aykırıdır; mahalli idareler seçimlerinde (belediye başkanlığı dâhil) öğrenim şartı "en az ilkokul mezunu olmak"tır ve seçilme yaşı 18’dir.',
          'Ret kararı kısmen doğrudur; lisans değil ama en az önlisans şartı aranır.',
          'Yurt dışında lise bitirenler Türkiye’deki hiçbir yerel seçimde aday olamaz.',
          '20 yaşındaki aday yalnızca muhtar olabilir, belediye başkanı olamaz.'
        ],
        1,
        'Anayasa m. 76 ve 2972 m. 9 uyarınca mahalli idareler seçimlerinde hem seçilme yaşı 18’dir hem de eğitim şartı en az ilkokul mezunu olmaktır. Yurt dışı denkliği bulunan lise mezunu 20 yaşındaki vatandaş hem yaş hem öğrenim şartını fazlasıyla taşımaktadır.',
        '2972 s. K. m. 9; Anayasa m. 76'
      ),
      q(
        12,
        11,
        'İleri',
        'Olay: (N) ili belediye başkanlığı seçiminde, geçmişte zimmet suçundan 8 ay hapis cezası almış, bu cezası infaz edilmiş ve hatta 4 yıl sonra genel afla/adli sicil silinmesiyle memnu hakların iadesi kararı almış olan (V), belediye başkanlığına aday olmak istemiştir.\n\nAnayasa m. 76 ve 2839 m. 11/f-3 çerçevesinde zimmet, irtikâp, rüşvet gibi yüz kızartıcı suçların affa uğraması veya memnu hakların iadesi hâlinde seçilme ehliyeti hakkında yerleşik YSK ve Anayasa kuralı nasıldır?',
        [
          '8 ay 1 yılın altında kaldığı için zimmet suçundan hüküm giyenler her zaman aday olabilir.',
          'Genel af çıkarsa otomatik olarak bütün siyasi haklar ve adaylık hakkı geri gelir.',
          'Adli sicil kaydından silinen her suçta belediye başkanlığına adaylık mümkündür.',
          'Anayasa m. 76 ve 2839 m. 11’de açıkça "affa uğramış olsalar bile" zimmet, ihtilas, irtikâp, rüşvet, hırsızlık, dolandırıcılık, sahtecilik, inancı kötüye kullanma ve dolanlı iflas gibi yüz kızartıcı suçlardan hüküm giyenlerin seçilemeyeceği düzenlenmiştir (memnu hakların iadesi kararı Anayasa’daki açık yasağı kaldırmaz — YSK yerleşik uygulaması).',
          'Yalnızca hırsızlık suçunda yasak vardır, zimmet suçunda yoktur.'
        ],
        3,
        'Anayasa m. 76/2 ve 2839 m. 11/f-3’te sayılan katalog suçlarda (zimmet, irtikâp, rüşvet, hırsızlık, dolandırıcılık, sahtecilik vb.) süre sınırı (1 yıl şartı) olmaksızın ve "affa uğramış olsalar bile" seçilme engeli öngörülmüştür. Yerleşik YSK içtihadına göre Anayasa hükmündeki bu açık seçilme yasağı adli sicilden silme veya memnu hakların iadesi kararıyla aşılamaz.',
        '2972 s. K. m. 9; 2839 s. K. m. 11; Anayasa m. 76'
      ),
      q(
        12,
        12,
        'İleri',
        'Olay: (G) ilçesinde 6 ay ikamet şartını doldurup doldurmadığı tartışılan bir belediye meclisi adayının adres kayıt geçmişi incelenmiştir. Adayın son 8 aydır (G) ilçesinde fiilen yaşadığı elektrik/su faturaları ve muhtarlık/Nüfus kaydı ile sabit olmakla birlikte, 4 ay önce kısa bir süreliğine 10 günlüğüne başka bir ilçeye adresini alıp tekrar geri döndüğü ortaya çıkmıştır.\n\n2972 sayılı Kanun m. 9’daki 6 ay oturma şartının yorumlanmasında seçim kurullarının ve YSK’nın uygulaması nasıldır?',
        [
          'Adaylık başvurusu öncesinde seçim çevresinde kesintisiz 6 ay oturma şartı aranır; ancak adres kaydındaki maddi hata veya fiili ikametin kesintisiz sürdüğünün resmi belgelerle kanıtlanması hâlleri YSK’ca somut olaya göre değerlendirilir, kural olarak seçim çevresinde kesintisiz 6 ay ikamet esastır.',
          'Kişi hayatının herhangi bir döneminde 6 ay oturmuşsa bugün hiç oturmasa da aday olur.',
          '10 gün tatile gitmek bile 6 aylık ikamet süresini her hâlükârda 5 yıl geriye atar.',
          'Belediye meclisi adaylığında ikamet şartı yalnızca 30 gündür.',
          'İkamet şartı sadece il genel meclisinde aranır, belediye meclisinde aranmaz.'
        ],
        0,
        '2972 sayılı Kanun m. 9 uyarınca il genel meclisi ve belediye meclisi üyeliği için seçim çevresinde adaylıktan/seçimden önce en az 6 ay süreyle oturmuş olmak (kesintisiz ikamet) aranır; adres kayıt sistemi (MERNİS) temel karine olmakla birlikte fiili ikamet ve maddi hatalar YSK kararlarıyla denetlenir.',
        '2972 s. K. m. 9'
      ),
      q(
        12,
        13,
        'İleri',
        'Olay: (Y) ilinde yaşayan ve özel bir şirkette çalışan mühendis (C), aynı anda hem (Y) ilinin il genel meclisi üyeliğine hem de kendi oturduğu ilçenin belediye meclisi üyeliğine aday gösterilmek istenmiştir.\n\n2972 sayılı Kanun m. 10/16 ve seçim mevzuatı çerçevesinde bir kişinin aynı seçimde birden fazla yerel yönetim organına aday olup olamayacağı hakkında hangisi doğrudur?',
        [
          'Bir kişi aynı seçimde hem belediye başkanı hem belediye meclisi üyesi hem de muhtar adayı olabilir.',
          'Aynı partinin listesinden olmak şartıyla il genel meclisi ve belediye meclisine aynı anda aday olabilir.',
          'Yalnızca büyükşehir belediye başkan adayı aynı anda köy muhtar adayı olabilir.',
          'Siyasi partiler isterlerse bir kişiyi tüm ilçelerin meclis aday listelerinin ilk sırasına koyabilir.',
          '2972 sayılı Kanun ve seçim mevzuatındaki bağdaşmazlık ve tek adaylık esasları gereğince bir kimse aynı seçim döneminde birden fazla seçim çevresinden veya birden fazla yerel yönetim organına (hem belediye başkanı hem meclis üyesi; veya hem il genel hem belediye meclisi üyesi gibi) aday olamaz.'
        ],
        4,
        '2972 sayılı Kanun ve 298 sayılı Kanun ilkeleri uyarınca bir kimse aynı mahalli idareler seçiminde birden fazla seçim çevresinde, birden fazla partiden veya aynı seçimde birden fazla mahalli idare organına (örneğin hem il genel meclisi hem belediye meclisi ya da hem belediye başkanı hem belediye meclisi üyesi olarak) aday gösterilemez (ancak ilçe belediye başkan adayı seçilirse doğal büyükşehir meclis üyesi olur).',
        '2972 s. K. m. 10, 16; 5393 s. Bel. K. m. 28'
      ),
      q(
        12,
        14,
        'Orta',
        '2972 sayılı Kanun m. 8 uyarınca olağan mahalli idareler genel seçimlerinin oy verme günü aşağıdakilerden hangisidir?',
        [
          'Mayıs ayının ilk Pazar günü',
          'Nisan ayının son Pazar günü',
          'Her beşinci yılın Mart ayının son Pazar günü',
          'Haziran ayının ilk Pazar günü',
          'Kasım ayının ikinci Pazar günü'
        ],
        2,
        '2972 sayılı Kanun m. 8’in açık hükmüne göre mahalli idareler genel seçimleri 5 yılda bir yapılır; seçimlerin başlangıç tarihi beşinci yılın 1 Ocak günü, oy verme günü ise aynı yılın **Mart ayının son Pazar günü**dür.',
        '2972 s. K. m. 8'
      ),
      q(
        12,
        15,
        'İleri',
        'Olay: (R) ilinde olağan mahalli idareler genel seçimlerinin yapılacağı beşinci yıl olan 2029 yılında, 1 Ocak tarihinde seçim dönemi başlamış ve Mart ayının son Pazar günü sandıklar kurulmuştur. Ancak savaş sebebi değil de olağanüstü bir ekonomik/idari gerekçe ileri sürülerek belediye meclisi kendi kararıyla o ilçedeki seçimi 1 yıl ertelemeye karar vermiştir.\n\nAnayasa m. 78 ve 127 ile 2972 m. 8 ışığında seçimlerin ertelenmesi yetkisi hakkında hangisi doğrudur?',
        [
          'Belediye meclisi üçte iki çoğunlukla o ilçede seçimleri 1 yıl erteleyebilir.',
          'Anayasa m. 78 kıyasen ve m. 127 ile 2972 sayılı Kanun uyarınca mahalli idareler seçimleri beş yılda bir kanunla belirlenen tarihte yapılır; belediye meclisinin veya mülki amirin yerel seçimi erteleme yetkisi yoktur, seçimler ancak kanunda öngörülen savaş hâli gibi anayasal/kanuni şartlarda TBMM kararıyla ertelenebilir.',
          'Valilik kendi ilindeki seçimleri en fazla 6 ay erteleyebilir.',
          'İlçe seçim kurulu bütçe gerekçesiyle seçimi sonbahara erteleyebilir.',
          'Yüksek Seçim Kurulu kendi kararıyla bütün Türkiye’de seçimleri 2 yıl erteleyebilir.'
        ],
        1,
        'Anayasa m. 127/3 mahalli idare seçimlerinin beş yılda bir yapılacağını güvenceye almış; seçim takvimi 2972 m. 8’de kanunla sabitlenmiştir. Belediye meclisinin, valinin veya YSK’nın keyfi olarak seçimleri 1 yıl erteleme yetkisi yoktur; seçimlerin ertelenmesi ancak Anayasa m. 78’deki savaş sebebi gibi istisnai hallerde TBMM yetkisindedir.',
        'Anayasa m. 78, 127; 2972 s. K. m. 8'
      ),
      q(
        12,
        16,
        'İleri',
        'Olay: (B) belediyesinin mevcut meclis üyelerinden biri olan (Z), görevi devam ederken kısıtlılık (akıl hastalığı/savurganlık nedeniyle vesayet altına alınma) kararıyla kısıtlanmıştır. Ailesi ise "Seçildiğinde sağlıklıydı, 5 yıllık dönemi bitirene kadar meclis üyeliği sürer" demektedir.\n\n2972 sayılı Kanun m. 9 ve 5393 m. 29 uyarınca seçildikten sonra kısıtlanan meclis üyesinin durumu nedir?',
        [
          'Kısıtlılık yalnızca milletvekilliğinde engeldir, belediye meclisinde engel değildir.',
          'Vasi atanan kısıtlı üyenin yerine vasisi meclis toplantılarına katılıp oy kullanır.',
          'Kısıtlı olmamak seçilme yeterliliği şartlarından biri olduğundan, mahkeme kararıyla kısıtlanan kişinin seçilme yeterliliği düşer ve belediye meclisi üyeliği sona erer; yerine sıradaki yedek üye çağrılır.',
          'Kısıtlılık yalnızca 6 ay sürerse düşer, sürekli kısıtlılıkta düşmez.',
          'Ancak ilçe kaymakamı talep ederse üyeliği sona erer.'
        ],
        2,
        '2972 m. 9 ve 2839 m. 11’e göre kısıtlı olmamak seçilme yeterliliği şartıdır. Türk Medeni Kanunu uyarınca kesinleşmiş mahkeme kararıyla kısıtlanan kişinin medeni ve siyasi hakları kullanma ehliyeti ile seçilme yeterliliği sona erdiğinden meclis üyeliği düşer ve yerine 2972 m. 27 uyarınca yedek üye getirilir.',
        '2972 s. K. m. 9, 27; 5393 s. Bel. K. m. 29'
      ),
      q(
        12,
        17,
        'İleri',
        'Olay: (M) ilçesindeki belediye başkanlığı seçimine katılan bağımsız aday (D)’nin okuma yazma bildiği ancak hiçbir ilkokul veya denk diploma/tasdikname belgesinin bulunmadığı, yalnızca muhtarlıktan aldığı "okuryazardır" yazısını sunduğu tespit edilmiştir.\n\n2972 sayılı Kanun m. 9, 2839 m. 11 ve YSK içtihatları uyarınca bu adayın öğrenim durumu şartı hakkında hangisi doğrudur?',
        [
          'Muhtarlıktan alınan okuryazar yazısı ilkokul diplomasının yerini tutar ve geçerlidir.',
          'Bağımsız adaylarda hiçbir öğrenim şartı aranmaz, sadece parti adaylarında aranır.',
          'Okuryazar olmak yeterlidir; belediye başkanlığında ilkokul şartı yalnızca meclis üyelerinde vardır.',
          'Aday seçimde %50 oy alırsa öğrenim eksikliği kendiliğinden giderilmiş sayılır.',
          'Anayasa m. 76 ve 2972 m. 9 uyarınca mahalli idare seçimlerinde en az ilkokul mezunu olmak zorunludur; fiilen okuryazar olmak tek başına yetmez ve yetkili Milli Eğitim kurumundan ilkokul mezuniyet belgesi (veya denkliği/tasdikli öğrenim belgesi) ibraz edilmedikçe adaylık kabul edilmez.'
        ],
        4,
        'Anayasa m. 76 ve 2972 m. 9 gereği "en az ilkokul mezunu olmak" şartı mutlak kanuni koşuldur (muhtarlıkta yalnızca okuryazarlık yeterli görülür — 2972 m. 31! Ancak belediye başkanlığı, belediye meclisi ve il genel meclisinde en az ilkokul mezunu olma şartı aranır). Muhtarlıktan alınan okuryazarlık belgesi ilkokul diploması yerine geçmez.',
        '2972 s. K. m. 9, 31; Anayasa m. 76'
      ),
      q(
        12,
        18,
        'İleri',
        'Olay: (S) beldesi ile komşu (T) köyü, 2972 sayılı Kanun m. 8/9 ve 5393 m. 8 kapsamında yeni bir birleşme işlemi geçirerek tek bir belediye sınırları içinde toplanmışlardır. Yeni belediye sınırlarına katılan eski köyün sakinlerinden (K), bu katılma tarihinden 2 ay sonra yapılacak belediye meclisi seçiminde "6 aydır aynı yerde oturduğu hâlde belediye sınırlarına yeni girdiği" gerekçesiyle adaylıktan elenmiştir.\n\n2972 sayılı Kanun m. 9’daki 6 ay oturma şartının bu birleşme/katılma durumundaki yorumu hakkında hangisi doğrudur?',
        [
          'Köy belediyeye katıldığı gün bütün eski köylülerin ikamet süresi sıfırlanır ve 6 ay aday olamazlar.',
          'Kişi fiilen yıllardır aynı yerleşim yerinde (eski köyde) oturduğundan ve köy idari işlemle belediyeye katıldığından fiili ikamet süresi kesilmez, ilçe/belde seçim çevresinde 6 ay oturmuş olma şartı gerçekleşmiş kabul edilmelidir.',
          'Eski köy sakinleri 5 yıl boyunca belediye meclisinde aday gösterilemez.',
          'Yalnızca eski köy muhtarı aday olabilir, diğer sakinler 6 ay beklemelidir.',
          'Katılma sonrası ilk seçimde yalnızca beldenin eski merkez mahalleleri aday çıkarabilir.'
        ],
        1,
        '2972 sayılı Kanun m. 9’daki 6 ay ikamet şartının amacı, seçmenin ve adayın o yerleşim birimiyle gerçek ve sürekli bağ kurmuş olmasıdır. İdari sınır değişikliğiyle (birleşme veya katılmayla) belediye sınırına alınan yerleşim yerinde fiilen 6 aydan uzun süredir oturan vatandaşın fiili ikameti kesintiye uğramış sayılmaz ve seçilme hakkı korunur.',
        '2972 s. K. m. 9; 5393 s. Bel. K. m. 8'
      ),
      q(
        12,
        19,
        'İleri',
        'Olay: (V) ilçesinde yapılan seçimlerde, 2972 sayılı Kanun m. 10 uyarınca seçim takvimi içerisinde siyasi partilerin belediye başkanı ve belediye meclisi aday listelerini ilçe seçim kuruluna teslim etme süreleri ve kamuoyuna ilanı işlemleri yürütülmektedir. Bir siyasi partinin ilçe başkanı listeyi yasal son teslim saatinden 1 gün sonra vermiş ve mazeret olarak "ilçe kongremiz uzadı" demiştir.\n\n2972 sayılı Kanun m. 10–12 ve seçim takviminin bağlayıcılığı açısından ilçe seçim kurulunun kararı nasıl olmalıdır?',
        [
          'YSK tarafından ilan edilen seçim takvimindeki aday listesi verme günü ve saati kesin (hak düşürücü) süre olduğundan, süresinden sonra verilen aday listesi ilçe seçim kurulunca kabul edilmez.',
          'Siyasi partinin mazereti olduğu için 10 güne kadar ek süre verilir.',
          'İlçe seçim kurulu yerine yalnızca vali 2 gün ek süre tanıyabilir.',
          'Süresinden sonra verilen liste yalnızca belediye meclisi için kabul edilir, başkan için edilmez.',
          'Liste teslim süresi yalnızca bağımsız adaylar için kesindir, partiler her gün verebilir.'
        ],
        0,
        '2972 sayılı Kanun m. 10–13 ve 298 sayılı Seçimlerin Temel Hükümleri Kanunu uyarınca YSK tarafından belirlenen seçim takvimindeki aday listesi verme süreleri kesin ve hak düşürücüdür. Süre geçtikten sonra verilen aday listeleri (m. 14–15’teki eksik tamamlama hükümleri dışında yeni liste olarak) kabul edilemez.',
        '2972 s. K. m. 10–15'
      ),
      q(
        12,
        20,
        'İleri',
        '2972 sayılı Kanun’un 8–10. maddeleri çerçevesinde seçilme yeterliliği ve seçim dönemi esaslarıyla ilgili olarak aşağıdaki karşılaştırmalardan hangisi yanlıştır?',
        [
          'Seçilme yaşı hem belediye başkanlığı hem belediye meclisi hem de il genel meclisi üyeliği için 18’dir.',
          'İl genel meclisi ve belediye meclisi üyelikleri için seçim çevresinde en az 6 ay oturma şartı aranır.',
          'Belediye başkanlığı adaylığı için seçim çevresinde 6 ay oturma şartı aranmaz.',
          'Taksirli suçlar hariç toplam 6 ay hapis cezası alan bir kişi de belediye başkanı seçilemez.',
          'Her seçim döneminin beşinci yılının 1 Ocak günü seçimlerin başlangıç tarihidir.'
        ],
        3,
        '2839 sayılı Kanun m. 11 ve Anayasa m. 76 uyarınca seçilmeye engel genel hapis cezası sınırı (katalog yüz kızartıcı/terör/devlet aleyhine suçlar hariç) **toplam 1 yıl veya daha fazla** hapis cezasıdır; 6 ay hapis cezası (katalog suçlardan değilse) seçilmeye engel oluşturmaz.',
        '2972 s. K. m. 8–10; 2839 s. K. m. 11; Anayasa m. 76'
      )
    ]
  }
];
