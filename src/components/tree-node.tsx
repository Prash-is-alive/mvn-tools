'use client';

import { useState } from 'react';
import type { DependencyNode, Scope } from '@/lib/types';
import { ScopeBadge } from './scope-badge';

interface TreeNodeProps {
  node: DependencyNode;
  searchQuery: string;
  isRoot?: boolean;
}

export function TreeNode({ node, searchQuery, isRoot = false }: TreeNodeProps) {
  const [collapsed, setCollapsed] = useState(false);
  const hasChildren = node.children.length > 0;

  const matchesSearch =
    searchQuery.length > 1 &&
    `${node.groupId}:${node.artifactId}:${node.version}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

  return (
    <div className={isRoot ? '' : 'tree-node'}>
      <div
        className={`flex items-center gap-2 px-2 py-1.5 md:py-0.5 rounded-md cursor-pointer transition-colors whitespace-nowrap hover:bg-app-surface-2 ${
          matchesSearch
            ? 'bg-app-accent/20 outline outline-1 outline-app-accent'
            : ''
        }`}
      >
        <span
          className={`w-[18px] h-[18px] grid place-items-center rounded bg-app-surface-2 border border-app-border text-[10px] text-app-muted shrink-0 transition-all hover:border-app-accent hover:text-app-accent-light ${
            !hasChildren ? 'invisible' : 'cursor-pointer'
          }`}
          onClick={(e) => {
            e.stopPropagation();
            setCollapsed(!collapsed);
          }}
        >
          {hasChildren ? (collapsed ? '▶' : '▼') : ''}
        </span>

        <span className="font-mono text-[13px]">
          {node.groupId ? (
            <>
              <span className="text-app-muted">{node.groupId}:</span>
              <span className="text-app-text font-medium">
                {node.artifactId}
              </span>{' '}
              <span className="text-app-accent-light text-[11px]">
                {node.version}
              </span>
            </>
          ) : (
            <span className="text-app-text">
              {node.raw || node.artifactId}
            </span>
          )}
        </span>

        {node.scope && <ScopeBadge scope={node.scope as Scope} />}
      </div>

      {hasChildren && !collapsed && (
        <div>
          {node.children.map((child) => (
            <TreeNode key={child.id} node={child} searchQuery={searchQuery} />
          ))}
        </div>
      )}
    </div>
  );
}
