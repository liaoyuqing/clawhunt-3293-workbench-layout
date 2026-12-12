import { Button, Card, Tag } from 'tdesign-react';
import { Link, Outlet, useParams } from 'react-router-dom';
import { PageActions } from '../layouts/PageActions';
import { SUPPLIERS, findSupplier } from '../data/suppliers';
import { EditIcon, LinkIcon } from '../layouts/icons';

const TIMELINE = [
  { date: '2026-02-18', text: '完成年度服务复盘，续签意向确认' },
  { date: '2026-01-06', text: '签署数据中台年度服务协议' },
  { date: '2025-12-20', text: '通过准入评估，进入优选供应商' }
];

export default function SupplierDetailPage(): JSX.Element {
  const { supplierId } = useParams<{ supplierId: string }>();
  const supplier = supplierId ? findSupplier(supplierId) : undefined;
  const fallback = SUPPLIERS[0];

  if (!supplier) {
    return (
      <Card bordered>
        <p>未找到供应商 {supplierId}。</p>
        <Link to="/resources/suppliers">返回供应商库</Link>
      </Card>
    );
  }

  return (
    <div className="supplier-detail">
      <PageActions>
        <Button variant="outline" icon={<EditIcon />}>
          编辑档案
        </Button>
        <Button theme="primary" icon={<LinkIcon />}>
          发起对接
        </Button>
      </PageActions>

      <Card bordered className="detail-card">
        <div className="detail-head">
          <div>
            <h2 className="detail-name" data-testid="supplier-name">
              {supplier.name}
            </h2>
            <p className="detail-sub">
              {supplier.id} · {supplier.category} · 负责人 {supplier.owner}
            </p>
          </div>
          <div className="detail-tags">
            <Tag variant="light" theme="success">
              {supplier.level}供应商
            </Tag>
            <Tag variant="outline">{supplier.status}</Tag>
          </div>
        </div>

        <p className="detail-intro">{supplier.intro}</p>

        <dl className="detail-grid">
          <div>
            <dt>所属空间</dt>
            <dd>{supplier.site}</dd>
          </div>
          <div>
            <dt>合作类别</dt>
            <dd>{supplier.category}</dd>
          </div>
          <div>
            <dt>最近更新</dt>
            <dd>{supplier.updatedAt}</dd>
          </div>
          <div>
            <dt>合同与附件</dt>
            <dd>
              <Link className="table-link" to={'/resources/suppliers/' + fallback.id + '/contracts'}>
                查看 {supplier.id} 的合同
              </Link>
            </dd>
          </div>
        </dl>
      </Card>

      <Card title="对接记录" bordered className="detail-card">
        <ul className="timeline">
          {TIMELINE.map((item) => (
            <li key={item.date} className="timeline-item">
              <span className="timeline-date">{item.date}</span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Outlet />
    </div>
  );
}
