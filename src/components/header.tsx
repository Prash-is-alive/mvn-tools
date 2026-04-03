'use client';

import { useState } from 'react';

function IconMenu({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </svg>
  );
}

function IconSearch({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function IconX({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onLoadSample: () => void;
  showSearch: boolean;
  onToggleDrawer?: () => void;
}

export function Header({
  searchQuery,
  onSearchChange,
  onLoadSample,
  showSearch,
  onToggleDrawer,
}: HeaderProps) {
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <header className="relative flex items-center gap-3 px-4 md:px-6 py-3 md:py-3.5 bg-app-surface border-b border-app-border min-h-[52px]">
      {/* Hamburger — mobile only */}
      {onToggleDrawer && (
        <button
          type="button"
          onClick={onToggleDrawer}
          className="md:hidden shrink-0 rounded-lg p-1.5 -ml-1 text-app-muted hover:text-app-text hover:bg-app-surface-2 transition-colors border-none bg-transparent cursor-pointer"
          aria-label="Open input panel"
        >
          <IconMenu />
        </button>
      )}

      {/* Title */}
      <h1
        className={`text-base md:text-lg font-bold tracking-tight whitespace-nowrap ${
          mobileSearchOpen ? 'hidden sm:block' : ''
        }`}
      >
        <span className="text-app-accent-light">&lt;/&gt;</span>{' '}
        <span className="hidden sm:inline">Maven Dependency Visualizer</span>
        <span className="sm:hidden text-[15px]">Maven Viz</span>
      </h1>

      <div className="flex items-center gap-2 md:gap-2.5 ml-auto">
        {/* Desktop search */}
        {showSearch && (
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-app-surface-2 border border-app-border rounded-lg">
            <IconSearch className="text-app-muted shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search dependencies..."
              className="border-none outline-none bg-transparent font-sans text-[13px] text-app-text w-[180px] placeholder:text-app-muted"
            />
          </div>
        )}

        {/* Mobile search toggle */}
        {showSearch && (
          <button
            type="button"
            onClick={() => setMobileSearchOpen((v) => !v)}
            className="sm:hidden shrink-0 rounded-lg p-1.5 text-app-muted hover:text-app-text hover:bg-app-surface-2 transition-colors border-none bg-transparent cursor-pointer"
            aria-label={mobileSearchOpen ? 'Close search' : 'Search'}
          >
            {mobileSearchOpen ? <IconX /> : <IconSearch />}
          </button>
        )}

        <button
          type="button"
          onClick={onLoadSample}
          className="btn-icon"
          title="Load sample data"
        >
          &#9881;
        </button>
      </div>

      {/* Mobile search bar — full width row below */}
      {showSearch && mobileSearchOpen && (
        <div className="sm:hidden absolute top-[52px] left-0 right-0 z-30 px-3 py-2 bg-app-surface border-b border-app-border">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-app-surface-2 border border-app-border rounded-lg">
            <IconSearch className="text-app-muted shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search dependencies..."
              autoFocus
              className="border-none outline-none bg-transparent font-sans text-[13px] text-app-text w-full placeholder:text-app-muted"
            />
          </div>
        </div>
      )}
    </header>
  );
}
