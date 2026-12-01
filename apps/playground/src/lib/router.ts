import { useSyncExternalStore } from 'react';

/** Roteador por hash (#/rota) — sem dependências e compatível com qualquer hospedagem estática. */
export type Route =
  | { name: 'gallery' }
  | { name: 'component'; slug: string }
  | { name: 'tokens' }
  | { name: 'materials' };

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};

const currentPath = () => window.location.hash.replace(/^#/, '') || '/';

export function parseRoute(path: string): Route {
  const [, first, second] = path.split('/');
  if (first === 'components' && second) return { name: 'component', slug: second };
  if (first === 'tokens') return { name: 'tokens' };
  if (first === 'materials') return { name: 'materials' };
  return { name: 'gallery' };
}

export function useRoute(): Route {
  return parseRoute(useSyncExternalStore(subscribe, currentPath, () => '/'));
}

export const routeHref = (route: Route): string => {
  switch (route.name) {
    case 'component':
      return `#/components/${route.slug}`;
    case 'tokens':
      return '#/tokens';
    case 'materials':
      return '#/materials';
    default:
      return '#/';
  }
};

export const isSameRoute = (a: Route, b: Route) => routeHref(a) === routeHref(b);
