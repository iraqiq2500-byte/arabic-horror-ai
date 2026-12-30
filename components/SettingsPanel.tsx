import { useEffect, useState, type FormEvent } from 'react';
import { Bell, ChevronLeft, ChevronRight, Globe, MessageSquare, ShieldCheck, X } from 'lucide-react';
import type { ContactReport, Language } from '../types';
import type { Translations } from '../i18n';

interface SettingsPanelProps {
  lang: Language;
  t: Translations;
  notificationsEnabled: boolean;
  onToggleLanguage: () => void;
  onToggleNotifications: () => void;
  onSubmitReport: (report: ContactReport) => void;
}

export function SettingsPanel({
  lang,
  t,
  notificationsEnabled,
  onToggleLanguage,
  onToggleNotifications,
  onSubmitReport,
}: SettingsPanelProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<ContactReport['category']>('playback');
  const [message, setMessage] = useState('');
  const [contactError, setContactError] = useState(false);
  const [contactSent, setContactSent] = useState(false);

  const ChevronIcon = lang === 'ar' ? ChevronLeft : ChevronRight;

  useEffect(() => {
    if (!privacyOpen && !contactOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPrivacyOpen(false);
        setContactOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [privacyOpen, contactOpen]);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!validEmail || !message.trim()) {
      setContactError(true);
      return;
    }
    onSubmitReport({
      id: `rep-${Date.now()}`,
      email: email.trim(),
      category,
      message: message.trim(),
      createdAt: Date.now(),
    });
    setContactError(false);
    setContactSent(true);
    setEmail('');
    setMessage('');
  };

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-28 space-y-6">
      <h1 className="font-cinema text-2xl sm:text-3xl font-bold text-white">
        {t.settingsHeading}
      </h1>

      <div className="divide-y divide-white/[0.08] rounded-2xl bg-[#111115] border border-white/[0.08] overflow-hidden">
        {/* Language Toggle */}
        <button
          type="button"
          onClick={onToggleLanguage}
          className="w-full flex items-center gap-4 p-4 sm:p-5 text-start hover:bg-white/[0.03] transition-colors min-h-[68px]"
        >
          <span className="w-10 h-10 rounded-xl bg-white/[0.06] text-red-500 flex items-center justify-center shrink-0">
            <Globe className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="flex-1 min-w-0">
            <span className="block text-sm font-semibold text-white">
              {t.settingsLanguageTitle}
            </span>
            <span className="block text-xs text-zinc-400 mt-0.5">
              {t.settingsLanguageDesc}
            </span>
          </span>
          <span className="text-xs font-semibold text-red-400 shrink-0">
            {t.langSwitchLabel}
          </span>
        </button>

        {/* Notifications Preference */}
        <div className="flex items-center gap-4 p-4 sm:p-5 min-h-[68px]">
          <span className="w-10 h-10 rounded-xl bg-white/[0.06] text-red-500 flex items-center justify-center shrink-0">
            <Bell className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white">
              {t.settingsNotificationsTitle}
            </p>
            <p className="text-xs text-zinc-400 mt-0.5">
              {t.settingsNotificationsDesc}
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={notificationsEnabled}
            aria-label={t.settingsNotificationsTitle}
            onClick={onToggleNotifications}
            className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${
              notificationsEnabled ? 'bg-red-700' : 'bg-zinc-700'
            }`}
          >
            <span
              className={`absolute top-1 start-1 w-5 h-5 rounded-full bg-white transition-transform ${
                notificationsEnabled
                  ? lang === 'ar'
                    ? '-translate-x-5'
                    : 'translate-x-5'
                  : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Privacy Policy */}
        <button
          type="button"
          onClick={() => setPrivacyOpen(true)}
          className="w-full flex items-center gap-4 p-4 sm:p-5 text-start hover:bg-white/[0.03] transition-colors min-h-[68px]"
        >
          <span className="w-10 h-10 rounded-xl bg-white/[0.06] text-red-500 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="flex-1 min-w-0">
            <span className="block text-sm font-semibold text-white">
              {t.settingsPrivacyTitle}
            </span>
            <span className="block text-xs text-zinc-400 mt-0.5">
              {t.settingsPrivacyDesc}
            </span>
          </span>
          <ChevronIcon className="w-4 h-4 text-zinc-500 shrink-0" aria-hidden="true" />
        </button>

        {/* Contact / Report Issue */}
        <button
          type="button"
          onClick={() => {
            setContactSent(false);
            setContactError(false);
            setContactOpen(true);
          }}
          className="w-full flex items-center gap-4 p-4 sm:p-5 text-start hover:bg-white/[0.03] transition-colors min-h-[68px]"
        >
          <span className="w-10 h-10 rounded-xl bg-white/[0.06] text-red-500 flex items-center justify-center shrink-0">
            <MessageSquare className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="flex-1 min-w-0">
            <span className="block text-sm font-semibold text-white">
              {t.settingsContactTitle}
            </span>
            <span className="block text-xs text-zinc-400 mt-0.5">
              {t.settingsContactDesc}
            </span>
          </span>
          <ChevronIcon className="w-4 h-4 text-zinc-500 shrink-0" aria-hidden="true" />
        </button>
      </div>

      <div className="rounded-2xl bg-[#111115] border border-white/[0.06] p-4 space-y-1">
        <p className="text-xs font-semibold text-zinc-300">
          {t.settingsStorageNoticeTitle}
        </p>
        <p className="text-xs text-zinc-500 leading-relaxed">
          {t.settingsStorageNoticeDesc}
        </p>
      </div>

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.privacyModalTitle}
          onClick={() => setPrivacyOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[82vh] flex flex-col rounded-2xl bg-[#121217] border border-white/[0.12] overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/[0.08]">
              <div>
                <h2 className="text-base font-semibold text-white">{t.privacyModalTitle}</h2>
                <p className="text-xs text-zinc-400 mt-0.5">{t.privacyUpdated}</p>
              </div>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label={t.closeBtn}
                className="min-w-[44px] min-h-[44px] rounded-lg hover:bg-white/[0.08] text-zinc-300 flex items-center justify-center"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-y-auto p-5 space-y-4">
              {t.privacySections.map((sec) => (
                <div key={sec.heading} className="space-y-1">
                  <h3 className="text-sm font-semibold text-zinc-100">{sec.heading}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-400">{sec.body}</p>
                </div>
              ))}
            </div>
            <div className="px-5 py-3 border-t border-white/[0.08] flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="min-h-[44px] px-5 rounded-xl bg-red-700 hover:bg-red-600 text-sm font-semibold text-white transition-colors"
              >
                {t.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Contact / Report Issue Modal */}
      {contactOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.contactModalTitle}
          onClick={() => setContactOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#121217] border border-white/[0.12] overflow-hidden"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/[0.08]">
              <h2 className="text-base font-semibold text-white">{t.contactModalTitle}</h2>
              <button
                type="button"
                onClick={() => setContactOpen(false)}
                aria-label={t.closeBtn}
                className="min-w-[44px] min-h-[44px] rounded-lg hover:bg-white/[0.08] text-zinc-300 flex items-center justify-center"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {contactSent ? (
              <div className="p-6 space-y-5 text-center">
                <p role="status" className="text-sm text-emerald-400 font-medium">
                  {t.contactSuccess}
                </p>
                <button
                  type="button"
                  onClick={() => setContactOpen(false)}
                  className="min-h-[44px] px-6 rounded-xl bg-red-700 hover:bg-red-600 text-sm font-semibold text-white transition-colors"
                >
                  {t.closeBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} noValidate className="p-5 space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                    {t.contactEmailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    dir="ltr"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (contactError) setContactError(false);
                    }}
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#070709] border border-white/[0.12] text-sm text-white placeholder-zinc-600 focus:border-red-600 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-category" className="block text-xs font-medium text-zinc-300">
                    {t.contactCategoryLabel}
                  </label>
                  <select
                    id="contact-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ContactReport['category'])}
                    className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#070709] border border-white/[0.12] text-sm text-white focus:border-red-600 focus:outline-none"
                  >
                    <option value="playback">{t.contactCatPlayback}</option>
                    <option value="bug">{t.contactCatBug}</option>
                    <option value="content">{t.contactCatContent}</option>
                    <option value="general">{t.contactCatGeneral}</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                    {t.contactMessageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (contactError) setContactError(false);
                    }}
                    placeholder={t.contactMessagePlaceholder}
                    className="w-full p-3.5 rounded-xl bg-[#070709] border border-white/[0.12] text-sm text-white placeholder-zinc-600 resize-none focus:border-red-600 focus:outline-none"
                  />
                </div>

                {contactError && (
                  <p role="alert" className="text-xs text-red-400">
                    {t.contactErrorRequired}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setContactOpen(false)}
                    className="min-h-[44px] px-4 rounded-xl text-sm font-medium text-zinc-300 hover:bg-white/[0.08] transition-colors"
                  >
                    {t.closeBtn}
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 rounded-xl bg-red-700 hover:bg-red-600 text-sm font-semibold text-white transition-colors"
                  >
                    {t.contactSubmitBtn}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
