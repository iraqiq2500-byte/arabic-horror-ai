import { useState, type FormEvent } from 'react';
import { Code2, Lock, RotateCcw, Save, Tv } from 'lucide-react';
import type { BannerPlacement, Language, WebAdMode, WebAdSettings } from '../types';
import type { Translations } from '../i18n';
import { DEFAULT_WEB_AD_SETTINGS, validateWebAdSettings } from '../utils/cinemaLogic';

interface AdsPanelProps {
  settings: WebAdSettings;
  lang: Language;
  t: Translations;
  onSaveSettings: (next: WebAdSettings) => void;
  onLockPanel: () => void;
}

export function AdsPanel({ settings, lang, t, onSaveSettings, onLockPanel }: AdsPanelProps) {
  const [enabled, setEnabled] = useState(settings.enabled);
  const [adMode, setAdMode] = useState<WebAdMode>(settings.adMode);
  const [vastTagUrl, setVastTagUrl] = useState(settings.vastTagUrl);
  const [adScriptCode, setAdScriptCode] = useState(settings.adScriptCode);
  const [bannerEnabled, setBannerEnabled] = useState(settings.bannerEnabled);
  const [bannerPlacement, setBannerPlacement] = useState<BannerPlacement>(settings.bannerPlacement);
  const [bannerAdCode, setBannerAdCode] = useState(settings.bannerAdCode);
  const [vastUrlError, setVastUrlError] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateWebAdSettings({
      adMode,
      vastTagUrl,
      adScriptCode,
      bannerEnabled,
      bannerAdCode,
    });
    setVastUrlError(Boolean(result.vastUrlError));
    if (!result.valid) {
      setSavedNotice(false);
      return;
    }
    onSaveSettings({
      enabled,
      adMode,
      vastTagUrl: vastTagUrl.trim(),
      adScriptCode: adScriptCode.trim(),
      bannerEnabled,
      bannerPlacement,
      bannerAdCode: bannerAdCode.trim(),
      updatedAt: Date.now(),
    });
    setSavedNotice(true);
  };

  const handleReset = () => {
    setEnabled(DEFAULT_WEB_AD_SETTINGS.enabled);
    setAdMode(DEFAULT_WEB_AD_SETTINGS.adMode);
    setVastTagUrl('');
    setAdScriptCode('');
    setBannerEnabled(false);
    setBannerPlacement('bottom');
    setBannerAdCode('');
    setVastUrlError(false);
    setSavedNotice(false);
  };

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-28 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-cinema text-2xl sm:text-3xl font-bold text-white">
            {t.adsHeading}
          </h1>
          <p className="text-sm text-zinc-400">{t.adsSubtitle}</p>
        </div>

        <button
          type="button"
          onClick={onLockPanel}
          className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-lg bg-red-950/60 hover:bg-red-900/70 border border-red-800/40 text-xs font-medium text-red-200 transition-colors"
        >
          <Lock className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{t.pinLockBtn}</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Master Enable / Disable Ads Switch */}
        <div className="rounded-2xl bg-[#111115] border border-white/[0.08] p-5 flex items-center justify-between gap-4">
          <div className="space-y-0.5 min-w-0">
            <p className="text-sm font-semibold text-white">
              {t.adsEnableLabel}
              <span
                className={`ms-2 text-xs font-normal ${
                  enabled ? 'text-emerald-400' : 'text-zinc-500'
                }`}
              >
                · {enabled ? t.adsEnabledStatus : t.adsDisabledStatus}
              </span>
            </p>
            <p className="text-xs text-zinc-400 leading-relaxed">{t.adsEnableDesc}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            aria-label={t.adsEnableLabel}
            onClick={() => {
              setEnabled((prev) => !prev);
              setSavedNotice(false);
            }}
            className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${
              enabled ? 'bg-red-700' : 'bg-zinc-700'
            }`}
          >
            <span
              className={`absolute top-1 start-1 w-5 h-5 rounded-full bg-white transition-transform ${
                enabled
                  ? lang === 'ar'
                    ? '-translate-x-5'
                    : 'translate-x-5'
                  : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* 30s Unlock Video Ad Settings (VAST URL or HTML/JS Script) */}
        <div className="rounded-2xl bg-[#111115] border border-white/[0.08] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-white">{t.adsVideoSection}</h2>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#070709] border border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setAdMode('vast');
                  setSavedNotice(false);
                }}
                aria-pressed={adMode === 'vast'}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  adMode === 'vast'
                    ? 'bg-red-700 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Tv className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.adsModeVast}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAdMode('script');
                  setSavedNotice(false);
                }}
                aria-pressed={adMode === 'script'}
                className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  adMode === 'script'
                    ? 'bg-red-700 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.adsModeScript}</span>
              </button>
            </div>
          </div>

          {adMode === 'vast' ? (
            <div className="space-y-1.5">
              <label htmlFor="web-vast-url" className="block text-xs font-medium text-zinc-300">
                {t.adsVastUrlField}
              </label>
              <input
                id="web-vast-url"
                type="url"
                dir="ltr"
                aria-invalid={vastUrlError}
                value={vastTagUrl}
                onChange={(e) => {
                  setVastTagUrl(e.target.value);
                  if (vastUrlError) setVastUrlError(false);
                  if (savedNotice) setSavedNotice(false);
                }}
                placeholder={t.adsVastUrlPlaceholder}
                className={`w-full min-h-[46px] px-4 rounded-xl bg-[#070709] border text-sm text-white font-mono placeholder-zinc-600 focus:outline-none ${
                  vastUrlError ? 'border-red-600' : 'border-white/[0.12] focus:border-red-600'
                }`}
              />
              {vastUrlError ? (
                <p role="alert" className="text-xs text-red-400">
                  {t.adsInvalidVastUrl}
                </p>
              ) : (
                <p className="text-xs text-zinc-500 leading-relaxed">{t.adsVastHint}</p>
              )}
            </div>
          ) : (
            <div className="space-y-1.5">
              <label htmlFor="web-ad-script" className="block text-xs font-medium text-zinc-300">
                {t.adsScriptCodeField}
              </label>
              <textarea
                id="web-ad-script"
                rows={5}
                dir="ltr"
                value={adScriptCode}
                onChange={(e) => {
                  setAdScriptCode(e.target.value);
                  if (savedNotice) setSavedNotice(false);
                }}
                placeholder={t.adsScriptCodePlaceholder}
                className="w-full p-3.5 rounded-xl bg-[#070709] border border-white/[0.12] text-xs text-white font-mono placeholder-zinc-600 resize-y focus:border-red-600 focus:outline-none"
              />
              <p className="text-xs text-zinc-500 leading-relaxed">{t.adsScriptHint}</p>
            </div>
          )}
        </div>

        {/* Optional Banner Ad Code Section */}
        <div className="rounded-2xl bg-[#111115] border border-white/[0.08] p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div className="space-y-0.5 min-w-0">
              <h2 className="text-base font-semibold text-white">{t.adsBannerSection}</h2>
              <p className="text-xs text-zinc-400">{t.adsBannerToggleDesc}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={bannerEnabled}
              aria-label={t.adsBannerToggleLabel}
              onClick={() => {
                setBannerEnabled((prev) => !prev);
                setSavedNotice(false);
              }}
              className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${
                bannerEnabled ? 'bg-red-700' : 'bg-zinc-700'
              }`}
            >
              <span
                className={`absolute top-1 start-1 w-5 h-5 rounded-full bg-white transition-transform ${
                  bannerEnabled
                    ? lang === 'ar'
                      ? '-translate-x-5'
                      : 'translate-x-5'
                    : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="banner-placement" className="block text-xs font-medium text-zinc-300">
              {t.adsBannerPlacementLabel}
            </label>
            <select
              id="banner-placement"
              value={bannerPlacement}
              onChange={(e) => {
                setBannerPlacement(e.target.value as BannerPlacement);
                setSavedNotice(false);
              }}
              className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#070709] border border-white/[0.12] text-sm text-white focus:border-red-600 focus:outline-none"
            >
              <option value="top">{t.adsBannerTop}</option>
              <option value="bottom">{t.adsBannerBottom}</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="banner-ad-code" className="block text-xs font-medium text-zinc-300">
              {t.adsBannerCodeField}
            </label>
            <textarea
              id="banner-ad-code"
              rows={4}
              dir="ltr"
              value={bannerAdCode}
              onChange={(e) => {
                setBannerAdCode(e.target.value);
                if (savedNotice) setSavedNotice(false);
              }}
              placeholder={t.adsBannerCodePlaceholder}
              className="w-full p-3.5 rounded-xl bg-[#070709] border border-white/[0.12] text-xs text-white font-mono placeholder-zinc-600 resize-y focus:border-red-600 focus:outline-none"
            />
          </div>

          <p className="text-xs leading-relaxed text-zinc-500">{t.adsSandboxNote}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-xs font-medium text-zinc-200 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.adsRestoreDefaultsBtn}</span>
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-xl bg-red-700 hover:bg-red-600 text-white text-sm font-semibold transition-colors"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>{t.adsSaveBtn}</span>
          </button>
        </div>

        {savedNotice && (
          <p role="status" className="text-sm text-emerald-400 font-medium">
            {t.adsSavedSuccess}
          </p>
        )}
      </form>
    </section>
  );
}
