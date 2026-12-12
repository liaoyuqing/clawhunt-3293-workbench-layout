import { useSyncExternalStore } from 'react';
import { getSiteId, subscribeSite } from '../api/site-store';

/** 订阅当前空间 id；切换空间会触发重新渲染。 */
export function useSiteId(): string {
  return useSyncExternalStore(subscribeSite, getSiteId, getSiteId);
}
