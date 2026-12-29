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
) => qMahalliLaw('5355', testNo, num, difficulty, stem, options, correctIndex, explanation, legalBasis);

export const LAW_5355_P19_20: AnayasaTestPack[] = [
  {
    id: 'kanun-5355-test-19',
    testNumber: 19,
    title: 'Test 19 · 5355–5393–5302–442–6360 Karşılaştırmalı Birlik Vakaları',
    articleRange: '5355 & İlgili Kanunlar',
    focusSummary:
      'Genel birlikler ile KHGB ve TBB encümen/başkan/ihale farklılıkları, büyükşehirlerde (5216/6360) KHGB ve İl Özel İdaresi birliklerinin tasfiyesi, 5393 m. 70 belediye şirketleriyle farklar, 5779 sayılı Kanun pay kesintisi ve zorunlu katılım-ayrılma kıyaslamaları.',
    durationMinutes: 25,
    questions: [
      q(
        19,
        1,
        'İleri',
        'Olay: (A) ilinde aynı dönemde kurulmuş üç farklı teşekkülün yöneticileri bir toplantıda kendi kurumlarının encümen üye sayılarını karşılaştırmaktadırlar:\n(I) 5 belediyeli "Bölgesel Katı Atık Birliği" encümeni,\n(II) "Köylere Hizmet Götürme Birliği" encümeni,\n(III) "Türkiye Belediyeler Birliği" encümeni.\n\n5355 sayılı Kanun m. 12, 18 ve 20 uyarınca bu üç birliğin encümen üye sayısı (birlik başkanı dâhil) eşleştirmesi aşağıdakilerden hangisinde doğru verilmiştir?',
        [
          '(I) Sabit 15 — (II) En fazla 7 — (III) Sabit 5',
          '(I) En fazla 7 — (II) Sabit 5 — (III) Sabit 15',
          '(I) Sabit 5 — (II) En fazla 7 — (III) En fazla 10',
          '(I) En fazla 9 — (II) Sabit 3 — (III) Sabit 7',
          'Üç birliğin tamamında da encümen en fazla 7 üyeden oluşur.'
        ],
        1,
        '5355 sayılı Kanun üç farklı encümen üye sınırı koymuştur: (I) Genel mahalli idare birliklerinde encümen başkan dâhil en fazla **7** üyeden (m. 12), (II) Köylere Hizmet Götürme Birliklerinde başkan + 2 İGM üyesi + 2 köy muhtarı olmak üzere sabit **5** üyeden (m. 18), (III) Türkiye Belediyeler Birliğinde ise başkan + 14 üye olmak üzere toplam **15** üyeden (m. 20) oluşur.',
        '5355 s. MİBK m. 12, 18, 20'
      ),
      q(
        19,
        2,
        'İleri',
        'Olay: 5393 sayılı Belediye Kanunu m. 70 ve 5216 sayılı Kanun m. 26 kapsamında bir belediye şirketi ile 5355 sayılı Kanun kapsamında kurulan bir mahalli idare birliği karşılaştırılmaktadır. Her iki kuruluş da kurulurken Cumhurbaşkanının izni/kararı sürecine konu olabilmektedir.\n\nBuna rağmen bu iki yapının hukuki niteliği, Sayıştay/ihale/personel rejimi bakımından en temel ayrımı aşağıdakilerden hangisidir?',
        [
          'Belediye şirketi Anayasa m. 127’ye dayalı bir kamu tüzel kişisidir; mahalli idare birliği ise Türk Ticaret Kanunu’na tabi özel şirkettir.',
          'Mahalli idare birliği yalnızca büyükşehir belediyelerince kurulabilir; şirketler ise yalnızca köylerce kurulur.',
          'Her ikisi de memur çalıştırmak zorundadır ve ikisi de kâr dağıtımı yapamaz.',
          'Mahalli idare birliği kamu tüzel kişiliğine sahip bir yerel yönetim kuruluşu olup 657/5393 personel ve kamu bütçe/ihale rejimine tabi iken; belediye şirketi TTK’ya tabi özel hukuk tüzel kişisi statüsünde olup çalışanları 4857 sayılı İş Kanunu’na ve şirket organları genel kurul/yönetim kuruluna tabidir.',
          'Mahalli idare birlikleri anonim şirketler gibi borsada hisse satarak özelleştirilebilir.'
        ],
        3,
        '5355 sayılı Kanun m. 3 uyarınca mahalli idare birliği, meclis/encümen/başkan organlarına sahip bir **kamu tüzel kişisi**dir (Anayasa m. 127/6); personelinde norm kadro/memur/sözleşmeli rejimi ve kamu bütçe sistemi geçerlidir. 5393 m. 70’teki belediye şirketi ise **özel hukuk tüzel kişisi** (A.Ş./Ltd.) statüsündedir.',
        '5355 s. MİBK m. 3, 17; 5393 s. Bel. K. m. 70'
      ),
      q(
        19,
        3,
        'İleri',
        'Olay: Büyükşehir olmayan (B) ilindeki il özel idaresi ve dört ilçe belediyesi arasında 5355 sayılı Kanun’a göre kurulmuş olan bir "İçme Suyu ve Katı Atık Birliği" bulunmaktadır. İlerleyen yıllarda çıkarılan bir kanunla (B) ilinin büyükşehir statüsüne dönüştürüldüğü ve il özel idaresinin kaldırıldığı varsayılmaktadır.\n\n6360 sayılı Kanun ve 5355 sayılı Kanun çerçevesinde bu büyükşehir dönüşümünün mevcut birliğe ve üyelerine etkisi hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'İl özel idaresinin tüzel kişiliği kalktığından onun birlik üyeliği sona erer; ayrıca büyükşehir sınırları içindeki su-kanalizasyon yetkileri 5216 ve 2560 sayılı Kanunlar gereğince büyükşehir belediyesine/bağlı idaresine (SKİ) ve katı atık bertaraf/düzenli depolama yetkisi büyükşehre geçtiğinden birliğin görevi ve devam/devir-tasfiye durumu devir komisyonu ve 6360 hükümleri çerçevesinde yeniden şekillenir.',
          'Büyükşehir kurulsa da il özel idaresi sadece birlik meclisi üyesi olmak için yaşamaya devam eder.',
          'Büyükşehir kurulduğu gün Türkiye’deki bütün birlikler yasaklanarak kapatılır.',
          'Büyükşehir belediyesinin yerine ilçe kaymakamı bu su birliğinin tek üyesi olur.',
          'Katı atık bertaraf yetkisi büyükşehir belediyesinden alınıp köylere verilir.'
        ],
        0,
        '6360 sayılı Kanun ile büyükşehir statüsüne geçen illerde il özel idareleri ve köyler kaldırıldığı için bunların birlik üyelikleri sona erer; öte yandan su-kanalizasyon (2560 s. K. SKİ) ve katı atık düzenli depolama/bertaraf (5216 m. 7/i) yetkileri büyükşehir bütününde toplandığından, aynı il sınırında kalan görev konusu ortadan kalkan birlikler 6360 Geçici m. 1 uyarınca devir/tasfiye sürecine girer.',
        '5355 s. MİBK m. 3, 21; 6360 s. K. m. 1, Geçici m. 1; 5216 s. K. m. 7'
      ),
      q(
        19,
        4,
        'İleri',
        'Olay: (C) ilinde faaliyet gösteren bir "Bölgesel Tarım ve Kırsal Altyapı Birliği" ile aynı ilçede faaliyet gösteren "Köylere Hizmet Götürme Birliği"nin (KHGB) ikisi de aynı hafta yapım işi ihalesine çıkmak istemektedir.\n\n5355 sayılı Kanun ve 4734 sayılı Kamu İhale Kanunu birlikte değerlendirildiğinde bu iki birliğin ihale hukuku açısından durumu nedir?',
        [
          'Her iki birlik de istisnasız 4734 sayılı Kanun’un sıkı açık ihale hükümlerine tabidir.',
          'Her iki birlik de 4734 sayılı Kanun’dan muaftır ve kendi meclislerinin yazdığı serbest kurallarla ihale yapar.',
          'KHGB 4734’e tabi iken genel birlik 4734’ten muaftır.',
          'İki birlik de yalnızca 2886 sayılı Devlet İhale Kanunu’nu uygulamak zorundadır.',
          'Genel mahalli idare birliği 4734 sayılı Kamu İhale Kanunu’na tabi iken; Köylere Hizmet Götürme Birliği 5355 m. 18 uyarınca 4734’ten istisna olup İçişleri Bakanlığınca çıkarılan özel KHGB İhale Yönetmeliğine tabidir.'
        ],
        4,
        '4734 sayılı Kamu İhale Kanunu m. 2 gereğince mahalli idare birlikleri genel olarak 4734 kapsamındadır. Buna tek kanuni istisna 5355 m. 18’de düzenlenen Köylere Hizmet Götürme Birlikleridir; KHGB’ler 4734’e tabi değildir ve İçişleri Bakanlığınca çıkarılan özel yönetmeliğe göre ihale yaparlar.',
        '5355 s. MİBK m. 18; 4734 s. KİK m. 2'
      ),
      q(
        19,
        5,
        'İleri',
        'Olay: (D) ilinde beş belediye birleşerek bir "Bölgesel Enerji ve Çevre Birliği" kurmak istemektedir. Aynı dönemde komşu (E) ilçesinde ise 30 köyü kapsayan yeni bir "Köylere Hizmet Götürme Birliği" (KHGB) kurulması gündeme gelmiştir. İki birliğin de meclis üyelerinin belirlenme usulü incelenmektedir.\n\n5355 sayılı Kanun m. 8 ve m. 18 karşılaştırıldığında birlik meclisi oluşumuyla ilgili aşağıdakilerden hangisi doğrudur?',
        [
          'Her iki birlik türünde de belediye meclis üyeleri dışarıdan 1/3 oranında seçilebilir.',
          'KHGB meclisine belediye başkanları da doğal üye olarak katılır.',
          'Genel birlik meclisinde belediye başkanları doğal üye olup ayrıca meclislerce (1/3 sınırıyla dışarıdan da olabilecek şekilde) asıl ve yarısı kadar yedek üye seçilir; KHGB meclisi ise yalnızca kaymakam/vali başkanlığında o ilçeden seçilen il genel meclisi üyeleri ile köy muhtarlarından oluşur (yedek veya dışarıdan meclis üyesi seçilmez).',
          'Genel birlik meclisinde de kaymakamlar doğal başkandır.',
          'KHGB meclisine köy derneği her 100 seçmen için 1 temsilci seçer.'
        ],
        2,
        '5355 m. 8’deki genel birlik meclisinde belediye meclislerinden ve il genel meclisinden asıl/yedek üyeler (1/3 dışarıdan seçilme imkânıyla) ve doğal üyeler yer alırken; m. 18’deki KHGB meclisi doğrudan kaymakam (veya vali/vali yardımcısı), o ilçeden seçilen il genel meclisi üyeleri ve köy muhtarlarından oluşur.',
        '5355 s. MİBK m. 8, 18'
      ),
      q(
        19,
        6,
        'İleri',
        'Olay: (F) ilinde bulunan üç ilçe belediyesi ve bir büyükşehir belediyesi, büyükşehir bütününde ortaklaşa bir "Afet ve İtfaiye Eğitim Birliği" kurmak yerine 5216 sayılı Kanun m. 27 uyarınca büyükşehir ile ilçe belediyeleri arasında ortak proje ve yardım protokolü yapmayı tartışmaktadırlar.\n\n5355 sayılı Kanun m. 3–4 ile 5216 m. 27 / 5393 m. 75 kapsamındaki ortak hizmet/protokol yönteminin farkı hakkında aşağıdakilerden hangisi doğrudur?',
        [
          '5393 m. 75 ve 5216 m. 27’deki ortak hizmet projeleri yeni bir kamu tüzel kişiliği doğurmaz, mevcut idarelerin protokol işbirliğidir; buna karşılık 5355 sayılı Kanun’a göre birlik kurulması Cumhurbaşkanı izniyle ayrı bir kamu tüzel kişiliği ve ayrı bütçe/organlar yaratır.',
          'Ortak hizmet protokolü imzalanınca otomatik olarak Cumhurbaşkanı izni olmadan birlik doğar.',
          '5393 m. 75 yalnızca özel şirketlerle yapılır, belediyeler arası yapılamaz.',
          '5355 birliği kurulduğunda da ayrı bir tüzel kişilik oluşmaz, protokol gibi kalır.',
          'Büyükşehir belediyeleri ilçe belediyeleriyle ne protokol yapabilir ne de aynı birliğe üye olabilir.'
        ],
        0,
        'Belediyeler arasında tek seferlik veya proje bazlı işbirliği için yeni bir bürokrasi/tüzel kişilik kurmadan 5393 m. 75 ve 5216 m. 27 çerçevesinde "ortak hizmet projesi / protokol" yapılabileceği gibi; sürekli, kurumsal ve ayrı bütçeli ortak yönetim gerektiren hizmetler için 5355 sayılı Kanun çerçevesinde Cumhurbaşkanı izniyle ayrı bir kamu tüzel kişiliği (birlik) kurulur.',
        '5355 s. MİBK m. 3–4; 5393 s. Bel. K. m. 75; 5216 s. K. m. 27'
      ),
      q(
        19,
        7,
        'İleri',
        'Olay: (G) belediyesi, 5355 sayılı Kanun m. 4/3 kapsamında Cumhurbaşkanı kararıyla zorunlu olarak katıldığı bir "Bölgesel Katı Atık Birliği"ne ödemesi gereken katılma payını ödemediği gibi, aynı zamanda "Zorla üye yapıldık, tek taraflı meclis kararıyla ayrıldık" diyerek yılı beklemeksizin birlikten ayrıldığını ilan etmiştir.\n\n5355 sayılı Kanun m. 4/3, m. 6/2 ve m. 16 çerçevesinde bu durumun hukuki ve mali sonuçları nedir?',
        [
          'Zorunlu üyelikte belediye tek taraflı meclis kararıyla istediği gün ayrılır ve borç silinir.',
          'Ayrılma mali yıl sonunda kesinleşir, zorunlu üyeliklerde Cumhurbaşkanı iznine gerek yoktur.',
          'Ödenmeyen katılma payı için birlik hiçbir tahsil mekanizması kullanamaz.',
          'Belediyenin birlik meclisi kararıyla ayrılması geçerlidir ancak kaymakamlık onaylamalıdır.',
          'Zorunlu olarak katılınan birliklerden ayrılma da m. 6/2 gereği Cumhurbaşkanının iznine bağlı olduğundan belediyenin tek taraflı ayrılma kararı hüküm doğurmaz ve ödenmeyen katılma payları m. 16 uyarınca belediyenin genel bütçe vergi gelirleri payından kesilerek birliğe aktarılır.'
        ],
        4,
        '5355 m. 4/3 ile zorunlu katılım öngörülmüş; m. 6/2’nin ikinci cümlesiyle de "4 üncü maddenin üçüncü fıkrası kapsamında kurulan/katılınan birliklerden ayrılma Cumhurbaşkanının iznine bağlıdır" kuralı getirilmiştir. Ayrıca ödenmeyen paylar m. 16 kapsamında belediyenin merkezi bütçe vergi paylarından kesilip aktarılır.',
        '5355 s. MİBK m. 4/3, 6/2, 16'
      ),
      q(
        19,
        8,
        'İleri',
        'Olay: (H) ilçesindeki Köylere Hizmet Götürme Birliği (KHGB) meclisinde alınan bir karar, birlik başkanı olan Kaymakam tarafından ilçedeki tüm köyler için yürürlüğe konulmuştur. Aynı ildeki genel bir "İçme Suyu Birliği" meclisinde alınan tüzük değişikliği kararı ise valinin onayına sunulmuştur.\n\n5355 sayılı Kanun’un vesayet onay mekanizmaları ve kararların kesinleşmesi hükümleri karşılaştırıldığında hangisi doğrudur?',
        [
          'KHGB meclis kararları hiçbir makam tarafından yargısal veya idari denetime tabi değildir.',
          'Genel birliklerin tüzük değişiklikleri birlik başkanının imzasıyla kesinleşir, valiye gitmez.',
          'Genel birliklerde tüzük değişikliği meclisin 2/3 kararı ve vali (çok illide Bakanlık) onayına bağlıdır; olağan meclis kararları ise 5393 m. 23 kıyasen mülki amire gönderilir ve vali doğrudan iptal değil yargıya dava yoluna gider. KHGB’de ise kaymakam zaten birliğin bizzat başkanı konumundadır (m. 18).',
          'Her iki birlikte de bütün kararların kesinleşmesi için TBMM İçişleri Komisyonunun onayı şarttır.',
          'Tüzük değişiklikleri 5302 sayılı Kanun’a göre il genel meclisi başkanınca onaylanır.'
        ],
        2,
        '5355 sayılı Kanun m. 5, 10–11 ve 18 birlikte değerlendirildiğinde; genel birliklerde tüzük ve değişiklikleri 2/3 oyla kabul edilip vali/Bakanlık onayına tabiyken, olağan meclis kararları 5393 m. 23 kıyasen mülki amire gönderilir. KHGB’de ise mülki idare amirinin kendisi (kaymakam/vali) doğrudan birlik başkanı ve encümen başkanıdır.',
        '5355 s. MİBK m. 5, 10–11, 18'
      ),
      q(
        19,
        9,
        'Orta',
        'Aşağıdaki mahalli idarelerden veya birlik türlerinden hangisinde 5355 sayılı Kanun’daki encümen "toplanma sıklığı" ile 5393 sayılı Belediye Kanunu ve 5302 sayılı İl Özel İdaresi Kanunu’ndaki encümen toplanma sıklığı doğru karşılaştırılmıştır?',
        [
          'Belediye ve il özel idaresi encümeni ayda en az bir kez; birlik encümeni ise haftada en az bir kez toplanır.',
          'Belediye ve il özel idaresi encümeni haftada en az bir kez (5393 m. 35; 5302 m. 27) toplanırken; birlik encümeni 5355 m. 13 uyarınca ayda en az bir kez toplanır.',
          'Üçünde de encümen yalnızca Mayıs ve Kasım aylarında toplanır.',
          'Birlik encümeni yılda yalnızca bir kez, il encümeni ise her gün toplanır.',
          '5355 sayılı Kanun’da birlik encümeni yılda iki kez olağan, beş kez olağanüstü toplanır.'
        ],
        1,
        '5393 sayılı Belediye Kanunu m. 35 ve 5302 sayılı İl Özel İdaresi Kanunu m. 27 uyarınca belediye ve il encümenleri "haftada birden az olmamak üzere" toplanırken; 5355 sayılı Mahalli İdare Birlikleri Kanunu m. 13 uyarınca birlik encümeni "ayda en az bir kez" (tüzükle daha sık belirlenebilmek üzere) toplanır.',
        '5355 s. MİBK m. 13; 5393 s. Bel. K. m. 35; 5302 s. İÖİK m. 27'
      ),
      q(
        19,
        10,
        'İleri',
        'Olay: (K) ilindeki bir katı atık birliğinde çalışan memurların ve işçilerin 2025 yılı toplam personel giderlerinin son yıl bütçe gelirlerinin yeniden değerlenmiş tutarına oranı %28’de kalmıştır. Buna karşılık aynı birlikteki 5393’ten kıyasla uygulanan bir başka kuralda, belediyelerde personel gider sınırı %30 iken büyükşehir belediyelerinde veya nüfusu 10.000’in altındaki belediyelerde %40 sınırları gündeme gelebilmektedir.\n\n5355 sayılı Kanun m. 17 uyarınca mahalli idare birlikleri için geçerli olan personel gideri tavan oranı hangisidir?',
        [
          'Üye belediyelerin nüfusu 10.000’in altındaysa %40’tır.',
          'Büyükşehir belediyesi üye ise %20’dir.',
          'Birliklerde personel gider tavanı %15 olarak sabitlenmiştir.',
          '5355 m. 17 uyarınca birliklerin yıllık toplam personel giderleri gerçekleşen en son yıl bütçe gelirlerinin VUK yeniden değerleme katsayısı ile artırılmış tutarının %30’unu aşamaz.',
          'Birliklerde personel gider sınırı yalnızca sözleşmeli işçiler için %50’dir.'
        ],
        3,
        '5393 m. 49’da belediyeler için genel %30 (nüfusu 10.000’in altındaki belediyeler için %40) ayrımı yer alırken, 5355 m. 17’de mahalli idare birlikleri için tek ve açık oran olarak **%30** personel gideri üst sınırı düzenlenmiştir.',
        '5355 s. MİBK m. 17; 5393 s. Bel. K. m. 49'
      ),
      q(
        19,
        11,
        'İleri',
        'Olay: (M) ilindeki iki belediye ve beş köy tarafından kurulan bölgesel bir su birliğinde; (1) Tüzük kabulünde kurucu belediye meclisleri üye tam sayısının 2/3’ü, köy ihtiyar meclisleri ise kendi kararlarıyla onay vermiştir. (2) Birliğin meclisine il özel idaresi/belediye meclisleri dışarıdan asıl üyelerin 1/3’ü kadar uzman üye seçmiştir. (3) Birlik başkanı ilk toplantıda 5 yıl için seçilmiştir.\n\n5355 sayılı Kanun uyarınca bu üç uygulamadan hangileri hukuka aykırıdır?',
        [
          'Yalnız (1)',
          '(1) ve (2)',
          'Yalnız (3)',
          '(2) ve (3)',
          '(1), (2) ve (3)'
        ],
        2,
        '(1) 5355 m. 5/1’e uygundur (belediye meclislerinde 2/3, köyde ihtiyar meclisi kararı). (2) 5355 m. 8’e uygundur (belediye/il genel meclisleri seçeceği asıl üyelerin 1/3’ünü aşmamak üzere dışarıdan üye seçebilir). (3) ise 5355 m. 9/1’e açıkça aykırıdır: İlk toplantıda birlik başkanı ve divan 5 yıl için değil **ilk iki yıl için** seçilir.',
        '5355 s. MİBK m. 5/1, 8, 9/1'
      ),
      q(
        19,
        12,
        'İleri',
        'Olay: (P) ilindeki beş belediyenin kurduğu "Çevre ve Katı Atık Birliği" ile (R) ilçesindeki "Köylere Hizmet Götürme Birliği"nin (KHGB) ikisinin de başkanları görevleri sırasında maddi hata ve ihmal sonucu birlik bütçesine zarar vermişlerdir. Başkanların kimlikleri dikkate alındığında (genel birlikte seçilmiş belediye başkanı; KHGB’de kaymakam), bu iki birlik başkanının yargılanma/soruşturma izni usulleri karşılaştırılmaktadır.\n\n4483 sayılı Kanun m. 3 çerçevesinde bu iki birlik başkanı hakkında soruşturma izni vermeye yetkili merciler kimlerdir?',
        [
          'Her ikisi için de doğrudan birlik meclisi soruşturma izni verir.',
          'Belediye başkanı olan birlik başkanı için kaymakam, kaymakam olan KHGB başkanı için ise ilçe belediye başkanı izin verir.',
          'Her ikisi için de Adalet Bakanı izin verir.',
          'Mahalli idare birlik başkanları hiçbir görev suçundan yargılanamaz.',
          '4483 m. 3 uyarınca (ilçede görevli) kaymakam hakkında il valisi (il özel/merkez dışı üst makam hiyerarşisine göre ilçedeki kaymakamlar hakkında vali; merkez/üst kaymakamlıklar ve büyükşehir/il belediye başkanları için İçişleri Bakanı, ilçe/belde belediye başkanları için ise kaymakam/vali veya İçişleri Bakanı ayrımı kapsamında; seçilmiş birlik başkanı olan ilçe belediye başkanı hakkında 4483 m. 3’ün belediye başkanları için öngördüğü İçişleri Bakanı, KHGB başkanı kaymakam hakkında ise Vali yetkilidir).'
        ],
        4,
        '4483 sayılı Kanun m. 3’e göre büyükşehir belediye başkanları, il ve ilçe belediye başkanları (büyükşehir ilçe belediye başkanları dâhil) hakkında soruşturma izni vermeye yetkili merci **İçişleri Bakanı**dır (belde belediye başkanları ve meclis üyelerinde ilçede kaymakam/ilde vali); ilçede görevli kaymakam hakkında ise **Vali** soruşturma izni vermeye yetkilidir.',
        '4483 s. K. m. 3; 5355 s. MİBK m. 9, 18'
      ),
      q(
        19,
        13,
        'İleri',
        'Olay: (N) ilindeki dört belediye ve bir il özel idaresinin kurduğu birlik meclisi, üye tam sayısının 2/3 oyuyla birliğin tasfiyesine karar vermiş ve valilikçe görevlendirilen 3 kamu görevlisinden oluşan tasfiye komisyonu göreve başlamıştır. Öte yandan aynı ilde 5393 m. 11 kapsamında bir belde belediyesinin tüzel kişiliği nüfusunun 2.000’in altına düşmesiyle kaldırılmıştır.\n\nİki tüzel kişiliğin sona erme ve tasfiye süreçleri karşılaştırıldığında aşağıdakilerden hangisi doğrudur?',
        [
          '5355 kapsamındaki birlik meclisi 2/3 çoğunlukla birliğin tasfiyesine karar verebilir ve tasfiyeyi valinin atadığı 3 kamu görevlisi yürütür; buna karşılık bir belediyenin kendi meclis kararıyla tüzel kişiliğini feshetmesi mümkün olmayıp 5393 m. 11 uyarınca müşterek/Cumhurbaşkanı kararıyla statü değişikliği/kaldırma yapılır.',
          'Her iki tüzel kişilik de kendi meclisinin 2/3 kararıyla kendini feshedebilir.',
          'Belediyenin tasfiyesini de valinin görevlendirdiği 3 kişilik komisyon yapar.',
          'Birliğin tasfiyesi için mutlaka TBMM’den kanun çıkarılması zorunludur.',
          'Her iki durumda da kalan malvarlığının tamamı TBB’ye devredilir.'
        ],
        0,
        'Belediyeler kendi meclislerinin fesih kararıyla kendilerini kapatamazlar (5393 m. 11 uyarınca birleşme/katılma/köye dönüştürme kanunda sayılan şartlarla Cumhurbaşkanı kararı vb. merkezi işlemle olur). Buna karşılık mahalli idare birlikleri 5355 m. 21 gereğince birlik meclisinin üye tam sayısının 2/3 çoğunluğuyla tasfiye kararı alabilir ve tasfiyeyi valinin görevlendirdiği 3 kamu görevlisi yürütür.',
        '5355 s. MİBK m. 21; 5393 s. Bel. K. m. 11'
      ),
      q(
        19,
        14,
        'Orta',
        '5355 sayılı Kanun kapsamındaki farklı birlik türlerinin yöneticileri ve organları incelendiğinde aşağıdaki eşleştirmelerden hangisi yanlıştır?',
        [
          'Köylere Hizmet Götürme Birliği başkanı (ilçede) → Kaymakam',
          'Köylere Hizmet Götürme Birliği başkanı (merkez ilçede) → Vali veya görevlendireceği vali yardımcısı',
          'Türkiye Belediyeler Birliği doğal meclis üyeleri → Tüm büyükşehir ve il belediye başkanları',
          'Türkiye Belediyeler Birliği encümeni → TBB Başkanı dâhil 7 üye',
          'Genel mahalli idare birliklerinde encümen görev süresi → 1 yıl'
        ],
        3,
        '5355 sayılı Kanun m. 20 uyarınca Türkiye Belediyeler Birliği (TBB) encümeni diğer birliklerden farklı olarak başkan dâhil 7 değil, TBB Başkanı ile birlik meclisinin kendi üyeleri arasından seçeceği 14 üyeden olmak üzere toplam **15 üyeden** oluşur.',
        '5355 s. MİBK m. 12, 18, 20'
      ),
      q(
        19,
        15,
        'İleri',
        'Olay: (S) ilinde bulunan bir "Jeotermal Kaynaklar Birliği"nin tüzüğüne göre birlik meclisi 20 üyeden oluşmaktadır. 5355 m. 8 uyarınca üye idarelerden (K) belediyesinin bu meclisteki asıl üye sayısı belirlenmek istenmektedir.\n\n5355 sayılı Kanun m. 8’deki "tek bir mahalli idarenin asıl üye sayısı sınırı" dikkate alındığında (K) belediyesinin 20 kişilik mecliste sahip olabileceği asıl üye sayısı en fazla kaç olabilir?',
        [
          '10 üye (%50)',
          '6 üye (üye tam sayısının üçte biri olan 6,66’yı geçemeyeceğinden en fazla 6)',
          '14 üye (%70)',
          '1 üye (yalnızca belediye başkanı)',
          '15 üye (3/4)'
        ],
        1,
        '5355 sayılı Kanun m. 8 uyarınca üye mahalli idarelerden herhangi birinin birlik meclisindeki asıl üye sayısı, birlik meclisi üye tam sayısının **üçte birini** geçemez. 20 üyeli mecliste 20 / 3 = 6,66 olduğundan 1/3 sınırını geçmemek için (K) belediyesinin asıl üye sayısı en fazla **6** olabilir (7 olursa 1/3’ü aşar).',
        '5355 s. MİBK m. 8'
      ),
      q(
        19,
        16,
        'İleri',
        'Olay: (T) ilinde dört belediyenin kurduğu bir "Bölgesel Müze ve Turizm Birliği" meclisinde, tüzük değişikliği yapılması gündeme gelmiştir. Aynı gün ayrıca (T) belediye meclisi de başka bir birliğe katılma ve o birliğin kuruluş tüzüğünü kabul etme oturumu yapmaktadır.\n\n5355 sayılı Kanun m. 5 ve m. 6 uyarınca bu üç farklı işlemdeki "meclis karar nisapları" aşağıdakilerden hangisinde doğru sırayla verilmiştir?',
        [
          'Tüzük kabulü: Salt çoğunluk — Tüzük değişikliği: Salt çoğunluk — Mevcut birliğe sonradan katılma: 2/3',
          'Üçünde de mutlaka oybirliği aranır.',
          'Tüzük kabulü: 1/4 — Tüzük değişikliği: 1/2 — Mevcut birliğe sonradan katılma: 3/4',
          'Üçünde de yalnızca başkanların imzası yeterlidir.',
          'Kuruluşta tüzük kabulü: Kurucu meclislerin üye tam sayısının 2/3 çoğunluğu — Tüzük değişikliği: Birlik meclisinin üye tam sayısının 2/3 çoğunluğu — Kurulmuş birliğe sonradan katılma: Katılacak idare meclisinin (olağan/salt) kararı ve birlik meclisinin kabulü (olağan/salt).'
        ],
        4,
        '5355 sayılı Kanun nisap ayrımı sınavlarda sıkça ölçülür: (1) Kuruluşta tüzük kabulü (m. 5/1): Kurucu belediye/il genel meclislerinin üye tam sayısının **2/3 çoğunluğu**; (2) Tüzük değişikliği (m. 5/3): Birlik meclisinin üye tam sayısının **2/3 çoğunluğu**; (3) Kurulmuş birliğe sonradan katılma (m. 6/1): İlgili meclisin kararı ve birlik meclisinin kabulü (özel oran aranmadığından olağan karar nisabı).',
        '5355 s. MİBK m. 5–6, 10'
      ),
      q(
        19,
        17,
        'İleri',
        'Olay: (V) ilinde kurulacak yeni bir birlik tüzüğünde, "Birlik meclisi yalnızca yılda bir defa Haziran ayında toplanır; birlik encümeni ise yılda bir defa Aralık ayında toplanır" maddeleri yazılmıştır.\n\n5355 sayılı Kanun m. 9 ve m. 13’teki zorunlu alt sınırlar karşısında bu tüzük maddelerinin akıbeti nedir?',
        [
          'Her iki hüküm de kanuna aykırıdır; çünkü m. 9 gereği birlik meclisi yılda iki kez (Mayıs ve Kasım), m. 13 gereği ise birlik encümeni ayda en az bir kez toplanmak zorundadır, vali/bakanlık tüzüğü bu hâliyle onaylamamalıdır.',
          'Yalnızca encümen toplantı sıklığı aykırıdır; meclis yılda bir toplanabilir.',
          'Yalnızca meclis toplantı sıklığı aykırıdır; encümen yılda bir toplanabilir.',
          'Tüzükte yazılı olduğu için her iki süre de 5355 sayılı Kanun’un önüne geçer.',
          'Mayıs ve Kasım yerine Haziran ve Aralık yazılması valilik takdirindedir.'
        ],
        0,
        '5355 sayılı Kanun m. 9 birlik meclisinin her yıl **Mayıs ve Kasım** aylarında olağan olarak (yılda iki kez) toplanmasını; m. 13 ise birlik encümeninin **ayda en az bir kez** toplanmasını emreder. Kanunun belirlediği asgari toplantı sıklığının altına düşen tüzük maddeleri hukuka aykırıdır ve onaylanamaz.',
        '5355 s. MİBK m. 9, 13'
      ),
      q(
        19,
        18,
        'İleri',
        'Olay: (Y) ilinde birden fazla ili kapsayan bir "Bölgesel Çevre ve Katı Atık Birliği" ile aynı il içindeki "Köylere Hizmet Götürme Birliği" karşılaştırılmaktadır. Her iki birliğin de yönetmeliği veya tüzüğü gereği merkezi idare nezdindeki muhatap bakanlık bağlantıları tartışılmaktadır.\n\nMevcut idari teşkilat düzenlemeleri (5355 m. 5, 18 ve 1 No’lu CBK) ışığında hangisi doğrudur?',
        [
          'Bütün birliklerin her işleminde tek yetkili bakanlık Hazine ve Maliye Bakanlığıdır.',
          'Çok illi çevre birliğinin tüzük onayı yalnızca vali tarafından yapılır; KHGB ihale yönetmeliğini ise Tarım Bakanlığı çıkarır.',
          'Birden fazla ildeki mahalli idarelerin katılımıyla kurulan genel birliklerin tüzük ve değişikliklerinin onayı ile koordinasyonu Çevre, Şehircilik ve İklim Değişikliği Bakanlığına (Yerel Yönetimler GM); KHGB’lerin ihale esaslarını düzenleyen yönetmelik yetkisi ise 5355 m. 18 uyarınca İçişleri Bakanlığına aittir.',
          'KHGB’ler ihale yönetmeliğini kendi belediye meclislerine onaylatır.',
          'TBB’nin tüzüğünü yalnızca Adalet Bakanlığı onaylar.'
        ],
        2,
        '703 sayılı KHK ve 1 sayılı CBK’dan sonra mahalli idareler ve genel mahalli idare birliklerinin tüzük onayı/koordinasyonu Çevre, Şehircilik ve İklim Değişikliği Bakanlığı (Yerel Yönetimler Genel Müdürlüğü) bünyesinde yürütülürken; 5355 m. 18’de düzenlenen Köylere Hizmet Götürme Birliklerinin ihale yönetmeliği mülki idare/köy hizmetleri bağı nedeniyle İçişleri Bakanlığınca çıkarılır ve uygulanır.',
        '5355 s. MİBK m. 5, 18; 1 No’lu CBK'
      ),
      q(
        19,
        19,
        'İleri',
        'Olay: (L) ilçesindeki Köylere Hizmet Götürme Birliği’ne (KHGB) üye bir köyün muhtarı, ilçe kaymakamının birlik encümeni toplantısında aldığı kararların "kaymakamın hiyerarşik emri" olduğunu ileri sürerek, köylülerin zararına gördüğü encümen kararına karşı 442 m. 40’ı işletmek istediğini söylemiştir.\n\n5355 m. 18 ve 442 m. 40 ilişkisi bakımından köy muhtarının bu değerlendirmesi neden hatalıdır?',
        [
          '442 m. 40, köy muhtarının kararları üzerinde kaymakamın bozma yetkisini düzenler; muhtarın KHGB encümeni kararlarını bozma yetkisi yoktur. KHGB ayrı bir tüzel kişiliktir ve KHGB encümen kararlarına karşı menfaat ihlali varsa idari yargıda dava açılabilir.',
          'Muhtar isterse kaymakamın KHGB kararlarını 442 m. 40’a göre bozabilir.',
          'KHGB kararlarını ancak köy derneği topyekûn iptal edebilir.',
          'Kaymakamın KHGB kararları yalnızca Sayıştay’da bozulur, idare mahkemesine gidilemez.',
          'KHGB encümeni yalnızca kaymakamın sözlü onayını bekleyen bir danışma heyetidir.'
        ],
        3,
        '442 sayılı Kanun m. 40 tek yönlü bir vesayet hükmüdür: Kaymakam muhtarın köylü faydasına olmayan kararlarını bozar. Muhtarın ayrı bir kamu tüzel kişiliği olan KHGB’nin kararlarını bozma yetkisi yoktur; KHGB işlemlerine karşı hukuka aykırılık iddiasıyla idare mahkemesinde iptal davası açılabilir.',
        '5355 s. MİBK m. 18; 442 s. Köy K. m. 40'
      ),
      q(
        19,
        20,
        'İleri',
        'Olay: (Z) ilindeki beş belediye arasında kurulmuş olan bir "Su ve Kanalizasyon/Altyapı Birliği"ne üye belediyelerden biri, birlik meclisinde sürekli azınlıkta kaldığı gerekçesiyle birlik meclisinin bütün kararlarına karşı "yerel meclis referandumu" ile veto hakkı getirilmesini teklif etmiştir.\n\n5355 sayılı Kanun’un karar alma mantığı ve temsil sistemi açısından bu teklif hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Birlik meclisi kararlarının geçerliliği için tüm üye belediye halklarının referandumu zaten kanuni zorunluluktur.',
          '5355 sayılı Kanun’da birlik meclisi üye idarelerin temsilcilerinden oluşan yetkili karar organıdır; üye belediyelere veya yerel referanduma birlik meclisi kararlarını veto etme hakkı tanınmamıştır (yalnızca tek bir üyenin meclisi domine etmemesi için m. 8’de 1/3 üye sınırı getirilmiştir).',
          'Her üye belediyenin meclis başkanına birlik kararlarını sınırsız veto yetkisi vardır.',
          'Veto hakkı yalnızca köyler için geçerlidir, belediyeler veto edemez.',
          'Teklif ancak Sayıştay Başkanının onayıyla tüzüğe eklenebilir.'
        ],
        1,
        '5355 sayılı Kanun, bir yandan birlik meclisinin etkili karar alabilmesini sağlamak için üye idarelere tekil veto hakkı tanımamış, diğer yandan tek bir büyük belediyenin kararları tek başına dikte etmesini önlemek amacıyla m. 8’de herhangi bir üye mahalli idarenin asıl üye sayısının birlik meclisi üye tam sayısının **üçte birini geçememesi** güvencesini koymuştur.',
        '5355 s. MİBK m. 8, 10'
      )
    ]
  },
  {
    id: 'kanun-5355-test-20',
    testNumber: 20,
    title: 'Test 20 · Mahalli İdare Birlikleri Kanunu Genel Tekrar ve Karma Test',
    articleRange: 'Tüm Kanun (m. 1–24)',
    focusSummary:
      '5355 sayılı Kanun’un bütünü üzerinden karma Kaymakamlık soruları: kuruluşta 2/3 ve Cumhurbaşkanı izni, zorunlu katılım ve ayrılma, tüzük değişikliği, birlik meclisinin Mayıs-Kasım ve 1/3 olağanüstü toplantısı, başkanlık divanı 2 yıl / encümen 1 yıl süreleri, %30 personel sınırı, m. 16 kesinti, KHGB ve TBB istisnaları ile tasfiye.',
    durationMinutes: 25,
    questions: [
      q(
        20,
        1,
        'İleri',
        'Olay: (A) ilinde dört ilçe belediyesinin oluşturduğu yeni bir bölgesel atıksu birliğinin kuruluş ve ilk yıl işleyişinde şu dört işlem yapılmıştır:\n(I) Kurucu 4 belediye meclisinin tamamı birlik tüzüğünü üye tam sayısının 2/3 çoğunluğuyla kabul etmiş, Vali onaylamış ve Cumhurbaşkanı izniyle birlik kurulmuştur.\n(II) Birlik meclisi ilk toplantısında birlik başkanını ve divanını 2 yıl için seçmiştir.\n(III) Birlik meclisi 6 kişilik encümen seçerken üyeleri 2 yıl görev yapmak üzere belirlemiştir.\n(IV) Birlik bütçesinde personel giderleri son yıl gelirinin yeniden değerlenmiş tutarının %25’i olarak öngörülmüştür.\n\n5355 sayılı Kanun uyarınca bu dört işlemden hangisi kanuna aykırıdır?',
        [
          'Yalnız (I)',
          'Yalnız (II)',
          '(I) ve (IV)',
          'Yalnız (III)',
          '(II) ve (III)'
        ],
        3,
        '(I) m. 4–5’e uygundur (2/3 + Vali + Cumhurbaşkanı izni). (II) m. 9/1’e uygundur (ilk 2 yıl için başkan ve divan seçimi). (IV) m. 17’ye uygundur (%25 < %30 tavan). Ancak (III) m. 12’ye aykırıdır: Birlik encümen üyeleri 2 yıl için değil **1 yıl için** seçilir.',
        '5355 s. MİBK m. 4–5, 9, 12, 17'
      ),
      q(
        20,
        2,
        'İleri',
        'Olay: (K) ilçesinde kurulu Köylere Hizmet Götürme Birliği (KHGB) encümeninin ilk olağan toplantısında şu itirazlar gündeme getirilmiştir: (1) Köy muhtarlarından biri "Kaymakam bu encümen başkanlığı görevi için birlikten asgari ücret kadar aylık ödenek almalıdır" demiştir. (2) İl genel meclisi üyelerinden biri ise "Yapacağımız köy yolu ihalesini 4734 sayılı Kamu İhale Kanunu’na göre Elektronik Kamu Alımları Platformunda (EKAP) açık ihale usulüyle yapmalıyız" demiştir.\n\n5355 sayılı Kanun m. 18 uyarınca bu iki öneri hakkında doğru tespit hangisidir?',
        [
          'Her iki öneri de doğrudur ve kanunen zorunludur.',
          'Her iki öneri de 5355 m. 18’e aykırıdır: KHGB başkanı olan kaymakama bu görevden dolayı ücret/ödenek ödenmez ve KHGB’ler 4734 sayılı Kamu İhale Kanunu’na tabi olmayıp İçişleri Bakanlığınca çıkarılan özel yönetmeliğe göre ihale yapar.',
          'Yalnızca (1) doğrudur, kaymakam ödenek alır; (2) yanlıştır.',
          'Yalnızca (2) doğrudur, KHGB 4734’e tabidir; (1) yanlıştır.',
          'İki önerinin de geçerliliği il özel idaresi genel sekreterinin onayına bağlıdır.'
        ],
        1,
        '5355 sayılı Kanun m. 18 KHGB’ler için iki açık özel hüküm getirir: Birlik başkanı olan kaymakam/valiye bu görevden dolayı ücret/ödenek ödenmez ve KHGB’ler 4734 sayılı Kamu İhale Kanunu’na tabi değildir (İçişleri Bakanlığınca çıkarılan özel yönetmelik uygulanır).',
        '5355 s. MİBK m. 18'
      ),
      q(
        20,
        3,
        'İleri',
        'Olay: 27 üyeli bir Mahalli İdare Birliği Meclisi, Mayıs ayı olağan toplantısını tamamladıktan iki ay sonra birlik merkezinde acil bir altyapı borçlanma kararı almak istemektedir. Ancak birlik başkanı toplantı çağrısı yapmaya yanaşmamaktadır. Bunun üzerine meclisteki muhalif üyeler olağanüstü toplantı çağrısı için imza toplamaya başlamıştır.\n\n5355 sayılı Kanun m. 9/2 uyarınca birlik meclisinin olağanüstü toplantıya çağrılabilmesi için en az kaç üyenin gerekçeli teklifi gereklidir?',
        [
          '5 üye',
          '7 üye',
          '8 üye',
          '14 üye',
          '9 üye'
        ],
        4,
        '5355 sayılı Kanun m. 9/2 uyarınca birlik meclisi birlik başkanının veya birlik meclis üyelerinin **üçte birinin** gerekçeli teklifi (ya da acil durumlarda çağrısı) üzerine olağanüstü toplanır. 27 üyeli mecliste 27 × 1/3 = **9 üye** gerekir.',
        '5355 s. MİBK m. 9/2'
      ),
      q(
        20,
        4,
        'İleri',
        'Olay: (B) belediyesi, beş yıldır üyesi olduğu "Bölgesel Turizm Birliği"nden (isteğe bağlı birlik) ayrılmak amacıyla 10 Şubat 2026 tarihinde kendi belediye meclisinde karar almış ve kararı aynı hafta birliğe tebliğ etmiştir. Birlik yönetimi ise 2026 yılı katılma payının tamamını yıl boyunca istemeye devam etmiştir.\n\n5355 sayılı Kanun m. 6/2 uyarınca (B) belediyesinin ayrılma kararının yürürlük tarihi ve 2026 yılı katılma payı sorumluluğu hakkında hangisi doğrudur?',
        [
          'Ayrılma kararı 2026 mali yılının sonundan itibaren (31 Aralık 2026 sonrası) geçerli olur; dolayısıyla (B) belediyesi 2026 mali yılı boyunca üye statüsündedir ve 2026 yılı katılma payını ödemekle yükümlüdür.',
          'Karar 10 Şubat’ta alındığı için ertesi gün üyelik düşer ve 2026 yılı payının yalnızca 1 aylık kısmı ödenir.',
          'Ayrılma kararının geçerli olması için birlik meclisinin 2/3 oyuyla kabul etmesi şarttır.',
          'Birlikten ayrılmak için Cumhurbaşkanı izni almadığından ayrılma kararı hiç geçerli olmaz.',
          'Ayrılma kararı 5 yıl sonra yürürlüğe girer ve 5 yıl boyunca pay ödenir.'
        ],
        0,
        '5355 sayılı Kanun m. 6/2’nin açık hükmüne göre isteğe bağlı birliklerden ayrılma "ilgili mahallî idare meclisinin kararıyla olur ve malî yıl sonundan itibaren" yürürlüğe girer. Şubat 2026’da alınan karar 2026 mali yılı sonunda hüküm doğuracağından belediye 2026 yılı bütçe döneminde üyedir ve o yılın payından sorumludur.',
        '5355 s. MİBK m. 6/2'
      ),
      q(
        20,
        5,
        'İleri',
        'Olay: (C) belediye meclisi, üyesi olduğu bölgesel bir çevre birliğinin 36 kişilik birlik meclisinde kendisine tanınan 9 asıl üyelik kontenjanı için seçim yapacaktır. Belediye başkanı, mecliste bulunan kendi üyeleri yerine şehirdeki odalardan ve üniversitelerden uzmanları seçmek için 9 asıl üyeliğin 5’ine belediye meclisi dışından kişileri aday göstermiştir.\n\n5355 sayılı Kanun m. 8/2 uyarınca (C) belediye meclisinin dışarıdan seçebileceği en fazla üye sayısı kaçtır?',
        [
          '5 üye seçilebilir, öneri tamamen uygundur.',
          'Belediye meclisi dışından hiç kimse seçilemez (0 üye).',
          'Seçeceği asıl üye sayısının (9) üçte birini geçemeyeceğinden en fazla 3 üye dışarıdan seçilebilir; 5 üye seçilmesi kanuna aykırıdır.',
          'En fazla 6 üye dışarıdan seçilebilir (2/3 oranında).',
          '9 üyenin tamamı belediye meclisi dışından seçilebilir.'
        ],
        2,
        '5355 sayılı Kanun m. 8/2 uyarınca üye belediye meclisleri (ve il genel meclisleri), kendi üyeleri dışından da meclis üyeliğine seçilme şartlarını taşıyanlar arasından, seçeceği asıl üye sayısının **üçte birini geçmemek** üzere üye seçebilirler. 9 × 1/3 = **3** olup 5 kişinin dışarıdan seçilmesi kanuna aykırıdır.',
        '5355 s. MİBK m. 8/2'
      ),
      q(
        20,
        6,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu m. 4 uyarınca bir mahalli idare birliği hangi makamın izniyle kurulur ve tüzel kişilik kazanır?',
        [
          'Çevre, Şehircilik ve İklim Değişikliği Bakanının',
          'Cumhurbaşkanının',
          'Birlik merkezinin bulunduğu ilin valisinin',
          'Türkiye Belediyeler Birliği Başkanının',
          'Sayıştay Birinci Dairesinin'
        ],
        1,
        'Anayasa m. 127/6 ve 5355 sayılı Kanun m. 4/1 uyarınca birlik, birlik tüzüğünün vali veya ilgili bakanlıkça onaylanarak kesinleşmesinden sonra **Cumhurbaşkanının izni** ile kurulur ve tüzel kişilik kazanır.',
        '5355 s. MİBK m. 4/1; Anayasa m. 127/6'
      ),
      q(
        20,
        7,
        'İleri',
        'Olay: (D) ilinde beş belediyenin oluşturduğu "Bölgesel Enerji Birliği"nin tüzük değişikliği ve yeni üye kabulü işlemleri aynı meclis gündeminde görüşülmektedir. Toplantıda 24 üyeli birlik meclisinden 15 üye hazır bulunmuş; tüzük değişikliği önergesine 14 kabul, yeni üye kabulüne ise 11 kabul oyu çıkmıştır.\n\n5355 sayılı Kanun m. 5/3 ve m. 6/1 birlikte değerlendirildiğinde bu iki oylamanın hukuki sonucu nedir?',
        [
          'Her iki karar da geçerlidir.',
          'Her iki karar da geçersizdir.',
          'Tüzük değişikliği geçerlidir, yeni üye kabulü geçersizdir.',
          'Yeni üye kabulü (m. 6/1 + m. 10: katılanların salt çoğunluğu ≥ 8 oy ve ≥ üye tam sayısının 1/4’ü) geçerlidir; ancak tüzük değişikliği m. 5/3 gereği üye tam sayısının 2/3’ünü (24 × 2/3 = 16 oy) gerektirir, 14 oy yetersiz olduğundan tüzük değişikliği geçersizdir.',
          'Tüzük değişikliği için yalnızca 13 oy (salt çoğunluk) yeterlidir.'
        ],
        3,
        '24 üyeli birlik meclisinde tüzük değişikliği m. 5/3 gereğince **üye tam sayısının 2/3 çoğunluğunu (16 oy)** gerektirir; 14 kabul oyuyla tüzük değişikliği kabul edilmiş sayılmaz. Buna karşılık kurulmuş birliğe yeni üye kabulü (m. 6/1) olağan nisaplara (toplantı 15 ≥ 13, karar 11 ≥ 8 ve ≥ 6) tabi olduğundan geçerlidir.',
        '5355 s. MİBK m. 5/3, 6/1, 10'
      ),
      q(
        20,
        8,
        'İleri',
        'Olay: (E) ilçesindeki Köylere Hizmet Götürme Birliği (KHGB) meclisinde 35 köy muhtarı ve 3 il genel meclisi üyesi bulunmaktadır. Mayıs ayı toplantısında encümen üyelerinin seçimi yapılacaktır. Bir köy muhtarı, "Encümen üyelerinin tamamı (4 üye) bizim köy muhtarlarımızdan seçilsin, il genel meclisi üyeleri hiç girmesin" önerisini getirmiştir.\n\n5355 sayılı Kanun m. 18/3 karşısında bu önerinin hukuki geçerliliği nedir?',
        [
          'Meclis çoğunluğu kabul ederse 4 encümen üyesinin tamamı köy muhtarlarından seçilebilir.',
          'KHGB encümeninde yalnızca il genel meclisi üyeleri bulunur, muhtarlar seçilemez.',
          'Encümen üye sayısı 7’ye çıkarılırsa muhtarlara 4 sandalye verilebilir.',
          'İl genel meclisi üyeleri sadece iki yılda bir dönüşümlü olarak encümene girer.',
          '5355 m. 18/3 gereği KHGB encümeni kanunen birlik başkanı (kaymakam) ile meclisten 1 yıl için seçilecek 2 il genel meclisi üyesi ve 2 köy muhtarından oluşan 5 üyeli zorunlu karmaya tabidir (ilçede en az 2 İGM üyesi varken 4’ü birden muhtarlardan seçilemez).'
        ],
        4,
        '5355 sayılı Kanun m. 18/3, KHGB encümeninin bileşimini emredici biçimde belirlemiştir: Birlik başkanının başkanlığında, birlik meclisinin kendi üyeleri arasından bir yıl için seçeceği **2 il genel meclisi üyesi** ve **2 köy muhtarı** (toplam 5 üye). Olayda ilçede 3 il genel meclisi üyesi bulunduğundan mutlaka 2’si İGM üyesi, 2’si köy muhtarı olarak seçilmelidir.',
        '5355 s. MİBK m. 18/3'
      ),
      q(
        20,
        9,
        'İleri',
        'Olay: (F) ilinde kurulmuş bir mahalli idare birliği, görevini sürdürdüğü üçüncü yılında üye belediyelerden (K) belediyesinin üst üste iki yıl birlik katılma payını ödemediğini tespit etmiştir. Öte yandan aynı birliğin üye meclisinde görevli başka bir belediye olan (L) belediyesi de 5355 m. 4/3 kapsamında Cumhurbaşkanı kararıyla zorunlu üye yapılmış olup birlikten ayrılmak istemektedir.\n\n5355 sayılı Kanun m. 6/2 ve m. 16 çerçevesinde her iki belediyeyle ilgili izlenecek hukuki yol aşağıdakilerden hangisidir?',
        [
          '(K) belediyesinin ödenmeyen katılma payları birliğin talebiyle belediyenin genel bütçe vergi gelirleri payından kesilerek birliğe aktarılır; (L) belediyesi ise zorunlu katılım kapsamında olduğu için ancak Cumhurbaşkanı izniyle birlikten ayrılabilir.',
          '(K) belediyesi doğrudan birlikten ihraç edilir ve borcu silinir; (L) ise meclis kararıyla hemen ayrılır.',
          '(K) belediyesinin borcu için valilik taşınmaz satar; (L) belediyesinin ayrılmasına birlik başkanı izin verir.',
          'Her iki belediyenin sorununu da yalnızca Sayıştay Genel Kurulu çözer.',
          '(K) belediyesinden hiçbir kesinti yapılamaz; (L) belediyesi ise mali yıl sonunda serbestçe ayrılır.'
        ],
        0,
        '5355 m. 16 ödenmeyen katılma paylarının genel bütçe vergi gelirlerinden ayrılan paydan kesilerek birliğe aktarılmasını öngörür. M. 6/2 ise m. 4/3 kapsamındaki zorunlu katılımlarda birlikten ayrılmanın Cumhurbaşkanının iznine bağlı olduğunu düzenler.',
        '5355 s. MİBK m. 4/3, 6/2, 16'
      ),
      q(
        20,
        10,
        'İleri',
        'Olay: 2024 mahalli idareler genel seçimleri sonrasında (G) ilindeki "Bölgesel Su ve Çevre Birliği"nin meclisi ilk toplantısını yapmış ve ilk iki yıl görev yapmak üzere birlik başkanı ve başkanlık divanını seçmiştir. Ancak birlik başkanı seçilen (X) belediye başkanı 14 ay sonra vefat etmiştir.\n\n5355 sayılı Kanun m. 9 ve kıyasen 5393 m. 19 uyarınca birlik başkanlığının boşalması hâlinde nasıl bir yol izlenir?',
        [
          'Birliğin tüzel kişiliği vefat nedeniyle sona erer ve valilik tasfiye komisyonu kurar.',
          'Kalan süre için birlik encümeninin en yaşlı üyesi seçim yapılmaksızın yeni başkan olur.',
          'Birlik meclisi (meclis başkan vekilinin çağrısı/yönetiminde) toplanarak ilk iki yıllık dönemin kalan süresini tamamlamak üzere kendi üyeleri arasından gizli oyla yeni bir birlik başkanı seçer.',
          'Yeni birlik başkanını doğrudan il valisi kendi memurları arasından atar.',
          'Birlik genel sekreteri 2 yıl dolana kadar asaleten birlik başkanı unvanını alır.'
        ],
        2,
        '5355 sayılı Kanun m. 9/1 ve kıyasen 5393 m. 19 uyarınca birlik başkanlığının herhangi bir nedenle boşalması durumunda, meclis başkan vekili meclisi yönetir ve birlik meclisi toplanarak kalan süreyi tamamlamak üzere kendi üyeleri arasından gizli oyla yeni birlik başkanı seçer (ardından 2 yılın sonunda olağan ikinci dönem seçimi yapılır).',
        '5355 s. MİBK m. 9–10; 5393 s. Bel. K. m. 19'
      ),
      q(
        20,
        11,
        'İleri',
        'Olay: Türkiye Belediyeler Birliği (TBB) hakkında idare hukuku dersinde yapılan bir tartışmada, bir öğrenci "TBB bütün belediyelerin doğal üyesi olduğu için merkezi idarenin bir bakanlığı gibidir ve belediyelerin bütçelerini onaylama yetkisine sahiptir" demiştir.\n\n5355 sayılı Kanun m. 20 ve Anayasa m. 127 ışığında bu ifadenin yanlışlıkları hakkında hangisi doğrudur?',
        [
          'Öğrenci tamamen haklıdır; belediye bütçelerini TBB encümeni kesinleştirir.',
          'TBB bir bakanlık ya da merkezi vesayet makamı olmayıp mahalli idarelerin ülke düzeyinde kendi aralarında temsil, eğitim, danışmanlık ve işbirliğini sağlayan bir mahalli idare birliği (kamu tüzel kişisi) niteliğindedir; belediyelerin bütçelerini onaylama veya meclis kararlarını denetleme yetkisi yoktur.',
          'TBB yalnızca büyükşehir belediyelerinin bütçesini onaylar, ilçe belediyelerine karışmaz.',
          'TBB’ye üyelik tüm belediyeler için isteğe bağlı olup doğal üyelik yoktur.',
          'TBB’nin meclis üyelerinin tamamı Cumhurbaşkanınca atanır.'
        ],
        1,
        'Türkiye Belediyeler Birliği 5355 m. 20 çerçevesinde ülke düzeyinde kurulmuş bir mahalli idare birliğidir; bütün belediyeler doğal üyesidir ancak TBB merkezi idare veya vesayet makamı değildir. Belediyelerin bütçelerini onaylama (belediye meclisleri yetkilidir) ya da belediyeler üzerinde vesayet denetimi uygulama yetkisi bulunmaz.',
        '5355 s. MİBK m. 20; Anayasa m. 127'
      ),
      q(
        20,
        12,
        'İleri',
        'Olay: (H) ilindeki bir turizm ve çevre birliği, tasfiye edilmek üzere birlik meclisinin 2/3 çoğunluk kararıyla tasfiyeye gitmiştir. Valilik tarafından üç kamu görevlisinden oluşan tasfiye komisyonu atanmıştır. Tasfiye bilançosu çıkarıldığında birliğin borçlarının 10.000.000 TL, elindeki tüm nakit ve satılabilir taşınır-taşınmaz varlıklarının ise 6.000.000 TL olduğu anlaşılmıştır.\n\n5355 sayılı Kanun m. 21 çerçevesinde kalan 4.000.000 TL’lik borç açığının kapatılma usulü hakkında aşağıdakilerden hangisi doğrudur?',
        [
          'Birlik tasfiye olduğu için kalan 4.000.000 TL’lik borç kendiliğinden silinir, alacaklılar zarar eder.',
          'Kalan borç tasfiye komisyonu üyelerinin şahsi malvarlığından tahsil edilir.',
          'Alacaklılar paralarını ancak TBB’nin bütçesinden talep edebilir.',
          'Valilik kendi makam ödeneğinden 4.000.000 TL’yi cebinden ödemek zorundadır.',
          'Birlik malvarlığı borçları karşılamaya yetmediğinden kalan borç tutarı, birlik tüzüğündeki esaslara ve üye mahalli idarelerin birliğe katılma payı/sorumluluk oranlarına göre tasfiye komisyonunca üye idarelere paylaştırılarak karşılanır.'
        ],
        4,
        '5355 sayılı Kanun m. 21 uyarınca tasfiye sürecinde birliğin alacakları ve borçları tasfiye edilir; aktif malvarlığı borçları ödemeye yetmediği takdirde ortaya çıkan açık, tüzükte öngörülen sorumluluk ve katılım payı oranları çerçevesinde üye mahalli idarelerden tahsil edilerek alacaklıların hakları korunur.',
        '5355 s. MİBK m. 21'
      ),
      q(
        20,
        13,
        'İleri',
        'Olay: (R) belediyesinin de kurucusu olduğu 8 üyeli bir katı atık birliğinin encümeni 5 üyeden (birlik başkanı + 4 seçilmiş üye) oluşmaktadır. Birlik meclisi yaptığı gizli oylamada encümene seçilecek 4 üyeyi seçerken ikisini (R) belediyesinden, ikisini ise (S) belediyesinden seçmiştir.\n\n5355 sayılı Kanun m. 12/2’deki encümen üyesi dağılım kuralı açısından bu seçimde nasıl bir hukuka aykırılık vardır?',
        [
          'Encümen seçimi mutlaka açık oyla yapılmalıydı, gizli oy yasaktır.',
          'Encümen üye sayısı 5 olamaz, yalnızca 7 olabilir.',
          '8 ayrı üye mahalli idare bulunduğu hâlde seçilecek 4 encümen üyesinin aynı iki belediyeden ikişer kişi olarak seçilmesi, m. 12/2’deki "encümene seçilecek üyelerin ayrı mahalli idarelerin meclis üyelerinden olması" kuralına açıkça aykırıdır.',
          'Encümene yalnızca belediye başkanları seçilebilir, meclis üyeleri seçilemez.',
          'Seçimde herhangi bir hukuka aykırılık yoktur.'
        ],
        2,
        '5355 sayılı Kanun m. 12/2 gereğince "birlik başkanının dışında encümene seçilecek üyelerin ayrı mahallî idarelerin meclis üyelerinden olması esastır." 8 farklı üye varken 4 encümen üyeliğinin yalnızca 2 belediyeye ikişer tane verilmesi kanunun emredici temsil kuralına aykırıdır.',
        '5355 s. MİBK m. 12/2'
      ),
      q(
        20,
        14,
        'Orta',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu uyarınca birliklerin denetimiyle ilgili aşağıdaki ifadelerden hangisi doğrudur?',
        [
          'Birliklerin dış mali denetimi Sayıştay tarafından; idari ve teknik denetimi ise Çevre, Şehircilik ve İklim Değişikliği / İçişleri Bakanlığı ve valiliklerce yapılır.',
          'Birlikler yalnızca üye belediyelerin muhasebe memurlarınca denetlenir.',
          'Sayıştay yalnızca Türkiye Belediyeler Birliğini denetler, diğer birliklere karışmaz.',
          'Köylere Hizmet Götürme Birlikleri hiçbir denetime tabi değildir.',
          'Birlik encümeni her yıl birlik meclisinin mali denetimini yapar ve ibra eder.'
        ],
        0,
        '5355 sayılı Kanun m. 22, Anayasa m. 160 ve 6085 sayılı Sayıştay Kanunu gereğince bütün mahalli idare birlikleri (KHGB ve TBB dâhil) Sayıştay’ın dış mali denetimine ve ilgili bakanlıklar ile valiliklerin idari teftiş ve denetimine tabidir.',
        '5355 s. MİBK m. 22; Anayasa m. 160'
      ),
      q(
        20,
        15,
        'İleri',
        'Olay: (P) ilindeki beş belediyenin kurduğu "Bölgesel Çevre ve İklim Birliği"nin gerçekleşen son yıl bütçe gelirleri toplamı VUK yeniden değerleme oranıyla artırıldıktan sonra 10.000.000 TL olmuştur. Birlik meclisi, yıllık toplam personel gideri olarak 2.800.000 TL öngörmüştür; ancak aynı yıl içerisinde ek bütçe ile yalnızca memur ve sözleşmeli personel sayısını artırmak üzere 600.000 TL ilave personel ödeneği eklenmek istenmektedir (toplam personel gideri 3.400.000 TL’ye çıkacaktır).\n\n5355 sayılı Kanun m. 17 uyarınca bu ek personel ödeneği talebi hukuken kabul edilebilir mi?',
        [
          'Evet; ek bütçe ile personel gideri %40’a kadar serbestçe artırılabilir.',
          'Evet; sözleşmeli personel giderleri %30 hesabına hiç dâhil edilmez.',
          'Hayır; yalnızca işçi maaşları %30 hesabının içine girer, memurlar girmez.',
          'Hayır; toplam personel gideri (3.400.000 TL) kanuni %30 üst sınırını (10.000.000 × %30 = 3.000.000 TL) aşacağından m. 17’ye açıkça aykırıdır.',
          'Evet; birlik encümeni onaylarsa %34 oranıyla yeni personel alınabilir.'
        ],
        3,
        '5355 sayılı Kanun m. 17 uyarınca birliklerin yıllık toplam personel giderleri (memur, sözleşmeli, işçi toplamı) gerçekleşen en son yıl bütçe gelirlerinin yeniden değerleme katsayısı ile artırılan miktarının %30’unu (10 milyon TL’de 3 milyon TL’yi) aşamaz. Ek bütçe yoluyla dahi bu tavanın aşılması hukuka aykırıdır.',
        '5355 s. MİBK m. 17'
      ),
      q(
        20,
        16,
        'İleri',
        'Olay: (Z) ve (Y) illerindeki dört belediye ve bir il özel idaresinin katılımıyla yeni bir "Havza Koruma ve Su Yönetimi Birliği" kurulmaktadır. Sürecin sırası karıştırıldığı için bir memur şu akışı önermiştir:\n1. Önce Cumhurbaşkanından kuruluş izni alınması,\n2. Ardından kurucu meclislerin tüzüğü 2/3 oyla kabul etmesi,\n3. En son ilgili Bakanlığın (veya Valinin) tüzüğü onaylaması.\n\n5355 sayılı Kanun m. 4–5’teki kuruluş sırası dikkate alındığında doğru kronolojik sıralama aşağıdakilerden hangisidir?',
        [
          'Önerilen 1 → 2 → 3 sırası tamamen doğrudur.',
          'Önce Bakanlık tüzüğü yazar → Sonra Cumhurbaşkanı izin verir → En son meclisler 2/3 oyla onaylar.',
          'Önce kurucu meclislerin tüzüğü üye tam sayısının 2/3 çoğunluğuyla (köy varsa ihtiyar meclisi kararıyla) kabul etmesi → Sonra (birden çok il olduğu için) ilgili Bakanlığın tüzüğü onaylayarak kesinleştirmesi → En son Cumhurbaşkanının izniyle birliğin kurulup tüzel kişilik kazanması.',
          'Önce birlik başkanı seçilir → Sonra Cumhurbaşkanı izni alınır → Tüzük 1 yıl sonra hazırlanır.',
          'Kurucu meclisler tüzüğü 2/3 ile kabul ettiği an Bakanlık ve Cumhurbaşkanı izni olmadan tüzel kişilik başlar.'
        ],
        2,
        '5355 sayılı Kanun m. 4 ve 5’in emredici sırası şöyledir: (1) Birlik tüzüğü kurucu meclislerde üye tam sayısının 2/3 çoğunluğuyla (köylerde ihtiyar meclisi kararıyla) kabul edilir; (2) Aynı il içindeyse Vali, birden fazla ili kapsıyorsa ilgili Bakanlık onayı ile tüzük kesinleşir; (3) Tüzüğün kesinleşmesinden sonra **Cumhurbaşkanının izni ile** birlik kurulur ve tüzel kişilik kazanır.',
        '5355 s. MİBK m. 4–5'
      ),
      q(
        20,
        17,
        'İleri',
        'Olay: (M) belediyesinin başkanı, aynı zamanda üyesi oldukları bir bölgesel altyapı birliğinin birlik meclisinde doğal üye ve seçilmiş birlik başkanıdır. Seçim döneminin 3. yılında (M) belediyesindeki görevinden istifa ederek milletvekili adayı olmuştur. Seçimleri kazanamayınca, "Belediye başkanlığından ayrıldım ama birlik meclisi kararıyla seçilmiş olduğum birlik başkanlığı görevime geri dönüyorum" demiştir.\n\n5355 sayılı Kanun m. 8, 9 ve 14 uyarınca bu kişinin birlik başkanlığına dönüp dönemeyeceği hakkında hangisi doğrudur?',
        [
          'Birlik başkanlığı kendi şahsi seçimi olduğundan belediye başkanlığından istifa etse bile dönem sonuna kadar birlik başkanı kalır.',
          'Milletvekili seçilemediği için eski belediye başkanlığına da birlik başkanlığına da geri döner.',
          'Birlik encümeni izin verirse belediye başkanı olmadan da birlik başkanlığını sürdürür.',
          'Yalnızca Valinin oluruyla dışarıdan birlik başkanı atanabilir.',
          'Birlik meclisindeki doğal üyeliği ve dolayısıyla birlik başkanlığı sıfatı kendi belediyesindeki belediye başkanlığı görevine bağlı olduğundan, istifa ettiği anda belediye başkanlığı ile birlikte birlik meclisi üyeliği ve birlik başkanlığı sıfatı da kesin olarak sona ermiştir; geri dönemez.'
        ],
        4,
        'Milletvekili adaylığı için istifa eden belediye başkanının belediye başkanlığı sıfatı kesin olarak sona erer; buna bağlı olarak 5355 m. 8 kapsamındaki birlik meclisi doğal üyeliği ve m. 9/14 kapsamındaki birlik başkanlığı sıfatı da düşer. Geri dönmesi hukuken mümkün değildir.',
        '5355 s. MİBK m. 8–9, 14'
      ),
      q(
        20,
        18,
        'İleri',
        'Olay: (T) ilinde faaliyette olan bir mahalli idare birliği, kuruluş tüzüğünde yalnızca "katı atık bertaraf tesisi kurma ve işletme" amacıyla kurulmuştur. Ancak birlik başkanı ve encümeni, üye belediyelere sormadan birliğin bütçesiyle şehir merkezinde büyük bir ticari alışveriş merkezi (AVM) inşa edip kiraya verme ihalesine çıkmıştır.\n\n5355 sayılı Kanun m. 3–4 ve idare hukukundaki amaç/konu/yetki sınırları bakımından bu işlemin hukuki değerlendirmesi nedir?',
        [
          'Birlikler kanunen belirli ortak kamu hizmetlerini görmek amacıyla kurulan ihtisas kamu tüzel kişileridir; tüzükteki kuruluş amacının tamamen dışına çıkarak genel ticari AVM işletmeciliğine girişilmesi konu, amaç ve yetki unsurları yönünden hukuka aykırıdır.',
          'Birlik kendi gelirini artırmak için kuruluş amacı dışında her türlü AVM ve otel yatırımını meclis kararsız yapabilir.',
          'Encümen kararı olduğu sürece AVM ihalesi tamamen hukuka uygundur.',
          'Bu ihale yalnızca 4734’e göre yapıldığı takdirde kanuna uygun hâle gelir.',
          'Katı atık birliklerinin zorunlu yan görevlerinden biri de AVM işletmektir.'
        ],
        0,
        '5355 sayılı Kanun m. 3’e göre birlikler mahalli idarelerin "yürütmekle görevli oldukları hizmetlerden bazılarını birlikte görmek üzere" kurulmuş amaçla sınırlı (ihtisas) kamu tüzel kişileridir. Tüzükte öngörülen kuruluş amacı ve mahalli idare görevi dışındaki saf ticari işletme/AVM yapımına bütçe harcanması yetki ve amaç yönünden hukuka aykırıdır.',
        '5355 s. MİBK m. 3–4; Anayasa m. 127'
      ),
      q(
        20,
        19,
        'İleri',
        'Olay: (V) ilindeki bir bölgesel turizm birliğinin meclisinde, tüzük gereği dışarıdan (meclis üyesi olmayan sivil sektör temsilcisi olarak) seçilmiş olan birlik meclisi üyesi (U), aynı birliğin "birlik başkanı" veya "birlik encümeni üyesi" olmak için aday olmak istemektedir. Bu arada aynı birliğin diğer meclis üyeleri, (U)’nun birlik meclisi başkanlığına seçilip seçilemeyeceğini tartışmaktadır.\n\n5355 sayılı Kanun m. 8, 9 ve 12 çerçevesinde aşağıdakilerden hangisi doğrudur?',
        [
          'Dışarıdan seçilen üyeler birlik meclisinde oy kullanamazlar.',
          'Dışarıdan seçilen üye yalnızca encümen üyesi olabilir, meclise giremez.',
          'Dışarıdan seçilen üye doğrudan KHGB encümenine de atanabilir.',
          '5355 m. 9 ve m. 12 uyarınca birlik başkanı ve birlik encümeni birlik meclisinin "kendi üyeleri arasından" seçilir; ancak m. 8/2 uyarınca meclis dışından seçilen asıl üye de kanuni nisap (1/3) içinde seçilmiş geçerli bir birlik meclisi asıl üyesi statüsüne sahip olup Kanun encümen/başkan seçilmesini açıkça yasaklamamış (ancak KHGB m. 18 ve TBB m. 20’de özel statüler aranır; ayrıca m. 12/2’de ayrı mahalli idarelerin meclis üyelerinden olması ibaresi encümende kendi idare meclis üyesi olma bağına işaret eder) — bu itibarla genel birlik encümeninde m. 12/2’deki "ayrı mahalli idarelerin meclis üyelerinden olması" şartı dışarıdan seçilenin encümene seçilmesini sınırlayıcı niteliktedir.',
          '5355 sayılı Kanun birlik meclisine dışarıdan üye seçilmesini tamamen yasaklamıştır.'
        ],
        3,
        '5355 m. 8/2’ye göre belediye/il genel meclisleri asıl üyelerinin 1/3’ünü geçmemek üzere dışarıdan da meclis üyeliği şartlarını taşıyanları birlik meclisine asıl üye seçebilir; bu kişi birlik meclisinin asıl üyesidir. Ancak m. 12/2’de encümene seçileceklerin "ayrı mahallî idarelerin meclis üyelerinden olması esastır" denildiğinden encümen bileşiminde üye idare meclis üyesi olma ölçütü öne çıkar (TBB ve KHGB’de ise m. 18 ve 20 özel kurallar koyar).',
        '5355 s. MİBK m. 8/2, 9, 12/2, 18, 20'
      ),
      q(
        20,
        20,
        'İleri',
        '5355 sayılı Mahalli İdare Birlikleri Kanunu bir bütün olarak değerlendirildiğinde aşağıdaki sonuçlardan hangisi doğrudur?',
        [
          'Mahalli idare birlikleri merkezi idarenin il taşra teşkilatındaki şube müdürlükleridir ve tüzel kişilikleri yoktur.',
          '5355 sayılı Kanun, yerel yönetimlerin belirli kamu hizmetlerini ölçek ekonomisi ve verimlilik içinde birlikte yürütebilmeleri için Anayasa m. 127/6 uyarınca Cumhurbaşkanı izniyle kurulan kamu tüzel kişisi birliklerin, TBB gibi ülke düzeyi birliklerin ve kaymakam/vali başkanlığındaki KHGB’lerin statüsünü düzenleyen temel çerçeve kanundur.',
          'Birlikler yalnızca köylerin katılımıyla kurulabilir; büyükşehir belediyeleri birliklere üye olamaz.',
          'Birlik meclisleri yılda dört kez toplanır ve tüzüklerini kaymakamın sözlü onayıyla değiştirirler.',
          'Birliklerin tasfiyesi hâlinde bütün malvarlığı doğrudan en yaşlı birlik başkanına miras kalır.'
        ],
        1,
        '5355 sayılı Mahalli İdare Birlikleri Kanunu, Anayasa m. 127/6’daki birlik kurma yetkisini somutlaştıran; genel birlikleri (m. 3–17), Köylere Hizmet Götürme Birliklerini (m. 18) ve Türkiye Belediyeler Birliği gibi ülke düzeyi birlikleri (m. 20) ile tasfiye/denetim usullerini (m. 21–24) düzenleyen temel yerel yönetim işbirliği kanunudur.',
        '5355 s. MİBK m. 1–24; Anayasa m. 127/6'
      )
    ]
  }
];
