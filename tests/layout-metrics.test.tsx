import { describe, expect, it } from 'vitest';
import { screen, within } from '@testing-library/react';
import { renderApp } from './helpers';
import {
  CONTENT_PADDING,
  HEADER_HEIGHT,
  MOBILE_BREAKPOINT,
  SIDEBAR_COLLAPSED_WIDTH,
  SIDEBAR_WIDTH,
  TABLET_BREAKPOINT
} from '../src/layouts/constants';

describe('外壳尺寸常量', () => {
  it('侧栏 232/64、顶栏 64、内容内边距 24、断点 1024/768', () => {
    expect(SIDEBAR_WIDTH).toBe(232);
    expect(SIDEBAR_COLLAPSED_WIDTH).toBe(64);
    expect(HEADER_HEIGHT).toBe(64);
    expect(CONTENT_PADDING).toBe(24);
    expect(TABLET_BREAKPOINT).toBe(1024);
    expect(MOBILE_BREAKPOINT).toBe(768);
  });
});

describe('BasicLayout 结构', () => {
  it('顶栏、内容区、页脚、页面标题区齐备', async () => {
    renderApp('/');

    expect(await screen.findByTestId('app-header')).toBeInTheDocument();
    expect(screen.getByTestId('app-content')).toHaveAttribute('data-padding', '24');
    expect(screen.getByTestId('app-footer')).toBeInTheDocument();
    expect(screen.getByTestId('page-title')).toHaveTextContent('工作台首页');
    expect(screen.getByTestId('breadcrumb')).toBeInTheDocument();
    expect(screen.getByTestId('site-switcher')).toBeInTheDocument();
    expect(screen.getByTestId('user-menu')).toBeInTheDocument();
  });

  it('页脚展示构建版本与构建时间', async () => {
    renderApp('/');
    expect(await screen.findByTestId('footer-version')).toHaveTextContent('版本 v1.0.0');
    expect(screen.getByTestId('footer-build-time')).toHaveTextContent('构建于 2026-01-01 00:00 UTC');
  });

  it('页面操作区由页面通过 PageActions 注入', async () => {
    renderApp('/');
    const actions = await screen.findByTestId('page-actions');
    expect(within(actions).getByText('导出周报')).toBeInTheDocument();
    expect(within(actions).getByText('新建工单')).toBeInTheDocument();
  });

  it('用户菜单包含个人设置/语言/主题/退出', async () => {
    const user = (await import('@testing-library/user-event')).default.setup();
    renderApp('/');
    await user.click(await screen.findByTestId('user-menu'));
    expect(await screen.findByTestId('user-menu-profile')).toHaveTextContent('个人设置');
    expect(screen.getByTestId('user-menu-language')).toHaveTextContent('切换语言');
    expect(screen.getByTestId('user-menu-theme')).toHaveTextContent('切换主题');
    expect(screen.getByTestId('user-menu-logout')).toHaveTextContent('退出登录');
  });
});

describe('BlankLayout 空白布局', () => {
  it('登录页走 BlankLayout，保留品牌与版本页脚', async () => {
    renderApp('/login');
    expect(await screen.findByTestId('blank-layout')).toBeInTheDocument();
    expect(screen.getByTestId('login-card')).toBeInTheDocument();
    expect(screen.queryByTestId('app-sidebar')).toBeNull();
    expect(screen.queryByTestId('app-header')).toBeNull();
    expect(screen.getByTestId('blank-footer')).toHaveTextContent('版本 v1.0.0');
  });

  it('未匹配路由展示 404 且仍用 BlankLayout', async () => {
    renderApp('/no-such-page');
    expect(await screen.findByTestId('not-found')).toBeInTheDocument();
    expect(screen.getByTestId('blank-layout')).toBeInTheDocument();
  });
});
