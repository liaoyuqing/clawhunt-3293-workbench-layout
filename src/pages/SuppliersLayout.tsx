import { Outlet } from 'react-router-dom';

/** 供应商库的父级路由容器（面包屑「供应商库」对应这一层）。 */
export default function SuppliersLayout(): JSX.Element {
  return <Outlet />;
}
