import React from 'react';
import { Bell, BellOff, Crown, MessageSquare, Moon } from 'lucide-react';

export type AppSection =
  | 'overview'
  | 'legislation'
  | 'exam'
  | 'analytics'
  | 'contact'
  | 'report'
  | 'privacy';

interface NavbarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  isDark: boolean;
  onToggleDark: () => void;
  isProActive?: boolean;
  onOpenProModal?: () => void;
  isPushEnabled?: boolean;
  onTogglePush?: () => void;
}

const NAV_ITEMS: { id: AppSection; label: string }[] = [
  { id: 'overview', label: 'Genel Bakış' },
  { id: 'legislation', label: 'PDF ve Kartlar' },
  { id: 'analytics', label: 'Analiz ve Tekrar' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  isDark,
  onToggleDark,
  isProActive = false,
  onOpenProModal,
  isPushEnabled = false,
  onTogglePush,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-[max(0.625rem,env(safe-area-inset-top))] flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2 min-h-[36px]">
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="inline-flex items-center gap-2 font-display text-base sm:text-xl font-bold tracking-tight text-[#0F2942] dark:text-sky-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2942] dark:focus-visible:outline-sky-400"
          >
            <img
              src="/assets/logo-emblem.png"
              alt="Makama Doğru logosu"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-contain shrink-0"
            />
            <span>Makama Doğru</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {onOpenProModal && (
              <button
                type="button"
                onClick={onOpenProModal}
                aria-label={isProActive ? 'Pro Aktif' : 'Pro 899 TL'}
                className={`inline-flex items-center justify-center gap-1 h-8 px-2 sm:px-2.5 rounded-lg border text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942] dark:focus-visible:outline-sky-400 ${
                  isProActive
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800'
                    : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-200 dark:border-amber-800/70'
                }`}
              >
                <Crown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {isProActive ? (
                  <span>
                    Pro<span className="hidden sm:inline"> Aktif</span>
                  </span>
                ) : (
                  <>
                    <span className="sm:hidden">
                      Pro<span className="hidden min-[380px]:inline"> · 899₺</span>
                    </span>
                    <span className="hidden sm:inline">Pro · 899 TL</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={onToggleDark}
              aria-label="Gece modu"
              aria-pressed={isDark}
              title={isDark ? 'Gündüz Moduna Geç' : 'Gece Moduna Geç'}
              className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors cursor-pointer shrink-0 ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-amber-300 hover:bg-slate-700'
                  : 'bg-slate-100 border-slate-200 text-[#0F2942] hover:bg-slate-200'
              }`}
            >
              <Moon className="w-4 h-4" fill={isDark ? 'currentColor' : 'none'} aria-hidden="true" />
            </button>

            {onTogglePush && (
              <button
                type="button"
                onClick={onTogglePush}
                aria-label="Bildirimler"
                aria-pressed={isPushEnabled}
                title={isPushEnabled ? 'Bildirimleri Kapat' : 'Bildirimleri Aç'}
                className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors cursor-pointer shrink-0 ${
                  isPushEnabled
                    ? 'bg-sky-50 border-sky-200 text-[#0F2942] hover:bg-sky-100 dark:bg-sky-950/60 dark:border-sky-800 dark:text-sky-300 dark:hover:bg-sky-900/70'
                    : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {isPushEnabled ? (
                  <Bell className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <BellOff className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              aria-label="Bize Ulaşın"
              title="Bize Ulaşın"
              className={`inline-flex items-center justify-center gap-1.5 w-8 h-8 sm:w-auto sm:px-2.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942] dark:focus-visible:outline-sky-400 ${
                activeSection === 'contact'
                  ? 'bg-[#0F2942] text-white border-[#0F2942] dark:bg-sky-500 dark:text-slate-950 dark:border-sky-400 shadow-xs'
                  : 'bg-slate-50 text-[#0F2942] border-slate-200 hover:bg-slate-100 hover:border-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-700 dark:hover:bg-slate-700'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Bize Ulaşın</span>
            </button>
          </div>
        </div>

        <nav
          aria-label="Ana gezinme"
          className="grid grid-cols-3 sm:flex sm:items-center sm:gap-6 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800/80 sm:border-t-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-2 sm:py-1.5 text-center sm:text-left border-b-2 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F2942] dark:focus-visible:outline-sky-400 ${
                  isActive
                    ? 'border-[#0F2942] dark:border-sky-300 text-[#0F2942] dark:text-sky-200 font-semibold'
                    : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
