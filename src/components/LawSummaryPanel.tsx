import React from 'react';
import { BookOpen, Download, Eye, Layers } from 'lucide-react';
import { getLawSummary } from '../data/lawSummaries';
import { LegislationPdfItem } from '../data/legislationPdfs';
import { SUBJECT_MAP } from '../data/subjects';
import { getFlashcardsForLaw } from '../utils/subjectFlashcards';
import { LawActiveMode } from './LawCard';

interface LawSummaryPanelProps {
  pdf: LegislationPdfItem;
  onSwitchMode: (mode: LawActiveMode) => void;
}

export const LawSummaryPanel: React.FC<LawSummaryPanelProps> = ({ pdf, onSwitchMode }) => {
  const subject = SUBJECT_MAP[pdf.subjectId];
  const detail = getLawSummary(pdf);
  const cardsCount = getFlashcardsForLaw(pdf).length;

  return (
    <div className="bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-900/70 rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-sky-200 dark:border-sky-900/70 bg-[#F0F7FF] dark:bg-slate-800/80 flex flex-wrap items-center justify-between gap-2.5">
        <div className="min-w-0 space-y-0.5">
          <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
            {subject.name} · {pdf.kind} · Sınav Özeti
          </p>
          <h2 className="font-display text-base sm:text-lg font-bold text-[#0F2942] dark:text-sky-200 truncate">
            {pdf.code === 'TEORİ' ? pdf.title : `${pdf.code} — ${pdf.title}`}
          </h2>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {cardsCount > 0 && (
            <button
              type="button"
              onClick={() => onSwitchMode('cards')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[#0F2942] dark:text-sky-200 bg-white dark:bg-slate-800 border border-sky-300 dark:border-slate-700 rounded-lg hover:bg-sky-50 dark:hover:bg-slate-700 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Kartlar ({cardsCount})</span>
            </button>
          )}
          {pdf.hasPdf !== false && (
            <>
              <button
                type="button"
                onClick={() => onSwitchMode('pdf')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#0F2942] dark:bg-sky-700 rounded-lg hover:bg-[#173B5E] dark:hover:bg-sky-600 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>PDF Oku</span>
              </button>
              <a
                href={pdf.path}
                download={`${pdf.code}-${pdf.title}.pdf`}
                aria-label={`${pdf.code} PDF İndir`}
                className="inline-flex items-center justify-center p-1.5 bg-white dark:bg-slate-800 border border-sky-200 dark:border-slate-700 text-[#0F2942] dark:text-sky-200 rounded-lg hover:bg-sky-50 dark:hover:bg-slate-700"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
              </a>
            </>
          )}
        </div>
      </div>

      <div className="p-4 space-y-3.5">
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{detail.summary}</p>

        {/* Critical Points Box */}
        <div className="bg-[#F0F7FF] dark:bg-slate-800/80 border border-sky-200 dark:border-sky-900/70 rounded-lg p-3 space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0F2942] dark:text-sky-300">
            KRİTİK SINAV MADDELERİ
          </p>
          <ul className="space-y-1">
            {detail.criticalPoints.map((pt, idx) => (
              <li
                key={idx}
                className="flex items-start gap-1.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-snug"
              >
                <span className="text-sky-700 dark:text-sky-400 font-bold shrink-0">•</span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Detailed Points */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0F2942] dark:text-sky-300">
            <BookOpen className="w-4 h-4 text-sky-700 dark:text-sky-400" aria-hidden="true" />
            <span>Detaylı Sınav Özeti ({detail.detailedPoints.length} Bölüm)</span>
          </div>

          <ul className="space-y-1.5">
            {detail.detailedPoints.map((pt, idx) => (
              <li
                key={idx}
                className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 flex items-start gap-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-snug"
              >
                <span className="font-mono-tabular font-bold text-[#0F2942] dark:text-sky-300 shrink-0">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
