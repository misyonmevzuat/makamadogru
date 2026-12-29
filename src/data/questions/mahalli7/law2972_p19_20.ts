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

export const LAW_2972_P19_20: AnayasaTestPack[] = [
  {
    id: 'kanun-2972-test-19',
    testNumber: 19,
    title: 'Test 19 · Sayısal d’Hondt, Baraj, Kontenjan ve Üye Sayısı Hesaplamaları',
    articleRange: 'm. 4–6, 23, 25, 30',
    focusSummary:
      'İl genel meclisi ve belediye meclisi üye tam sayısı kademeleri, kontenjan ve asıl üye ayrımı, %10 barajında geçerli oy hesabı, bağımsız aday d’Hondt sütunu, hiçbir partinin barajı geçemediği durum, 1/5 büyükşehir meclisi aktarım hesabı ve meclis yarıdan aşağı düşme eşiği uygulamaları.',
    durationMinutes: 25,
    questions: [
      q(
        19,
        1,
        'İleri',
        'Olay: Büyükşehir statüsünde olmayan bir ilin (K) ilçesinin son nüfus sayımına göre nüfusu 260.000 olarak tespit edilmiştir.\n\n2972 sayılı Kanun m. 5’e göre (K) ilçesinden il genel meclisine seçilecek asıl üye sayısı kaçtır?',
        [
          '5 üye',
          '6 üye',
          '7 üye',
          '8 üye',
          '9 üye'
        ],
        2,
        '2972 sayılı Kanun m. 5 uyarınca il genel meclisine nüfusu 75.001–100.000 arası olan ilçelerden 5 üye çıkar; nüfusu 100.000’den fazla olan ilçelerde ise her 100.000 nüfus için 1 üye, son küsur 50.000’den fazla ise +1 üye eklenir. 260.000 nüfus için ilk 100.000’e 5, ikinci tam 100.000’e +1 ve kalan 60.000 (>50.000) için +1 olmak üzere toplam 7 üye seçilir.',
        '2972 s. K. m. 5'
      ),
      q(
        19,
        2,
        'Orta',
        'Olay: Büyükşehir sınırları içinde yer alan (M) ilçesinin nüfusu 68.000’dir.\n\n2972 sayılı Kanun m. 5 ve m. 6 uyarınca (M) ilçesi belediye meclisinin üye tam sayısı, kontenjan adayı sayısı ve büyükşehir belediye meclisine göndereceği üye sayısı aşağıdakilerden hangisidir?',
        [
          '15 meclis üyesi (2 kontenjan) — BŞB meclisine 3 üye',
          '25 meclis üyesi (2 kontenjan) — BŞB meclisine 5 üye',
          '31 meclis üyesi (3 kontenjan) — BŞB meclisine 6 üye',
          '25 meclis üyesi (3 kontenjan) — BŞB meclisine 4 üye',
          '25 meclis üyesi (3 kontenjan) — BŞB meclisine 5 meclis üyesi (+ ilçe belediye başkanı)'
        ],
        4,
        '2972 sayılı Kanun m. 5’e göre nüfusu 50.001–100.000 arasında olan belediyelerde belediye meclisi 25 üyeden oluşur ve bunların 3’ü kontenjan adayıdır (22 asıl + 3 kontenjan). Aynı Kanun m. 6 gereğince ilçe meclisi üye tam sayısının beşte biri (25 / 5 = 5 üye) büyükşehir belediye meclisine katılır (ilçe belediye başkanı da ayrıca doğal üyedir).',
        '2972 s. K. m. 5–6'
      ),
      q(
        19,
        3,
        'İleri',
        'Olay: (B) ilçesi il genel meclisi seçiminde (8 asıl üyelik için) toplam 50.000 geçerli oy kullanılmış ve oylar şöyle dağılmıştır:\n- (A) Partisi: 20.000 oy\n- (B) Partisi: 14.000 oy\n- (C) Partisi: 4.500 oy\n- (D) Partisi: 4.000 oy\n- Bağımsız Aday (E): 7.500 oy\n\n2972 sayılı Kanun m. 23’e göre %10 seçim barajı ve d’Hondt hesabı sonucunda bu 8 üyelik nasıl paylaşılır?',
        [
          '(A) Partisi: 4 üye, (B) Partisi: 3 üye, Bağımsız (E): 1 üye',
          '(A) Partisi: 4 üye, (B) Partisi: 2 üye, Bağımsız (E): 2 üye',
          '(A) Partisi: 3 üye, (B) Partisi: 3 üye, (C) Partisi: 1 üye, Bağımsız (E): 1 üye',
          '(A) Partisi: 5 üye, (B) Partisi: 3 üye (Bağımsız E baraj dışı)',
          '(A) Partisi: 3 üye, (B) Partisi: 2 üye, Bağımsız (E): 2 üye, (C) Partisi: 1 üye'
        ],
        0,
        'Seçim çevresi geçerli oyu 50.000 olduğundan %10 barajı 5.000 oydur; (C) ve (D) Partileri baraj altı kalır. Bağımsız aday (E) %10 barajına tabi olmayıp tek oy sütunuyla (÷1) katılır. Bölümler büyükten küçüğe: 1. A/1=20.000, 2. B/1=14.000, 3. A/2=10.000, 4. E/1=7.500, 5. B/2=7.000, 6. A/3=6.666, 7. A/4=5.000, 8. B/3=4.666. Sonuç: A=4, B=3, E=1 (toplam 8).',
        '2972 s. K. m. 23'
      ),
      q(
        19,
        4,
        'İleri',
        'Olay: Nüfusu 32.000 olan (T) ilçesinin 15 üyeli (13 asıl + 2 kontenjan) belediye meclisi seçiminde 20.000 geçerli oy kullanılmıştır. Oylar: (X) Partisi 9.000, (Y) Partisi 6.000, (Z) Partisi 3.500, (W) Partisi 1.500 oy biçiminde gerçekleşmiştir.\n\n2972 sayılı Kanun m. 23’e göre kontenjan dâhil tüm belediye meclisi üyeliklerinin partilere göre kesin dağılımı hangisidir?',
        [
          'X: 8, Y: 5, Z: 2',
          'X: 9 (7 asıl + 2 kontenjan), Y: 4, Z: 2',
          'X: 7, Y: 5, Z: 3',
          'X: 8, Y: 4, Z: 2, W: 1',
          'X: 10, Y: 3, Z: 2'
        ],
        1,
        'Baraj 2.000 oydur; (W) elenir. Önce 2 kontenjanın tamamı en çok oy alan (X)’e verilir. Kalan 13 asıl üyelik (X: 9.000, Y: 6.000, Z: 3.500) arasında d’Hondt ile dağıtılır: 9.000(X), 6.000(Y), 4.500(X), 3.500(Z), 3.000(X), 3.000(Y), 2.250(X), 2.000(Y), 1.800(X), 1.750(Z), 1.500(X), 1.500(Y), 1.285(X). Böylece X 7 asıl + 2 kontenjan = 9, Y = 4, Z = 2 üyelik kazanır.',
        '2972 s. K. m. 5, 23'
      ),
      q(
        19,
        5,
        'İleri',
        'Olay: (H) ilçesi il genel meclisi seçiminde 5 üyelik için 10.000 geçerli oy kullanılmış ve oylar çok sayıda parti ile bağımsız aday arasında dağılmıştır:\n- P1 Partisi: 950 oy\n- P2 Partisi: 900 oy\n- P3 Partisi: 880 oy\n- P4 Partisi: 850 oy\n- Bağımsız Aday (B): 800 oy\n- Diğer 10 parti: Her biri 400–650 oy aralığında.\n\n2972 sayılı Kanun m. 23 uyarınca bu seçimde 5 üyelik nasıl dağıtılır?',
        [
          'Hiçbir parti %10’u (1.000 oyu) geçemediği için bütün üyelikler bağımsız aday (B)’ye verilir ve 4 üyelik boş kalır.',
          'Seçim otomatik iptal edilir ve tekrar oylamaya gidilir.',
          'En çok oyu alan P1 Partisi bütün 5 üyeliği tek başına alır.',
          'Hiçbir siyasi parti onda birlik barajı geçemediği için bütün siyasi partiler ile bağımsız adaylar 1’den başlanarak d’Hondt hesabına dâhil edilir; ilk 5 bölüm sırasıyla 950 (P1), 900 (P2), 880 (P3), 850 (P4) ve 800 (B) olduğundan her biri 1’er üyelik kazanır.',
          'Baraj %5’e indirilerek P1 ve P2 arasında 3–2 paylaştırılır.'
        ],
        3,
        '2972 sayılı Kanun m. 23 hükmüne göre seçim çevresinde hiçbir siyasi parti %10 barajını geçemezse baraj uygulanmaksızın bütün siyasi partiler ile bağımsız adayların aldıkları oylar 1’den başlanarak bölünür. Burada P1/2=475 olduğu için ilk 5 bölüm 950, 900, 880, 850 ve 800 şeklinde beş ayrı adaya/partiye 1’er koltuk verir.',
        '2972 s. K. m. 23'
      ),
      q(
        19,
        6,
        'İleri',
        'Olay: Nüfusu 620.000 olan büyükşehir ilçesi (S)’de belediye meclisi 45 üyeden (40 asıl + 5 kontenjan) oluşmaktadır. Seçimde geçerli oyları (A) Partisi 150.000, (B) Partisi 110.000 ve (C) Partisi 65.000 olarak almıştır (başka parti ve bağımsız aday barajı aşmamıştır).\n\n2972 sayılı Kanun m. 6 ve m. 25’e göre (S) ilçesi belediye meclisinden büyükşehir belediye meclisine seçilme sırasına göre katılacak 1/5 üyelerin sayısı ve parti dağılımı aşağıdakilerden hangisidir?',
        [
          'Toplam 9 meclis üyesi katılır: İlk 5 sıra (A) Partisinin 5 kontenjan adayı, sonraki 4 sıra ise d’Hondt en yüksek bölümlerine göre A(150.000), B(110.000), A(75.000) ve C(65.000) olduğundan sonuçta A’dan 7, B’den 1, C’den 1 üye büyükşehir meclisine gider.',
          'Toplam 9 meclis üyesi katılır: Kontenjanlar sayılmadan yalnız d’Hondt’tan A(5), B(3), C(1) şeklinde gönderilir.',
          'Toplam 10 meclis üyesi katılır: Tamamı (A) Partisinden alınır.',
          'Toplam 9 meclis üyesi katılır: Her partiden eşit olarak 3’er üye gönderilir.',
          'Toplam 8 meclis üyesi katılır: Kontenjandan 5, B’den 2, C’den 1 üye gider.'
        ],
        0,
        '2972 m. 6 gereğince 45 üyeli meclisin beşte biri 9 üyedir. M. 25 uyarınca bu 9 üyede ilk sırayı (A) Partisinin 5 kontenjan üyesi alır. Kalan 4 üye ise 40 asıl üyeliğin d’Hondt seçilme sırasındaki ilk 4 bölümüne karşılık gelir: 150.000 (A), 110.000 (B), 75.000 (A/2), 65.000 (C/1) (çünkü B/2 = 55.000 daha küçüktür). Toplamda A=5+2=7, B=1, C=1 üye BŞB meclisine katılır.',
        '2972 s. K. m. 6, 25'
      ),
      q(
        19,
        7,
        'İleri',
        'Olay: (P) ilçesi belediye meclisi seçiminde sandıklardan toplam 45.000 oy zarfı çıkmış, bunların 5.000’i geçersiz sayılmış ve geçerli oy sayısı 40.000 olarak tutanağa bağlanmıştır. Seçime katılan (Y) Partisi 4.200 geçerli oy almıştır.\n\n2972 sayılı Kanun m. 23 uyarınca (Y) Partisinin %10 barajı karşısındaki durumu hangisidir?',
        [
          'Toplam 45.000 zarfın %10’u 4.500 olduğundan (Y) Partisi barajın altında kalır.',
          'Geçersiz oylar tüm partilerden oransal düşülünce (Y) 3.733 oya iner ve elenir.',
          'İlçe seçim kurulu ikisi arasında ortalama 4.250’yi esas alıp (Y)’yi eler.',
          '%10 barajı kullanılan **geçerli oylar** toplamı (40.000) üzerinden hesaplandığından baraj eşiği 4.000 oydur; 4.200 oy alan (Y) Partisi barajı geçer.',
          'Geçersiz oy oranı %10’u aştığı için ilçedeki seçim otomatik iptal edilir.'
        ],
        3,
        '2972 sayılı Kanun m. 23 açıkça seçim çevresinde kullanılan **geçerli oyların toplamının onda birini** (%10) baraj ölçütü kabul etmiştir. Sandıktan çıkan toplam zarf veya geçersiz oylar baraj tabanına eklenmez. 40.000’in %10’u 4.000 olduğundan 4.200 oy barajı aşar.',
        '2972 s. K. m. 23'
      ),
      q(
        19,
        8,
        'İleri',
        'Olay: Bir ilçeye bağlı dört yerleşim yerinin son genel nüfus sayımı verileri şöyledir:\n- (K1) Köyü: 850 nüfus\n- (K2) Köyü: 1.600 nüfus\n- (K3) Köyü: 2.200 nüfus\n- (M1) Mahallesi: 35.000 nüfus\n\n2972 sayılı Kanun m. 30’a göre bu dört yerleşim biriminin ihtiyar meclislerine ve ihtiyar heyetine seçilecek **asıl** üyelerin toplamı ile **asıl+yedek tüm** üyelerin toplamı sırasıyla kaçtır?',
        [
          '16 asıl, 32 toplam üye',
          '19 asıl (4 + 5 + 6 + 4) ve 38 toplam üye (8 + 10 + 12 + 8)',
          '21 asıl, 42 toplam üye',
          '18 asıl, 36 toplam üye',
          '20 asıl, 40 toplam üye'
        ],
        1,
        '2972 m. 30 uyarınca: (K1) Köyü (<=1.000) = 4 asıl + 4 yedek (8); (K2) Köyü (1.001–2.000) = 5 asıl + 5 yedek (10); (K3) Köyü (>2.000) = 6 asıl + 6 yedek (12); (M1) Mahallesi (nüfustan bağımsız sabit) = 4 asıl + 4 yedek (8). Asıl toplam = 4+5+6+4 = 19; genel toplam = 8+10+12+8 = 38.',
        '2972 s. K. m. 30'
      ),
      q(
        19,
        9,
        'İleri',
        'Olay: 6 üyeli (G) ilçesi il genel meclisi seçiminde 30.000 geçerli oy kullanılmıştır. Bağımsız aday (B) 16.000 oy, (X) Partisi 9.000 oy ve (Y) Partisi 5.000 oy almıştır. (Başka parti seçime katılmamıştır.)\n\n2972 sayılı Kanun m. 23 uyarınca 6 il genel meclisi üyeliğinin dağılımı aşağıdakilerden hangisidir?',
        [
          'Bağımsız (B): 3, (X) Partisi: 2, (Y) Partisi: 1',
          'Bağımsız (B): 2, (X) Partisi: 3, (Y) Partisi: 1',
          'Bağımsız (B): 4, (X) Partisi: 2, (Y) Partisi: 0',
          'Bağımsız (B): 1, (X) Partisi: 4, (Y) Partisi: 1',
          'Bağımsız (B): 1, (X) Partisi: 3, (Y) Partisi: 2'
        ],
        4,
        'Baraj 3.000 oydur; X ve Y barajı geçmiştir. Bağımsız (B)’nin oyu yalnızca 1’e bölünür ve tek bir sandalye alabilir (16.000 ile 1. sandalye). Kalan 5 sandalye X (9.000) ve Y (5.000) arasında paylaşılır: X/1=9.000, Y/1=5.000, X/2=4.500, X/3=3.000, Y/2=2.500 (X/4=2.250 geride kalır). Sonuç: B=1, X=3, Y=2.',
        '2972 s. K. m. 23'
      ),
      q(
        19,
        10,
        'İleri',
        'Olay: Aynı ilin (A) ve (B) ilçelerindeki belediye meclislerinde toplu istifalar yaşanmış ve tüm yedek üyeler de çağrılıp tükenmiştir:\n- 31 üyeli (A) belediye meclisinde görevde kalan üye sayısı 16’dır.\n- 25 üyeli (B) belediye meclisinde görevde kalan üye sayısı 12’dir.\n(Genel seçimlere henüz 2 yıl 6 ay vardır.)\n\n2972 sayılı Kanun m. 29 uyarınca hangi belediyede/belediyelerde meclis seçiminin yenilenmesi gerekir?',
        [
          'Her iki belediye meclisinde de yenileme seçimi yapılır.',
          'Yalnızca (A) belediye meclisinde yenileme seçimi yapılır.',
          'Yalnızca (B) belediye meclisinde (25’in yarısı 12,5 olup 12 üye yarıdan aşağı düştüğünden) seçim yenilenir; (A) belediye meclisinde (31’in yarısı 15,5 olup 16 üye yarıdan aşağı düşmediğinden) yenileme yapılmaz.',
          'Hiçbirinde yenileme seçimi yapılmaz.',
          '(A) meclisinde sadece 15 boş üye için ara seçim yapılır.'
        ],
        2,
        '2972 sayılı Kanun m. 29’a göre yedekler getirildikten sonra meclisin **üye tam sayısının yarısından aşağı düşmesi** hâlinde seçim yenilenir. 31’in yarısı 15,5 olup görevdeki 16 üye yarıdan aşağı düşmediği için (A) meclisi yenilenmez; 25’in yarısı 12,5 olup görevdeki 12 üye yarıdan aşağı düştüğü için (B) meclisi seçimi Haziran ayının ilk Pazar günü yenilenir.',
        '2972 s. K. m. 29'
      ),
      q(
        19,
        11,
        'İleri',
        'Olay: Büyükşehir statüsünde olmayan (E) ili yalnızca 3 ilçeden oluşmaktadır:\n- Merkez İlçe: 140.000 nüfus\n- (X) İlçesi: 42.000 nüfus\n- (Y) İlçesi: 18.000 nüfus\n\n2972 sayılı Kanun m. 5’e göre (E) ilinin il genel meclisi toplam kaç üyeden oluşur?',
        [
          '12 üye',
          '13 üye',
          '9 üye',
          '11 üye',
          '10 üye (Merkez: 5, X: 3, Y: 2)'
        ],
        4,
        '2972 m. 5 kademelerine göre: Merkez ilçe (140.000) için ilk 100.000’e 5 üye verilir; kalan 40.000 nüfus 50.000’den fazla olmadığı için ek üye çıkmaz (5 üye). (X) ilçesi 25.001–50.000 aralığında olduğu için 3 üye, (Y) ilçesi 25.000’e kadar olduğu için 2 üye çıkarır. Toplam = 5 + 3 + 2 = 10 üye.',
        '2972 s. K. m. 5'
      ),
      q(
        19,
        12,
        'Orta',
        'Olay: Nüfusu 18.500 olan bir ilçe belediyesinin belediye meclisine seçilecek asıl üye sayısı ile bu meclisteki kontenjan adayı sayısı kaçtır?',
        [
          '9 üye (8 asıl + 1 kontenjan)',
          '11 üye (10 asıl + 1 kontenjan)',
          '15 üye (13 asıl + 2 kontenjan)',
          '11 üye (9 asıl + 2 kontenjan)',
          '13 üye (11 asıl + 2 kontenjan)'
        ],
        1,
        '2972 sayılı Kanun m. 5 uyarınca nüfusu 10.001’den 20.000’e kadar olan belediyelerde belediye meclisi 11 üyeden oluşur; bunların 1’i kontenjan adayı, 10’u asıl adaydır.',
        '2972 s. K. m. 5'
      ),
      q(
        19,
        13,
        'İleri',
        'Olay: Nüfusu 1.200.000 olan büyük bir büyükşehir merkez ilçesinin belediye meclisi üyelikleri ile bu ilçeden büyükşehir belediye meclisine gönderilecek üye sayıları hesaplanmaktadır.\n\n2972 sayılı Kanun m. 5 ve m. 6 uyarınca doğru sayılar aşağıdakilerden hangisidir?',
        [
          '45 belediye meclisi üyesi (5 kontenjan) — 9 BŞB meclisi üyesi',
          '55 belediye meclisi üyesi (5 kontenjan) — 11 BŞB meclisi üyesi',
          '55 belediye meclisi üyesi (49 asıl + 6 kontenjan) — 11 BŞB meclisi üyesi (+ ilçe belediye başkanı)',
          '65 belediye meclisi üyesi (6 kontenjan) — 13 BŞB meclisi üyesi',
          '55 belediye meclisi üyesi (6 kontenjan) — 12 BŞB meclisi üyesi'
        ],
        2,
        '2972 sayılı Kanun m. 5’e göre nüfusu 1.000.000’dan fazla olan belediyelerde belediye meclisi üye sayısı en yüksek basamak olan 55’tir (49 asıl + 6 kontenjan). Aynı Kanun m. 6 gereğince ilçe meclisinin 1/5’i olan 55 / 5 = 11 meclis üyesi (ve ilçe belediye başkanı) büyükşehir belediye meclisine katılır.',
        '2972 s. K. m. 5–6'
      ),
      q(
        19,
        14,
        'İleri',
        'Olay: Bir ilçe belediyesinin TÜİK tarafından açıklanan son genel nüfus sayımı/nüfus verisi tam olarak 500.000 olarak belirlenmiştir.\n\n2972 sayılı Kanun m. 5’teki sınır aralıkları dikkate alındığında bu belediyenin meclis üye tam sayısı ve kontenjan adayı sayısı kaçtır?',
        [
          '45 üye (5 kontenjan)',
          '31 üye (3 kontenjan)',
          '37 üye (3 kontenjan)',
          '37 üye (33 asıl + 4 kontenjan)',
          '45 üye (40 asıl + 5 kontenjan)'
        ],
        3,
        '2972 sayılı Kanun m. 5’teki aralıklar üst sınır dâhil ("...e kadar") kurgulanmıştır: 250.001’den 500.000’e kadar olan nüfus diliminde **37 üye** (33 asıl + 4 kontenjan) seçilir. 45 üye (5 kontenjan) ancak nüfus 500.001’e ulaştığında başlar.',
        '2972 s. K. m. 5'
      ),
      q(
        19,
        15,
        'İleri',
        'Olay: 3 üyeli (K) ilçesi il genel meclisi seçiminde 30.000 geçerli oy kullanılmıştır. (X) Partisi 12.000, (Y) Partisi 8.000, (Z) Partisi 6.000 ve (W) Partisi 4.000 oy almıştır (baraj 3.000 oy olduğundan dördü de barajı aşmıştır).\n\n2972 sayılı Kanun m. 23’e göre bu 3 üyeliğin dağılımında ortaya çıkan özel durum nasıl çözülür?',
        [
          '1. sandalye X’e (12.000), 2. sandalye Y’ye (8.000) verilir; 3. sandalye için X/2=6.000 ile Z/1=6.000 eşit çıktığından son sandalye için X ve Z Partileri arasında **ad çekme (kura)** uygulanır.',
          '3. sandalye toplam oyu daha fazla olduğu için doğrudan (X) Partisine verilir.',
          '3. sandalye henüz hiç sandalye alamadığı için doğrudan (Z) Partisine verilir.',
          'Eşitlik nedeniyle meclis üye sayısı 4’e çıkarılır.',
          '3. sandalye için iki parti arasında ikinci tur oylama yapılır.'
        ],
        0,
        'd’Hondt bölüm sıralamasında: 1. X/1=12.000, 2. Y/1=8.000, 3. X/2=6.000 ve Z/1=6.000 (birebir eşit!). 2972 m. 23 gereğince son kalan üyelik için oyların (bölüm sayılarının) eşitliği hâlinde **ad çekme (kura)** usulüyle hak sahibi belirlenir.',
        '2972 s. K. m. 23'
      ),
      q(
        19,
        16,
        'İleri',
        'Olay: (D) ilçesi belediye meclisi seçiminde 50.000 geçerli oy kullanılmıştır. (A) Partisi 4.500 (%9,0), (B) Partisi 4.200 (%8,4), (C) Partisi 25.300 (%50,6) ve (D) Partisi 16.000 (%32,0) oy almıştır. (A) ve (B) Partileri, seçim öncesi siyasi iş birliği açıklaması yaptıklarını belirterek oylarının toplamının 8.700 olduğunu ve %10 (5.000) barajını geçtiklerini ileri sürmüşlerdir.\n\n2972 sayılı Kanun m. 23 açısından (A) ve (B) Partilerinin bu talebinin hukuki sonucu nedir?',
        [
          'İki partinin oyu birleştirilir ve barajı aşmış sayılırlar.',
          'Yalnızca yüksek oy alan (A) Partisi ittifak nedeniyle barajı geçmiş sayılır.',
          'İki parti birleşip tek bir bağımsız aday gibi işlem görür.',
          '2972 sayılı Kanun kapsamındaki mahalli idareler seçimlerinde milletvekili seçimindeki gibi ortak ittifak sütunu veya baraj birleştirmesi hükmü bulunmadığından her siyasi parti seçim çevresinde tek başına %10 barajını aşmak zorundadır; dolayısıyla hem (A) hem (B) elenir.',
          'Baraj bu durumda %8’e çekilerek her ikisi de dahil edilir.'
        ],
        3,
        '2972 sayılı Mahalli İdareler Seçimi Kanunu m. 23’te siyasi partilerin aldıkları geçerli oylar üzerinden seçim ittifakı kurarak ortak baraj geçmesine imkân tanıyan bir hüküm yer almamaktadır (ittifak düzenlemesi 2839 sayılı Milletvekili Seçimi Kanununa özgüdür). Dolayısıyla her parti kendi oyuyla %10 barajına tabidir.',
        '2972 s. K. m. 23'
      ),
      q(
        19,
        17,
        'Orta',
        'Olay: Nüfusu 280.000 olan bir ilçeden (büyükşehir olmayan il) çıkacak il genel meclisi üye sayısı kaçtır?',
        [
          '5 üye',
          '6 üye',
          '7 üye',
          '8 üye',
          '9 üye'
        ],
        2,
        '2972 sayılı Kanun m. 5 uyarınca ilk 100.000 nüfus için 5 üye, ikinci 100.000 için +1 üye (6) ve kalan 80.000 nüfus 50.000’den fazla olduğu için +1 üye daha eklenerek toplam 7 il genel meclisi üyesi çıkar.',
        '2972 s. K. m. 5'
      ),
      q(
        19,
        18,
        'İleri',
        'Olay: 5 asıl üyelik için yapılan bir il genel meclisi seçiminde yalnızca iki parti (P1 ve P2) barajı aşmıştır. P1 Partisi 24.000 oy, P2 Partisi 11.000 oy almıştır. Ancak P1 Partisi, aday listesi kesinleşirken asıl ve yedek toplam yalnızca 3 aday gösterebilmiştir.\n\n2972 sayılı Kanun m. 23’e göre bu 5 üyeliğin kesin paylaşımı nasıl olur?',
        [
          'P1 Partisi elindeki adayların tamamı olan 3 üyeliği alır; normalde d’Hondt’a göre P1’e düşecek 4. üyelik ise aday yokluğundan dolmadığı için P2 Partisine geçer ve sonuçta P1: 3, P2: 2 üye çıkarır.',
          'P1: 4, P2: 1 üye çıkarır; P1’in 4. koltuğu boş bırakılır.',
          'P1 listesi eksik olduğu için tüm 5 üyelik P2’ye verilir.',
          'P1 3 üyeyi alır; kalan 2 üyelik için ara seçim yapılır.',
          'P1: 3, P2: 1 üye alır ve 5. koltuk boş kalır.'
        ],
        0,
        'Normal d’Hondt sırası: P1/1(24.000), P1/2(12.000), P2/1(11.000), P1/3(8.000), P1/4(6.000). P1’in listede toplam 3 adayı bulunduğundan 4. hakkını (6.000) dolduracak adayı yoktur; bu durumda P1’in aday yokluğu sebebiyle dolmayan sandalyesi sıradaki diğer baraj üstü partinin en büyük kalan bölümü olan P2/2’ye (5.500) geçer ve P1=3, P2=2 olarak tamamlanır.',
        '2972 s. K. m. 23'
      ),
      q(
        19,
        19,
        'İleri',
        'Olay: Bir büyükşehir belediyesi yalnızca 4 ilçeden oluşmaktadır:\n- (A) İlçesi: 25 belediye meclis üyesi\n- (B) İlçesi: 15 belediye meclis üyesi\n- (C) İlçesi: 11 belediye meclis üyesi\n- (D) İlçesi: 9 belediye meclis üyesi\n\n2972 sayılı Kanun m. 6 ve 5216 sayılı Kanun m. 12 birlikte uygulandığında, bu 4 ilçeden büyükşehir belediye meclisine katılacak **toplam üye sayısı** (ilçe belediye başkanları ve büyükşehir belediye başkanı **dâhil**) kaçtır?',
        [
          '11 üye',
          '16 üye (11 ilçe meclis üyesi + 4 ilçe belediye başkanı + 1 büyükşehir belediye başkanı)',
          '15 üye (11 meclis üyesi + 4 ilçe başkanı)',
          '17 üye',
          '14 üye'
        ],
        1,
        '2972 m. 6 uyarınca ilçelerden 1/5 kesirler atılarak gelecek meclis üyeleri: (A)=25/5=5, (B)=15/5=3, (C)=11/5=2, (D)=9/5=1 -> toplam 11 meclis üyesi. 5216 m. 12 uyarınca her ilçe belediye başkanı (4) ile büyükşehir belediye başkanı (1) da meclisin doğal üyesi ve başkanıdır. Genel toplam = 11 + 4 + 1 = 16 üye.',
        '2972 s. K. m. 6; 5216 s. K. m. 12'
      ),
      q(
        19,
        20,
        'Orta',
        'Olay: Nüfusu tam 9.500 olan bir ilçe belediyesi ile nüfusu tam 1.000 olan bir köyün seçeceği organ sayıları karşılaştırılmaktadır.\n\n2972 sayılı Kanun m. 5 ve m. 30 uyarınca sırasıyla belediye meclisi üye tam sayısı (kontenjan dâhil) ile köy ihtiyar meclisi üye sayısı (asıl+yedek) kaçtır?',
        [
          'Belediye meclisi: 11 üye (1 kontenjan); Köy ihtiyar meclisi: 10 üye (5 asıl, 5 yedek)',
          'Belediye meclisi: 9 üye (2 kontenjan); Köy ihtiyar meclisi: 8 üye (4 asıl, 4 yedek)',
          'Belediye meclisi: 11 üye (2 kontenjan); Köy ihtiyar meclisi: 8 üye (4 asıl, 4 yedek)',
          'Belediye meclisi: 9 üye (kontenjansız); Köy ihtiyar meclisi: 10 üye (5 asıl, 5 yedek)',
          'Belediye meclisi: 9 üye (8 asıl + 1 kontenjan); Köy ihtiyar meclisi: 8 üye (4 asıl + 4 yedek)'
        ],
        4,
        '2972 m. 5 uyarınca nüfusu 10.000’e kadar (10.000 dâhil) olan belediyelerde meclis 9 üyeden (8 asıl + 1 kontenjan) oluşur. Aynı Kanun m. 30’a göre nüfusu 1.000’e kadar (1.000 dâhil) olan köylerde ise ihtiyar meclisi 4 asıl ve 4 yedek olmak üzere toplam 8 üyeden oluşur.',
        '2972 s. K. m. 5, 30'
      )
    ]
  },
  {
    id: 'kanun-2972-test-20',
    testNumber: 20,
    title: 'Test 20 · Karma Kaymakamlık Sınavı ve Mevzuat Sentezi',
    articleRange: 'Tüm Kanun & Çapraz Mevzuat',
    focusSummary:
      '2972 sayılı Kanun ile Anayasa m. 79 ve 127, 5393 sayılı Belediye Kanunu, 5216 sayılı Büyükşehir Belediyesi Kanunu, 5302 sayılı İl Özel İdaresi Kanunu, 6360 sayılı Kanun ve 298 sayılı Kanunun kesişim noktalarındaki yüksek düzey Kaymakamlık sınav soruları.',
    durationMinutes: 25,
    questions: [
      q(
        20,
        1,
        'İleri',
        'Olay: Türkiye Büyük Millet Meclisi, olağanüstü bir güvenlik krizi nedeniyle mahalli idareler genel seçimlerinin ertelenmesine ilişkin bir düzenlemeyi tartışmaktadır.\n\nAnayasa m. 78 ve m. 127 ile 2972 sayılı Kanun m. 8 birlikte değerlendirildiğinde mahalli idareler seçimlerinin ertelenebilmesinin anayasal şartı ve süresi hakkında hangisi doğrudur?',
        [
          'Ekonomik kriz veya deprem gerekçesiyle Cumhurbaşkanı kararıyla 2 yıl ertelenebilir.',
          'Anayasa m. 78 kıyasen ve m. 127 çerçevesinde mahalli idareler genel seçimleri yalnızca **savaş sebebiyle** yeni seçimlerin yapılmasına imkân görülmezse kanunla (TBMM tarafından) **1 yıl** geriye bırakılabilir; bu sebep ortadan kalkmamışsa aynı usulle tekrarlanabilir.',
          'Yüksek Seçim Kurulu kararıyla 6 ay süreyle ertelenebilir.',
          'Mahalli idare seçimleri hiçbir koşulda ertelenemez; yalnız milletvekili seçimleri ertelenir.',
          'İçişleri Bakanlığının teklifi üzerine Danıştay kararıyla 1 yıl ertelenebilir.'
        ],
        1,
        'Anayasa m. 127 uyarınca mahalli idarelerin seçimleri beş yılda bir yapılır. Seçimlerin geriye bırakılması ise Anayasa m. 78 paralelinde yalnızca **savaş sebebiyle** seçimin yapılmasına imkân görülmemesi hâlinde TBMM kararıyla **1 yıl** için mümkündür (barış dönemi veya salt idari sebeplerle ertelenemez).',
        'Anayasa m. 78, 127; 2972 s. K. m. 8'
      ),
      q(
        20,
        2,
        'İleri',
        'Olay: (A) Büyükşehir Belediyesine bağlı (X) ilçesinin mevcut belediye başkanı, yaklaşan mahalli idareler genel seçimlerinde görevinden istifa etmeden (A) Büyükşehir Belediye Başkanlığına aday olmuştur. Ancak seçimi kazanamamıştır. Aynı ilçede bir memur da büyükşehir meclis üyeliğine aday olmuş fakat seçilememiştir.\n\n2972 sayılı Kanun m. 17 ve 298 sayılı Kanun Ek m. 7 uyarınca seçim sonrası bu iki kişinin görev statüsü hakkında hangisi doğrudur?',
        [
          'İlçe belediye başkanı BŞB başkanlığına aday olmak için görevinden istifa etmek zorundadır.',
          'Her ikisi de seçilemediği için eski görevlerine dönemez.',
          'Memur görevinden çekilmeden aday olabilir; ilçe belediye başkanı ise seçilemese de başkanlıktan düşer.',
          'İlçe belediye başkanı yeni dönem başlasa bile 5 yıl daha eski görevini sürdürür.',
          'Mevcut ilçe belediye başkanı istifa etmeden mahalli seçimde aday olabilir (seçilemezse seçim dönemi tamamlanıp mazbatalar verilene kadar kalan görev süresince görevinde kalır); buna karşın devlet memuru adaylık için seçim başlangıcından 1 ay önce görevinden çekilmek zorunda olup seçilemezse sonuçların ilanından itibaren 1 ay içinde eski görevine/kurumuna dönebilir.'
        ],
        4,
        '2972 m. 17’deki 1 ay önceden çekilme kuralı memur ve kamu görevlilerini kapsarken mevcut belediye başkanları, meclis üyeleri ve muhtarlar mahalli idare seçimlerinde istifa zorunluluğundan muaftır. Seçilemeyen memur 298 Ek m. 7 uyarınca (yargı/asker hariç) ilan sonrası 1 ay içinde görevine dönebilir; mevcut belediye başkanının da yeni başkan mazbata alana dek sıfatı sürer.',
        '2972 s. K. m. 17; 298 s. K. Ek m. 7'
      ),
      q(
        20,
        3,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesinin ardından Türkiye’deki 30 büyükşehir ili ile 51 büyükşehir olmayan ilde yapılacak olağan mahalli idareler genel seçimlerinde seçmenlerin oy kullanacağı seçim türleri farklılaşmıştır.\n\n2972 sayılı Kanun ve 6360 sayılı Kanun birlikte ele alındığında, **30 büyükşehir ilinin** bir ilçesindeki mahalle seçmeninin sandıkta oy kullanacağı seçimler arasında **YER ALMAYAN** seçenekler hangisidir?',
        [
          'Büyükşehir belediye başkanlığı seçimi',
          'İlçe belediye başkanlığı ve ilçe belediye meclisi üyeliği seçimi',
          'İl genel meclisi üyeliği seçimi ile köy muhtarlığı/köy ihtiyar meclisi seçimi',
          'Mahalle muhtarlığı ve mahalle ihtiyar heyeti seçimi',
          'Yukarıdakilerden büyükşehir belediye başkanlığı ve ilçe belediye başkanlığı dışında tümü'
        ],
        2,
        '6360 sayılı Kanun ile 30 büyükşehir ilinde il özel idareleri ve köylerin tüzel kişilikleri kaldırılarak köyler mahalleye dönüştürüldüğünden, bu 30 ilde **il genel meclisi üyeliği** ile **köy muhtarlığı/ihtiyar meclisi** seçimleri artık yapılmaz. Seçmenler BŞB başkanı, ilçe belediye başkanı, ilçe belediye meclisi ve mahalle muhtarı/ihtiyar heyeti için oy kullanır.',
        '2972 s. K. m. 3–6; 6360 s. K. m. 1'
      ),
      q(
        20,
        4,
        'İleri',
        'Olay: Mahalli idareler seçiminde belediye meclisi üyeliğine aday olacak (K), 20 yaşında, ilkokul mezunu, Türkiye Cumhuriyeti vatandaşı, kısıtlı olmayan, askerlikle ilişiği tecilli (yoklama kaçağı olmayan) bir seçmendir. Ancak hakkında 4 yıl önce verilmiş ve **affa uğramış** bir zimmet suçundan mahkûmiyet hükmü bulunmaktadır.\n\n2972 sayılı Kanun m. 9 ile 2839 sayılı Kanun m. 11 birlikte uygulandığında (K)’nın adaylığı hakkında hangisi doğrudur?',
        [
          'Zimmet gibi yüz kızartıcı suçlardan mahkûmiyet (1 yılın altında olsa veya **affa uğramış bulunsa bile**) mutlak seçilme engeli olduğundan (K) seçilemez; yaş (18), öğrenim (ilkokul) ve tecilli askerlik şartları ise engel oluşturmaz.',
          'Suç affa uğradığı için sabıka kaydı silinmiş sayılır ve (K) aday olup seçilebilir.',
          'Tecilli olduğu ve askerliği fiilen yapmadığı için seçilme yeterliliği yoktur.',
          'Belediye meclisi üyeliğinde en az lise mezunu şartı arandığından ilkokul mezunu olması nedeniyle elenir.',
          'Affa uğramış zimmet suçu yalnız muhtarlığa engeldir, belediye meclisine engel değildir.'
        ],
        0,
        '2972 m. 9’un atıf yaptığı 2839 m. 11/f-5 uyarınca zimmet, ihtilas, irtikap, rüşvet, hırsızlık, dolandırıcılık, sahtecilik, inancı kötüye kullanma, dolanlı iflas gibi yüz kızartıcı suçlar ile kaçakçılık, ihale fesadı gibi suçlardan hüküm giymiş olanlar **affa uğramış olsalar bile** seçilemezler. Diğer yandan yaş sınırı 18, mecliste öğrenim şartı ilkokul ve askerlik şartı ise "askerlikle ilişiği olmamak"tır (tecilli engel değildir).',
        '2972 s. K. m. 9; 2839 s. K. m. 11'
      ),
      q(
        20,
        5,
        'İleri',
        'Olay: (B) ilinin (K) köyü, aynı ilde başka bir belediyeye bağlanmadan varlığını sürdüren bir köydür. Köy muhtarı aynı zamanda bir siyasi partinin ilçe yönetiminde yer almadan sadece parti üyesidir. Öte yandan, köy muhtarlığı seçimlerinde o siyasi parti (K) köyü için "parti adayı" göstermek istemektedir.\n\n2972 sayılı Kanun m. 32 ve 2820 sayılı Siyasi Partiler Kanunu birlikte değerlendirildiğinde hangisi doğrudur?',
        [
          'Muhtarlar hiçbir siyasi partiye üye dahi olamaz.',
          'Siyasi parti muhtarlık için aday gösterebilir, yalnız köy ihtiyar meclisine gösteremez.',
          'Köy muhtarı seçilir seçilmez parti üyeliği kanunen düşer.',
          'Muhtarlık ve ihtiyar meclisi seçimlerinde siyasi partiler aday gösteremez (2972 m. 32); buna karşın 2820 sayılı Kanunda muhtarların siyasi parti üyesi olmalarını yasaklayan bir hüküm bulunmamaktadır (seçim tamamen partisiz isim esasıyla yapılır).',
          'Köy nüfusu 2.000’i geçiyorsa parti aday gösterebilir.'
        ],
        3,
        'Kaymakamlık sınavlarında sıkça karıştırılan bu ayrım şöyledir: 2972 m. 32 uyarınca köy ve mahalle muhtarlıkları ile ihtiyar meclisi/heyeti seçimlerinde siyasi partiler aday gösteremez ve parti amblemi kullanılamaz; ancak seçilen muhtar veya adayların 2820 sayılı Siyasi Partiler Kanunu m. 11 uyarınca siyasi parti üyesi olmalarına kanuni bir engel yoktur.',
        '2972 s. K. m. 32; 2820 s. K. m. 11'
      ),
      q(
        20,
        6,
        'İleri',
        'Olay: Büyükşehir olmayan (T) ilinde il genel meclisinde yaşanan istifalar sonrasında yedekler de çağrılmış, ancak üye tam sayısı 20 iken görevdeki üye sayısı 8’e düşmüştür. Mahalli idareler genel seçimlerine ise 8 ay süre kalmıştır.\n\n2972 sayılı Kanun m. 29 ile 5302 sayılı İl Özel İdaresi Kanunu m. 21 birlikte değerlendirildiğinde ortaya çıkan idari ve hukuki çözüm nedir?',
        [
          'İl genel meclisi yarıdan aşağı düştüğü için 60 gün içinde mutlaka seçim yenilenir.',
          'Vali 12 kaymakam ve daire amirini geçici il genel meclisi üyesi atar.',
          'Genel seçimlere 1 yıldan az süre kaldığı için 2972 m. 29 uyarınca yenileme seçimi yapılmaz; yeni meclis seçilinceye kadar 5302 m. 21 gereğince il genel meclisi görevi, il encümeninin memur üyeleri tarafından yürütülür.',
          'Kalan 8 üye salt çoğunluk aranmaksızın bütçe ve imar kararlarını almaya devam eder.',
          'İçişleri Bakanlığı 12 yeni meclis üyesi tayin eder.'
        ],
        2,
        '2972 m. 29 gereğince il genel meclisinin üye tam sayısının yarısından aşağı düşmesi hâlinde dahi genel seçimlere **1 yıldan az süre kalmışsa** seçim yenilenmez. Bu ara dönemde 5302 sayılı Kanun m. 21’e göre çalışamaz hâle gelen veya toplantı yeter sayısını yitiren il genel meclisinin görevlerini **il encümeninin memur üyeleri** (valinin başkanlığında) yürütür.',
        '2972 s. K. m. 29; 5302 s. K. m. 21'
      ),
      q(
        20,
        7,
        'İleri',
        'Olay: (M) Büyükşehir Belediyesine bağlı (Y) ilçesinin belediye başkanı seçildikten 2 yıl sonra vefat etmiştir. 5393 sayılı Kanun m. 45 uyarınca toplanan (Y) ilçe belediye meclisi, kendi üyeleri arasından (Z)’yi yeni ilçe belediye başkanı seçmiştir. (Z) aslında büyükşehir belediye meclisine giden 1/5’lik ilçenin meclis üyeleri arasında yer almamaktaydı.\n\n2972 sayılı Kanun m. 6 ve 5216 sayılı Kanun m. 12 birlikte uygulandığında (Z)’nin büyükşehir belediye meclisindeki statüsü nasıl değişir?',
        [
          '5216 m. 12 gereğince tüm ilçe belediye başkanları büyükşehir belediye meclisinin doğal üyesi olduğundan, meclis tarafından yeni ilçe belediye başkanı seçilen (Z) otomatik olarak büyükşehir belediye meclisinin doğal üyesi hâline gelir; (Z)’nin ilçe meclisindeki boşalan/statüsü değişen üyeliği ile 1/5 temsil dengesi kendi kanuni sırasına göre sürer.',
          '(Z) halk tarafından seçilmediği için büyükşehir belediye meclisine kesinlikle katılamaz.',
          '(Z) yalnızca ilçe meclisinin 1/5 kontenjanından birini çıkararak onun yerine geçebilir.',
          'Büyükşehir belediye başkanı uygun görürse (Z)’yi meclise kabul eder.',
          'İlçe başkanlığı boşaldığı için büyükşehir meclisinde o ilçe artık temsil edilmez.'
        ],
        0,
        '5216 sayılı Kanun m. 12 uyarınca ilçe belediye başkanları doğrudan büyükşehir belediye meclisinin doğal üyesidir (bu sıfat makama bağlıdır; halkoyuyla veya 5393 m. 45 uyarınca meclisçe seçilme ayrımı yoktur). Dolayısıyla (Z) ilçe belediye başkanı seçildiği anda büyükşehir belediye meclisinin de doğal üyesi olur.',
        '2972 s. K. m. 6; 5216 s. K. m. 12; 5393 s. K. m. 45'
      ),
      q(
        20,
        8,
        'İleri',
        'Olay: Bir ilçe belediye meclisinde (A) Partisi listesinden seçilen 2. sıradaki üye (K) partisinden istifa ederek başka bir partiye geçmiş, bir ay sonra da vefat etmiştir. (A) Partisinin yedek aday listesinde adaylar mevcuttur.\n\n2972 sayılı Kanun m. 27 uyarınca (K)’nın vefatıyla boşalan bu belediye meclisi üyeliğine hangi partinin yedeği çağrılır?',
        [
          '(K)’nın vefat tarihinde üyesi bulunduğu yeni partinin yedek aday listesinden çağrılır.',
          'Başka partiye geçtiği için üyelik boş bırakılır.',
          'Belediye meclisi gizli oyla kendi içinden yeni üye belirler.',
          'Seçim çevresinde en çok oy alan birinci partinin yedeği çağrılır.',
          '2972 m. 27 gereğince boşalan üyelik, o üyenin seçildiği tutanakta yer alan siyasi partinin —yani (A) Partisinin— sıradaki yedek üyesine mazbata verilerek doldurulur; üyenin sonradan parti değiştirmiş olması yedek çağrılma hakkını yeni partiye geçirmez.'
        ],
        4,
        '2972 sayılı Kanun m. 27 uyarınca yedek üye çağrılırken meclis üyesinin vefat/istifa anındaki güncel parti üyeliğine değil, seçildiği dönemdeki **seçim tutanağında aday gösterildiği siyasi partinin** yedek aday listesine bakılır. Aksi hâlde başka partinin seçimde kazanmadığı bir koltuğa kendi yedeklerini sokması sonucunu doğururdu.',
        '2972 s. K. m. 27; YSK İçtihadı'
      ),
      q(
        20,
        9,
        'İleri',
        'Olay: (S) ilçesinde 2972 sayılı Kanunun uygulanması kapsamında bir belediye meclis üyesi adayı olan devlet memuru (V), seçim başlangıcından 1 ay önce görevinden çekilmemiştir; buna rağmen bir şekilde listeye yazılmış, kimse itiraz etmemiş ve seçilmiştir. Seçimden 4 ay sonra rakibi bu durumu fark ederek YSK’ya "tam kanunsuzluk" başvurusu yapmıştır.\n\nYSK’nın yerleşik içtihadı ve 2972 m. 17–34 çerçevesinde verilecek karar nedir?',
        [
          'Seçim kurulu derhâl (V)’nin mazbatasını tam kanunsuzlukla iptal eder.',
          '2972 m. 17’deki memurların seçimden 1 ay önce görevden çekilme koşulu bir "adaylık şartı/usulü" niteliğindedir; listelerin kesinleşmesine kadar itiraz edilmediyse seçim sonrası **tam kanunsuzluk** sayılmaz ve bu gerekçeyle (V)’nin mazbatası YSK tarafından iptal edilmez (memuriyet-meclis üyeliği bağdaşmazlığı 657/5393 çerçevesinde idari süreçte değerlendirilir).',
          'Devlet memuru olduğu için hem maaş hem huzur hakkı almaya devam eder.',
          'İlçe seçim kurulu (V)’nin yerine başka partinin adayını geçirir.',
          'İdare mahkemesi (V)’nin mazbatasını iptal eder.'
        ],
        1,
        'YSK’nın müstakar (yerleşik) tam kanunsuzluk içtihadına göre; kamu görevlilerinin 2972 m. 17’deki süresinde istifa etmemesi (tıpkı muhtarlıkta 6 ay ikamet şartı gibi) "adaylık kesinleşmesi" sürecine özgü itiraz konusudur ve tam kanunsuzluk oluşturmaz. Dolayısıyla seçimden sonra bu nedenle mazbata YSK’ca iptal edilmez (kişinin görevde kalması hâlinde memuriyetten çekilmesi idare hukukunca ayrıca aranır).',
        '2972 s. K. m. 17, 34; YSK Tam Kanunsuzluk İçtihadı'
      ),
      q(
        20,
        10,
        'İleri',
        'Olay: 5393 sayılı Kanun m. 45/2 kapsamında terör suçlarından dolayı görevden uzaklaştırılan bir belediye başkanının yerine kaymakam/vali belediye başkan vekili olarak görevlendirilmiştir. Belediye meclisi ise feshedilmemiş olup görevine devam etmektedir.\n\nBu durumda ilgili belediye meclisinde boşalan bir meclis üyeliğinin doldurulması hakkında 2972 sayılı Kanun m. 27 nasıl uygulanır?',
        [
          'Belediye başkanlığına vekil atandığı için belediye meclisi üyelikleri de dondurulur.',
          'Boşalan meclis üyeliğine belediye başkan vekili yeni bir üye atar.',
          'Tüm belediye meclisi seçimleri 60 gün içinde yenilenir.',
          '2972 m. 27 hükmü aynen işlemeye devam eder; boşalan meclis üyeliğinin ait olduğu siyasi partinin sıradaki yedek üyesine ilçe seçim kurulu başkanı tarafından tutanak verilerek üyelik tamamlanır.',
          'Boşalan üyelik için yalnızca kaymakam onayıyla ara seçim yapılır.'
        ],
        3,
        '5393 m. 45/2 gereği terör suçları nedeniyle belediye başkanlığına görevlendirme yapılması yalnızca belediye başkanlığı makamına ilişkindir; belediye meclisinin seçilmiş tüzel organ varlığı devam ettiğinden meclis üyeliklerinde boşalma yaşandığında 2972 sayılı Kanun m. 27 uyarınca ilçe seçim kurulu başkanınca sıradaki yedek üyenin çağrılması kuralı aynen işler.',
        '2972 s. K. m. 27; 5393 s. K. m. 45'
      ),
      q(
        20,
        11,
        'İleri',
        'Olay: (R) belde belediyesi, 5393 sayılı Kanun m. 11 uyarınca nüfusunun 2.000’in altına düşmesi nedeniyle tüzel kişiliğini kaybederek köye dönüştürülme sürecine girmiş ve bu işlem kesinleşmiştir. Bu değişiklikten sonraki ilk mahalli idareler genel seçimi yapılacaktır.\n\n2972 sayılı Kanun ve 5393 m. 11 birlikte uygulandığında ilk mahalli idareler genel seçiminde (R) yerleşim biriminde hangi organlar seçilecektir?',
        [
          'Eski belediye başkanı ile birlikte köy muhtarı da seçilir.',
          'Yalnızca 9 üyeli belediye meclisi seçilir.',
          'Tüzel kişilik düştüğü için 5 yıl boyunca hiç seçim yapılmaz.',
          'İl genel meclisi tarafından bir köy kâhyası atanır.',
          'Belediye başkanlığı ve belediye meclisi seçimleri yapılmaz; 2972 m. 30–32 uyarınca köy muhtarı ve nüfusa göre köy ihtiyar meclisi seçimi yapılır (ayrıca bağlı olduğu ilçenin il genel meclisi seçimine de katılırlar).'
        ],
        4,
        '5393 sayılı Kanun m. 11 ve 12 uyarınca nüfusu 2.000’in altına düşüp köye dönüştürülen belediyenin tüzel kişiliği ve seçimleri ilk mahalli idareler genel seçimlerinde uygulanmak üzere sona erer; dolayısıyla genel seçimde artık belediye başkanı ve meclisi değil, 2972 m. 30–32 gereğince köy muhtarı ve köy ihtiyar meclisi seçilir (ve seçmenler il genel meclisi için de oy kullanır).',
        '2972 s. K. m. 30–32; 5393 s. K. m. 11–12'
      ),
      q(
        20,
        12,
        'İleri',
        'Olay: 298 sayılı Kanun ve 2972 sayılı Kanun kapsamında seçim propagandası döneminde bir ilçe belediye başkanı, yeniden aday olduğu seçim öncesinde belediyeye ait makam aracını ve belediye bütçesinden bastırılan tanıtım broşürlerini seçim mitinglerinde dağıtmıştır.\n\n298 sayılı Kanun m. 62–66 uyarınca bu durumun hukuki ve cezai değerlendirmesi nedir?',
        [
          'Seçim propagandasının yasak olduğu dönemde makam aracı dâhil kamu imkânlarının, belediye memurlarının ve kamu kaynaklarının propaganda amaçlı kullanılması 298 sayılı Kanun m. 62–66 uyarınca açıkça yasaktır ve seçim suçunu oluşturur; ayrıca başbakan/bakanlar ve belediye başkanları propaganda gezilerinde resmi araç kullanamaz.',
          'Belediye başkanları yeniden aday olduklarında kendi belediyesinin araç ve imkânlarını serbestçe kullanabilir.',
          'Yalnızca seçim gününden 24 saat önce araç kullanımı yasaktır, öncesinde serbesttir.',
          'Bu fiil yalnızca Sayıştay zimmet incelemesine tabidir, seçim kanunu yasağı yoktur.',
          'Belediye meclisi izin verirse kamu kaynaklarıyla propaganda serbest olur.'
        ],
        0,
        '298 sayılı Kanun m. 62–66 uyarınca oy verme gününden önceki belirlenen propaganda döneminde (ve genel olarak) devletin, katma bütçeli idarelerin, il özel idarelerinin, belediyelerin ve bunlara bağlı kurumların memur, araç, gereç ve kaynakları seçim propagandası hizmetinde kullanılamaz; belediye başkanlarının resmi makam araçlarıyla seçim propagandası yapmaları yasaktır.',
        '298 s. K. m. 62–66; 2972 s. K. m. 36'
      ),
      q(
        20,
        13,
        'İleri',
        'Olay: (D) ilçesi seçimlerinde ilçe seçim kurulu başkanı, ilçe meclis üyelerinden büyükşehir belediye meclisine gidecek 1/5 listesini hazırlarken kontenjan adaylarını listenin sonuna yazmış, ilk sıralara ise sadece başka bir partinin asıl üyelerini koymuştur. İtiraz süresi içinde bu husus il seçim kuruluna taşınmıştır.\n\n2972 sayılı Kanun m. 25 uyarınca bu hata nasıl düzeltilir?',
        [
          'İl seçim kurulu, ilçede birinci çıkan partiye kontenjan sırası vermek zorunda değildir.',
          'Listeyi düzeltme yetkisi yalnız büyükşehir belediye meclisine aittir.',
          'Büyükşehir meclisinde kontenjan üyeleri hiç yer alamaz.',
          '2972 m. 25 açıkça kontenjan adaylarının "ilk sırayı alacağını" emrettiğinden il seçim kurulu ilçe seçim kurulu tutanağını düzelterek kontenjan adaylarını listenin en başına yazar ve kalan 1/5 üyeyi asıl d’Hondt sırasına göre sıralar.',
          'Bu hata nedeniyle tüm büyükşehir belediye seçimleri iptal edilir.'
        ],
        3,
        '2972 sayılı Kanun m. 25/2 hükmüne göre büyükşehir belediye meclisine katılacak 1/5 ilçe meclis üyelerinin belirlenmesinde "kontenjan adayları ilk sırayı almak üzere" asıl üyelerin seçilme sırası esas alınır. Bu açık emre aykırı hazırlanan birleştirme tutanağı itiraz üzerine il seçim kurulu/YSK tarafından düzeltilir.',
        '2972 s. K. m. 25'
      ),
      q(
        20,
        14,
        'İleri',
        'Olay: 2972 sayılı Kanun m. 2 uyarınca mahalli idareler seçimlerinde uygulanacak anayasal ve yasal temel ilkeler şunlardır: serbest, eşit, gizli, tek dereceli, genel oy, açık sayım ve döküm esasları. Buna karşın bir mahalle muhtarlık seçiminde seçmen listesinde yazılı yaşlı bir yurttaşın okuma yazma bilmemesi sebebiyle sandık kurulu başkanı bizzat kabine girip vatandaşın yerine oy pusulasına mühür basmıştır.\n\n298 sayılı Kanun m. 93 ve YSK kuralları çerçevesinde bu işlemin hukuka uygunluğu nasıldır?',
        [
          'Sandık başkanı seçmen adına kabine girip oy kullanabilir.',
          'Okuma yazma bilmeyen seçmene akrabası yerine sandık memuru zorunlu olarak oy basar.',
          '298 m. 93’e göre okuma yazma bilmeyen seçmene (talep ederse) sandık kurulu başkanı yalnızca birleşik oy pusulasının düzenini anlatır; kabine yalnız görme engelliler veya felçli gibi bedeni engeli açıkça belli olanlar akrabaları (veya seçmen) yardımıyla girebilir, sandık başkanı hiçbir hâlde seçmenin yerine kabine girip oy kullanamaz.',
          'Muhtarlık seçiminde gizli oy ilkesi uygulanmaz, açık oyla seçilir.',
          'Sandık başkanının kabine girmesi hâlinde sadece muhtar oyu geçerli kalır.'
        ],
        2,
        '298 sayılı Kanun m. 93 ve YSK genelgeleri uyarınca gizli oy ilkesi esastır. Görme engelli veya bedeni engeli açıkça belli olan seçmenler akrabası/bir seçmen yardımıyla oy kullanabilir; okuma yazma bilmeyen seçmenlere ise sandık kurulu başkanı pusulayı dışarıda açıklar ama **hiçbir şekilde kabine giremez veya seçmen yerine oy kullanamaz**.',
        '2972 s. K. m. 2; 298 s. K. m. 93'
      ),
      q(
        20,
        15,
        'İleri',
        'Olay: (K) ilçesinde yapılan belediye meclisi seçiminde bir siyasi partinin aday listesi ilçe seçim kurulunca kesinleştirildikten sonra, listedeki 2. sıradaki aday seçim gününe 4 gün kala trafik kazasında ölmüştür.\n\n2972 sayılı Kanun m. 15–16 ve m. 27 çerçevesinde aday listesi kesinleştikten sonra meydana gelen ölüm hâlinde oy pusulası ve seçim sonucu nasıl etkilenir?',
        [
          'Seçim 60 gün ertelenir ve parti yeniden aday gösterir.',
          'Listeler kesinleştikten sonra ölüm sebebiyle yeni aday konulamaz ve seçime o listeyle girilir; eğer ölen adayın sırası seçimde üyelik kazanırsa, mazbata düzenlenirken ölüm nedeniyle boşalan o üyelik 2972 m. 27 uyarınca aynı partinin yedek aday listesinden sıradaki yedek adaya verilir.',
          'Ölen adayın bulunduğu partinin tüm oyları geçersiz sayılır.',
          'Belediye başkan adayı tek başına hem kendi hem de ölen üyenin oyunu kullanır.',
          'Diğer partilerden birinin ilk yedeği o sıraya kaydırılır.'
        ],
        1,
        '2972 m. 15–16 gereğince listelerin kesinleşmesinden sonra (eksiklik tamamlama süresi geçtikten sonra) ölüm veya istifa nedeniyle liste değiştirilmez. Seçim sonucunda ölen adayın bulunduğu sıra sandalye kazanırsa boşalma gerçekleşmiş sayılır ve 2972 m. 27 uyarınca o partinin yedek aday listesindeki sıradaki yedeğe mazbata verilir.',
        '2972 s. K. m. 15–16, 27'
      ),
      q(
        20,
        16,
        'Orta',
        'Olay: 2972 sayılı Kanunun 8. maddesi uyarınca mahalli idareler genel seçimleri 5 yılda bir yapılır. Bir ilde ara seçimle seçilmiş belediye meclisi üyeleri ile normal seçimle seçilmiş il genel meclisi üyelerinin görev sürelerinin bitiş tarihi aşağıdakilerden hangisidir?',
        [
          'Her ikisinin de görev süresi bir sonraki olağan mahalli idareler genel seçimiyle (aynı tarihte) sona erer.',
          'Ara seçimle seçilenler kendi seçildikleri tarihten itibaren 5 yıl boyunca görevde kalır.',
          'Normal seçimle seçilenler 5 yıl, ara seçimle seçilenler ise sabit 2 yıl görev yapar.',
          'Belediye meclisi 4 yıl, il genel meclisi 5 yıl görev yapar.',
          'Ara seçimle seçilen meclisler hiçbir zaman bir sonraki genel seçime katılamaz.'
        ],
        0,
        '2972 sayılı Kanun m. 8 ve m. 29 sistematiği gereği mahalli idare organlarının seçimleri Türkiye genelinde beş yılda bir aynı dönemde senkronize olarak yapılır. Dönem içinde ara seçim veya yenileme seçimiyle seçilen organlar yeni bir 5 yıllık dönem başlatmaz; yalnızca bir sonraki olağan genel seçime kadar kalan süreyi tamamlarlar.',
        '2972 s. K. m. 8, 29'
      ),
      q(
        20,
        17,
        'İleri',
        'Olay: (M) ilçesi belediye başkanlığı seçiminde seçmen kütüğünün askıya çıktığı dönemde 18 yaşını doldurmuş olan (T), askı sırasında adını kontrol ettirmemiş ve listelerde adı yer almamıştır. Seçim günü sandık başına giderek kimliğini ibraz edip oy kullanmak istemiştir.\n\n298 sayılı Kanun ve 2972 sayılı Kanun uyarınca sandık kurulu başkanının vereceği karar nedir?',
        [
          'Kimliği yanında olduğu için sandık kurulu başkanı tutanakla adını listeye elle ekleyip oy kullandırır.',
          'İlçe kaymakamının yazılı izniyle oy kullanabilir.',
          'İlk kez oy kullanacağı için yalnızca belediye başkanlığına oy verebilir.',
          'Kesinleşmiş sandık seçmen listesinde adı yazılı olmayan kimse (seçim kurulu görevli belgesi/142 belgesi olan sandık görevlileri ve kolluk istisnası dışında) oy kullanamaz; dolayısıyla (T) oy kullanamaz.',
          'Sandık kurulunun oy birliği ile alacağı kararla oy kullanabilir.'
        ],
        3,
        '298 sayılı Kanun m. 86 ve 94 uyarınca kesinleşen sandık seçmen listesinde adı yazılı olmayan hiç kimse (m. 94’teki görevli sandık kurulu üyeleri ile güvenlik görevlilerine ilçe seçim kurulunca verilen 142 sayılı belge istisnası hariç) oy kullanamaz. Sandık kurulu listeye kendi iradesiyle seçmen ekleyemez.',
        '298 s. K. m. 86, 94; 2972 s. K. m. 36'
      ),
      q(
        20,
        18,
        'İleri',
        'Olay: (Y) ilçe belediyesi ile komşu (Z) köyünün tüzel kişiliği kaldırılarak (Y) belediyesine mahalle olarak katılması işlemi kesinleşmiş ve ilk mahalli idareler genel seçimiyle yürürlüğe girmiştir. Böylece (Z) artık belediyenin bir mahallesi statüsünü almıştır.\n\n2972 sayılı Kanun m. 5, 30 ve 31 açısından bu yeni mahallenin seçmenleri ve organları bakımından aşağıdakilerden hangisi doğrudur?',
        [
          '(Z) sakinleri yalnızca kendi muhtarlıkları için oy kullanır, ilçe belediyesi için oy kullanamaz.',
          '(Z)’nin nüfusu 3.000 olduğu için mahalle ihtiyar heyetine hâlâ 12 üye seçilir.',
          '(Z) artık (Y) belediyesinin bir mahallesi olduğundan sakinleri (Y) ilçe belediye başkanı ve belediye meclisi seçimleri için de oy kullanır (ayrıca nüfusu belediye meclisi üye hesabına eklenir); mahalle ihtiyar heyeti ise 8 üyeden (4 asıl, 4 yedek) oluşur.',
          '(Z) köy muhtarı yeni dönem seçim yapılmadan 5 yıl daha mahalle muhtarı kalır.',
          'Köy tüzel kişiliği kalktığı için (Z)’de artık muhtarlık seçimi hiç yapılmaz.'
        ],
        2,
        '5393 m. 9 ve 12 ile 2972 m. 5, 30 birlikte değerlendirildiğinde: Belediyeye mahalle olarak katılan eski köyün seçmenleri yeni mahalli genel seçimde belediye başkanı ve belediye meclisi için oy kullanır, toplam ilçe nüfusu buna göre hesaplanır ve birim mahalle statüsünde olduğundan 2972 m. 30 gereği ihtiyar heyetine nüfustan bağımsız 8 üye (4 asıl, 4 yedek) seçilir.',
        '2972 s. K. m. 5, 30; 5393 s. K. m. 9, 12'
      ),
      q(
        20,
        19,
        'İleri',
        'Olay: Büyükşehir olmayan (B) ilinde belediye sınırları dışında bulunan bir askeri lojman yerleşkesindeki seçmenlerin ve cezaevindeki tutukluların oy kullanması hususunda ilçe seçim kurulunda değerlendirme yapılmaktadır.\n\n298 sayılı Kanun m. 7–8 ve 2972 sayılı Kanun m. 3 uyarınca **tutuklular** ile **kasıtlı suçtan hüküm giymiş cezaevindeki hükümlülerin** mahalli idareler seçimlerindeki oy kullanma durumu nedir?',
        [
          'Hem tutuklular hem de tüm hükümlüler cezaevinde kurulan sandıkta hiçbir kısıtlama olmadan oy kullanır.',
          'Tutukluların hiçbiri seçmen kütüğüne yazılamaz ve oy kullanamaz.',
          'Yalnızca belediye başkanlığı için oy kullanırlar, muhtarlık için kullanamazlar.',
          'Hükümlüler yalnızca belediye meclisi için oy kullanır.',
          'Ceza infaz kurumlarında bulunan **tutuklular** (ve taksirli suçlardan hükümlüler) seçmen niteliklerini taşıdıkları için oy kullanabilirler (ancak seçim çevresi esaslı yerel seçimde oy kullanabilecekleri çevre kütüklerine göre düzenlenir); buna karşın **kasıtlı suçlardan hüküm giymiş olup cezaevinde bulunan hükümlüler** (TCK m. 53) ceza infaz kurumunda bulundukları sürece oy kullanamazlar.'
        ],
        4,
        'Anayasa m. 67, 298 sayılı Kanun m. 7–8 ve TCK m. 53 uyarınca ceza infaz kurumlarında bulunan **tutuklular** ile **taksirli suçlardan hükümlüler** oy kullanma hakkına sahiptir; buna karşın **kasıtlı suçlardan hüküm giymiş hükümlüler** ceza infaz kurumunda bulundukları sürece oy kullanamazlar.',
        'Anayasa m. 67; 298 s. K. m. 7–8; TCK m. 53'
      ),
      q(
        20,
        20,
        'İleri',
        '2972 sayılı Mahalli İdareler ile Mahalle Muhtarlıkları ve İhtiyar Heyetleri Seçimi Hakkında Kanun’un genel sistematiği ile ilgili olarak aşağıdaki ifadelerden hangisi YANLIŞTIR?',
        [
          'Büyükşehir belediye başkanı ile diğer belediye başkanları tek turlu nispi (en çok oy alanın kazandığı) çoğunluk usulüyle seçilir.',
          'İl genel meclisi üyeliklerinin siyasi partiler ve bağımsız adaylar arasında dağıtımında, belediye meclislerinde olduğu gibi her seçim çevresi için toplam üye sayısına dâhil edilen kontenjan adaylığı uygulanır.',
          'Belediye meclisi veya il genel meclisi üyeliği seçimlerinde onda birlik (%10) seçim çevresi barajını hiçbir siyasi parti aşamazsa, tüm parti ve bağımsızların oyları 1’den başlanarak d’Hondt yöntemiyle bölünür.',
          'Köy ve mahalle muhtarlıkları ile ihtiyar meclisi/heyeti seçimlerinde siyasi partiler aday gösteremez ve bu seçimlerde adaylık için ilkokul mezunu olma şartı aranmayıp Türkçe okuryazarlık yeterlidir.',
          'Mahalli idareler genel seçimlerine 1 yıldan az süre kalmışsa boşalan belediye meclisi, il genel meclisi ve muhtarlıklar için ara seçim/yenileme seçimi yapılmaz.'
        ],
        1,
        '2972 sayılı Kanun m. 4, 12 ve 23 uyarınca **kontenjan adaylığı yalnızca belediye meclisi seçimlerine özgüdür**; il genel meclisi üyeliklerinde kontenjan adaylığı yoktur. İl genel meclisinde tüm sandalyeler doğrudan %10 seçim çevresi barajını aşan partiler ve bağımsız adaylar arasında d’Hondt ile dağıtılır.',
        '2972 s. K. m. 4, 12, 22, 23, 29–33'
      )
    ]
  }
];
