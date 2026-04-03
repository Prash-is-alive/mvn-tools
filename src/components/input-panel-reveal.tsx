function IconPanelRightOpen({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3v18" />
      <path d="m15 9-3 3 3 3" />
    </svg>
  );
}

interface InputPanelRevealProps {
  onShowPanel: () => void;
}

export function InputPanelReveal({ onShowPanel }: InputPanelRevealProps) {
  return (
    <aside className="flex flex-col bg-app-surface border-r border-app-border w-11 shrink-0">
      <button
        type="button"
        onClick={onShowPanel}
        className="flex-1 min-h-[120px] flex items-center justify-center py-4 px-0 border-none bg-transparent cursor-pointer text-app-muted hover:text-app-accent-light hover:bg-app-surface-2/80 transition-colors"
        title="Show input panel"
        aria-label="Show input panel"
      >
        <IconPanelRightOpen />
      </button>
    </aside>
  );
}
