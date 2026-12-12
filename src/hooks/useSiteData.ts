import { useEffect, useState } from 'react';
import { request } from '../api/http';
import { useSiteId } from './useSiteId';

export interface WorkbenchSummary {
  siteId: string;
  siteName: string;
  updatedAt: string;
  metrics: { members: number; leads: number; tasks: number; docs: number };
}

interface State {
  loading: boolean;
  data: WorkbenchSummary | null;
  error: string | null;
}

/**
 * 工作台概览：依赖当前空间 id，切换空间后自动重新请求，
 * 请求头由 request() 统一注入 X-Site-Id。
 */
export function useWorkbenchSummary(): State {
  const siteId = useSiteId();
  const [state, setState] = useState<State>({ loading: true, data: null, error: null });

  useEffect(() => {
    let alive = true;
    setState((prev) => ({ ...prev, loading: true, error: null }));
    request<WorkbenchSummary>('/api/v1/workbench/summary')
      .then((data) => {
        if (alive) setState({ loading: false, data, error: null });
      })
      .catch((error: unknown) => {
        if (alive) setState({ loading: false, data: null, error: error instanceof Error ? error.message : String(error) });
      });
    return () => {
      alive = false;
    };
  }, [siteId]);

  return state;
}
