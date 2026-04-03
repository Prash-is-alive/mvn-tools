'use client';

import { useEffect, useRef } from 'react';
import type { DependencyNode } from '@/lib/types';
import { TreeNode } from './tree-node';

interface TreeViewProps {
  root: DependencyNode;
  searchQuery: string;
}

export function TreeView({ root, searchQuery }: TreeViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!searchQuery || searchQuery.length < 2) return;
    const container = containerRef.current;
    if (!container) return;

    requestAnimationFrame(() => {
      const highlighted = container.querySelector(
        '[class*="outline-app-accent"]',
      );
      highlighted?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }, [searchQuery]);

  return (
    <div
      ref={containerRef}
      className="p-5 overflow-auto h-full font-mono text-[13px] leading-[1.7]"
    >
      <TreeNode node={root} searchQuery={searchQuery} isRoot />
    </div>
  );
}
