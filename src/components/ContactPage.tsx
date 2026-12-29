import React, { useState } from 'react';
import {
  CheckCircle2,
  Flag,
  Loader2,
  MessageSquare,
  Send,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { sendViaResend } from '../utils/resendClient';
import { AppSection } from './Navbar';

const TOPIC_OPTIONS = [
  'Mevzuat / PDF Güncelleme Talebi',
  'Yeni Konu veya Test Önerisi',
  'Kullanım Deneyimi ve Görüş',
  'Teknik Destek',
] as const;

const CONTACT_STORAGE_KEY = 'mulkiye_contact_messages_v1';

interface ContactMessageRecord {
  id: string;
  name: string;
  topic: string;
  reference: string;
  message: string;
  createdAtIso: string;
}

function loadMessages(): ContactMessageRecord[] {
  try {
    const raw = localStorage.getItem(CONTACT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveMessages(items: ContactMessageRecord[]) {
  try {
    localStorage.setItem(CONTACT_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

interface ContactPageProps {
  onNavigate?: (section: AppSection) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [replyTo, setReplyTo] = useState('');
  const [topic, setTopic] = useState<string>(TOPIC_OPTIONS[0]);
  const [reference, setReference] = useState('');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [deliveryNotice, setDeliveryNotice] = useState<{ sent: boolean; detail?: string } | null>(
    null
  );
  const [submittedRecord, setSubmittedRecord] = useState<ContactMessageRecord | null>(null);
  const [history, setHistory] = useState<ContactMessageRecord[]>(() => loadMessages());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending || !name.trim() || !message.trim()) return;

    setIsSending(true);
    const trimmedName = name.trim();
    const trimmedReference = reference.trim();
    const trimmedMessage = message.trim();
    const trimmedReplyTo = replyTo.trim();

    const mailResult = await sendViaResend({
      type: 'contact',
      ...(trimmedReplyTo ? { replyTo: trimmedReplyTo } : {}),
      payload: {
        name: trimmedName,
        topic,
        reference: trimmedReference,
        message: trimmedMessage,
      },
    });

    const record: ContactMessageRecord = {
      id: `msg-${Date.now()}`,
      name: trimmedName,
      topic,
      reference: trimmedReference,
      message: trimmedMessage,
      createdAtIso: new Date().toISOString(),
    };

    const next = [record, ...history].slice(0, 30);
    setHistory(next);
    saveMessages(next);
    setDeliveryNotice({
      sent: mailResult.sent,
      detail: mailResult.error,
    });
    setSubmittedRecord(record);
    setIsSending(false);
  };

  const handleReset = () => {
    setName('');
    setReplyTo('');
    setTopic(TOPIC_OPTIONS[0]);
    setReference('');
    setMessage('');
    setDeliveryNotice(null);
    setSubmittedRecord(null);
  };

  const handleDeleteRecord = (id: string) => {
    const next = history.filter((item) => item.id !== id);
    setHistory(next);
    saveMessages(next);
  };

  const handleClearAll = () => {
    setHistory([]);
    saveMessages([]);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-12 space-y-4">
      <div className="text-center border-b border-slate-200 dark:border-slate-800 pb-3.5 space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] dark:text-sky-200">
          Bize Ulaşın
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Mevzuat güncellemeleri, yeni içerik önerileri ve teknik destek taleplerinizi platform içi formdan iletebilirsiniz
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="bg-[#F0F7FF] dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl p-3.5 flex items-start gap-3">
          <MessageSquare
            className="w-4 h-4 text-[#0F2942] dark:text-sky-300 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1 min-w-0">
            <p className="text-xs font-bold text-[#0F2942] dark:text-sky-200">
              Doğrudan E-posta ve Platform İçi İletişim
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Mesajınız doğrudan yönetici e-posta kutusuna iletilir ve tarayıcı kaydınıza işlenir. Yanıt bekliyorsanız e-posta adresinizi ekleyebilirsiniz.
            </p>
          </div>
        </div>

        <div className="bg-[#F0F7FF] dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl p-3.5 flex items-start gap-3">
          <Flag
            className="w-4 h-4 text-[#0F2942] dark:text-sky-300 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-bold text-[#0F2942] dark:text-sky-200">
              Hatalı Soru ve Gizlilik Bildirimi
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Belirli bir soru veya şıkla ilgili düzeltme talepleriniz için doğrudan soru bildirim aracını kullanabilirsiniz.
            </p>
            {onNavigate && (
              <div className="flex flex-wrap items-center gap-3 pt-0.5">
                <button
                  type="button"
                  onClick={() => onNavigate('report')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2942] dark:text-sky-300 hover:underline cursor-pointer"
                >
                  <Flag className="w-3 h-3" aria-hidden="true" />
                  <span>Hatalı Soru Bildir</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0F2942] dark:hover:text-sky-200 hover:underline cursor-pointer"
                >
                  <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                  <span>Gizlilik ve Yasal Uyarı</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {submittedRecord ? (
        <div className="bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 rounded-xl p-5 text-center space-y-3">
          <CheckCircle2
            className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-[#0F2942] dark:text-sky-200">
              {deliveryNotice?.sent ? 'İletiniz E-posta ile Gönderildi' : 'İletiniz Yerel Olarak Kaydedildi'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              {submittedRecord.topic} başlıklı mesajınız not alındı
              {submittedRecord.reference ? ` (${submittedRecord.reference})` : ''}.{' '}
              {deliveryNotice?.sent
                ? 'Mesajınız başarıyla e-posta olarak iletildi.'
                : deliveryNotice?.detail || 'Kayıt cihazınıza kaydedildi.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 rounded-lg transition-colors cursor-pointer"
          >
            Yeni Mesaj Oluştur
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Ad Soyad veya Rumuz
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Örn. Aday Kaymakam"
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="contact-topic"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Konu Başlığı
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
              >
                {TOPIC_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                E-posta Adresiniz (Yanıt İçin - İsteğe Bağlı)
              </label>
              <input
                id="contact-email"
                type="email"
                value={replyTo}
                onChange={(e) => setReplyTo(e.target.value)}
                placeholder="ornek@eposta.com"
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="contact-reference"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                İlgili Kanun / Modül (İsteğe Bağlı)
              </label>
              <input
                id="contact-reference"
                type="text"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder="Örn. 5442 Sayılı İl İdaresi Kanunu, PDF ve Kartlar"
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Mesajınız
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Görüş, öneri veya mevzuat güncelleme talebinizi yazın..."
              className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400 resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              İletiniz e-posta olarak gönderilir ve cihazınızdaki kayıt defterine eklenir.
            </p>
            <button
              type="submit"
              disabled={isSending}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
            >
              {isSending ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{isSending ? 'Gönderiliyor...' : 'Kaydet ve Gönder'}</span>
            </button>
          </div>
        </form>
      )}

      {history.length > 0 && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-2.5">
            <div>
              <h2 className="text-sm font-bold text-[#0F2942] dark:text-sky-200">
                Gönderilen İletiler ({history.length})
              </h2>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Bu tarayıcıda oluşturduğunuz iletişim kayıtları
              </p>
            </div>
            <button
              type="button"
              onClick={handleClearAll}
              className="text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline cursor-pointer"
            >
              Tümünü Temizle
            </button>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {history.map((item) => (
              <div key={item.id} className="py-2.5 first:pt-0 last:pb-0 flex items-start justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {item.topic}
                    {item.reference ? ` · ${item.reference}` : ''} ·{' '}
                    <span className="font-mono-tabular">
                      {new Date(item.createdAtIso).toLocaleDateString('tr-TR')}
                    </span>
                  </p>
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 whitespace-pre-line break-words">
                    {item.message}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteRecord(item.id)}
                  aria-label="İletiyi sil"
                  className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
