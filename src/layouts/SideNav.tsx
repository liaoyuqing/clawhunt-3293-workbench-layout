import { useMemo, useState } from 'react';
import { Menu } from 'tdesign-react';
import type { MenuValue } from 'tdesign-react/es/menu/type';
import { useLocation, useNavigate } from 'react-router-dom';
import { APP_NAME, SIDEBAR_COLLAPSED_WIDTH, SIDEBAR_WIDTH } from './constants';
import { DashboardIcon, LinkIcon, BookIcon, TaskIcon, SettingIcon, BuildingIcon } from './icons';

const { MenuItem, SubMenu } = Menu;

export interface SideNavProps {
  collapsed?: boolean;
  inDrawer?: boolean;
}

/** 左侧导航：宽度 232 / 折叠 64，折叠后仅保留图标，展开状态由 BasicLayout 传入。 */
export default function SideNav({ collapsed = false, inDrawer = false }: SideNavProps = {}): JSX.Element {
  const navigate = useNavigate();
  const location = useLocation();
  const [openKeys, setOpenKeys] = useState<Array<string | number>>(['resources']);

  const active = useMemo(() => {
    if (location.pathname.startsWith('/resources')) return location.pathname;
    if (location.pathname.startsWith('/library/sop')) return '/library/sop';
    if (location.pathname.startsWith('/library')) return '/library';
    if (location.pathname.startsWith('/settings')) return '/settings';
    return '/';
  }, [location.pathname]);

  const width = inDrawer ? '100%' : collapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH;

  return (
    <aside
      className={'app-sidebar' + (collapsed ? ' is-collapsed' : '')}
      data-testid="app-sidebar"
      data-collapsed={collapsed ? 'true' : 'false'}
      style={{ width }}
    >
      <div className="app-brand">
        <img className="app-brand-logo" src="/brand/logo.svg" alt="会员空间平台标志" width={32} height={32} />
        {collapsed ? null : (
          <span className="app-brand-text">
            <strong>{APP_NAME}</strong>
            <small>会员运营工作台</small>
          </span>
        )}
      </div>

      <nav className="app-nav" aria-label="主导航">
        <Menu
          theme="light"
          value={active}
          collapsed={collapsed}
          expanded={openKeys}
          onChange={(value: MenuValue) => {
            const next = String(value);
            if (next.startsWith('/')) navigate(next);
          }}
          onExpand={(values: Array<MenuValue>) => setOpenKeys(values)}
        >
          <MenuItem value="/" icon={<DashboardIcon />}>
            工作台
          </MenuItem>
          <SubMenu value="resources" title="资源对接" icon={<LinkIcon />}>
            <MenuItem value="/resources" icon={<LinkIcon />}>
              资源对接总览
            </MenuItem>
            <MenuItem value="/resources/suppliers" icon={<BuildingIcon />}>
              供应商库
            </MenuItem>
          </SubMenu>
          <MenuItem value="/library" icon={<BookIcon />}>
            知识库
          </MenuItem>
          <MenuItem value="/library/sop" icon={<TaskIcon />}>
            SOP 工作台
          </MenuItem>
          <MenuItem value="/settings" icon={<SettingIcon />}>
            设置
          </MenuItem>
        </Menu>
      </nav>

      <div className="app-sidebar-footer">内部工作台 · v{__APP_VERSION__}</div>
    </aside>
  );
}
