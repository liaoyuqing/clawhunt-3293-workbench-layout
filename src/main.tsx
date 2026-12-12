import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import 'tdesign-react/es/style/index.css';
import './styles/global.css';
import { appRoutes } from './router/routes';
import { installMockFetch } from './api/mock';
import { installDemoExtensions } from './extensions';
import { applyLocale, applyTheme, readLocale, readTheme } from './lib/preferences';

// 演示环境：浏览器内 mock /api，真实后端接入后删掉这一行即可。
installMockFetch();
// 业务方通过 registerHeaderSlot 往顶栏挂组件（这里注册一条通知铃铛作为示例）。
installDemoExtensions();
applyTheme(readTheme());
applyLocale(readLocale());

const router = createBrowserRouter(appRoutes);

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
