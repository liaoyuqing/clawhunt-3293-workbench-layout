import { Outlet } from 'react-router-dom';

/** 资源对接的父级路由容器：内容由子路由提供。 */
export default function ResourcesPage(): JSX.Element {
  return <Outlet />;
}
