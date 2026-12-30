import { Clapperboard, Heart, Megaphone, Settings, Shield } from 'lucide-react';
import type { TabId } from '../types';
import type { Translations } from '../i18n';

interface BottomNavProps {
  activeTab: TabId;
  favoritesCount: number;
  t: Translations;
  onSelectTab: (tab: TabId) => void;
}

export function BottomNav({
  activeTab,
  favoritesCount,
  t,
  onSelectTab,
}: BottomNavProps) {
  const items: { id: TabId; label: string; icon: typeof Clapperboard; count?: number }[] = [
    { id: 'home', label: t.navHome, icon: Clapperboard },
    { id: 'favorites', label: t.navFavorites, icon: Heart, count: favoritesCount },
    { id: 'admin', label: t.navAdmin, icon: Shield },
    { id: 'ads', label: t.navAds, icon: Megaphone },
    { id: 'settings', label: t.navSettings, icon: Settings },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 inset-x-0 z-40 bg-[#0b0b0f]/95 backdrop-blur-md border-t border-white/[0.08] pb-safe"
    >
      <div className="max-w-3xl mx-auto grid grid-cols-5 h-16 items-center px-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center min-h-[48px] min-w-[44px] rounded-lg transition-colors px-1 ${
                isActive ? 'text-red-500' : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <span className="relative">
                <Icon
                  className={`w-5 h-5 ${isActive ? 'fill-red-500/20' : ''}`}
                  aria-hidden="true"
                />
                {item.id === 'favorites' && (item.count ?? 0) > 0 && (
                  <span className="absolute -top-1.5 -end-2.5 min-w-[16px] h-4 px-1 rounded-full bg-red-700 text-white text-[10px] font-bold leading-4 text-center tabular-nums">
                    {item.count}
                  </span>
                )}
              </span>
              <span className="mt-1 text-[11px] font-medium leading-tight pb-0.5 truncate max-w-full">
                {item.label}
              </span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 w-8 h-0.5 rounded-full bg-red-600"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
