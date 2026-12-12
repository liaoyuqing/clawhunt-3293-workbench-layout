import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Avatar } from 'tdesign-react';
import { LogoutIcon, PaletteIcon, TranslateIcon, UserCircleIcon } from './icons';
import { applyLocale, applyTheme, readLocale, readTheme, type LocaleCode, type ThemeMode } from '../lib/preferences';

/** 顶栏用户菜单：个人设置、切换语言、切换主题、退出登录。 */
export default function UserMenu(): JSX.Element {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>(() => readTheme());
  const [locale, setLocale] = useState<LocaleCode>(() => readLocale());
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [open]);

  const toggleTheme = () => {
    const next: ThemeMode = theme === 'light' ? 'dark' : 'light';
    applyTheme(next);
    setTheme(next);
    setOpen(false);
  };

  const toggleLocale = () => {
    const next: LocaleCode = locale === 'zh-CN' ? 'en-US' : 'zh-CN';
    applyLocale(next);
    setLocale(next);
    setOpen(false);
  };

  return (
    <div className="user-menu" ref={wrapRef}>
      <button
        type="button"
        className="user-menu-trigger"
        data-testid="user-menu"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="用户菜单"
        onClick={() => setOpen((prev) => !prev)}
      >
        <Avatar size="36px" className="user-avatar">
          林
        </Avatar>
        <span className="user-meta">
          <strong>林知远</strong>
          <small>运营管理员</small>
        </span>
      </button>

      {open ? (
        <div className="user-menu-panel" role="menu" data-testid="user-menu-panel">
          <div className="user-menu-profile">
            <strong>林知远</strong>
            <small>lin.zhiyuan@example.com（虚构演示账号）</small>
          </div>
          <button
            type="button"
            role="menuitem"
            className="user-menu-item"
            data-testid="user-menu-profile"
            onClick={() => {
              setOpen(false);
              navigate('/settings');
            }}
          >
            <UserCircleIcon /> 个人设置
          </button>
          <button type="button" role="menuitem" className="user-menu-item" data-testid="user-menu-language" onClick={toggleLocale}>
            <TranslateIcon /> 切换语言：{locale === 'zh-CN' ? '中文' : 'English'}
          </button>
          <button type="button" role="menuitem" className="user-menu-item" data-testid="user-menu-theme" onClick={toggleTheme}>
            <PaletteIcon /> 切换主题：{theme === 'light' ? '浅色' : '深色'}
          </button>
          <div className="user-menu-divider" />
          <button
            type="button"
            role="menuitem"
            className="user-menu-item is-danger"
            data-testid="user-menu-logout"
            onClick={() => {
              setOpen(false);
              navigate('/login');
            }}
          >
            <LogoutIcon /> 退出登录
          </button>
        </div>
      ) : null}
    </div>
  );
}
