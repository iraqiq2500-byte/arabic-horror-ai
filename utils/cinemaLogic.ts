import type {
  Language,
  Movie,
  MovieValidationResult,
  NewMovieInput,
  SubtitleCue,
  WebAdSettings,
} from '../types';

export const ADMIN_PASSCODE = 'navas19002';

export const DEFAULT_WEB_AD_SETTINGS: WebAdSettings = {
  enabled: true,
  adMode: 'vast',
  vastTagUrl: '',
  adScriptCode: '',
  bannerEnabled: false,
  bannerPlacement: 'bottom',
  bannerAdCode: '',
  updatedAt: 0,
};

export const REWARDED_AD_DURATION_SECONDS = 30;
export const CONTROLS_AUTO_HIDE_MS = 3000;

export function verifyAdminPasscode(input: string): boolean {
  return input.trim() === ADMIN_PASSCODE;
}

export function getLocalizedTitle(movie: Movie, lang: Language): string {
  if (lang === 'ar' && movie.titleAr && movie.titleAr.trim().length > 0) {
    return movie.titleAr;
  }
  return movie.title;
}

export function getLocalizedSynopsis(movie: Movie, lang: Language): string {
  if (lang === 'ar' && movie.synopsisAr && movie.synopsisAr.trim().length > 0) {
    return movie.synopsisAr;
  }
  return movie.synopsis;
}

export function toggleIdInList(list: string[], id: string): string[] {
  if (list.includes(id)) {
    return list.filter((item) => item !== id);
  }
  return [...list, id];
}

export function addUniqueId(list: string[], id: string): string[] {
  if (list.includes(id)) return list;
  return [...list, id];
}

export function computeLikeUpdate(
  movies: Movie[],
  likedIds: string[],
  movieId: string
): { movies: Movie[]; likedIds: string[]; isNowLiked: boolean } {
  const alreadyLiked = likedIds.includes(movieId);
  const nextLikedIds = alreadyLiked
    ? likedIds.filter((id) => id !== movieId)
    : [...likedIds, movieId];

  const nextMovies = movies.map((movie) => {
    if (movie.id !== movieId) return movie;
    const delta = alreadyLiked ? -1 : 1;
    return {
      ...movie,
      likesCount: Math.max(0, movie.likesCount + delta),
    };
  });

  return {
    movies: nextMovies,
    likedIds: nextLikedIds,
    isNowLiked: !alreadyLiked,
  };
}

export function parseDurationToSeconds(duration: string): number {
  const trimmed = duration.trim();
  const match = /^(\d{1,3}):([0-5]\d)$/.exec(trimmed);
  if (!match) return 0;
  return Number(match[1]) * 60 + Number(match[2]);
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function isValidHttpUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isValidMediaUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  if (
    trimmed.startsWith('data:text/vtt') ||
    trimmed.startsWith('data:text/plain') ||
    trimmed.startsWith('data:application/x-subrip')
  ) {
    return true;
  }
  return isValidHttpUrl(trimmed);
}

export function validateNewMovie(input: NewMovieInput): MovieValidationResult {
  const errors: Record<string, string> = {};

  if (!input.title.trim()) errors.title = 'required';
  if (!input.synopsis.trim()) errors.synopsis = 'required';
  if (!input.duration.trim()) {
    errors.duration = 'required';
  } else if (parseDurationToSeconds(input.duration) <= 0) {
    errors.duration = 'duration';
  }
  if (!input.posterUrl.trim()) {
    errors.posterUrl = 'required';
  } else if (!isValidMediaUrl(input.posterUrl)) {
    errors.posterUrl = 'url';
  }
  if (!input.trailerUrl.trim()) {
    errors.trailerUrl = 'required';
  } else if (!isValidMediaUrl(input.trailerUrl)) {
    errors.trailerUrl = 'url';
  }
  if (!input.fullMovieUrl.trim()) {
    errors.fullMovieUrl = 'required';
  } else if (!isValidMediaUrl(input.fullMovieUrl)) {
    errors.fullMovieUrl = 'url';
  }
  if (input.subtitleUrl && input.subtitleUrl.trim().length > 0) {
    if (!isValidMediaUrl(input.subtitleUrl)) {
      errors.subtitleUrl = 'url';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createMovieFromInput(input: NewMovieInput): Movie {
  const id = `film-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const durationSeconds = parseDurationToSeconds(input.duration);
  return {
    id,
    title: input.title.trim(),
    titleAr: input.titleAr?.trim() || undefined,
    synopsis: input.synopsis.trim(),
    synopsisAr: input.synopsisAr?.trim() || undefined,
    duration: input.duration.trim(),
    durationSeconds,
    year: input.year && input.year > 1900 ? input.year : 2026,
    director: input.director?.trim() || 'Independent Creator',
    posterUrl: input.posterUrl.trim(),
    trailerUrl: input.trailerUrl.trim(),
    fullMovieUrl: input.fullMovieUrl.trim(),
    subtitleUrl: input.subtitleUrl?.trim() || undefined,
    likesCount: 0,
    createdAt: Date.now(),
  };
}

export function validateWebAdSettings(
  settings: Pick<
    WebAdSettings,
    'adMode' | 'vastTagUrl' | 'adScriptCode' | 'bannerEnabled' | 'bannerAdCode'
  >
): { valid: boolean; vastUrlError?: boolean } {
  const vastTrimmed = settings.vastTagUrl.trim();
  const vastUrlError =
    vastTrimmed.length > 0 && !isValidHttpUrl(vastTrimmed);

  return {
    valid: !vastUrlError,
    vastUrlError,
  };
}

export function shouldShowRewardedAd(
  settings: Pick<WebAdSettings, 'enabled'>,
  isUnlocked: boolean
): boolean {
  return settings.enabled && !isUnlocked;
}

function unwrapCdata(raw: string): string {
  return raw.replace(/^\s*<!\[CDATA\[/, '').replace(/\]\]>\s*$/, '').trim();
}

export function extractVastMedia(xmlText: string): {
  mediaUrl: string | null;
  clickThroughUrl: string | null;
} {
  if (!xmlText || !xmlText.trim()) {
    return { mediaUrl: null, clickThroughUrl: null };
  }

  const mediaMatches = Array.from(
    xmlText.matchAll(/<MediaFile\b([^>]*)>([\s\S]*?)<\/MediaFile>/gi)
  );
  let chosenMedia: string | null = null;

  for (const match of mediaMatches) {
    const attrs = match[1] ?? '';
    const candidate = unwrapCdata(match[2] ?? '');
    if (!isValidHttpUrl(candidate)) continue;
    if (/video\/mp4|video\/webm/i.test(attrs) || /\.(mp4|webm)(\?|$)/i.test(candidate)) {
      chosenMedia = candidate;
      break;
    }
    if (!chosenMedia) {
      chosenMedia = candidate;
    }
  }

  const clickMatch = /<ClickThrough\b[^>]*>([\s\S]*?)<\/ClickThrough>/i.exec(xmlText);
  const rawClick = clickMatch ? unwrapCdata(clickMatch[1] ?? '') : '';
  const clickThroughUrl = isValidHttpUrl(rawClick) ? rawClick : null;

  return {
    mediaUrl: chosenMedia,
    clickThroughUrl,
  };
}

export function buildSandboxedAdSrcDoc(adCode: string): string {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    background: #0b0b0f;
    color: #f4f4f5;
    font-family: system-ui, -apple-system, sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  img, iframe, video {
    max-width: 100%;
    max-height: 100%;
    border: 0;
  }
</style>
</head>
<body>${adCode}</body>
</html>`;
}

export function filterMovies(
  movies: Movie[],
  query: string,
  favoritesOnly: boolean,
  favoriteIds: string[]
): Movie[] {
  const normalized = query.trim().toLowerCase();
  return movies.filter((movie) => {
    if (favoritesOnly && !favoriteIds.includes(movie.id)) return false;
    if (!normalized) return true;
    return (
      movie.title.toLowerCase().includes(normalized) ||
      (movie.titleAr ?? '').toLowerCase().includes(normalized) ||
      movie.synopsis.toLowerCase().includes(normalized) ||
      (movie.synopsisAr ?? '').toLowerCase().includes(normalized) ||
      movie.director.toLowerCase().includes(normalized)
    );
  });
}

function parseTimestamp(raw: string): number {
  const cleaned = raw.trim().replace(',', '.');
  const parts = cleaned.split(':').map(Number);
  if (parts.some((n) => !Number.isFinite(n))) return 0;
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return 0;
}

export function parseSubtitles(raw: string): SubtitleCue[] {
  const normalized = raw.replace(/\r\n/g, '\n').replace(/^WEBVTT[^\n]*\n?/, '').trim();
  if (!normalized) return [];
  const blocks = normalized.split(/\n{2,}/);
  const cues: SubtitleCue[] = [];

  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    const arrowIndex = lines.findIndex((line) => line.includes('-->'));
    if (arrowIndex === -1) continue;
    const [startRaw, endPart] = lines[arrowIndex].split('-->');
    const endRaw = endPart.trim().split(/\s+/)[0];
    const start = parseTimestamp(startRaw);
    const end = parseTimestamp(endRaw);
    const text = lines.slice(arrowIndex + 1).join('\n').trim();
    if (text && end > start) {
      cues.push({ start, end, text });
    }
  }

  return cues;
}

export function findActiveCue(cues: SubtitleCue[], currentTime: number): string | null {
  const cue = cues.find((c) => currentTime >= c.start && currentTime <= c.end);
  return cue ? cue.text : null;
}

export function decodeDataVttUrl(subtitleUrl: string): string | null {
  if (
    !subtitleUrl.startsWith('data:text/vtt') &&
    !subtitleUrl.startsWith('data:text/plain') &&
    !subtitleUrl.startsWith('data:application/x-subrip')
  ) {
    return null;
  }
  const commaIdx = subtitleUrl.indexOf(',');
  if (commaIdx === -1) return null;
  const header = subtitleUrl.slice(0, commaIdx);
  const payload = subtitleUrl.slice(commaIdx + 1);
  if (header.includes(';base64')) {
    try {
      return atob(payload);
    } catch {
      return null;
    }
  }
  try {
    return decodeURIComponent(payload);
  } catch {
    return payload;
  }
}

export function hasSubtitleTrack(movie: Movie): boolean {
  return Boolean(movie.subtitleUrl && movie.subtitleUrl.trim().length > 0);
}
