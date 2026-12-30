import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Subtitles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { Language, Movie, PlaybackMode, SubtitleCue } from '../types';
import type { Translations } from '../i18n';
import {
  CONTROLS_AUTO_HIDE_MS,
  decodeDataVttUrl,
  findActiveCue,
  formatTime,
  getLocalizedTitle,
  hasSubtitleTrack,
  parseSubtitles,
} from '../utils/cinemaLogic';

interface VideoPlayerModalProps {
  movie: Movie;
  mode: PlaybackMode;
  lang: Language;
  t: Translations;
  onClose: () => void;
}

export function VideoPlayerModal({
  movie,
  mode,
  lang,
  t,
  onClose,
}: VideoPlayerModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hideTimerRef = useRef<number | null>(null);

  const src = mode === 'trailer' ? movie.trailerUrl : movie.fullMovieUrl;
  const title = getLocalizedTitle(movie, lang);
  const subtitleAvailable = hasSubtitleTrack(movie);
  const initialDuration = mode === 'trailer' ? 90 : Math.max(movie.durationSeconds, 120);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [ccEnabled, setCcEnabled] = useState(false); // strictly OFF by default
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(initialDuration);
  const [useFallback, setUseFallback] = useState(false);
  const [cues, setCues] = useState<SubtitleCue[]>([]);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const scheduleHideControls = useCallback(() => {
    clearHideTimer();
    if (!isPlaying) return;
    hideTimerRef.current = window.setTimeout(() => {
      setControlsVisible(false);
    }, CONTROLS_AUTO_HIDE_MS);
  }, [clearHideTimer, isPlaying]);

  const revealControls = useCallback(() => {
    setControlsVisible(true);
    scheduleHideControls();
  }, [scheduleHideControls]);

  // Reset playback state if source/mode/movie changes while mounted
  useEffect(() => {
    setIsPlaying(true);
    setCurrentTime(0);
    setDuration(initialDuration);
    setUseFallback(false);
    setCcEnabled(false);
    setControlsVisible(true);
  }, [src, movie.id, initialDuration]);

  // Keep controls visible while paused; auto-hide 3s after playback resumes
  useEffect(() => {
    if (isPlaying) {
      scheduleHideControls();
    } else {
      clearHideTimer();
      setControlsVisible(true);
    }
    return clearHideTimer;
  }, [isPlaying, scheduleHideControls, clearHideTimer]);

  // Sync muted attribute cleanly to video element
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted, useFallback]);

  // Attempt native playback without misclassifying autoplay blocks as media errors
  useEffect(() => {
    if (useFallback) return;
    const video = videoRef.current;
    if (!video) return;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err: unknown) => {
        const name = err instanceof DOMException ? err.name : '';
        if (name === 'NotAllowedError' || name === 'AbortError') {
          setIsPlaying(false);
        } else {
          setUseFallback(true);
        }
      });
    }
  }, [src, useFallback]);

  // Load and parse optional .vtt / .srt subtitle track (rendered via single unified overlay)
  useEffect(() => {
    if (!subtitleAvailable || !movie.subtitleUrl) {
      setCues([]);
      return;
    }
    const decoded = decodeDataVttUrl(movie.subtitleUrl);
    if (decoded !== null) {
      setCues(parseSubtitles(decoded));
      return;
    }
    let cancelled = false;
    fetch(movie.subtitleUrl)
      .then((res) => (res.ok ? res.text() : ''))
      .then((text) => {
        if (!cancelled) {
          setCues(text ? parseSubtitles(text) : []);
        }
      })
      .catch(() => {
        if (!cancelled) setCues([]);
      });
    return () => {
      cancelled = true;
    };
  }, [movie.subtitleUrl, subtitleAvailable]);

  // Fallback atmospheric timer when external media cannot load
  useEffect(() => {
    if (!useFallback || !isPlaying) return;
    const id = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.5;
        if (next >= duration) {
          setIsPlaying(false);
          return duration;
        }
        return next;
      });
    }, 500);
    return () => window.clearInterval(id);
  }, [useFallback, isPlaying, duration]);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const togglePlay = useCallback(() => {
    setControlsVisible(true);
    if (useFallback) {
      setIsPlaying((prev) => {
        if (!prev && currentTime >= duration) {
          setCurrentTime(0);
        }
        return !prev;
      });
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      if (video.ended) {
        video.currentTime = 0;
        setCurrentTime(0);
      }
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setUseFallback(true));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [useFallback, currentTime, duration]);

  const seekBy = useCallback(
    (delta: number) => {
      revealControls();
      if (useFallback) {
        setCurrentTime((prev) => Math.max(0, Math.min(duration, prev + delta)));
        return;
      }
      const video = videoRef.current;
      if (!video) return;
      const maxDur =
        Number.isFinite(video.duration) && video.duration > 0 ? video.duration : duration;
      const target = Math.max(0, Math.min(maxDur, video.currentTime + delta));
      video.currentTime = target;
      setCurrentTime(target);
    },
    [revealControls, useFallback, duration]
  );

  const handleScrub = (value: number) => {
    revealControls();
    const clamped = Math.max(0, Math.min(duration, value));
    setCurrentTime(clamped);
    if (!useFallback && videoRef.current) {
      videoRef.current.currentTime = clamped;
    }
  };

  const toggleMute = () => {
    revealControls();
    setIsMuted((prev) => !prev);
  };

  const toggleFullscreen = async () => {
    revealControls();
    const container = containerRef.current;
    if (!container) return;
    try {
      if (!document.fullscreenElement) {
        await container.requestFullscreen();
        const orientation = screen.orientation as ScreenOrientation & {
          lock?: (orientation: string) => Promise<void>;
        };
        if (orientation?.lock) {
          orientation.lock('landscape').catch(() => {});
        }
      } else {
        await document.exitFullscreen();
        const orientation = screen.orientation as ScreenOrientation & {
          unlock?: () => void;
        };
        if (orientation?.unlock) {
          orientation.unlock();
        }
      }
    } catch {
      // Fullscreen may be restricted inside some frames; keep player clean
    }
  };

  // Stable keyboard handler that avoids double-toggling focused buttons/sliders
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInteractiveTarget =
        target?.tagName === 'BUTTON' ||
        target?.tagName === 'INPUT' ||
        target?.tagName === 'SELECT' ||
        target?.tagName === 'TEXTAREA';

      if (e.key === 'Escape' && !document.fullscreenElement) {
        onClose();
      } else if (e.key === ' ' && !isInteractiveTarget) {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'ArrowRight' && target?.tagName !== 'INPUT') {
        seekBy(10);
      } else if (e.key === 'ArrowLeft' && target?.tagName !== 'INPUT') {
        seekBy(-10);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, togglePlay, seekBy]);

  const activeCue = ccEnabled && subtitleAvailable ? findActiveCue(cues, currentTime) : null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} — ${mode === 'trailer' ? t.playerTrailerMode : t.playerMovieMode}`}
      className="fixed inset-0 z-50 bg-black select-none flex items-center justify-center overflow-hidden"
      onClick={revealControls}
      onMouseMove={revealControls}
      onTouchStart={revealControls}
      data-controls-visible={controlsVisible ? 'true' : 'false'}
    >
      {!useFallback ? (
        <video
          ref={videoRef}
          src={src}
          poster={movie.posterUrl}
          playsInline
          muted={isMuted}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => {
            if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
              setDuration(e.currentTarget.duration);
            }
          }}
          onDurationChange={(e) => {
            if (Number.isFinite(e.currentTarget.duration) && e.currentTarget.duration > 0) {
              setDuration(e.currentTarget.duration);
            }
          }}
          onEnded={() => setIsPlaying(false)}
          onError={() => setUseFallback(true)}
          className="w-full h-full object-contain bg-black"
        />
      ) : (
        <div className="relative w-full h-full overflow-hidden bg-black">
          <img
            src={movie.posterUrl}
            alt={title}
            className={`w-full h-full object-cover opacity-55 ${
              isPlaying ? 'animate-ken-burns' : ''
            }`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(127,29,29,0.22),rgba(0,0,0,0.88)_75%)]"
          />
        </div>
      )}

      {/* Unified optional CC subtitle overlay (supports both .vtt and .srt with zero double-rendering) */}
      {ccEnabled && subtitleAvailable && activeCue && (
        <div
          aria-live="polite"
          className="pointer-events-none absolute inset-x-4 bottom-24 flex justify-center z-20"
        >
          <p className="max-w-2xl px-4 py-1.5 rounded bg-black/80 text-white text-sm sm:text-base text-center leading-snug whitespace-pre-line">
            {activeCue}
          </p>
        </div>
      )}

      <div
        className={`absolute inset-0 z-10 flex flex-col justify-between transition-opacity duration-300 ${
          controlsVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Minimal Top Overlay */}
        <div className="flex items-center justify-between gap-4 p-4 sm:p-5 bg-gradient-to-b from-black/85 via-black/40 to-transparent">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              aria-label={t.playerClose}
              className="min-w-[44px] min-h-[44px] rounded-full bg-black/50 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="text-sm sm:text-base font-semibold text-white truncate">
                {title}
              </p>
              <p className="text-xs text-zinc-300 truncate">
                {mode === 'trailer' ? t.playerTrailerMode : t.playerMovieMode}
                {useFallback ? ` · ${t.playerDemoPlaybackNotice}` : ''}
              </p>
            </div>
          </div>
        </div>

        {/* Center Play / Pause and -10s / +10s */}
        <div className="flex items-center justify-center gap-8 sm:gap-12">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              seekBy(-10);
            }}
            aria-label={t.playerRewind10}
            className="min-w-[52px] min-h-[52px] rounded-full bg-black/55 hover:bg-white/20 text-white flex flex-col items-center justify-center transition-colors"
          >
            <RotateCcw className="w-5 h-5" aria-hidden="true" />
            <span className="text-[10px] font-bold leading-none mt-0.5 tabular-nums">-10s</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            aria-label={isPlaying ? t.playerPause : t.playerPlay}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-700/90 hover:bg-red-600 text-white flex items-center justify-center transition-colors shadow-lg shadow-black/50"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 fill-current" aria-hidden="true" />
            ) : (
              <Play className="w-8 h-8 fill-current ms-1" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              seekBy(10);
            }}
            aria-label={t.playerForward10}
            className="min-w-[52px] min-h-[52px] rounded-full bg-black/55 hover:bg-white/20 text-white flex flex-col items-center justify-center transition-colors"
          >
            <RotateCw className="w-5 h-5" aria-hidden="true" />
            <span className="text-[10px] font-bold leading-none mt-0.5 tabular-nums">+10s</span>
          </button>
        </div>

        {/* Bottom Scrubber & Essential Controls ONLY (no Like button) */}
        <div
          className="px-4 sm:px-6 pb-5 pt-8 bg-gradient-to-t from-black/90 via-black/55 to-transparent space-y-2.5"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3">
            <span className="text-xs text-zinc-200 tabular-nums w-11 text-end">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              aria-label="Seek timeline"
              min={0}
              max={duration > 0 ? duration : 1}
              step={0.5}
              value={Math.min(currentTime, duration)}
              onChange={(e) => handleScrub(Number(e.target.value))}
              className="cinema-range flex-1 h-6 cursor-pointer"
            />
            <span className="text-xs text-zinc-300 tabular-nums w-11">
              {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? t.playerUnmute : t.playerMute}
              aria-pressed={isMuted}
              className="min-w-[44px] min-h-[44px] rounded-lg hover:bg-white/15 text-white flex items-center justify-center transition-colors"
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Volume2 className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            <div className="flex items-center gap-2">
              {subtitleAvailable && (
                <button
                  type="button"
                  onClick={() => {
                    revealControls();
                    setCcEnabled((prev) => !prev);
                  }}
                  aria-label={ccEnabled ? t.playerCcOn : t.playerCcOff}
                  aria-pressed={ccEnabled}
                  className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg text-xs font-bold transition-colors border ${
                    ccEnabled
                      ? 'bg-red-700 border-red-500 text-white'
                      : 'bg-black/40 border-white/25 text-zinc-200 hover:bg-white/15'
                  }`}
                >
                  <Subtitles className="w-4 h-4" aria-hidden="true" />
                  <span>{t.playerCcTooltip}</span>
                </button>
              )}

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? t.playerExitFullscreen : t.playerFullscreen}
                className="min-w-[44px] min-h-[44px] rounded-lg hover:bg-white/15 text-white flex items-center justify-center transition-colors"
              >
                {isFullscreen ? (
                  <Minimize2 className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Maximize2 className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
