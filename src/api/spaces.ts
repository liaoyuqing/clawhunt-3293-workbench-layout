/** 当前用户可访问的空间（会员空间）。数据当前来自本地 mock，对接点见 README。 */
export interface Space {
  id: string;
  name: string;
  code: string;
  city: string;
}

export const SPACES: Space[] = [
  { id: 'site-0001', name: '虹桥会员空间', code: 'HQ-01', city: '上海 · 虹桥' },
  { id: 'site-0002', name: '前滩会员空间', code: 'PD-02', city: '上海 · 前滩' },
  { id: 'site-0003', name: '临港会员空间', code: 'LG-03', city: '上海 · 临港' }
];

export const DEFAULT_SITE_ID = SPACES[0].id;

export function findSpace(id: string): Space | undefined {
  return SPACES.find((space) => space.id === id);
}
