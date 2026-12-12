import { getSiteId } from './site-store';

export const SITE_HEADER = 'X-Site-Id';

/** 组装请求头：注入当前空间 id，调用方显式传入的同名头优先。 */
export function buildHeaders(init?: HeadersInit): Headers {
  const headers = new Headers(init);
  headers.set('Accept', 'application/json');
  if (!headers.has(SITE_HEADER)) headers.set(SITE_HEADER, getSiteId());
  return headers;
}

/** 统一的 JSON 请求入口；所有业务请求都带 X-Site-Id。 */
export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = buildHeaders(init.headers);
  const response = await fetch(path, { ...init, headers });
  if (!response.ok) {
    throw new Error('请求失败：' + response.status + ' ' + path);
  }
  return (await response.json()) as T;
}
