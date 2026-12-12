import { Button, Card, Input } from 'tdesign-react';
import { PageActions } from '../layouts/PageActions';

export default function SettingsPage(): JSX.Element {
  return (
    <div>
      <PageActions>
        <Button variant="outline">取消</Button>
        <Button theme="primary">保存</Button>
      </PageActions>

      <Card title="个人设置" bordered className="dashboard-card">
        <div className="form-grid">
          <label className="form-item">
            <span>姓名</span>
            <Input defaultValue="林知远" />
          </label>
          <label className="form-item">
            <span>邮箱</span>
            <Input defaultValue="lin.zhiyuan@example.com" />
          </label>
          <label className="form-item">
            <span>默认空间</span>
            <Input defaultValue="虹桥会员空间（HQ-01）" />
          </label>
          <label className="form-item">
            <span>语言</span>
            <Input defaultValue="中文（简体）" />
          </label>
        </div>
        <p className="detail-sub">以上为虚构演示数据，接入真实账号体系后由 /api/v1/me 提供。</p>
      </Card>
    </div>
  );
}
