export type Language = 'en' | 'ar';

export type TabId = 'home' | 'favorites' | 'admin' | 'ads' | 'settings';

export type PlaybackMode = 'trailer' | 'movie';

export type WebAdMode = 'vast' | 'script';

export type BannerPlacement = 'top' | 'bottom';

export interface Movie {
  id: string;
  title: string;
  titleAr?: string;
  synopsis: string;
  synopsisAr?: string;
  duration: string; // e.g., "14:20"
  durationSeconds: number;
  year: number;
  director: string;
  posterUrl: string;
  trailerUrl: string;
  fullMovieUrl: string;
  subtitleUrl?: string;
  likesCount: number;
  createdAt: number;
}

export interface WebAdSettings {
  enabled: boolean;
  adMode: WebAdMode;
  vastTagUrl: string;
  adScriptCode: string;
  bannerEnabled: boolean;
  bannerPlacement: BannerPlacement;
  bannerAdCode: string;
  updatedAt: number;
}

export interface ContactReport {
  id: string;
  email: string;
  category: 'bug' | 'playback' | 'content' | 'general';
  message: string;
  createdAt: number;
}

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
}

export interface NewMovieInput {
  title: string;
  titleAr?: string;
  synopsis: string;
  synopsisAr?: string;
  duration: string;
  director?: string;
  year?: number;
  posterUrl: string;
  trailerUrl: string;
  fullMovieUrl: string;
  subtitleUrl?: string;
}

export interface MovieValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}
