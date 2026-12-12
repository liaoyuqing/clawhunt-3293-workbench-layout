import { describe, expect, it } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from './helpers';
import { SITE_STORAGE_KEY } from '../src/layouts/constants';

function summaryCalls() {
  return (window.__MOCK_REQUESTS__ ?? []).filter((entry) => entry.url.startsWith('/api/v1/workbench/summary'));
}

describe('AC3 切换空间后下一个请求使用新的 X-Site-Id', () => {
  it('切换后重新请求，请求头为 site-0002', async () => {
    const user = userEvent.setup();
    renderApp('/');

    await screen.findByTestId('data-source-card');
    await waitFor(() => expect(summaryCalls().length).toBeGreaterThan(0));
    expect(summaryCalls()[0].siteId).toBe('site-0001');
    expect(screen.getByTestId('current-site-name').textContent).toBe('虹桥会员空间');
    expect(screen.getByTestId('data-source-card').textContent).toContain('X-Site-Id: site-0001');

    await user.click(screen.getByTestId('site-switcher'));
    await user.click(await screen.findByTestId('site-option-site-0002'));

    await waitFor(() => {
      const calls = summaryCalls();
      expect(calls.length).toBeGreaterThan(1);
      expect(calls[calls.length - 1].siteId).toBe('site-0002');
    });

    expect(window.localStorage.getItem(SITE_STORAGE_KEY)).toBe('site-0002');
    expect(screen.getByTestId('current-site-name').textContent).toBe('前滩会员空间');
    await waitFor(() => expect(screen.getByTestId('data-source-card').textContent).toContain('X-Site-Id: site-0002'));
    expect(screen.getByTestId('site-switch-toast')).toBeInTheDocument();

    // 数据确实刷新：前滩空间会员企业 96 - 11 = 85
    await waitFor(() => expect(screen.getByTestId('stat-grid').textContent).toContain('85'));
  });

  it('切换空间后本地偏好保留，重新挂载仍用新空间', async () => {
    const user = userEvent.setup();
    const first = renderApp('/');
    await screen.findByTestId('data-source-card');
    await user.click(screen.getByTestId('site-switcher'));
    await user.click(await screen.findByTestId('site-option-site-0003'));
    await waitFor(() => expect(window.localStorage.getItem(SITE_STORAGE_KEY)).toBe('site-0003'));
    first.unmount();

    renderApp('/');
    expect(await screen.findByTestId('current-site-name')).toHaveTextContent('临港会员空间');
    await waitFor(() => expect(summaryCalls().some((entry) => entry.siteId === 'site-0003')).toBe(true));
  });
});
