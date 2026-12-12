import { DEFAULT_SITE_ID, findSpace, SPACES } from './spaces';
import { SITE_STORAGE_KEY } from '../layouts/constants';

type Listener = () => void;

let currentSiteId: string | null = null;
const listeners = new Set<Listener>();

function readStoredSiteId(): string {
  try {
    const stored = window.localStorage.getItem(SITE_STORAGE_KEY);
    if (stored && findSpace(stored)) return stored;
  } catch {
    // localStorage 不可用（隐私模式等）时退回默认空间
  }
  return DEFAULT_SITE_ID;
}

/** 当前空间 id；请求层用它写 X-Site-Id。 */
export function getSiteId(): string {
  if (currentSiteId === null) currentSiteId = readStoredSiteId();
  return currentSiteId;
}

/** 切换空间：更新内存状态 + 持久化，并通知订阅者（页面据此刷新数据）。 */
export function setSiteId(id: string): void {
  if (!SPACES.some((space) => space.id === id)) return;
  if (getSiteId() === id) return;
  currentSiteId = id;
  try {
    window.localStorage.setItem(SITE_STORAGE_KEY, id);
  } catch {
    // 忽略持久化失败，内存状态仍然生效
  }
  listeners.forEach((listener) => listener());
}

export function subscribeSite(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** 仅测试与回归用：清掉模块内缓存，强制下次从 localStorage 重新读取。 */
export function resetSiteStore(): void {
  currentSiteId = null;
}
