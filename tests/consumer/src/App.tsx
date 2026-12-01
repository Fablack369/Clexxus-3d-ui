import { ClexxusThemeProvider, createTheme, materialVars, useClexxusTheme } from 'clexxus-3d-ui';
import { GlassButton } from 'clexxus-3d-ui/glass-button';
import { GlassSwitch } from 'clexxus-3d-ui/glass-switch';
import { ClexxusCanvas } from 'clexxus-3d-ui/three';
import { spring, gsapEase } from 'clexxus-3d-ui/tokens';
import { lazy, useState } from 'react';

const Scene = lazy(() => import('./Scene'));
const brand = createTheme({ name: 'brand', colors: { accent: '#ff5c8a' } });

function Content() {
  const { scheme, setTheme } = useClexxusTheme();
  const [on, setOn] = useState(true);
  return (
    <main className="grid min-h-dvh place-items-center gap-6 bg-cx-bg p-10 text-cx-fg">
      <p data-testid="tokens">{`${spring.snappy.stiffness}|${gsapEase.glide}`}</p>
      <div className="flex gap-4">
        <GlassButton tone="accent" onClick={() => setTheme(scheme === 'dark' ? 'light' : 'dark')}>
          Tema: {scheme}
        </GlassButton>
        <GlassButton material="solid" tone="accent">
          Sólido
        </GlassButton>
        <GlassSwitch label="Ativo" checked={on} onCheckedChange={setOn} />
      </div>
      <div
        className="cx-surface rounded-cx-lg p-6 shadow-cx-3"
        data-cx-material="glass"
        style={materialVars('glass', { blur: 30 })}
      >
        Superfície com Tailwind do consumidor (rounded-cx-lg, shadow-cx-3)
      </div>
      <div className="h-64 w-[560px]">
        <ClexxusCanvas label="Cena de teste" mount="immediate">
          <Scene />
        </ClexxusCanvas>
      </div>
    </main>
  );
}

export function App() {
  const [useBrand] = useState(false);
  return (
    <ClexxusThemeProvider theme={useBrand ? brand : undefined} defaultTheme="dark" scope="document">
      <Content />
    </ClexxusThemeProvider>
  );
}
