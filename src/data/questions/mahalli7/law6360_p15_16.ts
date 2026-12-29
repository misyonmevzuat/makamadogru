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

export const LAW_6360_P15_16: AnayasaTestPack[] = [
  {
    id: 'kanun-6360-test-15',
    testNumber: 15,
    title: 'Test 15 · 5779 Sayılı Kanun Vergi Payları, Havuz Sistemi ve Mali Düzenlemeler',
    articleRange: 'm. 25–27 & 5779 s. K.',
    focusSummary:
      '6360 sayılı Kanunla 5779 sayılı Kanunda yapılan pay oranı değişiklikleri (%4,50 büyükşehir ilçe belediyesi, %1,50 diğer belediyeler, %0,50 il özel idareleri, %6 büyükşehir il tahsilatı), %60 doğrudan aktarım ve %40 havuzun %70 nüfus / %30 yüzölçümü dağıtımı, ilçe payının %30’unun BŞB’ye kesilmesi, ÖTV (I) sayılı liste istisnası ve denkleştirme ödeneği.',
    durationMinutes: 25,
    questions: [
      q(
        15,
        1,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 25 ile 5779 sayılı İl Özel İdarelerine ve Belediyelere Genel Bütçe Vergi Gelirlerinden Pay Verilmesi Hakkında Kanun m. 2 köklü biçimde güncellenmiştir. Bir mali uzman, 6360 sonrası genel bütçe vergi gelirleri tahsilatı toplamı üzerinden ayrılan pay oranlarını karşılaştırmaktadır.\n\n5779 sayılı Kanun m. 2’nin 6360 sonrası yürürlükteki hâline göre (I) Büyükşehir belediyeleri dışındaki diğer belediyelere, (II) Büyükşehir ilçe belediyelerine ve (III) İl özel idarelerine (51 il) ayrılan pay oranları sırasıyla hangisidir?',
        [
          '%2,85 — %2,50 — %1,15',
          '%2,00 — %4,00 — %1,00',
          '%1,50 — %4,50 — %0,50',
          '%1,50 — %5,00 — %0,50',
          '%3,00 — %4,50 — %1,50'
        ],
        2,
        '6360 sayılı Kanunun 25. maddesi ile 5779 sayılı Kanun m. 2’de oranlar yeni büyükşehir yapısına göre değiştirilmiştir: Büyükşehir dışındaki diğer belediyelere **%1,50** (önceki %2,85), büyükşehir ilçe belediyelerine **%4,50** (önceki %2,50) ve il özel idarelerine **%0,50** (önceki %1,15) pay ayrılır (30 ilde İÖİ kalktığından %0,50 pay sadece 51 ile verilir).',
        '6360 s. K. m. 25; 5779 s. K. m. 2'
      ),
      q(
        15,
        2,
        'İleri',
        'Olay: (A) Büyükşehir Belediyesi sınırları içinde bir yıl boyunca toplam 100 milyar TL genel bütçe vergi geliri tahsil edilmiştir. (ÖTV I sayılı liste hariç matrah 100 milyar TL’dir.) Tüm büyükşehirlerin toplam havuzunda ise %40’lık dilimden 24 milyar TL toplanmış olup (A) ilinin nüfusu tüm BŞB nüfuslarının %5’ine, yüzölçümü ise tüm BŞB yüzölçümlerinin %10’una karşılık gelmektedir.\n\n5779 sayılı Kanun m. 2 ve m. 5 (6360 m. 25–26 ile değişik) uyarınca (A) Büyükşehir Belediyesinin bu tahsilattan **doğrudan** alacağı tutar ile **havuzdan** alacağı tutar toplamı kaç milyar TL’dir?',
        [
          'İl tahsilatının %6’sı olan 6 milyar TL’nin %60’ı (3,6 milyar TL) doğrudan (A)’ya aktarılır; %40’lık (2,4 milyar TL) kısım havuza gider. 24 milyar TL’lik tüm havuzun %70’i (16,8 milyar) nüfusa (%5 -> 0,84 milyar), %30’u (7,2 milyar) yüzölçümüne (%10 -> 0,72 milyar) göre dağıtılarak havuzdan 1,56 milyar TL gelir. Toplam = 3,6 + 1,56 = 5,16 milyar TL.',
          '6 milyar TL’nin tamamı doğrudan (A)’ya aktarılır, havuzdan pay almaz.',
          'Doğrudan %70 (4,2 milyar TL), havuzdan %30 dağıtılır.',
          'İl tahsilatının %4,50’si doğrudan (A)’ya, %1,50’si ilçe belediyelerine aktarılır.',
          'Havuzun tamamı (%100) eşit şekilde 30 büyükşehire bölünür.'
        ],
        0,
        '6360 m. 25–26 ile değişik 5779 m. 2 ve 5 uyarınca büyükşehir il sınırı içindeki vergi tahsilatının **%6**’sı büyükşehir belediye payıdır. Bunun **%60**’ı doğrudan o ilin BŞB’sine gönderilir (6 x 0,60 = 3,6 milyar). Kalan **%40** havuza alınır ve bu havuzun **%70’i nüfusa**, **%30’u yüzölçümüne** göre dağıtılır: (24 x 0,70 x %5 = 0,84) + (24 x 0,30 x %10 = 0,72) = 1,56 milyar; toplam 5,16 milyar TL.',
        '6360 s. K. m. 25–26; 5779 s. K. m. 2, 5'
      ),
      q(
        15,
        3,
        'İleri',
        'Olay: (M) Büyükşehir Belediyesi sınırları içindeki (K) ilçe belediyesine 5779 sayılı Kanunun %4,50’lik büyükşehir ilçe belediyeleri payından bir mali yılda toplam 300 milyon TL pay tahakkuk etmiştir.\n\n5779 sayılı Kanun m. 5 (6360 m. 26 ile değişik) uyarınca (K) ilçe belediyesine ayrılan bu 300 milyon TL’nin kesintisiz tamamı ilçeye mi gönderilir, yoksa büyükşehir belediyesine aktarım yapılır mı?',
        [
          'Tamamı kesintisiz (K) ilçe belediyesine gönderilir.',
          '%10’u büyükşehir belediyesine, %90’ı ilçe belediyesine aktarılır.',
          '%50’si büyükşehir belediyesine, %50’si ilçe belediyesine aktarılır.',
          '%20’si YİKOB’a, %80’i ilçe belediyesine gönderilir.',
          'Büyükşehir ilçe belediyeleri için ayrılan payın **%30’u** (90 milyon TL) ilgili **büyükşehir belediyesine**, kalan **%70’i** (210 milyon TL) ise (K) ilçe belediyesine aktarılır.'
        ],
        4,
        '5779 sayılı Kanun m. 5/3 (6360 m. 26 ile korunan ve düzenlenen sistem) uyarınca büyükşehir ilçe belediyeleri için ayrılan %4,50’lik paydan hesaplanan ilçe payının **%30’u büyükşehir belediyesine** aktarılır (böylece BŞB’nin ilçe dışı genel hizmet kapasitesi güçlendirilir), kalan **%70** ise ilçe belediyesinin hesabına geçer.',
        '6360 s. K. m. 26; 5779 s. K. m. 5'
      ),
      q(
        15,
        4,
        'İleri',
        'Olay: 5779 sayılı Kanunun 2. maddesi kapsamında genel bütçe vergi gelirleri tahsilatı toplamı üzerinden büyükşehir belediyelerine ve diğer mahalli idarelere pay hesaplanırken vergi matrahına hangi Özel Tüketim Vergisi (ÖTV) kaleminin dâhil edilip edilmeyeceği Maliye ve İller Bankası uzmanları arasında hesaplamaya konu olmuştur.\n\n5779 sayılı Kanun m. 2/3 uyarınca büyükşehir belediyelerinin %6’lık payının hesaplandığı genel bütçe vergi gelirleri tahsilatı matrahı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          '4760 sayılı ÖTV Kanunundaki tüm vergiler matrahtan tamamen çıkarılır.',
          '4760 sayılı Özel Tüketim Vergisi Kanununa ekli **(I) sayılı listede** yer alan mallardan (akaryakıt ve petrol ürünleri vb.) tahsil edilen ÖTV matraha **dâhil edilmez**; buna karşın diğer listelerdeki ÖTV tahsilatları matraha dâhildir.',
          'Yalnızca (I) sayılı listedeki akaryakıt ÖTV’si dâhil edilir, diğer ÖTV’ler hariç tutulur.',
          'ÖTV’nin yalnızca büyükşehir sınırlarındaki sanayi bölgelerinde tahsil edilen yarısı eklenir.',
          'Katma Değer Vergisi (KDV) matrahtan düşülür, ÖTV eklenir.'
        ],
        1,
        '5779 sayılı Kanun m. 2/3 hükmü gereğince mahalli idarelere ve büyükşehirlere ayrılan payların hesaplanmasında esas alınan genel bütçe vergi gelirleri tahsilatı toplamına, 4760 sayılı ÖTV Kanununa ekli **(I) sayılı listede yer alan mallardan tahsil edilen ÖTV hariç** diğer ÖTV tahsilatları dâhil edilir (aksi hâlde akaryakıt rafineri/ithalat merkezlerinin bulunduğu birkaç il haksız devasa pay alırdı).',
        '5779 s. K. m. 2/3'
      ),
      q(
        15,
        5,
        'Orta',
        '5779 sayılı Kanun m. 5 (6360 m. 26 ile değişik) uyarınca **büyükşehir ilçe belediyelerine** ayrılan %4,50’lik genel bütçe vergi gelirleri payının ilçeler arasında dağıtımında kullanılan iki kriter ve ağırlık oranları aşağıdakilerden hangisidir?',
        [
          '%80 nüfus — %20 gelişmişlik endeksi',
          '%70 nüfus — %30 yüzölçümü',
          '%50 nüfus — %50 yüzölçümü',
          '%90 nüfus — %10 yüzölçümü',
          '%60 nüfus — %40 köy ve mahalle sayısı'
        ],
        3,
        '6360 sayılı Kanunun 26. maddesi ile değiştirilen 5779 m. 5 uyarınca: Büyükşehir **ilçe belediyelerine** ayrılan %4,50’lik payın **%90’ı ilçelerin nüfusuna, %10’u ilçelerin yüzölçümüne** göre dağıtılır. (Diğer belediyelerde %80 nüfus + %20 gelişmişlik endeksi; BŞB %40’lık havuzunda ise %70 nüfus + %30 yüzölçümü kullanılır.)',
        '6360 s. K. m. 26; 5779 s. K. m. 5'
      ),
      q(
        15,
        6,
        'İleri',
        'Olay: Büyükşehir statüsünde olmayan bir ilde bulunan ve nüfusu 4.200 olan (P) ilçe belediyesi ile nüfusu 7.800 olan (R) ilçe belediyesi, 5779 sayılı Kanunun 6. maddesinde düzenlenen **denkleştirme ödeneğinden** yararlanmak üzere durumu incelemektedir.\n\n5779 sayılı Kanun m. 6 uyarınca denkleştirme ödeneğinin toplam kaynağı ve bu iki belediyenin yararlanacağı oran dilimleri hakkında hangisi doğrudur?',
        [
          'Genel bütçe vergi gelirleri tahsilatı toplamının **binde biri (‰1)** Maliye bütçesine denkleştirme ödeneği olarak konulur; bu ödeneğin **%60’ı** nüfusu 5.000’e kadar olan (P) grubundaki belediyelere, **%40’ı** ise nüfusu 5.001–10.000 arası olan (R) grubundaki belediyelere **eşit olarak** dağıtılır.',
          'Denkleştirme ödeneği vergi gelirlerinin %1’idir ve tamamı nüfusu 10.000’in altındaki köylere verilir.',
          'Yalnızca nüfusu 2.000’in altındaki belediyeler yararlanır.',
          'Ödenek sadece büyükşehir ilçe belediyelerine nüfus oranında dağıtılır.',
          'Ödenek miktarı YİKOB tarafından toplanan bağışlardan oluşur.'
        ],
        1,
        '5779 sayılı Kanun m. 6 uyarınca kesinleşmiş en son genel bütçe vergi gelirleri tahsilatı toplamının **binde biri** Hazine ve Maliye Bakanlığı bütçesine denkleştirme ödeneği olarak konulur. Bu ödeneğin **%60’ı nüfusu 5.000’e kadar**, **%40’ı nüfusu 5.001–10.000 arasında** olan belediyelere Mart ve Temmuz aylarında iki eşit taksitte dağıtılır.',
        '5779 s. K. m. 6; 6360 s. K. m. 27'
      ),
      q(
        15,
        7,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 26 ile değişik 5779 sayılı Kanun m. 5/4 uyarınca **51 ilde** varlığını sürdüren il özel idarelerine genel bütçe vergi gelirlerinden ayrılan %0,50’lik payın dağıtımında birden fazla sosyo-ekonomik ve coğrafi ölçüt kullanılmaktadır. Bir il özel idaresi mali hizmetler müdürü bu katsayıları sıralamaktadır.\n\n5779 sayılı Kanun m. 5/4’e göre il özel idarelerine (%0,50) pay dağıtımında kullanılan ölçütlerin **doğru** oranları aşağıdakilerden hangisidir?',
        [
          '%70 nüfus, %30 yüzölçümü',
          '%80 nüfus, %20 gelişmişlik endeksi',
          '%40 nüfus, %30 yüzölçümü, %30 kırsal alan nüfusu',
          '%50 nüfus, %10 yüzölçümü, %10 köy sayısı, %15 kırsal alan nüfusu ve %15 gelişmişlik endeksi',
          '%60 nüfus, %20 köy sayısı, %20 ilçe sayısı'
        ],
        3,
        '5779 sayılı Kanun m. 5/4 uyarınca il özel idarelerine ayrılan %0,50’lik payın dağıtım kriterleri şöyledir: **%50 nüfus**, **%10 yüzölçümü**, **%10 köy sayısı**, **%15 kırsal alan nüfusu** ve **%15 illerin gelişmişlik endeksi** (toplam %100).',
        '5779 s. K. m. 5/4; 6360 s. K. m. 26'
      ),
      q(
        15,
        8,
        'İleri',
        'Olay: (B) ilçe belediyesinin İller Bankasına ve Hazineye olan vadesi geçmiş kredileri ile SGK/vergi borçları nedeniyle 5779 sayılı Kanun m. 7 kapsamında aylık vergi payından kesinti yapılmaktadır. Belediye yönetimi, İller Bankasının bu ay paylarının %65’ini borçlara mahsuben kestiğini ve personel maaşı ödeyemediğini belirterek itiraz etmiştir.\n\n5779 sayılı Kanun m. 7 uyarınca (ve ilgili Cumhurbaşkanı kararı sınırları dâhilinde) belediye paylarından borçlara mahsuben yapılacak aylık kesintilerin genel kanuni üst sınırı nedir?',
        [
          '5779 m. 7 uyarınca il özel idareleri ve belediyelere ayrılan paylardan borçlarına karşılık yapılacak kesintilerin aylık toplamı, genel kural olarak **aylık pay tutarının %40’ını geçemez** (%40 sınırı aşılmışsa belediyenin itirazı haklıdır).',
          'Kesintilerde hiçbir üst sınır yoktur; borç bitene kadar payın %100’ü kesilebilir.',
          'Aylık kesinti üst sınırı en fazla %10’dur.',
          'Yalnızca büyükşehir belediyelerinde %25 sınırı vardır, ilçelerde sınır yoktur.',
          'Kesinti oranı belediye meclisinin onayına bağlıdır.'
        ],
        0,
        '5779 sayılı Kanun m. 7 hükmü gereğince il özel idareleri ve belediyelerin borçları (İller Bankası, Hazine, SGK, vergi vb.) sebebiyle aylık vergi paylarından yapılacak toplam kesinti tutarı **%40’ını geçemez** (kanunla getirilen geçici veya afet kesinti düzenlemeleri/Cumhurbaşkanı istisna yetkisi hariç genel kanuni üst sınır %40’tır).',
        '5779 s. K. m. 7'
      ),
      q(
        15,
        9,
        'İleri',
        'Olay: 6360 sayılı Kanunla birlikte büyükşehir ilçe belediyelerine ayrılan payın %30’unun büyükşehir belediyesine aktarılmasının yanı sıra, büyükşehir il sınırları içinde yeni bir **bütçe transferi / ilçe yatırımı** mekanizması da tartışılmıştır. Öte yandan, 5779 m. 2/2’deki **büyükşehir olmayan diğer belediyelerin (%1,50)** paylarının dağıtımında nüfus dışındaki ikinci kriterin ne olduğu sorulmaktadır.\n\n5779 sayılı Kanun m. 5/1 uyarınca büyükşehir dışındaki diğer belediyelere (%1,50) payların dağıtımında **%80 nüfus** dışında kalan **%20’lik pay** neye göre dağıtılır?',
        [
          'Yüzölçümüne göre',
          'Köy ve mahalle sayısına göre',
          'Belediyenin tahsil ettiği emlak vergisi tutarına göre',
          'İlçenin yüzölçümü ile belediye personel sayısına göre',
          'İllerin/ilçelerin **gelişmişlik endeksine** göre (belediyeler gelişmişlik endeksine göre beş gruba ayrılarak dağıtılır)'
        ],
        4,
        '5779 sayılı Kanun m. 5/1’e göre büyükşehir dışındaki diğer belediyelere ayrılan %1,50’lik payın **%80’i belediyelerin nüfusuna**, **%20’si ise gelişmişlik endeksine** göre dağıtılır (bu kapsamda az gelişmiş belediyelere daha yüksek ağırlıkla pay düşer).',
        '5779 s. K. m. 5/1'
      ),
      q(
        15,
        10,
        'İleri',
        'Olay: 6360 sayılı Kanunun **Geçici 1. maddesi** ile 5779 sayılı Kanunun **Geçici 4. maddesi** çerçevesinde, 6360 ile yeni büyükşehir belediyesine dönüşen 14 ilin ve 51 ilde beldesi kapatılan ilçelerin mali uyum sürecinde İller Bankası sermaye payları ile belediyelere ait önceki vergi payı hesaplarında yaşanabilecek ani düşüşler ele alınmıştır.\n\n6360 sayılı Kanun Geçici m. 1 ve İller Bankası ilişkileri bakımından aşağıdakilerden hangisi doğrudur?',
        [
          'Köyden mahalleye dönüşen yerlerde İller Bankasının kredi alacakları kanunla tamamen silinmiştir.',
          '6360 ile yeni büyükşehir olan illerde İller Bankası üyeliği sona erdirilmiştir.',
          'İl özel idarelerinin ve tüzel kişiliği kaldırılan belediyelerin İller Bankasına olan ortaklık payları/kredileri Devir, Tasfiye ve Paylaştırma Komisyonu kararları çerçevesinde ilgili büyükşehir, ilçe belediyesi veya SKİ’ye devredilmiştir (5779 m. 4 gereği büyükşehirlerde İÖİ kaldırıldığı için BŞB ve yeni ilçeler İller Bankası ortağı olarak devam etmiştir).',
          'Tüzel kişiliği kaldırılan beldelerin İller Bankası kredileri eski belde başkanına rücu edilir.',
          '6360 ile İller Bankasına ödenen ortaklık payı %10’a çıkarılmıştır.'
        ],
        2,
        '6360 sayılı Kanun Geçici m. 1 uyarınca tüzel kişiliği kaldırılan il özel idareleri ve belediyelerin İller Bankasındaki ortaklık payları, kredi borçları ve hakları komisyon kararıyla ilgili büyükşehir belediyesine, SKİ’ye veya ilçe belediyesine devredilmiştir. Ayrıca 5779 m. 4 ve 6107 s. Kanun kapsamında belediyeler İller Bankası ortağı olmaya devam eder.',
        '6360 s. K. Geçici m. 1; 6107 s. K.'
      ),
      q(
        15,
        11,
        'İleri',
        'Olay: Bir büyükşehir ilinin toplam nüfusu 1.200.000 iken yüzölçümü 12.000 km²’dir. Bu ilde büyükşehir sınırları il mülki sınırına genişletildikten sonra (I) BŞB’nin doğrudan il tahsilatından aldığı %6’lık payın %60’ının yanı sıra, (II) tüm BŞB’lerin %40’lık havuzundan hem nüfus (%70) hem yüzölçümü (%30) payı aldığı görülmektedir.\n\n6360 sayılı Kanun m. 26 ile 5779 sayılı Kanunun havuz dağıtımına **"yüzölçümü (%30)"** kriterinin eklenmesinin temel kamu maliyesi gerekçesi nedir?',
        [
          'Yalnızca sahil şeridi bulunan illeri ödüllendirmek',
          'Nüfusu az olan sanayi illerinin gelirlerini artırmak',
          'Büyükşehir ilçe belediyelerinin bütçelerini sıfırlamak',
          'Havuzdaki parayı YİKOB’a aktarmak',
          'İl mülki sınırına yayılan büyükşehirlerde coğrafi alanı çok geniş ancak kırsal nüfusu seyrek olan illerin (ör. Konya, Erzurum, Van, Şanlıurfa, Muğla vb.) yol, içme suyu ve altyapı maliyetlerindeki mekânsal yükü dengelemek'
        ],
        4,
        '6360 m. 26 ile 5779 m. 5’teki BŞB %40’lık havuz dağıtımına ilk kez **%30 yüzölçümü** ölçütü eklenmiştir (önceki sistemde %40 havuzun tamamı nüfusa göre veya farklı katsayılarla dağıtılıyordu). İl mülki sınırına geçilmesiyle yüzölçümü çok geniş ancak nüfusu nispeten düşük illerin kırsal yol ve altyapı hizmet maliyetlerinin dengelenmesi amaçlanmıştır.',
        '6360 s. K. m. 26; 5779 s. K. m. 5'
      ),
      q(
        15,
        12,
        'İleri',
        'Olay: Büyükşehir statüsündeki (X) ilinde büyükşehir ilçe belediyesi olan (A) ve (B) ilçelerinin verileri şöyledir:\n- (A) İlçesi: Nüfus 400.000, Yüzölçümü 200 km²\n- (B) İlçesi: Nüfus 40.000, Yüzölçümü 3.800 km²\n\n5779 sayılı Kanun m. 5 uyarınca **ilçe belediyelerine** ayrılan %4,50’lik genel bütçe vergi payının ilçeler arasındaki dağıtımında bu iki ilçenin alacağı paylar bakımından hangisi doğrudur?',
        [
          '(A) ve (B) ilçeleri aynı ilde oldukları için eşit miktarda pay alırlar.',
          'İlçe paylarının dağıtımında yüzölçümü hiç dikkate alınmaz, %100 nüfusa bakılır.',
          'İlçe payının %90’ı nüfusa, %10’u yüzölçümüne göre dağıtıldığı için (A) ilçesi yüksek nüfus ağırlığından (%90) büyük pay alırken, yüzölçümü çok geniş kırsal (B) ilçesi de %10’luk yüzölçümü diliminden ilave mali destek alır (ve her ikisinden de %30 kesinti BŞB’ye gider).',
          '(B) ilçesi yüzölçümü büyük olduğu için (A) ilçesinden daha fazla toplam pay alır.',
          'Yalnızca nüfusu 100.000’in üzerindeki ilçeler bu paydan yararlanır.'
        ],
        2,
        '5779 m. 5 uyarınca büyükşehir ilçe belediyelerine ayrılan %4,50 payın dağıtımında **%90 nüfus + %10 yüzölçümü** esas alınır ve hesaplanan bu payın **%30’u** BŞB’ye aktarılır. Dolayısıyla nüfus yoğun ilçeler nüfustan yüksek pay alırken, kırsal ve geniş yüzölçümlü ilçeler %10 yüzölçümü payıyla desteklenir.',
        '5779 s. K. m. 5; 6360 s. K. m. 26'
      ),
      q(
        15,
        13,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girdiği ilk yıl, büyükşehir olmayan 51 ilde il özel idarelerinin aldığı %0,50’lik pay dışında köylerin yerel hizmetlerini desteklemek amacıyla 5355 sayılı Kanun kapsamındaki Köylere Hizmet Götürme Birliklerine (KÖYDES) ve il özel idarelerine bütçe aktarımları sürmüştür. Öte yandan, 30 büyükşehir ilinde köyler kaldırıldığı için buralarda KÖYDES ve Köylere Hizmet Götürme Birliklerinin mali/kurumsal akıbeti gündeme gelmiştir.\n\n6360 sayılı Kanun Geçici m. 1 uyarınca **30 büyükşehir ilindeki Köylere Hizmet Götürme Birlikleri** ile bu birliklerin varlıkları hakkında ne işlem yapılmıştır?',
        [
          'Büyükşehirlerde de Köylere Hizmet Götürme Birlikleri aynen korunmuştur.',
          '30 büyükşehir ilinde köyler mahalleye dönüştürüldüğü için Köylere Hizmet Götürme Birliklerinin tüzel kişilikleri **kaldırılmış** (Geçici m. 1/1–20), bu birliklerin taşınır, taşınmaz, araç, personel, hak ve borçları Devir Komisyonu kararıyla büyükşehir belediyesine, ilçe belediyelerine veya ilgili kurumlara/YİKOB’a devredilmiştir.',
          'Birlikler tüzel kişiliğini koruyarak yalnızca mahalle muhtarlarını üye almıştır.',
          'Tüm birlik malları doğrudan Ziraat Odalarına devredilmiştir.',
          'Birliklerin malvarlığı 51 ildeki il özel idarelerine dağıtılmıştır.'
        ],
        1,
        '6360 sayılı Kanun Geçici m. 1 uyarınca büyükşehir kurulan (ve sınırları il mülki sınırı yapılan) 30 ilde köy tüzel kişilikleri sona erdiği için 5355 m. 18 uyarınca kurulmuş olan **Köylere Hizmet Götürme Birlikleri de kaldırılmış**, hak, alacak, borç, araç ve personelleri Devir, Tasfiye ve Paylaştırma Komisyonu kararıyla büyükşehir/ilçe belediyelerine veya kamu kurumlarına (YİKOB dâhil) devredilmiştir.',
        '6360 s. K. Geçici m. 1; 5355 s. K. m. 18'
      ),
      q(
        15,
        14,
        'İleri',
        'Olay: (Z) Büyükşehir Belediyesi sınırları içinde tahsil edilen genel bütçe vergi gelirlerinin içinde **doğrudan belediyenin kendi tahsil ettiği emlak vergisi, ilan-reklam vergisi ve çevre temizlik vergisi** gibi öz gelirler de bulunmaktadır. Bir mali müşavir, 5779 m. 2’deki %6’lık BŞB payının hesabında belediyenin kendi öz gelirlerinin de "genel bütçe vergi gelirleri" toplamına eklenip eklenmediğini sormaktadır.\n\n5779 sayılı Kanun m. 2 uyarınca **%6’lık BŞB payının matrahı** aşağıdakilerden hangisidir?',
        [
          'Yalnızca Hazine ve Maliye Bakanlığı vergi daireleri (ve gümrük idareleri) tarafından tahsil edilen **genel bütçe vergi gelirleri** toplamıdır (4760 ÖTV (I) sayılı liste hariç); belediyelerin kendi tahsil ettiği emlak vergisi gibi 2464/1319 sayılı Kanun öz gelirleri genel bütçe vergi geliri değildir ve matraha girmez.',
          'Belediyelerin topladığı emlak vergisi ile su faturaları da dâhildir.',
          'Yalnızca kurumlar vergisi ve KDV esas alınır, gelir vergisi hariçtir.',
          'YİKOB’un topladığı maden payları matraha eklenir.',
          'Sadece ithalatta alınan gümrük vergileri üzerinden %6 hesaplanır.'
        ],
        0,
        '5779 sayılı Kanun m. 2’ye göre %6’lık büyükşehir payı yalnızca merkezi idarece (Hazine adına) tahsil edilen **genel bütçe vergi gelirleri** tahsilatı (gelir, kurumlar, KDV, ÖTV II-III-IV vb.) üzerinden hesaplanır. Belediyelerin kendilerinin tahsil ettiği emlak vergisi ve 2464 sayılı Kanun harç/vergileri yerel öz gelirdir, genel bütçe vergi geliri sayılmaz.',
        '5779 s. K. m. 2'
      ),
      q(
        15,
        15,
        'İleri',
        'Olay: 6360 sayılı Kanun ile 2863 sayılı Kültür ve Tabiat Varlıklarını Koruma Kanununun 12. maddesinde düzenlenen **"Taşınmaz Kültür Varlıklarının Korunmasına Katkı Payı"**nın (%10 emlak vergisi ek tahsilatı) büyükşehirlerde hangi hesaba yatırılacağı değiştirilmiştir.\n\n6360 sayılı Kanun m. 28–33 çerçevesinde ilçe belediyelerinin tahsil ettiği **%10 oranındaki kültür varlıkları katkı payı**, 30 büyükşehir ilinde hangi kurumun hesabına yatırılır?',
        [
          'Doğrudan büyükşehir belediyesinin genel bütçe hesabına',
          'Kültür ve Turizm Bakanlığı merkez hesabına',
          'İller Bankası denkleştirme fonuna',
          'İl özel idaresinin kaldırıldığı 30 büyükşehir ilinde **Valilikler (YİKOB) bünyesinde açılan özel hesaba** (51 ilde ise il özel idaresine) yatırılır.',
          'İlçe belediyesinin kendi kültür müdürlüğü hesabına'
        ],
        3,
        '2863 sayılı Kanun m. 12’ye göre emlak vergisinin %10’u oranında tahsil edilen Taşınmaz Kültür Varlıklarının Korunmasına Katkı Payı, 6360 sayılı Kanun sonrası 51 ilde il özel idarelerine, il özel idaresinin kaldırıldığı **30 büyükşehir ilinde ise Valilik (YİKOB) nezdinde açılan özel hesaba** aktarılır ve vali gözetiminde koruma projelerine tahsis edilir.',
        '6360 s. K. m. 28–34; 2863 s. K. m. 12'
      ),
      q(
        15,
        16,
        'İleri',
        'Olay: (K) Büyükşehir Belediyesi, 5779 sayılı Kanun gereği her ay İller Bankası üzerinden aldığı genel bütçe vergi gelirleri payının yanı sıra, kendi sınırları içindeki bazı altyapı projeleri için yurt dışından proje kredisi kullanmak istemektedir. Ancak belediyenin toplam borç stoku son yıl kesinleşmiş bütçe gelirlerinin 1,6 katına ulaşmıştır.\n\n5393 sayılı Kanun m. 68 (ve büyükşehirler için 1,5 katı sınırı) uyarınca büyükşehir belediyelerinin iç ve dış borçlanma limiti hakkında hangisi doğrudur?',
        [
          '5393 m. 68/d uyarınca büyükşehir belediyeleri için toplam borç stoku sınırı en son kesinleşmiş bütçe gelirlerinin yeniden değerleme oranıyla artırılan tutarının **bir buçuk katını (1,5 katını)** aşamaz (diğer belediyelerde bu sınır 1 kattır); 1,6 katı aştığı için 6360/5393 kapsamındaki istisnai yatırım borçlanması veya Bakanlık/Cumhurbaşkanı onayı olmaksızın ilave borçlanma yapılamaz.',
          'Büyükşehir belediyelerinde hiçbir borç stoku üst sınırı yoktur.',
          'Büyükşehir belediyeleri en fazla kesinleşmiş gelirlerinin yarısı (%50) kadar borçlanabilir.',
          'İlçe belediyeleri 3 kat, büyükşehir belediyeleri 1 kat borçlanabilir.',
          'Yurt dışı kredi kullanma yetkisi tamamen YİKOB’a aittir.'
        ],
        0,
        '5393 sayılı Belediye Kanunu m. 68/1-d (ve 5216 m. 28 atfı) uyarınca belediyenin ve bağlı kuruluşlarının faiz dâhil iç ve dış borç stok tutarı, en son kesinleşmiş bütçe gelirlerinin VUK yeniden değerleme oranıyla artırılan miktarını geçemez; **büyükşehir belediyeleri için bu oran bir buçuk (1,5) katı** olarak uygulanır (ileri teknoloji/büyük altyapı yatırımlarında Cumhurbaşkanı onayı istisnası saklıdır).',
        '5393 s. K. m. 68; 5216 s. K. m. 28'
      ),
      q(
        15,
        17,
        'Orta',
        '5779 sayılı Kanun m. 2 (6360 m. 25 ile değişik) uyarınca, büyükşehir belediyelerinin bulunduğu illerde genel bütçe vergi gelirleri tahsilatı toplamı üzerinden büyükşehir belediyelerine ayrılan **%6**’lık payın, tahsil edildiği ilin büyükşehir belediyesine doğrudan aktarılan oranı ile havuzda toplanan oranı sırasıyla nedir?',
        [
          '%50 doğrudan — %50 havuz',
          '%70 doğrudan — %30 havuz',
          '%80 doğrudan — %20 havuz',
          '%40 doğrudan — %60 havuz',
          '%60 doğrudan — %40 havuz (havuzun da %70’i nüfusa, %30’u yüzölçümüne göre dağıtılır)'
        ],
        4,
        '5779 sayılı Kanunun 5. maddesinin 2. fıkrası (6360 m. 26 ile değişik) uyarınca büyükşehir belediyelerine ayrılan %6’lık payın **%60’ı doğrudan** tahsilatın yapıldığı ilin büyükşehir belediyesine aktarılır; kalan **%40’ı ise havuzda** toplanarak %70’i nüfusa, %30’u yüzölçümüne göre bütün büyükşehirlere dağıtılır.',
        '6360 s. K. m. 25–26; 5779 s. K. m. 2, 5'
      ),
      q(
        15,
        18,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 25–26 sonrasında toplam genel bütçe vergi gelirlerinden yerel yönetimlere ayrılan **oransal payların toplamı** incelenmektedir:\n- Büyükşehir dışındaki belediyeler: %1,50\n- Büyükşehir ilçe belediyeleri: %4,50\n- İl özel idareleri: %0,50\n\n5779 sayılı Kanun m. 2 uyarınca **büyükşehir belediyelerinin %6’lık il tahsilatı payı hariç**, doğrudan genel bütçe vergi gelirleri havuzundan bu üç yerel yönetim türüne ayrılan oranların toplamı yüzde kaçtır ve kesirlerin/aktarımların yönetimi hangi iki kurum tarafından yürütülür?',
        [
          'Toplam %5,50 — Hazine ve Maliye Bakanlığı ile Sayıştay',
          'Toplam %7,00 — Merkez Bankası ile İçişleri Bakanlığı',
          'Toplam %6,50 (%1,50 + %4,50 + %0,50) — Hazine ve Maliye Bakanlığı (il özel idareleri payını ve büyükşehir %6’yı doğrudan/hesapla) ile **İller Bankası** (belediyeler ve ilçe paylarını dağıtan aracı banka) tarafından aktarılır.',
          'Toplam %8,00 — YİKOB tarafından dağıtılır.',
          'Toplam %6,00 — Ziraat Bankası tarafından aktarılır.'
        ],
        2,
        '5779 sayılı Kanun m. 2 ve m. 5 uyarınca genel bütçe vergi gelirlerinden %1,50 + %4,50 + %0,50 = toplam **%6,50** pay ayrılır (ayrıca büyükşehir illerindeki tahsilatın %6’sı da büyükşehirlere verilir). 5779 m. 5 gereğince belediyelere ayrılan paylar **İller Bankası** aracılığıyla, il özel idarelerine ve büyükşehirlere (Hazine/İller Bankası hesapları üzerinden) ilgili bakanlık/banka koordinasyonuyla aktarılır.',
        '5779 s. K. m. 2, 5; 6360 s. K. m. 25–26'
      ),
      q(
        15,
        19,
        'İleri',
        'Olay: (T) ili 6360 sayılı Kanunla büyükşehir olmadan önce il özel idaresine sahipti ve 5779 m. 2’den %1,15 (6360 sonrası %0,50) oranında pay almaktaydı. Büyükşehire geçildikten sonra kurulan **YİKOB**, il özel idaresinin eski 5779 sayılı Kanun vergi payını kendisinin almaya devam edeceğini ileri sürmüştür.\n\n5779 sayılı Kanun ve 6360 sayılı Kanun m. 25–34 çerçevesinde YİKOB’un 5779 kapsamındaki genel bütçe vergi payı alıp almadığı hakkında hangisi doğrudur?',
        [
          'YİKOB, kaldırılan il özel idaresinin %0,50 payını otomatik olarak alır.',
          'YİKOB, ilçe belediyelerinin payından %10 kesinti alır.',
          'YİKOB her ay büyükşehir belediyesinin %6’lık payının yarısını alır.',
          'YİKOB bir yerel yönetim birimi olmadığı için 5779 sayılı Kanun kapsamında genel bütçe vergi gelirlerinden il özel idarelerine ayrılan **%0,50’lik yerel yönetim payından pay alamaz**; YİKOB’un giderleri ve yatırımları merkezi idare bütçelerinden/bakanlıklardan aktarılan ödenekler ile özel kanuni gelirlerden (2863 katkı payı, 5686/3213 ruhsat payları vb.) karşılanır.',
          'YİKOB için %1,00 oranında ayrı bir vergi payı ihdas edilmiştir.'
        ],
        3,
        '5779 sayılı Kanun yalnız Anayasa m. 127 kapsamındaki mahalli idarelere (belediye, BŞB, 51 ildeki İÖİ) pay öngörür. YİKOB tüzel kişiliği bulunmayan bir merkezi idare taşra birimi olduğundan 5779’dan %0,50 İÖİ payı almaz; kaynağı merkezi bütçeden aktarılan ödenekler ve özel mevzuat paylarıdır.',
        '6360 s. K. m. 25, 34; 5779 s. K. m. 2'
      ),
      q(
        15,
        20,
        'Orta',
        'Olay: 5779 sayılı Kanun m. 5 uyarınca nüfus verilerinin esas alınacağı tarih incelenmektedir. Bir büyükşehir ilçe belediyesinin nüfusu yılın Temmuz ayında mevsimlik tarım işçileri ve yazlıkçılar nedeniyle iki katına çıkmaktadır.\n\n5779 sayılı Kanunun 5. maddesi kapsamında genel bütçe vergi paylarının dağıtımında esas alınan **nüfus** ve **yüzölçümü** verisi hangi resmî kaynağa dayanır?',
        [
          'Belediye başkanlığının kendi beyan ettiği yazlık nüfus tahmini',
          'Her yılın Aralık ayı sonu itibarıyla **Türkiye İstatistik Kurumu (TÜİK)** tarafından açıklanan en son Adrese Dayalı Nüfus Kayıt Sistemi (ADNKS) nüfus verileri ile Harita Genel Müdürlüğünce belirlenen yüzölçümü verileri',
          'İlçe seçim kurulu seçmen sayısının iki katı',
          'Valilik tarafından yapılan yerel nüfus sayımı',
          'Elektrik ve su abone sayıları üzerinden yapılan hesaplama'
        ],
        1,
        '5779 sayılı Kanun m. 5 uyarınca pay dağıtımında dikkate alınan nüfus verileri **Türkiye İstatistik Kurumunca (TÜİK)** en son bildirilen resmî nüfus (ADNKS) verileri olup mevsimlik veya yazlık geçici nüfus artışları esas alınmaz; yüzölçümü verileri ise resmî harita/kadastro verilerine dayanır.',
        '5779 s. K. m. 5'
      )
    ]
  },
  {
    id: 'kanun-6360-test-16',
    testNumber: 16,
    title: 'Test 16 · Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB)',
    articleRange: 'm. 28–34 & 3152 m. 28/A (1 no.lu CBK)',
    focusSummary:
      'YİKOB’un 30 büyükşehir ilinde kurulması, ayrı kamu tüzel kişiliğinin bulunmaması ve valiye bağlılığı, merkezi idare yatırımlarını izleme ve koordinasyonu, 112 Acil Çağrı Merkezi, 2863 kültür varlıkları katkı payı ve 5686/3213 maden-jeotermal görevleri, ihale ve bütçe yapısı ile idari yargıda husumet.',
    durationMinutes: 25,
    questions: [
      q(
        16,
        1,
        'İleri',
        'Olay: 6360 sayılı Kanunun 34. maddesi ile (3152 sayılı Kanuna eklenen 28/A maddesi, günümüzde 1 no.lu CBK ile uyarlanan hükümler) büyükşehir belediyelerinin bulunduğu 30 ilde Valilikler bünyesinde **Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB)** kurulmuştur. Bir hukuk öğrencisi YİKOB’un Anayasa m. 127’deki il özel idaresinin yerini alan yeni bir mahalli idare olduğunu iddia etmektedir.\n\nYİKOB’un hukuki statüsü ve tüzel kişiliği hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'YİKOB, il özel idarelerinin yerine kurulmuş ayrı kamu tüzel kişiliğine ve seçilmiş meclise sahip bir yerel yönetim birimidir.',
          'YİKOB, **ayrı bir kamu tüzel kişiliği bulunmayan**, valiye bağlı ve merkezi idarenin taşra teşkilatı içinde (özel/genel bütçe ve ihale yetkileriyle donatılmış) faaliyet gösteren bir koordinasyon ve yürütme birimidir; mahalli idare değildir.',
          'YİKOB büyükşehir belediyesine bağlı bir genel müdürlüktür.',
          'YİKOB 81 ilin tamamında kurulmuş özerk bir kalkınma ajansıdır.',
          'YİKOB, İçişleri Bakanlığından bağımsız özel hukuk tüzel kişisidir.'
        ],
        1,
        '6360 m. 34 ve 3152 m. 28/A (1 no.lu CBK) uyarınca YİKOB yalnızca 30 büyükşehir belediyesi bulunan illerde kurulan, **ayrı kamu tüzel kişiliği olmayan**, başında **valinin** (ve görevlendirdiği vali yardımcısının) bulunduğu bir **merkezi idare taşra birimidir**. Anayasa m. 127 anlamında seçilmiş organlı bir mahalli idare değildir.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A; Anayasa m. 127'
      ),
      q(
        16,
        2,
        'İleri',
        'Olay: (A) Büyükşehir İlindeki YİKOB tarafından yapılan bir okul inşaatı ihalesi sırasında sözleşmenin feshi nedeniyle yüklenici firma idari yargıda dava açmak istemektedir. Firma dilekçesinde davalı olarak doğrudan "YİKOB Tüzel Kişiliği"ni göstermiştir.\n\nYİKOB’un ayrı tüzel kişiliğinin bulunmaması nedeniyle idari yargıdaki taraf (husumet) ehliyeti hakkında hangisi doğrudur?',
        [
          'YİKOB ayrı bir kamu tüzel kişisi olduğu için doğrudan kendi adına dava açabilir ve kendisine karşı dava açılabilir.',
          'YİKOB davalarında davalı her zaman büyükşehir belediye başkanlığıdır.',
          'YİKOB davalarına yalnızca Sayıştay bakar.',
          'YİKOB’un ayrı bir kamu tüzel kişiliği bulunmadığından işlem ve sözleşmelerinden doğan davalarda devlet tüzel kişiliği adına **Valilik (İçişleri Bakanlığı / ilgili Valilik)** husumet yöneltilecek idari merci olarak kabul edilir (2577 s. İYUK m. 15/1-c gereği hasım düzeltilir).',
          'YİKOB aleyhine hiçbir şekilde dava açılamaz.'
        ],
        3,
        'Danıştay içtihatları ve İYUK uyarınca YİKOB’un ayrı bir kamu tüzel kişiliği yoktur; devlet tüzel kişiliği içinde yer alan valilik makamı bünyesinde bir birimdir. Bu nedenle YİKOB işlemlerine karşı açılan davalarda husumet İçişleri Bakanlığı / ilgili Valiliğe (Devlet tüzel kişiliğine) yöneltilir; yanlış hasım gösterilse bile İYUK m. 15/1-c uyarınca mahkemece gerçek hasma tebliğ edilir.',
        '6360 s. K. m. 34; 2577 s. İYUK m. 15'
      ),
      q(
        16,
        3,
        'İleri',
        'Olay: Büyükşehir belediyesi bulunan (D) ilinde merkezi idare kuruluşlarının il düzeyindeki yatırımlarının yürütülmesi sürecinde üç hizmet ön plana çıkmıştır:\n(I) 112 Acil Çağrı Merkezi hizmetlerinin tek çatı altında koordine edilmesi ve yürütülmesi,\n(II) İldeki genel bütçe kapsamındaki kamu kurumlarının inşaat ve bakım işlerinin merkezi idare ödenekleriyle ihale edilmesi,\n(III) Büyükşehir içindeki semt pazarlarının denetlenmesi ve zabıta cezalarının kesilmesi.\n\n6360 m. 34 / 3152 m. 28/A uyarınca bu görevlerden hangileri YİKOB’un görev alanında yer alır?',
        [
          'I ve II',
          'Yalnız I',
          'II ve III',
          'I ve III',
          'I, II ve III'
        ],
        0,
        '6360 m. 34 (3152 m. 28/A) uyarınca **112 Acil Çağrı Merkezlerini yürütmek** (I) ve bakanlıklar/merkezi idarelerce aktarılan ödeneklerle ildeki kamu kurumlarının bina, tesis, okul, hastane, emniyet gibi **yapım, bakım ve onarım işlerini ihale edip koordine etmek** (II) YİKOB’un temel görevleridir. Semt pazarı ve belediye zabıtası ise (III) münhasıran belediyelerin görevidir.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A'
      ),
      q(
        16,
        4,
        'İleri',
        'Olay: (B) ilinde YİKOB, Milli Eğitim Bakanlığı tarafından ildeki üç lisenin güçlendirme ve onarım işleri için gönderilen 80 milyon TL’lik ödeneği kullanmak üzere ihaleye çıkacaktır. Bu ihale sürecinde YİKOB’un tabi olduğu ihale mevzuatı ve harcama yetkilisi sorulmaktadır.\n\n6360 m. 34 ve 3152 m. 28/A (ile 4734 ve 5018 sayılı Kanunlar) uyarınca YİKOB’un ihale ve harcama yetkisi nasıldır?',
        [
          'YİKOB tüzel kişiliği olmadığı için ihale yapamaz; ihale mutlaka büyükşehir belediyesince yapılır.',
          'YİKOB ihale yaparken 4734 sayılı Kamu İhale Kanununa tabi değildir.',
          'Harcama yetkilisi büyükşehir belediye meclisi başkanıdır.',
          'Yalnızca kaymakamlıklar ihale yapabilir, YİKOB yalnız kağıt üzerinde denetler.',
          'YİKOB **4734 sayılı Kamu İhale Kanunu** ve 4735 sayılı Kanun hükümlerine tabi olarak kendi adına (valilik bünyesinde) yapım, mal ve hizmet alımı ihaleleri gerçekleştirebilir; üst yöneticisi **Vali**, harcama yetkilisi ise vali veya görevlendirdiği YİKOB Başkanı/müdürlerdir.'
        ],
        4,
        '6360 m. 34 ve 3152 m. 28/A uyarınca YİKOB’un merkezi idare adına aldığı ödeneklerle okul, emniyet, sağlık vb. yatırımları bizzat yapma, yaptırma ve ihale etme yetkisi vardır. YİKOB bu alımlarda **4734 sayılı Kamu İhale Kanununa** tabidir ve en üst yöneticisi il **Valisidir**.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A; 4734 s. K.'
      ),
      q(
        16,
        5,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesinin ardından bazı illerde YİKOB’ların büyükşehir belediyelerinin çalışmaları üzerinde bir "vesayet veya yerindelik denetimi" organı gibi davranıp davranamayacağı tartışılmıştır. Örneğin, (K) ili YİKOB Başkanı, büyükşehir belediyesinin metro ihalesini "kaynakların verimsiz kullanıldığı" gerekçesiyle durdurmak istemiştir.\n\n6360 m. 34 / 3152 m. 28/A ve Anayasa m. 127 uyarınca YİKOB’un büyükşehir ve ilçe belediyeleri üzerindeki yetkisi hakkında hangisi doğrudur?',
        [
          'YİKOB, büyükşehir belediye meclisinin tüm kararlarını onaylama yetkisine sahiptir.',
          'YİKOB, belediyelerin ihalelerini doğrudan iptal edebilir.',
          'YİKOB’un görev alanı **merkezi idarenin** ildeki yatırım ve hizmetlerinin izlenmesi ve koordinasyonu olup büyükşehir veya ilçe belediyeleri üzerinde Anayasa m. 127 anlamında bir idari vesayet, yerindelik denetimi veya belediye ihalesini durdurma yetkisi **yoktur** (yalnızca ilgili mevzuatta açıkça verilen acil/ortak koordinasyon veya bakanlıkça YİKOB’a aktarılan projelerle sınırlıdır).',
          'YİKOB, büyükşehir belediye başkanını görevden uzaklaştırabilir.',
          'Büyükşehir belediyesi bütçesi YİKOB tarafından hazırlanır.'
        ],
        2,
        'Anayasa m. 127’de yerel yönetimler üzerindeki idari vesayet ancak kanunla ve açık şartlarla düzenlenebilir. YİKOB, büyükşehir ve ilçe belediyelerinin üstü veya vesayet organı değildir; merkezi idare kuruluşlarının ildeki yatırımlarını izler, koordine eder ve kendi görev alanındaki merkezi/özel projeleri yürütür.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A; Anayasa m. 127'
      ),
      q(
        16,
        6,
        'İleri',
        'Olay: (M) Büyükşehir İlinde düzenlenen Cumhuriyet Bayramı resmi geçit töreni, devlet büyüklerinin ildeki ağırlama giderleri ve başarılı devlet memurları/öğrenciler için il valiliğince verilen ödüller için kaynak ihtiyacı doğmuştur. Daha önce bu giderler il özel idaresi bütçesinden karşılanmaktaydı.\n\n6360 sayılı Kanun m. 34 uyarınca büyükşehir belediyesi olan 30 ilde **temsil, tören, ağırlama ve ödüllendirme** görev ve giderleri hangi birim tarafından yürütülür?',
        [
          'Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB) tarafından yürütülür.',
          'Tamamı büyükşehir belediyesi tarafından ödenmek zorundadır.',
          'İlçe kaymakamlıklarının kendi aralarında topladıkları parayla karşılanır.',
          'Bölge Kalkınma Ajansı tarafından ödenir.',
          'Yalnızca Ticaret ve Sanayi Odası tarafından üstlenilir.'
        ],
        0,
        '6360 m. 34 ile eklenen 3152 m. 28/A maddesinde YİKOB’un açık görevlerinden biri olarak ildeki **temsil, tören, ağırlama ve ödüllendirme** giderlerinin yürütülmesi (ve olağanüstü/acil durum koordinasyonu) sayılmıştır; çünkü büyükşehir illerinde il özel idaresi kalmadığından valiliğin bu tür protokol/temsil giderlerini YİKOB üstlenmiştir.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A'
      ),
      q(
        16,
        7,
        'İleri',
        'Olay: 6360 sayılı Kanunun 34. maddesi (ve 3152 m. 28/A ile sonraki yasal düzenlemeler) uyarınca YİKOB’un kendi kaynakları veya bakanlıkça aktarılan ödeneklerin yanında, büyükşehirlerde YİKOB’a ayrıca **taşınmaz edinme, kiralama, trampa, taşınır/taşınmaz satışı** ve benzeri tasarruf yetkilerinin tanınıp tanınmadığı incelenmektedir (örneğin, il özel idaresinden devralınan bazı hükümet konağı dışı binaların değerlendirilmesi).\n\nYİKOB’un bütçe ve malvarlığı tasarruf rejimi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'YİKOB hiçbir taşınmaz kiralayamaz veya satamaz.',
          'YİKOB’un tüm malvarlığı doğrudan belediyelere kayıtlıdır.',
          'YİKOB’un harcamaları Sayıştay denetimine tabi değildir.',
          'YİKOB yalnızca büyükşehir belediyesi meclisinin izniyle alım-satım yapar.',
          '6360 sonrası yapılan düzenlemelerle YİKOB (tüzel kişiliği bulunmamakla birlikte) **özel bütçeye benzer ayrı bütçe hesabına** ve görevleriyle sınırlı olarak **taşınmaz kiralama, edinme, bakım-onarım ve mevzuatça verilen taşınmaz/kaynak yönetimi** yetkilerine sahip kılınmış olup mali işlemleri **Sayıştay** denetimine tabidir.'
        ],
        4,
        '3152 m. 28/A ve 6745/7039 sayılı Kanunlarla güçlendirilen mali çerçevede YİKOB ayrı tüzel kişiliği olmayan bir valilik birimi olmasına karşın özel kanuni gelir/gider hesabına, 2886/4734 kapsamında alım-satım/kiralama/yapım yetkisine sahip kılınmış ve mali işlemleri **Sayıştay** ile İçişleri Bakanlığı mülkiye teftişine tabi tutulmuştur.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A'
      ),
      q(
        16,
        8,
        'İleri',
        'Olay: (R) Büyükşehir İlinde YİKOB, görev alanına giren hizmetleri yürütürken ildeki bazı kamu kurumlarının (örneğin Gençlik ve Spor İl Müdürlüğü ile İl Sağlık Müdürlüğünün) yatırım ödeneklerini yıl sonuna kadar harcayamadığını ve projelerin geciktiğini tespit etmiştir.\n\n6360 m. 34 / 3152 m. 28/A uyarınca **merkezi idarenin ildeki yatırımlarının takibinde** YİKOB’a verilen yetki ve görevler arasında hangisi yer alır?',
        [
          'İlgili il müdürünü doğrudan memuriyetten çıkarmak',
          'Yatırım ödeneğini ilçe belediyesine devretmek',
          'İldeki merkezi idare yatırım ve hizmetlerini izlemek, koordine etmek, aksaklıkları ilgili bakanlıklara ve **Cumhurbaşkanlığına (eski Başbakanlığa)** raporlamak ve acil/gerekli görülen hâllerde merkezi idarelerce kendisine aktarılan ödeneklerle yatırımı bizzat yürütmek',
          'Geciken yatırımın ihalesini yargı kararı olmadan kendi çalışanlarına vermek',
          'Yatırım bütçesini diğer illerin valiliklerine aktarmak'
        ],
        2,
        '3152 sayılı Kanun m. 28/A uyarınca YİKOB’un kuruluş amacı merkezi idarenin taşradaki yatırımlarını tek elden izlemek, kurumlar arası tıkanıklığı çözmek, yıl sonu ödenek kayıplarını önlemek üzere bakanlıklara/Cumhurbaşkanlığına periyodik raporlama yapmak ve gerektiğinde kaynak aktarılan yatırımları doğrudan ihale edip tamamlamaktır.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A'
      ),
      q(
        16,
        9,
        'İleri',
        'Olay: (S) Büyükşehir İlinde YİKOB bünyesinde görevlendirilecek birimlerin başında gelen ve tüm koordinasyon birimlerini valilik adına sevk ve idare eden yöneticinin unvanı ve statüsü ile YİKOB personelinin istihdam biçimi hakkında araştırma yapılmaktadır.\n\n3152 m. 28/A ve 1 no.lu Cumhurbaşkanlığı Kararnamesi uyarınca YİKOB’un teşkilat yapısı nasıldır?',
        [
          'YİKOB’un başında ilçe kaymakamları arasından seçimle belirlenen bir başkan bulunur.',
          'YİKOB **Valinin** emri ve yönetiminde görev yapar; Vali, görevlendireceği bir **Vali Yardımcısını** YİKOB Başkanı olarak belirleyebilir; bünyesinde Yatırım İzleme, Rehberlik ve Denetim, İdari İşler, Doğal Kaynaklar/Ruhsat ve Kültür Varlıkları ile 112 Acil Çağrı Merkezi müdürlükleri ve devlet memurları/sözleşmeli personel görev yapar.',
          'YİKOB başkanı büyükşehir belediye meclisi tarafından seçilir.',
          'YİKOB’da hiç memur çalışmaz, yalnızca işçi çalıştırılır.',
          'YİKOB doğrudan Hazine ve Maliye Bakanlığı taşra defterdarlığına bağlıdır.'
        ],
        1,
        '3152 m. 28/A (ve 1 no.lu CBK m. 272–275) uyarınca YİKOB **Valiye** bağlı olup Vali işlerin yürütülmesi için bir **Vali Yardımcısını** YİKOB Başkanı olarak görevlendirir. Birimlerinde İçişleri Bakanlığı/valilik kadrosundaki memurlar, teknik personel ve sözleşmeli uzmanlar çalışır.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A; 1 no.lu CBK'
      ),
      q(
        16,
        10,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 34 uyarınca YİKOB’un yürüttüğü görevlerden biri de daha önce il özel idareleri tarafından yürütülen **2863 sayılı Kültür ve Tabiat Varlıklarını Koruma Kanunu** kapsamındaki taşınır/taşınmaz kültür varlıklarının korunması projelerine mali katkı sağlanmasıdır. (K) Büyükşehir İlinde bu özel hesapta toplanan para ile tarihi bir cami ve bir sivil mimarlık örneği hanın restorasyonu desteklenecektir.\n\nBu özel hesaptaki kaynağın ilçe belediyelerine ve projelere dağıtılmasına yetkili makam kimdir?',
        [
          'Büyükşehir belediye başkanı',
          'İl kültür ve turizm müdürü tek başına',
          'Anıtlar Yüksek Kurulu',
          'İlgili ilin **Valisi** (YİKOB bünyesindeki değerlendirme ve dağıtım usulü çerçevesinde büyükşehir belediyesi ve ilçe belediyelerinin projelerine onay vererek dağıtır).',
          'İl genel meclisi başkanı'
        ],
        3,
        '2863 sayılı Kanun m. 12 ve 6360 sayılı Kanun düzenlemeleri gereğince büyükşehir illerinde YİKOB nezdindeki özel hesapta toplanan %10 katkı payı, projelerin öncelik ve uygunluk değerlendirmesi sonucunda **Vali** tarafından (belediyelerin ve ilgili kurumların kültür varlıklarını koruma projelerine) kullandırılır ve dağıtılır.',
        '6360 s. K. m. 28–34; 2863 s. K. m. 12'
      ),
      q(
        16,
        11,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesinden sonra, 30 büyükşehir ilinde kaldırılan il özel idarelerinin **3213 sayılı Maden Kanunu** (özellikle I(a) grubu kum-çakıl-taş ocakları vb.) ile **5686 sayılı Jeotermal Kaynaklar ve Doğal Mineralli Sular Kanunu** kapsamındaki ruhsat verme, denetleme ve devlet hakkı tahsil etme yetkilerinin akıbeti sorulmaktadır.\n\nBu ruhsat ve devlet hakkı yetkileri 30 büyükşehir ilinde hangi birime devredilmiştir?',
        [
          'İlçe belediyelerine',
          'Büyükşehir belediyelerine',
          'Orman Bölge Müdürlüklerine',
          'Valilik bünyesindeki **Yatırım İzleme ve Koordinasyon Başkanlığına (YİKOB)** (Doğal Kaynaklar, Ruhsat ve Kültür Varlıkları birimine)',
          'Tarım İl Müdürlüğüne'
        ],
        3,
        '6360 sayılı Kanunla 3213 ve 5686 sayılı Kanunlarda ve Geçici m. 1’de yapılan düzenlemeler gereğince, il özel idarelerinin kaldırıldığı 30 büyükşehir ilinde I(a) grubu maden ruhsatları ile jeotermal kaynak ve doğal mineralli su ruhsat işlemleri ve bunlardan elde edilen payların/devlet hakkının tahsilatı **YİKOB**’a devredilmiştir.',
        '6360 s. K. m. 34, Geçici m. 1; 3213 s. K.; 5686 s. K.'
      ),
      q(
        16,
        12,
        'İleri',
        'Olay: (V) Büyükşehir İlinde il genelinde ani ve şiddetli bir sel felaketi yaşanmış, ilçe yolları kapanmış ve köprüler hasar görmüştür. Felaket anında acil arama-kurtarma ekipmanı temini, geçici barınma ve **afet/acil durum** müdahalesi için YİKOB devreye girmiştir.\n\n6360 m. 34 ve 3152 m. 28/A uyarınca YİKOB’un **afet ve acil durum** ile ilgili görevi hakkında hangisi doğrudur?',
        [
          'YİKOB yalnızca barış zamanında çalışır, afet durumlarında faaliyetlerini durdurur.',
          'YİKOB, **gerektiğinde afet ve acil durumlarda** valinin emriyle ildeki kamu kurumlarının ve imkânlarının koordinasyonunu sağlamak, acil yardım ve ihtiyaçları karşılamakla görevlidir (ayrıca 112 Acil Çağrı Merkezini yürütür).',
          'Afet durumunda YİKOB bütçesi doğrudan belediyelere aktarılır ve YİKOB kapatılır.',
          'Afet hâlinde sadece büyükşehir belediyesi itfaiyesi yetkilidir, valilik koordinasyon yapamaz.',
          'YİKOB’un afet görevi yalnız 51 büyükşehir olmayan ilde geçerlidir.'
        ],
        1,
        '3152 m. 28/A ve 5902/AFAD mevzuatı çerçevesinde YİKOB, merkezi idarenin ildeki acil durum ve **afet koordinasyonuna** lojistik, mali ve yönetsel destek vermek ve **112 Acil Çağrı Merkezini** yürütmekle görevli en kritik valilik birimidir.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A'
      ),
      q(
        16,
        13,
        'İleri',
        'Olay: 6360 sayılı Kanun m. 34 uyarınca YİKOB kurulan iller ile kurulmayan iller karşılaştırılmaktadır. İçişleri Bakanlığı tarafından Türkiye’nin tüm illerini kapsayan bir yatırım koordinasyon yazısı gönderilmiştir.\n\nTürkiye’deki 81 il genelinde YİKOB teşkilatının coğrafi dağılımı ve 51 ildeki karşılığı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'YİKOB Türkiye’deki 81 ilin tamamında kurulmuştur.',
          'YİKOB yalnızca 6360 ile yeni büyükşehir olan 14 ilde kurulmuştur, eski 16 büyükşehirde yoktur.',
          'YİKOB hem il özel idaresi bulunan hem de büyükşehir olan illerde eş zamanlı çalışır.',
          'YİKOB yalnız doğu ve güneydoğu illerinde kurulmuştur.',
          'YİKOB yalnızca **il özel idaresi kaldırılan 30 büyükşehir ilinde** kurulmuştur; kalan **51 ilde** YİKOB bulunmayıp il yatırımları ve ilgili görevler **il özel idareleri** ile mevcut valilik birimlerince yürütülmektedir (112 Acil Çağrı Merkezleri tüm illerde Valilik bünyesinde faaliyet gösterir).'
        ],
        4,
        '6360 m. 34 ve 3152 m. 28/A açıkça YİKOB’un **"büyükşehir belediyelerinin bulunduğu illerde"** kurulduğunu belirtir. Dolayısıyla YİKOB 30 büyükşehir iline özgüdür; büyükşehir olmayan 51 ilde il özel idareleri varlığını koruduğundan buralarda YİKOB yoktur.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A'
      ),
      q(
        16,
        14,
        'İleri',
        'Olay: (Y) Büyükşehir İlindeki YİKOB, 2025 yılında kendi bütçe imkânları ve bakanlık protokolüyle il sınırları içindeki dezavantajlı bir kırsal ilçeye **köy yolu / okul yolu asfaltlaması ve içme suyu sondajı** konusunda yardımcı olmak istemektedir. Büyükşehir belediyesi ise "YİKOB belediye alanına giren yolda çalışma yapamaz" itirazında bulunmuştur.\n\n3152 m. 28/A (ve sonraki 6745 s. Kanun/ilgili düzenlemeler) uyarınca YİKOB’un belediyelerin veya diğer kurumların görev alanına giren altyapı işlerine destek veya protokolle yatırım yapabilme imkânı nedir?',
        [
          'YİKOB hiçbir koşulda belediyelerle ortak proje veya protokol yapamaz.',
          'YİKOB kırsal ilçelerin yol ve altyapısını büyükşehir belediyesinden izinsiz tek başına zorla devralır.',
          'YİKOB, bakanlıklar ve diğer merkezi idare kuruluşlarınca kendisine aktarılan ödeneklerle veya özel mevzuat çerçevesinde belediyeler dâhil kamu kurumlarıyla **ortak hizmet/yatırım protokolleri** yaparak ildeki ihtiyaç duyulan kamu hizmet ve altyapı yatırımlarına (ör. eğitim, sağlık, acil güvenlik veya kırsal destek projelerine) kaynak ve uygulama desteği sağlayabilir.',
          'YİKOB yalnız Ankara, İstanbul ve İzmir’de protokol yapabilir.',
          'YİKOB belediye meclisine karar aldırmak şartıyla vergi toplayabilir.'
        ],
        2,
        '3152 m. 28/A (ve 6745 s. Kanunla genişletilen uygulama hükümleri) uyarınca YİKOB, merkezi idare kaynaklı ödeneklerle veya protokoller çerçevesinde ildeki kamu kurum ve kuruluşlarının hizmet ve yatırımlarının yapılmasını/koordinasyonunu sağlayabilir; belediyelerle kamu yararına ortak hizmet/yatırım iş birliği protokolleri yapmasına engel yoktur.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A'
      ),
      q(
        16,
        15,
        'Orta',
        '6360 sayılı Kanunla getirilen **Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB)** ile ilgili olarak aşağıdakilerden hangisi **YANLIŞTIR**?',
        [
          'YİKOB, büyükşehir belediyelerinin üstünde yer alan bir mahalli idare birliğidir ve bütçesini ilçe belediyelerinden alınan aidatlarla oluşturur.',
          'YİKOB’un başında il valisi (görevlendirdiği vali yardımcısı marifetiyle) bulunur.',
          'YİKOB’un ayrı bir kamu tüzel kişiliği yoktur.',
          'YİKOB, 112 Acil Çağrı Merkezlerinin yürütülmesi ve ildeki temsil-tören-ağırlama işlerinden sorumludur.',
          'YİKOB, yalnızca büyükşehir belediyesi bulunan illerde kurulmuştur.'
        ],
        0,
        'YİKOB ne bir mahalli idare birliğidir ne de belediyelerin üst organıdır! Ayrı tüzel kişiliği olmayan bir **merkezi idare taşra birimidir** ve ilçe belediyelerinden aidat almaz; gelirleri merkezi idare bütçe ödenekleri ile kanunlarda belirtilen özel paylardan oluşur.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A'
      ),
      q(
        16,
        16,
        'İleri',
        'Olay: (P) Büyükşehir İlinde bulunan ve 6360 öncesinde il özel idaresi mülkiyetinde bulunan bir **Hükümet Konağı** binası ile yanında yer alan bir **il özel idaresi lojmanı** hakkında Devir, Tasfiye ve Paylaştırma Komisyonu karar alacaktır.\n\n6360 sayılı Kanun Geçici m. 1 uyarınca büyükşehir illerinde kaldırılan il özel idarelerinin Hükümet Konağı, Valilik, Kaymakamlık, okul ve hastane gibi **merkezi idare hizmetlerine tahsisli taşınmazları** nereye devredilmiştir?',
        [
          'Tamamı büyükşehir belediyesine devredilmiştir.',
          'Tamamı ilçe belediyelerine paylaştırılmıştır.',
          'Hazine adına tescil edilmek ve ilgili bakanlık/kurumlara (veya YİKOB/Valilik hizmetlerinde kullanılmak üzere Maliye Hazinesine) tahsis edilmek üzere devredilmiştir; belediyeye özgü taşınmazlar ise ihtiyacına göre belediyelere bırakılmıştır.',
          'Doğrudan YİKOB’un kendi özel mülkiyetine tapu tescili yapılmıştır.',
          'Eski il genel meclisi üyelerinin kurduğu vakfa devredilmiştir.'
        ],
        2,
        '6360 Geçici m. 1/5 uyarınca kaldırılan il özel idarelerinin okul, sağlık ocağı, hükümet konağı, emniyet gibi **merkezi idare kamu hizmetlerine tahsisli taşınmazları Hazineye** devredilerek ilgili bakanlık/kurumlara (ve YİKOB kullanımına) tahsis edilmiştir; YİKOB’un tüzel kişiliği olmadığı için kendi adına ayrı tapu mülkiyeti değil, Hazine adına tescil + YİKOB’a tahsis esastır.',
        '6360 s. K. Geçici m. 1/5'
      ),
      q(
        16,
        17,
        'İleri',
        'Olay: (G) Büyükşehir İlinde YİKOB tarafından yürütülen bir yatırımı yerinde incelemek ve denetlemek üzere bir heyet görevlendirilmiştir. YİKOB’un idari işleyişi ile harcamalarının denetimi konusunda iki farklı kurumun yetkisi incelenmektedir.\n\nYİKOB’un yönetsel/idari teftişi ile mali denetimi sırasıyla hangi merciler tarafından yapılır?',
        [
          'İdari ve yönetsel teftişi **İçişleri Bakanlığı (Mülkiye Müfettişleri)** ve Valilik gözetimi tarafından; mali ve hesap denetimi ise **Sayıştay** tarafından yapılır.',
          'Yalnızca büyükşehir belediye meclisi denetim komisyonu denetler.',
          'Yalnızca ilçe kaymakamları denetler.',
          'Özel bağımsız denetim şirketleri denetler, Sayıştay denetlemez.',
          'Denetimi yalnızca TBMM Dilekçe Komisyonu yapar.'
        ],
        0,
        'YİKOB İçişleri Bakanlığı taşra (valilik) yapılanması içinde yer aldığından idari ve yönetsel teftişi **İçişleri Bakanlığı Mülkiye Teftiş Kurulu (mülkiye müfettişleri)** tarafından, kamu kaynaklarının kullanımına ilişkin dış mali denetimi ise **Sayıştay** tarafından yapılır.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A; 6085 s. K.'
      ),
      q(
        16,
        18,
        'İleri',
        'Olay: 6360 sayılı Kanunun yürürlüğe girmesiyle birlikte büyükşehir belediyesi bulunan illerde 5302 sayılı İl Özel İdaresi Kanunu m. 6 uyarınca yürütülmekte olan "ilçe özel idare teşkilatı ve kaymakamlıkların il özel idaresi bütçesinden kullandığı köylere yönelik hizmetleri" son bulmuştur. Buna karşın bir ilçedeki kaymakamlık, ildeki YİKOB’dan kendi ilçesindeki bir devlet ilkokulunun acil onarımı ve kaymakamlık hizmet binası tadilatı için ödenek talep etmektedir.\n\nYİKOB ile ilçelerdeki **Kaymakamlıklar** arasındaki idari ve mali ilişki hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Kaymakamlıklar doğrudan büyükşehir belediyesine bağlanmıştır; YİKOB ile ilişkisi yoktur.',
          'Her ilçede ayrı tüzel kişilikli bir "İlçe YİKOB" kurulmuştur.',
          'YİKOB’un ilçedeki tek yetkilisi ilçe belediye başkanıdır.',
          'İl düzeyinde **Valiye bağlı** bulunan YİKOB, merkezi idare yatırım ve ödenekleri kapsamında Valinin talimatıyla ilçe kaymakamlıklarının ihtiyaç duyduğu kamu binalarının yapımı, onarımı, donatımı ve koordinasyonu için kaynak ve ihale desteği sağlayabilir (ilçelerde ayrıca müstakil YİKOB tüzel kişiliği yoktur).',
          'Kaymakamlıklar YİKOB’un üst merciidir.'
        ],
        3,
        'YİKOB il merkezinde Valiye bağlı tek bir birim olarak kurulur (ayrı ilçe YİKOB’ları yoktur). Ancak tüm il sınırlarındaki merkezi idare yatırımlarını kapsadığından, Valinin onayı ve ödenek aktarımıyla ilçe kaymakamlıkları, ilçe emniyet/jandarma veya ilçe milli eğitim binalarının bakım/yapım ihtiyaçlarını karşılayabilir.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A'
      ),
      q(
        16,
        19,
        'İleri',
        'Olay: 3152 sayılı Kanunun 28/A maddesinin (ve 1 no.lu CBK ilgili maddelerinin) saydığı YİKOB görevlerinden biri de ilde faaliyet gösteren ve merkezi idare kurumlarınca yürütülmesi gereken işlerin **zamanında ve koordineli bitirilmemesine bağlı yaptırım veya müdahale** usulüdür. Bir bakanlık il müdürlüğü, ödenek bulunmasına rağmen okul inşaatını 10 aydır ihale etmemiştir.\n\nBu durumda Valinin YİKOB üzerinden başvurabileceği yetki nedir?',
        [
          'İl müdürünün maaşının yarısını doğrudan kesmek',
          'Büyükşehir belediyesini zorla ihaleye sokmak',
          'Müteahhidi kura ile doğrudan atamak',
          'Bakanlık ödeneğine el koyup temsil giderine harcamak',
          'Yatırımın gecikme nedenlerini tespit edip ilgili bakanlığa/üst makama bildirmek ve ilgili bakanlığın uygun görmesi veya ödeneği YİKOB’a aktarması hâlinde söz konusu yatırım ve yapım işini doğrudan **YİKOB eliyle gerçekleştirmek**'
        ],
        4,
        'YİKOB’un temel varlık nedenlerinden biri, bakanlık taşra birimlerinin kapasite veya koordinasyon eksikliği nedeniyle ödenek yakmasını önlemektir. İlgili bakanlığın ödeneği YİKOB’a aktarması veya YİKOB’un tespit/talebi üzerine devir yapılmasıyla YİKOB söz konusu kamu yatırımını doğrudan ihale edip tamamlar.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A'
      ),
      q(
        16,
        20,
        'Orta',
        'Aşağıdakilerden hangisi 6360 sayılı Kanun m. 34 ile kurulan **Yatırım İzleme ve Koordinasyon Başkanlığının (YİKOB)** görevlerinden biri **DEĞİLDİR**?',
        [
          '112 Acil Çağrı Merkezlerini yürütmek ve koordine etmek',
          'İldeki büyükşehir belediyesi ve ilçe belediyelerinin bütçelerini kesinleştirmek ve belediye meclisi kararlarını yürürlük açısından onaylamak',
          'Bakanlıklar ve diğer merkezi idare kuruluşlarınca aktarılan ödeneklerle ildeki kamu binalarının yapım, bakım ve onarımını gerçekleştirmek',
          'İldeki temsil, tören, ağırlama ve ödüllendirme giderlerini yürütmek',
          '2863 sayılı Kanun uyarınca ildeki kültür varlıklarının korunmasına katkı payı hesabının işlemlerini yürütmek'
        ],
        1,
        'YİKOB, merkezi idarenin ildeki yatırım izleme ve koordinasyon birimidir; büyükşehir veya ilçe belediyelerinin bütçelerini onaylama, meclis kararlarını denetleme veya kesinleştirme gibi hiçbir yerel yönetim vesayet yetkisine sahip değildir. Diğer dört seçenek YİKOB’un asli görevleri arasındadır.',
        '6360 s. K. m. 34; 3152 s. K. m. 28/A'
      )
    ]
  }
];
