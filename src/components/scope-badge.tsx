import type { Scope } from '@/lib/types';
import { SCOPE_COLORS } from '@/lib/constants';

interface ScopeBadgeProps {
  scope: Scope;
}

export function ScopeBadge({ scope }: ScopeBadgeProps) {
  const color = SCOPE_COLORS[scope];

  return (
    <span
      className="text-[10px] px-1.5 py-px rounded font-semibold uppercase tracking-wider shrink-0"
      style={{ backgroundColor: `${color}26`, color }}
    >
      {scope}
    </span>
  );
}
