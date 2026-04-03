export type Scope =
  | 'compile'
  | 'test'
  | 'runtime'
  | 'provided'
  | 'system'
  | 'import';

export interface DependencyNode {
  id: number;
  raw: string;
  groupId: string;
  artifactId: string;
  type: string;
  version: string;
  scope: Scope | '';
  depth: number;
  children: DependencyNode[];
}

export interface TreeStats {
  total: number;
  maxDepth: number;
  scopes: Partial<Record<Scope, number>>;
  groups: Record<string, number>;
}

export type ViewMode = 'tree' | 'graph';

export interface InputHistoryItem {
  id: string;
  text: string;
  createdAt: number;
}
