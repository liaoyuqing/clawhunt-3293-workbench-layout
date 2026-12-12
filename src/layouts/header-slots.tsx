import { useSyncExternalStore, type ComponentType, type ReactNode } from 'react';

/**
 * 顶栏插槽注册表。
 * 用法：registerHeaderSlot('search', GlobalSearchEntry) —— 返回注销函数。
 * 注册后无需刷新，布局里的 <HeaderSlot name="search" /> 立即渲染新组件。
 */
type SlotComponent = ComponentType;
const slotMap = new Map<string, SlotComponent>();
const listeners = new Set<() => void>();

function emit(): void {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function registerHeaderSlot(name: string, component: SlotComponent): () => void {
  slotMap.set(name, component);
  emit();
  return () => {
    if (slotMap.get(name) === component) {
      slotMap.delete(name);
      emit();
    }
  };
}

export function getHeaderSlot(name: string): SlotComponent | undefined {
  return slotMap.get(name);
}

export function listHeaderSlots(): string[] {
  return Array.from(slotMap.keys());
}

/** 测试隔离用：清空全部插槽。 */
export function resetHeaderSlots(): void {
  slotMap.clear();
  emit();
}

export function useHeaderSlot(name: string): SlotComponent | undefined {
  return useSyncExternalStore(
    subscribe,
    () => slotMap.get(name),
    () => undefined
  );
}

export interface HeaderSlotProps {
  name: string;
  fallback?: ReactNode;
}

/** 插槽出口：有注册组件就渲染它，否则渲染 fallback。 */
export function HeaderSlot({ name, fallback = null }: HeaderSlotProps): JSX.Element {
  const Slot = useHeaderSlot(name);
  return <>{Slot ? <Slot /> : fallback}</>;
}
