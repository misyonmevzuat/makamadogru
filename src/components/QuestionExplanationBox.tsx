import React from 'react';
import { SUBJECT_MAP } from '../data/subjects';
import { Question, SubjectId } from '../types/exam';

interface QuestionExplanationBoxProps {
  question: Question;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

const DEFAULT_BASIS_BY_SUBJECT: Record<SubjectId, string> = {
  turkce: 'TDK Yazım Kılavuzu ve Anlam Bilgisi Kuralları',
  inkilap: 'T.C. İnkılap Tarihi ve Atatürk İlkeleri Müfredatı',
  sosyo_ekonomik: 'TÜİK Göstergeleri ve Kalkınma Planları Çerçevesi',
  demokratiklesme: '1982 Anayasası Temel Haklar Rejimi ve AİHS',
  anayasa: '1982 T.C. Anayasası',
  idare: 'İdare Hukuku İlkeleri, 657 DMK ve 2577 İYUK',
  idari_yapi: '1 No’lu CBK ve 5442 Sayılı İl İdaresi Kanunu',
  mahalli_idareler: '5393, 5216, 5302 ve 442 Sayılı Mahalli İdare Kanunları',
  ekonomi: 'Mikroekonomi, Makroekonomi ve 5018 Sayılı Kanun İlkeleri',
};

function splitIntoClauses(text: string): string[] {
  // Split safely on semicolons or sentence boundaries while preserving abbreviations like vb., ör., m.13, s.K.
  const protectedText = text
    .replace(/\b(vb|ör|bkz|vd|s\.K|T\.C|m)\./gi, '$1__DOT__')
    .replace(/([A-ZÇĞİÖŞÜ])\./g, '$1__DOT__');

  const rawParts = protectedText
    .split(/(?:;\s+|\.\s+(?=[A-ZÇĞİÖŞÜ0-9(]))/)
    .map((part) => part.replace(/__DOT__/g, '.').trim())
    .filter(Boolean);

  return rawParts.map((part) => (part.endsWith('.') ? part : `${part}.`));
}

export const QuestionExplanationBox: React.FC<QuestionExplanationBoxProps> = ({ question }) => {
  const subject = SUBJECT_MAP[question.subjectId];
  const basis = question.legalBasis || DEFAULT_BASIS_BY_SUBJECT[question.subjectId];
  const clauses = splitIntoClauses(question.explanation);

  const items: { label: string; text: string }[] = [
    {
      label: 'Doğru Seçenek',
      text: `${OPTION_LETTERS[question.correctIndex]}) ${question.options[question.correctIndex]}`,
    },
    {
      label: 'Mevzuat / Kaynak',
      text: `${basis} (${subject.shortName})`,
    },
    ...clauses.map((clause, idx) => ({
      label: clauses.length > 1 ? `Gerekçe ${idx + 1}` : 'Gerekçe',
      text: clause,
    })),
  ];

  return (
    <div className="bg-white dark:bg-slate-800/90 border border-sky-200 dark:border-slate-700 rounded-lg p-3 space-y-1.5 min-w-0 overflow-hidden">
      <p className="text-xs font-bold text-[#0F2942] dark:text-sky-300">Maddesel Açıklama</p>
      <ul className="space-y-1">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 dark:text-slate-200 leading-snug min-w-0">
            <span className="font-mono-tabular font-semibold text-[#0F2942] dark:text-sky-300 shrink-0">
              {idx + 1}.
            </span>
            <span className="min-w-0 flex-1 break-words">
              <strong className="font-semibold text-slate-900 dark:text-slate-100">{item.label}: </strong>
              {item.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
