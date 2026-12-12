import { Button, Card, Tag } from 'tdesign-react';
import { PageActions } from '../layouts/PageActions';
import { useWorkbenchSummary } from '../hooks/useSiteData';
import { useSiteId } from '../hooks/useSiteId';
import { findSpace } from '../api/spaces';
import { AddIcon, DownloadIcon } from '../layouts/icons';

const TASK_ITEMS = [
  { title: '审核「拓元供应链」准入资料', owner: '陈默', due: '今天 18:00' },
  { title: '补齐前滩空间 Q1 商机复盘', owner: '周敏', due: '明天 12:00' },
  { title: '确认会员大会场地与物料清单', owner: '林知远', due: '02-24' },
  { title: '同步 SOP-07 版本到知识库', owner: '林知远', due: '02-25' }
];

const ACTIVITY_ITEMS = [
  { time: '09:42', text: '云栖数据科技 提交了「经营看板」对接需求' },
  { time: '09:10', text: '前滩会员空间 新增 2 家会员企业' },
  { time: '08:55', text: '临港会员空间 完成本周资源对接排期' }
];

export default function DashboardPage(): JSX.Element {
  const siteId = useSiteId();
  const space = findSpace(siteId);
  const { data, loading, error } = useWorkbenchSummary();

  const metricCards = [
    { key: 'members', label: '会员企业', value: data?.metrics.members, suffix: '家' },
    { key: 'leads', label: '在谈商机', value: data?.metrics.leads, suffix: '条' },
    { key: 'tasks', label: '待办任务', value: data?.metrics.tasks, suffix: '项' },
    { key: 'docs', label: '知识库文档', value: data?.metrics.docs, suffix: '篇' }
  ];

  return (
    <div className="dashboard">
      <PageActions>
        <Button variant="outline" icon={<DownloadIcon />}>
          导出周报
        </Button>
        <Button theme="primary" icon={<AddIcon />}>
          新建工单
        </Button>
      </PageActions>

      <div className="stat-grid" data-testid="stat-grid">
        {metricCards.map((card) => (
          <Card key={card.key} bordered className="stat-card">
            <p className="stat-label">{card.label}</p>
            <p className="stat-value">
              {loading && card.value === undefined ? '—' : card.value}
              <span className="stat-suffix">{card.suffix}</span>
            </p>
            <p className="stat-hint">{space ? space.name : '—'} · 近 7 天</p>
          </Card>
        ))}
      </div>

      <div className="dashboard-grid">
        <Card title="今日待办" bordered className="dashboard-card">
          <ul className="task-list">
            {TASK_ITEMS.map((item) => (
              <li key={item.title} className="task-item">
                <span className="task-dot" aria-hidden="true" />
                <span className="task-title">{item.title}</span>
                <Tag variant="light" size="small">
                  {item.owner}
                </Tag>
                <span className="task-due">{item.due}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="最近动态" bordered className="dashboard-card">
          <ul className="activity-list">
            {ACTIVITY_ITEMS.map((item) => (
              <li key={item.time} className="activity-item">
                <span className="activity-time">{item.time}</span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div data-testid="data-source-card">
      <Card title="接口与空间上下文" bordered className="dashboard-card">
        <p className="data-source-line">
          当前空间：{data?.siteName ?? space?.name ?? '—'}（{space?.code ?? '—'}）
        </p>
        <p className="data-source-line">
          数据来源：
          <code>GET /api/v1/workbench/summary</code> · 请求头 <code>X-Site-Id: {siteId}</code>
        </p>
        <p className="data-source-line data-source-muted">
          {error ? '请求失败：' + error : loading ? '加载中…' : '最近更新：' + (data?.updatedAt ?? '—')}
        </p>
      </Card>
      </div>
    </div>
  );
}
