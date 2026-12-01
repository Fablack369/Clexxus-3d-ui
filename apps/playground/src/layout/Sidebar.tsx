import { componentRegistry } from 'clexxus-3d-ui/meta';
import { GlassSwitch } from 'clexxus-3d-ui/glass-switch';
import { useState, type ReactNode } from 'react';
import { SegmentedField } from '../controls/fields';
import type { Preferences } from '../lib/preferences';
import { isSameRoute, routeHref, type Route } from '../lib/router';
import { Cube, Grid, Layers, Search, Swatch, X } from '../ui/icons';

const CATEGORY_ICON: Record<string, ReactNode> = {
  Ações: <Grid />,
  Formulários: <Layers />,
  '3D': <Cube />,
};

function NavLink({
  route,
  current,
  children,
  onNavigate,
}: {
  route: Route;
  current: Route;
  children: ReactNode;
  onNavigate: () => void;
}) {
  const active = isSameRoute(route, current);
  return (
    <a
      href={routeHref(route)}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={`flex items-center gap-2.5 rounded-cx-sm px-3 py-2 text-sm no-underline transition-colors focus-visible:outline-2 focus-visible:outline-cx-focus ${
        active
          ? 'bg-[color-mix(in_srgb,var(--cx-accent)_16%,transparent)] font-medium text-cx-fg'
          : 'text-cx-fg-muted hover:bg-[color-mix(in_srgb,var(--cx-fg)_6%,transparent)] hover:text-cx-fg'
      }`}
    >
      {children}
    </a>
  );
}

function NavGroup({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-0.5">
      <div className="flex items-center gap-2 px-3 pt-4 pb-1.5 text-[11px] font-semibold tracking-[0.08em] text-cx-fg-subtle uppercase">
        {icon && <span className="size-3.5">{icon}</span>}
        {title}
      </div>
      {children}
    </div>
  );
}

export function Sidebar({
  route,
  open,
  onClose,
  prefs,
  onPrefs,
}: {
  route: Route;
  open: boolean;
  onClose: () => void;
  prefs: Preferences;
  onPrefs: (p: Partial<Preferences>) => void;
}) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const matches = componentRegistry.filter(
    (c) => !q || c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q),
  );
  const categories = [...new Set(matches.map((c) => c.category))];

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}
      <aside
        id="sidebar"
        aria-label="Navegação principal"
        className={`cx-surface fixed inset-y-0 left-0 z-40 flex w-72 flex-col rounded-none border-y-0 border-l-0 transition-transform duration-300 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        data-cx-material="glass"
      >
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <a
            href="#/"
            onClick={onClose}
            className="flex items-center gap-2.5 text-cx-fg no-underline"
          >
            <span className="grid size-8 place-items-center rounded-[10px] bg-[linear-gradient(135deg,var(--cx-accent),var(--cx-accent-2))] shadow-cx-2">
              <span className="size-3.5 rounded-full bg-white/80" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight">Clexxus 3D UI</span>
              <span className="block text-[11px] text-cx-fg-subtle">Playground</span>
            </span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="size-8 rounded-md p-1.5 text-cx-fg-muted lg:hidden"
            aria-label="Fechar menu"
          >
            <X />
          </button>
        </div>

        <div className="px-4">
          <label className="relative block">
            <span className="sr-only">Buscar componentes</span>
            <span className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-cx-fg-subtle">
              <Search />
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar componentes…"
              className="w-full rounded-cx-sm border border-cx-border bg-[color-mix(in_srgb,var(--cx-bg)_55%,transparent)] py-2 pr-3 pl-9 text-sm text-cx-fg outline-none placeholder:text-cx-fg-subtle focus-visible:border-cx-accent"
            />
          </label>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          <NavGroup title="Visão geral">
            <NavLink route={{ name: 'gallery' }} current={route} onNavigate={onClose}>
              <span className="size-4">
                <Grid />
              </span>
              Galeria
            </NavLink>
          </NavGroup>

          {categories.map((cat) => (
            <NavGroup key={cat} title={cat} icon={CATEGORY_ICON[cat]}>
              {matches
                .filter((c) => c.category === cat)
                .map((c) => (
                  <NavLink
                    key={c.slug}
                    route={{ name: 'component', slug: c.slug }}
                    current={route}
                    onNavigate={onClose}
                  >
                    {c.name}
                    {c.usesWebGL && (
                      <span className="ml-auto text-[10px] font-semibold text-cx-accent">
                        WebGL
                      </span>
                    )}
                  </NavLink>
                ))}
            </NavGroup>
          ))}
          {matches.length === 0 && (
            <p className="px-3 pt-4 text-sm text-cx-fg-subtle">Nenhum componente encontrado.</p>
          )}

          <NavGroup title="Design System" icon={<Swatch />}>
            <NavLink route={{ name: 'tokens' }} current={route} onNavigate={onClose}>
              Tokens
            </NavLink>
            <NavLink route={{ name: 'materials' }} current={route} onNavigate={onClose}>
              Laboratório de materiais
            </NavLink>
          </NavGroup>
        </nav>

        <div className="grid gap-3.5 border-t border-cx-border px-5 py-4">
          <GlassSwitch
            size="sm"
            fullWidth
            labelPosition="start"
            label={<span className="text-xs font-medium text-cx-fg-muted">Tema escuro</span>}
            checked={prefs.theme === 'dark'}
            onCheckedChange={(on) => onPrefs({ theme: on ? 'dark' : 'light' })}
          />
          <GlassSwitch
            size="sm"
            fullWidth
            labelPosition="start"
            label={<span className="text-xs font-medium text-cx-fg-muted">Reduzir movimento</span>}
            checked={prefs.reducedMotion === 'always'}
            onCheckedChange={(on) => onPrefs({ reducedMotion: on ? 'always' : 'user' })}
          />
          <SegmentedField
            label="Velocidade das animações"
            value={`${prefs.speed}×`}
            options={['0.5×', '1×', '2×', '4×']}
            onChange={(v) => onPrefs({ speed: parseFloat(v) })}
          />
        </div>
      </aside>
    </>
  );
}
