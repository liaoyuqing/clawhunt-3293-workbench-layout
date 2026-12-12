import { formatDateTime } from '../lib/format';

/** 页脚：构建版本号与构建时间（构建期注入，见 vite.config.ts）。 */
export default function AppFooter(): JSX.Element {
  return (
    <footer className="app-footer" data-testid="app-footer" data-version={__APP_VERSION__} data-build-time={__APP_BUILD_TIME__}>
      <span className="app-footer-brand">会员空间平台 · 会员运营工作台</span>
      <span className="app-footer-meta">
        <span data-testid="footer-version">版本 v{__APP_VERSION__}</span>
        <span className="app-footer-dot" aria-hidden="true">
          ·
        </span>
        <span data-testid="footer-build-time">构建于 {formatDateTime(__APP_BUILD_TIME__)}</span>
      </span>
    </footer>
  );
}
