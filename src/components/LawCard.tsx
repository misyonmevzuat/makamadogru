import React from 'react';
import { BookOpen, Download, Eye, FileText, Layers, Play } from 'lucide-react';
import { getLawSummary } from '../data/lawSummaries';
import { LegislationPdfItem } from '../data/legislationPdfs';
import {
  ANAYASA_2709_TEST_PACKS,
  ANAYASA_KARMA_TEST_PACKS,
  IL_IDARESI_5442_TEST_PACKS,
  IDARE_LAW_TEST_PACKS_BY_CODE,
  MAHALLI_LAW_TEST_PACKS_BY_CODE,
  ANAYASA_LAW_TEST_PACKS_BY_CODE,
  IDARI_YAPI_LAW_TEST_PACKS_BY_CODE,
  DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE,
  EKONOMI_LAW_TEST_PACKS_BY_CODE,
} from '../data/questions';
import { SUBJECT_MAP } from '../data/subjects';
import { ExamConfig } from '../types/exam';
import { splitPacksByDifficulty } from '../utils/packDifficulty';
import { getFlashcardsForLaw } from '../utils/subjectFlashcards';
import { AnayasaPackScope } from './AnayasaTestPacksSection';

export type LawActiveMode = 'both' | 'pdf' | 'cards' | 'summary' | 'testpacks';

interface LawCardProps {
  pdf: LegislationPdfItem;
  isSelected: boolean;
  activeMode?: LawActiveMode;
  onSelectMode: (pdf: LegislationPdfItem, mode: LawActiveMode, anayasaScope?: AnayasaPackScope) => void;
  onStartExam?: (config: ExamConfig) => void;
}

function formatLawHeading(pdf: LegislationPdfItem): string {
  if (pdf.code === 'TEORİ' || pdf.kind === 'İktisat Alanı') {
    return pdf.title;
  }
  if (pdf.kind === 'Cumhurbaşkanlığı Kararnamesi') {
    const num = pdf.code.replace(/\s*CBK$/i, '');
    return `${num} Sayılı ${pdf.title}`;
  }
  if (pdf.kind === 'KHK') {
    const num = pdf.code.replace(/\s*KHK$/i, '');
    return `${num} Sayılı ${pdf.title}`;
  }
  if (pdf.code === '584') {
    return `${pdf.code} Karar Sayılı ${pdf.title}`;
  }
  return `${pdf.code} Sayılı ${pdf.title}`;
}

export const LawCard: React.FC<LawCardProps> = ({
  pdf,
  isSelected,
  activeMode,
  onSelectMode,
  onStartExam,
}) => {
  const subject = SUBJECT_MAP[pdf.subjectId];
  const lawDetail = getLawSummary(pdf);
  const cardsCount = getFlashcardsForLaw(pdf).length;
  const lawPacks =
    IDARI_YAPI_LAW_TEST_PACKS_BY_CODE[pdf.code] ??
    IDARE_LAW_TEST_PACKS_BY_CODE[pdf.code] ??
    MAHALLI_LAW_TEST_PACKS_BY_CODE[pdf.code] ??
    ANAYASA_LAW_TEST_PACKS_BY_CODE[pdf.code] ??
    DEMOKRATIKLESME_LAW_TEST_PACKS_BY_CODE[pdf.code] ??
    EKONOMI_LAW_TEST_PACKS_BY_CODE[pdf.code];
  const anayasa2709QuestionCount = ANAYASA_2709_TEST_PACKS.reduce(
    (sum, pack) => sum + pack.questions.length,
    0
  );
  const anayasaKarmaQuestionCount = ANAYASA_KARMA_TEST_PACKS.reduce(
    (sum, pack) => sum + pack.questions.length,
    0
  );
  const ilIdaresi5442QuestionCount = IL_IDARESI_5442_TEST_PACKS.reduce(
    (sum, pack) => sum + pack.questions.length,
    0
  );
  const lawQuestionCount = lawPacks
    ? lawPacks.reduce((sum, pack) => sum + pack.questions.length, 0)
    : 0;
  const anayasa2709Split =
    pdf.code === '2709' ? splitPacksByDifficulty(ANAYASA_2709_TEST_PACKS, '2709') : null;
  const lawPacksSplit = lawPacks ? splitPacksByDifficulty(lawPacks, pdf.code) : null;

  return (
    <article
      className={`rounded-xl p-3.5 border transition-colors space-y-2.5 min-w-0 overflow-hidden ${
        isSelected
          ? 'bg-[#F0F7FF] dark:bg-slate-900 border-[#0F2942] dark:border-sky-400 ring-1 ring-[#0F2942] dark:ring-sky-400'
          : 'bg-[#F0F7FF]/75 dark:bg-slate-900/85 border-sky-200 dark:border-sky-900/70 hover:border-sky-300 dark:hover:border-sky-700'
      }`}
    >
      {/* Top Meta Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0 text-xs">
          <span className="font-mono-tabular font-bold text-[#0F2942] dark:text-sky-300 shrink-0">
            {pdf.code}
          </span>
          <span className="text-slate-400 dark:text-slate-600">·</span>
          <span className="font-medium text-slate-600 dark:text-slate-300 truncate">{subject.name}</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 text-slate-500 dark:text-slate-400">
          <span className="font-mono-tabular text-[11px]">{pdf.sizeLabel}</span>
          {pdf.hasPdf === false ? (
            <BookOpen className="w-4 h-4 text-[#0F2942] dark:text-sky-300" aria-hidden="true" />
          ) : (
            <FileText className="w-4 h-4 text-[#0F2942] dark:text-sky-300" aria-hidden="true" />
          )}
        </div>
      </div>

      {/* Law Title & Summary */}
      <div className="space-y-1 min-w-0">
        <h3 className="font-display text-base font-bold text-[#0F2942] dark:text-sky-100 leading-snug break-words">
          {formatLawHeading(pdf)}
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug break-words">{lawDetail.summary}</p>
      </div>

      {/* Inner Critical Exam Points Box */}
      <div className="bg-white/95 dark:bg-slate-800/90 border border-sky-200 dark:border-slate-700 rounded-lg p-2.5 sm:p-3 space-y-1 min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F2942] dark:text-sky-300">
          KRİTİK SINAV MADDELERİ:
        </p>
        <ul className="space-y-1">
          {lawDetail.criticalPoints.map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-1.5 text-xs text-slate-700 dark:text-slate-200 leading-snug min-w-0"
            >
              <span className="text-sky-600 dark:text-sky-400 font-bold shrink-0" aria-hidden="true">
                •
              </span>
              <span className="min-w-0 flex-1 break-words">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action Buttons Stack (Consistent Blue Palette) */}
      <div className="space-y-1.5">
        {pdf.code === '2709' && (
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => onSelectMode(pdf, 'testpacks', 'karma')}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[#0F2942] hover:bg-[#173B5E] dark:bg-sky-700 dark:hover:bg-sky-600 text-white transition-colors cursor-pointer shadow-xs"
            >
              <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                Anayasa Hukuku Karma · {ANAYASA_KARMA_TEST_PACKS.length} Kaymakamlık Testi ({anayasaKarmaQuestionCount} Soru)
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectMode(pdf, 'testpacks', '2709')}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer shadow-xs"
            >
              <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                2709 Anayasa · {ANAYASA_2709_TEST_PACKS.length} Test (
                {anayasa2709Split?.advancedPacks.length} İleri · {anayasa2709Split?.easyPacks.length} Kolay Seviye) · {anayasa2709QuestionCount} Soru
              </span>
            </button>
          </div>
        )}

        {pdf.code === '5442' && (
          <button
            type="button"
            onClick={() => onSelectMode(pdf, 'testpacks')}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer shadow-xs"
          >
            <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              5442 İl İdaresi · {IL_IDARESI_5442_TEST_PACKS.length} Akademik Test Paketi ({ilIdaresi5442QuestionCount} Soru)
            </span>
          </button>
        )}

        {lawPacks && (
          <button
            type="button"
            onClick={() => onSelectMode(pdf, 'testpacks')}
            className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer shadow-xs"
          >
            <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {pdf.code === 'TEORİ'
                ? 'İktisat Teorisi (Mikro, Makro, Para, Türkiye)'
                : pdf.kind === 'KHK'
                  ? `${pdf.code.replace(/\s*KHK$/i, '')} Sayılı KHK`
                  : pdf.kind === 'Cumhurbaşkanlığı Kararnamesi'
                    ? `${pdf.code.replace(/\s*CBK$/i, '')} Sayılı CBK`
                    : `${pdf.code} Sayılı Kanun`}{' '}
              ·{' '}
              {lawPacksSplit && lawPacksSplit.easyPacks.length > 0
                ? lawPacksSplit.advancedPacks.length > 0
                  ? `${lawPacks.length} Test (${lawPacksSplit.advancedPacks.length} İleri · ${lawPacksSplit.easyPacks.length} Kolay Seviye) · ${lawQuestionCount} Soru`
                  : `${lawPacks.length} Test (Kolay Seviye) · ${lawQuestionCount} Soru`
                : `${lawPacks.length} Akademik Test Paketi (${lawQuestionCount} Soru)`}
            </span>
          </button>
        )}

        <button
          type="button"
          onClick={() => onSelectMode(pdf, 'summary')}
          className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
            isSelected && activeMode === 'summary'
              ? 'bg-sky-100 dark:bg-sky-900/60 border-[#0F2942] dark:border-sky-400 text-[#0F2942] dark:text-sky-100'
              : 'bg-white dark:bg-slate-800 border-sky-300 dark:border-slate-700 text-[#0F2942] dark:text-sky-200 hover:bg-sky-50 dark:hover:bg-slate-700'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            Detaylı Özeti Oku ({lawDetail.detailedPoints.length} Bölüm)
          </span>
        </button>

        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => onSelectMode(pdf, cardsCount > 0 ? 'cards' : 'summary')}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
              isSelected && activeMode === 'cards'
                ? 'bg-sky-100 dark:bg-sky-900/60 border-[#0F2942] dark:border-sky-400 text-[#0F2942] dark:text-sky-100'
                : 'bg-white dark:bg-slate-800 border-sky-200 dark:border-slate-700 text-[#0F2942] dark:text-sky-200 hover:bg-sky-50 dark:hover:bg-slate-700'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0 text-sky-700 dark:text-sky-400" aria-hidden="true" />
            <span>
              {cardsCount > 0
                ? `Kartlar (${cardsCount})`
                : `Özet (${lawDetail.detailedPoints.length})`}
            </span>
          </button>

          {onStartExam ? (
            <button
              type="button"
              onClick={() =>
                onStartExam({
                  mode: 'subject',
                  subjectId: subject.id,
                  title: `${subject.name} (${subject.questionCount} Soru)`,
                  durationMinutes: subject.recommendedMinutes,
                  showImmediateFeedback: true,
                })
              }
              className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-sky-300 dark:border-sky-800 bg-sky-100/80 dark:bg-sky-950/60 text-[#0F2942] dark:text-sky-200 hover:bg-sky-200/70 dark:hover:bg-sky-900/60 transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 shrink-0 text-sky-800 dark:text-sky-300" aria-hidden="true" />
              <span>Deneme ({subject.questionCount} Soru)</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onSelectMode(pdf, pdf.hasPdf === false ? 'summary' : 'pdf')}
              className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-sky-300 dark:border-sky-800 bg-sky-100/80 dark:bg-sky-950/60 text-[#0F2942] dark:text-sky-200 hover:bg-sky-200/70 dark:hover:bg-sky-900/60 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 shrink-0 text-sky-800 dark:text-sky-300" aria-hidden="true" />
              <span>{pdf.kind}</span>
            </button>
          )}
        </div>

        {pdf.hasPdf !== false && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSelectMode(pdf, 'pdf')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 rounded-lg transition-colors cursor-pointer"
            >
              <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>PDF Oku</span>
            </button>

            <a
              href={pdf.path}
              download={`${pdf.code}-${pdf.title}.pdf`}
              aria-label={`${pdf.code} PDF İndir`}
              title="PDF İndir"
              className="inline-flex items-center justify-center p-2 bg-white dark:bg-slate-800 border border-sky-200 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-slate-700 text-[#0F2942] dark:text-sky-200 rounded-lg transition-colors shrink-0"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
};
