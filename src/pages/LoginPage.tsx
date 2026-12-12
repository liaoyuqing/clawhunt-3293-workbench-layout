import { Button, Input } from 'tdesign-react';
import { useNavigate } from 'react-router-dom';

export default function LoginPage(): JSX.Element {
  const navigate = useNavigate();
  return (
    <form
      className="login-card"
      data-testid="login-card"
      onSubmit={(event) => {
        event.preventDefault();
        navigate('/');
      }}
    >
      <h1>登录会员空间工作台</h1>
      <p className="login-sub">演示环境：任意账号密码可直接进入工作台（示例表单）。</p>
      <label className="form-item">
        <span>账号</span>
        <Input defaultValue="demo.operator" />
      </label>
      <label className="form-item">
        <span>密码</span>
        <Input type="password" defaultValue="demo-password" />
      </label>
      <Button type="submit" theme="primary" block>
        进入工作台
      </Button>
      <p className="login-hint">真实登录由统一身份服务提供，本单只交付布局外壳。</p>
    </form>
  );
}
