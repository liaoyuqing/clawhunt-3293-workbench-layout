import { Button, Card } from 'tdesign-react';
import { PageActions } from '../layouts/PageActions';

const STEPS = [
  { index: '01', title: '提交准入申请', desc: '业务员在工作台登记企业信息与对接诉求' },
  { index: '02', title: '资质与背景核查', desc: '法务与运营双人复核，留存核查记录' },
  { index: '03', title: '评审会决议', desc: '每周三评审会，结论回写供应商档案' },
  { index: '04', title: '签署协议并归档', desc: '合同金额以「分」入账，附件同步知识库' }
];

export default function SopPage(): JSX.Element {
  return (
    <div>
      <PageActions>
        <Button variant="outline">导出流程</Button>
        <Button theme="primary">发起流程</Button>
      </PageActions>

      <Card title="SOP-07 · 会员企业准入评估流程" bordered className="dashboard-card">
        <p className="detail-sub">版本 v3.2 · 归口：会员运营中心 · 最近更新 2026-02-17</p>
        <ol className="sop-steps">
          {STEPS.map((step) => (
            <li key={step.index} className="sop-step">
              <span className="sop-index">{step.index}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}
