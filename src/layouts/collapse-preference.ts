import { COLLAPSE_STORAGE_KEY } from './constants';

/** 折叠状态持久化到 localStorage，刷新后恢复。 */
export function readCollapsePreference(): boolean {
  try {
    return window.localStorage.getItem(COLLAPSE_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function writeCollapsePreference(collapsed: boolean): void {
  try {
    window.localStorage.setItem(COLLAPSE_STORAGE_KEY, collapsed ? '1' : '0');
  } catch {
    // 忽略持久化失败，内存状态仍然生效
  }
}
