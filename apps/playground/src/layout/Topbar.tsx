import { componentRegistry } from 'clexxus-3d-ui/meta';
import type { Route } from '../lib/router';
import { Menu } from '../ui/icons';

function crumbs(route: Route): string[] {
  switch (route.name) {
    case 'component': {
      const meta = componentRegistry.find((c) => c.slug === route.slug);
      return ['Componentes', meta?.category ?? '', meta?.name ?? route.slug].filter(Boolean);
    }
    case 'tokens':
      return ['Design System', 'Tokens'];
    case 'materials':
      return ['Design System', 'Laboratório de materiais'];
    default:
      return ['Galeria'];
  }
}

export function Topbar({
  route,
  menuOpen,
  onMenu,
}: {
  route: Route;
  menuOpen: boolean;
  onMenu: () => void;
}) {
  const items = crumbs(route);
  return (
    <header className="sticky top-0 z-20 border-b border-cx-border bg-[color-mix(in_srgb,var(--cx-bg)_70%,transparent)] backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-5 lg:px-10">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          aria-controls="sidebar"
          className="size-9 rounded-md p-2 text-cx-fg-muted hover:text-cx-fg lg:hidden"
        >
          <Menu />
        </button>
        <nav aria-label="Trilha" className="min-w-0 flex-1">
          <ol className="m-0 flex list-none items-center gap-2 p-0 text-sm">
            {items.map((item, i) => (
              <li key={item} className="flex min-w-0 items-center gap-2">
                {i > 0 && <span className="text-cx-fg-subtle">/</span>}
                <span
                  className={`truncate ${i === items.length - 1 ? 'font-medium text-cx-fg' : 'text-cx-fg-muted'}`}
                  aria-current={i === items.length - 1 ? 'page' : undefined}
                >
                  {item}
                </span>
              </li>
            ))}
          </ol>
        </nav>
        {import.meta.env.VITE_STORYBOOK_URL && (
          <a
            href={import.meta.env.VITE_STORYBOOK_URL}
            className="rounded-md px-2.5 py-1.5 text-sm text-cx-fg-muted no-underline hover:text-cx-fg"
          >
            Storybook
          </a>
        )}
        <a
          href="https://github.com/Fablack369/Clexxus-3d-ui"
          target="_blank"
          rel="noreferrer"
          className="rounded-md px-2.5 py-1.5 text-sm text-cx-fg-muted no-underline hover:text-cx-fg"
        >
          GitHub
        </a>
      </div>
    </header>
  );
}
