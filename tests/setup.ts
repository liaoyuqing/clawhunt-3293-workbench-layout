import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';
import { resetHeaderSlots } from '../src/layouts/header-slots';
import { resetSiteStore } from '../src/api/site-store';
import { installMockFetch } from '../src/api/mock';
import { setViewport } from './viewport';

/** Node 26 与 jsdom 组合下 window.localStorage 可能缺失，这里提供等价的持久化实现。 */
function createStorage(): Storage {
  const map = new Map<string, string>();
  const storage = {
    get length(): number {
      return map.size;
    },
    clear: () => {
      map.clear();
    },
    getItem: (key: string): string | null => (map.has(key) ? (map.get(key) as string) : null),
    key: (index: number): string | null => Array.from(map.keys())[index] ?? null,
    removeItem: (key: string): void => {
      map.delete(key);
    },
    setItem: (key: string, value: string): void => {
      map.set(key, String(value));
    }
  };
  return storage as unknown as Storage;
}

if (!window.localStorage) {
  Object.defineProperty(window, 'localStorage', { configurable: true, value: createStorage() });
}

if (!window.sessionStorage) {
  Object.defineProperty(window, 'sessionStorage', { configurable: true, value: createStorage() });
}

/**
 * jsdom 提供的 AbortSignal 与 Node undici 的 Request 不同源，
 * 数据路由在 navigate 时会 new Request(url, { signal }) 并抛 TypeError。
 * 这里包一层 Request：构造时丢掉 signal，再把 jsdom 的 signal 挂回实例。
 */
const NativeRequest = globalThis.Request as typeof Request;
class CompatRequest extends NativeRequest {
  constructor(input: RequestInfo | URL, init?: RequestInit) {
    const { signal, ...rest } = (init ?? {}) as RequestInit;
    super(input as RequestInfo, rest);
    if (signal) {
      Object.defineProperty(this, 'signal', { configurable: true, value: signal });
    }
  }
}
Object.defineProperty(globalThis, 'Request', { configurable: true, writable: true, value: CompatRequest });

class ResizeObserverStub {
  observe(): void {}
  unobserve(): void {}
  disconnect(): void {}
}

if (!('ResizeObserver' in globalThis)) {
  Object.defineProperty(globalThis, 'ResizeObserver', { configurable: true, writable: true, value: ResizeObserverStub });
}

if (typeof window.matchMedia !== 'function') {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => false
    })
  });
}

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.dataset.theme = 'light';
  document.documentElement.lang = 'zh-CN';
  delete window.__MOCK_INSTALLED__;
  window.__MOCK_REQUESTS__ = [];
  resetSiteStore();
  resetHeaderSlots();
  installMockFetch();
  setViewport(1440);
});

afterEach(() => {
  cleanup();
});
