import { useState, type FormEvent } from 'react';
import { Film, Lock, Plus, RotateCcw, Subtitles, Trash2 } from 'lucide-react';
import type { Language, Movie, NewMovieInput } from '../types';
import type { Translations } from '../i18n';
import {
  createMovieFromInput,
  getLocalizedTitle,
  hasSubtitleTrack,
  validateNewMovie,
} from '../utils/cinemaLogic';

interface AdminPanelProps {
  movies: Movie[];
  lang: Language;
  t: Translations;
  onAddMovie: (movie: Movie) => void;
  onDeleteMovie: (movieId: string) => void;
  onResetDemo: () => void;
  onLockPanel: () => void;
}

const EMPTY_FORM: NewMovieInput = {
  title: '',
  titleAr: '',
  synopsis: '',
  synopsisAr: '',
  duration: '',
  director: '',
  posterUrl: '',
  trailerUrl: '',
  fullMovieUrl: '',
  subtitleUrl: '',
};

export function AdminPanel({
  movies,
  lang,
  t,
  onAddMovie,
  onDeleteMovie,
  onResetDemo,
  onLockPanel,
}: AdminPanelProps) {
  const [form, setForm] = useState<NewMovieInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const errorText = (code?: string) => {
    if (!code) return null;
    if (code === 'url') return t.adminValidationUrl;
    if (code === 'duration') return t.adminValidationDuration;
    return t.adminValidationRequired;
  };

  const updateField = (key: keyof NewMovieInput, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (statusMessage) setStatusMessage(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateNewMovie(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    const newMovie = createMovieFromInput(form);
    onAddMovie(newMovie);
    setForm(EMPTY_FORM);
    setErrors({});
    setStatusMessage(t.adminAddedSuccess);
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-28 space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-cinema text-2xl sm:text-3xl font-bold text-white">
            {t.adminHeading}
          </h1>
          <p className="text-sm text-zinc-400">{t.adminSubtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onResetDemo}
            className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-xs font-medium text-zinc-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.adminResetDemo}</span>
          </button>

          <button
            type="button"
            onClick={onLockPanel}
            className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg bg-red-950/60 hover:bg-red-900/70 border border-red-800/40 text-xs font-medium text-red-200 transition-colors"
          >
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.pinLockBtn}</span>
          </button>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl bg-[#111115] border border-white/[0.08] p-5 sm:p-6 space-y-5"
      >
        <h2 className="text-base font-semibold text-white">{t.adminAddSection}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            id="movie-title"
            label={t.adminFieldTitle}
            required
            value={form.title}
            onChange={(v) => updateField('title', v)}
            placeholder="Silent Corridor"
            error={errorText(errors.title)}
          />
          <Field
            id="movie-title-ar"
            label={`${t.adminFieldTitleAr} (${t.adminFieldOptional})`}
            value={form.titleAr ?? ''}
            onChange={(v) => updateField('titleAr', v)}
            placeholder="الممر الصامت"
          />
          <Field
            id="movie-duration"
            label={t.adminFieldDuration}
            required
            value={form.duration}
            onChange={(v) => updateField('duration', v)}
            placeholder="12:30"
            error={errorText(errors.duration)}
          />
          <Field
            id="movie-director"
            label={`${t.adminFieldDirector} (${t.adminFieldOptional})`}
            value={form.director ?? ''}
            onChange={(v) => updateField('director', v)}
            placeholder="Director name"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextAreaField
            id="movie-synopsis"
            label={t.adminFieldSynopsis}
            required
            value={form.synopsis}
            onChange={(v) => updateField('synopsis', v)}
            placeholder="Short horror story synopsis..."
            error={errorText(errors.synopsis)}
          />
          <TextAreaField
            id="movie-synopsis-ar"
            label={`${t.adminFieldSynopsisAr} (${t.adminFieldOptional})`}
            value={form.synopsisAr ?? ''}
            onChange={(v) => updateField('synopsisAr', v)}
            placeholder="نبذة قصيرة عن الفيلم..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field
            id="movie-poster"
            label={t.adminFieldPosterUrl}
            required
            value={form.posterUrl}
            onChange={(v) => updateField('posterUrl', v)}
            placeholder="https://.../poster.jpg"
            error={errorText(errors.posterUrl)}
          />
          <Field
            id="movie-trailer"
            label={t.adminFieldTrailerUrl}
            required
            value={form.trailerUrl}
            onChange={(v) => updateField('trailerUrl', v)}
            placeholder="https://.../trailer.mp4"
            error={errorText(errors.trailerUrl)}
          />
          <Field
            id="movie-full"
            label={t.adminFieldMovieUrl}
            required
            value={form.fullMovieUrl}
            onChange={(v) => updateField('fullMovieUrl', v)}
            placeholder="https://.../full-movie.mp4"
            error={errorText(errors.fullMovieUrl)}
          />
          <Field
            id="movie-subtitle"
            label={`${t.adminFieldSubtitleUrl} (${t.adminFieldOptional})`}
            value={form.subtitleUrl ?? ''}
            onChange={(v) => updateField('subtitleUrl', v)}
            placeholder="https://.../subtitles.vtt"
            error={errorText(errors.subtitleUrl)}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          {statusMessage ? (
            <p role="status" className="text-sm text-emerald-400 font-medium">
              {statusMessage}
            </p>
          ) : (
            <span />
          )}

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-red-700 hover:bg-red-600 text-white text-sm font-semibold transition-colors"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{t.adminAddBtn}</span>
          </button>
        </div>
      </form>

      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-white">
            {t.adminCatalogSection}
          </h2>
          <span className="text-xs text-zinc-400 tabular-nums">
            {movies.length} {t.adminCountSuffix}
          </span>
        </div>

        <div className="divide-y divide-white/[0.08] rounded-2xl bg-[#111115] border border-white/[0.08] overflow-hidden">
          {movies.map((movie) => {
            const title = getLocalizedTitle(movie, lang);
            const hasCC = hasSubtitleTrack(movie);
            return (
              <div
                key={movie.id}
                className="flex items-center gap-4 p-4 hover:bg-white/[0.02] transition-colors"
              >
                <AdminPosterThumb src={movie.posterUrl} alt={title} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{title}</p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 mt-0.5 tabular-nums">
                    <span>{movie.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {movie.likesCount} {t.likesLabel}
                    </span>
                    {hasCC && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-zinc-300">
                          <Subtitles className="w-3 h-3" aria-hidden="true" />
                          CC
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {pendingDeleteId === movie.id ? (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteMovie(movie.id);
                        setPendingDeleteId(null);
                        setStatusMessage(t.adminDeletedSuccess);
                      }}
                      className="min-h-[40px] px-3 rounded-lg bg-red-700 hover:bg-red-600 text-xs font-semibold text-white transition-colors"
                    >
                      {t.adminDeleteBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPendingDeleteId(null)}
                      className="min-h-[40px] px-3 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] text-xs font-medium text-zinc-200 transition-colors"
                    >
                      {t.closeBtn}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setPendingDeleteId(movie.id)}
                    aria-label={`${t.adminDeleteBtn} ${title}`}
                    className="min-w-[44px] min-h-[44px] rounded-lg text-zinc-400 hover:text-red-400 hover:bg-red-950/40 flex items-center justify-center transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string | null;
}

function Field({ id, label, value, onChange, placeholder, required, error }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-zinc-300">
        {label}
        {required && <span className="text-red-500 ms-1">*</span>}
      </label>
      <input
        id={id}
        type="text"
        aria-invalid={Boolean(error)}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full min-h-[44px] px-3.5 rounded-xl bg-[#070709] border text-sm text-white placeholder-zinc-600 focus:outline-none ${
          error ? 'border-red-600' : 'border-white/[0.12] focus:border-red-600'
        }`}
      />
      {error && (
        <p role="alert" className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

function TextAreaField({ id, label, value, onChange, placeholder, required, error }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-zinc-300">
        {label}
        {required && <span className="text-red-500 ms-1">*</span>}
      </label>
      <textarea
        id={id}
        rows={3}
        aria-invalid={Boolean(error)}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full p-3.5 rounded-xl bg-[#070709] border text-sm text-white placeholder-zinc-600 resize-none focus:outline-none ${
          error ? 'border-red-600' : 'border-white/[0.12] focus:border-red-600'
        }`}
      />
      {error && (
        <p role="alert" className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

function AdminPosterThumb({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="w-12 h-16 rounded-lg bg-[#18181f] border border-white/[0.08] flex items-center justify-center text-red-600/80 shrink-0">
        <Film className="w-5 h-5" aria-hidden="true" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-12 h-16 rounded-lg object-cover bg-[#18181f] shrink-0"
    />
  );
}
