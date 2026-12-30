import { useState } from 'react';
import { Clock, Film, Heart, Lock, Unlock } from 'lucide-react';
import type { Language, Movie } from '../types';
import type { Translations } from '../i18n';
import { getLocalizedSynopsis, getLocalizedTitle } from '../utils/cinemaLogic';

interface MovieCardProps {
  movie: Movie;
  lang: Language;
  t: Translations;
  isFavorite: boolean;
  isUnlocked: boolean;
  adsEnabled: boolean;
  onOpenMovie: (movie: Movie) => void;
  onToggleFavorite: (movieId: string) => void;
}

export function MovieCard({
  movie,
  lang,
  t,
  isFavorite,
  isUnlocked,
  adsEnabled,
  onOpenMovie,
  onToggleFavorite,
}: MovieCardProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const title = getLocalizedTitle(movie, lang);
  const synopsis = getLocalizedSynopsis(movie, lang);

  return (
    <article className="group flex flex-col bg-[#111115] rounded-2xl overflow-hidden border border-white/[0.07] hover:border-red-900/60 transition-colors">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#18181f]">
        <button
          type="button"
          onClick={() => onOpenMovie(movie)}
          aria-label={`${title} — ${t.heroDetails}`}
          className="block w-full h-full text-start focus-visible:outline-red-600"
        >
          {!imgFailed ? (
            <img
              src={movie.posterUrl}
              alt={title}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1b0909] via-[#111115] to-[#070709] p-6 text-center">
              <Film className="w-10 h-10 text-red-700/70 mb-3" aria-hidden="true" />
              <span className="font-cinema text-sm text-zinc-300 line-clamp-2">{title}</span>
            </div>
          )}

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111115] via-[#111115]/60 to-transparent pointer-events-none"
          />
        </button>

        <button
          type="button"
          onClick={() => onToggleFavorite(movie.id)}
          aria-label={
            isFavorite
              ? `${t.removeFromFavorites}: ${title}`
              : `${t.addToFavorites}: ${title}`
          }
          aria-pressed={isFavorite}
          className={`absolute top-2.5 end-2.5 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center backdrop-blur-md transition-colors border ${
            isFavorite
              ? 'bg-red-700/90 border-red-500/70 text-white'
              : 'bg-black/60 border-white/15 text-zinc-200 hover:bg-black/80 hover:text-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-col flex-1 p-4 gap-2">
        <div className="flex items-center gap-2 text-xs text-zinc-400 tabular-nums">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-red-500/90" aria-hidden="true" />
            {movie.duration}
          </span>
          <span aria-hidden="true">·</span>
          <span>{movie.year}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            {isUnlocked || !adsEnabled ? (
              <>
                <Unlock className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                <span className="text-emerald-400">
                  {isUnlocked ? t.unlockedBadge : t.freeLabel}
                </span>
              </>
            ) : (
              <>
                <Lock className="w-3 h-3 text-zinc-500" aria-hidden="true" />
                <span>{t.lockedLabel}</span>
              </>
            )}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenMovie(movie)}
          className="text-start focus-visible:outline-red-600"
        >
          <h3 className="text-base font-semibold text-zinc-100 group-hover:text-red-400 transition-colors line-clamp-1">
            {title}
          </h3>
        </button>

        <p className="text-[13px] leading-relaxed text-zinc-400 line-clamp-2">
          {synopsis}
        </p>
      </div>
    </article>
  );
}
