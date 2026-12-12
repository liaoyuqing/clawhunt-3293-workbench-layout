import { useEffect, useMemo, useRef, useState } from 'react';
import { Drawer } from 'tdesign-react';
import { Outlet, useLocation, useMatches } from 'react-router-dom';
import { useViewportWidth } from '../hooks/useViewportWidth';
import { useSiteId } from '../hooks/useSiteId';
import { findSpace } from '../api/spaces';
import SideNav from './SideNav';
import HeaderBar from './HeaderBar';
import AppFooter from './AppFooter';
import { PageActionsContext } from './PageActions';
import { readCollapsePreference, writeCollapsePreference } from './collapse-preference';
import { DRAWER_WIDTH, MOBILE_BREAKPOINT, TABLET_BREAKPOINT } from './constants';
import type { RouteMeta } from '../router/route-meta';

/**
 * 工作台主布局：
 * 侧边导航 232 / 折叠 64（localStorage 记忆）、顶栏 64、内容区 24 内边距、
 * 面包屑由路由 meta 生成、顶栏插槽、空间切换、响应式（<1024 自动折叠，<768 抽屉）。
 */
export default function BasicLayout(): JSX.Element {
  const width = useViewportWidth();
  const isMobile = width < MOBILE_BREAKPOINT;
  const [collapsed, setCollapsed] = useState<boolean>(
    () => readCollapsePreference() || (typeof window !== 'undefined' && window.innerWidth < TABLET_BREAKPOINT)
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const actionsRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const matches = useMatches();
  const siteId = useSiteId();
  const space = findSpace(siteId);

  const pageMeta = useMemo(() => {
    let meta: RouteMeta = {};
    matches.forEach((match) => {
      const handle = match.handle as { meta?: RouteMeta } | undefined;
      if (handle?.meta) meta = { ...meta, ...handle.meta };
    });
    return meta;
  }, [matches]);

  // <1024 自动折叠（不影响用户在宽屏下的手动偏好）
  useEffect(() => {
    if (width < TABLET_BREAKPOINT) setCollapsed(true);
  }, [width]);

  // 路由切换或回到桌面宽度时收起抽屉
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMobile) setDrawerOpen(false);
  }, [isMobile]);

  // ⌘K / Ctrl+K 聚焦全局搜索
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        document.querySelector<HTMLInputElement>('[data-testid="app-search-input"]')?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleCollapse = () => {
    const next = !collapsed;
    setCollapsed(next);
    writeCollapsePreference(next);
  };

  const actionsContext = useMemo(() => ({ actionsRef }), []);

  return (
    <div className={'app-shell' + (isMobile ? ' is-mobile' : '')} data-testid="app-shell" data-mobile={isMobile ? 'true' : 'false'}>
      {isMobile ? null : <SideNav collapsed={collapsed} />}

      <div className="app-main">
        <HeaderBar collapsed={collapsed} isMobile={isMobile} onToggleCollapse={toggleCollapse} onOpenDrawer={() => setDrawerOpen(true)} />

        <main className="app-content" data-testid="app-content" data-padding="24">
          <PageActionsContext.Provider value={actionsContext}>
            <div className="page-header" data-testid="page-header">
              <div className="page-heading">
                <div className="page-title-row">
                  <h1 className="page-title" data-testid="page-title">
                    {pageMeta.title ?? ''}
                  </h1>
                  <span className="page-site-tag" data-testid="page-site-tag" title="当前空间">
                    {space ? space.name + ' · ' + space.code : '未选择空间'}
                  </span>
                </div>
                {pageMeta.description ? <p className="page-description">{pageMeta.description}</p> : null}
              </div>
              <div className="page-actions" data-testid="page-actions" ref={actionsRef} />
            </div>

            <div className="page-body" data-testid="page-body">
              <Outlet />
            </div>
          </PageActionsContext.Provider>
        </main>

        <AppFooter />
      </div>

      {isMobile ? (
        <Drawer
          visible={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          placement="left"
          size={DRAWER_WIDTH + 'px'}
          header={null}
          footer={null}
          className="app-nav-drawer"
        >
          <SideNav collapsed={false} inDrawer />
        </Drawer>
      ) : null}
    </div>
  );
}
