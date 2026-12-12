import { useMatches, useNavigate } from 'react-router-dom';
import { Breadcrumb } from 'tdesign-react';
import type { RouteMeta } from '../router/route-meta';

const { BreadcrumbItem } = Breadcrumb;

export interface Crumb {
  title: string;
  path: string;
}

export interface CrumbResult {
  items: Crumb[];
  truncated: boolean;
}

export const MAX_BREADCRUMB_LEVELS = 4;

/**
 * 由路由 meta 生成面包屑：只取带 handle.meta.title 的匹配层级。
 * 超过 4 级时保留首级 + 最后 3 级，中间以省略号代替（可点击层级仍为 4）。
 */
export function buildCrumbs(matches: ReadonlyArray<{ pathname: string; handle?: unknown }>): CrumbResult {
  const all: Crumb[] = [];
  matches.forEach((match) => {
    const handle = match.handle as { meta?: RouteMeta } | undefined;
    const title = handle?.meta?.title;
    if (title) all.push({ title, path: match.pathname });
  });
  if (all.length > MAX_BREADCRUMB_LEVELS) {
    return { items: [all[0], ...all.slice(-(MAX_BREADCRUMB_LEVELS - 1))], truncated: true };
  }
  return { items: all, truncated: false };
}

/** 面包屑：每一级都可点击返回（末级点击回到自身）。 */
export default function Breadcrumbs(): JSX.Element | null {
  const matches = useMatches();
  const navigate = useNavigate();
  const { items, truncated } = buildCrumbs(matches);

  if (items.length === 0) return null;

  const nodes: JSX.Element[] = [];
  items.forEach((item, index) => {
    if (truncated && index === 1) {
      nodes.push(
        <BreadcrumbItem key="__ellipsis">
          <span className="crumb-ellipsis" data-testid="breadcrumb-ellipsis">
            …
          </span>
        </BreadcrumbItem>
      );
    }
    const isLast = index === items.length - 1;
    nodes.push(
      <BreadcrumbItem key={item.path + '#' + index}>
        <button
          type="button"
          className={'crumb-link' + (isLast ? ' is-current' : '')}
          data-testid={'breadcrumb-item-' + index}
          aria-current={isLast ? 'page' : undefined}
          title={item.title}
          onClick={() => navigate(item.path)}
        >
          {item.title}
        </button>
      </BreadcrumbItem>
    );
  });

  return (
    <nav className="app-breadcrumbs" aria-label="面包屑" data-testid="breadcrumb">
      <Breadcrumb maxItemWidth="180px">{nodes}</Breadcrumb>
    </nav>
  );
}
