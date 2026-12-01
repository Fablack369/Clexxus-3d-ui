import { ClexxusThemeProvider } from 'clexxus-3d-ui';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Sidebar } from './layout/Sidebar';
import { Topbar } from './layout/Topbar';
import { usePreferences } from './lib/preferences';
import { useRoute } from './lib/router';
import { GalleryPage } from './pages/GalleryPage';

// Páginas secundárias sob demanda.
const ComponentPage = lazy(() => import('./pages/ComponentPage'));
const TokensPage = lazy(() => import('./pages/TokensPage'));
const MaterialsPage = lazy(() => import('./pages/MaterialsPage'));

function Page() {
  const route = useRoute();
  switch (route.name) {
    case 'component':
      return <ComponentPage key={route.slug} slug={route.slug} />;
    case 'tokens':
      return <TokensPage />;
    case 'materials':
      return <MaterialsPage />;
    default:
      return <GalleryPage />;
  }
}

export function App() {
  const route = useRoute();
  const [prefs, setPrefs] = usePreferences();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [route]);

  return (
    <ClexxusThemeProvider
      theme={prefs.theme}
      onThemeChange={(t) => typeof t === 'string' && t !== 'system' && setPrefs({ theme: t })}
      speed={prefs.speed}
      reducedMotion={prefs.reducedMotion}
      scope="document"
    >
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
        className="sr-only z-50 rounded-md bg-cx-accent px-3 py-2 text-cx-accent-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-48 left-1/4 size-[40rem] rounded-full bg-[radial-gradient(circle,var(--cx-accent),transparent_62%)] opacity-25" />
        <div className="absolute right-0 -bottom-64 size-[44rem] rounded-full bg-[radial-gradient(circle,var(--cx-accent-2),transparent_64%)] opacity-25" />
      </div>

      <Sidebar
        route={route}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        prefs={prefs}
        onPrefs={setPrefs}
      />

      <div className="lg:pl-72">
        <Topbar route={route} menuOpen={menuOpen} onMenu={() => setMenuOpen(true)} />
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto max-w-6xl px-5 py-10 outline-none lg:px-10"
        >
          <Suspense
            fallback={
              <div className="h-96 animate-pulse rounded-cx-xl bg-[color-mix(in_srgb,var(--cx-fg)_5%,transparent)]" />
            }
          >
            <Page />
          </Suspense>
        </main>
      </div>
    </ClexxusThemeProvider>
  );
}
