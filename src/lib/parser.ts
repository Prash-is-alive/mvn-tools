import type { DependencyNode, Scope, TreeStats } from './types';

const ARTIFACT_RE =
  /^([a-zA-Z][\w.*-]*):([a-zA-Z][\w.*-]*):([a-zA-Z][\w.*-]*):([^\s:]+?)(?::([a-z]+))?(?:\s.*)?$/;

type PartialArtifact = Omit<DependencyNode, 'id' | 'depth' | 'children'>;

function extractArtifact(line: string): PartialArtifact | null {
  const stripped = line.replace(/^[\s|+\\-]+/, '').trim();
  const noAnnotation = stripped.replace(/\s*\(.*\)\s*$/, '');
  const match = noAnnotation.match(ARTIFACT_RE);
  if (!match) return null;
  return {
    raw: noAnnotation,
    groupId: match[1],
    artifactId: match[2],
    type: match[3],
    version: match[4],
    scope: (match[5] ?? '') as Scope | '',
  };
}

function isTreeChildLine(line: string): boolean {
  const prefix = line.match(/^[\s|+\\-]*/)?.[0] ?? '';
  return /[+\\|]/.test(prefix) && extractArtifact(line) !== null;
}

function isRootArtifactLine(line: string): boolean {
  const trimmed = line.trim();
  return /^[a-zA-Z]/.test(trimmed) && extractArtifact(trimmed) !== null;
}

function getDepth(line: string): number {
  let d = 0;
  for (let i = 0; i < line.length; i++) {
    if (line[i] === '+' || line[i] === '\\' || line[i] === '-') break;
    if (line[i] === '|' || line[i] === ' ') d++;
  }
  return Math.floor(d / 3);
}

function parseArtifact(str: string): PartialArtifact {
  const a = extractArtifact(str);
  if (a) return a;
  const clean = str.replace(/^[\s|+\\-]+/, '').trim();
  return {
    raw: clean,
    groupId: '',
    artifactId: clean,
    type: '',
    version: '',
    scope: '',
  };
}

export function parseDependencyTree(text: string): DependencyNode | null {
  const rawLines = text.split('\n').map((l) => l.replace(/\r$/, ''));
  const cleaned = rawLines.map((l) =>
    l.replace(/^\s*\[(INFO|WARNING|ERROR)\]\s?/, ''),
  );

  let rootIdx = -1;
  for (let i = 0; i < cleaned.length; i++) {
    if (isRootArtifactLine(cleaned[i])) {
      rootIdx = i;
      break;
    }
  }
  if (rootIdx === -1) return null;

  const depLines: string[] = [];
  for (let i = rootIdx + 1; i < cleaned.length; i++) {
    const line = cleaned[i];
    if (!line.trim()) continue;
    if (isTreeChildLine(line)) {
      depLines.push(line);
    } else if (isRootArtifactLine(line)) {
      break;
    }
  }

  const rootArtifact = parseArtifact(cleaned[rootIdx].trim());
  const root: DependencyNode = {
    ...rootArtifact,
    children: [],
    depth: 0,
    id: 0,
  };

  let idCounter = 1;
  const stack: Array<{ node: DependencyNode; depth: number }> = [
    { node: root, depth: -1 },
  ];

  for (const line of depLines) {
    const depth = getDepth(line);
    const artifact = parseArtifact(line);
    const node: DependencyNode = {
      ...artifact,
      children: [],
      depth,
      id: idCounter++,
    };
    while (stack.length > 1 && stack[stack.length - 1].depth >= depth)
      stack.pop();
    stack[stack.length - 1].node.children.push(node);
    stack.push({ node, depth });
  }

  return root;
}

export function getTreeStats(node: DependencyNode): TreeStats {
  const scopes: Partial<Record<Scope, number>> = {};
  const groups: Record<string, number> = {};
  let total = 0;
  let maxDepth = 0;

  function walk(n: DependencyNode, d: number) {
    if (n.scope) {
      const s = n.scope as Scope;
      scopes[s] = (scopes[s] ?? 0) + 1;
    }
    if (n.groupId) {
      groups[n.groupId] = (groups[n.groupId] ?? 0) + 1;
    }
    total++;
    if (d > maxDepth) maxDepth = d;
    n.children.forEach((c) => walk(c, d + 1));
  }

  walk(node, 0);
  return { total, scopes, groups, maxDepth };
}
