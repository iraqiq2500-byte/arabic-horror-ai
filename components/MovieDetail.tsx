import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Film,
  Heart,
  Lock,
  Play,
  ThumbsUp,
  Unlock,
} from 'lucide-react';
import type { Language, Movie } from '../types';
import type { Translations } from '../i18n';
import { getLocalizedSynopsis, getLocalizedTitle } from '../utils/cinemaLogic';

interface MovieDetailProps {
  movie: Movie;
  lang: Language;
  t: Translations;
  isFavorite: boolean;
  isLiked: boolean;
  isUnlocked: boolean;
  adsEnabled: boolean;
  onBack: () => void;
  onToggleFavorite: (movieId: string) => void;
  onToggleLike: (movieId: string) => void;
  onWatchTrailer: (movie: Movie) => void;
  onWatchFullMovie: (movie: Movie) => void;
}

export function MovieDetail({
  movie,
  lang,
  t,
  isFavorite,
  isLiked,
  isUnlocked,
  adsEnabled,
  onBack,
  onToggleFavorite,
  onToggleLike,
  onWatchTrailer,
  onWatchFullMovie,
}: MovieDetailProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const title = getLocalizedTitle(movie, lang);
  const synopsis = getLocalizedSynopsis(movie, lang);
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const requiresAd = adsEnabled && !isUnlocked;

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 pb-28">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 min-h-[44px] px-3 -ms-3 mb-4 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
      >
        <BackIcon className="w-4 h-4" aria-hidden="true" />
        <span>{t.back}</span>
      </button>

      <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-6 md:gap-10 items-start">
        <div className="relative aspect-[3/4] w-full max-w-[340px] mx-auto md:mx-0 rounded-2xl overflow-hidden bg-[#111115] border border-white/[0.08]">
          {!imgFailed ? (
            <img
              src={movie.posterUrl}
              alt={title}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1b0909] via-[#111115] to-[#070709] p-6 text-center">
              <Film className="w-12 h-12 text-red-700/70 mb-3" aria-hidden="true" />
              <span className="font-cinema text-base text-zinc-300">{title}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 tabular-nums">
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-red-500" aria-hidden="true" />
                {movie.duration}
              </span>
              <span aria-hidden="true">·</span>
              <span>{movie.year}</span>
              <span aria-hidden="true">·</span>
              <span>
                {t.directorLabel}: {movie.director}
              </span>
            </div>

            <h1 className="font-cinema text-3xl sm:text-4xl font-bold text-white leading-tight [text-wrap:balance]">
              {title}
            </h1>
          </div>

          <div className="space-y-2">
            <h2 className="text-xs font-semibold text-zinc-400 tracking-wide">
              {t.synopsisHeading}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-300 max-w-2xl">
              {synopsis}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={() => onWatchTrailer(movie)}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 py-3 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.15] text-sm font-semibold text-white transition-colors"
            >
              <Play className="w-4 h-4 fill-current text-zinc-100" aria-hidden="true" />
              <span>{t.watchFreeTrailer}</span>
              <span className="text-xs font-normal text-zinc-300">({t.freeLabel})</span>
            </button>

            <button
              type="button"
              onClick={() => onWatchFullMovie(movie)}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 py-3 rounded-xl bg-red-700 hover:bg-red-600 text-sm font-semibold text-white transition-colors"
            >
              {requiresAd ? (
                <>
                  <Lock className="w-4 h-4" aria-hidden="true" />
                  <span>{t.watchAdToUnlock}</span>
                </>
              ) : (
                <>
                  <Unlock className="w-4 h-4" aria-hidden="true" />
                  <span>{t.watchFullMovie}</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={() => onToggleLike(movie.id)}
              aria-pressed={isLiked}
              aria-label={isLiked ? t.unlikeFilm : t.likeFilm}
              className={`inline-flex items-center gap-2.5 min-h-[44px] px-4 py-2 rounded-xl border text-sm font-semibold transition-colors ${
                isLiked
                  ? 'bg-red-950/70 border-red-600/70 text-red-300'
                  : 'bg-[#111115] border-white/[0.12] text-zinc-200 hover:bg-white/[0.06]'
              }`}
            >
              <ThumbsUp
                className={`w-4 h-4 ${isLiked ? 'fill-current text-red-400' : ''}`}
                aria-hidden="true"
              />
              <span>{t.likesLabel}</span>
              <span className="tabular-nums font-bold text-white" data-testid="like-count">
                {movie.likesCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onToggleFavorite(movie.id)}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? t.removeFromFavorites : t.addToFavorites}
              className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border text-sm font-medium transition-colors ${
                isFavorite
                  ? 'bg-red-950/50 border-red-700/60 text-red-200'
                  : 'bg-[#111115] border-white/[0.12] text-zinc-200 hover:bg-white/[0.06]'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${isFavorite ? 'fill-current text-red-500' : ''}`}
                aria-hidden="true"
              />
              <span>{isFavorite ? t.removeFromFavorites : t.addToFavorites}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
