import { Film, Globe } from 'lucide-react';
import type { Language } from '../types';
import type { Translations } from '../i18n';

interface TopBarProps {
  lang: Language;
  t: Translations;
  onToggleLanguage: () => void;
  onGoHome: () => void;
}

export function TopBar({ lang, t, onToggleLanguage, onGoHome }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-14 bg-[#070709]/92 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onGoHome}
          aria-label={t.appName}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-red-600"
        >
          <span className="w-8 h-8 rounded-lg bg-red-950/70 border border-red-700/40 flex items-center justify-center text-red-500">
            <Film className="w-4 h-4" aria-hidden="true" />
          </span>
          <span
            dir="ltr"
            className="font-brand-en text-base sm:text-lg font-bold tracking-wider text-zinc-100"
          >
            AI Horror Cinema
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleLanguage}
          aria-label={lang === 'en' ? 'Switch language to Arabic' : 'تبديل اللغة إلى الإنجليزية'}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.11] border border-white/[0.12] text-xs font-semibold text-zinc-100 transition-colors whitespace-nowrap shrink-0"
        >
          <Globe className="w-4 h-4 text-red-500" aria-hidden="true" />
          <span>{t.langSwitchLabel}</span>
        </button>
      </div>
    </header>
  );
}
