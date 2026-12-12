import { useEffect, useRef, useState } from 'react';
import { CheckIcon, ChevronDownIcon } from './icons';
import { SPACES, findSpace } from '../api/spaces';
import { setSiteId } from '../api/site-store';
import { useSiteId } from '../hooks/useSiteId';

/**
 * 空间切换下拉：列出当前用户可访问的空间。
 * 切换后写入 X-Site-Id 的来源 store，订阅该 store 的页面数据会自动重新请求。
 */
export default function SiteSwitcher(): JSX.Element {
  const siteId = useSiteId();
  const space = findSpace(siteId);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleSelect = (nextId: string) => {
    setOpen(false);
    if (nextId === siteId) return;
    setSiteId(nextId);
    setToast('已切换空间，当前页数据已按新的 X-Site-Id 重新加载');
  };

  return (
    <div className="site-switcher" ref={wrapRef}>
      <button
        type="button"
        className="site-switcher-trigger"
        data-testid="site-switcher"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={'当前空间：' + (space?.name ?? '未选择') + '，点击切换'}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="site-dot" aria-hidden="true" />
        <span className="site-name" data-testid="current-site-name">
          {space?.name ?? '选择空间'}
        </span>
        <span className="site-code">{space?.code}</span>
        <ChevronDownIcon className={open ? 'is-open' : undefined} />
      </button>

      {open ? (
        <div className="site-menu" role="menu" data-testid="site-menu" aria-label="可访问的空间">
          <p className="site-menu-title">我参与的空间</p>
          {SPACES.map((item) => {
            const selected = item.id === siteId;
            return (
              <button
                key={item.id}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                className={'site-menu-item' + (selected ? ' is-active' : '')}
                data-testid={'site-option-' + item.id}
                onClick={() => handleSelect(item.id)}
              >
                <span className="site-menu-item-main">
                  <strong>{item.name}</strong>
                  <small>
                    {item.city} · {item.code}
                  </small>
                </span>
                {selected ? <CheckIcon /> : null}
              </button>
            );
          })}
        </div>
      ) : null}

      {toast ? (
        <div className="site-toast" role="status" data-testid="site-switch-toast">
          {toast}
        </div>
      ) : null}
    </div>
  );
}
