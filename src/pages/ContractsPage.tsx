import { Card, Tag } from 'tdesign-react';
import { useParams } from 'react-router-dom';
import { SUPPLIER_CONTRACTS } from '../data/suppliers';
import { formatCents } from '../lib/format';

/** 第四级路由：供应商详情下的合同与附件。 */
export default function ContractsPage(): JSX.Element {
  const { supplierId } = useParams<{ supplierId: string }>();
  return (
    <Card title="合同与附件" bordered className="detail-card" data-testid="contracts-card">
      <p className="detail-sub">供应商 {supplierId} · 金额以「分」存整数，页面展示时换算为元</p>
      <table className="data-table">
        <thead>
          <tr>
            <th>合同编号</th>
            <th>名称</th>
            <th>金额</th>
            <th>签署日期</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          {SUPPLIER_CONTRACTS.map((contract) => (
            <tr key={contract.id}>
              <td>{contract.id}</td>
              <td>{contract.title}</td>
              <td>{formatCents(contract.amountCents)}</td>
              <td className="table-muted">{contract.signedAt}</td>
              <td>
                <Tag variant="light" theme={contract.status === '生效中' ? 'success' : 'default'} size="small">
                  {contract.status}
                </Tag>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
