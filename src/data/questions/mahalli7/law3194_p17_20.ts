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
) => qMahalliLaw('3194', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_3194_P17_20: AnayasaTestPack[] = [
  {
    id: 'kanun-3194-test-17',
    testNumber: 17,
    title: 'Test 17 · Değer Artış Payı, Parsel/Ada Bazında Plan Değişiklikleri ve Muafiyetler',
    articleRange: '3194 s. K. Ek m. 8 (7221 & 7534 s. K.)',
    focusSummary: 'Sosyal ve teknik altyapı etki değerlendirme raporu, parsel bazında konut dönüşümü yasağı (7534), 1.000 m²/500 m yarıçap koşulu, değer artış payının %90 oranı, en az iki SPK lisanslı kuruluş ortalaması, peşin %10 indirim ve 4 taksit TÜFE rejimi, şerh ve ruhsat/tapu yasağı, defterdarlıkça 5 iş gününde aktarım, büyükşehir/diğer il/Bakanlık dağıtım payları ve 7534 ile genişleyen muafiyet halleri.',
    durationMinutes: 25,
    questions: [
      q(17, 1, 'Temel',
        '3194 sayılı Kanun Ek m.8/1’e göre imar planı değişikliği tekliflerinde ihtiyaç analizini içeren hangi rapor hazırlanarak planı onaylayacak idareye sunulur?',
        [
          'Çevresel gürültü ve akustik etki raporu',
          'Sosyal ve teknik altyapı etki değerlendirme raporu',
          'Kentsel rant ve emlak vergisi projeksiyonu raporu',
          'Jeolojik ve hidrojeolojik derin sondaj raporu',
          'Ulaşım ana planı fizibilite ve sinyalizasyon etüdü'
        ],
        1,
        'Ek m.8/1 uyarınca plan değişiklikleri yerleşmenin özelliğine uygun olarak yapılır ve plan değişikliği tekliflerinde ihtiyaç analizini içeren "sosyal ve teknik altyapı etki değerlendirme raporu" hazırlanarak planı onaylayacak idareye sunulur.',
        '3194 s. K. Ek m. 8/1'
      ),
      q(17, 2, 'Orta',
        '7534 sayılı Kanun ile değişik Ek m.8/2’ye göre parsel bazında nüfusu, yapı yoğunluğunu, kat adedini ve bina yüksekliğini artıran imar planı değişiklikleri bakımından aşağıdakilerden hangisi doğrudur?',
        [
          'Belediye meclisinin üçte iki çoğunluğu ile her parselde konut yoğunluğu artırılabilir',
          'Fonksiyon değişikliği hariç parsel bazında bu artışlar yapılamaz; ancak hiçbir fonksiyon parsel bazında konut kullanımına dönüştürülemez',
          'Yalnızca ticari parseller parsel bazında konut kullanımına dönüştürülebilir',
          'Parsel bazında yalnızca bina yüksekliği artırılabilir, kat adedi artırılamaz',
          'Maliklerin yarısının talebiyle parsel bazında nüfus artırıcı plan değişikliği yapılabilir'
        ],
        1,
        'Ek m.8/2 (7534/7 md.) gereğince fonksiyon değişikliği hariç olmak üzere parsel bazında nüfusu, yapı yoğunluğunu, kat adedini ve bina yüksekliğini artıran plan değişiklikleri yapılamaz; ayrıca hiçbir fonksiyon parsel bazında konut kullanımına dönüştürülemez.',
        '3194 s. K. Ek m. 8/2'
      ),
      q(17, 3, 'Temel',
        'Ek m.8/3’e göre en az kaç metrekareden az olmamak kaydıyla oluşmuş adalarda, ada bazında yoğunluk/kat/yükseklik artıran veya fonksiyon değişikliği getiren plan değişikliklerinde ihtiyaç duyulan kültürel tesis, sosyal ve teknik altyapı kullanımları adanın merkezine en fazla kaç metre yarıçaplı alanda karşılanmak zorundadır?',
        [
          '500 m²’den az olmamak kaydıyla — en fazla 250 m yarıçap',
          '1.000 m²’den az olmamak kaydıyla — en fazla 500 m yarıçap',
          '2.000 m²’den az olmamak kaydıyla — en fazla 1.000 m yarıçap',
          '2.500 m²’den az olmamak kaydıyla — en fazla 750 m yarıçap',
          '5.000 m²’den az olmamak kaydıyla — en fazla 300 m yarıçap'
        ],
        1,
        'Ek m.8/3’e göre 1.000 m²’den az olmamak kaydıyla oluşmuş adalarda, ada bazındaki belirtilen plan değişikliklerinde ihtiyaç duyulan kültürel tesis, sosyal ve teknik altyapı kullanımları adanın merkezine en fazla 500 metre yarıçaplı alanda karşılanmak zorundadır.',
        '3194 s. K. Ek m. 8/3'
      ),
      q(17, 4, 'Temel',
        '7534 sayılı Kanun ile değişik Ek m.8/4’e göre kapsamındaki imar planı değişiklikleri sonucunda taşınmazda oluşan değer farkının yüzde kaçı değer artış payı olarak alınır?',
        [
          'Yüzde ellisi (%50)',
          'Yüzde yetmiş beşi (%75)',
          'Yüzde seksen beşi (%85)',
          'Yüzde doksanı (%90)',
          'Yüzde yüzü (%100)'
        ],
        3,
        '7534 s. K. m.7 ile değiştirilen Ek m.8/4 uyarınca, mer’i imar planı ile teklif edilen yeni imar planının kapsadığı parsel veya parsellerde oluşan değer farkının yüzde doksanı (%90) değer artış payı olarak alınır.',
        '3194 s. K. Ek m. 8/4'
      ),
      q(17, 5, 'Orta',
        'Ek m.8/4’e göre aşağıdakilerden hangisi %90 oranında değer artış payına tabi plan değişikliği türlerinden biri DEĞİLDİR?',
        [
          'Taşınmaz maliklerinin tamamının talebi üzerine parsel bazında yapılan fonksiyon değişikliği sonucu değer artışı',
          'Ada bazında yapılan imar planı değişikliği sonucunda parsel veya parsellerde oluşan değer artışı',
          'Mahkemelerce iptal edilen imar planı değişikliklerinde yeni planla oluşan değer artışı',
          'Mer’i imar planlarında yençok: serbest olarak belirlenmiş yüksekliklerin m.8/1-(b) usulünce belirlenmesi',
          'Taşınmaz maliklerinin tamamının talebi üzerine parsel bazında ticari fonksiyona dönüştürme sonucu değer artışı'
        ],
        3,
        'Ek m.8/9 uyarınca imar planlarında yençok: serbest olarak belirlenmiş yüksekliklerin m.8/1-(b) usulüne göre belirlenmesine yönelik plan değişiklikleri değer artış payından muaftır; A, B, C ve E ise Ek m.8/4 kapsamına girer.',
        '3194 s. K. Ek m. 8/4, 9'
      ),
      q(17, 6, 'İleri',
        'Ek m.8/5’e göre imar planı değişikliği ile taşınmazda meydana gelecek değer artışının tespiti usulü aşağıdakilerden hangisidir?',
        [
          'Yalnızca belediye encümeninin tek taraflı takdir ettiği bedel esas alınır',
          '6362 sayılı Kanuna göre yetkilendirilmiş lisanslı en az iki gayrimenkul değerleme kuruluşunca belirlenen ortalama yeni değerden az olmamak üzere idarece oluşturulan kıymet takdir komisyonunca 2942 m.11 esaslarına göre belirlenir',
          'Tapu müdürlüğünün belirlediği emlak vergisi asgari değerinin iki katı esas alınır',
          'Çevre, Şehircilik ve İklim Değişikliği İl Müdürlüğünün tek başına hazırladığı rayiç cetveline göre saptanır',
          'Asliye hukuk mahkemesince atanan tek bilirkişi raporuyla kesinleşir'
        ],
        1,
        'Ek m.8/4–5 uyarınca değer tespiti 2942 sayılı Kanunun 11. maddesindeki esaslar gözetilerek, 6362 sayılı Kanuna göre yetkilendirilmiş lisanslı en az iki gayrimenkul değerleme kuruluşunca mer’i ve değişiklik sonrası değer tespiti yapılarak belirlenen ortalama yeni değerden az olmamak üzere kıymet takdir komisyonunca belirlenir.',
        '3194 s. K. Ek m. 8/4–5'
      ),
      q(17, 7, 'Orta',
        'Ek m.8/5’e göre değer artış payının peşin ödenmesi halinde uygulanacak indirim oranı ve ödeme süresi aşağıdakilerden hangisinde doğru verilmiştir?',
        [
          '%5 indirim — tahakkuku takip eden 15 gün içinde',
          '%10 indirim — en geç tahakkukun oluştuğu tarihi takip eden 1 ay içinde',
          '%15 indirim — tahakkuku takip eden 3 ay içinde',
          '%20 indirim — tahakkuku takip eden 1 ay içinde',
          '%25 indirim — tahakkuku takip eden 6 ay içinde'
        ],
        1,
        'Ek m.8/5’e göre değer artış payının peşin ödenmesi halinde %10 indirim uygulanır ve en geç tahakkukun oluştuğu tarihi takip eden bir ay içerisinde ödenir.',
        '3194 s. K. Ek m. 8/5'
      ),
      q(17, 8, 'İleri',
        'Ek m.8/5’e göre değer artış payının taksitle ödenmesi seçildiğinde taksit sayısı, ödeme ayları ve kalan borca uygulanacak artış ölçütü aşağıdakilerden hangisidir?',
        [
          '3 taksit — 1., 6. ve 12. aylarda; kanuni faiz uygulanır',
          '4 taksit — 1. taksit tahakkuku takip eden 1. ay içinde faizsiz; sonraki 3 taksit ilk ödemeden sonraki 6., 12. ve 18. aylarda kalan borca aylık TÜFE değişim oranları eklenerek',
          '5 taksit — her yıl aynı ayda; yeniden değerleme oranı uygulanır',
          '6 taksit — ikişer ay arayla; Yİ-ÜFE oranı uygulanır',
          '4 taksit — tamamı faizsiz olarak 6., 12., 18. ve 24. aylarda'
        ],
        1,
        'Ek m.8/5’e göre taksitle ödemede ilk ödeme tahakkuku takip eden 1. ay içinde faizsiz yapılır; sonraki taksitler ilk ödemeden sonraki 6., 12. ve 18. aylarda olmak üzere kalan borca TÜİK tarafından her ay için belirlenen TÜFE aylık değişim oranları eklenerek toplam 4 taksitte ödenir.',
        '3194 s. K. Ek m. 8/5'
      ),
      q(17, 9, 'Orta',
        'Ek m.8/5’e göre değer artış payı taksitlerinin erken ödenmesi durumunda borç nasıl hesaplanır?',
        [
          'Hiçbir endeks veya faiz eklenmeksizin kalan anapara üzerinden %10 indirimle ödenir',
          'Taksitin ödendiği tarihteki kalan borç üzerine TÜİK’in her ay için belirlediği TÜFE aylık değişim oranları eklenerek hesaplanır',
          'Erken ödemede %20 peşin ödeme indirimi uygulanır',
          'Yalnızca yıllık kanuni faizin yarısı eklenerek tahsil edilir',
          'Erken ödeme yasaktır; taksitler vadesinden önce kapatılamaz'
        ],
        1,
        'Ek m.8/5 uyarınca taksitlerin erken ödenmesi halinde, taksitin ödendiği tarihteki kalan borç üzerine TÜİK tarafından her ay için belirlenen TÜFE aylık değişim oranları eklenerek ödenecek taksit tutarı hesaplanır.',
        '3194 s. K. Ek m. 8/5'
      ),
      q(17, 10, 'Orta',
        'Ek m.8/5–6’ya göre taşınmazın değer artışına tabi olduğu tapuda nasıl güvence altına alınır ve değer artış payının tamamı ödenmeden hangi işlemler yapılamaz?',
        [
          'Tapu kütüğüne şerh edilir; tamamı ödenmeden satış, devir, bağış ve (emsal, inşaat alanı, yapı yüksekliği ve kullanım amacı değiştirilmeden yapılacak ruhsat tadilatları hariç) yapı ruhsatı düzenlenmesi yapılamaz',
          'Tapuya şerh edilmez; yalnızca belediye tahsilat sisteminde bekletilir ve satışa engel olmaz',
          'Tapuya şerh edilir ancak satış ve devir serbesttir, yalnızca yapı ruhsatı verilmez',
          'Hiçbir istisna olmaksızın tadilat ruhsatı da dahil tüm ruhsat işlemleri ile miras intikali yasaktır',
          'İlk taksit ödendiğinde satış, devir ve yeni yapı ruhsatı serbest hale gelir'
        ],
        0,
        'Ek m.8/5–6 gereğince taşınmazın değer artışına tabi olduğu tapu kütüğüne şerh edilir; payın tamamı ödenmeden tapuda satış, devir, bağış yapılamaz ve emsal, inşaat alanı, yapı yüksekliği ve kullanım amacı değiştirilmemek kaydıyla yapılacak ruhsat tadilatları hariç yapı ruhsatı düzenlenemez.',
        '3194 s. K. Ek m. 8/5–6'
      ),
      q(17, 11, 'Temel',
        '7534 sayılı Kanun ile değişik Ek m.8/7’ye göre taşınmaz maliklerince yatırılan değer artış payı tutarları nereye yatırılır ve ilgili defterdarlıklarca kaç iş günü içerisinde hak sahibi idare/hesaplara aktarılır?',
        [
          'İlgili belediye veznesine yatırılır ve belediyece 3 iş gününde aktarılır',
          'Hazine ve Maliye Bakanlığınca yetkilendirilen bankalara ve/veya ilgili muhasebe birimine yatırılır; ilgili defterdarlıklarca 5 iş günü içinde aktarılır',
          'ÇŞİDB döner sermayesine yatırılır ve 10 iş gününde aktarılır',
          'İller Bankasına yatırılır ve 15 gün içinde aktarılır',
          'Tapu harç hesabına yatırılır ve 7 iş gününde aktarılır'
        ],
        1,
        '7534 s. K. m.7 ile değişik Ek m.8/7 uyarınca değer artış payı tutarları Hazine ve Maliye Bakanlığınca yetkilendirilen bankalara ve/veya ilgili muhasebe birimine yatırılır ve ilgili defterdarlıklarca 5 iş günü içerisinde pay sahiplerine aktarılır.',
        '3194 s. K. Ek m. 8/7'
      ),
      q(17, 12, 'İleri',
        'Ek m.8/7-(a)’ya göre büyükşehir belediyesinin olduğu illerde (Bakanlık veya diğer genel bütçeli idare onayı dışındaki hallerde) yatırılan değer artış payının dağıtım oranları aşağıdakilerden hangisidir?',
        [
          '%30 büyükşehir — %30 ilçe — %20 Dönüşüm Projeleri Özel Hesabı — %20 genel bütçe',
          '%25 büyükşehir belediyesi — %25 ilgili ilçe belediyesi — %25 6306 sayılı Kanun Dönüşüm Projeleri Özel Hesabı — %25 genel bütçe',
          '%40 büyükşehir — %20 ilçe — %20 Dönüşüm Projeleri Özel Hesabı — %20 genel bütçe',
          '%50 büyükşehir — %25 ilçe — %25 genel bütçe',
          '%20 büyükşehir — %30 ilçe — %30 Dönüşüm Projeleri Özel Hesabı — %20 genel bütçe'
        ],
        1,
        'Ek m.8/7-(a) gereğince büyükşehir belediyesinin olduğu illerde tutarın %25’i büyükşehir belediyesinin, %25’i ilgili ilçe belediyesinin, %25’i 6306 sayılı Kanun kapsamındaki Dönüşüm Projeleri Özel Hesabına aktarılır; kalan %25 genel bütçeye gelir kaydedilir.',
        '3194 s. K. Ek m. 8/7-(a)'
      ),
      q(17, 13, 'İleri',
        'Ek m.8/7-(b)’ye göre büyükşehir belediyesi OLMAYAN illerde değer artış payının dağıtım oranları aşağıdakilerden hangisinde doğru verilmiştir?',
        [
          '%50 onaylayan idare — %25 Dönüşüm Projeleri Özel Hesabı — %25 genel bütçe',
          '%40 imar planı değişikliğini onaylayan idare — %30 6306 Dönüşüm Projeleri Özel Hesabı — %30 genel bütçe',
          '%45 onaylayan idare — %35 Dönüşüm Projeleri Özel Hesabı — %20 genel bütçe',
          '%60 onaylayan idare — %20 Dönüşüm Projeleri Özel Hesabı — %20 genel bütçe',
          '%25 onaylayan idare — %50 Dönüşüm Projeleri Özel Hesabı — %25 genel bütçe'
        ],
        1,
        'Ek m.8/7-(b) uyarınca büyükşehir belediyesi olmayan illerde payın %40’ı imar planı değişikliğini onaylayan idarede açılacak hesaba, %30’u 6306 sayılı Kanun kapsamındaki Dönüşüm Projeleri Özel Hesabına aktarılır ve kalan %30’u genel bütçeye gelir kaydedilir.',
        '3194 s. K. Ek m. 8/7-(b)'
      ),
      q(17, 14, 'İleri',
        'Ek m.8/7-(c)’ye göre Bakanlıkça onaylanan imar planı değişikliğinden kaynaklanan değer artış payının dağıtımı bakımından aşağıdakilerden hangisi doğrudur?',
        [
          '%75’i 6306 Dönüşüm Projeleri Özel Hesabına; kalanın BŞB olan illerde %15’i BŞB’ye, %10’u ilçe belediyesine; BŞB olmayan yerlerde ise %25’inin tamamı plan değişikliğinin yapıldığı yerdeki ilgili idareye aktarılır',
          '%50’si Dönüşüm Projeleri Özel Hesabına, %50’si genel bütçeye kaydedilir',
          '%100’ü Bakanlık döner sermayesine aktarılır',
          '%60’ı Dönüşüm Projeleri Özel Hesabına; BŞB olan illerde %20 BŞB ve %20 ilçe belediyesine verilir',
          '%75’i genel bütçeye; %25’i onaylayan valiliğe aktarılır'
        ],
        0,
        'Ek m.8/7-(c)’ye göre Bakanlıkça onaylanan değişikliklerde payın %75’i 6306 Dönüşüm Projeleri Özel Hesabına gider; kalan %25’in BŞB illerinde %15’i büyükşehir belediyesine, %10’u ilgili ilçe belediyesine, BŞB olmayan yerlerde ise tamamı (%25) ilgili idareye aktarılır.',
        '3194 s. K. Ek m. 8/7-(c)'
      ),
      q(17, 15, 'Orta',
        'Ek m.8/7’ye göre imar planı değişikliğinin Bakanlık dışındaki diğer genel bütçeli idareler tarafından onaylanması durumunda değer artış payı nereye aktarılır?',
        [
          '%50’si genel bütçeye, %50’si ilgili belediyeye',
          '%75’i 6306 Dönüşüm Hesabına, %25’i genel bütçeye',
          'Değer artış payının tamamı (%100’ü) genel bütçeye gelir kaydedilir',
          'Tamamı ilgili il özel idaresine aktarılır',
          '%40’ı onaylayan bakanlığa, %60’ı belediyeye bırakılır'
        ],
        2,
        'Ek m.8/7’nin son hükmüne göre imar planı değişikliğinin diğer genel bütçeli idareler tarafından onaylanması durumunda değer artış payının tamamı genel bütçeye gelir kaydedilir.',
        '3194 s. K. Ek m. 8/7'
      ),
      q(17, 16, 'İleri',
        '7534 sayılı Kanunun 7. maddesiyle Ek m.8’e eklenen sekizinci fıkraya göre imar planlarında umumi hizmet alanına ayrılan yerlerden 13. madde kapsamında kamu eline geçişi sağlanamayan alanlar hakkında hangi şartlarla fonksiyon değişikliği yapılabilir?',
        [
          'Eşdeğer alan ayrılması şartıyla konut kullanımına dönüştürme amaçlı plan değişikliği yapılabilir',
          'Kamu hizmetini yapacak ilgili idarenin kamu hizmet alanına ihtiyacı olmadığına dair görüşü alınarak, eşdeğer alan ayrılmaksızın 2942 sayılı Kanunun ek 1. maddesine göre çevre yapılaşma koşulları ile uyumlu olmak kaydıyla konut kullanımı hariç fonksiyon değişikliği yapılabilir',
          'Yalnızca Çevre, Şehircilik ve İklim Değişikliği Bakanlığının onayıyla konut alanı yapılabilir',
          'Maliklerin yarısının başvurusuyla doğrudan ticaret+konut karma alanına çevrilebilir',
          'Belediye encümeni kararıyla eşdeğer alan gösterilmeden her türlü fonksiyona dönüştürülebilir'
        ],
        1,
        '7534 s. K. m.7 ile eklenen fıkraya göre 13. madde kapsamında kamuya geçemeyen umumi hizmet alanlarında ilgili idarenin ihtiyacı olmadığı görüşü alınarak eşdeğer alan ayrılmaksızın 2942 Ek m.1’e göre ve çevre yapılaşma koşullarıyla uyumlu olmak kaydıyla "konut kullanımı hariç" fonksiyon değişikliği amaçlı plan değişikliği yapılabilir.',
        '3194 s. K. Ek m. 8/8'
      ),
      q(17, 17, 'İleri',
        '7534 sayılı Kanunla değişik Ek m.8/9’a göre riskli yapının bulunduğu parsellerde, mer’i imar planı ve plan notları ile verilmiş emsale esas inşaat alanını en fazla yüzde kaçına kadar artıran plan değişikliklerinde Ek m.8 (değer artış payı) hükümleri uygulanmaz?',
        [
          'En fazla %10’u kadar artıran plan değişikliklerinde',
          'En fazla %15’i kadar artıran plan değişikliklerinde',
          'En fazla %20’si kadar artıran plan değişikliklerinde',
          'En fazla %25’i kadar artıran plan değişikliklerinde',
          'En fazla %30’u kadar artıran plan değişikliklerinde'
        ],
        2,
        '7534 s. K. m.7 ile Ek m.8/9’un başına eklenen hüküm uyarınca riskli yapının bulunduğu parsellerde, mer’i imar planı ve plan notları ile verilmiş emsale esas inşaat alanını en fazla %20’si kadar artıran plan değişikliklerinde Ek m.8 hükümleri uygulanmaz.',
        '3194 s. K. Ek m. 8/9'
      ),
      q(17, 18, 'Orta',
        'Ek m.8/9 uyarınca aşağıdaki alan veya işlemlerden hangisi değer artış payı hükümlerinden muaf DEĞİLDİR?',
        [
          '6306 sayılı Afet Riski Altındaki Alanların Dönüştürülmesi Hakkında Kanun kapsamındaki alanlar',
          'Kamu yatırımları ile kamu mülkiyetindeki alanlar',
          'Mazbut ve mülhak vakıflara ait alanlarda yapılacak plan değişiklikleri',
          'İptal gerekçeleri doğrultusunda mahkeme kararını yerine getirmeye yönelik tesis edilecek imar planı ile 2942 Ek m.1 kapsamındaki değişiklikler',
          'Özel şahsa ait boş bir ticari parselde emsalin %50 artırılması suretiyle yapılan ada bazlı plan değişikliği'
        ],
        4,
        'Ek m.8/9’da sayılan istisnalar: riskli yapı parsellerinde mer’i emsali en fazla %20 artıran değişiklikler, 6306 alanları, kamu yatırımları/mülkiyeti, mazbut ve mülhak vakıf alanları, yençok: serbest düzeltmeleri, iptal gerekçeli mahkeme kararını yerine getirme planları ve 2942 Ek m.1 değişiklikleridir. Özel şahıs parselindeki olağan %50 emsal artışlı ada bazlı değişiklik muaf değildir.',
        '3194 s. K. Ek m. 8/9'
      ),
      q(17, 19, 'Orta',
        'Ek m.8 kapsamındaki değer artış payına tabi bir imar planı değişikliği bulunan taşınmaz için malik yapıda sadece iç bölme tadilatı yapmak istediğinde yapı ruhsatı düzenlenmesi mümkün müdür?',
        [
          'Hayır, değer artış payı ödenmeden hiçbir şekilde tadilat ruhsatı dahi verilemez',
          'Evet; emsal, inşaat alanı, yapı yüksekliği ve kullanım amacı değiştirilmemek kaydıyla yapılacak ruhsat tadilatları değer artış payı ödenmeden düzenlenebilir',
          'Evet, ancak ilk iki taksitin ödenmiş olması şarttır',
          'Sadece büyükşehir belediye meclisi özel izin verirse düzenlenebilir',
          'Yalnızca yapı 20 yaşından büyükse tadilat ruhsatı verilebilir'
        ],
        1,
        'Ek m.8/6’nın açık istisnasına göre emsal, inşaat alanı, yapı yüksekliği ve kullanım amacı değiştirilmemek kaydıyla yapılacak ruhsat tadilatları hariç, değer artış payı ödenmeden yapı ruhsatı düzenlenemez.',
        '3194 s. K. Ek m. 8/6'
      ),
      q(17, 20, 'İleri',
        'Anayasa Mahkemesinin 18/5/2023 tarihli ve E.:2020/42, K.:2023/99 sayılı Kararı ile iptal edilen Ek m.8 düzenlemelerinin yerine 7534 sayılı Kanun (12/12/2024) ile yapılan kapsamlı revizyonda öne çıkan temel ilkeler arasında aşağıdakilerden hangisi yer alır?',
        [
          'Değer artış payı oranı %100’den %50’ye düşürülmüştür',
          'Parsel bazında konut dönüşümü yasağı getirilmiş, değer artış payı %90 olarak netleştirilmiş, en az 2 SPK lisanslı değerleme kuruluşu ortalaması ve 2942 m.11 esasları eklenmiş, defterdarlıkça 5 iş gününde aktarım kuralı öngörülmüştür',
          'Değer artış payının tamamının belediye başkanlığı hesabında tutulması kabul edilmiştir',
          'Riskli yapılarda muafiyet sınırı %50 emsal artışı olarak belirlenmiştir',
          'Değer artış payında peşin ödeme indirimi kaldırılmış, yalnızca 12 taksit seçeneği bırakılmıştır'
        ],
        1,
        '7534 s. K. m.7 ile Ek m.8’de parsel bazında konut dönüşümü yasaklanmış, değer artış payı %90 olarak düzenlenmiş, değer tespiti 2942 m.11 ve en az 2 SPK lisanslı kuruluş ortalamasına bağlanmış, defterdarlıkça 5 iş gününde aktarım öngörülmüş, peşin %10 indirim/4 taksit TÜFE ile riskli yapı %20 muafiyeti kanunlaşmıştır.',
        '3194 s. K. Ek m. 8'
      ),
    ],
  },
  {
    id: 'kanun-3194-test-18',
    testNumber: 18,
    title: 'Test 18 · Elektronik Haberleşme, Cemevi, Bakanlık Yetkileri ve Parklarda Sağlık Tesisleri',
    articleRange: '3194 s. K. Ek m. 9–12 (7256, 7421, 7534, 7557 s. K.)',
    focusSummary: 'Ek m.9 (7256 & 7534) elektronik haberleşme kule/direkleri: >15 m plan gösterimi ve 1.000 m² halihazır, ≤15 m ve yapılarda <10 m izni, alan formülü [taban*(yükseklik/5)], yıllık yer kullanım bedeli üst sınırları (5 kat / 3 kat); Ek m.10 cemevi yerleri; Ek m.11 (7534) ÇŞİDB görev ve resen yetkileri (2 ay / 3 ay); Ek m.12 (7557/2025) 2.500 m² ve 5.000 m² üzeri parklarda sağlık tesisi tahsisi (250 m², 2 kat, 7,50 m).',
    durationMinutes: 25,
    questions: [
      q(18, 1, 'Temel',
        '3194 sayılı Kanun Ek m.9/1’e göre elektronik haberleşme istasyonlarının kurulumuna mahsus kaç metreden yüksek kule ve direkler ile zorunlu altyapı unsurları 1/1000 ölçekli uygulama imar planlarında alan fonksiyonu tahdidi olmaksızın ve bedel, ücret ve harç alınmaksızın gösterilir?',
        [
          '10 metreden yüksek',
          '12 metreden yüksek',
          '15 metreden yüksek',
          '20 metreden yüksek',
          '25 metreden yüksek'
        ],
        2,
        'Ek m.9/1 uyarınca yapı ve binalardakiler hariç olmak üzere 15 metreden yüksek kule ve direkler ile bunlara ait zorunlu altyapı unsurları 1/1000 ölçekli uygulama imar planlarında alan fonksiyonu tahdidi olmaksızın bedel, ücret ve harç alınmadan gösterilir.',
        '3194 s. K. Ek m. 9/1'
      ),
      q(18, 2, 'İleri',
        '7534 sayılı Kanunun 8. maddesiyle Ek m.9/1’e eklenen hükme göre, 1/1000 ölçekli imar planı bulunmayan yerlerde 15 metreden yüksek kulenin halihazır haritaya işlenmesi usulü aşağıdakilerden hangisidir?',
        [
          'Kulenin yalnızca 1/25.000 ölçekli haritaya işlenmesi yeterlidir',
          'Kulenin varsa 1/1000 ölçekli halihazır harita üzerine işlenerek, halihazır haritası bulunmayan yerde ise 1.000 metrekare alanı kapsayacak şekilde halihazır harita hazırlatılarak işlenmesi suretiyle ilgili idareye onaylatılır',
          'Halihazır harita hazırlatılmaksızın yalnızca muhtarlık tutanağı ile izin verilir',
          'En az 5.000 metrekarelik alanı kapsayan halihazır harita yaptırılması zorunludur',
          'Ulaştırma ve Altyapı Bakanlığının tek taraflı koordinat beyanıyla işlem tamamlanır'
        ],
        1,
        '7534 s. K. m.8 ile Ek m.9/1’e eklenen cümleye göre 1/1000 imar planı bulunmayan yerlerde kule varsa 1/1000 ölçekli halihazır haritaya, yoksa 1.000 m² alanı kapsayacak şekilde halihazır harita hazırlatılarak işlenmesi suretiyle ilgili idareye onaylatılır.',
        '3194 s. K. Ek m. 9/1'
      ),
      q(18, 3, 'Orta',
        'Ek m.9/2’ye göre 1/1000 ölçekli imar planlarında gösterilen kule ve direkler ile konteyner, kabin, kabinet ve benzeri altyapı unsurları için yapılan ruhsat başvurularında aşağıdakilerden hangisi DOĞRUDUR?',
        [
          'Kule ile konteyner için ayrı ayrı iki yapı ruhsatı düzenlenir ve mimari proje istenir',
          'Yatay ve dikey görünüşü ihtiva eden kroki ile statik ve elektrik projeleri (ve kiralama/kullanım belgesi) dışında belge istenemez; tek ruhsat düzenlenir',
          'Peyzaj projesi, akustik rapor ve zemin etüdü dışındaki projeler aranmaz',
          'Belediye meclisi kararı alınmadan ruhsat verilemez',
          'Yalnızca yapı kullanma izni belgesi alınması yeterlidir, yapı ruhsatı gerekmez'
        ],
        1,
        'Ek m.9/2’ye göre bu ruhsat başvurularında yatay ve dikey görünüşü ihtiva eden kroki ile statik ve elektrik projeleri (ayrıca malik/tasarruf sahibi ile yapılan kiralama veya kullanıma ilişkin belge) dışında proje veya belge istenemez; kule/direk ve konteyner/kabin/kabinet gibi unsurlar için tek ruhsat düzenlenir.',
        '3194 s. K. Ek m. 9/2'
      ),
      q(18, 4, 'İleri',
        'AYM’nin K.2023/109 sayılı iptal kararı sonrasında 7534 sayılı Kanunun 8. maddesiyle yeniden düzenlenen Ek m.9/4’e göre yapı ve binalarda kule, direk ve zorunlu altyapı unsurlarına izin verilebilmesi için yükseklik sınırı ve mühendis raporları bakımından aranan şart aşağıdakilerden hangisidir?',
        [
          'Yüksekliği 15 metreden az olmak ve yalnızca elektrik mühendisi raporu sunmak',
          'Yüksekliği 10 metreden az olmak, statik ve elektrik bakımından sakınca olmadığına dair inşaat ve elektrik/elektronik mühendislerince hazırlanacak rapor ile fenni mesuliyet taahhütnamesi vermek (ayrıca kira/kullanım, BTK koruma mesafesi ve güvenlik sertifikası ile yer seçim belgesi)',
          'Yüksekliği 5 metreden az olmak ve mimar tarafından estetik onay raporu düzenlenmesi',
          'Yüksekliği 12 metreden az olmak ve sadece bina kat maliklerinin salt çoğunluk kararı sunmak',
          'Yüksekliği 8 metreden az olmak ve valilik komisyonu yer tahsis kararı almak'
        ],
        1,
        '7534 s. K. m.8 ile yeniden düzenlenen Ek m.9/4’e göre yapı ve binalarda kule ve direklere; yüksekliği 10 metreden az olmak, statik ve elektrik bakımından sakınca olmadığına dair inşaat ve elektrik/elektronik mühendisleri raporu ve fenni mesuliyet taahhütnamesi, kiralama/kullanım belgesi, BTK koruma mesafesi ve güvenlik sertifikası ile yer seçim belgesi şartlarıyla başkaca şart aranmaksızın izin verilir.',
        '3194 s. K. Ek m. 9/4'
      ),
      q(18, 5, 'İleri',
        'Ek m.9/5’e göre haberleşme istasyonlarına mahsus kule ve direklerin ruhsat harcı, yapı kullanma izni harcı ve izin bedeline esas olan alanı hangi formülle hesaplanır?',
        [
          '[taban alanı × yükseklik]',
          '[taban alanı × (yükseklik / 2)]',
          '[taban alanı × (yükseklik / 5)]',
          '[taban alanı × (yükseklik / 10)]',
          '[taban alanı + yükseklik × 3]'
        ],
        2,
        'Ek m.9/5’e göre ruhsat harcı, yapı kullanma izni harcı ve izin bedeline esas olan kule ve direklerin alanı "[taban alanı * (yükseklik / 5)]" şeklinde hesaplanır ve 2464 s. K. harçları (izin başvurularında toplamı kadar izin belgesi bedeli) dışında harç, ücret veya bedel alınamaz.',
        '3194 s. K. Ek m. 9/5'
      ),
      q(18, 6, 'Orta',
        'Ek m.9/6’ya göre elektronik haberleşme cihazları ile teknik donanımlarında teknoloji değişikliği, ilavesi veya revizyon yapılması durumunda aşağıdakilerden hangisi uygulanır?',
        [
          'Yeniden yapı ruhsatı ve iskan harcı alınır',
          'Bu hususlar için izin veya ruhsat gerekmez; ayrıca proje veya rapor düzenlenmez',
          'Yalnızca elektrik mühendisi tarafından yeni statik rapor hazırlanır',
          'İlgili belediyeden tadilat ruhsatı alınması zorunludur',
          'Mevcut izin bedelinin yarısı yeniden tahsil edilir'
        ],
        1,
        'Ek m.9/6 uyarınca her tür elektronik haberleşme cihazları ile teknik donanım ve bileşenleri izin veya ruhsata tabi değildir; ilk başvuruda statik proje/raporda gösterilir, teknoloji değişikliği, ilavesi veya revizyon halinde ayrıca proje veya rapor düzenlenmez.',
        '3194 s. K. Ek m. 9/6'
      ),
      q(18, 7, 'Temel',
        'Ek m.9/7’ye göre elektronik haberleşme istasyonları için kamu kurum veya kuruluşları tarafından yer kullandırılması hâlinde tahsil edilecek yıllık yer kullanım bedelinin üst sınırı nedir?',
        [
          'Büyükşehirlerde Ulaştırma ve Altyapı Bakanlığı yer seçim belgesi ücretinin 3 katını, diğer yerlerde 2 katını geçemez',
          'Büyükşehir belediyelerinde Ulaştırma ve Altyapı Bakanlığının yer seçim belgesi için belirlediği ücretin 5 katını, diğer yerlerde 3 katını geçemez',
          'Büyükşehirlerde 10 katını, diğer yerlerde 5 katını geçemez',
          'Tüm illerde yer seçim belgesi ücretinin 2 katı ile sınırlıdır',
          'Belediye meclisince belirlenen rayiç bedelin yarısını geçemez'
        ],
        1,
        'Ek m.9/7’ye göre kamu kurum ve kuruluşlarınca yer kullandırılması halinde yıllık yer kullanım bedeli, büyükşehir belediyelerinde Ulaştırma ve Altyapı Bakanlığının yer seçim belgesi için belirlediği ücretin 5 katını, diğer yerlerde 3 katını geçemez; aykırı sözleşmeler geçersizdir.',
        '3194 s. K. Ek m. 9/7'
      ),
      q(18, 8, 'Temel',
        '7421 sayılı Kanunla eklenen Ek m.10’a göre il ve ilçelerde cemevlerinin yapılabilmesi ve yerlerinin tahsisi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Cemevi yapımı için mülkî idare amirinin izni ve imar mevzuatına uygunluk şarttır; cemevi yeri imar mevzuatına aykırı olarak başka maksatlara tahsis edilemez',
          'Cemevleri imar planlarında gösterilemez; yalnızca köy yerleşik alanlarında yapılabilir',
          'Cemevi yapımı için İçişleri Bakanlığından özel kararname çıkarılması zorunludur',
          'Cemevi yerleri belediye meclisinin salt çoğunluğu ile ticaret alanına dönüştürülebilir',
          'Cemevleri her halde yapı ruhsatından ve imar mevzuatından muaftır'
        ],
        0,
        'Ek m.10 uyarınca imar planlarında lüzumlu cemevi yerleri ayrılır; il ve ilçelerde mülkî idare amirinin izni alınmak ve imar mevzuatına uygun olmak şartıyla cemevleri yapılabilir; cemevi yeri imar mevzuatına aykırı olarak başka maksatlara tahsis edilemez.',
        '3194 s. K. Ek m. 10'
      ),
      q(18, 9, 'Orta',
        '7534 sayılı Kanunun 9. maddesiyle eklenen Ek m.11/(b)’ye göre Cumhurbaşkanınca yetkilendirilen alanlar, merkezi idare kamu yatırımları, milli güvenlik, askeri yasak bölgeler, sığınak, enerji ve telekomünikasyon tesislerine ilişkin başvurularda yetkili idarelerce kaç ay içinde ruhsatlandırma yapılmaması halinde ÇŞİDB resen yapı ruhsatı ve yapı kullanma izni vermeye yetkilidir?',
        [
          '15 gün içinde',
          '1 ay içinde',
          '2 ay içinde',
          '3 ay içinde',
          '6 ay içinde'
        ],
        2,
        'Ek m.11/(b) uyarınca Çevre, Şehircilik ve İklim Değişikliği Bakanlığı belirtilen alanlarda her tür etüt, harita, plan ve parselasyonu resen yapma/onaylamanın yanında, başvuru tarihinden itibaren 2 ay içinde yetkili idarelerce ruhsatlandırma yapılmaması halinde resen ruhsat ve yapı kullanma izni vermeye yetkilidir.',
        '3194 s. K. Ek m. 11/(b)'
      ),
      q(18, 10, 'İleri',
        'Ek m.11/(ç)’ye göre kamu veya özel sektör tarafından gerçekleştirilecek yatırımlara ilişkin ilgililerince hazırlanan/hazırlatılan plan ve parselasyonlar yetkili idarece kaç ay içinde onaylanmazsa valiliğin teklifi üzerine Bakanlıkça bedeli mukabilinde yapılabilir; ayrıca başvuru tarihinden itibaren kaç ay içinde yetkili idarece verilmezse Bakanlık resen yapı ruhsatı, yapı kullanma izni ile iş yeri açma ve çalışma ruhsatını verebilir?',
        [
          '1 ay içinde onaylanmayan planlar — 1 ay içinde verilmeyen ruhsatlar',
          '2 ay içinde onaylanmayan planlar — 3 ay içinde verilmeyen ruhsatlar',
          '3 ay içinde onaylanmayan planlar — 2 ay içinde verilmeyen ruhsatlar',
          '6 ay içinde onaylanmayan planlar — 2 ay içinde verilmeyen ruhsatlar',
          '3 ay içinde onaylanmayan planlar — 4 ay içinde verilmeyen ruhsatlar'
        ],
        2,
        'Ek m.11/(ç) uyarınca kamu veya özel sektör yatırımlarında ilgililerince hazırlanan/hazırlatılan ancak yetkili idarece 3 ay içinde onaylanmayan etüt, harita, plan ve parselasyonları valiliğin teklifi üzerine bedeli mukabilinde yapıp onaylamaya; başvuru tarihinden itibaren 2 ay içinde yetkili idarece verilmemesi halinde bedeli mukabilinde resen yapı ruhsatı, yapı kullanma izni ve iş yeri açma ve çalışma ruhsatını vermeye Bakanlık yetkilidir.',
        '3194 s. K. Ek m. 11/(ç)'
      ),
      q(18, 11, 'Orta',
        'Ek m.11/(c)’ye göre aşağıdaki uygulamaların hangisinde her tür ve ölçekteki plan, parselasyon, ruhsat ve yapı kullanma izinlerini verme ile kat mülkiyetinin kurulmasını sağlama yetkisi ÇŞİDB’nin görev ve yetkileri arasında sayılmıştır?',
        [
          'Yalnızca belediyelerin yaptırdığı semt pazarları ve kapalı otoparklar',
          '2985 sayılı Toplu Konut Kanunu ile 775 sayılı Gecekondu Kanunu uyarınca TOKİ tarafından yapılan uygulamalar ve Bakanlıkça belirlenen şehrin marka değerini artıracak özel proje alanları',
          'Sadece organize sanayi bölgeleri içindeki özel fabrika binaları',
          'Köy yerleşik alanı içinde yapılan tek katlı bağ evleri',
          'Özel şahısların tarım arazilerinde kurduğu entegre olmayan seralar'
        ],
        1,
        'Ek m.11/(c) uyarınca şehirlerin marka değerini artırmaya yönelik Bakanlıkça belirlenen özel proje alanları ile 2985 sayılı Toplu Konut Kanunu ve 775 sayılı Gecekondu Kanunu uyarınca TOKİ tarafından yapılan uygulamalara ilişkin her tür etüt, harita, plan, parselasyon, ruhsat, yapı kullanma izni ve kat mülkiyeti işlemleri Bakanlığın görev ve yetkileri arasındadır.',
        '3194 s. K. Ek m. 11/(c)'
      ),
      q(18, 12, 'Orta',
        'Ek m.11’e göre Çevre, Şehircilik ve İklim Değişikliği Bakanlığının görev ve yetkileri kapsamında aşağıdakilerden hangisi YANLIŞTIR?',
        [
          '2302 sayılı Kanunun 3. maddesi ile belirlenen Atatürk Kültür Merkezi alanına ilişkin iyileştirme ve ihya işlerinde Kültür ve Turizm Bakanlığının da görüşü alınarak plan ve ruhsatlandırma yapmak',
          '6306 sayılı Kanun kapsamında kalan alanlarda yapılan her tür ve ölçekteki plan, arazi ve arsa düzenlemesi ile kentsel tasarım projelerini onaylamak',
          'Mahalli idareleri düzenleyen kanunların uygulanması ile ilgili tereddütleri gidermek, düzenleyici ve yönlendirici işlemler yapmak',
          'Bakanlığın görev alanına giren konularda mimarlık ve mühendislik meslek kuruluşlarını denetlemek',
          'Yaptığı veya onayladığı planlar için hiçbir şart altında plan inceleme ve işlem hizmet bedeli almamak'
        ],
        4,
        'Ek m.11/(d) uyarınca Bakanlık yaptığı veya onayladığı her tür ve ölçekteki plana ilişkin plan inceleme ve işlem hizmet bedeli alır ve bu bedeli ilgili yılın Döner Sermaye Birim Fiyat Listesini dikkate alarak hesaplar. Diğer seçenekler (e), (g), (f) ve (ı) bentlerinde açıkça sayılmıştır.',
        '3194 s. K. Ek m. 11/(d)–(ı)'
      ),
      q(18, 13, 'İleri',
        'Ek m.11/(ğ)’ye göre Cumhurbaşkanınca belirlenen proje kapsamı içerisinde kalmak kaydıyla özel kişi veya kuruluşlara ait arazilerin yeniden fonksiyon kazandırılıp geliştirilmesine yönelik etüt, harita, plan ve parselasyon işlemlerinin Bakanlıkça yapılabilmesi hangi şarta bağlıdır?',
        [
          'Özel kişi veya kuruluşların muvafakatlerinin alınması şartına',
          'Taşınmazın en az 5.000 m² büyüklükte olması şartına',
          'İlgili ilçe belediye meclisinin üçte iki karar yeter sayısına',
          'Öncelikle 18. maddeye göre %45 DOP kesintisi yapılmış olmasına',
          'Taşınmaz üzerinde daha önce yapı kullanma izni alınmış olmasına'
        ],
        0,
        'Ek m.11/(ğ) uyarınca Cumhurbaşkanınca belirlenen proje kapsamında kamuya ait tescilli/tescil dışı araziler yanında, "muvafakatleri alınmak koşuluyla özel kişi veya kuruluşlara ait arazilerin" yeniden fonksiyon kazandırılıp geliştirilmesine yönelik her tür ve ölçekte etüt, harita, plan, kamulaştırma ve parselasyon işlemleri Bakanlıkça yapılabilir.',
        '3194 s. K. Ek m. 11/(ğ)'
      ),
      q(18, 14, 'Temel',
        '21/7/2025 tarihli ve 7557 sayılı Kanunun 14. maddesiyle 3194 sayılı Kanuna eklenen Ek m.12’ye göre toplam yüz ölçümü kaç metrekareden büyük parklarda eşdeğer alan ayrılmaksızın ve imar planı değişikliği yapılmadan belirli sağlık tesisleri için yer tahsisi yapılabilir?',
        [
          '1.000 metrekareden büyük parklarda',
          '1.500 metrekareden büyük parklarda',
          '2.000 metrekareden büyük parklarda',
          '2.500 metrekareden büyük parklarda',
          '5.000 metrekareden büyük parklarda'
        ],
        3,
        '7557 s. K. m.14 ile eklenen Ek m.12/1 uyarınca toplam yüz ölçümü 2.500 metrekareden büyük parklarda eşdeğer alan ayrılmaksızın ve imar planı değişikliği yapılmadan Sağlık Bakanlığının talebi üzerine yetkili idare veya ÇŞİDB tarafından yer tahsisi yapılabilir.',
        '3194 s. K. Ek m. 12/1'
      ),
      q(18, 15, 'Temel',
        'Ek m.12/1’e göre parklarda eşdeğer alan ayrılmadan ve imar planı değişikliği yapılmadan yer tahsisi yapılabilecek sağlık tesisleri aşağıdakilerden hangisidir?',
        [
          'Şehir hastanesi, eğitim araştırma hastanesi ve diyaliz merkezi',
          'Acil sağlık hizmetleri istasyonu, sağlıklı hayat merkezi ve aile sağlığı merkezi',
          'Özel poliklinik, tıp merkezi ve eczane',
          'Ağız ve diş sağlığı hastanesi ile fizik tedavi rehabilitasyon kompleksi',
          'Kan bankası genel müdürlüğü ve tıbbi atık sterilizasyon tesisi'
        ],
        1,
        'Ek m.12/1’de tahsis yapılabilecek tesisler sınırlı olarak "acil sağlık hizmetleri istasyonu, sağlıklı hayat merkezi ve aile sağlığı merkezi" şeklinde sayılmıştır.',
        '3194 s. K. Ek m. 12/1'
      ),
      q(18, 16, 'İleri',
        'Ek m.12/2’ye göre yüz ölçümü 2.500 metrekareden 5.000 metrekareye kadar olan parklarda yapılacak tahsis işleminde uygulanacak yapı ölçüsü sınırı nedir?',
        [
          '250 m² taban alanı ve 2 kat sınırı uygulanır',
          'Muvakkat yapı ölçülerini aşmamak kaydıyla tahsis yapılır',
          '100 m² taban alanı ve tek kat sınırı uygulanır',
          'Toplam park alanının %10’unu geçmemek üzere serbest yapılaşma uygulanır',
          '150 m² taban alanı ve 5,50 m yükseklik sınırı uygulanır'
        ],
        1,
        'Ek m.12/2 uyarınca yüz ölçümü 2.500 m²’den 5.000 m²’ye kadar olan parklarda muvakkat yapı ölçülerini aşmamak kaydıyla tahsis yapılır.',
        '3194 s. K. Ek m. 12/2'
      ),
      q(18, 17, 'İleri',
        'Ek m.12/2’ye göre yüz ölçümü 5.000 metrekareden büyük parklarda yapılacak sağlık tesisleri için taban alanı, kat adedi ve bina yüksekliği üst sınırları sırasıyla kaçtır?',
        [
          '150 m² taban alanı — kat adedi 1 — bina yüksekliği 4,50 m',
          '200 m² taban alanı — kat adedi 2 — bina yüksekliği 6,50 m',
          '250 m² taban alanı — kat adedi 2 — bina yüksekliği 7,50 m',
          '300 m² taban alanı — kat adedi 3 — bina yüksekliği 9,50 m',
          '500 m² taban alanı — kat adedi 2 — bina yüksekliği 8,50 m'
        ],
        2,
        'Ek m.12/2’ye göre 5.000 m²’den büyük parklarda yapılacak sağlık tesislerinde 250 m² taban alanı, kat adedi 2 ve bina yüksekliği 7,50 metreden fazla olamaz.',
        '3194 s. K. Ek m. 12/2'
      ),
      q(18, 18, 'İleri',
        'Ek m.12/2’ye göre parklarda yapılacak sağlık tesisleri için tahsis edilen alan büyüklüğünün üst sınırı nasıl belirlenir?',
        [
          'Toplam park alanının en fazla %5’i kadar',
          'Taban alanının iki katını geçmeyecek şekilde Sağlık Bakanlığınca talep edilen yüz ölçümü kadar',
          'Taban alanının üç katını geçmeyecek şekilde valilikçe takdir edilen alan kadar',
          'En fazla 1.000 m² sabit alan olarak',
          'Yalnızca bina oturum alanı kadar, bahçe payı hariç'
        ],
        1,
        'Ek m.12/2 gereğince tahsis edilen alan büyüklüğü, "taban alanının iki katını geçmeyecek şekilde Sağlık Bakanlığınca talep edilen yüz ölçümü kadar" yapılır.',
        '3194 s. K. Ek m. 12/2'
      ),
      q(18, 19, 'Orta',
        'Ek m.12/3’e göre parklarda sağlık tesisi amacıyla tahsis edilen yerler ile bu amaçla inşa edilen binaların başka amaçla kullanılması veya devredilmesi halinde hangi yaptırım uygulanır?',
        [
          'İmar kirliliği nedeniyle iki kat emlak vergisi tahakkuk ettirilir',
          'Yapılan tahsis kaldırılır',
          'Sağlık Bakanlığından %90 değer artış payı tahsil edilir',
          'Tesis belediyeye bedelsiz devredilerek işletmeye devam edilir',
          'Yalnızca 10.000 TL idari para cezası kesilir'
        ],
        1,
        'Ek m.12/3 uyarınca bu madde kapsamında tahsis edilen yerler ile bu amaçla inşa edilen binalar devredilemez ve başka bir amaçla kullanılamaz; bu yerlerin devredilmesi veya tahsis edilen amaca aykırı kullanılması halinde yapılan tahsis kaldırılır.',
        '3194 s. K. Ek m. 12/3'
      ),
      q(18, 20, 'Orta',
        '3194 sayılı Kanun Ek m.9–12 düzenlemelerinin yetki dağılımı bakımından aşağıdakilerden hangisi yanlıştır?',
        [
          'Ek m.9 kapsamındaki yönetmelik Ulaştırma ve Altyapı Bakanlığının uygun görüşü alınarak ÇŞİDB’ce düzenlenir',
          'Ek m.10 uyarınca cemevi yapımı il ve ilçelerde mülki idare amirinin iznine ve imar mevzuatına uygunluğa tabidir',
          'Ek m.11 uyarınca ÇŞİDB akaryakıt ve LPG istasyonlarına ilişkin planların esaslarını belirlemeye yetkilidir',
          'Ek m.12 kapsamındaki park tahsisi Sağlık Bakanlığının talebi üzerine yalnızca ilçe belediyesince yapılabilir, ÇŞİDB’nin tahsis yetkisi yoktur',
          'Ek m.11/(b) kapsamında ÇŞİDB genel sığınak alanlarının planlarını resen yapabilir'
        ],
        3,
        'Ek m.12/1’de tahsis yetkisi "Sağlık Bakanlığının talebi üzerine yetkili idare veya Çevre, Şehircilik ve İklim Değişikliği Bakanlığı" tarafından kullanılabilir olarak düzenlenmiştir; yalnızca ilçe belediyesine münhasır değildir.',
        '3194 s. K. Ek m. 9–12'
      ),
    ],
  },
  {
    id: 'kanun-3194-test-19',
    testNumber: 19,
    title: 'Test 19 · Geçici Maddeler, Yapı Kayıt Belgesi, Yürürlük ve Yürütme',
    articleRange: '3194 s. K. Geçici m. 1–25, m. 49–50',
    focusSummary: 'Geçici m.1–5 (örfü belde-paftos tasfiyesi 1/5 ve 1/4 + 3 yıl), Geçici m.7 Boğaziçi çekme kat iblağı, Geçici m.11 ve 15 geçici abonelikler (5 yıl), Geçici m.16 Yapı Kayıt Belgesi (%3/%5/2 katı, Hazine satışı peşin %20 ve 5 yıl, muafiyet bölgeleri ve AYM iptalleri), Geçici m.17–25 (yençok: serbest 1/7/2021, güçlendirme 4708 denetimi, 7534 baz istasyonları, çoklu yapı muvafakati), m.49 yürürlük ve m.50 yürütme.',
    durationMinutes: 25,
    questions: [
      q(19, 1, 'Orta',
        '3194 sayılı Kanun Geçici m.5’e göre tasfiye olunan gedik ve zeminlerde (örfü belde-paftos) zemin hakkı bedelinin oranı ve ödeme şekli aşağıdakilerden hangisidir?',
        [
          'Son emlak vergi değerinin 1/3’ü; tamamı peşin ödenir',
          'Zemine ait son emlak vergi değerinin 1/5’i; 1/4’ü peşin, bakiyesi en geç 3 yıl içinde yıllık eşit taksitlerle (bankaca vadesiz mevduat faizi uygulanarak)',
          'Rayiç bedelin %10’u; 5 yıl içinde altı aylık taksitlerle',
          'Son emlak vergi değerinin yarısı; 1/2’si peşin, kalanı 2 yılda',
          'Son emlak vergi değerinin 1/10’u; 4 yılda kanuni faizle'
        ],
        1,
        'Geçici m.5 uyarınca zemin hakkı bedeli ait olduğu taşınmaz malın zemine ait son emlak vergi değerinin 1/5’idir. Bedelin 1/4’ü peşin, bakiyesi en geç 3 yıl içinde yıllık eşit taksitlerle ödenir ve bu bedele bankaca vadesiz mevduat faizi uygulanır (peşin miktar ve taksitler 40.000 TL’den az olamaz).',
        '3194 s. K. Geçici m. 5'
      ),
      q(19, 2, 'Temel',
        'Geçici m.4’e göre Kanunun yürürlüğe girmesinden önce tapuda müşterek giriş olarak tescil edilip fiilen kamu tarafından yol olarak kullanılan tapu kaydı yol olarak terkin edilmeyen gayrimenkullerin imar planında kamu hizmet ve tesislerine ayrılanları kimin kararıyla ve nasıl terkin edilir?',
        [
          'Maliklerin tamamının yazılı muvafakatiyle tapu müdürlüğünce',
          'Belediye ve mücavir alan sınırları içinde belediye encümeni, dışında il idare kurulu kararı ile muvafakat aranmaksızın tapuda terkin edilir',
          'Belediye meclisi kararıyla ve kamulaştırma bedeli ödenerek',
          'Sulh hukuk mahkemesi kararıyla',
          'Bakanlık onayı ve valilik komisyonu kararıyla'
        ],
        1,
        'Geçici m.4 uyarınca bu taşınmazların imar planında kamu hizmet ve tesislerine ayrılanları belediye ve mücavir alan sınırları içinde belediye encümeni, dışında ise il idare kurulu kararı ile muvafakat aranmaksızın imar planındaki tahsis amacına uygun olarak tapuda terkin edilir.',
        '3194 s. K. Geçici m. 4'
      ),
      q(19, 3, 'Orta',
        'Geçici m.11 (7417 sayılı Kanunla değişik) uyarınca hangi tarihe kadar yapı ruhsatı alınmış ve buna göre yapılmış olup kullanma izni alınmayan yapılara geçici su ve/veya elektrik bağlanabilir ve ruhsat şartı hangi tarihten önce yapılan yapılar için uygulanmaz?',
        [
          '31/12/2017 tarihine kadar ruhsat — 1/11/2015 öncesi için muafiyet',
          '1/7/2022 tarihine kadar yapı ruhsatı — 31/12/2021 tarihinden önce yapılmış yapılar için ruhsat şartı uygulanmaz',
          '1/1/2020 tarihine kadar yapı ruhsatı — 12/10/2004 öncesi için muafiyet',
          '1/6/2019 tarihine kadar yapı ruhsatı — 31/12/2017 öncesi için muafiyet',
          '1/7/2021 tarihine kadar yapı ruhsatı — 1/1/2012 öncesi için muafiyet'
        ],
        1,
        '7417 s. K. m.39 ile değişik Geçici m.11’e göre 1/7/2022 tarihine kadar yapı ruhsatı alınmış ve buna göre yapılmış olup kullanma izni olmayan yapılara geçici su ve/veya elektrik bağlanabilir; yapı ruhsatı alınmış olma şartı 31/12/2021 tarihinden önce yapılmış olan yapılarla ilgili olarak uygulanmaz.',
        '3194 s. K. Geçici m. 11'
      ),
      q(19, 4, 'Orta',
        'Geçici m.15’e göre 6306 sayılı Kanun uyarınca riskli alan, 5393 sayılı Kanun m.73 uyarınca kentsel dönüşüm ve gelişim alanı ve 5366 sayılı Kanun uyarınca yenileme alanı olarak belirlenen alanlarda yapı ruhsatı veya kullanma izni bulunmayan yapılara geçici elektrik, su ve doğal gaz aboneliği hangi tarih öncesi yapılar için ve en fazla ne kadar süreyle yapılabilir?',
        [
          '31/12/2017 öncesi yapılar — en fazla 3 yıl',
          '1/11/2015 tarihinden önce yapılmış yapılar — dönüşüm ve yenileme uygulamalarına muvafakat verilmesi koşuluyla en fazla 5 yıl',
          '12/10/2004 öncesi yapılar — en fazla 2 yıl',
          '31/12/2021 öncesi yapılar — süresiz olarak',
          '1/7/2022 öncesi yapılar — en fazla 10 yıl'
        ],
        1,
        'Geçici m.15 uyarınca bu hüküm 1/11/2015 tarihinden önce yapılmış yapılara uygulanır; dönüşüm ve yenileme uygulamalarına muvafakat verilmesi koşuluyla geçici abonelik yapılır ve süresi 5 yılı geçemez (uygulama uzasa dahi 5 yılı geçmemek üzere devam eder).',
        '3194 s. K. Geçici m. 15'
      ),
      q(19, 5, 'Temel',
        'Geçici m.16 (Yapı Kayıt Belgesi) düzenlemesine göre yapı kayıt belgesi başvurusunda esas alınan tarihler ve kayıt bedeli oranları (konut / ticari) aşağıdakilerden hangisidir?',
        [
          '31/12/2018 öncesi yapılar — konutlarda %2, ticaride %4',
          '31/12/2017 tarihinden önce yapılmış yapılar (31/10/2018 başvuru, 31/12/2018 ödeme) — arsa emlak değeri ile yaklaşık maliyet toplamı üzerinden konutlarda %3, ticari kullanımlarda %5',
          '1/11/2015 öncesi yapılar — konutlarda %4, ticaride %6',
          '31/12/2019 öncesi yapılar — konutlarda %3, ticaride %8',
          '31/12/2017 öncesi yapılar — konutlarda %5, ticaride %10'
        ],
        1,
        'Geçici m.16’ya göre 31/12/2017 tarihinden önce yapılmış yapılar için 31/10/2018 tarihine kadar başvurulup 31/12/2018’e kadar ödenen kayıt bedeli; arsanın emlak vergi değeri ile yapının yaklaşık maliyet bedelinin toplamı üzerinden konutlarda %3, ticari kullanımlarda %5 oranındadır.',
        '3194 s. K. Geçici m. 16/1–2'
      ),
      q(19, 6, 'Orta',
        'Geçici m.16/5’e göre Yapı Kayıt Belgesi ile maliklerin tamamının muvafakatinin bulunması ve imar planlarında umumi hizmet alanlarına denk gelen alanların terk edilmesi halinde yapı kullanma izin belgesi aranmaksızın cins değişikliği ve kat mülkiyeti tesis edilmesinde ne kadar bedel ödenir?',
        [
          'Kayıt bedeli dışında ayrıca ek bedel ödenmez',
          'Kayıt bedelinin yarısı (%50’si) kadar ilave bedel ödenir',
          'İkinci fıkrada belirtilen kayıt bedelinin iki katı ödenir',
          'Taşınmazın rayiç bedelinin %10’u ödenir',
          'Kayıt bedelinin üç katı ödenir'
        ],
        2,
        'Geçici m.16/5 uyarınca yapı kullanma izin belgesi aranmaksızın cins değişikliği ve kat mülkiyeti tesis edilmesi halinde, ikinci fıkrada belirtilen bedelin iki katı ödenir.',
        '3194 s. K. Geçici m. 16/5'
      ),
      q(19, 7, 'İleri',
        'Geçici m.16/7 (7394 sayılı Kanunla eklenen ödeme hükümleri dahil) uyarınca Hazineye ait taşınmazlar üzerine inşa edilmiş Yapı Kayıt Belgeli yapıların satışında peşin/taksit indirimleri ve gelir paylaşımı bakımından aşağıdakilerden hangisi doğrudur?',
        [
          'Tamamı peşin ödemede %20, en az yarısının ödenmesinde %10 indirim; taksitte en az %10 peşin ve 5 yıla kadar taksit (kanuni faiz yarısı); gelirin %25’i dönüşüm projeleri özel hesabına, kalanı (%75) genel bütçeye',
          'Tamamı peşin ödemede %10 indirim; 3 yıl taksit; gelirin tamamı belediyeye',
          'Peşin ödemede %25 indirim; 10 yıl faizsiz taksit; gelirin %50’si dönüşüm hesabına',
          'İndirim uygulanmaz; 2 yıl içinde tam kanuni faizle ödenir',
          'Belediye taşınmazlarında olduğu gibi gelirlerin %100’ü TOKİ’ye aktarılır'
        ],
        0,
        'Geçici m.16/7 uyarınca Hazine taşınmazlarının satışında tamamı peşin ödemede %20, en az yarısının ödenmesinde %10 indirim uygulanır; taksitli satışlarda en az %10 peşin ve kalan 5 yıla kadar kanuni faiz oranının yarısıyla taksitlendirilir; gelirin %25’i Bakanlığın dönüşüm projeleri özel hesabına, kalanı genel bütçeye kaydedilir.',
        '3194 s. K. Geçici m. 16/7'
      ),
      q(19, 8, 'Orta',
        'Geçici m.16/7–9’a göre Yapı Kayıt Belgesi kapsamındaki taşınmaz satışları ve istisnalar hakkında aşağıdakilerden hangisi YANLIŞTIR?',
        [
          '2981 sayılı Kanuna göre tapu tahsis belgesi alınmış ve arsa bedelleri ödenmişse ayrıca satış bedeli alınmaz',
          'Satışa konu kısımlardan yapı kayıt belgesi tarihi ile satış tarihi arasındaki dönem için ecrimisil alınmaz',
          'Belediyelere ait taşınmazlar üzerine inşa edilmiş yapılarda belediyelerce rayiç bedel üzerinden doğrudan satış yapılır',
          'Üçüncü kişilere ait özel mülkiyete konu taşınmazlarda bulunan yapılar ile Hazineye ait sosyal donatı için tahsisli arazilerdeki yapılara da Yapı Kayıt Belgesi ile mülkiyet devri yapılır',
          '2960 s. K. Boğaziçi sahil şeridi ve öngörünüm bölgesi, İstanbul tarihi yarımada ve Gelibolu Tarihi Alanında Geçici m.16 hükümleri uygulanmaz'
        ],
        3,
        'Geçici m.16/9 uyarınca üçüncü kişilere ait özel mülkiyete konu taşınmazlarda bulunan yapılar ile Hazineye ait sosyal donatı için tahsisli araziler üzerinde bulunan yapılar Geçici m.16 hükümlerinden yararlandırılmaz.',
        '3194 s. K. Geçici m. 16/7–11'
      ),
      q(19, 9, 'Orta',
        'Geçici m.17’ye göre yürürlükteki 1/25.000 ölçekli çevre düzeni planları kaç yıl içinde üst ölçekli çevre düzeni planı veya nazım imar planına dönüştürülür?',
        [
          '2 yıl içinde',
          '3 yıl içinde',
          '5 yıl içinde',
          '7 yıl içinde',
          '10 yıl içinde'
        ],
        2,
        'Geçici m.17 uyarınca yürürlükteki 1/25.000 ölçekli çevre düzeni planları 5 yıl içinde üst ölçekli çevre düzeni planı veya nazım imar planına dönüştürülür; bu süre içinde bu planlarda revizyon yapılamaz.',
        '3194 s. K. Geçici m. 17'
      ),
      q(19, 10, 'İleri',
        'Geçici m.18 uyarınca Antalya ili Aksu ilçesi sınırları içindeki Çalkaya Bölgesi kentsel dönüşüm ve gelişim proje alanlarında parselasyon planlarında gerekli görülmesi halinde imar uygulaması sonucu oluşmuş parsellerden en fazla yüzde kaçı aşmamak kaydıyla eşit oranda ilave DOP kesintisi yapılabilir ve planları hangi idare onaylar?',
        [
          '%2’yi aşmamak kaydıyla — Aksu Belediyesi',
          '%5’i aşmamak kaydıyla — Antalya Büyükşehir Belediyesi',
          '%10’u aşmamak kaydıyla — Çevre, Şehircilik ve İklim Değişikliği Bakanlığı',
          '%15’i aşmamak kaydıyla — Antalya Valiliği',
          '%45’i aşmamak kaydıyla — TOKİ'
        ],
        1,
        'Geçici m.18’e göre bu alandaki her ölçekteki imar ve parselasyon planları Antalya Büyükşehir Belediyesince yapılır/onanır ve gerekli görülmesi halinde imar uygulaması sonucu oluşmuş parsellerden %5’i aşmamak kaydıyla eşit oranda ilave düzenleme ortaklık payı kesintisi yapılabilir.',
        '3194 s. K. Geçici m. 18'
      ),
      q(19, 11, 'Orta',
        'Geçici m.19’a göre yürürlüğe girdiği tarihten önce onaylanmış ancak tescil işlemi tamamlanmamış parselasyon planlarında hesaplanmış olan DOP ve KOP kesintilerine göre yürütülen iş ve işlemlere kaç yıl süreyle devam edilir?',
        [
          '1 yıl süreyle',
          '2 yıl süreyle',
          '3 yıl süreyle',
          '5 yıl süreyle',
          '6 ay süreyle'
        ],
        1,
        'Geçici m.19 uyarınca bu maddenin yürürlüğe girdiği tarihten önce onaylanmış ancak tescil işlemi tamamlanmamış parselasyon planlarında hesaplanmış olan DOP ve KOP kesintilerine göre yürütülen iş ve işlemlere 2 yıl süreyle devam edilir.',
        '3194 s. K. Geçici m. 19'
      ),
      q(19, 12, 'Temel',
        'Geçici m.20’ye göre ilgili idareler mer’i imar planlarında bina yükseklikleri yençok: serbest olarak belirlenmiş alanlardaki plan değişikliklerini ve revizyonlarını en geç hangi tarihe kadar meclis kararı ile yapmakla yükümlü tutulmuştur?',
        [
          '1/6/2020 tarihine kadar',
          '1/1/2021 tarihine kadar',
          '1/7/2021 tarihine kadar',
          '31/12/2021 tarihine kadar',
          '1/7/2022 tarihine kadar'
        ],
        2,
        'Geçici m.20 uyarınca ilgili idareler 1/7/2021 tarihine kadar meclis kararı ile plan değişikliklerini ve revizyonlarını yapmakla yükümlüdür; plan değişikliği ve revizyonu yapılıncaya kadar yapı ruhsatı düzenlenemez.',
        '3194 s. K. Geçici m. 20'
      ),
      q(19, 13, 'İleri',
        'Geçici m.21’e göre Yapı Kayıt Belgesi alınan yapılar ile 7269 sayılı Kanun m.13/(b) kapsamında ıslahı mümkün hasarlı yapılarda güçlendirme izni hakkında aşağıdakilerden hangisi YANLIŞTIR?',
        [
          'İlave inşaat alanı ihdas edilmemek şartıyla 634 sayılı Kat Mülkiyeti Kanununa göre güçlendirme kararı alınarak güçlendirme yapılabilir',
          'Güçlendirilecek yapının bulunduğu taşınmaz belediye veya Hazineye ait ise taşınmaz satın alınmadıkça güçlendirme yapılamaz',
          'Yapı üçüncü kişilere ait taşınmazlara tecavüzlü ise üçüncü şahısların muvafakati aranır',
          'Yapılacak güçlendirme iş ve işlemleri 4708 sayılı Yapı Denetimi Hakkında Kanun kapsamındaki yapı denetim kuruluşlarının denetimine tabidir',
          'Bu madde hükümleri 2863 sayılı Kültür ve Tabiat Varlıklarını Koruma Kanunu kapsamındaki tescilli kültür varlığı yapılar için de öncelikle uygulanır'
        ],
        4,
        'Geçici m.21’in son fıkrasına göre bu madde hükümleri 21/7/1983 tarihli ve 2863 sayılı Kültür ve Tabiat Varlıklarını Koruma Kanunu kapsamındaki yapılar hakkında uygulanmaz.',
        '3194 s. K. Geçici m. 21'
      ),
      q(19, 14, 'Orta',
        'Geçici m.22 ve Geçici m.23 uyarınca aşağıdaki ifadelerden hangisi doğrudur?',
        [
          'Geçici m.22 uyarınca Bakanlığın m.32/5 kapsamındaki resen yıkım yetkisi, maddenin yürürlüğe girmesinden önce ilgili idaresince yıkım kararı alınmış yapılar hakkında da uygulanır',
          'Geçici m.22 uyarınca m.32/5’in ikinci–beşinci cümleleri, maddenin yürürlüğe girmesinden önce ilgili idaresince yıkım kararı alınmış yapılar hakkında uygulanmaz',
          'Geçici m.23’te 7226 sayılı Kanuna göre fazla tahsil edilen para cezaları iade edilmez',
          'Geçici m.23 kapsamındaki iade talepleri en geç 1/1/2025 tarihine kadar yapılabilir',
          'Geçici m.23 kapsamındaki iadeler beş yıllık taksitlerle gerçekleştirilir'
        ],
        1,
        'Geçici m.22 uyarınca 32. maddenin beşinci fıkrasının 2., 3., 4. ve 5. cümleleri (Bakanlıkça resen yıkım ve %100 fazlasıyla tahsil hükümleri), bu maddenin yürürlüğe girdiği tarihten önce ilgili idaresi tarafından yıkım kararı alınmış yapılar hakkında uygulanmaz.',
        '3194 s. K. Geçici m. 22–23'
      ),
      q(19, 15, 'İleri',
        '7534 sayılı Kanunun 10. maddesiyle Geçici m.24’te yapılan değişikliğe göre, daha önce harç/izin bedeli ödenmiş olması halinde yeniden harç/izin bedeli alınmaksızın ve 2/7/2004 ile 1/10/2009 tarihleri arasında kurulmuş olan elektronik haberleşme istasyonları için işletmecilerin ilgili idareye başvuru süresi nedir?',
        [
          '6 ay içinde',
          '1 yıl içinde',
          '2 yıl içinde',
          '3 yıl içinde',
          '5 yıl içinde'
        ],
        1,
        '7534 s. K. m.10 ile değişik Geçici m.24/3 uyarınca 2/7/2004 ile 1/10/2009 tarihleri arasında kurulmuş elektronik haberleşme istasyonlarına Ek m.9/1 ve 2 uyarınca alınacak izin veya ruhsatlar için maddenin yürürlüğe girdiği tarihten itibaren işletmeciler 1 yıl içinde ilgili idareye başvurur ve başvuru süresi içinde belgeler tamamlanırsa izin/ruhsat verilmiş sayılır.',
        '3194 s. K. Geçici m. 24/3'
      ),
      q(19, 16, 'İleri',
        'Geçici m.24/4’te (AYM’nin K.2023/109 sayılı iptali sonrası kalan haliyle) Ek m.9 öncesi yapılmış kule ve direkler için m.32 ve m.42 uyarınca alınmış idari para cezaları bakımından hangi kural geçerlidir?',
        [
          'Ödenmemiş idari para cezaları tahsil edilmez; ancak ödenmiş olan idari para cezaları iade edilmez',
          'Hem ödenmemiş hem ödenmiş tüm para cezaları faiziyle iade edilir',
          'İdari para cezalarının yarısı tahsil edilir',
          'Sadece yıkım kararları kaldırılır, para cezalarının tamamı tahsil edilir',
          '2004 öncesi tüm baz istasyonları cezaya bakılmaksızın derhal mühürlenir'
        ],
        0,
        'AYM’nin K.2023/109 iptali sonrasında Geçici m.24/4’ün yürürlükteki hükmü şöyledir: Ek m.9’un yürürlüğe girdiği tarihten önce yapılmış olan kule ve direkler için 32 ve 42. maddeler uyarınca alınmış idari para cezaları tahsil edilmez; ancak ödenmiş olan idari para cezaları iade edilmez.',
        '3194 s. K. Geçici m. 24/4'
      ),
      q(19, 17, 'İleri',
        '7410 sayılı Kanunla eklenen Geçici m.25’e göre birden fazla yapı için ruhsat alınarak inşaata başlanmış ve kat irtifakı kurulmuş ancak bir kısmı tamamlanmadan süre nedeniyle ilk ruhsatı hükümsüz hale gelmiş parsellerdeki eksik kalan yapılar için yapılacak yeniden ruhsat başvurularında muvafakat ve proje değişikliği kuralı nedir?',
        [
          'Tüm parseldeki bütün bağımsız bölüm maliklerinin muvafakati aranır ve statik proje hiç değiştirilemez',
          'Ruhsat eki onaylı statik projesinde deprem güvenliği bakımından yapılması zorunlu olan değişiklikler hariç, yapı projelerinde değişiklik olmaksızın yapılacak yeniden ruhsat başvurularında yalnızca ruhsat başvurusunda bulunulan ilgili yapı maliklerinin tamamının muvafakati aranır',
          'Kat maliklerinin salt çoğunluğunun kararı ile yeni mimari proje onaylanarak ruhsat alınır',
          'Eksik kalan yapılar ruhsat süresine bakılmaksızın ruhsatsız tamamlanır',
          'Yapı maliklerinin muvafakati olmaksızın müteahhidin tek taraflı başvurusu yeterlidir'
        ],
        1,
        'Geçici m.25 uyarınca bu kapsamdaki eksik kalan yapılar için ruhsat eki onaylı statik projesinde deprem güvenliği bakımından yapılması zorunlu olan değişiklikler hariç, yapı projelerinde herhangi bir değişiklik olmaksızın yapılacak yeniden ruhsat başvurularında "ruhsat başvurusunda bulunulan ilgili yapı maliklerinin tamamının muvafakati" aranır.',
        '3194 s. K. Geçici m. 25'
      ),
      q(19, 18, 'Orta',
        'Geçici m.10 ve Geçici m.13 hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Geçici m.10 kapsamında elektrik/su/telefon bağlanması kazanılmış hak teşkil eder',
          'Geçici m.13’e göre verilen geçici yetki belgeleri 1/1/2012 tarihinden itibaren sürekli yetki belgesine dönüştürülür',
          'Geçici m.14 kapsamında belediye imar yönetmeliklerinin 3 yıl içinde uyumlu hale getirilmesi öngörülmüştür',
          'Geçici m.8 yönetmeliklerin çıkarılma süresini 1 yıl olarak belirlemiştir',
          'Geçici m.7’de çekme kat iblağında kazanılan alan için hiçbir ödeme yapılmaz'
        ],
        1,
        'Geçici m.13 uyarınca verilen geçici ustalık yetki belgeleri 1/1/2012 tarihinden itibaren sürekli yetki belgesine dönüştürülür. (Geçici m.10 kazanılmış hak teşkil etmez; Geçici m.14 süresi 1 yıl; Geçici m.8 yönetmelik süresi 6 ay; Geçici m.7’de diğer kat maliklerine ödeme yapılır.)',
        '3194 s. K. Geçici m. 7, 8, 10, 13, 14'
      ),
      q(19, 19, 'Temel',
        '3194 sayılı Kanunun 49. maddesine göre Kanunun 43/b, c, d, e; 46; 47 ve 48. maddeleri ile Geçici 7. maddesi dışındaki diğer maddeleri yayımını takiben ne kadar süre sonra yürürlüğe girer?',
        [
          'Yayımı tarihinde derhal',
          '1 ay sonra',
          '3 ay sonra',
          '6 ay sonra',
          '1 yıl sonra'
        ],
        3,
        'm.49 uyarınca Kanunun 43/b, c, d, e; 46; 47 ve 48. maddeleri ile geçici 7. maddesi yayımı tarihinde; diğer maddeleri ise yayımını takiben 6 ay sonra yürürlüğe girer.',
        '3194 s. K. m. 49'
      ),
      q(19, 20, 'Temel',
        '3194 sayılı Kanunun 50. maddesine göre Kanun hükümlerini yürütmekle yetkili makam metinde hangisi olarak gösterilmiştir?',
        [
          'Bayındırlık ve İskan Bakanı',
          'Bakanlar Kurulu',
          'İçişleri Bakanı',
          'Türkiye Büyük Millet Meclisi Başkanı',
          'Çevre ve Şehircilik Bakanı ile Maliye Bakanı müştereken'
        ],
        1,
        'm.50 hükmü "Bu Kanun hükümlerini Bakanlar Kurulu yürütür." şeklindedir.',
        '3194 s. K. m. 50'
      ),
    ],
  },
  {
    id: 'kanun-3194-test-20',
    testNumber: 20,
    title: 'Test 20 · Kaymakamlık Genel Tekrar ve Güncel Değişiklik Sentezi',
    articleRange: '3194 s. K. Genel (7181–7579 s. K. & AYM Kararları)',
    focusSummary: '3194 sayılı Kanunun tüm bölümlerini ve 7181, 7221, 7226, 7256, 7333, 7394, 7410, 7417, 7421, 7534, 7557, 7579 sayılı Kanunlar ile AYM iptal kararlarını kapsayan süreler, oranlar, merciiler ve güncel hükümler arası çapraz Kaymakamlık sınav sentezi.',
    durationMinutes: 25,
    questions: [
      q(20, 1, 'İleri',
        '3194 sayılı Kanundaki "beş yıllık" süreler bütünü incelendiğinde aşağıdakilerden hangisi YANLIŞTIR?',
        [
          'm.10 uyarınca belediyeler imar planlarının yürürlüğe girmesinden en geç 3 ay içinde 5 yıllık imar programlarını hazırlarlar',
          'm.18/9 uyarınca belediye veya valiliğin parselasyon planlarını imar planlarının kesinleşme tarihinden itibaren 5 yıl içinde yapması ve onaylaması esastır',
          'm.29 uyarınca yapıya başlama müddeti 2 yıl olup başlama müddetiyle birlikte yapının 5 yıl içinde bitirilmemesi halinde ruhsat hükümsüz sayılır',
          'Ek m.3 uyarınca özelleştirme kapsamındaki planları ilgili kuruluşlar devir tarihinden itibaren 5 yıl süreyle değiştiremezler',
          'm.8/1-(b) uyarınca kesinleşen imar planları veya parselasyon planlarına karşı kesinleşme tarihinden itibaren her halde 3 yıl içinde dava açılabilir'
        ],
        4,
        'm.8/1-(b)’ye 7221 s. K. ile eklenen hükme göre kesinleşen imar planları veya parselasyon planlarına karşı kesinleşme tarihinden itibaren her halde "beş (5) yıl" içinde dava açılabilir (3 yıl değildir). Diğer dört seçenek doğrudur.',
        '3194 s. K. m. 8, 10, 18, 29; Ek m. 3'
      ),
      q(20, 2, 'İleri',
        '3194 sayılı Kanundaki "bir ay / otuz gün" ve "on beş gün" sürelerinin eşleştirilmesinde aşağıdakilerden hangisi doğrudur?',
        [
          'm.8 plan ilanı 15 gün — itirazların karara bağlanması 1 ay',
          'm.16 ifraz/tevhit onayı belediye/valilikçe en geç 30 gün içinde, tapuya bildirim 15 gün içinde, tapu tescili 1 ay içinde',
          'm.22 ruhsat başvurusu 15 gün içinde sonuçlandırılır, eksik bildirim 30 gün içinde yapılır',
          'm.30 yapı kullanma izni müracaatı 15 gün içinde neticelendirilmezse izin verilmiş sayılır',
          'm.32 yapı tatil zaptına göre yapı sahibinin düzeltme süresi 3 ay, müdürlük bildirimi 15 gündür'
        ],
        1,
        'm.16’ya göre encümen/il idare kurulu onaylama işlemi 30 gün içinde sonuçlandırılır, 15 gün içinde tapuya bildirilir ve tapu dairesi tescil veya terkini 1 ay içinde tamamlar. (m.8’de ilan 1 ay, karar 15 gün; m.22’de ruhsat 30 gün, eksik 15 gün; m.30’da iskan 30 gün; m.32’de süre 1 aydır.)',
        '3194 s. K. m. 8, 16, 22, 30, 32'
      ),
      q(20, 3, 'İleri',
        '3194 sayılı Kanunun farklı maddelerinde yer alan "%100 fazlasıyla tahsil" ve "%20 fazlasıyla tahsil" yaptırımları bakımından aşağıdaki eşleştirmelerden hangisi doğrudur?',
        [
          'm.8 yençok yüksekliklerinin Bakanlıkça belirlenmesinde ve m.32’de Bakanlıkça yapılan yıkımda maliyet %20 fazlasıyla; m.39 tehlikeli yapı yıkımında ve m.40 mahzur giderilmesinde masraf %100 fazlasıyla tahsil edilir',
          'm.8 yençok yüksekliklerinin Bakanlıkça belirlenmesinde ve m.32’de Bakanlıkça yapılan yıkımda maliyet %100 fazlasıyla; m.39 tehlikeli yapı yıkımında ve m.40 mahzur giderilmesinde masraf %20 fazlasıyla tahsil edilir',
          'Tüm bu maddelerde masraf %50 fazlasıyla tahsil edilir',
          'Tüm bu maddelerde yalnızca m.32’de %100 fazlasıyla tahsil vardır, diğerlerinde fazlalık yoktur',
          'm.39 tehlikeli yapılarda %100 fazlasıyla, m.40 mahzur giderilmesinde %50 fazlasıyla tahsil edilir'
        ],
        1,
        'Bakanlığın belediye/il özel idaresinden (gerekirse 5779 sayılı Kanun paylarından keserek) tahsil ettiği m.8 yençok belirleme ve m.32 yıkım maliyetleri "%100 fazlası ile"; buna karşılık ilgili idarenin yapı/arsa sahibinden tahsil ettiği m.39 tehlikeli yapı ve m.40 mahzur giderimi (ile Geçici m.1) masrafları "%20 fazlası ile" tahsil edilir.',
        '3194 s. K. m. 8, 32, 39, 40'
      ),
      q(20, 4, 'Orta',
        '3194 sayılı Kanunun 8. maddesindeki "yençok: serbest" yasağının 7410 sayılı Kanun (2022) ile genişletilen dört istisnası aşağıdakilerden hangisidir?',
        [
          'Konut alanları, ticaret alanları, ibadethane alanları ve parklar',
          'Sanayi alanları, ileri atıksu arıtma tesisleri, ibadethane alanları ve tarımsal amaçlı silo yapıları',
          'Turizm tesisleri, okul binaları, hastaneler ve otogar alanları',
          'Sanayi alanları, limanlar, spor kompleksleri ve millet bahçeleri',
          'Yalnızca ibadethane alanları ile tarımsal amaçlı silo yapıları'
        ],
        1,
        '7410 s. K. m.9 ile değişik m.8/1-(b)’ye göre "Sanayi alanları, ileri atıksu arıtma tesisleri, ibadethane alanları ve tarımsal amaçlı silo yapıları" hariç olmak üzere imar planlarında bina yükseklikleri yençok: serbest olarak belirlenemez.',
        '3194 s. K. m. 8/1-(b)'
      ),
      q(20, 5, 'İleri',
        '7534 sayılı Kanunun (12/12/2024) 3194 sayılı Kanunda yaptığı yeniliklerin tamamı göz önüne alındığında aşağıdakilerden hangisi 7534 sayılı Kanunun getirdiği değişikliklerden biri DEĞİLDİR?',
        [
          'm.5 ve m.13’te "İmar Hakkı Aktarımı" kavramının ve alıcı parselde %30 üst sınırının düzenlenmesi',
          'm.18’de bedele dönüştürülen DOP tutarının fazladan DOP kesilen diğer parsel sahiplerine ödenmesi',
          'Ek m.8’de parsel bazında konut dönüşümünün yasaklanması, %90 değer artış payı ve riskli yapıda %20 emsal artışı muafiyeti',
          'Ek m.11 ile ÇŞİDB’nin görev ve yetkilerinin ayrıntılı biçimde Kanuna eklenmesi',
          'm.28, m.40, m.42 ve m.44’te yangın güvenlik uzmanlığı, şantiye şefinin günlük iş ve usta kaydı ile 500.000 TL hazır beton cezasının getirilmesi'
        ],
        4,
        'm.28, m.40, m.42 ve m.44’teki yangın güvenlik uzmanlığı, şantiye şefi günlük iş/usta kaydı, elektronik denetçi takibi ve 500.000 TL hazır beton idari para cezası 7534 (2024) değil, 7/5/2026 tarihli ve 7579 sayılı Kanun (yürürlük 22/5/2026) ile getirilmiştir.',
        '3194 s. K. Yürürlük Tablosu (7534 & 7579 s. K.)'
      ),
      q(20, 6, 'İleri',
        '3194 sayılı Kanunun farklı maddelerinde geçen "en az iki lisanslı gayrimenkul değerleme kuruluşu" kuralı hangi iki maddede ortak olarak öngörülmüştür?',
        [
          'm.11 (Kamuya ait gayrimenkuller) ve m.33 (Muvakkat yapılar)',
          'm.13 (İmar hakkı aktarımı değer tespiti) ve Ek m.8 (Değer artış payı değer tespiti)',
          'm.17 (Arta kalan parçalar) ve m.39 (Tehlikeli yapılar)',
          'm.18 (Bedele dönüştürülen DOP) ve Geçici m.5 (Örfü belde)',
          'm.27 (Köylerde yapılar) ve Ek m.12 (Parklarda sağlık tesisi)'
        ],
        1,
        '7534 sayılı Kanunla hem m.13’teki imar hakkı aktarımında hem de Ek m.8’deki değer artış payında bedelin, 6362 sayılı Kanuna göre yetkilendirilmiş lisanslı en az iki gayrimenkul değerleme kuruluşunun belirlediği değerlerin ortalamasından az olmamak üzere 2942 m.11 esaslarına göre kıymet takdir komisyonunca belirlenmesi öngörülmüştür.',
        '3194 s. K. m. 13; Ek m. 8'
      ),
      q(20, 7, 'Orta',
        'Anayasa Mahkemesinin 3/6/2025 tarihli ve E.:2024/211, K.:2025/123 sayılı Kararı ile iptal edilen ve kararın Resmî Gazete’de yayımlanmasından başlayarak 9 ay sonra (13/7/2026) yürürlüğe giren hüküm 3194 sayılı Kanunun hangi maddesiyle ilgilidir?',
        [
          'm.18/son (iptal edilen parselasyon planlarının geri dönüşümü)',
          'm.23/2 (geliştirme alanlarında teknik altyapının %25 peşin, %75 altı ay taahhüdüyle yatırılması bölümü)',
          'm.32 (yapı tatil zaptının ilanı)',
          'Ek m.10 (cemevi yerlerinin tahsisi)',
          'Ek m.12 (parklarda aile sağlığı merkezi tahsisi)'
        ],
        1,
        'AYM’nin 3/6/2025 tarihli E.:2024/211, K.:2025/123 sayılı Kararı ile 23. maddenin 2. fıkrasının 1. cümlesindeki "...veya parselleri hizasına rastlayan ve yönetmelikte belirtildiği şekilde hissesine düşen teknik alt yapı bedelini %25 peşin ödeyip geri kalan %75’ini... ödemeyi taahhüt edenlere de..." bölümü iptal edilmiş olup 13/7/2026 tarihinde yürürlüğe girmiştir.',
        '3194 s. K. m. 23 & Yürürlük Tablosu'
      ),
      q(20, 8, 'İleri',
        '7/5/2026 tarihli ve 7579 sayılı Kanunun 3194 sayılı Kanunda değişiklik yaptığı dört madde ve temel içerikleri aşağıdakilerden hangisidir?',
        [
          'm.5, m.13, Ek m.8, Ek m.11 — İmar hakkı aktarımı ve değer artış payı',
          'm.28, m.40, m.42, m.44 — Şantiye şefi kaydı, yangın periyodik kontrol ve uzmanları, denetçi takibi, 6 ay yangın eksiklik süresi, yeni grup ceza kuralı, 5 yıl belge no iptali ve 500.000 TL hazır beton cezası',
          'm.18, m.27, m.37, m.39 — DOP %45, seralar, açık otopark ve metruk yapılar',
          'Ek m.9, Ek m.10, Ek m.12, Geçici m.24 — Baz istasyonları, cemevi ve park tahsisleri',
          'm.8, m.42, Geçici m.25 — Yençok istisnası ve çoklu yapılarda muvafakat'
        ],
        1,
        '7579 sayılı Kanun (yürürlük 22/5/2026), 3194 sayılı Kanunun 28, 40, 42 ve 44. maddelerinde şantiye şefinin günlük iş ve usta kaydı, yangın periyodik kontrolleri, yangın güvenlik uzmanları, yapı denetçisi elektronik takibi, 6 aylık yangın eksiklik süresi, yeni yapı grubunda en üst grup cezası, 5 yıl belge no iptali ve 500.000 TL hazır beton cezası düzenlemelerini yapmıştır.',
        '3194 s. K. m. 28, 40, 42, 44 (7579 s. K.)'
      ),
      q(20, 9, 'Orta',
        '3194 sayılı Kanunda aşağıdaki konuların hangisi için "en geç 3 ay / üç ay içinde" süresi ÖNGÖRÜLMEMİŞTİR?',
        [
          'm.10: İmar planlarının yürürlüğe girmesinden itibaren belediyelerin 5 yıllık imar programlarını hazırlaması',
          'm.15: Mevcut haliyle yapılaşmaya elverişli olmayan imar parsellerinde maliklere anlaşma için tebliğde verilen süre',
          'm.37: Kullanma izni sonrası otopark yerinin başka maksada tahsisi halinde tebligat üzerine aykırılığın giderilmesi',
          'Ek m.11/(ç): Yatırımlara ilişkin planların yetkili idarece onaylanmaması halinde Bakanlığın devreye girebilmesi için geçmesi gereken onay süresi',
          'm.39: Yıkılacak derecede tehlikeli yapı sahibine tebligat yapılması için belediye veya valiliğe tanınan süre'
        ],
        4,
        'm.39’da tehlikeli yapıların sahiplerine tebligat "üç (3) gün içinde" yapılır (internet ilanı 30 gün, tehlikeli durumun giderilmesi süresi 30 günü geçmemek üzere belirlenir); m.10, m.15, m.37 ve Ek m.11/(ç)’de ise 3 aylık süreler vardır.',
        '3194 s. K. m. 10, 15, 37, 39; Ek m. 11'
      ),
      q(20, 10, 'Orta',
        '3194 sayılı Kanunda aşağıdaki yetkilerden hangisi belediye ve mücavir alan sınırları içinde BELEDİYE ENCÜMENİNE aittir?',
        [
          'İmar planlarını ve köy tasarım rehberlerini onaylamak (m.8)',
          'm.16 kapsamındaki ifraz/tevhit ve irtifak onayları ile m.33 muvakkat yapı izni ve m.42 idari para cezası/m.32 yıkım kararlarını vermek',
          '5 yıllık imar programlarını kesinleştirmek (m.10)',
          'Kırsal yerleşim özelliğinin devamına ve köy yerleşik alanı sınırına karar vermek (m.8/1-ğ, m.27)',
          'Mücavir alan sınırlarını belirleyerek Bakanlığa göndermek (m.45)'
        ],
        1,
        'Belediye sınırları içinde imar planı (m.8), 5 yıllık imar programı (m.10), yençok düzenlemeleri (m.8), mücavir alan kararı (m.45) belediye meclisine; buna karşılık ifraz-tevhit (m.16), parselasyon planı onayı (m.19), yıkım (m.32), muvakkat yapı (m.33), otopark düzeltimi (m.37) ve idari para cezaları (m.42) belediye encümenine aittir.',
        '3194 s. K. m. 8, 10, 16, 19, 32, 33, 37, 42, 45'
      ),
      q(20, 11, 'İleri',
        '3194 sayılı Kanuna göre muhtarlıklara veya muhtarlara açıkça rol/görev verilen maddeler aşağıdaki seçeneklerin hangisinde birlikte ve doğru olarak yer almaktadır?',
        [
          'm.12 (cephe hattı) ve m.35 (bina ön cephe kazılması)',
          'm.8/1-(b) (askı bilgilendirme ilanı), m.8/1-(ğ) (köy tasarım rehberine katılım), m.27 (proje bildirimi ve aykırılığı valiliğe bildirme), m.32 (yapı tatil zaptının bir nüshasının bırakılması) ve m.39 (ilan zabtının birlikte tutulması)',
          'm.22 (ruhsat onayı), m.26 (kamu yapıları avan projesi) ve m.45 (mücavir alan onayı)',
          'Ek m.8 (değer artış payı tahsili) ve Ek m.12 (park tahsisi)',
          'm.36 (kapıcı dairesi) ve m.44 (yönetmelik çıkarma)'
        ],
        1,
        '3194 s. K.’da muhtarlar/muhtarlıklar: m.8/1-(b)’de askı bilgilendirme panosu ilanı, m.8/1-(ğ)’de köy tasarım rehberlerine katılım ve proje bildirimi, m.27’de onaylı projelerin bildirimi ve izinsiz/aykırı yapıyı ivedilikle valiliğe bildirme, m.32’de yapı tatil zaptı nüshası bırakılması ve m.39’da tehlikeli yapıya tebligat varakasının asılmasında muhtarla zabıt tutulması hükümlerinde yer alır.',
        '3194 s. K. m. 8, 27, 32, 39'
      ),
      q(20, 12, 'Orta',
        '3194 sayılı Kanunda aşağıdaki yapı ve faaliyetlerden hangisi için "yapı ruhsatı aranmaması" istisnası TANINMAMIŞTIR?',
        [
          'm.21/3: Taşıyıcı unsuru etkilemeyen boya, badana, sıva, çatı aktarımı gibi basit tamirat ve tadilatlar',
          'm.27/1: Köylerin köy yerleşik alanlarında entegre tesis niteliğinde olmayan ve imar planı gerektirmeyen tarım/hayvancılık yapıları ile köy ihtiyaç yapıları (valilik onayı ve muhtarlığa bildirimle)',
          'm.27/2: İskan dışı alanlarda entegre tesis niteliğinde olmayan ve il tarım müdürlüğü uygun görüşlü tarımsal amaçlı seralar',
          'm.26/1: Kamu kurum ve kuruluşlarınca yapılacak binaların tamamı (ruhsatsız olarak doğrudan inşa edilir)',
          'Ek m.9/6: Elektronik haberleşme cihazları ile teknik donanım revizyonları'
        ],
        3,
        'm.26’ya göre kamu kurum ve kuruluşlarınca yapılacak yapılar yapı ruhsatından muaf değildir; aksine imar planında o maksada tahsis edilmiş olmak ve fenni mesuliyet üstlenilmek şartıyla "avan projeye göre yapı ruhsatı" verilir.',
        '3194 s. K. m. 21, 26, 27; Ek m. 9'
      ),
      q(20, 13, 'İleri',
        '3194 sayılı Kanun uyarınca aşağıdaki bildirim veya yaptırım kararlarının hangisinde tapu kütüğüne şerh veya beyanlar hanesine kayıt/belirtme öngörülmemiştir?',
        [
          'm.11: Bedelsiz terk edilen kamu gayrimenkullerinin satılamayacağı ve başka amaçla kullanılamayacağı',
          'm.18/11: Bedele dönüştürülen DOP ödenmedikçe tapuda işlem tesis edilemeyeceği',
          'm.27/2: İskan dışı tarımsal seralarda komşu parselden alınan süresiz geçiş hakkı',
          'm.32/1: Yapının imar mevzuatına aykırı olduğu (7 gün içinde beyanlar hanesine bildirim)',
          'm.39/1: Yıkılacak derecede tehlikeli yapıya karşı zabıta tahliye tutanağı düzenlenmesi'
        ],
        4,
        'm.11 (beyanlar hanesine şerh), m.18/11 (beyanlar hanesinde belirtme), m.27/2 (geçiş hakkı şerhi), m.32/1 (7 gün içinde beyanlar hanesine kayıt), m.33 (10 yıllık muvakkatlık şerhi) ve Ek m.8 (değer artışına tabi şerhi) tapuda şerh/belirtme öngörür; m.39’da ise adrese dayalı nüfus sistemine tebligat ve yapıya varaka asılması söz konusudur.',
        '3194 s. K. m. 11, 18, 27, 32, 33, 39; Ek m. 8'
      ),
      q(20, 14, 'Orta',
        '3194 sayılı Kanunda TCK m.184 (imar kirliliğine neden olma) ve mühür bozma suçuyla bağlantılı olarak m.42’de öngörülen kural aşağıdakilerden hangisidir?',
        [
          'TCK m.184’ten mahkum olanlara m.42 para cezası iki kat artırılarak kesinleştirilir',
          'm.42 uyarınca tahsil olunan idari para cezaları aynı fiil nedeniyle TCK m.184’e göre mahkûm olanlara faizsiz olarak iade edilir; ayrıca yapının mevzuata uygun hale getirilmesi için idarenin yazılı izni dahilinde yapılan işlemler mühür bozma suçu teşkil etmez',
          'Mühür bozma suçu oluşmaması için yalnızca yapı sahibinin yazılı taahhüt vermesi yeterlidir',
          'TCK m.184 mahkumiyeti halinde para cezası kanuni faiziyle iade edilir',
          'İdarenin yazılı izni olsa bile mühürlü yapıda aykırılık giderimi işi yapılamaz'
        ],
        1,
        'm.42/7–8 uyarınca tahsil olunan idari para cezaları aynı fiil nedeniyle 5237 s. TCK m.184’e göre mahkûm olanlara faizsiz olarak iade edilir; ayrıca yapının mevzuata uygun hale getirilmesi için idarenin yazılı izni dahilinde yapılan iş ve işlemler mühür bozma suçu teşkil etmez.',
        '3194 s. K. m. 42/7–8'
      ),
      q(20, 15, 'İleri',
        '3194 sayılı Kanundaki büyükşehir / diğer il ayrımı içeren tüm mali ve idari hükümler birlikte değerlendirildiğinde aşağıdakilerden hangisi DOĞRUDUR?',
        [
          'Ek m.8 değer artış payından genel bütçeye aktarılan oran büyükşehirlerde %25, büyükşehir olmayan illerde %30’dur',
          'Ek m.9 elektronik haberleşme yer kullanım yıllık bedel üst sınırı büyükşehirlerde 3 kat, diğer yerlerde 5 kattır',
          'm.8/1-(ğ) büyükşehir sınırında mahalleye dönüşen ve nüfusu 10.000’in altındaki yerlerin kırsal yerleşim kararını ilçe meclisi tek başına alır',
          'm.27 kırsal yerleşik alan sınırı büyükşehirlerde valilikçe, diğer illerde belediye encümenince belirlenir',
          'm.46 Boğaziçi Sahil Şeridi ve Öngörünüm uygulamalarını ilgili İlçe Belediye Başkanlıkları yürütür'
        ],
        0,
        'Ek m.8/7’ye göre değer artış payından genel bütçeye aktarılan oran büyükşehir belediyesinin olduğu illerde %25, büyükşehir olmayan illerde %30’dur. (Ek m.9’da BŞB 5 kat/diğer 3 kat; m.8/1-(ğ)’de 5.000 nüfus altı ve BŞB meclisi; m.27’de ilçe teklifi üzerine BŞB meclisi/il genel meclisi; m.46’da sahil/öngörünüm İBB’ye aittir.)',
        '3194 s. K. m. 8, 27, 46; Ek m. 8, 9'
      ),
      q(20, 16, 'Orta',
        '3194 sayılı Kanunda aşağıdaki konuların hangisi Cumhurbaşkanı veya Cumhurbaşkanlığı kararı/yönetmeliği yerine doğrudan Bakanlıkça çıkarılacak yönetmeliğe bırakılmıştır?',
        [
          'm.8/1-(ç): Mekansal verilerin sayısal üretimi ve Ulusal Coğrafi Bilgi Sistemi standartları',
          'm.44/I-(k) ve (1): Yangın güvenliği periyodik kontrolleri, yangın güvenlik uzmanları ve özel çalışma konularındaki uzmanların belgelendirilmesi',
          'Ek m.7/1: Sicili ile zemini uyumsuz taşınmazların uygulama alanı sınır ve koordinatlarının belirlenmesi',
          'm.2: Sınırları içinde kalan plan ve yapıların genel kapsamının belirlenmesi',
          'm.49: Kanunun yürürlük tarihinin değiştirilmesi'
        ],
        1,
        '7579 s. K. m.15 ile m.44/I’e eklenen (k) ve (1) bentleri uyarınca yangın güvenliği periyodik kontrolleri, yangın güvenlik uzmanları ve özel çalışma konularındaki uzmanların nitelik/belgelendirmeleri Çevre, Şehircilik ve İklim Değişikliği Bakanlığınca çıkarılacak yönetmelikle belirlenir. (m.8/1-(ç) ve Ek m.7 Cumhurbaşkanı yetkisindedir.)',
        '3194 s. K. m. 8, 44; Ek m. 7'
      ),
      q(20, 17, 'İleri',
        '3194 sayılı Kanunda yer alan harç/vergi/bedel muafiyeti hükümleri bakımından aşağıdakilerden hangisi YANLIŞTIR?',
        [
          'm.11: Bedelsiz terk ve iade terkinleri hiçbir resim, harç ve vergiye tabi değildir',
          'm.13/9: Parsel maliklerinin hisselerini idareye hibe veya bedelsiz devrinde ve kamu altyapı alanı trampasında şahıs veya özel hukuk kişilerinden hiçbir vergi, resim, harç, döner sermaye ücreti alınmaz',
          'm.21/2: Ruhsatlı yapılarda bağımsız bölümlerin brüt alanı artmıyor ve nitelik değişmiyorsa yeniden ruhsat hiçbir vergi, resim ve harca tabi olmaz',
          'm.29/2: Ruhsat yenilenmesi ve plan tadili sırasında inşaat sahasında artış olsa dahi hiçbir şekilde fark harcı alınmaz',
          'm.27/son: Kırsal yerleşik alan tespiti ve ruhsata tabi olmayan yapılara ilişkin etüt/proje görüşlerinde resim, harç, ücret ve döner sermaye ücreti alınmaz'
        ],
        3,
        'm.29/2 uyarınca ruhsat yenilenmesi ve plan tadili sırasında kural olarak ayrıca harç alınmaz; ANCAK inşaat sahasında artış, bağımsız bölümlerin brüt alanında veya niteliğinde değişme olması halinde yeniden hesaplanacak harçtan evvelce ödenen harç tutarı tenzil edilerek fark alınır (azalmada iade yapılmaz).',
        '3194 s. K. m. 11, 13, 21, 27, 29'
      ),
      q(20, 18, 'Orta',
        '3194 sayılı Kanun kapsamında "özel kanunlara" atıf yapılan hükümler incelendiğinde aşağıdakilerden hangisi doğrudur?',
        [
          'm.4: 2634, 2863, 2960 ve 3030 sayılı Kanunlarla belirlenen yerlerde bu Kanunun özel kanunlara aykırı olmayan hükümleri uygulanır',
          'm.8/1-(c): Tarım arazileri 5403 sayılı Kanun izinleri alınmadan da köy yerleşik alanı olarak tespit edilebilir',
          'm.27/5: Köy yerleşik alanı sınırı içinde 5403 sayılı Toprak Koruma ve Arazi Kullanımı Kanunu hükümleri mutlak olarak uygulanır',
          'Ek m.3: Özelleştirme kapsamındaki imar planları 2863 sayılı Kanunun 17/a maddesinin ikinci ve sekizinci paragrafındaki hükümlere tamamen tabidir',
          'Geçici m.21: Güçlendirme hükümleri 2863 sayılı Kanun kapsamındaki yapılara da doğrudan uygulanır'
        ],
        0,
        'm.4’e göre 2634, 2863, 2960 ve 3030 sayılı Kanunlarla belirlenen yerlerde 3194 sayılı Kanunun özel kanunlara aykırı olmayan hükümleri uygulanır. (m.8/1-(c) izin olmadan köy yerleşik alanı tespitini yasaklar; m.27/5 köy yerleşik alanı içinde 5403’ün uygulanmayacağını belirtir; Ek m.3 ve Geçici m.21 2863 istisnası içerir.)',
        '3194 s. K. m. 4, 8, 27; Ek m. 3; Geçici m. 21'
      ),
      q(20, 19, 'İleri',
        '3194 sayılı Kanunda yapı güvenliği, denetim ve sorumluluk zinciri kapsamında aşağıdakilerden hangisi doğrudan YASAKLANMIŞTIR?',
        [
          'Fenni mesullerin aynı yapıyla ilgili olarak yapı müteahhitliği, şantiye şefliği, taşeronluk ve malzeme satıcılığı yapması; ayrıca yapı sahibinin yapısının fenni mesuliyetini üstlenmesi (m.28/6)',
          'Yapı müteahhidinin işlerinden doğan vergi ve sigorta borçlarını ödememesi nedeniyle yapı kullanma izin belgesi verilemeyen yapılarda, müteahhidi olmayan yapı sahibinin talebiyle yapı kullanma izin belgesi düzenlenmesi (m.28/10)',
          'Müellifin izni olmaksızın mimari estetik komisyonunun zorunlu gördüğü değişikliklerin özgün fikir ifade etmeyen yapılarda uygulanması (m.8/1-j)',
          'Yapılaşmamış parsellerin malik muvafakati ve idare izniyle geçirimli zeminle açık otopark olarak işletilmesi (m.37/4)',
          '6 ay içinde yangın periyodik kontrol eksikliklerinin esaslı tadilat gerektiriyorsa ruhsat/izin alınarak giderilmesi (m.40/3)'
        ],
        0,
        'm.28/6’ya göre fenni mesuller, mesuliyet üstlendikleri yapı ile alakalı olarak yapı müteahhitliği, şantiye şefliği, taşeronluk ve malzeme satıcılığı yapamaz; yapı sahibi de yapısının fenni mesuliyetini üstlenemez. Diğer şıklardaki işlemler Kanunda açıkça izin verilen uygulamalardır.',
        '3194 s. K. m. 8, 28, 37, 40'
      ),
      q(20, 20, 'Orta',
        '3194 sayılı Kanun sistematiğinde 7557 sayılı Kanun (2025) ile eklenen Ek m.12 ile 7579 sayılı Kanun (2026) ile değiştirilen m.28–44 hükümlerini bir arada ele alan bir kaymakamın yaptığı aşağıdaki tespitlerden hangisi DOĞRUDUR?',
        [
          '5.000 m²’den büyük parkta 250 m² taban alanlı bir aile sağlığı merkezi için en fazla 500 m² yer tahsisi yapılabilir; ruhsatsız inşaatta kullanılmak üzere hazır beton bulundurana ise 500.000 TL idari para cezası uygulanır',
          '5.000 m²’den büyük parkta 3 katlı ve 10 m yüksekliğinde hastane yapılabilir; hazır beton cezası sadece üreticiye değil yapı sahibine 10.000 TL olarak kesilir',
          '2.500 m²’nin altındaki parklarda da plan değişikliği yapılmadan acil sağlık istasyonu için yer tahsisi yapılabilir',
          'Kullanıma yönelik belgesi olan yapılarda yangın periyodik kontrollerini yalnızca ÇŞİDB merkez denetçileri yapabilir',
          'Yapı denetim kuruluşunda görev alan denetçilerin isim ve imzalarının yeni yapı ruhsatlarında yer alması zorunludur'
        ],
        0,
        'Ek m.12/2 uyarınca 5.000 m²’den büyük parklarda taban alanı 250 m² (kat 2, yükseklik 7,50 m) ve tahsis alanı taban alanının 2 katını (250 × 2 = 500 m²) geçemez; ayrıca 7579 s. K. m.14 ile m.42’ye eklenen son fıkra gereğince ruhsat/izin alınmaksızın yapılacak yapılarda kullanılmak amacıyla hazır betonu piyasaya arz eden ya da piyasada bulunduran kişilere 500.000 TL idari para cezası uygulanır.',
        '3194 s. K. m. 28, 42; Ek m. 12'
      ),
    ],
  },
];
