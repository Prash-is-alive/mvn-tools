'use client';

import { useState, useCallback, useEffect, startTransition } from 'react';
import type {
  DependencyNode,
  TreeStats,
  ViewMode,
  InputHistoryItem,
} from '@/lib/types';
import { parseDependencyTree, getTreeStats } from '@/lib/parser';
import { SAMPLE_INPUT } from '@/lib/constants';
import {
  loadInputHistory,
  saveInputHistory,
  MAX_INPUT_HISTORY,
} from '@/lib/input-history-storage';

function pushHistoryEntry(
  prev: InputHistoryItem[],
  text: string,
): InputHistoryItem[] {
  const t = text.trim();
  if (!t) return prev;
  if (prev[0]?.text === t) return prev;
  const item: InputHistoryItem = {
    id: crypto.randomUUID(),
    text: t,
    createdAt: Date.now(),
  };
  return [item, ...prev].slice(0, MAX_INPUT_HISTORY);
}

export function useDependencyTree() {
  const [input, setInput] = useState('');
  const [tree, setTree] = useState<DependencyNode | null>(null);
  const [stats, setStats] = useState<TreeStats | null>(null);
  const [currentView, setCurrentView] = useState<ViewMode>('tree');
  const [searchQuery, setSearchQuery] = useState('');
  const [inputHistory, setInputHistory] = useState<InputHistoryItem[]>([]);

  useEffect(() => {
    startTransition(() => {
      setInputHistory(loadInputHistory());
    });
  }, []);

  const persistHistory = useCallback((items: InputHistoryItem[]) => {
    setInputHistory(items);
    saveInputHistory(items);
  }, []);

  const visualize = useCallback(() => {
    const parsed = parseDependencyTree(input);
    if (!parsed) return;
    setTree(parsed);
    setStats(getTreeStats(parsed));
    setCurrentView('tree');
    setInputHistory((prev) => {
      const next = pushHistoryEntry(prev, input);
      if (next !== prev) saveInputHistory(next);
      return next;
    });
  }, [input]);

  const clear = useCallback(() => {
    setInput('');
    setTree(null);
    setStats(null);
    setSearchQuery('');
  }, []);

  const loadSample = useCallback(() => {
    setInput(SAMPLE_INPUT);
    const parsed = parseDependencyTree(SAMPLE_INPUT);
    if (!parsed) return;
    setTree(parsed);
    setStats(getTreeStats(parsed));
    setCurrentView('tree');
  }, []);

  const removeHistoryItem = useCallback(
    (id: string) => {
      setInputHistory((prev) => {
        const next = prev.filter((h) => h.id !== id);
        saveInputHistory(next);
        return next;
      });
    },
    [],
  );

  const clearAllHistory = useCallback(() => {
    persistHistory([]);
  }, [persistHistory]);

  return {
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
  };
}
