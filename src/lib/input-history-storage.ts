import type { InputHistoryItem } from './types';

export const INPUT_HISTORY_STORAGE_KEY = 'mvn-tools-input-history';
export const MAX_INPUT_HISTORY = 100;

export function loadInputHistory(): InputHistoryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(INPUT_HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (x): x is InputHistoryItem =>
        typeof x === 'object' &&
        x !== null &&
        typeof (x as InputHistoryItem).id === 'string' &&
        typeof (x as InputHistoryItem).text === 'string' &&
        typeof (x as InputHistoryItem).createdAt === 'number',
    );
  } catch {
    return [];
  }
}

export function saveInputHistory(items: InputHistoryItem[]): void {
  try {
    localStorage.setItem(INPUT_HISTORY_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // quota or private mode
  }
}

export const INPUT_PANEL_VISIBLE_KEY = 'mvn-tools-input-panel-visible';

export function loadInputPanelVisible(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const v = localStorage.getItem(INPUT_PANEL_VISIBLE_KEY);
    if (v === null) return true;
    return v === 'true';
  } catch {
    return true;
  }
}

export function saveInputPanelVisible(visible: boolean): void {
  try {
    localStorage.setItem(INPUT_PANEL_VISIBLE_KEY, String(visible));
  } catch {
    /* ignore */
  }
}
