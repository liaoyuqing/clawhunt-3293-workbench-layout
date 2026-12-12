import { registerHeaderSlot } from '../layouts/header-slots';
import NotificationBell from './NotificationBell';

/**
 * 宿主工程的插槽装配：注册顶栏通知铃铛。
 * 返回注销函数数组，便于测试或热替换时清理。
 */
export function installDemoExtensions(): Array<() => void> {
  return [registerHeaderSlot('notification', NotificationBell)];
}

export { default as NotificationBell } from './NotificationBell';
