import { SPACES, findSpace } from './spaces';
import { SITE_HEADER } from './http';

export interface MockRequestLog {
  url: string;
  siteId: string | null;
  at: string;
}

declare global {
  interface Window {
    __MOCK_REQUESTS__?: MockRequestLog[];
    __MOCK_INSTALLED__?: boolean;
  }
}

interface SummaryPayload {
  siteId: string;
  siteName: string;
  updatedAt: string;
  metrics: { members: number; leads: number; tasks: number; docs: number };
}

const BASE_METRICS = { members: 96, leads: 24, tasks: 12, docs: 328 };

function buildSummary(siteId: string): SummaryPayload {
  const space = findSpace(siteId);
  const offset = SPACES.findIndex((item) => item.id === siteId);
  return {
    siteId,
    siteName: space ? space.name : '未知空间',
    updatedAt: new Date().toISOString(),
    metrics: {
      members: BASE_METRICS.members - (offset > 0 ? offset * 11 : 0),
      leads: BASE_METRICS.leads + offset * 3,
      tasks: BASE_METRICS.tasks - offset,
      docs: BASE_METRICS.docs - offset * 24
    }
  };
}

/**
 * 浏览器内 mock：拦截 /api/ 开头的请求，按 X-Site-Id 返回不同空间的数据。
 * 真实后端就绪后删掉这一层即可，业务代码与请求层不用改。
 */
export function installMockFetch(): void {
  if (typeof window === 'undefined') return;
  if (window.__MOCK_INSTALLED__) return;
  window.__MOCK_INSTALLED__ = true;
  const original = typeof window.fetch === 'function' ? window.fetch.bind(window) : null;

  window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
    if (!url.startsWith('/api/')) {
      if (!original) throw new Error('当前环境没有可用的 fetch 实现');
      return original(input, init);
    }

    const requestHeaders = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined));
    const siteId = requestHeaders.get(SITE_HEADER);
    const log = (window.__MOCK_REQUESTS__ ??= []);
    log.push({ url, siteId, at: new Date().toISOString() });

    let payload: unknown;
    if (url.startsWith('/api/v1/workbench/summary')) payload = buildSummary(siteId ?? SPACES[0].id);
    else if (url.startsWith('/api/v1/me/spaces')) payload = { spaces: SPACES };
    else payload = { ok: true };

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  };
}
