/** 虚构演示数据：企业、联系人与金额均为编造，不含真实信息。 */
export interface Supplier {
  id: string;
  name: string;
  category: string;
  level: '战略' | '优选' | '观察';
  status: '合作中' | '洽谈中' | '已暂停';
  site: string;
  owner: string;
  updatedAt: string;
  intro: string;
}

export const SUPPLIERS: Supplier[] = [
  {
    id: 'SUP-2048',
    name: '云栖数据科技',
    category: '数据中台',
    level: '战略',
    status: '合作中',
    site: '虹桥会员空间',
    owner: '林知远',
    updatedAt: '2026-02-18',
    intro: '为会员企业提供指标口径治理与经营看板搭建，当前承接 3 个空间的报表需求。'
  },
  {
    id: 'SUP-2049',
    name: '澄明法务',
    category: '法务咨询',
    level: '优选',
    status: '合作中',
    site: '前滩会员空间',
    owner: '周敏',
    updatedAt: '2026-02-15',
    intro: '提供合同审阅与用工合规支持，按月驻场 2 天。'
  },
  {
    id: 'SUP-2050',
    name: '拓元供应链',
    category: '供应链',
    level: '优选',
    status: '洽谈中',
    site: '临港会员空间',
    owner: '陈默',
    updatedAt: '2026-02-11',
    intro: '面向会员企业的跨境物流与仓配方案，正在走准入评估。'
  },
  {
    id: 'SUP-2051',
    name: '星野设计',
    category: '品牌设计',
    level: '观察',
    status: '洽谈中',
    site: '虹桥会员空间',
    owner: '林知远',
    updatedAt: '2026-02-09',
    intro: '空间导视与活动视觉支持，已完成两轮比稿。'
  },
  {
    id: 'SUP-2052',
    name: '衡石咨询',
    category: '战略咨询',
    level: '优选',
    status: '已暂停',
    site: '前滩会员空间',
    owner: '周敏',
    updatedAt: '2026-01-28',
    intro: '产业资源梳理与招商策略，因项目排期暂缓。'
  },
  {
    id: 'SUP-2053',
    name: '青柏教育',
    category: '企业培训',
    level: '观察',
    status: '合作中',
    site: '临港会员空间',
    owner: '陈默',
    updatedAt: '2026-01-22',
    intro: '会员企业中层管理训练营，按季度交付。'
  }
];

export function findSupplier(id: string): Supplier | undefined {
  return SUPPLIERS.find((supplier) => supplier.id === id);
}

export interface Contract {
  id: string;
  title: string;
  /** 金额一律以「分」存整数 */
  amountCents: number;
  signedAt: string;
  status: '生效中' | '待签署' | '已归档';
}

export const SUPPLIER_CONTRACTS: Contract[] = [
  { id: 'CT-8801', title: '数据中台年度服务协议', amountCents: 12800000, signedAt: '2026-01-06', status: '生效中' },
  { id: 'CT-8802', title: '经营看板二期实施补充协议', amountCents: 4600000, signedAt: '2026-02-03', status: '待签署' },
  { id: 'CT-8790', title: '2025 年度指标口径梳理（已归档）', amountCents: 3200000, signedAt: '2025-08-19', status: '已归档' }
];
