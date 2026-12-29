import { AnayasaTestPack } from '../../../types/exam';
import { q5442 } from './helpers';

export const PACK_11: AnayasaTestPack = {
  id: 'ilidaresi-5442-test-11',
  testNumber: 11,
  title: 'Test 11 · Valilik ve Kaymakamlık İdari Kolluk Yetkileri',
  articleRange: 'm. 11 ve 31 (Kolluk ve Güvenlik Hükümleri)',
  focusSummary: 'İdari kolluk ile adli kolluk ayrımı, valinin ve kaymakamın genel emir çıkarma yetkisi, toplantı ve gösteri yürüyüşleri ile asayiş tedbirleri.',
  durationMinutes: 25,
  questions: [
    q5442(11, 1, 'İleri',
      '5442 sayılı Kanun m.11 ve m.31 çerçevesinde “İdari Kolluk” kavramı aşağıdakilerden hangisini ifade eder?',
      [
        'Kamu düzenini (asayiş, emniyet, genel ahlak ve sağlık) korumak ve suç işlenmesini önlemek amacıyla idari makamlarca alınan önleyici tedbirler bütünü',
        'Suç işlendikten sonra failleri yakalayıp savcıya teslim eden adli faaliyet',
        'Askeri birliklerin savaş hazırlığı',
        'Belediye otobüslerinin sefer saatlerini düzenleme',
        'Vergi tahsilatı yapma faaliyeti',
      ],
      0,
      'İdari kolluk önleyicidir (suç işlenmeden önce kamu düzenini korur); adli kolluk ise bastırıcıdır (suç işlendikten sonra adliyeye çalışır).',
      '5442 sayılı Kanun m.11, m.31'
    ),
    q5442(11, 2, 'İleri',
      'Valinin idari kolluk yetkisi kapsamındaki genel emir çıkarma yetkisinin (m.11/C) temel hukuki sınırları nelerdir?',
      [
        'Kanunlarda açıkça öngörülen yetkiye dayanmalı, kanunlara ve Anayasa’ya aykırı olmamalı, ölçülülük ve kamu yararı ilkelerine uymalıdır.',
        'Vali dilediği her konuda kanunsuz yasak koyabilir.',
        'Genel emirler sadece kaymakamlar tarafından çıkarılabilir.',
        'Valinin çıkardığı emirler kanunların üzerindedir.',
        'Genel emirler sadece ekonomik krizlerde geçerlidir.'
      ],
      0,
      'Vali genel emir çıkarırken kanunilik, yetki ve ölçülülük ilkelerine uymak zorundadır.',
      '5442 sayılı Kanun m.11/C'
    ),
    q5442(11, 3, 'Orta',
      'İlçede asayiş ve güvenliğin sağlanmasında kaymakamın emrindeki kolluk kuvvetleri hangileridir?',
      [
        'İlçe Emniyet Müdürlüğü / Amirliği ve İlçe Jandarma Komutanlığı',
        'Belediye zabıtası ve itfaiye',
        'Orman muhafaza memurları',
        'Özel güvenlik şirketleri',
        'Vergi denetmenleri'
      ],
      0,
      'Kaymakamın emrinde ilçe emniyet ve jandarma teşkilatı bulunur.',
      '5442 sayılı Kanun m.31'
    ),
    q5442(11, 4, 'İleri',
      'Valinin veya kaymakamın toplantı ve gösteri yürüyüşleri (2911 sayılı Kanun ve 5442 sayılı Kanun gereği) yer ve güzergâh belirleme, erteleme veya yasaklama yetkisi hangi gerekçelere dayanır?',
      [
        'Kamu düzeni, kamu güvenliği, genel ahlakın korunması veya suç işlenmesinin önlenmesi amacıyla',
        'Valinin kişisel zevkine göre',
        'Siyasi partilerin talebiyle',
        'Belediye başkanının bütçe yetersizliği gerekçesiyle',
        'Toplantı yapmak anayasada tamamen yasaktır'
      ],
      0,
      'Toplantı ve gösteri yürüyüşleri kamu düzeni ve güvenliği gerekçesiyle kanuni usullere göre düzenlenir veya ertelenebilir/yasaklanabilir.',
      '2911 sayılı Kanun, 5442 sayılı Kanun m.11'
    ),
    q5442(11, 5, 'İleri',
      'Adli kolluk ile idari kolluk arasındaki en temel ayrım doktrinde nasıl yapılır?',
      [
        'İdari kolluk önleyicidir (suçun işlenmesini önler, vali/kaymakam yönetir); adli kolluk ise bastırıcıdır (suç işlendikten sonra savcının emriyle faili ve delilleri toplar).',
        'İkisi tamamen aynı kişilerden oluşur ve savcı yönetir.',
        'İdari kolluk sadece askerdir.',
        'Adli kolluk valiye bağlıdır.',
        'Aralarında fark yoktur.'
      ],
      0,
      'Önleyici idari kolluk mülki amire, bastırıcı adli kolluk Cumhuriyet savcısına bağlıdır.',
      'CMK m.161, 5442 sayılı Kanun'
    ),
    q5442(11, 6, 'Orta',
      'Valinin il genelindeki kaçakçılık, uyuşturucu ve organize suçlarla mücadeledeki koordine edici rolü nedir?',
      [
        'İldeki tüm güvenlik birimlerini (polis, jandarma, gümrük muhafaza) koordine ederek ortak operasyonlar ve tedbirler almasını sağlar.',
        'Bu suçlarla sadece muhtarlar mücadele eder.',
        'Valinin suçla mücadele yetkisi yoktur.',
        'Sadece adliye personeli çalışır.',
        'Belediye başkanı karar verir.'
      ],
      0,
      'Vali ilde suçla mücadele birimlerinin koordinasyonunu sağlar.',
      '5442 sayılı Kanun m.11'
    ),
    q5442(11, 7, 'İleri',
      'Valinin olağanüstü durumlarda veya kamu düzeninin ciddi şekilde bozulduğu hallerde askeri birliklerden yardım isteme usulü (m.11/D) nasıldır?',
      [
        'Kanunlarda öngörülen hallerde ve usullere göre Türk Silahlı Kuvvetleri birliklerinden yardım isteyebilir; askeri birlikler mülki amirin talebi üzerine mevzuata göre yardım eder.',
        'Askeri birlikler valinin emrine doğrudan girer, onay gerekmez.',
        'Vali askeri birliklere komuta edemez, asker yardım edemez.',
        'Sadece başbakanlık doğrudan asker çağırabilir.',
        'Askeri yardım kanunen yasaktır.'
      ],
      0,
      'Mülki amirler kanuni usuller çerçevesinde askeri birliklerden yardım talep edebilir.',
      '5442 sayılı Kanun m.11/D, İlgili Protokoller'
    ),
    q5442(11, 8, 'Orta',
      'Kaymakamın ilçede trafik güvenliği, huzur ve sükunun sağlanmasındaki idari kolluk yetkisi nedir?',
      [
        'İlçe trafik komisyonuna başkanlık etmek, trafik ve asayiş tedbirlerini planlamak ve uygulamak',
        'Sadece yayaları denetlemek',
        'Trafik lambalarını tamir etmek',
        'Ehliyet sınavı yapmak',
        'Araç üretmek'
      ],
      0,
      'Kaymakam ilçe genelinde trafik ve ulaşım güvenliğinin sağlanmasında yetkilidir.',
      '5442 sayılı Kanun m.31'
    ),
    q5442(11, 9, 'İleri',
      'Valinin il genelinde ruhsatsız silah taşıyanlar veya kamu düzenini tehlikeye atan unsurlar hakkında alabileceği tedbirler nelerdir?',
      [
        '6136 sayılı Kanun ve 5442 sayılı Kanun hükümleri gereğince arama, toplama ve adli mercilere sevk işlemlerini kolluk vasıtasıyla koordine eder.',
        'Silahları kendisi satın alır.',
        'Kimseye müdahale edemez.',
        'Sadece köylerde arama yapabilir.',
        'Silah taşımak serbesttir.'
      ],
      0,
      'Vali kamu düzeni için silah ve tehlike arz eden unsurlarla mücadeleyi koordine eder.',
      '5442 sayılı Kanun, 6136 sayılı Kanun'
    ),
    q5442(11, 10, 'Orta',
      'İdari kolluk önlemlerinin “Ölçülülük” ilkesi (elverişlilik, gereklilik, orantılılık) açısından değerlendirilmesi neden zorunludur?',
      [
        'Temel hak ve hürriyetlerin (örneğin seyahat, toplantı hakkı) gereksiz veya aşırı kısıtlanmasını önlemek için',
        'Sadece polisleri korumak için',
        'Suçlulara kolaylık sağlamak için',
        'Bütçeyi azaltmak için',
        'Gerekli değildir'
      ],
      0,
      'İdari kolluk tedbirleri Anayasa m.13 gereği ölçülü ve orantılı olmalıdır.',
      'Anayasa m.13, İdare Hukuku'
    ),
    q5442(11, 11, 'İleri',
      '5442 sayılı Kanun’a göre mülki amirlerin (vali ve kaymakamların) emirlerine muhalefet edenler (emre itaatsizlik) hakkında uygulanacak idari ve cezai işlemler nelerdir?',
      [
        'Kanunlarda öngörülen ceza hükümlerine (kabahatler veya Türk Ceza Kanunu ilgili maddeleri) göre yasal işlem yapılır.',
        'Vali dilediği kişiyi hapse atabilir.',
        'Cezalandırma yetkisi muhtarlardadır.',
        'İşlem yapılamaz.',
        'Sadece uyarı verilir'
      ],
      0,
      'Emre itaatsizlik ve kolluk tedbirlerine aykırılık hallerinde kanuni yaptırımlar uygulanır.',
      '5442 sayılı Kanun m.66, TCK'
    ),
    q5442(11, 12, 'Orta',
      'Valinin il genelindeki gıda güvenliği, halk sağlığı ve salgın hastalıklarla mücadeledeki idari kolluk rolü nedir?',
      [
        'İlgili bakanlık birimleriyle (İl Sağlık Müdürlüğü, Tarım İl Müdürlüğü) ortaklaşa denetimler yaptırmak ve koruyucu sağlık tedbirleri almak',
        'Hastanelerde doktorluk yapmak',
        'İlaç üretmek',
        'Sağlık bakanını görevden almak',
        'Hiçbir rolü yoktur'
      ],
      0,
      'Vali halk sağlığı ve koruyucu sağlık tedbirlerinin ildeki baş yöneticisidir.',
      '5442 sayılı Kanun m.11'
    ),
    q5442(11, 13, 'İleri',
      'Valinin veya kaymakamın il/ilçede sokağa çıkma kısıtlaması veya benzeri istisnai kolluk tedbirleri alma yetkisi hangi durumlarda ve hangi kanunlara dayanır?',
      [
        'Umumi Hıfzıssıhha Kanunu, İl İdaresi Kanunu veya OHAL kanunları çerçevesinde kamu sağlığı ve güvenliği hallerinde',
        'Vali her gün sokağa çıkma yasağı koyabilir',
        'Bu yetki sadece belediye başkanındadır',
        'Yasaktır, hiçbir mülki amir yasak koyamaz',
        'Sadece mahkeme kararıyla konulur'
      ],
      0,
      'Hıfzıssıhha ve İl İdaresi kanunları mülki amirlere salgın/kriz durumlarında ek tedbir yetkisi verir.',
      '1593 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(11, 14, 'Orta',
      'İdari kolluğun temel amacı nedir?',
      [
        'Suç işlenmeden önce kamu düzenini (asayiş, emniyet, huzur) sağlamak ve tehlikeleri önlemek',
        'Suçluları cezalandırmak',
        'Hapishane yönetmek',
        'Vergi toplamak',
        'Asker toplamak'
      ],
      0,
      'İdari kolluğun esası önleyiciliktir (kamu düzenini korumak).',
      'İdare Hukuku Doktrini'
    ),
    q5442(11, 15, 'İleri',
      'Valinin yabancı uyruklu şahısların sınır dışı edilmesi veya idari gözetim altına alınması süreçlerindeki rolü nedir?',
      [
        'Göç idaresi ve kolluk birimleriyle koordineli olarak yasal süreçlerin uygulanmasını ve kamu düzeni açısından değerlendirmeleri yürütmek',
        'Yabancıları doğrudan mahkemesiz ülkesinden atmak',
        'Yabancıların ülkeye girmesini tek başına yasaklamak',
        'Rolü yoktur',
        'Sadece pasaport basmak'
      ],
      0,
      'Valilikler göç ve yabancılar hukukunda idari gözetim ve sınır dışı işlemlerini koordine eder.',
      '6458 sayılı Yabancılar ve Uluslararası Koruma Kanunu, 5442 sayılı Kanun'
    ),
    q5442(11, 16, 'Orta',
      'Kaymakamın ilçedeki iş yerlerinin açılması, ruhsatlandırılması ve çalışma saatleri üzerindeki idari kolluk denetimi nasıldır?',
      [
        'Kanunlara ve belediye/iş yeri açma yönetmeliklerine uygunluğu denetlemek, kamu düzenini bozan yerleri kapatmak',
        'Tüm dükkânları kaymakam açar',
        'İş yeri denetimi belediyeye aittir, kaymakam karışamaz',
        'Kaymakam dükkânlara ortak olur',
        'Denetim yetkisi yoktur'
      ],
      0,
      'Kaymakam kamu düzeni ve huzuru yönünden iş yerlerini denetleyebilir ve kapatma yetkisini kullanabilir.',
      '5442 sayılı Kanun m.31, İşyeri Açma Yönetmeliği'
    ),
    q5442(11, 17, 'İleri',
      'Valinin ildeki spor müsabakaları (özellikle yüksek riskli futbol maçları) öncesinde güvenlik ve kolluk tedbiri alma yetkisi nedir?',
      [
        'İl Spor Güvenlik Kurulu başkanı olarak gerekli tüm seyirci, stadyum ve çevre güvenliği tedbirlerini almak, maçları ertelemek veya seyircisiz oynatmak',
        'Maçlarda hakemlik yapmak',
        'Bilet fiyatlarını belirlemek',
        'Futbolcu transfer etmek',
        'Yetkisi yoktur'
      ],
      0,
      'Vali İl Spor Güvenlik Kurulu başkanı olarak müsabakalarda güvenliği sağlar.',
      '6222 sayılı Sporda Şiddet ve Düzensizliğin Önlenmesine Dair Kanun, 5442 sayılı Kanun'
    ),
    q5442(11, 18, 'Orta',
      'İdari kolluk personeli (polis ve jandarma) görev yaparken kimin emir ve talimatlarına uymak zorundadır?',
      [
        'İdari görevlerinde mülki amirin (vali/kaymakam); adli görevlerinde ise Cumhuriyet savcısının emir ve talimatlarına',
        'Sadece muhtarın',
        'Sadece kendi ailelerinin',
        'Hiç kimsenin',
        'Siyasi parti başkanının'
      ],
      0,
      'Kolluk çift başlı (idari ve adli) yapıya sahiptir; idari amir ve savcıya bağlıdır.',
      '5442 sayılı Kanun, CMK m.161'
    ),
    q5442(11, 19, 'İleri',
      '5442 sayılı Kanun’a göre mülki amirlerin kolluk yetkilerinin kapsamı il ve ilçe sınırları içinde ne kadardır?',
      [
        'İl veya ilçe sınırları içindeki tüm coğrafi alanda ve kişilere karşı geçerlidir (istisnai yerler hariç).',
        'Sadece valilik binasında geçerlidir.',
        'Sadece köylerde geçerlidir.',
        'Yabancılara uygulanmaz.',
        'Sadece gece saatlerinde geçerlidir.'
      ],
      0,
      'Mülki amirin kolluk yetkisi mülki sınırları içindeki tüm alanı kapsar.',
      '5442 sayılı Kanun m.11, m.31'
    ),
    q5442(11, 20, 'İleri',
      '5442 sayılı Kanun’un idari kolluk ve güvenlik hükümleri topluca değerlendirildiğinde valilik ve kaymakamlık kurumunun temel işlevi nedir?',
      [
        'Devletin ülkesi ve milletiyle bölünmez bütünlüğünü, kamu düzenini, genel asayişi ve vatandaşların huzurunu koruyan en temel önleyici güvenlik kalkanı olmaktır.',
        'Sadece ticaret yapmak.',
        'Mahalli idareleri kapatmak.',
        'Vergi oranlarını artırmak.',
        'Askeri darbe yapmak.'
      ],
      0,
      'Mülki amirler kamu düzeni ve güvenliğinin temel teminatıdır.',
      '5442 sayılı Kanun'
    ),
  ],
};

export const PACK_12: AnayasaTestPack = {
  id: 'ilidaresi-5442-test-12',
  testNumber: 12,
  title: 'Test 12 · Mülki İdare Amirliklerinde Teftiş ve Soruşturma Usulleri',
  articleRange: 'm. 9, 31, 4483 İlgili Hükümler',
  focusSummary: 'Mülkiye müfettişleri denetimi, memur soruşturmaları, 4483 sayılı Kanun izin usulleri ve valilik soruşturma onayları.',
  durationMinutes: 25,
  questions: [
    q5442(12, 1, 'İleri',
      '5442 sayılı Kanun ve 4483 sayılı Memurların Yargılanması Hakkında Kanun uyarınca mülki idare amirlerinin (valilerin) ildeki memurlar hakkında ön inceleme/soruşturma izni verme yetkisi kime aittir?',
      [
        'Vali, ildeki memurlar (ilçe müdürleri, öğretmenler vb.) hakkında 4483 sayılı Kanun gereği soruşturma izni vermeye veya vermemeye yetkilidir.',
        'Sadece Yargıtay başsavcısı izin verebilir.',
        'Valinin memur soruşturmasında yetkisi yoktur.',
        'İzin verme yetkisi il genel meclisinindir.',
        'Belediye başkanı izin verir.'
      ],
      0,
      'Vali ildeki memurlar için 4483 sayılı Kanun uyarınca soruşturma izni vermeye yetkili mercidir.',
      '4483 sayılı Kanun m.3, 5442 sayılı Kanun'
    ),
    q5442(12, 2, 'İleri',
      'Valilerin (illerin validen sonra gelen üst yöneticileri veya valilerin kendilerinin) soruşturulmasında izin merci kimdir?',
      [
        'İçişleri Bakanı veya Cumhurbaşkanı (unvana ve konuya göre kanuni merciler)',
        'İlçe kaymakamı',
        'Köy muhtarı',
        'İlçe emniyet müdürü',
        'Belediye başkanı'
      ],
      0,
      'Valilerin soruşturulması İçişleri Bakanı veya Cumhurbaşkanı onayına (özel mercilere) tabidir.',
      '4483 sayılı Kanun m.3'
    ),
    q5442(12, 3, 'Orta',
      'Mülkiye müfettişlerinin il ve ilçelerde yaptığı teftişlerin hukuki dayanağı nedir?',
      [
        'İçişleri Bakanlığı Mülkiye Teftiş Kurulu tüzüğü/yönetmeliği ve 5442 sayılı Kanun',
        'Sadece valinin özel isteği',
        'Belediye meclisinin kararı',
        'Mahalle esnafının şikâyeti',
        'Teftiş yapmak yasaktır'
      ],
      0,
      'Mülkiye müfettişleri bakanlık adına valilik ve kaymakamlıkları teftiş eder.',
      '5442 sayılı Kanun'
    ),
    q5442(12, 4, 'İleri',
      '4483 sayılı Kanun’a göre soruşturma izni verilmesi veya verilmemesi kararına karşı hangi yargı yoluna başvurulur?',
      [
        'Bölge İdare Mahkemesine itiraz edilir (10 gün içinde); Bölge İdare Mahkemesinin kararı kesindir.',
        'Doğrudan Anayasa Mahkemesine bireysel başvuru yapılır.',
        'Yargıtay ceza genel kuruluna temyiz edilir.',
        'Yargı yolu kapalıdır.',
        'Danıştayda dava açılamaz.'
      ],
      0,
      '4483 sayılı Kanun uyarınca soruşturma izni kararlarına karşı Bölge İdare Mahkemesine itiraz edilir ve karar kesindir.',
      '4483 sayılı Kanun m.9'
    ),
    q5442(12, 5, 'İleri',
      'Valinin memurlar hakkında “soruşturma izni verilmemesi” kararını vermesi durumunda bu karara kimler itiraz edebilir?',
      [
        'Cumhuriyet Başsavcılığı veya şikâyetçi (zarar görenler)',
        'Sadece şüpheli memurun kendisi',
        'İl genel meclisi başkanı',
        'Köy muhtarı',
        'Hiç kimse itiraz edemez'
      ],
      0,
      'Soruşturma izni verilmemesi kararlarına karşı Cumhuriyet savcılığı ve müşteki itiraz edebilir.',
      '4483 sayılı Kanun m.9'
    ),
    q5442(12, 6, 'Orta',
      'Mülki idare amirlerinin teftiş sırasında tespit ettikleri yolsuzluk veya usulsüzlükler hakkında alabileceği acil idari tedbir nedir?',
      [
        'İlgili personeli görevden uzaklaştırma, soruşturma açma ve adli mercilere bildirme',
        'Personeli doğrudan mahkemesiz hapse atma',
        'Maaşlarını kendi hesabına aktarma',
        'Binaları yıkma',
        'Hiçbir tedbir alamazlar'
      ],
      0,
      'Mülki amirler yolsuzluk hallerinde görevden uzaklaştırma ve soruşturma açma yetkisine sahiptir.',
      '657 sayılı Kanun m.145, 5442 sayılı Kanun'
    ),
    q5442(12, 7, 'İleri',
      '4483 sayılı Kanun kapsamına giren memur suçlarında “ön inceleme” raporunu kim düzenler?',
      [
        'Vali veya kaymakamın görevlendirdiği soruşturmacılar (mülkiye müfettişleri veya il/ilçe denetçileri / muhakkikler)',
        'İlçe belediye başkanı',
        'Köy ihtiyar heyeti',
        'Polis karakol amiri',
        'Mahalle bakkalı'
      ],
      0,
      'Ön inceleme mülkiye müfettişi veya valilikçe görevlendirilen muhakkikler tarafından yapılır.',
      '4483 sayılı Kanun m.5'
    ),
    q5442(12, 8, 'Orta',
      'Mülki amirlerin disiplin soruşturması açma yetkisi ile 4483 sayılı Kanun kapsamındaki adli ön inceleme arasındaki fark nedir?',
      [
        'Disiplin soruşturması memurun mesleki disiplin cezası (uyarma, kınama vb.) alması içindir; 4483 ön incelemesi ise cezai yargılama (mahkeme) için soruşturma izni verilip verilmeyeceğini tespittir.',
        'İkisi tamamen aynı işlemdir.',
        'Disiplin soruşturmasını savcı yapar.',
        '4483 incelemesini muhtar yapar.',
        'Aralarında fark yoktur.'
      ],
      0,
      'Disiplin soruşturması idari cezalar, 4483 ön incelemesi ise cezai soruşturma izni içindir.',
      '657 sayılı Kanun, 4483 sayılı Kanun'
    ),
    q5442(12, 9, 'İleri',
      'Valinin ilçelerdeki kaymakamlar hakkında ön inceleme yaptırma veya soruşturma izni isteme yetkisi var mıdır?',
      [
        'Kaymakamlar birinci derece üst yönetici olduklarından haklarındaki ön inceleme ve soruşturma izni işlemleri İçişleri Bakanlığı tarafından yürütülür.',
        'Vali kaymakamı doğrudan görevden atabilir.',
        'Kaymakamları ilçe belediye başkanı soruşturur.',
        'Kaymakamlar suç işleyemez.',
        'Vali kaymakamı hapse atabilir.'
      ],
      0,
      'Kaymakamlar üst düzey mülki amir olduğundan haklarındaki adli soruşturma izni mercii İçişleri Bakanlığıdır.',
      '4483 sayılı Kanun'
    ),
    q5442(12, 10, 'Orta',
      'Mülkiye müfettişlerinin teftiş raporlarında yer alan eleştiri ve önerilerin bağlayıcılığı nedir?',
      [
        'İlgili birimler ve mülki amirler rapor gereğini yerine getirmek, eksiklikleri gidermek ve yasal işlemleri yapmakla yükümlüdür.',
        'Sadece tavsiye niteliğindedir, uyulmasa da olur.',
        'Raporlar kilit altında saklanır, okunmaz.',
        'Müfettişler emir veremez.',
        'Raporu muhtar onaylar.'
      ],
      0,
      'Müfettiş raporları teftiş edilen birimler için bağlayıcıdır ve gereği yapılır.',
      '5442 sayılı Kanun, Teftiş Tüzüğü'
    ),
    q5442(12, 11, 'İleri',
      '4483 sayılı Kanun’a göre soruşturma izni verilmesi aşamasında ilgili memura savunma hakkı tanınması zorunlu mudur?',
      [
        'Evet; ön inceleme sırasında ilgili memura suçlamalar bildirilir ve savunması alınır (savunma hakkı zorunludur).',
        'Hayır, memura haber verilmeden gizlice soruşturulur ve cezalandırılır.',
        'Savunma sadece mahkemede verilir.',
        'Muhtar savunma alır.',
        'Savunma hakkı kaldırılmıştır.'
      ],
      0,
      'Ön incelemede ilgili kamu görevlisinin savunması alınması zorunludur.',
      '4483 sayılı Kanun m.6'
    ),
    q5442(12, 12, 'Orta',
      'Mülki idare amirlerinin (valilerin) teftiş defterlerini onaylama ve denetleme yetkisi il genelinde neleri kapsar?',
      [
        'İldeki tüm bakanlık taşra birimlerinin ve bağlı kuruluşların defter, kayıt ve işlemlerini denetlemeyi kapsar.',
        'Sadece okulların not defterlerini kapsar.',
        'Sadece belediye meclis tutanaklarını kapsar.',
        'Teftiş defteri yoktur.',
        'Özel şirketlerin hesaplarını inceler.'
      ],
      0,
      'Vali ildeki tüm resmi dairelerin defter ve işlemlerini denetleyebilir.',
      '5442 sayılı Kanun m.9'
    ),
    q5442(12, 13, 'İleri',
      'Mülki amirlerin denetimlerinde suç teşkil eden bir eylemle karşılaşmaları halinde doğrudan yapmaları gereken işlem nedir?',
      [
        'Gecikmesiz olarak Cumhuriyet Başsavcılığına suç duyurusunda bulunmak ve gerektiğinde adli kolluğu harekete geçirmek',
        'Suçu gizlemek',
        'Köy muhtarına bildirmek',
        'Basına haber vermek',
        'Para cezası kesip kapatmak'
      ],
      0,
      'Suç tespiti halinde derhal adli mercilere suç duyurusunda bulunulur.',
      'CMK m.158, 5442 sayılı Kanun'
    ),
    q5442(12, 14, 'Orta',
      'Mülkiye müfettişlerinin çalışma usullerinde “teftiş, inceleme ve soruşturma” türleri arasındaki temel fark nedir?',
      [
        'Teftiş genel durum denetimidir; inceleme idari araştırma ve araştırmadır; soruşturma ise suç iddialarının tahkikatıdır.',
        'Üçü de aynı anlama gelir.',
        'Sadece teftiş vardır.',
        'Müfettişler soruşturma yapamaz.',
        'Soruşturma mahkemede yapılır.'
      ],
      0,
      'Teftiş, inceleme ve soruşturma müfettişlik mesleğinin üç ayrı temel faaliyet türüdür.',
      'Mülkiye Teftiş Kurulu Yönetmeliği'
    ),
    q5442(12, 15, 'İleri',
      '4483 sayılı Kanun’da öngörülen ön inceleme süreleri (karar verme süreleri) idari pratikte nasıl işler?',
      [
        'Kanunda öngörülen süreler içinde (genellikle 30+15 gün içinde) ön inceleme tamamlanır ve yetkili merci kararını verir.',
        'Süre sınırı yoktur, 10 yıl sürebilir.',
        'Sadece 1 saat içinde bitmelidir.',
        'Süreleri muhtarlar uzatabilir.',
        'Süreler mahkemece belirlenmez.'
      ],
      0,
      '4483 sayılı Kanun’da ön inceleme için hak düşürücü/düzenleyici süre sınırları öngörülmüştür.',
      '4483 sayılı Kanun m.7'
    ),
    q5442(12, 16, 'Orta',
      'Mülki idare amirlerinin teftiş raporları sonucunda haklarında disiplin cezası teklif edilen memurlar için uygulanan disiplin amirliği mekanizması nedir?',
      [
        'Müfettiş raporundaki teklifler doğrultusunda vali veya ilgili disiplin amirleri tarafından disiplin soruşturması açılır ve cezalar verilir.',
        'Cezaları doğrudan Cumhurbaşkanı verir.',
        'Cezayı köy derneği onaylar.',
        'Disiplin cezası verilemez.',
        'Memur kendisini cezalandırır.'
      ],
      0,
      'Müfettiş raporları disiplin amirlerince işleme konulur.',
      '657 sayılı Kanun, 5442 sayılı Kanun'
    ),
    q5442(12, 17, 'İleri',
      'Mülki amirlerin denetim yetkisinin etkinliği bakımından “anlık ve şok teftişler” (ihbarsız denetimler) yapılabilir mi?',
      [
        'Evet; valiler ve kaymakamlar istedikleri zaman resmi daireleri, okulları, hastaneleri ve karakolları ihbarsız ve habersiz teftiş edebilirler.',
        'Kesinlikle yasaktır, 1 ay önceden haber verilmelidir.',
        'Sadece haziran ayında teftiş yapılabilir.',
        'Teftişi sadece müfettiş yapabilir, vali yapamaz.',
        'Muhtar izni şarttır.'
      ],
      0,
      'Mülki amirler habersiz ve ihbarsız yerinde denetim (şok teftiş) yetkisine sahiptir.',
      '5442 sayılı Kanun'
    ),
    q5442(12, 18, 'Orta',
      'Mülkiye müfettişlerinin raporları sonucunda adli soruşturma açılması gereken hallerde dosya nereye gönderilir?',
      [
        'Doğrudan yetkili ve görevli Cumhuriyet Başsavcılığına',
        'İl genel meclisine',
        'Belediye encümenine',
        'Köy muhtarlığına',
        'Uluslararası mahkemeye'
      ],
      0,
      'Adli soruşturma gerektiren hallerde dosya cumhuriyet savcılığına intikal ettirilir.',
      '4483 sayılı Kanun, CMK'
    ),
    q5442(12, 19, 'İleri',
      'Mülki amirlerin denetim ve soruşturma süreçlerinde gizlilik kuralının önemi nedir?',
      [
        'Soruşturmanın selameti, delillerin karartılmasının önlenmesi ve masumiyet karinesinin korunması açısından esastır.',
        'Gizlilik gereksizdir, her şey medyada yayınlanmalıdır.',
        'Sadece şüphelinin bilmesi yeterlidir.',
        'Gizlilik yasaktır.',
        'Köy halkı oylamayla öğrenir.'
      ],
      0,
      'Soruşturmalarda gizlilik ilkesi maddi gerçeğin ortaya çıkması için zorunludur.',
      'CMK, 4483 sayılı Kanun'
    ),
    q5442(12, 20, 'İleri',
      '5442 sayılı Kanun ve ilgili teftiş/soruşturma mevzuatı bütünüyle değerlendirildiğinde mülki idare amirlerinin teftiş gücü neyi temsil eder?',
      [
        'Devletin hukuka uygun, şeffaf, denetlenebilir ve kamu yararına çalışan idari mekanizmasının en temel güvence mekanizmasını',
        'Memurlara zulmetme aracını',
        'Siyasi rakipleri cezalandırma merciini',
        'Sadece evrak imzalama bürosunu',
        'Köy yollarını ölçme birimini'
      ],
      0,
      'Teftiş ve soruşturma yetkisi idarenin hukuka bağlılığının en güçlü denetimidir.',
      '5442 sayılı Kanun'
    ),
  ],
};
