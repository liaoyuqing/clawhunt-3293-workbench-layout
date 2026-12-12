import { useMemo, useState } from 'react';
import { Button, Card, Input, Tag } from 'tdesign-react';
import { Link, useNavigate } from 'react-router-dom';
import { PageActions } from '../layouts/PageActions';
import { SUPPLIERS } from '../data/suppliers';
import { DownloadIcon, FilterIcon, SearchIcon } from '../layouts/icons';

const LEVEL_THEME: Record<string, 'success' | 'warning' | 'default'> = {
  战略: 'success',
  优选: 'warning',
  观察: 'default'
};

export default function SuppliersPage(): JSX.Element {
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState('');

  const rows = useMemo(() => {
    const trimmed = keyword.trim();
    if (!trimmed) return SUPPLIERS;
    return SUPPLIERS.filter((supplier) => supplier.name.includes(trimmed) || supplier.category.includes(trimmed));
  }, [keyword]);

  return (
    <div className="suppliers-page">
      <PageActions>
        <Button variant="outline" icon={<DownloadIcon />}>
          导出名单
        </Button>
        <Button theme="primary">新增供应商</Button>
      </PageActions>

      <Card bordered className="table-card">
        <div className="table-toolbar">
          <Input
            className="table-search"
            value={keyword}
            onChange={(value) => setKeyword(value)}
            placeholder="搜索企业名称或类别"
            prefixIcon={<SearchIcon />}
            clearable
          />
          <Button variant="outline" icon={<FilterIcon />}>
            筛选
          </Button>
        </div>

        <table className="data-table" data-testid="suppliers-table">
          <thead>
            <tr>
              <th>企业名称</th>
              <th>类别</th>
              <th>等级</th>
              <th>状态</th>
              <th>所属空间</th>
              <th>负责人</th>
              <th>最近更新</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((supplier) => (
              <tr key={supplier.id}>
                <td>
                  <Link className="table-link" to={'/resources/suppliers/' + supplier.id}>
                    {supplier.name}
                  </Link>
                  <span className="table-sub">{supplier.id}</span>
                </td>
                <td>{supplier.category}</td>
                <td>
                  <Tag variant="light" theme={LEVEL_THEME[supplier.level]} size="small">
                    {supplier.level}
                  </Tag>
                </td>
                <td>{supplier.status}</td>
                <td>{supplier.site}</td>
                <td>{supplier.owner}</td>
                <td className="table-muted">{supplier.updatedAt}</td>
              </tr>
            ))}
            {rows.length === 0 ? (
              <tr>
                <td colSpan={7} className="table-empty">
                  没有匹配的供应商
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>

        <div className="table-footer">
          <span>共 {rows.length} 条 · 数据为虚构演示数据</span>
          <Button variant="text" onClick={() => navigate('/resources/suppliers/SUP-2048')}>
            查看示例详情
          </Button>
        </div>
      </Card>
    </div>
  );
}
