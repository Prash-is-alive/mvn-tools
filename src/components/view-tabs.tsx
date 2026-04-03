import type { ViewMode } from '@/lib/types';

interface ViewTabsProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

const TABS: { key: ViewMode; label: string }[] = [
  { key: 'tree', label: 'Tree View' },
  { key: 'graph', label: 'Graph View' },
];

export function ViewTabs({ currentView, onViewChange }: ViewTabsProps) {
  return (
    <div className="flex gap-0.5 px-4 py-2 bg-app-surface border-b border-app-border">
      {TABS.map(({ key, label }) => (
        <button
          key={key}
          onClick={() => onViewChange(key)}
          className={`px-[18px] py-[7px] rounded-lg text-[13px] font-medium cursor-pointer transition-all border-none ${
            currentView === key
              ? 'bg-app-accent text-white'
              : 'bg-transparent text-app-muted hover:text-app-text hover:bg-app-surface-2'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
