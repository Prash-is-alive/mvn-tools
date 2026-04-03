import type { InputHistoryItem } from '@/lib/types';

function IconPanelLeftClose({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 4v16" />
      <path d="m14 10-2 2 2 2" />
    </svg>
  );
}

function IconTrash({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 6h18" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function IconTrashStack({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 6h18" />
      <path d="M19 6v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </svg>
  );
}

function IconPaste({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
    </svg>
  );
}

function previewText(text: string, maxLen: number) {
  const oneLine = text.replace(/\s+/g, ' ').trim();
  if (oneLine.length <= maxLen) return oneLine;
  return `${oneLine.slice(0, maxLen)}…`;
}

interface InputPanelProps {
  value: string;
  onChange: (value: string) => void;
  onVisualize: () => void;
  onClear: () => void;
  history: InputHistoryItem[];
  onSelectHistory: (text: string) => void;
  onDeleteHistory: (id: string) => void;
  onClearAllHistory: () => void;
  onHidePanel: () => void;
}

export function InputPanel({
  value,
  onChange,
  onVisualize,
  onClear,
  history,
  onSelectHistory,
  onDeleteHistory,
  onClearAllHistory,
  onHidePanel,
}: InputPanelProps) {
  const confirmDeleteOne = (id: string) => {
    if (
      typeof window !== 'undefined' &&
      window.confirm('Remove this entry from recents?')
    ) {
      onDeleteHistory(id);
    }
  };

  const confirmDeleteAll = () => {
    if (
      typeof window !== 'undefined' &&
      window.confirm('Remove all recents? This cannot be undone.')
    ) {
      onClearAllHistory();
    }
  };

  return (
    <div className="flex flex-col bg-app-surface overflow-hidden h-full min-h-0 text-app-text font-sans">
      {/* Paste — label + collapse on one row */}
      <div className="px-5 pt-4 shrink-0">
        <div className="flex items-center justify-between gap-3 mb-2.5 min-h-[34px]">
          <div className="flex items-center gap-2 min-w-0">
            <IconPaste className="text-app-muted shrink-0" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-app-muted">
              Paste output of &apos;mvn dependency:tree&apos;
            </span>
          </div>
          <button
            type="button"
            onClick={onHidePanel}
            className="shrink-0 rounded-lg p-2 text-app-muted hover:text-app-accent-light hover:bg-app-surface-2 transition-colors border-none bg-transparent cursor-pointer"
            title="Hide sidebar"
            aria-label="Hide sidebar"
          >
            <IconPanelLeftClose />
          </button>
        </div>

        <div className="rounded-xl border border-app-border bg-app-bg shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04),inset_0_8px_24px_-8px_rgba(0,0,0,0.35)] overflow-hidden">
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') onVisualize();
            }}
            placeholder="Paste full mvn output here…"
            spellCheck={false}
            className="w-full h-[108px] min-h-[108px] max-h-[108px] resize-none rounded-none border-none outline-none bg-transparent px-3.5 py-3 font-mono text-[11.5px] leading-[1.55] text-app-text placeholder:text-app-muted/60 overflow-y-auto sidebar-scroll"
          />
        </div>

        <p className="mt-2.5 text-[10px] leading-relaxed text-app-muted">
          <span className="text-app-muted/80">Tip:</span> use{' '}
          <kbd className="px-1 py-px rounded bg-app-surface-2 text-app-muted border border-app-border/80 font-mono text-[9px]">
            Ctrl
          </kbd>
          {' + '}
          <kbd className="px-1 py-px rounded bg-app-surface-2 text-app-muted border border-app-border/80 font-mono text-[9px]">
            Enter
          </kbd>
          {' '}
          (or{' '}
          <kbd className="px-1 py-px rounded bg-app-surface-2 text-app-muted border border-app-border/80 font-mono text-[9px]">
            ⌘
          </kbd>
          {' + '}
          <kbd className="px-1 py-px rounded bg-app-surface-2 text-app-muted border border-app-border/80 font-mono text-[9px]">
            Enter
          </kbd>
          ) to visualize
        </p>
      </div>

      {/* Recents */}
      {history.length > 0 && (
        <div className="flex flex-col min-h-0 flex-1 mt-5 border-t border-app-border pt-4">
          <div className="flex items-center justify-between gap-2 px-5 pb-2 shrink-0">
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-app-muted">
              Recents
            </span>
            <button
              type="button"
              onClick={confirmDeleteAll}
              className="inline-flex items-center justify-center rounded-md p-1.5 text-app-muted hover:text-app-text hover:bg-app-surface-2 transition-colors"
              title="Delete all recents"
              aria-label="Delete all recents"
            >
              <IconTrashStack className="text-current" />
            </button>
          </div>
          <ul className="overflow-y-auto sidebar-scroll px-3 pb-3 space-y-0.5 flex-1 min-h-0 max-h-[min(200px,32vh)] md:max-h-[200px]">
            {history.map((item) => {
              const isActive = value === item.text;
              return (
                <li key={item.id} className="group flex items-stretch gap-0.5">
                  <button
                    type="button"
                    onClick={() => onSelectHistory(item.text)}
                    className={`flex-1 min-w-0 text-left pl-2.5 pr-1 py-2 rounded-lg text-[12px] leading-snug truncate border-none cursor-pointer transition-colors font-sans ${
                      isActive
                        ? 'bg-app-surface-2 text-app-text'
                        : 'text-app-muted hover:bg-app-surface-2/80 hover:text-app-text bg-transparent'
                    }`}
                    title={item.text}
                  >
                    {previewText(item.text, 64)}
                  </button>
                  <button
                    type="button"
                    onClick={() => confirmDeleteOne(item.id)}
                    className="shrink-0 self-center rounded-md p-1.5 text-app-muted opacity-50 hover:opacity-100 md:opacity-0 md:group-hover:opacity-100 hover:text-red-400/90 hover:bg-app-surface-2/80 transition-all"
                    title="Remove from recents"
                    aria-label="Remove this recent entry"
                  >
                    <IconTrash />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Actions */}
      <div className="mt-auto border-t border-app-border px-5 py-4 space-y-2 shrink-0 bg-app-surface">
        <button
          type="button"
          onClick={onVisualize}
          className="w-full rounded-lg bg-app-accent text-white py-2.5 text-[13px] font-medium cursor-pointer transition-colors hover:bg-app-accent-light hover:text-[#1a1a2e] border-none shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset]"
        >
          Visualize
        </button>
        <button
          type="button"
          onClick={onClear}
          className="w-full rounded-lg py-2 text-[13px] font-medium text-app-muted hover:text-app-text hover:bg-app-surface-2 cursor-pointer transition-colors border-none bg-transparent"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
