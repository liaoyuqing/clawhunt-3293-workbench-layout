import { Button, Card, Tag } from 'tdesign-react';
import { useNavigate } from 'react-router-dom';
import { PageActions } from '../layouts/PageActions';

const GROUPS = [
  { name: '招商 SOP', count: 18, updated: '2026-02-17', tag: '本周更新' },
  { name: '会员运营手册', count: 42, updated: '2026-02-10', tag: '常用' },
  { name: '活动执行模板', count: 26, updated: '2026-01-30', tag: '' },
  { name: '合规与合同模板', count: 31, updated: '2026-01-22', tag: '' }
];

export default function LibraryPage(): JSX.Element {
  const navigate = useNavigate();
  return (
    <div>
      <PageActions>
        <Button variant="outline">新建分组</Button>
        <Button theme="primary">上传文档</Button>
      </PageActions>

      <div className="library-grid">
        {GROUPS.map((group) => (
          <Card key={group.name} bordered className="library-card">
            <div className="library-head">
              <h3>{group.name}</h3>
              {group.tag ? (
                <Tag size="small" variant="light" theme="success">
                  {group.tag}
                </Tag>
              ) : null}
            </div>
            <p className="library-count">{group.count} 篇文档</p>
            <p className="library-meta">最近更新 {group.updated}</p>
          </Card>
        ))}
      </div>

      <Card title="推荐阅读" bordered className="dashboard-card">
        <ul className="doc-list">
          <li onClick={() => navigate('/library/sop')} role="presentation" className="doc-item">
            <span>SOP-07 · 会员企业准入评估流程</span>
            <span className="table-muted">2026-02-17</span>
          </li>
          <li className="doc-item">
            <span>SOP-12 · 空间活动复盘模板</span>
            <span className="table-muted">2026-02-12</span>
          </li>
          <li className="doc-item">
            <span>会员空间服务标准（2026 版）</span>
            <span className="table-muted">2026-01-28</span>
          </li>
        </ul>
      </Card>
    </div>
  );
}
