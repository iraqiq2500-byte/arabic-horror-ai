import type { BannerPlacement } from '../types';
import type { Translations } from '../i18n';
import { buildSandboxedAdSrcDoc } from '../utils/cinemaLogic';

interface BannerAdSlotProps {
  adCode: string;
  placement: BannerPlacement;
  t: Translations;
}

export function BannerAdSlot({ adCode, placement, t }: BannerAdSlotProps) {
  const trimmed = adCode.trim();
  if (!trimmed) return null;

  return (
    <aside
      aria-label={t.adsBannerSection}
      data-testid={`banner-ad-${placement}`}
      className={`w-full bg-[#0b0b0f]/95 backdrop-blur-md border-white/[0.08] ${
        placement === 'top'
          ? 'border-b py-1.5 px-4'
          : 'fixed bottom-16 inset-x-0 z-30 border-t py-1.5 px-4 pb-[max(0.375rem,env(safe-area-inset-bottom))]'
      }`}
    >
      <div className="max-w-3xl mx-auto flex flex-col items-center gap-1">
        <span className="text-[10px] leading-none text-zinc-500 tracking-wide">
          {t.adBadgeLabel}
        </span>
        <div className="w-full h-[60px] sm:h-[72px] rounded-lg overflow-hidden bg-[#070709] border border-white/[0.06]">
          <iframe
            title={`${t.adsBannerSection} (${placement})`}
            srcDoc={buildSandboxedAdSrcDoc(trimmed)}
            sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
            referrerPolicy="no-referrer"
            className="w-full h-full border-0 block"
          />
        </div>
      </div>
    </aside>
  );
}
