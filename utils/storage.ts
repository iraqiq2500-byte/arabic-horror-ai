import { SEED_MOVIES } from '../data/seedMovies';
import type { ContactReport, Language, Movie, WebAdSettings } from '../types';
import { DEFAULT_WEB_AD_SETTINGS } from './cinemaLogic';

const KEYS = {
  movies: 'ahc_movies_v1',
  favorites: 'ahc_favorites_v1',
  unlocked: 'ahc_unlocked_v1',
  liked: 'ahc_liked_v1',
  webAds: 'ahc_web_ads_v1',
  language: 'ahc_lang_v1',
  notifications: 'ahc_notifications_v1',
  reports: 'ahc_reports_v1',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadMovies(): Movie[] {
  const stored = readJson<Movie[] | null>(KEYS.movies, null);
  if (!stored || !Array.isArray(stored) || stored.length === 0) {
    return SEED_MOVIES;
  }
  return stored;
}

export function saveMovies(movies: Movie[]): void {
  writeJson(KEYS.movies, movies);
}

export function loadFavoriteIds(): string[] {
  return readJson<string[]>(KEYS.favorites, []);
}

export function saveFavoriteIds(ids: string[]): void {
  writeJson(KEYS.favorites, ids);
}

export function loadUnlockedIds(): string[] {
  return readJson<string[]>(KEYS.unlocked, []);
}

export function saveUnlockedIds(ids: string[]): void {
  writeJson(KEYS.unlocked, ids);
}

export function loadLikedIds(): string[] {
  return readJson<string[]>(KEYS.liked, []);
}

export function saveLikedIds(ids: string[]): void {
  writeJson(KEYS.liked, ids);
}

export function loadWebAdSettings(): WebAdSettings {
  const stored = readJson<Partial<WebAdSettings> | null>(KEYS.webAds, null);
  if (!stored || typeof stored !== 'object') {
    return DEFAULT_WEB_AD_SETTINGS;
  }
  return {
    enabled: typeof stored.enabled === 'boolean' ? stored.enabled : true,
    adMode: stored.adMode === 'script' ? 'script' : 'vast',
    vastTagUrl: typeof stored.vastTagUrl === 'string' ? stored.vastTagUrl : '',
    adScriptCode: typeof stored.adScriptCode === 'string' ? stored.adScriptCode : '',
    bannerEnabled: Boolean(stored.bannerEnabled),
    bannerPlacement: stored.bannerPlacement === 'top' ? 'top' : 'bottom',
    bannerAdCode: typeof stored.bannerAdCode === 'string' ? stored.bannerAdCode : '',
    updatedAt: typeof stored.updatedAt === 'number' ? stored.updatedAt : 0,
  };
}

export function saveWebAdSettings(settings: WebAdSettings): void {
  writeJson(KEYS.webAds, settings);
}

export function loadLanguage(): Language {
  const stored = readJson<string | null>(KEYS.language, null);
  return stored === 'ar' ? 'ar' : 'en';
}

export function saveLanguage(lang: Language): void {
  writeJson(KEYS.language, lang);
}

export function loadNotificationsEnabled(): boolean {
  return readJson<boolean>(KEYS.notifications, false);
}

export function saveNotificationsEnabled(enabled: boolean): void {
  writeJson(KEYS.notifications, enabled);
}

export function loadContactReports(): ContactReport[] {
  return readJson<ContactReport[]>(KEYS.reports, []);
}

export function saveContactReports(reports: ContactReport[]): void {
  writeJson(KEYS.reports, reports);
}
