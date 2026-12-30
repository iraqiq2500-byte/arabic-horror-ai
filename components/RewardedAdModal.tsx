import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Film, Volume2, VolumeX, X } from 'lucide-react';
import type { Language, Movie, WebAdSettings } from '../types';
import type { Translations } from '../i18n';
import {
  REWARDED_AD_DURATION_SECONDS,
  buildSandboxedAdSrcDoc,
  extractVastMedia,
  getLocalizedTitle,
  isValidHttpUrl,
} from '../utils/cinemaLogic';

interface RewardedAdModalProps {
  movie: Movie;
  webAdSettings: WebAdSettings;
  lang: Language;
  t: Translations;
  onComplete: () => void;
  onCancel: () => void;
}

export function RewardedAdModal({
  movie,
  webAdSettings,
  lang,
  t,
  onComplete,
  onCancel,
}: RewardedAdModalProps) {
  const [secondsLeft, setSecondsLeft] = useState(REWARDED_AD_DURATION_SECONDS);
  const [muted, setMuted] = useState(false);
  const [confirmingCancel, setConfirmingCancel] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [vastMediaUrl, setVastMediaUrl] = useState<string | null>(null);
  const [vastClickUrl, setVastClickUrl] = useState<string | null>(null);
  const [vastFailed, setVastFailed] = useState(false);

  const onCompleteRef = useRef(onComplete);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const scriptActive =
    webAdSettings.adMode === 'script' && webAdSettings.adScriptCode.trim().length > 0;
  const vastUrl =
    webAdSettings.adMode === 'vast' ? webAdSettings.vastTagUrl.trim() : '';
  const vastConfigured = vastUrl.length > 0 && isValidHttpUrl(vastUrl);

  // Safely fetch and parse VAST Tag URL when configured
  useEffect(() => {
    if (!vastConfigured) {
      setVastMediaUrl(null);
      setVastClickUrl(null);
      setVastFailed(false);
      return;
    }

    let cancelled = false;
    setVastFailed(false);

    fetch(vastUrl)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error('VAST fetch failed'))))
      .then((xml) => {
        if (cancelled) return;
        const parsed = extractVastMedia(xml);
        if (parsed.mediaUrl) {
          setVastMediaUrl(parsed.mediaUrl);
          setVastClickUrl(parsed.clickThroughUrl);
        } else {
          setVastFailed(true);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setVastFailed(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [vastConfigured, vastUrl]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = muted;
    }
  }, [muted, vastMediaUrl]);

  useEffect(() => {
    if (confirmingCancel || completed) return;
    if (secondsLeft <= 0) {
      setCompleted(true);
      const timer = window.setTimeout(() => {
        onCompleteRef.current();
      }, 650);
      return () => window.clearTimeout(timer);
    }
    const id = window.setTimeout(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(id);
  }, [secondsLeft, confirmingCancel, completed]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !completed) {
        setConfirmingCancel((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [completed]);

  const progress =
    ((REWARDED_AD_DURATION_SECONDS - secondsLeft) / REWARDED_AD_DURATION_SECONDS) * 100;
  const movieTitle = getLocalizedTitle(movie, lang);

  const sourceLabel = scriptActive
    ? t.adSourceScriptLabel
    : vastMediaUrl && !vastFailed
      ? t.adSourceVastLabel
      : t.adSourcePreviewLabel;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.adOverlayTitle}
      className="fixed inset-0 z-50 bg-[#050507] flex flex-col justify-between p-4 sm:p-6"
    >
      {/* Top Countdown & Controls */}
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-red-400 tracking-wide">
            {t.adOverlayTitle} · {sourceLabel}
          </p>
          <p className="text-xs text-zinc-400 truncate mt-0.5">
            {completed ? (
              <span className="text-emerald-400 font-medium">{t.adCompletedUnlocking}</span>
            ) : (
              <>
                <span
                  className="text-sm font-bold text-white tabular-nums"
                  data-testid="ad-countdown"
                >
                  {secondsLeft}
                </span>{' '}
                <span>{t.adSecondsLeft}</span>
              </>
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!scriptActive && (
            <button
              type="button"
              onClick={() => setMuted((prev) => !prev)}
              aria-label={muted ? t.playerUnmute : t.playerMute}
              className="min-w-[44px] min-h-[44px] rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-zinc-200 flex items-center justify-center transition-colors"
            >
              {muted ? (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (!completed) setConfirmingCancel(true);
            }}
            aria-label={t.adCancel}
            className="min-w-[44px] min-h-[44px] rounded-full bg-white/[0.08] hover:bg-white/[0.15] text-zinc-200 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Web Ad Viewport */}
      <div className="flex-1 flex flex-col items-center justify-center my-4 min-h-0">
        {scriptActive ? (
          <div className="w-full max-w-2xl h-full max-h-[460px] rounded-2xl overflow-hidden bg-[#0b0b0f] border border-white/[0.1]">
            <iframe
              title={t.adSourceScriptLabel}
              srcDoc={buildSandboxedAdSrcDoc(webAdSettings.adScriptCode)}
              sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
              referrerPolicy="no-referrer"
              className="w-full h-full border-0 block"
            />
          </div>
        ) : vastMediaUrl && !vastFailed ? (
          <div className="relative w-full max-w-3xl aspect-video max-h-[65vh] rounded-2xl overflow-hidden bg-black border border-white/[0.1]">
            <video
              ref={videoRef}
              src={vastMediaUrl}
              autoPlay
              playsInline
              muted={muted}
              onError={() => setVastFailed(true)}
              className="w-full h-full object-contain bg-black"
            />
            {vastClickUrl && (
              <a
                href={vastClickUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 absolute bottom-4 end-4 min-h-[40px] px-4 rounded-lg bg-red-700 hover:bg-red-600 text-xs font-semibold text-white transition-colors"
              >
                <span>{t.adVisitAdvertiser}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        ) : (
          <div className="w-full max-w-md rounded-2xl bg-[#111115] border border-white/[0.08] p-8 flex flex-col items-center text-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-red-950/60 border border-red-800/40 flex items-center justify-center text-red-500">
              <Film className="w-8 h-8" aria-hidden="true" />
            </div>

            <div className="space-y-1.5">
              <h2 className="font-cinema text-xl font-bold text-white">{movieTitle}</h2>
              <p className="text-sm text-zinc-400">{t.adRewardLabel}</p>
            </div>

            <div className="w-full pt-3 border-t border-white/[0.07] text-xs text-zinc-500">
              {t.adSourcePreviewLabel}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Progress Bar */}
      <div className="w-full max-w-3xl mx-auto space-y-2 pb-1">
        <div className="w-full h-2 rounded-full bg-white/[0.1] overflow-hidden">
          <div
            className="h-full bg-red-600 transition-all duration-500 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {confirmingCancel && (
        <div
          role="alertdialog"
          aria-modal="true"
          className="fixed inset-0 z-60 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-[#141419] border border-white/[0.12] p-6 space-y-5">
            <p className="text-sm text-zinc-200 leading-relaxed">{t.adSkipWarning}</p>
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="min-h-[44px] px-4 py-2 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/[0.08] transition-colors"
              >
                {t.adCancel}
              </button>
              <button
                type="button"
                onClick={() => setConfirmingCancel(false)}
                className="min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold bg-red-700 hover:bg-red-600 text-white transition-colors"
              >
                {t.adKeepWatching}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
