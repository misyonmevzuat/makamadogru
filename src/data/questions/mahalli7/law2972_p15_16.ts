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

export const LAW_2972_P15_16: AnayasaTestPack[] = [
  {
    id: 'kanun-2972-test-15',
    testNumber: 15,
    title: 'Test 15 · Seçim Barajı (%10), d’Hondt Hesabı, Kontenjan ve 1/5 Temsil',
    articleRange: 'm. 23–25',
    focusSummary:
      'Her seçim çevresindeki %10 (onda bir) seçim barajı, bağımsız adayların baraj muafiyeti, kontenjan adaylarının tamamının meclis seçiminde en çok oyu alan partiye verilmesi, d’Hondt bölme esasları, hiçbir partinin barajı aşamaması hâli ve ilçe meclisinden büyükşehir meclisine 1/5 temsil.',
    durationMinutes: 25,
    questions: [
      q(
        15,
        1,
        'İleri',
        'Olay: (A) ilçesinin belediye meclisi seçiminde 100.000 geçerli oy kullanılmıştır. (X) Partisi ülke genelinde %18 oy almasına karşın (A) ilçesinde 9.200 oy (%9,2) almıştır. Bağımsız aday (B) ise (A) ilçesinde 4.800 oy (%4,8) almıştır.\n\n2972 sayılı Kanun m. 23 uyarınca (A) ilçesi belediye meclisi üyeliklerinin dağıtımında (X) Partisi ve bağımsız aday (B) bakımından nasıl bir hukuki sonuç doğar?',
        [
          '(X) Partisi ülke genelinde %10 barajını aştığı için (A) ilçesinde de dağıtıma katılır; bağımsız aday (B) ise %10’un altında kaldığından elenir.',
          'Hem (X) Partisi hem bağımsız aday (B) %10’un altında kaldıkları için ikisi de d’Hondt hesabına giremez.',
          '(X) Partisi (A) seçim çevresindeki %10 (10.000 oy) barajını aşamadığı için bu ilçede üye dağılımına katılamaz; bağımsız adaylar %10 barajına tabi olmadığından (B)’nin 4.800 oyu d’Hondt hesabına dâhil edilir.',
          'Belediye meclisi seçimlerinde %10 barajı yalnızca büyükşehir merkez ilçelerinde uygulanır; burada her ikisi de katılır.',
          'Bağımsız aday (B)’nin oyları baraj altında kaldığı için en çok oyu alan partiye eklenir.'
        ],
        2,
        '2972 sayılı Kanun m. 23’e göre belediye meclisi ve il genel meclisi seçimlerinde onda bir (%10) barajı ülke genelinde değil, her seçim çevresinde kullanılan geçerli oyların toplamı üzerinden hesaplanır. Siyasi partiler bu barajı geçemezse sandalye dağılımına katılamazken, bağımsız adaylar %10 barajına tabi değildir; dolayısıyla (B)’nin oyları bölme hesabına dâhil edilir.',
        '2972 s. K. m. 23'
      ),
      q(
        15,
        2,
        'İleri',
        'Olay: (M) ilçesinde 25 üyeli (22 asıl + 3 kontenjan) belediye meclisi ile belediye başkanlığı seçimi aynı gün yapılmıştır. Belediye başkanlığı seçiminde (Y) Partisi adayının oyu, ittifak dışı kalan diğer parti adaylarını geçerek seçimi kazanmıştır. Ancak aynı gün yapılan belediye meclisi seçiminde en yüksek geçerli oyu (Z) Partisi almıştır.\n\n2972 sayılı Kanun m. 23 uyarınca (M) ilçesindeki 3 kontenjan üyeliği hangi partiye verilir?',
        [
          'Kontenjan üyeliklerinin tamamı, belediye meclisi seçiminde en çok oyu alan (Z) Partisine verilir.',
          'Belediye başkanlığını kazandığı için kontenjan üyeliklerinin tamamı (Y) Partisine verilir.',
          'Kontenjan üyelikleri (Y) ve (Z) Partileri arasında d’Hondt usulüne göre paylaştırılır.',
          'Başkanlığı başka parti kazandığından kontenjan adaylıkları düşer ve 3 üyelik boş kalır.',
          'Kontenjanın 2’si meclis birincisi (Z) Partisine, 1’i başkanlığı kazanan (Y) Partisine verilir.'
        ],
        0,
        '2972 sayılı Kanun m. 23 hükmüne göre kontenjan adaylıklarının kazanılmasında ölçü belediye başkanlığı seçimi değil, belediye meclisi üyeliği seçiminde alınan geçerli oylardır. Seçim çevresinde belediye meclisi üyeleri için en çok oyu alan siyasi parti, o çevredeki kontenjan adaylıklarının tamamını kazanır.',
        '2972 s. K. m. 23'
      ),
      q(
        15,
        3,
        'Orta',
        '2972 sayılı Kanun m. 23’e göre il genel meclisi üyeliklerinin siyasi partiler ve bağımsız adaylar arasında paylaştırılmasında kontenjan adaylığı uygulanıp uygulanmadığı ve bölme işleminin nasıl başlatıldığı aşağıdakilerden hangisinde doğru ifade edilmiştir?',
        [
          'İl genel meclisi seçimlerinde de her ilçede belediye meclisi gibi %10 oranında kontenjan adayı ayrılır.',
          'İl genel meclisinde kontenjan adaylığı yalnız büyükşehir olmayan illerin merkez ilçelerinde uygulanır.',
          'İl genel meclisi seçimlerinde %10 barajı uygulanmaz; yalnızca kontenjan hesabı yapılır.',
          'İl genel meclisinde partilerin aldığı oylar ikiye bölünerek d’Hondt sıralamasına başlanır.',
          'İl genel meclisi seçimlerinde kontenjan adaylığı yoktur; %10 seçim çevresi barajını aşan siyasi partiler ile bağımsız adayların aldığı geçerli oylar birden başlanarak (1, 2, 3...) üye tam sayısına kadar bölünür.'
        ],
        4,
        '2972 sayılı Kanun m. 4, 12 ve 23 uyarınca kontenjan adaylığı yalnızca belediye meclisi seçimlerine özgü bir müessesedir; il genel meclisi üyeliklerinde kontenjan adayı gösterilmez. İl genel meclisinde her ilçe seçim çevresindeki %10 barajını aşan partiler ile bağımsız adayların oyları 1’den başlanarak tam sayıya kadar bölünmek suretiyle d’Hondt usulüyle dağıtılır.',
        '2972 s. K. m. 4, 12, 23'
      ),
      q(
        15,
        4,
        'İleri',
        'Olay: (D) ilçesi belediye meclisi seçiminde 12 siyasi parti yarışmış ve ilçe genelinde oylar çok parçalı dağıldığından hiçbir siyasi parti seçim çevresindeki %10 barajını geçememiştir. En yüksek oy alan (P) Partisi %9,4’te kalmış, bağımsız aday (K) ise %6 oy almıştır.\n\n2972 sayılı Kanun m. 23 uyarınca bu olağanüstü durumda üyelik dağıtımı nasıl yapılır?',
        [
          'Hiçbir parti barajı geçemediği için bütün üyelikler bağımsız aday (K)’ya verilir ve kalanlar boş bırakılır.',
          'Seçim çevresinde hiçbir siyasi parti onda birlik barajı geçememiş olduğundan baraj uygulanmaksızın bütün siyasi partiler ile bağımsız adayların aldıkları oylar birden başlanarak bölünmek suretiyle d’Hondt usulüyle dağıtılır.',
          'Yalnızca bağımsız aday (K) üye seçilmiş sayılır; partilerin seçimi 60 gün sonra yenilenir.',
          'İlçe seçim kurulu barajı re’sen %5’e indirerek sadece %5’in üstündeki partilere dağıtım yapar.',
          'Seçim çevresinde geçerli oy sayısı yetersiz kabul edilip Yüksek Seçim Kurulu tarafından seçim iptal edilir.'
        ],
        1,
        '2972 sayılı Kanun m. 23’te açıkça düzenlendiği üzere, seçim çevresinde hiçbir siyasi parti onda bir (%10) oranında oy alamamış ise kilitlenmeyi önlemek amacıyla bütün siyasi partiler ile bağımsız adayların aldıkları oylar 1’den başlanarak (d’Hondt) bölünür ve üyelikler büyükten küçüğe dağıtılır.',
        '2972 s. K. m. 23'
      ),
      q(
        15,
        5,
        'İleri',
        'Olay: (S) ilçesinde 31 üyeli (28 asıl + 3 kontenjan) belediye meclisi seçiminde (A) ve (B) Partileri ile bağımsız aday (T) yarışmaktadır. Son kontenjan dışı üyeliğin (28. sandalye) tahsisinde (A) Partisinin bölünmüş oy sütunundaki sayı ile (B) Partisinin bölünmüş oy sütunundaki sayı birebir eşit çıkmıştır. Ayrıca belediye meclisi toplam oylarında iki parti arasında fark bulunmaktadır.\n\n2972 sayılı Kanun m. 23 uyarınca son sıradaki bu eşitlik nasıl çözülür?',
        [
          'Seçimde toplam oyu daha yüksek olan partiye doğrudan verilir.',
          'Belediye başkanlığını kazanan partinin adayına tahsis edilir.',
          'Eşitlik hâlinde o sandalye kontenjan havuzuna aktarılır.',
          'Son kalan üyelik için oyları eşit çıkan partiler arasında ilçe seçim kurulu tarafından ad çekme (kura) usulü uygulanır.',
          'Yaşı daha büyük olan adayın bulunduğu partiye verilir.'
        ],
        3,
        '2972 sayılı Kanun m. 23 uyarınca d’Hondt bölme işlemi sırasında son kalan üyelikler için oyların (bölüm sonuçlarının) eşit olması hâlinde bunlar arasında **ad çekme (kura)** usulü uygulanarak hak sahibi belirlenir. Toplam oya ya da belediye başkanlığı sonucuna göre doğrudan tahsis yapılmaz.',
        '2972 s. K. m. 23'
      ),
      q(
        15,
        6,
        'İleri',
        'Olay: (V) ilçesi belediye meclisi seçiminde bağımsız aday (G) tek başına 18.000 oy almıştır. Barajı aşan (X) Partisinin toplam oyu 30.000, (Y) Partisinin toplam oyu ise 16.000’dir. Kontenjan dışı 9 üyelik dağıtılırken (G)’nin 18.000 oyu 1’e bölündükten sonra 2’ye bölünerek 9.000 oyla ikinci bir üyelik kazanıp kazanamayacağı tartışılmıştır.\n\n2972 sayılı Kanun m. 23 kapsamında bağımsız aday (G)’nin d’Hondt tablosundaki durumu hakkında hangisi doğrudur?',
        [
          'Bağımsız aday (G) de parti gibi 2’ye, 3’e bölünür; birden fazla oyu sırasındaki yedeklerini meclise sokar.',
          'Bağımsız aday tek bir kişiden ibaret olduğu için oyu yalnızca 1’e bölünür ve tek bir üyelik (1 sandalye) kazanabilir; daha sonra sıralamada diğer partilerin bölünmüş oyları dikkate alınır.',
          'Bağımsız aday en yüksek oyu alsa bile kontenjan düşülmeden hesap yapılamaz.',
          'Bağımsız adayın 18.000 oyu 9.000 barajını geçtiği için kontenjandan da 1 hak alır.',
          'Bağımsız adayların oyları önce %10 kesintiye uğratıldıktan sonra d’Hondt sütununa yazılır.'
        ],
        1,
        'Bağımsız aday liste esasıyla değil bireysel olarak seçime katıldığı için yedek veya çoklu aday sütunu bulunmaz. 2972 m. 23 d’Hondt tablosunda bağımsız adayın oyu yalnız 1’e bölünerek ilk sırayı yakalarsa kendisine 1 üyelik kazandırır; oyu ne kadar yüksek olursa olsun ikinci bir üyelik için 2’ye bölünmez, kalan sandalyeler siyasi partiler arasında dağıtılır.',
        '2972 s. K. m. 23'
      ),
      q(
        15,
        7,
        'İleri',
        'Olay: Nüfusu 160.000 olan bir büyükşehir ilçesinin belediye meclisi 31 üyeden (28 asıl + 3 kontenjan) oluşmaktadır. Seçim sonucunda (A) Partisi 17 (14 asıl + 3 kontenjan), (B) Partisi 10 asıl ve (C) Partisi 4 asıl üyelik kazanmıştır.\n\n2972 sayılı Kanun m. 6 ve m. 25 uyarınca bu ilçeden büyükşehir belediye meclisine gidecek üye sayısı ve üyelerin belirlenme sırası aşağıdakilerden hangisidir?',
        [
          '31/5 = 6,2 olduğundan yukarı yuvarlanarak 7 üye gönderilir; kontenjanlar bu hesaba katılmaz.',
          'İlçeden büyükşehir meclisine yalnızca (A) Partisinin 3 kontenjan adayı gönderilir.',
          'İlçe meclisinin ilk toplantısında kendi üyeleri arasında yapacağı gizli oylamayla 6 üye seçilir.',
          '31’in beşte biri kesirler atılarak 6 üye olarak belirlenir; bu 6 üye kontenjan adaylarından başlanmak üzere sırasıyla (A) Partisinden 3 kontenjan + 1 asıl, (B) Partisinden 2 asıl veya seçim sonuçlarındaki sıraya göre belirlenen ilk 6 asıl üyeden oluşur (ilçe seçim kurulu tarafından seçilme sırasına göre saptanır).',
          'Her partiden eşit sayıda 2’şer üye olmak üzere toplam 6 üye büyükşehir meclisine katılır.'
        ],
        3,
        '2972 sayılı Kanun m. 6’ya göre her ilçe için belediye meclisi üye tam sayısının beşte biri (kesirler dikkate alınmaz: 31 / 5 = 6) kadar üye büyükşehir belediye meclisine katılır. Aynı Kanun m. 25 uyarınca bu üyeler, seçilen ilçe belediye meclis üyelerinden kontenjan adayları ilk sırayı almak ve diğer üyeler aldıkları oy/d’Hondt seçilme sırasına göre dizilmek suretiyle ilçe seçim kurulunca saptanır.',
        '2972 s. K. m. 6, 25'
      ),
      q(
        15,
        8,
        'İleri',
        'Olay: (E) ilçesinde yapılan belediye meclisi seçiminde (K) Partisi %10 barajını geçerek d’Hondt hesabına göre 14 asıl üyelik hak etmiştir. Ancak (K) Partisi, aday belirleme sürecindeki eksiklikleri 2 günlük sürede tamamlamadığı için kesinleşen asıl aday listesinde yalnızca 11 isim bulunmaktadır.\n\n2972 sayılı Kanun m. 15 ve m. 23 çerçevesinde (K) Partisinin listesinde aday bulunmadığı için dolmayan kalan 3 üyelik hakkında nasıl işlem yapılır?',
        [
          '(K) Partisinin aday listesinde yeterli aday kalmadığı için dolmayan 3 üyelik, d’Hondt sıralamasında takip eden diğer siyasi partilerin veya bağımsız adayların bölünmüş oy büyüklüklerine göre dağıtılır.',
          'Söz konusu 3 üyelik için (K) Partisinin yedek listesinden atama yapılamıyorsa 60 gün içinde ara seçim yapılır.',
          '(K) Partisinin mevcut 11 üyesi mecliste 14 oy gücüne sahip sayılır.',
          '(K) Partisi ilçe başkanı boş kalan 3 yere seçimden sonraki 5 gün içinde yeni isim bildirir.',
          'Üyeliklerin tamamı boş bırakılır ve meclis üye tam sayısı 3 eksik olarak yeniden ilan edilir.'
        ],
        0,
        'Siyasi partinin asıl listesindeki tüm adayların seçilmesine rağmen partinin kazandığı üyelik sayısı hâlâ artıyorsa, aday kalmadığı için (yedekler asıl liste tükenince asıl üye olarak çağrılabilir ancak aday listesi toplamda yetersiz kalmışsa) doldurulamayan üyelikler d’Hondt bölme tablosunda bir sonraki en büyük bölümlere sahip diğer parti veya bağımsız adaylara verilir.',
        '2972 s. K. m. 15, 23'
      ),
      q(
        15,
        9,
        'Orta',
        '2972 sayılı Kanun m. 22 uyarınca büyükşehir belediye başkanı ile diğer belediye başkanlarının seçiminde uygulanan seçim sistemi aşağıdakilerden hangisidir?',
        [
          'İlk turda geçerli oyların %50+1’ini alan yoksa ikinci tur seçim yapılır.',
          'Belediye meclisi üyelikleriyle aynı oranda %10 barajlı d’Hondt sistemi uygulanır.',
          'İl seçim çevresinde oyların en az %40’ını alma şartı aranır.',
          'Kontenjan sistemi ile nispi temsil karma modeli uygulanır.',
          'Tek dereceli çoğunluk usulü uygulanır; geçerli oyların en çoğunu alan aday (nispi/basit çoğunluk) belediye başkanı seçilmiş olur.'
        ],
        4,
        '2972 sayılı Kanun m. 22’ye göre belediye başkanlığı (büyükşehir dâhil) seçimlerinde nispi temsil veya iki turlu mutlak çoğunluk değil, tek turlu basit (nispi) çoğunluk sistemi uygulanır. Seçim çevresinde kullanılan geçerli oyların en çoğunu alan aday belediye başkanı seçilir.',
        '2972 s. K. m. 22'
      ),
      q(
        15,
        10,
        'İleri',
        'Olay: (B) Büyükşehir Belediyesine bağlı (N) ilçesinde yapılan seçimde (A) Partisi 14, (B) Partisi 11 üyelik kazanmış ve toplam 25 üyeli ilçe meclisinin 1/5’i olan 5 üye büyükşehir meclisine seçilmiştir. Seçimden 1 yıl sonra (A) Partisinden seçilmiş büyükşehir meclis üyesi (U) görevinden istifa etmiştir.\n\n2972 sayılı Kanun m. 25 ve m. 27 birlikte değerlendirildiğinde (U)’nun büyükşehir belediye meclisindeki yerini kim alır?',
        [
          '(N) ilçe belediye meclisinde gizli oylamayla en çok oy alan yeni bir üye seçilir.',
          'Büyükşehir belediye başkanı (A) Partisinin yedekleri arasından birini atar.',
          '(N) ilçe belediye meclisinde (U)’nun yerine aynı partiden ilçe yedek üyesi çağrılırken, büyükşehir belediye meclisindeki boşalan yere ise (N) ilçesi seçim tutanağındaki BŞB temsili sıralamasında bir sonraki sıradaki asıl meclis üyesi geçer.',
          '(U)’nun istifasıyla büyükşehir meclisindeki o koltuk dönem sonuna kadar boş kalır.',
          'İlçe seçim kurulu yalnızca büyükşehir meclisi için ara seçim düzenler.'
        ],
        2,
        '2972 sayılı Kanun m. 25 ve YSK kararları uyarınca büyükşehir belediye meclisine katılan ilçe temsilcisi (U)’nun üyeliği sona erdiğinde, ilçe belediye meclisindeki koltuğuna aynı partinin ilçe yedek listesindeki ilk kişi gelir; büyükşehir belediye meclisi üyeliğine ise ilçe seçim kurulunun başlangıçta belirlediği BŞB temsil sıralamasında (asıl meclis üyeleri arasından) bir sonraki sıradaki üye geçer.',
        '2972 s. K. m. 25, 27'
      ),
      q(
        15,
        11,
        'İleri',
        'Olay: Nüfusu 180.000 olan (P) ilçesinde belediye meclisinin 31 üyesi (28 asıl + 3 kontenjan) seçilecektir. Seçim çevresinde (X) Partisi 42.000, (Y) Partisi 28.000, (Z) Partisi 15.000, (W) Partisi 7.000 oy almış, 8.000 oy ise geçersiz sayılmıştır. İlçede bağımsız aday yoktur.\n\n2972 sayılı Kanun m. 23’e göre baraj eşiği ve kontenjan dağılımı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Toplam 100.000 oy üzerinden baraj 10.000 oydur; (W) elenir ve 3 kontenjan (X) ile (Y) arasında 2-1 paylaşılır.',
          'Geçersiz 8.000 oy çıkarılmadan baraj hesaplanır; kontenjan adayları d’Hondt toplamına eklenir.',
          'Baraj 9.200 oy olup (Z) Partisi de baraj altı kalır.',
          'Kontenjan üyeleri baraj dışı kaldığı için (W) Partisi de kontenjan yarışına girer.',
          'Baraj hesabında yalnızca geçerli oylar (92.000) esas alınır, dolayısıyla baraj 9.200 oydur; (W) Partisi (7.000) barajı geçemediği için dışarıda kalır ve 3 kontenjanın tamamını mecliste en çok oy alan (X) Partisi alır.'
        ],
        4,
        '2972 sayılı Kanun m. 23’e göre %10 seçim barajı, seçim çevresinde kullanılan **geçerli oyların** toplamı üzerinden hesaplanır (100.000 - 8.000 = 92.000 geçerli oy; onda biri 9.200 oy). 7.000 oy alan (W) Partisi barajı geçemez. 3 kontenjan üyeliğinin tamamı en çok oyu alan (X) Partisine verilir.',
        '2972 s. K. m. 23'
      ),
      q(
        15,
        12,
        'İleri',
        'Olay: (R) ilçesi belediye başkanlığı seçiminde geçerli oylar şu şekilde dağılmıştır: (A) Partisi adayı 15.420 oy, (B) Partisi adayı 15.419 oy, (C) Partisi adayı 14.900 oy. (B) Partisi oyların salt çoğunluğunun (%50) sağlanamadığını ileri sürerek ikinci tur seçim yapılmasını talep etmiştir.\n\n2972 sayılı Kanun m. 22 ve m. 24 uyarınca ilçe seçim kurulunun vereceği karar nedir?',
        [
          'Fark 10 oyun altında olduğu için seçim otomatik olarak iptal edilip yenilenir.',
          'Geçerli oyların %50’si geçilmediği için ilk iki aday arasında ikinci tur yapılır.',
          'Belediye başkanlığı seçiminde nispi çoğunluk esası geçerli olduğundan 1 oy farkla da olsa en çok oyu alan (A) Partisi adayının seçildiği ilan edilir ve mazbatası düzenlenir.',
          'Eşitliğe çok yakın oy farkı sebebiyle ilçe seçim kurulu iki aday arasında kura çeker.',
          'İl seçim kurulu belediye başkanını seçme yetkisini belediye meclisine devreder.'
        ],
        2,
        '2972 sayılı Kanun m. 22 uyarınca belediye başkanlığı seçimi tek turlu olup geçerli oyların en çoğunu alan aday seçimi kazanır (1 oy fark yeterlidir). Adayların oylarının tamamen eşit çıkması hâlinde ise ad çekme (kura) usulü uygulanır.',
        '2972 s. K. m. 22, 24'
      ),
      q(
        15,
        13,
        'İleri',
        'Olay: Nüfusu 40.000 olan (H) ilçesinde belediye meclisi 15 üyeden (13 asıl + 2 kontenjan) oluşmaktadır. (X) Partisi 10.000 oy, (Y) Partisi 6.000 oy, (Z) Partisi 4.000 oy almış olup başka parti ve bağımsız aday yoktur. Baraj eşiği 2.000 oy olduğundan üç parti de barajı aşmıştır.\n\n2972 sayılı Kanun m. 23’e göre kontenjan dâhil toplam sandalye hesaplamasında hangi partinin kaç üye çıkaracağı ve d’Hondt’un hangi sayı üzerinden işleyeceği aşağıdakilerden hangisidir?',
        [
          '2 kontenjan d’Hondt’a sokulur, tüm 15 sandalye tek d’Hondt tablosundan paylaştırılır.',
          'Önce 2 kontenjanın tamamı en çok oyu alan (X) Partisine verilir; ardından kalan 13 asıl üyelik (X: 10.000, Y: 6.000, Z: 4.000) arasında d’Hondt usulüyle dağıtılır (X: 7 asıl + 2 kontenjan = 9, Y: 4, Z: 2).',
          'Kontenjanlar (X) ve (Y) arasında 1’er dağıtılır; kalan 13 üye 1’den bölünür.',
          '(X) Partisi kontenjanı aldığı için asıl üyeliklerde 1’e değil 3’e bölünmeye başlar.',
          '(Z) Partisi %20’nin altında kaldığından sadece 1 üye ile sınırlandırılır.'
        ],
        1,
        '2972 m. 23 gereğince kontenjan üyelikleri d’Hondt tablosuna katılmaz; doğrudan en çok oy alan (X) Partisine verilir (2 kontenjan). Kalan 13 üyelik d’Hondt ile dağıtılır: En büyük 13 bölüm sırasıyla X(10.000), Y(6.000), X/2(5.000), Z(4.000), X/3(3.333), Y/2(3.000), X/4(2.500), X/5(2.000), Y/3(2.000), Z/2(2.000), X/6(1.666), Y/4(1.500), X/7(1.428) şeklindedir. Sonuçta X=7+2=9, Y=4, Z=2 (toplam 15) olur; üstelik X kendi d’Hondt bölünmesine yine 1’den başlar.',
        '2972 s. K. m. 23'
      ),
      q(
        15,
        14,
        'İleri',
        'Olay: (L) ilçesinde belediye meclisi üyeliği seçiminde birinci sıradaki kontenjan adayı (K), seçim sonuçları kesinleşip mazbata düzenlenmeden önce ölmüştür.\n\n2972 sayılı Kanun m. 15, 23 ve 27 uyarınca bu kontenjan üyeliğinin akıbeti ne olur?',
        [
          'Ölen kontenjan adayının yerine, aynı siyasi partinin yedek aday listesindeki ilk sıradaki yedek aday çağrılarak kontenjandan doğan üyelik doldurulur.',
          'Kontenjan adayı öldüğü için boşalan yere ikinci sıradaki partinin kontenjan adayı geçer.',
          'Kontenjan adaylıkları şahsa sıkı sıkıya bağlı olduğundan o üyelik boş kalır.',
          'Seçim sonuçları iptal edilerek sadece kontenjan üyeleri için yeniden oylama yapılır.',
          'İlçe seçim kurulu belediye başkanının göstereceği yeni bir ismi atar.'
        ],
        0,
        '2972 sayılı Kanun m. 27 uyarınca kontenjan adaylığı dâhil herhangi bir sebeple belediye meclisi üyeliğinde boşalma meydana geldiğinde, ilçe seçim kurulu başkanı tarafından o siyasi partinin yedek aday listesindeki sıraya göre (ilk yedek aday) tutanak verilerek üyelik tamamlanır.',
        '2972 s. K. m. 23, 27'
      ),
      q(
        15,
        15,
        'İleri',
        'Olay: Bir siyasi parti, il genel meclisi seçiminde ilçe seçim çevresinde tek başına aday listesi sunmuş, ancak sadece 3 asıl ve 1 yedek aday gösterebilmiştir. Seçimde bu ilçe için 4 il genel meclisi üyeliği bulunmaktadır ve partinin aldığı oy 4 üyeliği de kazanmasına yetecek düzeydedir; başka parti ve bağımsız aday da o ilçede yarışmamıştır.\n\n2972 sayılı Kanun m. 23–27 çerçevesinde boş kalan 4. üyelik hakkında nasıl işlem yapılır?',
        [
          'Partinin yedek adayı doğrudan asıl aday olarak kabul edilip 4. üyeliği dolduramaz; bu nedenle ara seçim yapılır.',
          'İlçe seçim kurulu aynı partinin belediye meclisi yedeklerinden birini il genel meclisine kaydırır.',
          'İl genel meclisi o ilçede 3 üye ile yetinir ve seçim dönemi boyunca 4. üyelik atıl tutulur.',
          'Asıl listedeki 3 adayın tamamı seçildikten sonra dolmayan üyelik için öncelikle aynı partinin yedek aday listesinde bulunan kişi (varsa) devreye girer; yedek de tükenmişse başka parti/bağımsız aday bulunmadığından bu üyelik boş kalır.',
          'Valilik 4. üyelik için ilçedeki bir muhtarı re’sen görevlendirir.'
        ],
        3,
        '2972 m. 12 ve 23 hükümleri uyarınca asıl aday listesi tükenince partinin seçilmemiş yedek aday listesi devreye girer (eksik kalması hâlinde başka parti ve bağımsız aday da yoksa doldurulamayan koltuk boş kalır; meclis üye tam sayısının yarısından aşağı düşmediği sürece ara seçime gidilmez).',
        '2972 s. K. m. 12, 23, 27, 29'
      ),
      q(
        15,
        16,
        'Orta',
        '2972 sayılı Kanun m. 25 uyarınca seçim sonuçlarının birleştirilmesi ve kesinleştirilmesi aşamasında sandık sonuçlarının ilçe düzeyinde birleştirilerek kazananların tutanakla (mazbata) tespit edilmesi görevi kime aittir?',
        [
          'İlçe seçim kuruluna',
          'İl seçim kuruluna',
          'Yüksek Seçim Kuruluna',
          'Kaymakamlık İlçe İdare Kuruluna',
          'Sandık kurulu başkanları ortak komisyonuna'
        ],
        0,
        '2972 sayılı Kanun m. 24 ve 25 hükümleri uyarınca ilçe seçim kurulu, sandık kurullarından gelen tutanakları birleştirerek belediye başkanı, belediye meclisi ve il genel meclisi üyeliğine seçilenleri (ve büyükşehir meclisine katılacakları) belirler, sonuçları ilan eder ve mazbatalarını verir.',
        '2972 s. K. m. 24–25'
      ),
      q(
        15,
        17,
        'İleri',
        'Olay: Büyükşehir statüsündeki (A) ilinde yapılan seçimlerde (B) ilçesinin belediye meclisi 37 üyeden oluşmakta olup bunların 4’ü kontenjan adayıdır. Seçimde (X) Partisi 4 kontenjan + 14 asıl, (Y) Partisi 12 asıl ve (Z) Partisi 7 asıl üyelik kazanmıştır.\n\n2972 sayılı Kanun m. 6 ve 25’e göre (B) ilçesinden (A) Büyükşehir Belediye Meclisine katılacak toplam üye sayısı kaçtır ve ilk sıralar hangi üyelerden oluşur?',
        [
          '37’nin 1/5’i 7,4 olduğundan yukarı yuvarlanarak 8 üye gider; ilk sırayı en yaşlı üyeler alır.',
          '6 üye gider; kontenjan üyeleri büyükşehir meclisine kesinlikle katılamaz.',
          '37’nin 1/4’ü olan 9 üye gider; yalnız (X) ve (Y) Partilerinden alınır.',
          'Büyükşehir belediye başkanı dâhil 8 üye ilçeyi temsilen katılır.',
          '37’nin 1/5’i kesir atılarak 7 üye olarak hesaplanır; kontenjan adayları ilk sırayı almak üzere (X) Partisinin 4 kontenjan üyesi ile d’Hondt seçilme sırasındaki ilk 3 asıl üye (X, Y ve Z arasında en büyük ilk üç bölüm sırasına göre) büyükşehir belediye meclisine katılır.'
        ],
        4,
        '2972 sayılı Kanun m. 6’ya göre büyükşehir belediye meclisine ilçe meclisi üye tam sayısının beşte biri (37 / 5 = 7, kesir atılır) katılır. M. 25 gereğince kontenjan üyeleri (4 kişi) ilk sırayı alır; kalan 3 üyelik ise asıl üyelik dağıtımındaki en yüksek ilk d’Hondt sıralamasına (seçilme sırasına) göre belirlenir.',
        '2972 s. K. m. 6, 25'
      ),
      q(
        15,
        18,
        'İleri',
        'Olay: (K) ilçesinde yapılan belediye meclisi seçiminde (A) Partisi 12.000, (B) Partisi 12.000 oy alarak tam eşitlikle birinci sırayı paylaşmıştır. Başka parti %10 barajını geçememiştir. İlçe meclisinde 3 kontenjan üyeliği bulunmaktadır.\n\n2972 sayılı Kanun m. 23 uyarınca iki partinin oylarının birebir eşit olması durumunda 3 kontenjan üyeliği hakkında nasıl işlem yapılır?',
        [
          'Kontenjan üyelikleri (A) ve (B) Partileri arasında bölüştürülür; 2’si birine 1’i diğerine verilir.',
          'Belediye başkanlığını kazanan partiye kontenjanların tamamı verilir.',
          'İki partinin oyları eşit olduğu için kontenjanların tamamını alacak partiyi belirlemek üzere ilçe seçim kurulu tarafından ad çekme (kura) uygulanır.',
          'Oy eşitliği hâlinde kontenjan adaylığı o seçim dönemi için iptal edilir.',
          'İl seçim kurulu iki partinin alfabetik sırasına göre (A) Partisine tahsis yapar.'
        ],
        2,
        '2972 sayılı Kanun m. 23 uyarınca kontenjan adaylarının tamamı en çok oy alan partiye verilir; en çok oy alan partiler arasında oy eşitliği varsa (diğer eşitlik hallerinde olduğu gibi) ilçe seçim kurulu tarafından **ad çekme (kura)** suretiyle kontenjanın tamamını kazanacak parti belirlenir.',
        '2972 s. K. m. 23'
      ),
      q(
        15,
        19,
        'İleri',
        'Olay: (C) ilçesinde hem il genel meclisi hem de belediye meclisi seçimleri birlikte yapılmıştır. (M) Partisi, yalnızca belediye meclisi ve belediye başkanlığı seçimine girip il genel meclisi seçimine aday listesi vermemiştir. Seçim sonunda (M) Partisi belediye meclisinde %35 oy almıştır.\n\n2972 sayılı Kanun m. 10–23 uyarınca (M) Partisinin belediye meclisinde aldığı oyların il genel meclisi baraj ve dağılımına etkisi nedir?',
        [
          'İl genel meclisinde aday listesi yoksa bile belediye meclisindeki %35 oyu esas alınarak il genel meclisine üye sokar.',
          'Belediye meclisi ve il genel meclisi oyları birleştirilip ortalama %10 barajı hesaplanır.',
          '(M) Partisinin aday listesi olmadığı için belediye meclisindeki oyları da geçersiz sayılır.',
          'Hiçbir etkisi yoktur; belediye meclisi ve il genel meclisi birbirinden bağımsız ayrı seçim çevreleri/türleri olduğundan her birinin %10 barajı ve d’Hondt hesabı kendi geçerli oyları üzerinden ayrı ayrı yapılır.',
          '(M) Partisi il genel meclisinde aday göstermediği için belediye meclisi kontenjan hakkını da kaybeder.'
        ],
        3,
        '2972 sayılı Kanun m. 4, 10 ve 23 uyarınca belediye başkanı, belediye meclisi ve il genel meclisi seçimleri ayrı oy pusulalarıyla yapılan ve seçim çevreleri/baraj hesapları birbirinden tamamen bağımsız seçim türleridir. Birinde aday göstermemek veya yüksek oy almak diğerinin baraj ve dağılım hesabını etkilemez.',
        '2972 s. K. m. 4, 10, 23'
      ),
      q(
        15,
        20,
        'İleri',
        'Olay: (S) ilçesinde 25 üyeli (22 asıl + 3 kontenjan) belediye meclisi seçiminde yalnızca (X) Partisi seçime katılmış, başka hiçbir parti ve bağımsız aday pusulada yer almamıştır. Seçim kurulu (X) Partisinin %100 oy aldığını tespit etmiştir.\n\n2972 sayılı Kanun m. 23 çerçevesinde tek partili bu seçimde d’Hondt bölme işlemi nasıl yürütülür?',
        [
          'Tek parti seçime girdiği için seçim geçersiz sayılır ve yenilenir.',
          '3 kontenjan adayı ile d’Hondt sıralamasındaki ilk 22 asıl aday (toplam 25 asıl üye) seçilmiş sayılır; kontenjan veya baraj itirazına yer olmaksızın listedeki tüm asıl üyeler mazbata alır (listedeki aday sayısı yeterliyse).',
          'Yalnızca 3 kontenjan adayı seçilir, diğer 22 yer muhalefet boşluğu olarak bırakılır.',
          'Tek parti olduğu için üye tam sayısının sadece yarısı (13 üye) mazbata alabilir.',
          'Kontenjan adayları iptal edilip sadece 22 asıl aday seçilmiş kabul edilir.'
        ],
        1,
        '2972 m. 23 uyarınca tek siyasi partinin katıldığı seçimde geçerli oyların tamamı o partiye ait olduğundan %10 barajı otomatik olarak aşılmış olur. 3 kontenjan adayı doğrudan seçilir; kalan 22 asıl üyelik de tek sütunlu bölmede sırasıyla aynı partinin asıl listesindeki ilk 22 adaya verilir.',
        '2972 s. K. m. 23'
      )
    ]
  },
  {
    id: 'kanun-2972-test-16',
    testNumber: 16,
    title: 'Test 16 · Üyeliklerin Boşalması, Yedekler, Ara Seçim ve Seçimlerin Yenilenmesi',
    articleRange: 'm. 26–29',
    focusSummary:
      'Belediye meclisi ve il genel meclisi üyeliklerinin boşalmasında yedek üyelerin çağrılması, kontenjan ve bağımsız üye boşalması, belediye başkanlığının boşalmasında ara seçim yapılmaması (5393 m. 45), meclisin feshi veya yarıdan aşağı düşmesi hâlinde yenileme seçimi ile genel seçime 1 yıldan az süre kalması istisnası.',
    durationMinutes: 25,
    questions: [
      q(
        16,
        1,
        'İleri',
        'Olay: (K) ili (M) ilçesi belediye meclisinde (A) Partisi listesinden asıl üye seçilen (T), görevde iken milletvekili adaylığı nedeniyle meclis üyeliğinden istifa etmiştir. Bu arada (A) Partisinin yedek aday listesinde 4 isim bulunmaktadır.\n\n2972 sayılı Kanun m. 27 uyarınca boşalan bu üyeliğin doldurulması usulü hakkında hangisi doğrudur?',
        [
          'Belediye meclisi kendi içinden veya dışarıdan yeni bir üye seçer.',
          'İlçe seçim kurulu başkanı tarafından tutanak düzenlenerek (A) Partisinin yedek aday listesinin en başındaki (sıradaki) yedek üye göreve çağrılır.',
          'Boşalan üyelik için belediye başkanı valinin onayıyla yeni üye atar.',
          'Meclisin kalan üye sayısı yarıdan aşağı düşmediği sürece yedek çağrılmaz, koltuk boş kalır.',
          'Boşalma istifa kaynaklı olduğu için (A) Partisinin değil, mecliste en çok oy alan diğer partinin yedeği çağrılır.'
        ],
        1,
        '2972 sayılı Kanun m. 27 uyarınca belediye meclisi veya il genel meclisi üyeliklerinde herhangi bir sebeple boşalma olursa ilçe seçim kurulu başkanı tarafından, boşalan üyeliğin ait olduğu siyasi partinin sıradaki yedek üyesine tutanak (mazbata) verilerek üyelik tamamlanır.',
        '2972 s. K. m. 27'
      ),
      q(
        16,
        2,
        'İleri',
        'Olay: (D) ilçesi belediye meclisine (B) Partisinin kontenjan listesinden seçilmiş olan meclis üyesi (E) görev süresi içinde vefat etmiştir. Belediye meclisi üye dağılımında (B) Partisi 12 asıl, 3 kontenjan üyeliğine ve ayrıca 10 yedek adaya sahiptir.\n\n2972 sayılı Kanun m. 27 çerçevesinde kontenjandan seçilen (E)’nin boşalttığı üyelik nasıl doldurulur?',
        [
          'Kontenjan üyelikleri yedekle doldurulamaz; mutlaka ara seçim yapılır.',
          'Kontenjan adayları arasından yedek yoksa boş kalır.',
          'Belediye başkanı (B) Partisi ilçe yönetiminin önereceği üç adaydan birini seçer.',
          'Kontenjandan seçilmiş olması istisna oluşturmaz; boşalan üyelik (B) Partisinin yedek aday listesindeki ilk sıradaki yedek üye çağrılarak doldurulur.',
          'Diğer partiler arasında yeniden d’Hondt yapılarak yeni üye belirlenir.'
        ],
        3,
        '2972 sayılı Kanun m. 27’de kontenjan üyesi ile diğer liste üyeleri arasında yedek çağırma bakımından bir ayrım yoktur. Kontenjan adaylarından biri istifa, ölüm veya düşme ile ayrılırsa aynı siyasi partinin genel yedek aday listesinden sıradaki yedek üye meclise çağrılır.',
        '2972 s. K. m. 27'
      ),
      q(
        16,
        3,
        'İleri',
        'Olay: (Y) ilçesi belediye meclisine bağımsız aday olarak seçilen (S)’nin üyeliği, kesintisiz üç birleşime özürsüz katılmaması üzerine 5393 sayılı Kanun m. 29 uyarınca meclis kararıyla düşürülmüştür. Meclis üye tam sayısı 25 olup diğer 24 üye görevine devam etmektedir.\n\n2972 sayılı Kanun m. 27 ve m. 29 uyarınca (S)’nin boşalttığı bağımsız üyelikle ilgili olarak nasıl işlem yapılır?',
        [
          'Bağımsız üyenin yedek listesi bulunmadığından ve meclis üye tam sayısının yarısından aşağı düşülmediğinden söz konusu üyelik dönem sonuna kadar boş kalır; ara seçim yapılmaz.',
          'En çok oyu alan siyasi partinin sıradaki yedek üyesi bağımsızın yerine çağrılır.',
          'Seçimde (S)’den sonra en çok oy almış diğer bağımsız adaya mazbata verilir.',
          'İlçe seçim kurulu yalnızca bu tek üyelik için 60 gün içinde ara seçim düzenler.',
          'Kaymakamlık bu üyeliğe mahalle muhtarlarından birini görevlendirir.'
        ],
        0,
        'Bağımsız adayların yedek aday listesi yoktur. 2972 m. 27 ve 29 uyarınca bağımsız üyenin koltuğu boşaldığında çağrılacak yedek bulunmadığı için o yer boş kalır; meclis yedekler de çağrıldıktan sonra üye tam sayısının yarısından aşağı düşmedikçe ara seçim/yenileme seçimi yapılmaz.',
        '2972 s. K. m. 27, 29; 5393 s. K. m. 29'
      ),
      q(
        16,
        4,
        'İleri',
        'Olay: (Z) ilçesinin seçilmiş belediye başkanı görev süresi bitmeden vefat etmiştir. Mahalli idareler genel seçimlerine ise henüz 2 yıl 8 ay süre bulunmaktadır.\n\n2972 sayılı Kanun m. 29 ve 5393 sayılı Belediye Kanunu m. 45 birlikte değerlendirildiğinde belediye başkanlığı makamının doldurulması bakımından aşağıdakilerden hangisi doğrudur?',
        [
          'Genel seçime 1 yıldan fazla süre kaldığı için ilçe seçim kurulu derhâl 60 gün içinde belediye başkanlığı ara seçimi yapar.',
          'Haziran ayının ilk Pazar günü halk oylamasıyla yeni belediye başkanı seçilir.',
          'Vali veya İçişleri Bakanı genel seçime kadar dışarıdan kayyım atar.',
          'Belediye meclisinin birinci başkan vekili doğrudan dönemin sonuna kadar belediye başkanı olur.',
          'Belediye başkanlığının boşalması durumunda halk tarafından ara seçim yapılmaz; 5393 m. 45 uyarınca vali tarafından 10 gün içinde toplantıya çağrılan belediye meclisi kendi üyeleri arasından gizli oyla yeni belediye başkanını seçer.'
        ],
        4,
        '2972 sayılı Kanun ve 5393 sayılı Belediye Kanunu m. 45 uyarınca belediye başkanlığının ölüm, istifa veya düşme (terör suçlarından görevden uzaklaştırma/tutuklanma hariç) nedeniyle boşalmasında halkoyuyla ara seçim yapılmaz. Vali tarafından 10 gün içinde toplanmaya çağrılan belediye meclisi, kendi üyeleri arasından gizli oyla yeni belediye başkanını (veya kalan süre için vekili) seçer.',
        '2972 s. K. m. 29; 5393 s. K. m. 45'
      ),
      q(
        16,
        5,
        'İleri',
        'Olay: 15 üyeli (P) belediye meclisinde yaşanan toplu istifalar ve parti ihraç/çekilmeleri sonrasında ilgili partilerin tüm yedek listeleri de çağrılmış ve tükenmiştir. Son durumda mecliste yalnızca 7 üye kalmıştır (üye tam sayısının yarısından aşağı düşülmüştür). Mahalli idareler genel seçimlerine ise 1 yıl 9 ay bulunmaktadır.\n\n2972 sayılı Kanun m. 29 uyarınca bu durumdaki hukuki sonuç ve seçim takvimi nedir?',
        [
          '7 üye meclis toplantılarına salt çoğunluk aranmaksızın devam eder; genel seçime kadar ara seçim yapılmaz.',
          'Meclisin üye tam sayısının yarısından aşağı düşmesi nedeniyle seçim yenilenmesine gidilmez; kalan yerlere valilik atama yapar.',
          'Yedeklerin getirilmesinden sonra üye tam sayısının yarısından aşağı düşüldüğü için yalnızca belediye meclisi seçimleri yenilenir; seçim, durumu takip eden ilk Haziran ayının ilk Pazar günü yapılır.',
          'Belediye meclisi ile birlikte belediye başkanlığı seçimi de zorunlu olarak iptal edilip birlikte yenilenir.',
          'Yenileme seçimi kararından itibaren 15 gün içinde yapılır.'
        ],
        2,
        '2972 sayılı Kanun m. 29’a göre belediye meclisi veya il genel meclisi, yedeklerin de getirilmesinden sonra üye tam sayısının yarısından aşağı düşerse (veya Danıştay tarafından feshedilirse) sadece meclis seçimi yenilenir. Bu yenileme seçimi, durumun kesinleşmesinden sonraki ilk **Haziran ayının ilk Pazar günü** yapılır (genel seçime 1 yıldan az süre kalmamışsa). Belediye başkanlığı seçimi bundan etkilenmez.',
        '2972 s. K. m. 29'
      ),
      q(
        16,
        6,
        'İleri',
        'Olay: 25 üyeli (G) ilçe belediye meclisi Danıştay kararıyla feshedilmiştir. Fesih kararının kesinleştiği tarih 10 Ağustos 2027 olup bir sonraki mahalli idareler genel seçimleri 31 Mart 2029 tarihinde yapılacaktır.\n\n2972 sayılı Kanun m. 29 uyarınca yenileme seçiminin tarihi ve genel seçime kalan süre açısından aşağıdakilerden hangisi doğrudur?',
        [
          'Fesih tarihi ile genel seçim arası 1 yıldan fazla olsa da takip eden ilk Haziran ayının ilk Pazar günü (Haziran 2028) ile genel seçim (Mart 2029) arasında 1 yıldan az süre kaldığı için yenileme seçimi yapılmaz.',
          'Fesih kararı 10 Ağustos 2027’de kesinleştiği için 60 gün sonra Ekim 2027’de yenileme seçimi yapılır.',
          'Genel seçime 1 yıldan fazla süre olduğu için mutlaka Haziran 2028’de seçim yapılır.',
          'Belediye meclisi feshedilince belediye başkanı da görevden düşer ve her ikisi için seçim yapılır.',
          'İçişleri Bakanlığı tarih belirleyerek Kasım 2027’de seçim yaptırır.'
        ],
        0,
        '2972 sayılı Kanun m. 29’a göre boşalma veya fesih nedeniyle yapılacak ara/yenileme seçimi her yıl Haziran ayının ilk Pazar günü yapılır; ancak **genel seçimlere bir yıldan az bir süre kalmışsa** (veya Haziran seçimi ile genel seçim arası bir yıldan az kalıyorsa, yani genel seçime 1 yıl kala) seçim yapılmaz. Mart 2029 genel seçiminden önceki Haziran 2028 takvimi 1 yıldan az (yaklaşık 9 ay) kaldığı için seçim yapılmayarak belediye başkanı ve encümenin memur üyeleriyle idareye devam edilir (veya Kanundaki 1 yıl kıstası doğrudan uygulanır).',
        '2972 s. K. m. 29'
      ),
      q(
        16,
        7,
        'İleri',
        'Olay: Bir önceki soruda belediye meclisi feshedildiği hâlde mahalli idareler genel seçimlerine 1 yıldan az süre kaldığı için yenileme seçimi yapılamamış ve meclis görevsiz kalmıştır. Bu geçici ara dönemde belediyenin meclis görevleri ile belediye encümeni yapısı 5393 sayılı Kanun m. 30–31 ve 2972 sayılı Kanun çerçevesinde nasıl işler?',
        [
          'Kaymakam belediye meclisinin yerine doğrudan geçer.',
          'Belediye başkanı kendi seçtiği 5 vatandaştan geçici meclis kurar.',
          'İl genel meclisi o ilçenin belediye meclisi görevlerini devralır.',
          'Belediye hizmetleri askıya alınır ve bütçe harcaması yapılamaz.',
          'Belediye meclisi feshedilen veya toplantı yeter sayısını kaybedip yenilenemeyen belediyede, yeni meclis seçilinceye kadar meclis görevi belediye encümeninin memur üyeleri tarafından (belediye başkanının başkanlığında) yürütülür.'
        ],
        4,
        '5393 sayılı Belediye Kanunu m. 30 ve m. 31/2 uyarınca belediye meclisinin Danıştay tarafından feshi veya meclis toplantılarının ertelenmesi sonucu meclisin çalışamaz hâle gelmesi durumunda, yeni meclis seçilinceye kadar meclis görevi belediye encümeninin memur üyeleri tarafından yürütülür.',
        '2972 s. K. m. 29; 5393 s. K. m. 30–31'
      ),
      q(
        16,
        8,
        'Orta',
        '2972 sayılı Kanun m. 29 uyarınca bir seçim çevresinde belediye meclisi veya il genel meclisi ara/yenileme seçimi yapılması gerektiğinde, kural olarak seçim hangi tarihte icra edilir?',
        [
          'Kararın Resmî Gazete’de yayımlanmasını takip eden 45. günü izleyen ilk Pazar günü',
          'Her yılın Mart ayının son Pazar günü',
          'Her yıl Haziran ayının ilk Pazar günü (mahalli idareler genel seçimlerine 1 yıldan az süre kalmamış olması şartıyla)',
          'Boşalmadan itibaren 90. günü izleyen ilk Pazar günü',
          'Yüksek Seçim Kurulunun belirleyeceği herhangi bir ayın son Pazar günü'
        ],
        2,
        '2972 sayılı Kanun m. 29 uyarınca ara seçimler ve yenileme seçimleri (m. 29 kapsamındaki belediye meclisi, il genel meclisi ile m. 33 kapsamındaki muhtarlık seçimleri) her yıl **Haziran ayının ilk Pazar günü** yapılır. Ancak genel mahalli idareler seçimlerine bir yıldan az süre kalmış ise bu seçimler yapılmaz.',
        '2972 s. K. m. 29, 33'
      ),
      q(
        16,
        9,
        'İleri',
        'Olay: 5393 sayılı Kanun m. 4–8 uyarınca (K) köyü ve çevresindeki yerleşim yerleri birleşerek yeni bir ilçe ve belediye kurulmasına karar verilmiştir. Belediye tüzel kişiliğinin kurulması işlemi Kasım ayında kesinleşmiştir.\n\n2972 sayılı Kanun m. 29 ve 5393 m. 7–9 çerçevesinde yeni kurulan bu belediyenin ilk organ seçimleri ve bu süreçteki yönetimi hakkında hangisi doğrudur?',
        [
          'Yeni kurulan belediyelerde genel seçim beklenmeksizin 30 gün içinde olağanüstü seçim yapılır.',
          'Yeni kurulan belediyelerde ilk mahalli idareler genel seçimine kadar organ seçimi yapılmaz; belediye kurulmasını izleyen ilk genel seçimde organları seçilir (ancak 2972 m. 29 kapsamındaki şartlarla Haziran ayında seçim yapılan istisna hâlleri dışında kanunla/kararla genel seçime kadar mevcut idari statü veya tedbir uygulanır).',
          'Köy muhtarı kendiliğinden yeni belediyenin başkanı sıfatını alır.',
          'Yeni kurulan belediye meclisi vali tarafından 10 kişiden oluşturulur.',
          'Yalnızca belediye başkanı seçilir, meclis genel seçime bırakılır.'
        ],
        1,
        '2972 sayılı Kanun m. 29 ve 5393 sayılı Kanun m. 4–9 uyarınca yeni kurulan belediyelerin organ seçimleri, aksi kanunda özel olarak öngörülmedikçe ilk mahalli idareler genel seçimleri ile birlikte yapılır (5393 m. 9/2: yeni kurulan belediyede ilk genel seçime kadar muhtarlık/köy tüzel kişiliği ve mevcut yapının devamı veya ilk seçimde tüzel kişilik kazanımı kanuni düzenlemeye göre işler).',
        '2972 s. K. m. 29; 5393 s. K. m. 4–9'
      ),
      q(
        16,
        10,
        'İleri',
        'Olay: (A) ilçesi belediye meclisinin (Y) Partili üyesi (K), kesinleşmiş mahkûmiyet kararı sebebiyle seçilme yeterliliğini kaybetmiştir. İlçe seçim kurulu, (Y) Partisinin yedek listesindeki birinci sıradaki üye (L)’yi göreve çağırmıştır. Ancak (L)’nin üç ay önce (Y) Partisinden istifa edip (Z) Partisine üye olduğu anlaşılmıştır.\n\n2972 sayılı Kanun m. 27 ve yerleşik YSK içtihatları ışığında yedek üye (L)’nin çağrılması ve mazbata alması hakkında hangisi doğrudur?',
        [
          'Başka partiye geçtiği için (L)’nin yedeklik hakkı düşer; doğrudan ikinci yedek çağrılır.',
          'Yalnızca bağımsız kalırsa yedeklik hakkı korunur, başka partiye geçerse iptal edilir.',
          '(L)’nin meclis üyeliği mazbatası (Z) Partisine yazılır.',
          '2972 m. 27 uyarınca yedek sırası kesinleşmiş seçim tutanağına göre belirlenir; adayın sonradan partisinden istifa etmesi veya başka partiye geçmesi ilçe seçim kurulunun sıradaki yedek üyeye mazbata vermesine engel değildir (seçilme yeterliliğini yitirmemiş olması şartıyla mazbatası verilir).',
          'Bu durumda (Y) Partisi yeni bir yedek listesi sunmak zorundadır.'
        ],
        3,
        'YSK’nın yerleşik içtihadına ve 2972 m. 27 hükmüne göre yedek aday listesi seçim sonuçlarının kesinleşmesiyle hukuki statü kazanır. Yedek adayın seçim sonrası partiden istifa etmesi veya ihraç edilmesi seçilme yeterliliğini ortadan kaldırmadığı sürece ilçe seçim kurulunun sıradaki yedeğe mazbata vermesine engel oluşturmaz.',
        '2972 s. K. m. 27; YSK İçtihadı'
      ),
      q(
        16,
        11,
        'İleri',
        'Olay: (B) ilçesi il genel meclisinde 6 üyelik bulunmakta olup bunların 4’ü (X) Partisinden, 2’si (Y) Partisindendir. Seçimden 1 yıl sonra (X) Partisinden 3 üye istifa etmiş ve (X) Partisinin yedek listesinde yalnızca 1 aday bulunduğu için sadece 1 yer doldurulabilmiş, 2 koltuk boş kalmıştır. Toplam meclis üye sayısı 6 iken şu an görevdeki üye sayısı 4’tür.\n\n2972 sayılı Kanun m. 29 uyarınca (B) ilçesinde il genel meclisi seçiminin yenilenmesi gerekir mi?',
        [
          '(X) Partisinin yedek listesi tükendiği için derhâl yenileme seçimi yapılır.',
          'Mecliste çoğunluk (X) Partisinden çıktığı için seçim iptal edilir.',
          '2 üye boşaldığı için yalnızca boşalan 2 yer için ara seçim yapılır.',
          'Görevdeki üye sayısı (4), üye tam sayısının (6) yarısından aşağı düşmediği (6/2 = 3; 4 >= 3) için meclis seçimi yenilenmez; boş kalan 2 üyelik boş kalmaya devam eder.',
          '(Y) Partisinin yedekleri çağrılarak 6’ya tamamlanır.'
        ],
        3,
        '2972 sayılı Kanun m. 29’a göre meclis seçiminin yenilenebilmesi için yedeklerin de getirilmesinden sonra üye tam sayısının **yarısından aşağı düşmüş** olması şarttır. 6 üyeli mecliste yarı 3’tür; görevde 4 üye bulunduğundan yarıdan aşağı düşülmemiştir, dolayısıyla yenileme seçimi yapılmaz. Başka partinin yedeği de çağrılamaz.',
        '2972 s. K. m. 29'
      ),
      q(
        16,
        12,
        'İleri',
        'Olay: Bir önceki sorudaki aynı 6 üyeli il genel meclisinde, bir süre sonra (Y) Partisinin de 2 üyesi istifa etmiş ve (Y) Partisinin hiç yedeği bulunmadığından görevdeki üye sayısı 2’ye düşmüştür. Genel seçimlere de 2 yıl 4 ay vardır.\n\n2972 sayılı Kanun m. 29 kapsamında ortaya çıkan yeni durumda uygulanacak prosedür nedir?',
        [
          'Sadece (Y) Partisinin boşalttığı 2 koltuk için ara seçim yapılır.',
          'Üye tam sayısının (6) yarısından aşağı (2 üye < 3) düşüldüğü için il genel meclisi seçiminin tamamı (tüm 6 üyelik için) takip eden ilk Haziran ayının ilk Pazar günü yenilenir.',
          'Vali kalan 2 üye ile birleşip eksik 4 üyeyi geçici olarak atar.',
          'Yalnızca 1 üye daha eksilinceye kadar beklenir.',
          'İl encümeni meclisin yerine geçerek genel seçime kadar seçim yapılmaz.'
        ],
        1,
        '2972 sayılı Kanun m. 29’a göre yedekler getirildikten sonra meclisin üye tam sayısının yarısından aşağı düşmesi hâlinde yalnızca boşalan koltuklar için kısmi ara seçim değil, meclisin **tüm üyelikleri için seçimlerin yenilenmesi** (tüm ilçe/seçim çevresi il genel meclisi seçimi) genel seçime 1 yıldan az kalmamış olmak şartıyla Haziran ayının ilk Pazar günü yapılır.',
        '2972 s. K. m. 29'
      ),
      q(
        16,
        13,
        'İleri',
        'Olay: (M) ilçesi belediye başkanı aynı anda hem 5393 sayılı Kanun m. 44 kapsamında görevden uzaklaştırılmış/tutuklanmış (terör suçlarından değil, görevi kötüye kullanma soruşturması nedeniyle geçici uzaklaştırma) hem de belediye meclisi üyelerinden biri istifa etmiştir.\n\n2972 sayılı Kanun m. 27 ve 5393 m. 45–47 uyarınca bu iki makamdaki geçici/kalıcı boşluğun giderilmesi usulleri aşağıdakilerden hangisidir?',
        [
          'Her iki makam için de 60 gün içinde halk oyuyla ara seçim yapılır.',
          'Başkan yerine vali kayyım atar; meclis üyesi yerine başkan atama yapar.',
          'Meclis başkanı vekâleten belediye başkanı olur, yedek üye çağrılmaz.',
          'Başkanlık için mecliste yeni başkan seçilir, meclis üyeliği boş bırakılır.',
          'Belediye başkanının geçici uzaklaştırılması hâlinde meclis kendi üyeleri arasından bir başkan vekili seçer (başkanlık tamamen boşalmadığından yeni başkan değil vekil seçilir); istifa eden meclis üyesinin yerine ise 2972 m. 27 uyarınca partisinin sıradaki yedeği çağrılır.'
        ],
        4,
        '5393 sayılı Kanun m. 45 uyarınca belediye başkanlığının boşalması veya görevden uzaklaştırılması (terör suçları hariç) hâlinde belediye meclisi; boşalma varsa yeni başkan, görevden uzaklaştırma/tutukluluk varsa başkan vekili seçer (halk oyuyla ara seçim yapılmaz). Meclis üyeliği boşalmasında ise 2972 m. 27 gereği sıradaki yedek üye çağrılır.',
        '2972 s. K. m. 27; 5393 s. K. m. 45'
      ),
      q(
        16,
        14,
        'İleri',
        'Olay: (T) ilçesi belediye meclisinde boşalan bir üyelik için ilçe seçim kurulu başkanı tarafından sıradaki yedek üye (V)’ye tebligat gönderilmiştir. Ancak (V) tebligattan itibaren görevi kabul etmediğini yazılı olarak bildirmiştir.\n\n2972 sayılı Kanun m. 27 uyarınca izlenecek adım aşağıdakilerden hangisidir?',
        [
          '(V) görevi reddetme hakkına sahip değildir; zorunlu olarak meclis üyesi sayılır.',
          'Boş kalan koltuk için hemen ara seçime gidilir.',
          '(V)’nin feragati üzerine ilçe seçim kurulu başkanı aynı partinin yedek aday listesinde bir sonraki sırada bulunan yedek üyeyi sırasıyla davet eder.',
          'Bir diğer siyasi partinin ilk yedek adayına mazbata verilir.',
          'Belediye meclisi dışarıdan bir vatandaşı bu koltuğa seçer.'
        ],
        2,
        '2972 sayılı Kanun m. 27 uyarınca çağrılan yedek üyenin ölümü, seçilme yeterliliğini kaybetmesi veya görevi kabul etmemesi/istifası hâlinde aynı usul işletilerek o siyasi partinin yedek listesindeki bir sonraki sıradaki aday ilçe seçim kurulu başkanı tarafından davet edilir ve mazbatası verilir.',
        '2972 s. K. m. 27'
      ),
      q(
        16,
        15,
        'İleri',
        'Olay: 2972 sayılı Kanun m. 29 uyarınca yapılan belediye meclisi yenileme seçimi sonucunda yeni meclis üyeleri mazbatalarını almıştır. Belediye başkanı ise bir önceki genel seçimde seçilmiş olup görevine devam etmektedir.\n\n2972 sayılı Kanun m. 8 ve m. 29 birlikte değerlendirildiğinde ara seçimle/yenileme seçimiyle seçilen bu yeni belediye meclisinin görev süresi ne zaman sona erer?',
        [
          'Bir sonraki olağan mahalli idareler genel seçimine kadar görev yapar; yani yalnızca kalan dönemi tamamlar.',
          'Seçildiği tarihten itibaren kesintisiz 5 tam yıl görev yapar.',
          'Belediye başkanının görev süresi de meclisle birlikte uzatılır.',
          'İki yıl sonra ara değerlendirme seçimi yapılır.',
          'Bir yıl sonraki Haziran ayında yeniden seçime gidilir.'
        ],
        0,
        '2972 sayılı Kanun m. 8 uyarınca mahalli idareler seçimleri beş yılda bir genel olarak aynı tarihte yapılır. M. 29 çerçevesinde dönem ortasında yenileme veya ara seçimle seçilen meclisler ya da organlar, 5 yıllık yeni bir dönem başlatmazlar; bir sonraki mahalli idareler genel seçimine kadar kalan süreyi tamamlarlar.',
        '2972 s. K. m. 8, 29'
      ),
      q(
        16,
        16,
        'İleri',
        'Olay: Büyükşehir statüsünde olmayan (R) ilinin (S) ilçesinde 4 kişilik il genel meclisi üyeliği seçiminden sonra yapılan itiraz üzerine YSK, (S) ilçesi il genel meclisi seçiminin tamamen iptaline ve yenilenmesine karar vermiştir.\n\n2972 sayılı Kanun m. 29 ve 298 sayılı Kanun uyarınca YSK’nın seçim iptal kararı sonrası yenileme seçimi ne zaman yapılır?',
        [
          'Her halükârda gelecek yılın Haziran ayının ilk Pazar günü beklenir.',
          'Bir sonraki genel mahalli idareler seçimine kadar il genel meclisi (S) ilçesiz toplanır.',
          'Seçimlerin tamamının yargısal kararla iptal edilmesi hâlinde Haziran ayı beklenmez; 2972 m. 29 (veya 298 m. 134) uyarınca iptal kararının Resmî Gazete’de/ilanından sonraki 60. günü takip eden ilk Pazar günü seçim yenilenir.',
          'Vali o ilçe adına 4 kişiyi il genel meclisine atar.',
          'Yalnızca muhtarların oylarıyla 15 gün içinde yeni 4 üye seçilir.'
        ],
        2,
        'Seçim kurullarının (özellikle YSK’nın) bir seçim çevresindeki seçimi hukuki sakatlık nedeniyle iptal ederek yenilenmesine karar vermesi hâli ile dönem içinde meclisin feshi/yarıdan aşağı düşmesi farklıdır: 2972 m. 29 ve 298 sayılı Kanun kapsamında seçim kurullarınca iptal nedeniyle seçim yenilenmesine karar verilirse kararın ilanından sonraki **60. günü takip eden ilk Pazar günü** yenileme seçimi yapılır.',
        '2972 s. K. m. 29; 298 s. K.'
      ),
      q(
        16,
        17,
        'Orta',
        '2972 sayılı Kanun m. 26 ve m. 27 uyarınca belediye meclisi üyeliğinin boşalması durumunda sıradaki yedek adayı tespit edip mazbatasını (tutanağını) düzenleme yetkisi hangi makama aittir?',
        [
          'İlçe seçim kurulu başkanına',
          'Belediye başkanına',
          'Belediye meclisi divan kâtipliğine',
          'İlçe kaymakamına',
          'İçişleri Bakanlığı Mahalli İdareler Genel Müdürlüğüne'
        ],
        0,
        '2972 sayılı Kanun m. 27 uyarınca boşalan belediye veya il genel meclisi üyeliği için aynı partinin sıradaki yedek üyesine mazbata verme yetkisi belediye başkanına veya kaymakama değil, **ilçe seçim kurulu başkanına** aittir.',
        '2972 s. K. m. 26–27'
      ),
      q(
        16,
        18,
        'İleri',
        'Olay: (E) belediye meclisinde (A) Partisinden 10 asıl üye seçilmiş olup bunlardan biri 5393 m. 29’a göre devamsızlık nedeniyle meclis kararıyla üyelikten düşürülmüştür. İlgili üye bu karara karşı Danıştaya iptal davası açmış, yürütmenin durdurulması henüz verilmemiştir. Belediye başkanı ise ivedilikle ilçe seçim kurulundan yedek üye çağrılmasını istemiştir.\n\n5393 m. 29 ve 2972 m. 27 çerçevesinde Danıştay süreci devam ederken yedek üye çağrılması nasıl işler?',
        [
          'Meclis kararı verildiği an Danıştay kararı beklenemez; yedek üye derhâl kesin olarak atanır ve dava düşer.',
          'Devamsızlık durumunda hiçbir zaman yedek üye çağrılmaz.',
          'Danıştay 15 gün içinde karar vermedikçe meclis toplantı yapamaz.',
          'Üyeliğin düşmesiyle boşalma gerçekleşir ve yürütmeyi durdurma/iptal kararı verilmedikçe sıradaki yedek üye ilçe seçim kurulunca göreve çağrılır; ancak Danıştay düşme kararını iptal ederse asıl üye görevine döner ve sonradan gelen yedek üyenin görevi sona erer.',
          'Dava sonuçlanıncaya kadar belediye başkanının seçtiği bir memur yedek olarak oy kullanır.'
        ],
        3,
        'İdari işlemin (meclis üyeliğinin düşmesi kararı) icrailik vasfı gereği yürütmenin durdurulması veya iptal kararı verilinceye kadar boşalma hukuken doğmuş sayılır ve 2972 m. 27 uyarınca sıradaki yedek üye davet edilir. Danıştay işlemi iptal ederse asıl üye sıfatı geri kazanılır ve sonradan katılan yedek eski yedek sırasına döner.',
        '2972 s. K. m. 27; 5393 s. K. m. 29'
      ),
      q(
        16,
        19,
        'İleri',
        'Olay: 5393 sayılı Kanun m. 8 uyarınca iki komşu belde belediyesi (K) ve (L) birleşerek (KL) Belediyesi adını almıştır. Birleşme kararı ilk mahalli idareler genel seçiminin hemen ardından yürürlüğe girecek biçimde tamamlanmayıp dönem ortasında (genel seçime 2 yıl kala) Resmî Gazete’de yayımlanarak kesinleşmiştir.\n\n2972 sayılı Kanun m. 29 ve 5393 m. 8–12 ışığında yeni birleşik belediye tüzel kişiliğinin organ seçimleri ve işleyişi hakkında hangisi doğrudur?',
        [
          'Her iki belediye başkanı dönüşümlü olarak 1’er yıl başkanlık yapar.',
          'Birleşme kesinleştiği gün eski belediye meclislerinin tamamı otomatik olarak düşer ve 15 günde seçim yapılır.',
          'Yalnızca büyük beldenin başkanı kalır, küçük beldenin meclisi lağvedilir.',
          'Birleşen belediyeler arasında kaymakam başkanlığında yeni meclis kurulur.',
          'Birleşme/katılma işlemleri kural olarak ilk mahalli idareler genel seçimlerinden itibaren geçerli olmak üzere yürürlüğe girer ve tüzel kişilik ilk genel seçimde organların seçilmesiyle bütünleşir (5393 m. 12: birleşme/katılma işlemleri ilk genel seçimde uygulanır; ara seçim sebebi değildir).'
        ],
        4,
        '5393 sayılı Belediye Kanunu m. 12 ve 2972 sayılı Kanun uyarınca belediye sınır değişiklikleri ile birleşme ve katılma kararları, kararın kesinleşmesini izleyen takvim yılı veya kanuni istisna dışında kural olarak **ilk mahalli idareler genel seçiminde** uygulanır ve yeni organlar genel seçimde oluşturulur; dönem ortasında ayrıca birleştirilmiş ara seçime gidilmez.',
        '2972 s. K. m. 29; 5393 s. K. m. 8, 12'
      ),
      q(
        16,
        20,
        'Orta',
        'Olay: (N) ilçesinde yapılan belediye başkanlığı seçiminde seçilen başkan (A)’nın, seçimden 6 ay sonra 2972 m. 9 uyarınca seçilme yeterliliğine sahip olmadığı (kısıtlı olduğu) YSK tarafından tam kanunsuzluk gerekçesiyle tespit edilerek mazbatası iptal edilmiştir.\n\nBu durumda (N) ilçesi belediye başkanlığı seçiminin akıbeti hakkında 2972 sayılı Kanun ve 5393 sayılı Kanun çerçevesinde hangisi doğrudur?',
        [
          'Seçimde ikinci sırada en çok oyu alan adaya doğrudan mazbata verilir.',
          'Belediye başkanlığının bu nedenle boşalması hâlinde halk oyuyla ara seçim yapılmaz; 5393 m. 45 uyarınca belediye meclisi kendi üyeleri arasından gizli oyla yeni belediye başkanını seçer (YSK seçimi tümden iptal etmemiş, yalnız seçilenin mazbatasını ehliyetsizlik nedeniyle iptal etmişse).',
          '60 gün içinde tüm seçmenlerin katılımıyla belediye başkanlığı seçimi yenilenir.',
          'İlçe seçim kurulu başkanı seçilme yeterliliği olan sonraki partinin adayını başkan ilan eder.',
          'Belediye başkanı ile birlikte bütün belediye meclisi üyelerinin de mazbataları iptal edilir.'
        ],
        1,
        'YSK içtihatları ile 2972 ve 5393 m. 45 hükümleri birlikte uygulandığında: Seçimin genelindeki bir usulsüzlükten dolayı seçimin tümden iptaline değil de yalnızca kazanan adayın seçilme yeterliliği yokluğu sebebiyle mazbatasının iptaline karar verilmişse ikinciye mazbata verilmez ve yeniden halk seçimi yapılmaz; makam boşalmış sayılarak belediye meclisi kendi içinden yeni belediye başkanını seçer.',
        '2972 s. K. m. 9, 29; 5393 s. K. m. 45; YSK İçtihadı'
      )
    ]
  }
];
