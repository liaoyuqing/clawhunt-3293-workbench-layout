import { describe, expect, it } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from './helpers';
import { setViewport } from './viewport';

describe('响应式导航', () => {
  it('900px（<1024）自动折叠，不出现汉堡', async () => {
    setViewport(900);
    renderApp('/');

    const sidebar = await screen.findByTestId('app-sidebar');
    expect(sidebar).toHaveAttribute('data-collapsed', 'true');
    expect((sidebar as HTMLElement).style.width).toBe('64px');
    expect(screen.queryByTestId('nav-hamburger')).toBeNull();
  });

  it('600px（<768）导航改为抽屉，汉堡打开抽屉', async () => {
    setViewport(600);
    const user = userEvent.setup();
    renderApp('/');

    const shell = await screen.findByTestId('app-shell');
    expect(shell).toHaveAttribute('data-mobile', 'true');
    expect(screen.queryByTestId('app-sidebar')).toBeNull();

    await user.click(screen.getByTestId('nav-hamburger'));
    await waitFor(() => expect(screen.getByTestId('app-sidebar')).toBeInTheDocument());
  });

  it('375px 下仍可用抽屉导航', async () => {
    setViewport(375);
    const user = userEvent.setup();
    renderApp('/');

    expect(await screen.findByTestId('app-shell')).toHaveAttribute('data-mobile', 'true');
    await user.click(screen.getByTestId('nav-hamburger'));
    await waitFor(() => expect(screen.getByTestId('app-sidebar')).toBeInTheDocument());
    expect(screen.getByTestId('app-content')).toBeInTheDocument();
  });
});
