import type { Scope, TreeStats } from '@/lib/types';
import { SCOPE_COLORS } from '@/lib/constants';

interface StatsBarProps {
  stats: TreeStats;
}

export function StatsBar({ stats }: StatsBarProps) {
  const scopeEntries = Object.entries(stats.scopes).sort(
    ([, a], [, b]) => (b ?? 0) - (a ?? 0),
  ) as [Scope, number][];

  return (
    <div className="flex gap-3 md:gap-4 px-3 md:px-4 py-2 bg-app-surface border-b border-app-border text-xs text-app-muted items-center overflow-x-auto whitespace-nowrap sidebar-scroll">
      <span className="flex items-center gap-1.5 shrink-0">
        <strong className="text-app-text font-semibold">{stats.total}</strong>
        deps
      </span>
      <span className="flex items-center gap-1.5 shrink-0">
        <strong className="text-app-text font-semibold">{stats.maxDepth}</strong>
        depth
      </span>
      <span className="flex items-center gap-1.5 shrink-0">
        <strong className="text-app-text font-semibold">
          {Object.keys(stats.groups).length}
        </strong>
        groups
      </span>

      <span className="hidden sm:block flex-1" />

      {scopeEntries.map(([scope, count]) => (
        <span key={scope} className="flex items-center gap-1.5 shrink-0">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: SCOPE_COLORS[scope] }}
          />
          {scope}:{' '}
          <strong className="text-app-text font-semibold">{count}</strong>
        </span>
      ))}
    </div>
  );
}
