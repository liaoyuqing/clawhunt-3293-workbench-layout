import { describe, expect, it } from 'vitest';
import { act, screen, waitFor } from '@testing-library/react';
import { renderApp } from './helpers';
import { listHeaderSlots, registerHeaderSlot } from '../src/layouts/header-slots';

function ProbeBell(): JSX.Element {
  return <span data-testid="probe-bell">bell</span>;
}

function ProbeSearch(): JSX.Element {
  return <input data-testid="probe-search" aria-label="自定义搜索" />;
}

describe('registerHeaderSlot 顶栏插槽', () => {
  it('注册后立即渲染，注销后移除', async () => {
    const dispose = registerHeaderSlot('notification', ProbeBell);
    expect(listHeaderSlots()).toContain('notification');

    renderApp('/');
    expect(await screen.findByTestId('probe-bell')).toBeInTheDocument();
    expect(screen.getByTestId('header-slot-notification')).toContainElement(screen.getByTestId('probe-bell'));

    act(() => dispose());
    await waitFor(() => expect(screen.queryByTestId('probe-bell')).toBeNull());
    expect(listHeaderSlots()).not.toContain('notification');
  });

  it('search 插槽替换默认搜索框，⌘K 提示仍在', async () => {
    registerHeaderSlot('search', ProbeSearch);
    renderApp('/');

    expect(await screen.findByTestId('probe-search')).toBeInTheDocument();
    expect(screen.queryByTestId('app-search-input')).toBeNull();
    expect(screen.getByTestId('cmdk-hint')).toHaveTextContent('⌘K');
  });

  it('重复注册同名插槽以最后一次为准', async () => {
    const first = registerHeaderSlot('notification', ProbeBell);
    registerHeaderSlot('notification', ProbeSearch);
    renderApp('/');

    expect(await screen.findByTestId('probe-search')).toBeInTheDocument();
    first();
    // 后注册的组件仍然生效
    expect(screen.getByTestId('probe-search')).toBeInTheDocument();
  });
});
