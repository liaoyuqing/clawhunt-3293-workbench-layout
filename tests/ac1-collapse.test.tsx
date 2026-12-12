import { describe, expect, it } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from './helpers';
import { COLLAPSE_STORAGE_KEY, SIDEBAR_COLLAPSED_WIDTH, SIDEBAR_WIDTH } from '../src/layouts/constants';

describe('AC1 折叠导航后刷新仍为折叠', () => {
  it('点击折叠按钮：侧栏 232px → 64px，并把状态写入 localStorage', async () => {
    const user = userEvent.setup();
    const { router } = renderApp('/');

    const sidebar = await screen.findByTestId('app-sidebar');
    expect(sidebar).toHaveAttribute('data-collapsed', 'false');
    expect((sidebar as HTMLElement).style.width).toBe(SIDEBAR_WIDTH + 'px');

    await user.click(screen.getByTestId('sidebar-toggle'));

    await waitFor(() => expect(screen.getByTestId('app-sidebar')).toHaveAttribute('data-collapsed', 'true'));
    const collapsed = screen.getByTestId('app-sidebar') as HTMLElement;
    expect(collapsed.style.width).toBe(SIDEBAR_COLLAPSED_WIDTH + 'px');
    expect(window.localStorage.getItem(COLLAPSE_STORAGE_KEY)).toBe('1');
    expect(router.state.location.pathname).toBe('/');
  });

  it('重新挂载（等价于刷新）后仍为折叠', async () => {
    window.localStorage.setItem(COLLAPSE_STORAGE_KEY, '1');
    renderApp('/');

    const sidebar = await screen.findByTestId('app-sidebar');
    expect(sidebar).toHaveAttribute('data-collapsed', 'true');
    expect((sidebar as HTMLElement).style.width).toBe(SIDEBAR_COLLAPSED_WIDTH + 'px');
  });

  it('未折叠时刷新保持展开', async () => {
    renderApp('/');
    const sidebar = await screen.findByTestId('app-sidebar');
    expect(sidebar).toHaveAttribute('data-collapsed', 'false');
    expect(window.localStorage.getItem(COLLAPSE_STORAGE_KEY)).toBeNull();
  });
});
