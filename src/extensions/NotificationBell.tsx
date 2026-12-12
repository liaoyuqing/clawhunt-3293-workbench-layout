import { Badge } from 'tdesign-react';
import { NotificationIcon } from '../layouts/icons';

/** 顶栏通知插槽的默认实现：未读 3 条。业务方可注册同名插槽替换。 */
export default function NotificationBell(): JSX.Element {
  return (
    <button type="button" className="icon-button" data-testid="notification-bell" aria-label="通知，3 条未读">
      <Badge count={3} maxCount={99}>
        <NotificationIcon />
      </Badge>
    </button>
  );
}
