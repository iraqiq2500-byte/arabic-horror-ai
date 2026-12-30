import { useState, type FormEvent } from 'react';
import { Lock } from 'lucide-react';
import type { Translations } from '../i18n';
import { verifyAdminPasscode } from '../utils/cinemaLogic';

interface PinGateProps {
  title: string;
  t: Translations;
  onUnlock: () => void;
}

export function PinGate({ title, t, onUnlock }: PinGateProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (verifyAdminPasscode(pin)) {
      setError(false);
      setPin('');
      onUnlock();
    } else {
      setError(true);
    }
  };

  return (
    <section className="max-w-md mx-auto px-4 py-16 pb-28">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl bg-[#111115] border border-white/[0.08] p-6 sm:p-8 flex flex-col gap-5 text-center"
      >
        <div className="w-12 h-12 rounded-2xl bg-red-950/60 border border-red-800/40 text-red-500 flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" aria-hidden="true" />
        </div>

        <div className="space-y-1.5">
          <h1 className="font-cinema text-xl font-bold text-white">{title}</h1>
          <p className="text-sm text-zinc-400">{t.pinSubtitle}</p>
        </div>

        <div className="space-y-2 text-start">
          <label htmlFor="admin-pin-input" className="sr-only">
            {t.pinPlaceholder}
          </label>
          <input
            id="admin-pin-input"
            type="password"
            aria-invalid={error}
            value={pin}
            onChange={(e) => {
              setPin(e.target.value);
              if (error) setError(false);
            }}
            placeholder={t.pinPlaceholder}
            autoComplete="off"
            className="w-full min-h-[48px] px-4 rounded-xl bg-[#070709] border border-white/[0.14] text-white placeholder-zinc-500 text-center tracking-widest text-sm focus:border-red-600 focus:outline-none"
          />
          {error && (
            <p role="alert" className="text-xs text-red-400 text-center">
              {t.pinError}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full min-h-[48px] rounded-xl bg-red-700 hover:bg-red-600 text-white text-sm font-semibold transition-colors"
        >
          {t.pinUnlockBtn}
        </button>
      </form>
    </section>
  );
}
