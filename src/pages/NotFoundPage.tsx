import { Button } from 'tdesign-react';
import { useNavigate } from 'react-router-dom';

export default function NotFoundPage(): JSX.Element {
  const navigate = useNavigate();
  return (
    <div className="error-card" data-testid="not-found">
      <p className="error-code">404</p>
      <h1>页面不存在</h1>
      <p className="error-desc">链接可能已失效，或该页面尚未对当前空间开放。</p>
      <div className="error-actions">
        <Button variant="outline" onClick={() => navigate('/login')}>
          返回登录
        </Button>
        <Button theme="primary" onClick={() => navigate('/')}>
          回到工作台
        </Button>
      </div>
    </div>
  );
}
