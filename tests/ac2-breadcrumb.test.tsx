import { describe, expect, it } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from './helpers';
import { buildCrumbs } from '../src/layouts/Breadcrumbs';

const CRUMB_ITEMS = /^breadcrumb-item-/;

describe('AC2 三级嵌套路由面包屑', () => {
  it('显示 3 级，且每级可点击返回', async () => {
    const user = userEvent.setup();
    const { router } = renderApp('/resources/suppliers/SUP-2048');

    await screen.findByTestId('breadcrumb');
    const items = await screen.findAllByTestId(CRUMB_ITEMS);
    expect(items).toHaveLength(3);
    expect(items.map((item) => item.textContent)).toEqual(['资源对接', '供应商库', '供应商详情']);
    expect(screen.getByTestId('page-title').textContent).toBe('供应商详情');

    // 第 1 级：回到资源对接首页
    await user.click(items[0]);
    await waitFor(() => expect(router.state.location.pathname).toBe('/resources'));
    await waitFor(() => expect(screen.getByTestId('page-title').textContent).toBe('资源对接'));

    // 第 2 级：回到供应商库列表
    await router.navigate('/resources/suppliers/SUP-2048');
    const level3 = await screen.findAllByTestId(CRUMB_ITEMS);
    await user.click(level3[1]);
    await waitFor(() => expect(router.state.location.pathname).toBe('/resources/suppliers'));
    await waitFor(() => expect(screen.getByTestId('suppliers-table')).toBeInTheDocument());

    // 第 3 级：末级同样可点击，停留在当前页
    await router.navigate('/resources/suppliers/SUP-2048');
    const level3Again = await screen.findAllByTestId(CRUMB_ITEMS);
    await user.click(level3Again[2]);
    await waitFor(() => expect(router.state.location.pathname).toBe('/resources/suppliers/SUP-2048'));
  });

  it('四级路由显示 4 级', async () => {
    renderApp('/resources/suppliers/SUP-2048/contracts');
    const items = await screen.findAllByTestId(CRUMB_ITEMS);
    expect(items.map((item) => item.textContent)).toEqual(['资源对接', '供应商库', '供应商详情', '合同与附件']);
  });

  it('超过 4 级时保留首级与末 3 级', () => {
    const matches = ['A', 'B', 'C', 'D', 'E'].map((title) => ({
      pathname: '/' + title.toLowerCase(),
      handle: { meta: { title } }
    }));
    const { items, truncated } = buildCrumbs(matches);
    expect(truncated).toBe(true);
    expect(items.map((item) => item.title)).toEqual(['A', 'C', 'D', 'E']);
  });
});
