'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useState, startTransition } from 'react';
import { Header } from '@/components/header';
import { InputPanel } from '@/components/input-panel';
import { InputPanelReveal } from '@/components/input-panel-reveal';
import { MobileDrawer } from '@/components/mobile-drawer';
import { StatsBar } from '@/components/stats-bar';
import { ViewTabs } from '@/components/view-tabs';
import { TreeView } from '@/components/tree-view';
import { EmptyState } from '@/components/empty-state';
import { useDependencyTree } from '@/hooks/use-dependency-tree';
import {
  loadInputPanelVisible,
  saveInputPanelVisible,
} from '@/lib/input-history-storage';

const GraphView = dynamic(
  () => import('@/components/graph-view').then((mod) => mod.GraphView),
  {
    ssr: false,
    loading: () => (
      <div className="flex-1 flex items-center justify-center text-app-muted">
        Loading graph...
      </div>
    ),
  },
);

export default function Home() {
  const [desktopPanelOpen, setDesktopPanelOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useEffect(() => {
    startTransition(() => {
      setDesktopPanelOpen(loadInputPanelVisible());
    });
  }, []);

  const setDesktopPanel = useCallback((visible: boolean) => {
    setDesktopPanelOpen(visible);
    saveInputPanelVisible(visible);
  }, []);

  const {
    input,
    setInput,
    tree,
    stats,
    currentView,
    setCurrentView,
    searchQuery,
    setSearchQuery,
    visualize,
    clear,
    loadSample,
    inputHistory,
    removeHistoryItem,
    clearAllHistory,
  } = useDependencyTree();

  const handleVisualize = useCallback(() => {
    visualize();
    setMobileDrawerOpen(false);
  }, [visualize]);

  const inputPanelContent = (
    <InputPanel
      value={input}
      onChange={setInput}
      onVisualize={handleVisualize}
      onClear={clear}
      history={inputHistory}
      onSelectHistory={setInput}
      onDeleteHistory={removeHistoryItem}
      onClearAllHistory={clearAllHistory}
      onHidePanel={() => {
        setDesktopPanel(false);
        setMobileDrawerOpen(false);
      }}
    />
  );

  return (
    <div className="grid grid-rows-[auto_1fr] h-screen h-dvh">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onLoadSample={loadSample}
        showSearch={!!tree}
        onToggleDrawer={() => setMobileDrawerOpen((v) => !v)}
      />

      {/* Mobile drawer */}
      <MobileDrawer
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
      >
        {inputPanelContent}
      </MobileDrawer>

      {/* Desktop layout */}
      <main
        className={
          desktopPanelOpen
            ? 'hidden md:grid md:grid-cols-[380px_1fr] overflow-hidden'
            : 'hidden md:grid md:grid-cols-[44px_1fr] overflow-hidden'
        }
      >
        {desktopPanelOpen ? (
          <aside className="flex flex-col border-r border-app-border overflow-hidden">
            {inputPanelContent}
          </aside>
        ) : (
          <InputPanelReveal onShowPanel={() => setDesktopPanel(true)} />
        )}

        <div className="flex flex-col overflow-hidden">
          {tree && stats ? (
            <>
              <ViewTabs
                currentView={currentView}
                onViewChange={setCurrentView}
              />
              <StatsBar stats={stats} />
              <div className="flex-1 overflow-hidden relative">
                {currentView === 'tree' ? (
                  <TreeView root={tree} searchQuery={searchQuery} />
                ) : (
                  <GraphView root={tree} />
                )}
              </div>
            </>
          ) : (
            <EmptyState />
          )}
        </div>
      </main>

      {/* Mobile layout — full width content */}
      <section className="flex flex-col overflow-hidden md:hidden" aria-label="Dependency output">
        {tree && stats ? (
          <>
            <ViewTabs
              currentView={currentView}
              onViewChange={setCurrentView}
            />
            <StatsBar stats={stats} />
            <div className="flex-1 overflow-hidden relative">
              {currentView === 'tree' ? (
                <TreeView root={tree} searchQuery={searchQuery} />
              ) : (
                <GraphView root={tree} />
              )}
            </div>
          </>
        ) : (
          <EmptyState />
        )}
      </section>
    </div>
  );
}
