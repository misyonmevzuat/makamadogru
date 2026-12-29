import { useCallback, useEffect, useState } from 'react';
import { AnalyticsPage } from './components/AnalyticsPage';
import { ContactPage } from './components/ContactPage';
import { ExamWorkspace } from './components/ExamWorkspace';
import { LegislationLibraryPage } from './components/LegislationLibraryPage';
import { AppSection, Navbar } from './components/Navbar';
import { OverviewPage } from './components/OverviewPage';
import { PrivacyLegalPage } from './components/PrivacyLegalPage';
import { ProSubscriptionModal } from './components/ProSubscriptionModal';
import { ReportQuestionPage } from './components/ReportQuestionPage';
import {
  refreshProStatus,
  type ProStatusSnapshot,
} from './services/playBilling';
import {
  initializeOneSignal,
  setPushOptIn,
  subscribePushStatus,
  type PushStatusSnapshot,
} from './services/pushNotifications';
import { isFreePreviewPackId } from './data/questions';
import { ExamConfig, ExamSessionResult, Question, SubjectId } from './types/exam';
import {
  clearAllResults,
  loadSavedResults,
  saveExamResult,
} from './utils/examScoring';

const DARK_MODE_STORAGE_KEY = 'mulkiye_dark_mode_v1';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('overview');
  const [legislationFilter, setLegislationFilter] = useState<'ALL' | SubjectId>('ALL');
  const [legislationNonce, setLegislationNonce] = useState(0);
  const [activeExamConfig, setActiveExamConfig] = useState<ExamConfig | null>(null);
  const [reportedQuestionDraft, setReportedQuestionDraft] = useState<Question | null>(null);
  const [savedResults, setSavedResults] = useState<ExamSessionResult[]>(() => loadSavedResults());
  const [proStatus, setProStatus] = useState<ProStatusSnapshot>({
    active: false,
    entitlement: null,
    serverConfigured: null,
    checkedAt: '',
  });
  const [showProModal, setShowProModal] = useState(false);
  const [proModalHint, setProModalHint] = useState<string | null>(null);
  const [pushStatus, setPushStatus] = useState<PushStatusSnapshot>({
    support: 'web-unsupported',
    initialized: false,
    permissionGranted: false,
    optedIn: false,
    subscriptionId: null,
  });
  const [pushNotice, setPushNotice] = useState<string | null>(null);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(DARK_MODE_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    let active = true;
    refreshProStatus().then((status) => {
      if (active) setProStatus(status);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const unsubscribe = subscribePushStatus(setPushStatus);
    const timer = window.setTimeout(() => {
      void initializeOneSignal();
    }, 1500);
    return () => {
      window.clearTimeout(timer);
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!pushNotice) return;
    const timer = window.setTimeout(() => setPushNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [pushNotice]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(DARK_MODE_STORAGE_KEY, String(isDark));
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
    if (section === 'legislation') {
      setLegislationFilter('ALL');
      setLegislationNonce((n) => n + 1);
    }
    if (section === 'report') {
      setReportedQuestionDraft(null);
    }
    if (section !== 'exam') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isProLocked = !proStatus.active;

  const handleOpenProModal = useCallback((hint?: string) => {
    setProModalHint(hint ?? null);
    setShowProModal(true);
  }, []);

  const handleStartExam = useCallback(
    (config: ExamConfig) => {
      if (isProLocked && config.testPackId && !isFreePreviewPackId(config.testPackId)) {
        handleOpenProModal(
          'Bu test / deneme Makama Doğru Pro (899 TL / 6 Ay) üyeliği ile açılır.'
        );
        return;
      }
      setActiveExamConfig({ ...config });
      setActiveSection('exam');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [isProLocked, handleOpenProModal]
  );

  const handleOpenSubjectResources = (subjectId: 'ALL' | SubjectId) => {
    setLegislationFilter(subjectId);
    setLegislationNonce((n) => n + 1);
    setActiveSection('legislation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReportFromExam = (question: Question) => {
    setReportedQuestionDraft(question);
    setActiveSection('report');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteExam = (result: ExamSessionResult) => {
    const updated = saveExamResult(result);
    setSavedResults(updated);
  };

  const handleClearHistory = () => {
    clearAllResults();
    setSavedResults([]);
  };

  const keepExamMounted =
    activeSection === 'exam' || (activeSection === 'report' && activeExamConfig !== null);

  const handleTogglePush = useCallback(async () => {
    if (pushStatus.support !== 'native') {
      setPushNotice('Anlık bildirimler Android uygulamasında aktif olarak çalışır.');
      return;
    }
    const nextEnabled = !(pushStatus.permissionGranted && pushStatus.optedIn);
    const updated = await setPushOptIn(nextEnabled);
    if (nextEnabled) {
      setPushNotice(
        updated.permissionGranted && updated.optedIn
          ? 'Bildirimler açıldı.'
          : 'Bildirim izni verilmedi. Cihaz ayarlarından açabilirsiniz.'
      );
    } else {
      setPushNotice('Bildirimler kapatıldı.');
    }
  }, [pushStatus]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isDark={isDark}
        onToggleDark={() => setIsDark((d) => !d)}
        isProActive={proStatus.active}
        onOpenProModal={() => handleOpenProModal()}
        isPushEnabled={pushStatus.permissionGranted && pushStatus.optedIn}
        onTogglePush={() => {
          void handleTogglePush();
        }}
      />

      {pushNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-[#0F2942] dark:bg-slate-800 text-white text-xs sm:text-sm font-medium border border-slate-700/60 shadow-lg max-w-[90vw] text-center"
        >
          {pushNotice}
        </div>
      )}

      <div className="flex-1">
        {activeSection === 'overview' && (
          <OverviewPage
            onStartExam={handleStartExam}
            onOpenSubjectResources={handleOpenSubjectResources}
            onNavigateAnalytics={() => handleNavigate('analytics')}
            savedResults={savedResults}
            isProLocked={isProLocked}
            isProActive={proStatus.active}
            onOpenProModal={handleOpenProModal}
          />
        )}

        {activeSection === 'legislation' && (
          <LegislationLibraryPage
            initialSubjectFilter={legislationFilter}
            filterNonce={legislationNonce}
            isProLocked={isProLocked}
            onOpenProModal={handleOpenProModal}
            onStartExam={handleStartExam}
          />
        )}

        {keepExamMounted && (
          <div className={activeSection === 'exam' ? 'block' : 'hidden'}>
            <ExamWorkspace
              activeConfig={activeExamConfig}
              onStartExam={handleStartExam}
              onExitExam={() => {
                setActiveExamConfig(null);
                setActiveSection('overview');
              }}
              onCompleteExam={handleCompleteExam}
              onReportQuestion={handleReportFromExam}
              savedResults={savedResults}
              isProLocked={isProLocked}
              onOpenProModal={handleOpenProModal}
            />
          </div>
        )}

        {activeSection === 'analytics' && (
          <AnalyticsPage
            savedResults={savedResults}
            onClearHistory={handleClearHistory}
            onStartExam={handleStartExam}
          />
        )}

        {activeSection === 'contact' && <ContactPage onNavigate={handleNavigate} />}

        {activeSection === 'report' && (
          <ReportQuestionPage
            prefilledQuestion={reportedQuestionDraft}
            hasActiveExam={activeExamConfig !== null}
            onBackToExam={() => {
              setActiveSection('exam');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onClearPrefill={() => setReportedQuestionDraft(null)}
            onNavigate={handleNavigate}
          />
        )}

        {activeSection === 'privacy' && <PrivacyLegalPage onNavigate={handleNavigate} />}
      </div>

      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <img
              src="/assets/logo-emblem.png"
              alt="Makama Doğru logosu"
              className="w-9 h-9 rounded-full object-contain shrink-0"
            />
            <div className="space-y-0.5">
              <p className="font-semibold text-slate-700 dark:text-slate-200">
                Makama Doğru · Kaymakamlık Sınavı Hazırlık Platformu
              </p>
              <p>38 Genel Yetenek ve Genel Kültür · 82 Alan Bilgisi · Toplam 120 Soru</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => handleNavigate('overview')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap"
            >
              Ana Sayfa
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('legislation')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap"
            >
              PDF ve Kartlar
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('analytics')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap"
            >
              Analiz ve Tekrar
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('report')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap"
            >
              Hatalı Soru Bildir
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('privacy')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap"
            >
              Gizlilik ve Yasal Uyarı
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('contact')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer whitespace-nowrap"
            >
              Bize Ulaşın
            </button>
          </div>
        </div>
      </footer>

      {showProModal && (
        <ProSubscriptionModal
          status={proStatus}
          reasonHint={proModalHint}
          onStatusChange={setProStatus}
          onClose={() => {
            setShowProModal(false);
            setProModalHint(null);
          }}
        />
      )}
    </div>
  );
}
