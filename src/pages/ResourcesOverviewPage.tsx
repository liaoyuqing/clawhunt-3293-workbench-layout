import { Card, Tag } from 'tdesign-react';
import { Link } from 'react-router-dom';

const ENTRIES = [
  {
    to: '/resources/suppliers',
    title: '供应商库',
    desc: '准入评估、分级与合同附件，支持按名称与类别检索。',
    tag: '6 家在库'
  },
  {
    to: '/resources/suppliers/SUP-2048',
    title: '供应商详情（示例）',
    desc: '三级路由示例：资源对接 / 供应商库 / 供应商详情，面包屑逐级可返回。',
    tag: '三级路由'
  }
];

/** 资源对接首页：/resources 的 index 路由，二级面包屑的落点。 */
export default function ResourcesOverviewPage(): JSX.Element {
  return (
    <div className="resources-overview">
      <div className="library-grid">
        {ENTRIES.map((entry) => (
          <Card key={entry.to} bordered className="library-card">
            <div className="library-head">
              <h3>{entry.title}</h3>
              <Tag size="small" variant="light">
                {entry.tag}
              </Tag>
            </div>
            <p className="library-meta">{entry.desc}</p>
            <p className="library-meta">
              <Link className="table-link" to={entry.to}>
                进入
              </Link>
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
