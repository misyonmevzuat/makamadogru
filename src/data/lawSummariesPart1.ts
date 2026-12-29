export interface LawSummaryDetail {
  summary: string;
  criticalPoints: string[];
  detailedPoints: string[];
}

export const LAW_SUMMARIES_PART1: Record<string, LawSummaryDetail> = {
  // ==================== ANAYASA HUKUKU (11) ====================
  'pdf-2709': {
    summary: 'Türkiye Cumhuriyeti’nin temel niteliklerini, temel hak ve ödevleri, yasama-yürütme-yargı organlarını ve işleyişini düzenleyen en üst normdur.',
    criticalPoints: [
      'İlk 3 madde değiştirilemez ve değiştirilmesi teklif dahi edilemez (m.4).',
      'TBMM 600 üyeden oluşur; toplantı yeter sayısı 200, en az karar yeter sayısı 151’dir.',
      'Olağan CBK’lar kanunla çatışırsa kanun hükümleri uygulanır; OHAL CBK’ları AYM denetimine tabi değildir.',
    ],
    detailedPoints: [
      'Cumhuriyetin nitelikleri (m.2): İnsan haklarına saygılı, Atatürk milliyetçiliğine bağlı, demokratik, laik ve sosyal bir hukuk Devleti.',
      'Temel hak ve hürriyetler özlerine dokunulmaksızın yalnızca kanunla ve ölçülülük ilkesine uygun olarak sınırlanabilir (m.13).',
      'Yasama yetkisi TBMM’ye aittir, devredilemez; Anayasa değişikliği teklifi en az 200 milletvekili ile verilir (kabul 360 / 400).',
      'Yürütme yetkisi ve görevi Cumhurbaşkanına aittir; kanunları 15 gün içinde yayımlar veya 301 ile aynen kabul edilmek üzere geri gönderir.',
      'Yargı yetkisi bağımsız ve tarafsız mahkemelerce kullanılır; AYM, Yargıtay, Danıştay ve Uyuşmazlık Mahkemesi yüksek mahkemelerdir.',
    ],
  },
  'pdf-584': {
    summary: 'TBMM Genel Kurulunun, komisyonların, Başkanlık Divanının ve parlamento denetim yollarının çalışma esaslarını belirler.',
    criticalPoints: [
      'TBMM her yıl 1 Ekim’de kendiliğinden toplanır; bir yasama yılında tatil 3 ayı geçemez.',
      'Yazılı soru 15 gün içinde yanıtlanır; gensoru ve sözlü soru 2017’de kaldırılmıştır.',
      'Meclis soruşturması nisapları: 301 önerge · 360 soruşturma açılması · 400 Yüce Divan’a sevk.',
    ],
    detailedPoints: [
      'Siyasi parti grubu kurmak için en az 20 milletvekili gerekir; Danışma Kurulu Başkan ve grup başkanlarından oluşur.',
      'TBMM Başkanlık Divanı için bir yasama döneminde 2 seçim yapılır (ilk devre 2 yıl, ikinci devre dönem sonuna kadar).',
      'TBMM Başkanı 4 turlu gizli oyla seçilir (1-2. tur 400, 3. tur 301, 4. tur en çok oy alan).',
      'Komisyonlara gelen kanun teklifleri 45 gün içinde sonuçlandırılmazsa doğrudan Genel Kurul gündemine alınması istenebilir.',
      'Temel kanun olarak görüşülen tekliflerde her bölüm en fazla 30 maddeden oluşur.',
    ],
  },
  'pdf-6216': {
    summary: 'Anayasa Mahkemesinin kuruluşunu, 15 üyesinin seçimini, norm denetimini, bireysel başvuruyu ve Yüce Divan yargılamasını düzenler.',
    criticalPoints: [
      '15 üye (12 CB + 3 TBMM); görev süresi 12 yıl, emeklilik yaşı 65; iki defa seçilemez.',
      'Genel Kurul en az 10 üye ile, Bölümler Başkanvekili + 4 üye ile toplanır.',
      'Bireysel başvuru süresi 30 gün; soyut norm denetimi şekil 10 gün / esas 60 gündür.',
    ],
    detailedPoints: [
      'Anayasa değişikliğinin iptali, siyasi partilerin kapatılması ve Devlet yardımından yoksun bırakma kararları 2/3 çoğunlukla alınır.',
      'Somut norm denetiminde (itiraz yolu) AYM 5 ay içinde karar verir; ret kararından sonra 10 yıl boyunca aynı hükme itiraz edilemez.',
      'Bireysel başvuru, Anayasa ve AİHS ortak alanındaki temel hakların kamu gücüyle ihlaline karşı olağan yollar tüketildikten sonra yapılır.',
      'İhlal tespitinde yeniden yargılama veya tazminata hükmedilir; yerindelik denetimi yapılamaz.',
      'Yüce Divan kararlarına karşı yalnızca AYM Genel Kuruluna 15 gün içinde yeniden inceleme başvurusu yapılabilir.',
    ],
  },
  'pdf-3376': {
    summary: 'TBMM’de kabul edilen Anayasa değişikliklerinin halkoylamasına (referanduma) sunulma takvimini ve oylama usulünü düzenler.',
    criticalPoints: [
      'Halkoylaması, kanunun Resmi Gazete’de yayımını takip eden 60. günden sonraki ilk pazar günü yapılır.',
      'Oy pusulasında beyaz renk üzerinde "Evet", kahverengi renk üzerinde "Hayır" yer alır.',
      'Geçerli oyların yarısından fazlası (%50+1) "Evet" olursa değişiklik kabul edilmiş sayılır.',
    ],
    detailedPoints: [
      '360–399 arası oyla kabul edilen Anayasa değişiklikleri Cumhurbaşkanınca geri gönderilmezse zorunlu halkoylamasına gider.',
      'Propaganda dönemi oy verme gününden önceki 7. günde başlar ve bir gün önce saat 18.00’de sona erer.',
      'Yurt dışı seçmenler dış temsilciliklerde ve gümrük kapılarında oy kullanabilir.',
      'İlçe ve il seçim kurulu tutanaklarına itirazlar YSK tarafından kesin karara bağlanır.',
      'Kesin sonuçların Resmi Gazete’de ilanı ile Anayasa değişikliği yürürlüğe girer.',
    ],
  },
  'pdf-2820': {
    summary: 'Siyasi partilerin kuruluşu, teşkilatlanması, finansmanı, mali denetimi ve kapatılma usullerini düzenleyen temel kanundur.',
    criticalPoints: [
      'En az 30 Türk vatandaşınca önceden izin almaksızın kurulur; büyük kongre 2–3 yılda bir toplanır.',
      'Hazine yardımı için son genel seçimde geçerli oyların %3’ünden fazlasını almak gerekir.',
      'Mali denetimi Sayıştay yardımıyla AYM yapar; kapatma davasını Yargıtay C. Başsavcısı açar.',
    ],
    detailedPoints: [
      'Hakimler, savcılar, memurlar, TSK mensupları ve yükseköğretim öncesi öğrenciler siyasi partilere üye olamaz.',
      'Köy ve mahallelerde teşkilat kurulamaz; yalnızca merkez, il, ilçe ve belde teşkilatları kurulabilir.',
      'Yabancı devletler ve kuruluşlardan maddi yardım alınması doğrudan temelli kapatma sebebidir.',
      'Parti kapatma kararında kapatmaya neden olan üyeler 5 yıl süreyle başka partinin kurucusu, yöneticisi veya denetçisi olamaz.',
      'Parti sicilleri Yargıtay Cumhuriyet Başsavcılığı tarafından tutulur.',
    ],
  },
  'pdf-2839': {
    summary: 'TBMM’nin 600 milletvekilinin seçim çevrelerini, %7 ülke barajını, D’Hondt dağıtımını ve ara seçim şartlarını düzenler.',
    criticalPoints: [
      'Ülke seçim barajı %7’dir (7393 s.K.); ittifak halinde toplam oya bakılır, çevre barajı yoktur.',
      'Seçim çevreleri: 18’e kadar 1 çevre, 19–35 arası 2 çevre, 36+ milletvekili çıkaran iller 3 çevre.',
      'Milletvekili seçilme yaşı 18’dir; her il en az 1 milletvekili çıkarır.',
    ],
    detailedPoints: [
      'Milletvekillikleri seçim çevrelerinde D’Hondt nispi temsil sistemine göre dağıtılır.',
      'Partilerin seçime katılabilmesi için en az 6 ay önce 41 ilde teşkilat kurup büyük kongre yapması veya TBMM’de grubunun bulunması gerekir.',
      'Ara seçim genel seçimden 30 ay geçmedikçe ve genel seçime 1 yıl kala yapılamaz (bir ilin hiç üyesi kalmazsa 90 gün içinde yapılır).',
      'Hakim, savcı ve TSK mensupları aday olup seçilemezlerse eski mesleklerine dönemezler.',
      'Yurt dışı oylar Türkiye geneli oranları ölçüsünde il seçim çevrelerine yansıtılır.',
    ],
  },
  'pdf-6271': {
    summary: 'Cumhurbaşkanının halk tarafından doğrudan seçilmesine ilişkin adaylık, iki turlu oylama ve kampanya finansmanı kurallarını belirler.',
    criticalPoints: [
      'Aday gösterme: TBMM’de grubu bulunan partiler, son seçimde tek/birlikte %5 alan partiler veya 100.000 seçmen.',
      '40 yaşını doldurmuş, yükseköğrenimli, milletvekili seçilme yeterliğine sahip Türk vatandaşı aday olabilir.',
      'İlk turda %50+1 çıkmazsa 2. pazar günü en çok oy alan 2 aday arasında ikinci tur yapılır.',
    ],
    detailedPoints: [
      'Bir kimse en fazla iki defa Cumhurbaşkanı seçilebilir (2. dönemde TBMM’nin seçimi yenilemesi istisnası saklıdır).',
      'İkinci tura kalan adaylardan biri ölür veya yeterliğini yitirirse 1. tur sırasına göre sonraki aday ikame edilir; tek aday kalırsa referandum yapılır.',
      'Makamın boşalması halinde 45 gün içinde yeni Cumhurbaşkanı seçimi yapılır.',
      'Adaylar yalnızca Türk vatandaşlarından bağış alabilir; seçim hesaplarını YSK denetler.',
      'Seçimlerin yenilenmesi kararı verilirse 60. günü takip eden ilk pazar günü TBMM ve CB seçimi birlikte yapılır.',
    ],
  },
  'pdf-7062': {
    summary: 'Yüksek Seçim Kurulunun yapısını, 11 üyesinin seçim usulünü, genel müdürlüklerini ve kararlarının kesinliğini düzenler.',
    criticalPoints: [
      '7 asıl + 4 yedek = 11 üye (6’sını Yargıtay, 5’ini Danıştay Genel Kurulu seçer).',
      'YSK üyelerinin görev süresi 6 yıldır; süresi biten yeniden seçilebilir.',
      'YSK kararları kesindir; aleyhine AYM bireysel başvurusu dahil hiçbir yargı merciine gidilemez.',
    ],
    detailedPoints: [
      'YSK Başkanı ve Başkanvekili kendi üyeleri arasından gizli oyla ve salt çoğunlukla seçilir.',
      'Kurul 7 üye ile toplanır ve kararlarını katılanların salt çoğunluğuyla (en az 4 oy) alır.',
      'Boşalan üyeliğe yeni seçilen kişi kalan süreyi değil, tam 6 yıllık görev süresini tamamlar.',
      'Merkez teşkilatında Seçim Hizmetleri Genel Müdürlüğü ve Seçmen Kütüğü Genel Müdürlüğü bulunur.',
      'Taşrada il ve ilçe seçim kurulları seçim müdürlükleriyle birlikte görev yapar.',
    ],
  },
  'pdf-2935': {
    summary: 'Olağanüstü hal ilanı usulünü, vatandaşlara getirilecek yükümlülükleri, mülki amir yetkilerini ve OHAL tedbirlerini düzenler.',
    criticalPoints: [
      'Cumhurbaşkanı en fazla 6 ay süreyle OHAL ilan eder; aynı gün Resmi Gazete’de yayımlanıp TBMM onayına sunulur.',
      'TBMM her defasında en fazla 4 ay uzatabilir (savaş halinde 4 ay sınırı aranmaz).',
      'OHAL tedbirlerine karşı açılan davalarda yürütmenin durdurulması kararı verilemez (m.33).',
    ],
    detailedPoints: [
      'OHAL sebepleri: Savaş, kalkışma, şiddet hareketlerinin yaygınlaşması, tabii afet, salgın hastalık ve ağır ekonomik bunalım.',
      'Tabii afet ve salgın hastalıklarda 18–60 yaş arası vatandaşlara çalışma, para ve mal yükümlülüğü getirilebilir.',
      'Şiddet olayları OHAL’inde sokağa çıkma yasağı, yayın yasakları ve toplantı erteleme/yasaklama uygulanabilir.',
      'Bir ilde OHAL ilanında yetki ve koordinasyon o ilin valisine aittir; vali gerektiğinde askeri birliklerden yardım isteyebilir.',
      'OHAL CBK’ları 3 ay içinde TBMM’de görüşülmezse kendiliğinden yürürlükten kalkar.',
    ],
  },
  'pdf-5901': {
    summary: 'Türk vatandaşlığının doğumla ve sonradan kazanılması, çıkma izni, kaybettirme ve Mavi Kart rejimini düzenler.',
    criticalPoints: [
      'Doğumla kazanmada esas ilke soy bağıdır; tamamlayıcı ilke doğum yeri esasıdır.',
      'Genel yoldan kazanma için geriye doğru kesintisiz 5 yıl, evlilik yoluyla kazanma için en az 3 yıl evlilik gerekir.',
      'Çıkma iznine İçişleri Bakanlığı, istisnai kazanma ve kaybettirmeye Cumhurbaşkanı karar verir.',
    ],
    detailedPoints: [
      'İstisnai yoldan vatandaşlık kazanmada 5 yıllık ikamet şartı aranmaz; Cumhurbaşkanı kararıyla kazanılır.',
      'Doğumla Türk vatandaşı olup çıkma izniyle ayrılanlar Mavi Kart haklarından (seçme-seçilme ve asli memuriyet hariç) yararlanır.',
      'Yalan beyan veya önemli hususları gizleyerek vatandaşlık kazananların kararı iptal edilir (geriye yürür).',
      'Evlat edinilen ergin olmayan yabancı milli güvenlik engeli yoksa vatandaşlık kazanabilir.',
      'Vatandaşlıktan kaybettirme ve ret kararlarına karşı idari yargı yolu açıktır.',
    ],
  },
  'pdf-2893': {
    summary: 'Türk Bayrağının standart oranlarını, çekilip indirilme esaslarını, yarıya çekilme hallerini ve kullanım yasaklarını düzenler.',
    criticalPoints: [
      'Bayrağın boyu genişliğinin (G) 1,5 katıdır (2:3 oranı); uçkurluk genişliği 1/30 G’dir.',
      '10 Kasım’da ve milli yas ilan edilen günlerde yarıya çekilir.',
      'Yırtık, kirli, soluk kullanılamaz; elbise/üniforma ve ticari/siyasi amblem yapılamaz.',
    ],
    detailedPoints: [
      'Kamu kurumlarında ve yurt dışı temsilciliklerde sürekli çekili kalır; törenle çekilip indirilen yerlerde gün doğuşu-batışı esas alınır.',
      'Cumhurbaşkanı, şehitler, eski cumhurbaşkanları ve Tüzükteki kişilerin tabutlarına örtülebilir.',
      'Açılış törenlerinde Atatürk heykellerine ve resmi yemin törenlerinde masalara örtülebilir.',
      'Kanuna aykırı bayrakların satışı ve kullanımı valilik ve kaymakamlıklarca önlenir ve toplatılır.',
      'Ayın dış çapı 1/2 G, iç çapı 0,4 G, yıldız dairesi çapı 1/4 G oranındadır.',
    ],
  },

  // ==================== İDARE HUKUKU (13) ====================
  'pdf-657': {
    summary: 'Devlet memurlarının hizmet sınıflarını, ödev ve yasaklarını, disiplin cezalarını ve özlük haklarını düzenleyen temel personel kanunudur.',
    criticalPoints: [
      'Disiplin cezaları: Uyarma, Kınama, Aylıktan Kesme (1/30–1/8), Kademe İlerlemesinin Durdurulması (1–3 yıl), Çıkarma.',
      'Uyarma/kınama/aylıktan kesmede itiraz 7 gün; disiplin cezalarında savunma süresi en az 7 gündür.',
      'Adaylık süresi en az 1 yıl, en çok 2 yıldır; mazeretsiz kesintisiz 10 gün göreve gelmeyen çekilmiş sayılır.',
    ],
    detailedPoints: [
      'Temel ilkeler: Sınıflandırma (12 hizmet sınıfı), Kariyer ve Liyakat ilkeleri.',
      'İstihdam şekilleri: Memurlar (4/A), Sözleşmeli Personel (4/B), İşçiler (4/D) — geçici personel (4/C) kaldırılmıştır.',
      'Uyarma ve kınamada zamanaşımı 1 ay, aylıktan kesme ve kademe durdurmada 1 ay; çıkarma cezasında 6 aydır (her halde ceza zamanaşımı 2 yıl).',
      'İzinler: 1–10 yıl arası yıllık izin 20 gün, 10 yıldan fazla 30 gün; analık izni doğum öncesi 8 + sonrası 8 hafta.',
      'Tüm disiplin cezalarına karşı idari yargıda 60 gün içinde iptal davası açılabilir.',
    ],
  },
  'pdf-4483': {
    summary: 'Memurlar ve diğer kamu görevlilerinin görevleri sebebiyle işledikleri suçlardan dolayı yargılanabilmeleri için ön inceleme ve soruşturma izni usulünü düzenler.',
    criticalPoints: [
      'İlçede görevli memurlar için izin mercii Kaymakam; ilde ve merkez ilçede görevliler için Vali’dir.',
      'Soruşturma izni verilip verilmemesine karar verme süresi ön inceleme dahil en çok 30 gün (+15 gün ek süre).',
      'İzin kararına karşı itiraz süresi tebliğden itibaren 10 gündür (Bölge İdare Mahkemesi veya Danıştay 2. Daire).',
    ],
    detailedPoints: [
      'Kaymakamlar hakkında soruşturma iznini Vali (il veya bölge durumu dışında İçişleri Bakanı — merkez/il ayrımına dikkat: kaymakamlar ilde Vali, büyükşehir/merkezde İçişleri Bakanlığı yetkisi; m.3 ilçe/il ayrımı!).',
      'Valiler ve büyükşehir belediye başkanları hakkında soruşturma izni İçişleri Bakanı tarafından verilir.',
      'Ağır cezayı gerektiren suçüstü hallerinde genel hükümler doğrudan uygulanır, 4483 izni aranmaz.',
      'Disiplin soruşturması açılması için 4483 sayılı Kanuna göre izin alınmasına gerek yoktur.',
      'İtiraz merciinin vereceği kararlar kesindir.',
    ],
  },
  'pdf-3628': {
    summary: 'Kamu görevlilerinin mal bildiriminde bulunma yükümlülüğünü ve rüşvet/yolsuzluk suçlarında soruşturma usullerini düzenler.',
    criticalPoints: [
      'Genel mal bildirimi sonu (0) ve (5) ile biten yılların en geç Şubat ayı sonuna kadar yenilenir.',
      'Mal varlığında önemli değişiklik olursa 1 ay içinde ek mal bildirimi verilmelidir.',
      '3628 kapsamındaki yolsuzluk ve rüşvet suçlarında 4483 sayılı Kanun (soruşturma izni) uygulanmaz!',
    ],
    detailedPoints: [
      'Göreve başlarken, görevden ayrılırken (1 ay içinde) ve malvarlığında asgari aylık net tutarın 5 katını aşan artışta bildirim zorunludur.',
      'Mal bildirimleri gizlidir ve özlük dosyasında saklanır.',
      'Gerçeğe aykırı mal bildiriminde bulunan veya süresinde bildirim vermeyen memura hapis ve kamu hizmetinden yasaklama uygulanır.',
      'Haksız mal edinme tespit edilirse haksız edinilen malın zoralımına karar verilir.',
      'Kapsama giren suçlarda Cumhuriyet savcıları doğrudan soruşturma başlatır.',
    ],
  },
  'pdf-5176': {
    summary: 'Kamu Görevlileri Etik Kurulunun kuruluşunu, etik davranış ilkelerini ve etik ihlal inceleme usulünü belirler.',
    criticalPoints: [
      'Kurul 11 üyeden oluşur; üyeleri Cumhurbaşkanı tarafından 4 yıl için seçilir.',
      'Cumhurbaşkanı, TBMM üyeleri, TSK, yargı mensupları ve üniversiteler bu Kanun kapsamı dışındadır.',
      'Başvurular kural olarak en az genel müdür ve eşiti üst düzey görevliler için doğrudan Kurula yapılır.',
    ],
    detailedPoints: [
      'Etik ilkeler: Saydamlık, tarafsızlık, dürüstlük, hesap verebilirlik ve kamu yararını gözetme.',
      'Genel müdürün altındaki kamu görevlileri hakkındaki başvurular kurumların kendi yetkili disiplin kurullarınca incelenir.',
      'Kurul incelemelerini başvuru veya ihbar tarihinden itibaren en geç 3 ay içinde sonuçlandırır.',
      'Kurulun etik ihlal tespit kararları Resmi Gazete’de yayımlanabilir (AYM iptali sonrası yayım hükmü yeniden düzenlenmiştir).',
      'Kurum içi etik komisyonları en az 3 kişiden oluşur.',
    ],
  },
  'pdf-4688': {
    summary: 'Kamu görevlilerinin sendika ve konfederasyon kurma haklarını, toplu sözleşme sürecini ve Kamu Görevlileri Hakem Kurulunu düzenler.',
    criticalPoints: [
      'Sendika kurmak için önceden izin alınmaz; memurların grev ve toplu iş bırakma hakkı yoktur.',
      'Toplu sözleşme 2 yıl için Ağustos ayının ilk iş günü başlar ve en geç son iş günü tamamlanır.',
      'Anlaşmazlık halinde 11 üyeli Kamu Görevlileri Hakem Kurulu 5 iş günü içinde kesin karar verir.',
    ],
    detailedPoints: [
      'Mülki idare amirleri (vali, kaymakam), hakimler-savcılar, TSK, emniyet ve MİT mensupları sendika kuramaz ve üye olamaz.',
      'Toplam 11 hizmet kolu belirlenmiştir; sendikalar yalnızca kendi hizmet kolundaki iş yerlerinde kurulabilir.',
      'Sendika yöneticiliği nedeniyle aylıksız izne ayrılanların özlük hakları korunur.',
      'Kurum İdari Kurulları yılda 2 kez (Nisan ve Ekim aylarında) toplanır.',
      'Kamu Görevlileri Hakem Kurulunun kararları kesindir ve toplu sözleşme hükmündedir.',
    ],
  },
  'pdf-7315': {
    summary: 'İlk defa veya yeniden kamu hizmeti ve görevlerine atanacaklar hakkında yapılacak arşiv araştırması ve güvenlik soruşturmasının esaslarını düzenler.',
    criticalPoints: [
      'İlk defa/yeniden memuriyete atanacak herkese Arşiv Araştırması; gizlilik dereceli/kritik kadrolara ayrıca Güvenlik Soruşturması yapılır.',
      'Mülki idare amirleri, hakim-savcılar, emniyet, TSK, MİT ve öğretmenler hakkında güvenlik soruşturması zorunludur.',
      'Değerlendirme Komisyonu atamaya yetkili amirin başkanlığında en az 5 kişiden oluşur.',
    ],
    detailedPoints: [
      'Arşiv araştırması adli sicil, kolluk aramaları ve tahdit bilgilerini kapsar; 30 iş günü içinde sonuçlandırılır.',
      'Güvenlik soruşturması ise kişinin kolluk ve istihbarat kayıtlarıyla yabancı devlet/terör örgütü iltisakını inceler; 60 iş günü içinde tamamlanır.',
      'Soruşturmayı MİT, Emniyet Genel Müdürlüğü ve mahalli mülki idare amirlikleri yürütür.',
      'Elde edilen kişisel veriler değerlendirme amacının dışında kullanılamaz ve 2 yıl sonra (veya işlem kesinleşince) silinir.',
      'Atama yapılmaması kararına karşı 60 gün içinde idari yargıda dava açılabilir.',
    ],
  },
  'pdf-2942': {
    summary: 'Devlet ve kamu tüzel kişilerinin kamu yararı gerektirdiği hallerde özel mülkiyetteki taşınmazları bedelini peşin ödeyerek edinme usulünü düzenler.',
    criticalPoints: [
      'Öncelikle satın alma usulü denenir; anlaşma olmazsa Asliye Hukuk Mahkemesinde bedel tespiti ve tescil davası açılır.',
      'İdare, kamulaştırma kararından itibaren 5 yıl içinde amacına uygun işlem yapmazsa malikin geri alma hakkı doğar.',
      'Kamulaştırma bedeli kural olarak nakden ve peşin ödenir (büyük projelerde en fazla 5 yıl taksit).',
    ],
    detailedPoints: [
      'Kamu yararı kararını: Köyde köy ihtiyar heyeti, belediyede belediye encümeni, il özel idaresinde il encümeni, bakanlıklarda ilgili bakanlık verir.',
      'Onay mercii: Köy/belediye/il özel idaresi kararlarında ilçede Kaymakam, il merkezinde Vali onaylar.',
      'Acele kamulaştırma (m.27): Yurt savunması veya Cumhurbaşkanınca aceleliğine karar verilen hallerde mahkemece 7 gün içinde kıymet takdiriyle el konulabilir.',
      'Bedel tespiti davasında idare tarafından taşınmazın malikine yapılan tebligattan itibaren 30 gün içinde idari yargıda iptal davası açılabilir.',
      'Trampa yoluyla kamulaştırma malikin kabulü halinde mümkündür.',
    ],
  },
  'pdf-2886': {
    summary: 'Kamu idarelerinin satış, kiraya verme, trampa ve mülkiyetin gayri ayni hak tesisi (gelir getirici) ihalelerinin usulünü düzenler.',
    criticalPoints: [
      '4734 s.K. harcama (alım) ihalelerini; 2886 s.K. ise genellikle satış, kiralama gibi gelir getirici işlemleri düzenler.',
      'İhale usulleri: Kapalı teklif (esas usul), Belli istekliler arasında kapalı teklif, Açık teklif, Pazarlık, Yarışma.',
      'Geçici teminat miktarı tahmin edilen bedelin %3’üdür; kesin teminat ise ihale bedelinin %6’sıdır.',
    ],
    detailedPoints: [
      'Temel ilkeler: İhtiyaçların en iyi şekilde, uygun şartlarla, zamanında karşılanması ve ihalede açıklık ile rekabetin sağlanması.',
      'İta amiri ihale kararını karar tarihinden itibaren en geç 15 iş günü içinde onaylar veya gerekçesiyle iptal eder.',
      'İhalelere katılamayacak olanlar arasında ihale yetkilileri, komisyon üyeleri ve bunların belirli derecede yakınları bulunur.',
      'Sözleşme yapıldıktan sonra idareye veya yükleniciye göre fesih ve teminat iradı esasları düzenlenmiştir.',
      'İhale yasaklamaları 1 yıla kadar (ilgili bakanlıkça) Resmi Gazete’de ilan edilir.',
    ],
  },
  'pdf-4734': {
    summary: 'Kamu kurumlarının mal, hizmet alımı ve yapım işi (harcama) ihalelerinin şeffaflık, rekabet ve denetim esaslarını düzenler.',
    criticalPoints: [
      'Temel ihale usulleri: Açık ihale usulü (esas), Belli istekliler arasında ihale usulü, Pazarlık usulü (doğrudan temin ihale usulü değil, alım yöntemidir!).',
      'İdari başvuru: Önce ihaleyi yapan idareye şikayet (10/5 gün), ardından Kamu İhale Kurumuna itirazen şikayet (10 gün) zorunludur.',
      'Geçici teminat en az %3 oranındadır (itiraz süreçleri tüketilmeden idari yargıya dava açılamaz).',
    ],
    detailedPoints: [
      'Temel ilkeler: Saydamlık, rekabet, eşit muamele, güvenirlik, gizlilik, kamuoyu denetimi, ihtiyaçların uygun şartlarla ve zamanında karşılanması.',
      'Kamu İhale Kurumu (KİK) 9 üyeden oluşur; idari ve mali özerkliğe sahip düzenleyici kurumdur.',
      'Doğrudan temin (m.22): İlan yapılmaksızın ve teminat alınmaksızın parasal limit dahilinde veya tek kaynak durumlarında yapılır.',
      'İhale kararlarına karşı yasaklılık yaptırımı fiilin ağırlığına göre 1 yıldan 2 yıla kadar verilir.',
      'Aşırı düşük tekliflerin (m.38) ihale komisyonunca sorgulanıp değerlendirilmesi zorunludur.',
    ],
  },
  'pdf-4735': {
    summary: '4734 sayılı Kamu İhale Kanununa göre yapılan ihaleler sonucunda imzalanan kamu ihale sözleşmelerinin uygulanmasını ve feshini düzenler.',
    criticalPoints: [
      'Sözleşme türleri: Anahtar teslimi götürü bedel, Götürü bedel, Birim fiyat ve Karma sözleşmeler.',
      'Sözleşmelerde mücbir sebep halleri dışında süre uzatımı ve fiyat farkı esasları belirlenmiştir.',
      'İdare ile yüklenici arasında sözleşme imzalandıktan sonra çıkan uyuşmazlıklar kural olarak adli yargıda (Asliye Hukuk/Ticaret) çözülür.',
    ],
    detailedPoints: [
      'Yüklenicinin sözleşmeyi devri ancak zorunlu hallerde ve ihale yetkilisinin yazılı izniyle mümkündür.',
      'İş artışı: Götürü bedel işlerde %10’a, birim fiyat sözleşmelerde %20’ye kadar iş artışı yaptırılabilir.',
      'Mücbir sebepler: Doğal afetler, kanuni grev, genel salgın hastalık ve kısmi/genel seferberlik ilanı.',
      'Kesin teminat işin kabulü ve SGK borcu bulunmadığının belgelenmesiyle iade edilir.',
      'Sözleşmenin feshi halinde kesin teminat Hazineye gelir kaydedilir ve yasaklama işlemi başlatılır.',
    ],
  },
  'pdf-1774': {
    summary: 'Konaklama tesisleri, çalışanlar ve belirli iş yerlerinde kimlik bildirme yükümlülüğünü ve mülki amir/kolluk denetimini düzenler.',
    criticalPoints: [
      'Otel, motel, pansiyon, kamp vb. yerler konaklayanların kimlik ve geliş-ayrılış kayıtlarını elektronik ortamda (KBS) anlık kolluğa bildirir.',
      'Çalışanlara ait kimlik bildirme belgesi işe başlamadan itibaren 3 gün içinde kolluğa verilir.',
      'Yükümlülüğe uymayan işletmelere mülki idare amirleri (vali/kaymakam) tarafından idari para cezası uygulanır.',
    ],
    detailedPoints: [
      'Geçici konaklama yerleri dışında bekar odaları, iş hanları, şantiyeler ve araç kiralama şirketleri de kapsamdadır.',
      'Araç kiralayan şirketler kiralayan kişinin kimliğini ve kiralanan aracı elektronik sistemle anlık bildirmek zorundadır.',
      'Muhtarların mahalle ve köylerde sürekli veya geçici oturanlarla ilgili bildirim görevleri düzenlenmiştir.',
      'Kayıtlar genel kolluk kuvvetlerinin denetimine her zaman açık tutulmalıdır.',
      'Tekerrür halinde işletme ruhsatının iptaline kadar giden yaptırımlar öngörülmüştür.',
    ],
  },
  'pdf-2860': {
    summary: 'Gerçek ve tüzel kişilerin yardım toplama faaliyetlerinde izin alma makamlarını, yöntemlerini ve mülki idare denetimini düzenler.',
    criticalPoints: [
      'Bir ilin birden fazla ilçesini kapsayan yardım toplamada Vali; bir ilçeyle sınırlı olanlarda Kaymakam izin verir.',
      'Birden fazla ili kapsayan yardım toplama izinlerini faaliyetin yürütüleceği yer valiliği (merkez/ilgililik esası ve İçişleri Bakanlığı bilgisiyle) verir.',
      'İzinsiz yardım toplayanlara mülki amirce idari para cezası verilir ve toplanan değerlere el konulur.',
    ],
    detailedPoints: [
      'Yardım toplama yöntemleri: Makbuzla, belirli yerlere kutu koyarak, bankalarda hesap açtırarak, yardım pulu/bilet satarak ve kültürel/sportif gösteriler düzenleyerek.',
      'Başvurular izin makamına en az 3 kişiyle (gerçek kişi ise) veya yetkili organ kararıyla (dernek/vakıf ise) yapılır.',
      'İzin süresi 1 yılı geçemez; haklı sebeplerle en fazla 1 yıl daha uzatılabilir.',
      'Yardım toplama giderleri toplanan brüt gelirin belirli oranını (genellikle %10–20 sınırları) aşamaz.',
      'Kamu yararına çalışan dernek ve vakıfların bazıları Cumhurbaşkanı kararıyla izin almadan yardım toplayabilir.',
    ],
  },
  'pdf-5726': {
    summary: 'Ceza muhakemesinde tanıklık yapan kişilerin ve yakınlarının can güvenliğinin korunmasına yönelik tedbirleri ve kurulu düzenler.',
    criticalPoints: [
      'Koruma tedbirleri: Kimlik ve adres bilgilerinin gizlenmesi, duruşmada ses/görüntü değiştirilmesi, fiziki koruma, kimlik değiştirme.',
      'Ağırlaştırılmış müebbet, müebbet, alt sınırı 10 yıl+ hapis veya örgütlü/terör suçlarında uygulanır.',
      'Tanık Koruma Kurulu İçişleri Bakanlığı bünyesinde 11 üyeden oluşur (geçici tedbirleri kolluk/savcılık alabilir).',
    ],
    detailedPoints: [
      'Koruma kapsamına tanığın yanı sıra nişanlısı, eşi, altsoyu-üstsoyu ve yakın akrabaları da alınabilir.',
      'Kimlik ve adres değiştirme gibi ağır tedbirler yalnızca Tanık Koruma Kurulu kararıyla uygulanabilir.',
      'Soruşturma aşamasında Cumhuriyet savcısı, kovuşturma aşamasında mahkeme geçici koruma kararı verebilir.',
      'Tedbir uygulanan kişilere geçici maddi yardım ve iş/yerleşim yeri temini sağlanabilir.',
      'Gizlilik ihlali ağır ceza yaptırımına tabidir.',
    ],
  },

  // ==================== MAHALLİ İDARELER (7) ====================
  'pdf-5393': {
    summary: 'Belediyelerin kuruluşunu, organlarını (Meclis, Encümen, Başkan), görevlerini, bütçesini ve mülki idare vesayetini düzenler.',
    criticalPoints: [
      'Belediye kurulabilmesi için nüfusun 5.000 ve üzerinde olması gerekir (Cumhurbaşkanı kararı ile kurulur).',
      'Belediye meclisi kararları kesinleştikten itibaren en geç 7 gün içinde mülki idare amirine gönderilir (gönderilmeyen karar yürürlüğe girmez!).',
      'Meclis her ayın ilk haftası toplanır; yılda 1 ay tatil yapabilir.',
    ],
    detailedPoints: [
      'Belediye organları: Belediye Meclisi (karar organı), Belediye Encümeni (yürütme/danışma), Belediye Başkanı (temsil ve yürütme).',
      'Belediye başkanı meclis kararını hukuka aykırı bulursa 5 gün içinde gerekçesiyle geri gönderebilir; meclis üye tam sayısının salt çoğunluğuyla ısrar ederse kesinleşir.',
      'Kesinleşen meclis kararına karşı mülki idare amiri 10 gün içinde idari yargıya iptal davası açabilir.',
      'Belediyenin yılı kesinleşmiş bütçe gelirlerinin %10’unu aşan iç borçlanması Meclis salt çoğunluğu, %10’un üzeri Çevre, Şehircilik ve İklim Değişikliği Bakanlığı onayı gerektirir.',
      'Belediye hizmetlerinin aksaması halinde Sulh Hukuk Hakiminin tespiti üzerine İçişleri Bakanının bildirimiyle Vali hizmeti yerine getirebilir.',
    ],
  },
  'pdf-5216': {
    summary: 'Büyükşehir belediyelerinin kuruluş şartlarını, büyükşehir ve ilçe belediyeleri arasındaki görev paylaşımını ve organlarını düzenler.',
    criticalPoints: [
      'Büyükşehir belediyesi kurulabilmesi için ilin toplam nüfusunun 750.000’den fazla olması şarttır ve kanunla kurulur.',
      'Büyükşehir belediye sınırları il mülki sınırlarıdır (30 büyükşehirde il özel idareleri kaldırılmıştır).',
      'Büyükşehir belediye meclisi ilçe belediye meclis kararlarını değiştirerek veya aynen kabul edebilir; büyükşehir başkanı 7 gün içinde meclise iade edebilir.',
    ],
    detailedPoints: [
      'Büyükşehir belediye meclisi, ilçe belediye başkanları ile ilçe meclis üyelerinin 1/5’inden oluşur.',
      'Büyükşehir encümeni: Belediye başkanının başkanlığında, meclisin kendi üyeleri arasından seçeceği 5 üye + genel sekreter dahil başkanın belirlediği 5 birim amirinden (toplam 11 kişi) oluşur.',
      'UKOME (Ulaşım Koordinasyon Merkezi) ve AYKOME (Altyapı Koordinasyon Merkezi) büyükşehir bünyesinde görev yapar.',
      'Büyükşehir belediyesinde ilçe belediyelerinin imar planı değişikliklerini onaylama ve denetleme yetkisi büyükşehir meclisine aittir.',
      'Kırsal mahalle veya kırsal yerleşik alan statüsü ilçe meclisi teklifi ve büyükşehir meclisi kararıyla belirlenir.',
    ],
  },
  'pdf-5302': {
    summary: 'İl özel idarelerinin organlarını (Vali, İl Genel Meclisi, İl Encümeni), görev alanını ve çalışma usulünü düzenler.',
    criticalPoints: [
      'İl Genel Meclisi Başkanı, Vali değil, meclis üyelerinin kendi arasından seçtiği başkandır.',
      'İl Encümeni Başkanı Vali’dir (katılamadığında Genel Sekreter başkanlık eder).',
      '30 büyükşehir belediyesi bulunan ilde İl Özel İdareleri kaldırılmıştır (51 ilde mevcuttur).',
    ],
    detailedPoints: [
      'İl genel meclisi kararları 5 gün içinde Valiye gönderilir; Vali 7 gün içinde geri gönderebilir; meclis salt çoğunlukla ısrar ederse kesinleşir.',
      'İl encümeni: Vali başkanlığında meclisin seçtiği 3 üye + Valinin birim amirleri arasından seçtiği 3 üye (toplam 7 kişi).',
      'İl özel idaresi il sınırları içinde tarım, sağlık, bayındırlık, kültür ve belediye sınırları dışındaki imar/altyapı hizmetlerini yürütür.',
      'Genel sekreter il özel idaresinin idari amiridir; Valinin teklifi üzerine İçişleri Bakanınca (atama usulü) görevlendirilir.',
      'Bütçe Kasım ayında görüşülerek Aralık ayı başında kesinleşir.',
    ],
  },
  'pdf-442': {
    summary: 'Köy idaresinin kuruluşunu, organlarını (Köy Derneği, İhtiyar Meclisi, Muhtar), mecburi-ihtiyari işlerini ve imece-salmayı düzenler.',
    criticalPoints: [
      'Nüfusu 2.000’den aşağı olan yurtlara köy denir; İçişleri Bakanlığı kararıyla kurulur.',
      'Köy organları: Köy Derneği (köydeki tüm seçmenler), İhtiyar Meclisi ve Muhtar.',
      'Köy işleri mecburi ve isteğe bağlı (ihtiyari) işler olarak ikiye ayrılır; imece ve salma başlıca gelir/çalışma yöntemleridir.',
    ],
    detailedPoints: [
      'Köy muhtarının köy yararına olmayan kararlarını ilçede Kaymakam, merkez ilçede Vali bozabilir (ancak muhtar yerine doğrudan karar alamaz).',
      'Köy İhtiyar Meclisinin tabii üyeleri: Köy öğretmeni ve köy imamıdır.',
      'Büyükşehir belediyesi olan 30 ilde köylerin tüzel kişiliği 6360 sayılı Kanunla kaldırılarak mahalleye dönüştürülmüştür.',
      'Köy korucuları (güvenlik korucuları) ve köy bütçesi esasları 442 sayılı Kanunda düzenlenmiştir.',
      'Salma, köy bütçesinin giderlerini karşılamak için hane başına alınan yerel katkıdır.',
    ],
  },
  'pdf-5355': {
    summary: 'Belediyeler, il özel idareleri ve köylerin ortak hizmet yürütmek üzere kurdukları mahalli idare birliklerinin kuruluşunu düzenler.',
    criticalPoints: [
      'Mahalli idare birliği, ilgili meclislerin kararı üzerine Cumhurbaşkanının izniyle kurulur ve tüzel kişilik kazanır.',
      'Birlik organları: Birlik Meclisi, Birlik Encümeni ve Birlik Başkanı.',
      'Köylere Hizmet Götürme Birliklerinin (KHGB) başkanı ilçede Kaymakam, merkez ilçede Vali (veya görevlendirdiği vali yardımcısı)dır.',
    ],
    detailedPoints: [
      'Birlikler su, kanalizasyon, katı atık, turizm, altyapı veya ortak satın alma amacıyla kurulabilir.',
      'Birlik meclisi yılda en az 2 defa (Mayıs ve Ekim veya tüzüğünde belirtilen aylarda) toplanır.',
      'Birlikler kendi adlarına bütçe yapar, personel istihdam edebilir ve taşınır/taşınmaz mal edinebilir.',
      'Köylere Hizmet Götürme Birliği encümeni; birlik başkanı + 2 il genel meclisi üyesi + 2 köy muhtarından (toplam 5 kişi) oluşur.',
      'Birlik tüzüğünün değiştirilmesi de kuruluş iznindeki usule tabidir.',
    ],
  },
  'pdf-2972': {
    summary: 'İl genel meclisi, belediye başkanlığı, belediye meclisi ve köy/mahalle muhtarlık seçimlerinin takvimini ve seçim sistemini düzenler.',
    criticalPoints: [
      'Mahalli idare seçimleri 5 yılda bir Mart ayının son pazar günü yapılır.',
      'Belediye başkanlığı ve muhtarlık seçimlerinde tek turlu çoğunluk sistemi; meclis seçimlerinde %10 barajlı D’Hondt uygulanır.',
      'Muhtarlık ve ihtiyar heyeti seçimlerinde siyasi partiler aday gösteremez.',
    ],
    detailedPoints: [
      'Meclis üyeliklerinin dağıtımında ilçe seçim çevresindeki toplam geçerli oyların 1/10’u (%10 barajı) D’Hondt öncesi düşülür.',
      'Büyükşehir belediye başkanlığı seçiminde tüm ildeki seçmenler oy kullanır.',
      'Seçimlerin başlangıç tarihi seçim yılının 1 Ocak günüdür.',
      'Boşalan belediye başkanlığı halinde belediye meclisi yeni başkan seçer (terör soruşturması dışında meclis üyeleri arasından).',
      'Mahalli idarelerde adaylık için yaş şartı 18’dir; muhtarlık için en az 6 aydır o mahalle/köyde ikamet şartı aranır.',
    ],
  },
  'pdf-6360': {
    summary: '13 (toplam 14 ile çıkan) ilde büyükşehir belediyesi kurulmasını, 30 büyükşehirde il özel idareleri ve köylerin kaldırılmasını düzenler.',
    criticalPoints: [
      '30 büyükşehir ilinde İl Özel İdareleri, belde belediyeleri ve köylerin tüzel kişiliği kaldırılmıştır.',
      'Kaldırılan köyler mahalleye dönüşmüş; il mülki sınırları büyükşehir belediye sınırı sayılmıştır.',
      'Valilikler bünyesinde Yatırım İzleme ve Koordinasyon Başkanlığı (YİKOB) kurulmuştur.',
    ],
    detailedPoints: [
      'Büyükşehir ilçe belediyesi kurulabilmesi için nüfus şartı 20.000’e indirilmiştir.',
      'Kaldırılan köylerin ve beldelerin mal varlıkları ilgili ilçe belediyesine veya büyükşehir belediyesine devredilmiştir.',
      'YİKOB, illerde kamu kurumlarının yatırım ve hizmetlerini izleyen, koordine eden ve merkezi idare temsilcisi olarak görev yapan özel bütçeli olmayan bir kuruluştur.',
      'Vergi gelirlerinden büyükşehirlere ayrılan pay oranları yeniden düzenlenmiştir.',
      'Toplam büyükşehir belediyesi sayısı 30’a çıkarılmıştır (sonradan Ordu eklenmiştir).',
    ],
  },

  // ==================== EKONOMİ (4) ====================
  'pdf-ekonomi-teori': {
    summary: 'Kaymakamlık Alan Bilgisi sınavında 5018, 4046 ve 4054 sayılı kanunlar dışındaki mikroekonomi, makroekonomi, para-banka, uluslararası iktisat ve Türkiye ekonomisi teorik/sayısal sorularını kapsar.',
    criticalPoints: [
      'Mikroekonomi: Talep-arz esneklikleri, Hicks/Slutsky ikame-gelir etkisi, tam rekabet, monopol (Lerner Endeksi), oligopol (Cournot/Stackelberg/Bertrand) ve piyasa başarısızlıkları (Pigou/Coase/Samuelson).',
      'Makroekonomi & Para-Banka: GSYH/deflatör, Keynesyen açık ekonomi çarpanı, IS-LM dışlama etkisi ve likidite tuzağı, Phillips eğrisi (NAIRU), para çarpanı ve TCMB açık piyasa araçları.',
      'Uluslararası İktisat & Türkiye Ekonomisi: Mundell-Fleming (İmkânsız Üçlü), Marshall-Lerner ve J-eğrisi, ödemeler bilançosu dengesi, 2001 sonrası enflasyon hedeflemesi ve güncel makro göstergeler.',
    ],
    detailedPoints: [
      'Tüketici dengesinde fayda maksimizasyonu MUx/Px = MUy/Py koşuluyla sağlanır; Giffen malında negatif gelir etkisi pozitif ikame etkisinden büyüktür.',
      'Tam rekabette uzun dönem dengesi P = MC = min ATC iken monopolde MR = MC ve Lerner Endeksi L = (P - MC)/P = 1/|e_d| formülüyle ölçülür.',
      'Dışa açık gelir vergili harcama çarpanı k = 1 / [1 - c(1 - t) + m], genişletilmiş para çarpanı m = (1 + c) / (r_r + e + c) biçimindedir.',
      'IS-LM analizinde LM yataysa (likidite tuzağı) maliye politikası tam etkin, LM dikeyse (Klasik bölge) genişletici maliye politikası tam dışlamaya yol açar.',
      'Mundell-Fleming modelinde tam sermaye hareketliliği altında esnek kurda para politikası, sabit kurda maliye politikası tam etkindir.',
    ],
  },
  'pdf-5018': {
    summary: 'Merkezi yönetim ve genel yönetim bütçe süreçlerini, mali kontrolü, harcama yetkilisi-gerçekleştirme görevlisi ayrımını ve iç denetimi düzenler.',
    criticalPoints: [
      'Genel yönetim kapsamı: Merkezi yönetim (I, II, III sayılı cetveller), Sosyal Güvenlik Kurumları (IV) ve Mahalli İdareler.',
      'I sayılı cetvel Genel Bütçeyi (TBMM, Cumhurbaşkanlığı, Bakanlıklar, Yargı), II sayılı cetvel Özel Bütçeli İdareleri (Üniversiteler vb.), III sayılı cetvel Düzenleyici ve Denetleyici Kurumları kapsar.',
      'Merkezi yönetim bütçe kanunu teklifi mali yılbaşından en az 75 gün önce, kesin hesap kanunu teklifi mali yıl sonundan itibaren en geç 6 ay içinde TBMM’ye sunulur.',
    ],
    detailedPoints: [
      '5018 m.11 uyarınca üst yönetici bakanlıklarda bakan, diğer kamu idarelerinde en üst yönetici, il özel idarelerinde vali ve belediyelerde belediye başkanıdır.',
      'Harcama yetkilisi ile muhasebe yetkilisi görevi aynı kişide birleşemez; mali hizmetler biriminde ön mali kontrol görevini yürütenler mali işlem sürecinde onay/gerçekleştirme görevlisi olamaz.',
      'İç kontrol: Ön mali kontrol (harcama birimleri ve strateji geliştirme birimi) ile İç Denetim (İç Denetçiler ve İç Denetim Koordinasyon Kurulu) olmak üzere iki aşamalıdır.',
      'Dış denetim TBMM adına Sayıştay tarafından düzenlilik ve performans denetimi kapsamında yürütülür; Genel Uygunluk Bildirimi kesin hesabın sunulduğu tarihten itibaren 75 gün içinde TBMM’ye verilir.',
      'Ödenek üstü harcama yapılamaz; idareler arasında ödenek aktarmaları kanunla, kurum içi aktarmalar ise mevzuatta belirlenen sınırlar dahilinde yapılır.',
    ],
  },
  'pdf-4046': {
    summary: 'Kamu iktisadi teşebbüsleri ve devlete ait işletmelerin özelleştirme yöntemlerini, değerleme sürecini, istihdam/nakil haklarını ve Özelleştirme İdaresi Başkanlığını düzenler.',
    criticalPoints: [
      'Özelleştirme yöntemleri (m.18): Satış, Kiralama, İşletme hakkının devri (İHD), Mülkiyetin gayri ayni hak tesisi ve Gelir ortaklığı modeli ile diğer hukuki tasarruflar.',
      'Özelleştirme Yüksek Kurulunun (ÖYK) yetkileri 703 sayılı KHK (2018) ile Cumhurbaşkanına devredilmiş; Özelleştirme İdaresi Başkanlığı (ÖİB) Hazine ve Maliye Bakanlığı ile ilgilendirilmiştir.',
      'Özelleştirme kapsam ve programındaki kuruluşlarda 4/A (657 memur) ve 4/B/sözleşmeli personelin diğer kamu kurumlarına nakli (m.22) ile 4857 işçilere iş kaybı tazminatı (m.21) güvence altına alınmıştır.',
    ],
    detailedPoints: [
      'Değer tespit komisyonu en az üç kişiden oluşur; İndirgenmiş Nakit Akımları (İNA), Defter Değeri, Net Aktif Değeri ve Fiyat/Kazanç gibi uluslararası değerleme yöntemlerinden en az ikisi uygulanır.',
      'Stratejik kuruluşlarda devletin ekonomi ve güvenlik gerekleriyle karar alma süreçlerinde belirleyici olabilmesi için "imtiyazlı hisse (altın hisse)" tesis edilebilir (m.13).',
      '7491 sayılı Kanun ve 7579 sayılı Kanun (2026) dahil güncel düzenlemelerle özelleştirme kapsamındaki taşınmazların imar, ihale, devir ve süre uzatımı hükümleri güncellenmiştir.',
      'Özelleştirme işlemlerine karşı açılan iptal davaları 2577 sayılı İYUK m.20/A kapsamında ivedi yargılama usulüne tabidir (dava açma süresi 30 gün).',
      'Özelleştirme gelirleri Özelleştirme Fonunda toplanır; fonda biriken kaynaklar Hazineye ve yasal paydaşlara aktarılır.',
    ],
  },
  'pdf-4054': {
    summary: 'Mal ve hizmet piyasalarındaki rekabeti kısıtlayıcı anlaşmaları, hakim durumun kötüye kullanılmasını ve yoğunlaşma doğuran birleşme-devralmaları denetleyen Rekabet Hukuku kanunudur.',
    criticalPoints: [
      'Rekabet Kurulu 7 üyeden oluşur; kararlarına karşı tebliğden itibaren 60 gün içinde yetkili idare mahkemelerinde (Ankara İdare Mahkemeleri) iptal davası açılır.',
      'Temel yasaklar: Rekabeti sınırlayıcı anlaşma, uyumlu eylem ve teşebbüs birliği kararları (m.4), Hakim durumun kötüye kullanılması (m.6) ve Etkin rekabetin önemli ölçüde azaltılmasına (SIEC) yol açan birleşme/devralmalar (m.7).',
      '7246 (2020), 7511 (2024) ve 7549 (2025) değişiklikleriyle taahhüt, uzlaşma, de minimis ve dijital/yerinde inceleme yetkileri güncellenmiş; idari para cezası yıllık gayri safi gelirin %10’una kadar öngörülmüştür.',
    ],
    detailedPoints: [
      'Rekabet Kurumu kamu tüzel kişiliğini haiz, idari ve mali özerkliğe sahip düzenleyici ve denetleyici bir kurumdur (5018 III sayılı cetvel).',
      'Menfi tespit (m.8) ve bireysel/grup muafiyeti (m.5) kararları 4 şartın birlikte gerçekleşmesi halinde Kurul tarafından verilir.',
      '7246 sayılı Kanunla "de minimis" (kayda değer ölçüde kısıtlamama), "taahhüt" (m.43/3) ve soruşturma aşamasında %10–%25 ceza indirimi sağlayan "uzlaşma" (m.43/5) müesseseleri eklenmiştir.',
      '7511 sayılı Kanun (2024) ile soruşturma bildirimi sonrası 15 günlük ilk savunma evresi kaldırılarak doğrudan yazılı savunma/soruşturma raporu süreci sadeleştirilmiştir.',
      'Yerinde incelemede (m.15) bilişim sistemlerindeki tüm veriler incelenebilir ve kopyalanabilir; engelleme halinde yıllık gayri safi gelirin binde beşine kadar idari para cezası (Tebliğ 2026/1 alt sınırları saklıdır) uygulanır.',
    ],
  },

  // ==================== DEMOKRATİKLEŞME VE İNSAN HAKLARI (5) ====================
  'pdf-6701': {
    summary: 'Türkiye İnsan Hakları ve Eşitlik Kurumunun (TİHEK) kuruluşunu, ayrımcılık yasağı ihlallerini ve Ulusal Önleme Mekanizmasını düzenler.',
    criticalPoints: [
      '11 üyeli İnsan Hakları ve Eşitlik Kurulu Cumhurbaşkanı tarafından 4 yıl için seçilir.',
      '15 ayrımcılık temeli yasaklanmıştır (cinsiyet, ırk, renk, dil, din, inanç, mezhep, felsefi/siyasi görüş, etnik köken, servet, doğum, medeni hal, sağlık durumu, engellilik ve yaş).',
      'Kurul ayrımcılık ihlali tespitinde idari para cezası verebilir (ulusal önleme mekanizması olarak alıkonulma yerlerini ziyaret eder).',
    ],
    detailedPoints: [
      'Kurum Adalet Bakanlığı ile ilişkili, kamu tüzel kişiliğine ve idari/mali özerkliğe sahip bir kurumdur.',
      'Başvurular ücretsizdir; ayrımcılık ihlali için Kurula başvurmadan önce ilgili kişiye/kuruma başvurulup 30 gün içinde cevap alınamaması veya reddedilmesi şartı aranır.',
      'İşkence ve Kötü Muamele ile Mücadelede Ulusal Önleme Mekanizması (OPCATT) görevini TİHEK yürütür.',
      'Yasama ve yargı organlarının yetki alanına giren işlemler Kurumun inceleme alanı dışındadır.',
      'Kurul incelemelerini başvuru tarihinden itibaren en geç 3 ay (+3 ay ek süre) içinde sonuçlandırır.',
    ],
  },
  'pdf-6328': {
    summary: 'TBMM’ye bağlı Kamu Denetçiliği Kurumunun (Ombudsmanlık) idarenin işleyişini hakkaniyet ve hukuka uygunluk bakımından denetlemesini düzenler.',
    criticalPoints: [
      'Kamu Başdenetçisi TBMM Genel Kurulunca gizli oyla 4 yıl için seçilir (4 turlu seçim; 1-2. tur 2/3, 3. tur 301, 4. tur en çok oy).',
      'Başvuru ücretsizdir; olağan idari başvuru yolları tüketildikten sonra (idari işlemden veya cevaptan itibaren) 6 ay içinde yapılır.',
      'Kurumun kararları bağlayıcı değil, tavsiye niteliğindedir; ancak dava açma süresini durdurur!',
    ],
    detailedPoints: [
      'Kurumda 1 Kamu Başdenetçisi ve 5 Kamu Denetçisi bulunur; idarenin her türlü eylem, işlem ve tutumunu inceler.',
      'Cumhurbaşkanının tek başına yaptığı işlemler, yasama ve yargı yetkisine ilişkin işlemler ile TSK’nın sırf askeri faaliyetleri görev alanı dışındadır.',
      'Kurum, başvuruları en geç 6 ay içinde sonuçlandırır.',
      'Kadın ve çocuk hakları başta olmak üzere özel ihtisas alanlarında inceleme yapabilir.',
      'İdarenin tavsiye kararına uymaması halinde 30 gün içinde gerekçesini Kuruma bildirmesi gerekir.',
    ],
  },
  'pdf-4982': {
    summary: 'Herkesin kamu kurumlarından bilgi ve belge talep etme hakkını, yanıt sürelerini ve Bilgi Edinme Değerlendirme Kurulunu düzenler.',
    criticalPoints: [
      'İdare bilgi/belge taleplerine kural olarak 15 iş günü içinde cevap verir (başka kurumdan görüş/bilgi gerekirse 30 iş günü).',
      'Ret kararına karşı 15 gün içinde Bilgi Edinme Değerlendirme Kuruluna (BEDK) itiraz edilebilir (Kurul 30 iş günü içinde karar verir).',
      'BEDK 9 üyeden oluşur; Adalet Bakanlığına bağlı olarak görev yapar.',
    ],
    detailedPoints: [
      'Türk vatandaşları ve karşılıklılık ilkesi gereği Türkiye’de oturan yabancılar yararlanabilir.',
      'Devlet sırrı, ülkenin ekonomik çıkarları, istihbarat, idari/adli soruşturma gizliliği, özel hayat ve ticari sırlar istisna kapsamındadır.',
      'İstisna kapsamındaki bilgiler ayıklanarak kalan kısımlara erişim sağlanmalıdır (kısmi erişim).',
      'BEDK’ya itiraz edilmesi idari dava açma süresini durdurur.',
      'Yayımlanmış veya kamuya açıklanmış bilgiler için yeniden başvuru zorunlu değildir (erişim yeri bildirilir).',
    ],
  },
  'pdf-3071': {
    summary: 'Türk vatandaşlarının ve Türkiye’de ikamet eden yabancıların kendileri veya kamuyla ilgili dilek ve şikayetlerini yetkili makamlara iletme hakkını düzenler.',
    criticalPoints: [
      'Yetkili idari makamlar dilekçeye ilişkin işlem sonucunu en geç 30 gün içinde gerekçeli olarak dilekçe sahibine bildirir.',
      'TBMM Dilekçe Komisyonu kendisine gönderilen dilekçeleri en geç 60 gün içinde inceler ve karara bağlar.',
      'Belli bir konuyu ihtiva etmeyen, yargı mercilerinin görevine giren veya adı-soyadı-imza/adresi eksik dilekçeler incelenmez.',
    ],
    detailedPoints: [
      'Türkiye’de ikamet eden yabancılar karşılıklılık esası gözetilmek ve Türkçe yazılmak şartıyla yararlanır.',
      'Yanlış makama verilen dilekçeler yetkili idari makama gönderilir ve durum dilekçe sahibine bildirilir.',
      '3071 sayılı Kanun Anayasa’nın 74. maddesinin uygulama kanunudur.',
      'Elektronik ortamda (e-Devlet / CİMER üzerinden) yapılan başvurular da aynı hukuki korumadan yararlanır.',
      'İlgili kamu kurumu 30 günlük yanıt süresinde inceleme devam ediyorsa ara cevapla durumu bildirmelidir.',
    ],
  },
  'pdf-5253': {
    summary: 'Derneklerin serbestçe kurulmasını, genel kurul ve yönetim organlarını, denetimlerini ve mülki idare amirlerinin yetkilerini düzenler.',
    criticalPoints: [
      'En az 7 gerçek veya tüzel kişi önceden izin almaksızın dernek kurabilir; kuruluş bildirisi mülki idare amirliğine (valilik/kaymakamlık) verilince tüzel kişilik kazanılır.',
      'Mülki amir belgeleri 60 gün içinde inceler; eksiklik varsa 30 gün süre verir, giderilmezse fesih davası için savcılığa bildirir.',
      'Dernek organları: Genel Kurul (3 yılda bir olağan), Yönetim Kurulu (en az 5 asıl) ve Denetim Kurulu (en az 3 asıl).',
    ],
    detailedPoints: [
      'Kamu yararına çalışan dernek statüsü Cumhurbaşkanı kararı ile verilir.',
      'Dernekler yurt dışından nakdi veya ayni yardım almadan önce mülki idare amirliğine bildirimde bulunmak zorundadır.',
      'Derneklerin lokalleri mülki idare amirinin izniyle açılır ve denetlenir.',
      'Dernekler siyasi partilerden ve sendikalardan maddi yardım alamaz ve bunlara yardım yapamaz.',
      'Mülki idare amirleri derneklerin defter ve hesaplarını her zaman denetleyebilir (24 saat önceden bildirim kuralı).',
    ],
  },
};
