import type { RouteObject } from 'react-router-dom';
import BasicLayout from '../layouts/BasicLayout';
import BlankLayout from '../layouts/BlankLayout';
import DashboardPage from '../pages/DashboardPage';
import ResourcesPage from '../pages/ResourcesPage';
import ResourcesOverviewPage from '../pages/ResourcesOverviewPage';
import SuppliersLayout from '../pages/SuppliersLayout';
import SuppliersPage from '../pages/SuppliersPage';
import SupplierDetailPage from '../pages/SupplierDetailPage';
import ContractsPage from '../pages/ContractsPage';
import LibraryPage from '../pages/LibraryPage';
import SopPage from '../pages/SopPage';
import SettingsPage from '../pages/SettingsPage';
import LoginPage from '../pages/LoginPage';
import NotFoundPage from '../pages/NotFoundPage';

/**
 * 路由表：面包屑、页面标题区都由每一层的 handle.meta 生成（见 layouts/Breadcrumbs.tsx）。
 * 层级深度示例：/ → resources → suppliers → :supplierId → contracts（4 级）。
 */
export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <BasicLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
        handle: { meta: { title: '工作台首页', description: '会员空间运营概览：待办、动态与关键指标。' } }
      },
      {
        path: 'resources',
        element: <ResourcesPage />,
        handle: { meta: { title: '资源对接', description: '供应商、合同与对接记录的入口。' } },
        children: [
          { index: true, element: <ResourcesOverviewPage /> },
          {
            path: 'suppliers',
            element: <SuppliersLayout />,
            handle: { meta: { title: '供应商库', description: '按准入等级维护的供应商名录。' } },
            children: [
              { index: true, element: <SuppliersPage /> },
              {
                path: ':supplierId',
                element: <SupplierDetailPage />,
                handle: { meta: { title: '供应商详情', description: '档案、对接记录与合同。' } },
                children: [
                  {
                    path: 'contracts',
                    element: <ContractsPage />,
                    handle: { meta: { title: '合同与附件' } }
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        path: 'library',
        element: <LibraryPage />,
        handle: { meta: { title: '知识库', description: 'SOP、运营手册与活动模板。' } }
      },
      {
        path: 'library/sop',
        element: <SopPage />,
        handle: { meta: { title: 'SOP 工作台', description: '会员企业准入评估流程（SOP-07）。' } }
      },
      {
        path: 'settings',
        element: <SettingsPage />,
        handle: { meta: { title: '个人设置', description: '账号、默认空间与语言偏好。' } }
      }
    ]
  },
  {
    path: '/login',
    element: <BlankLayout />,
    children: [{ index: true, element: <LoginPage /> }]
  },
  {
    path: '*',
    element: (
      <BlankLayout>
        <NotFoundPage />
      </BlankLayout>
    )
  }
];
