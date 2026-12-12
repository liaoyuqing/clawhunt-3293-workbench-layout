import type { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import { formatDateTime } from '../lib/format';
import { APP_NAME } from './constants';

export interface BlankLayoutProps {
  /** 不通过路由嵌套时可直接传入页面内容（404 等兜底页）。 */
  children?: ReactNode;
}

/** 空白布局：登录页与错误页使用，只保留品牌与页脚。 */
export default function BlankLayout({ children }: BlankLayoutProps = {}): JSX.Element {
  return (
    <div className="blank-layout" data-testid="blank-layout">
      <header className="blank-header">
        <img src="/brand/logo.svg" alt="会员空间平台标志" width={32} height={32} />
        <span>{APP_NAME}</span>
      </header>

      <main className="blank-main">{children ?? <Outlet />}</main>

      <footer className="blank-footer" data-testid="blank-footer">
        <span>版本 v{__APP_VERSION__}</span>
        <span aria-hidden="true">·</span>
        <span>构建于 {formatDateTime(__APP_BUILD_TIME__)}</span>
      </footer>
    </div>
  );
}
