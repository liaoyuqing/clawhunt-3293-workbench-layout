import { createContext, useContext, useEffect, useState, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';

/** 页面标题区右侧操作区的挂载点，由 BasicLayout 提供。 */
export interface PageActionsContextValue {
  actionsRef: RefObject<HTMLDivElement>;
}

export const PageActionsContext = createContext<PageActionsContextValue | null>(null);

/** 页面把自己的操作按钮传送到标题区右侧；未提供操作区时不渲染。 */
export function PageActions({ children }: { children: ReactNode }): JSX.Element | null {
  const context = useContext(PageActionsContext);
  const [host, setHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setHost(context?.actionsRef.current ?? null);
  }, [context]);

  if (!host) return null;
  return createPortal(children, host);
}
