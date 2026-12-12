import { useRef } from 'react';
import { HeaderSlot } from './header-slots';
import Breadcrumbs from './Breadcrumbs';
import SiteSwitcher from './SiteSwitcher';
import UserMenu from './UserMenu';
import { MenuIcon, SearchIcon } from './icons';

export interface HeaderBarProps {
  collapsed: boolean;
  isMobile: boolean;
  onToggleCollapse: () => void;
  onOpenDrawer: () => void;
}

/** 默认的全局搜索入口；可用 registerHeaderSlot('search', …) 替换。 */
function DefaultSearchEntry(): JSX.Element {
  return (
    <label className="app-search">
      <SearchIcon />
      <input data-testid="app-search-input" type="search" placeholder="搜索工单、会员、资源" aria-label="全局搜索" />
    </label>
  );
}

export default function HeaderBar({ collapsed, isMobile, onToggleCollapse, onOpenDrawer }: HeaderBarProps): JSX.Element {
  const searchRef = useRef<HTMLDivElement>(null);

  return (
    <header className="app-header" data-testid="app-header">
      <div className="app-header-left">
        <button
          type="button"
          className="icon-button"
          data-testid={isMobile ? 'nav-hamburger' : 'sidebar-toggle'}
          aria-label={isMobile ? '打开导航抽屉' : collapsed ? '展开侧边导航' : '折叠侧边导航'}
          aria-expanded={isMobile ? undefined : !collapsed}
          onClick={isMobile ? onOpenDrawer : onToggleCollapse}
        >
          {isMobile ? <MenuIcon /> : collapsed ? <MenuIcon /> : <MenuIcon />}
        </button>
        {isMobile ? null : <Breadcrumbs />}
      </div>

      <div className="app-header-right" ref={searchRef}>
        <div className="header-slot header-slot-search" data-testid="header-slot-search">
          <HeaderSlot name="search" fallback={<DefaultSearchEntry />} />
        </div>
        <kbd className="cmdk-hint" data-testid="cmdk-hint" title="按 ⌘K / Ctrl+K 聚焦搜索">
          ⌘K
        </kbd>
        <div className="header-slot" data-testid="header-slot-notification">
          <HeaderSlot name="notification" />
        </div>
        <SiteSwitcher />
        <span className="header-divider" aria-hidden="true" />
        <UserMenu />
      </div>
    </header>
  );
}
