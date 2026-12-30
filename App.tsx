import { useCallback, useEffect, useMemo, useState } from 'react';
import { Clock, Heart, Play, Search, X } from 'lucide-react';
import { SEED_MOVIES } from './data/seedMovies';
import { translations } from './i18n';
import type { ContactReport, Language, Movie, PlaybackMode, TabId, WebAdSettings } from './types';
import {
  addUniqueId,
  computeLikeUpdate,
  filterMovies,
  getLocalizedSynopsis,
  getLocalizedTitle,
  shouldShowRewardedAd,
  toggleIdInList,
} from './utils/cinemaLogic';
import {
  loadContactReports,
  loadFavoriteIds,
  loadLanguage,
  loadLikedIds,
  loadMovies,
  loadNotificationsEnabled,
  loadUnlockedIds,
  loadWebAdSettings,
  saveContactReports,
  saveFavoriteIds,
  saveLanguage,
  saveLikedIds,
  saveMovies,
  saveNotificationsEnabled,
  saveUnlockedIds,
  saveWebAdSettings,
} from './utils/storage';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import { BannerAdSlot } from './components/BannerAdSlot';
import { MovieCard } from './components/MovieCard';
import { MovieDetail } from './components/MovieDetail';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { RewardedAdModal } from './components/RewardedAdModal';
import { PinGate } from './components/PinGate';
import { AdminPanel } from './components/AdminPanel';
import { AdsPanel } from './components/AdsPanel';
import { SettingsPanel } from './components/SettingsPanel';
import { OfflineBanner } from './components/OfflineBanner';

interface ActivePlayerState {
  movie: Movie;
  mode: PlaybackMode;
}

export default function App() {
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [movies, setMovies] = useState<Movie[]>(() => loadMovies());
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => loadFavoriteIds());
  const [unlockedIds, setUnlockedIds] = useState<string[]>(() => loadUnlockedIds());
  const [likedIds, setLikedIds] = useState<string[]>(() => loadLikedIds());
  const [webAdSettings, setWebAdSettings] = useState<WebAdSettings>(() => loadWebAdSettings());
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(() =>
    loadNotificationsEnabled()
  );
  const [reports, setReports] = useState<ContactReport[]>(() => loadContactReports());

  const [selectedMovieId, setSelectedMovieId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activePlayer, setActivePlayer] = useState<ActivePlayerState | null>(null);
  const [adMovie, setAdMovie] = useState<Movie | null>(null);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [isOffline, setIsOffline] = useState(() =>
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  );
  const [stillOffline, setStillOffline] = useState(false);

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    saveLanguage(lang);
  }, [lang]);

  useEffect(() => {
    saveMovies(movies);
  }, [movies]);

  useEffect(() => {
    saveFavoriteIds(favoriteIds);
  }, [favoriteIds]);

  useEffect(() => {
    saveUnlockedIds(unlockedIds);
  }, [unlockedIds]);

  useEffect(() => {
    saveLikedIds(likedIds);
  }, [likedIds]);

  useEffect(() => {
    saveWebAdSettings(webAdSettings);
  }, [webAdSettings]);

  useEffect(() => {
    saveNotificationsEnabled(notificationsEnabled);
  }, [notificationsEnabled]);

  useEffect(() => {
    saveContactReports(reports);
  }, [reports]);

  useEffect(() => {
    const handleOnline = () => {
      setIsOffline(false);
      setStillOffline(false);
    };
    const handleOffline = () => {
      setIsOffline(true);
      setStillOffline(false);
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const handleToggleFavorite = useCallback((movieId: string) => {
    setFavoriteIds((prev) => toggleIdInList(prev, movieId));
  }, []);

  const handleToggleLike = useCallback(
    (movieId: string) => {
      const result = computeLikeUpdate(movies, likedIds, movieId);
      setMovies(result.movies);
      setLikedIds(result.likedIds);
    },
    [movies, likedIds]
  );

  const handleSelectTab = (tab: TabId) => {
    setSelectedMovieId(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenMovie = (movie: Movie) => {
    setSelectedMovieId(movie.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWatchTrailer = (movie: Movie) => {
    setActivePlayer({ movie, mode: 'trailer' });
  };

  const handleWatchFullMovie = (movie: Movie) => {
    const isUnlocked = unlockedIds.includes(movie.id);
    if (shouldShowRewardedAd(webAdSettings, isUnlocked)) {
      setAdMovie(movie);
    } else {
      setActivePlayer({ movie, mode: 'movie' });
    }
  };

  const handleRewardedAdComplete = useCallback(() => {
    if (!adMovie) return;
    const targetMovie = adMovie;
    setUnlockedIds((prev) => addUniqueId(prev, targetMovie.id));
    setAdMovie(null);
    setActivePlayer({ movie: targetMovie, mode: 'movie' });
    showToast(t.movieUnlockedToast);
  }, [adMovie, showToast, t.movieUnlockedToast]);

  const handleAddMovie = (movie: Movie) => {
    setMovies((prev) => [movie, ...prev]);
  };

  const handleDeleteMovie = (movieId: string) => {
    setMovies((prev) => prev.filter((m) => m.id !== movieId));
    setFavoriteIds((prev) => prev.filter((id) => id !== movieId));
    setUnlockedIds((prev) => prev.filter((id) => id !== movieId));
    setLikedIds((prev) => prev.filter((id) => id !== movieId));
    if (selectedMovieId === movieId) setSelectedMovieId(null);
    if (activePlayer?.movie.id === movieId) setActivePlayer(null);
    if (adMovie?.id === movieId) setAdMovie(null);
  };

  const handleResetDemo = () => {
    const seedIds = new Set(SEED_MOVIES.map((m) => m.id));
    setMovies(SEED_MOVIES);
    setFavoriteIds((prev) => prev.filter((id) => seedIds.has(id)));
    setUnlockedIds((prev) => prev.filter((id) => seedIds.has(id)));
    setLikedIds([]);
    if (selectedMovieId && !seedIds.has(selectedMovieId)) {
      setSelectedMovieId(null);
    }
  };

  const handleRetryConnection = () => {
    if (navigator.onLine) {
      setIsOffline(false);
      setStillOffline(false);
    } else {
      setStillOffline(true);
    }
  };

  const selectedMovie = useMemo(
    () => movies.find((m) => m.id === selectedMovieId) ?? null,
    [movies, selectedMovieId]
  );

  const featuredMovie = movies[0] ?? null;

  const filteredHomeMovies = useMemo(
    () => filterMovies(movies, searchQuery, false, favoriteIds),
    [movies, searchQuery, favoriteIds]
  );

  const favoriteMovies = useMemo(
    () => filterMovies(movies, '', true, favoriteIds),
    [movies, favoriteIds]
  );

  const showBannerSlot =
    webAdSettings.enabled &&
    webAdSettings.bannerEnabled &&
    webAdSettings.bannerAdCode.trim().length > 0;
  const bottomBannerVisible = showBannerSlot && webAdSettings.bannerPlacement === 'bottom';
  const mainBottomPad = bottomBannerVisible ? 'pb-48' : 'pb-28';

  return (
    <div className="min-h-dvh bg-[#070709] text-[#f4f4f5] flex flex-col">
      <TopBar
        lang={lang}
        t={t}
        onToggleLanguage={toggleLanguage}
        onGoHome={() => handleSelectTab('home')}
      />

      {showBannerSlot && webAdSettings.bannerPlacement === 'top' && (
        <BannerAdSlot
          adCode={webAdSettings.bannerAdCode}
          placement="top"
          t={t}
        />
      )}

      <main className={`flex-1 w-full ${mainBottomPad}`}>
        {selectedMovie ? (
          <MovieDetail
            movie={selectedMovie}
            lang={lang}
            t={t}
            isFavorite={favoriteIds.includes(selectedMovie.id)}
            isLiked={likedIds.includes(selectedMovie.id)}
            isUnlocked={unlockedIds.includes(selectedMovie.id)}
            adsEnabled={webAdSettings.enabled}
            onBack={() => setSelectedMovieId(null)}
            onToggleFavorite={handleToggleFavorite}
            onToggleLike={handleToggleLike}
            onWatchTrailer={handleWatchTrailer}
            onWatchFullMovie={handleWatchFullMovie}
          />
        ) : activeTab === 'home' ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 space-y-8">
            {/* Featured Horror Hero */}
            {featuredMovie && !searchQuery.trim() && (
              <section className="relative rounded-3xl overflow-hidden bg-[#111115] border border-white/[0.08] grid grid-cols-1 md:grid-cols-[1.25fr_1fr] items-stretch md:h-[400px] lg:h-[420px]">
                <div className="relative z-10 p-6 sm:p-8 lg:p-10 flex flex-col justify-center gap-4">
                  <div className="flex items-center gap-2 text-xs text-zinc-300 tabular-nums">
                    <span className="text-red-400 font-semibold">{t.heroLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-red-500" aria-hidden="true" />
                      {featuredMovie.duration}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredMovie.year}</span>
                  </div>

                  <h1 className="font-cinema text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight [text-wrap:balance]">
                    {getLocalizedTitle(featuredMovie, lang)}
                  </h1>

                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl line-clamp-3">
                    {getLocalizedSynopsis(featuredMovie, lang)}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => handleWatchTrailer(featuredMovie)}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-red-700 hover:bg-red-600 text-sm font-semibold text-white transition-colors"
                    >
                      <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                      <span>{t.heroPlayTrailer}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenMovie(featuredMovie)}
                      className="inline-flex items-center justify-center min-h-[46px] px-5 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] text-sm font-semibold text-white transition-colors"
                    >
                      {t.heroDetails}
                    </button>
                  </div>
                </div>

                <div className="relative h-60 md:h-full overflow-hidden">
                  <img
                    src={featuredMovie.posterUrl}
                    alt={getLocalizedTitle(featuredMovie, lang)}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-[center_28%]"
                  />
                  <div
                    aria-hidden="true"
                    className={`hidden md:block absolute inset-0 ${
                      lang === 'ar'
                        ? 'bg-gradient-to-l from-[#111115] via-[#111115]/30 to-transparent'
                        : 'bg-gradient-to-r from-[#111115] via-[#111115]/30 to-transparent'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="md:hidden absolute inset-0 bg-gradient-to-t from-[#111115] via-transparent to-transparent"
                  />
                </div>
              </section>
            )}

            {/* Collection Header & Search */}
            <section className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-baseline gap-2.5">
                  <h2 className="font-cinema text-xl sm:text-2xl font-bold text-white">
                    {t.allFilms}
                  </h2>
                  <span className="text-xs text-zinc-400 tabular-nums">
                    {filteredHomeMovies.length} {t.filmsCount}
                  </span>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search
                    className="w-4 h-4 text-zinc-500 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    aria-label={t.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full min-h-[42px] ps-10 pe-9 rounded-xl bg-[#111115] border border-white/[0.1] text-sm text-white placeholder-zinc-500 focus:border-red-600 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={t.clearSearch}
                      className="absolute end-1 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-zinc-400 hover:text-white"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {filteredHomeMovies.length === 0 ? (
                <div className="rounded-2xl bg-[#111115] border border-white/[0.08] py-14 px-6 text-center space-y-3">
                  <p className="text-sm text-zinc-400">{t.noSearchResults}</p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="min-h-[40px] px-4 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] text-xs font-semibold text-white transition-colors"
                  >
                    {t.clearSearch}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                  {filteredHomeMovies.map((movie) => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      lang={lang}
                      t={t}
                      isFavorite={favoriteIds.includes(movie.id)}
                      isUnlocked={unlockedIds.includes(movie.id)}
                      adsEnabled={webAdSettings.enabled}
                      onOpenMovie={handleOpenMovie}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        ) : activeTab === 'favorites' ? (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
            <div className="flex items-baseline gap-2.5">
              <h1 className="font-cinema text-2xl sm:text-3xl font-bold text-white">
                {t.favoritesTitle}
              </h1>
              <span className="text-xs text-zinc-400 tabular-nums">
                {favoriteMovies.length} {t.filmsCount}
              </span>
            </div>

            {favoriteMovies.length === 0 ? (
              <div className="rounded-2xl bg-[#111115] border border-white/[0.08] py-16 px-6 text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-red-950/50 border border-red-900/40 text-red-500 flex items-center justify-center mx-auto">
                  <Heart className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h2 className="text-base font-semibold text-white">
                    {t.favoritesEmptyTitle}
                  </h2>
                  <p className="text-sm text-zinc-400 max-w-md mx-auto">
                    {t.favoritesEmptyDesc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectTab('home')}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-red-700 hover:bg-red-600 text-sm font-semibold text-white transition-colors"
                >
                  {t.browseFilms}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {favoriteMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    lang={lang}
                    t={t}
                    isFavorite={true}
                    isUnlocked={unlockedIds.includes(movie.id)}
                    adsEnabled={webAdSettings.enabled}
                    onOpenMovie={handleOpenMovie}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            )}
          </section>
        ) : activeTab === 'admin' ? (
          adminUnlocked ? (
            <AdminPanel
              movies={movies}
              lang={lang}
              t={t}
              onAddMovie={handleAddMovie}
              onDeleteMovie={handleDeleteMovie}
              onResetDemo={handleResetDemo}
              onLockPanel={() => setAdminUnlocked(false)}
            />
          ) : (
            <PinGate
              title={t.pinTitleAdmin}
              t={t}
              onUnlock={() => setAdminUnlocked(true)}
            />
          )
        ) : activeTab === 'ads' ? (
          adminUnlocked ? (
            <AdsPanel
              settings={webAdSettings}
              lang={lang}
              t={t}
              onSaveSettings={(next) => setWebAdSettings(next)}
              onLockPanel={() => setAdminUnlocked(false)}
            />
          ) : (
            <PinGate
              title={t.pinTitleAds}
              t={t}
              onUnlock={() => setAdminUnlocked(true)}
            />
          )
        ) : (
          <SettingsPanel
            lang={lang}
            t={t}
            notificationsEnabled={notificationsEnabled}
            onToggleLanguage={toggleLanguage}
            onToggleNotifications={() => setNotificationsEnabled((prev) => !prev)}
            onSubmitReport={(report) => setReports((prev) => [report, ...prev])}
          />
        )}
      </main>

      {bottomBannerVisible && (
        <BannerAdSlot
          adCode={webAdSettings.bannerAdCode}
          placement="bottom"
          t={t}
        />
      )}

      <BottomNav
        activeTab={activeTab}
        favoritesCount={favoriteIds.length}
        t={t}
        onSelectTab={handleSelectTab}
      />

      {adMovie && (
        <RewardedAdModal
          movie={adMovie}
          webAdSettings={webAdSettings}
          lang={lang}
          t={t}
          onComplete={handleRewardedAdComplete}
          onCancel={() => setAdMovie(null)}
        />
      )}

      {activePlayer && (
        <VideoPlayerModal
          movie={activePlayer.movie}
          mode={activePlayer.mode}
          lang={lang}
          t={t}
          onClose={() => setActivePlayer(null)}
        />
      )}

      {isOffline && (
        <OfflineBanner
          t={t}
          stillOffline={stillOffline}
          onRetry={handleRetryConnection}
        />
      )}

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-16 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-xl bg-[#18181f] border border-red-800/50 text-xs sm:text-sm font-medium text-white shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
