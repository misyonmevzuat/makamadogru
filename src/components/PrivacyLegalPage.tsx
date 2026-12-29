import React from 'react';
import { BookOpen, Database, Flag, MessageSquare, Scale, ShieldCheck } from 'lucide-react';
import { AppSection } from './Navbar';

interface PrivacyLegalPageProps {
  onNavigate: (section: AppSection) => void;
}

const SECTIONS = [
  {
    number: '01',
    icon: ShieldCheck,
    title: 'Gizlilik Politikası ve Kişisel Verilerin İşlenmemesi',
    paragraphs: [
      'Makama Doğru, kullanıcılarından zorunlu üyelik oluşturmasını veya kimlik numarası paylaşmasını talep etmez. Platform üzerindeki ders özetleri, soru havuzu ve analiz araçları doğrudan tarayıcı üzerinden çalışır.',
      'Bize Ulaşın veya Hatalı Soru Bildir formları üzerinden gönderilen mesajlar yalnızca talebinizi iletmek amacıyla e-posta bildirimi olarak işlenir ve kendi cihazınızdaki kayıt defterinde saklanır; üçüncü taraf reklam ağlarıyla paylaşılmaz.',
    ],
  },
  {
    number: '02',
    icon: Database,
    title: 'Yerel Tarayıcı Belleği (LocalStorage) Kullanımı',
    paragraphs: [
      'Deneme sonuçlarınız, yanlış yaptığınız soruların tekrar listesi, gece/gündüz tema tercihiniz, iletişim notlarınız ve soru hata bildirimleriniz yalnızca kendi cihazınızdaki tarayıcı belleğinde (localStorage) saklanır.',
      'Tarayıcı geçmişinizi temizlediğinizde veya "Analiz ve Tekrar" ile form sayfalarındaki temizleme düğmelerini kullandığınızda bu yerel kayıtlar kalıcı olarak silinir. Farklı cihazlar arasında otomatik veri aktarımı yapılmaz.',
    ],
  },
  {
    number: '03',
    icon: Scale,
    title: 'Yasal Uyarı ve Eğitim Amaçlı Kullanım Sınırı',
    paragraphs: [
      'Platformdaki konu özetleri, karşılaştırmalı tablolar ve test soruları Kaymakamlık Sınavı hazırlık sürecine akademik destek sunmak amacıyla derlenmiştir. İçerikler resmî kurum görüşü, idari yorum veya hukuki danışmanlık niteliği taşımaz.',
      'Kanunlar, Cumhurbaşkanlığı Kararnameleri ve TBMM İçtüzüğü hükümlerinde zaman içinde Resmî Gazete ile yürürlüğe giren değişiklikler olabileceği için bağlayıcı mevzuat metinlerinde her zaman T.C. Cumhurbaşkanlığı Mevzuat Bilgi Sistemi ve Resmî Gazete esas alınmalıdır.',
    ],
  },
  {
    number: '04',
    icon: BookOpen,
    title: 'Fikri Mülkiyet ve Kaynakça İlkeleri',
    paragraphs: [
      'Anayasa, kanun, kanun hükmünde kararname ve Cumhurbaşkanlığı Kararnamelerinin resmî metinleri kamuya açık mevzuat kaynağıdır. Platformda yer alan özgün soru kurguları, maddesel açıklamalar, ders özetleri ve arayüz tasarımı ise eğitim amaçlı derlenmiştir; ticari amaçla izinsiz çoğaltılamaz.',
      'Herhangi bir soruda mevzuat güncellemesi, yazım hatası veya cevap anahtarı uyumsuzluğu tespit etmeniz durumunda Hatalı Soru Bildir sayfası üzerinden kayıt oluşturabilirsiniz.',
    ],
  },
] as const;

export const PrivacyLegalPage: React.FC<PrivacyLegalPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-12 space-y-5">
      <div className="text-center border-b border-slate-200 dark:border-slate-800 pb-4 space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Makama Doğru · Kurumsal İlkeler
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] dark:text-sky-200">
          Gizlilik ve Yasal Uyarı
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Veri saklama esasları, kişisel gizlilik güvenceleri ve mevzuat içeriklerine ilişkin yasal bilgilendirme
        </p>
      </div>

      <div className="bg-[#F0F7FF] dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-bold text-[#0F2942] dark:text-sky-200">
            Üyelik Gerektirmeyen Kullanım İlkesi
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Platformu kullanmak için giriş yapmanız gerekmez; çalışma geçmişiniz yalnızca cihazınızda tutulur ve iletişim formlarındaki e-posta alanı tamamen isteğe bağlıdır.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('report')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white dark:bg-slate-800 text-[#0F2942] dark:text-sky-200 border border-sky-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Flag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Hatalı Soru Bildir</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#0F2942] dark:bg-sky-700 text-white rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 transition-colors cursor-pointer whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Bize Ulaşın</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5">
        {SECTIONS.map((section) => {
          const Icon = section.icon;
          return (
            <section
              key={section.number}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-2.5"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F0F7FF] dark:bg-slate-800 border border-sky-200 dark:border-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon
                    className="w-4 h-4 text-[#0F2942] dark:text-sky-300"
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-1 min-w-0">
                  <p className="font-mono-tabular text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Bölüm {section.number}
                  </p>
                  <h2 className="font-display text-base sm:text-lg font-bold text-[#0F2942] dark:text-sky-200">
                    {section.title}
                  </h2>
                </div>
              </div>

              <div className="sm:pl-11 space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
