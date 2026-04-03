export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-app-muted text-center px-8 md:px-10">
      <svg
        width="64"
        height="64"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="opacity-30"
      >
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
      <h3 className="text-lg text-app-text font-semibold">
        No dependency tree loaded
      </h3>
      <p className="text-sm max-w-[380px] leading-relaxed">
        <span className="hidden md:inline">
          Paste your{' '}
          <code className="font-mono text-app-accent-light">
            mvn dependency:tree
          </code>{' '}
          output in the panel on the left and click{' '}
          <strong className="text-app-text">Visualize</strong> to see the
          dependency graph.
        </span>
        <span className="md:hidden">
          Tap the{' '}
          <strong className="text-app-text">menu</strong> icon
          to paste your{' '}
          <code className="font-mono text-app-accent-light">
            mvn dependency:tree
          </code>{' '}
          output, then hit{' '}
          <strong className="text-app-text">Visualize</strong>.
        </span>
      </p>
    </div>
  );
}
