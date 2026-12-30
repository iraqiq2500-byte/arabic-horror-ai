import { RotateCw, WifiOff } from 'lucide-react';
import type { Translations } from '../i18n';

interface OfflineBannerProps {
  t: Translations;
  stillOffline: boolean;
  onRetry: () => void;
}

export function OfflineBanner({ t, stillOffline, onRetry }: OfflineBannerProps) {
  return (
    <div
      role="alertdialog"
      aria-modal="true"
      aria-label={t.offlineTitle}
      className="fixed inset-0 z-[70] bg-[#070709]/98 backdrop-blur-md flex items-center justify-center p-6"
    >
      <div className="w-full max-w-sm rounded-2xl bg-[#111115] border border-red-900/40 p-7 text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-red-950/70 border border-red-800/50 text-red-500 flex items-center justify-center mx-auto">
          <WifiOff className="w-7 h-7" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h2 className="font-cinema text-xl font-bold text-white">{t.offlineTitle}</h2>
          <p className="text-sm text-zinc-400 leading-relaxed">{t.offlineMessage}</p>
          {stillOffline && (
            <p className="text-xs text-red-400 pt-1">{t.offlineStillOffline}</p>
          )}
        </div>

        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] rounded-xl bg-red-700 hover:bg-red-600 text-white text-sm font-semibold transition-colors"
        >
          <RotateCw className="w-4 h-4" aria-hidden="true" />
          <span>{t.offlineRetry}</span>
        </button>
      </div>
    </div>
  );
}
