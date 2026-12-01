import { lazy } from 'react';
import { MATERIAL_KINDS, useClexxusTheme } from 'clexxus-3d-ui';
import { GlassButton } from 'clexxus-3d-ui/glass-button';
import { GlassSwitch } from 'clexxus-3d-ui/glass-switch';
import { ClexxusCanvas } from 'clexxus-3d-ui/three';

const HeroScene = lazy(() => import('./scenes/HeroScene'));

const LABELS = {
  glass: 'Glass',
  liquid: 'Liquid Glass',
  neumorphic: 'Neumorphic',
  solid: 'Solid 3D',
};

/** Shell provisório (Etapa 2) — o playground completo chega na Etapa 6. */
export function App() {
  const { scheme, setTheme } = useClexxusTheme();
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden bg-(--cx-bg) p-6 text-(--cx-fg)">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 size-[36rem] rounded-full bg-[radial-gradient(circle,var(--cx-accent),transparent_62%)] opacity-70" />
        <div className="absolute -right-32 -bottom-48 size-[32rem] rounded-full bg-[radial-gradient(circle,var(--cx-accent-2),transparent_64%)] opacity-70" />
      </div>

      <div className="relative grid w-full max-w-4xl gap-8">
        <header className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Clexxus 3D UI</h1>
            <p className="mt-1 text-sm text-(--cx-fg-muted)">
              Playground · Etapa 5 — infraestrutura 3D
            </p>
          </div>
          <GlassSwitch
            label="Modo escuro"
            labelPosition="start"
            checked={scheme === 'dark'}
            onCheckedChange={(on) => setTheme(on ? 'dark' : 'light')}
          />
        </header>

        <section className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {MATERIAL_KINDS.map((kind) => (
            <div
              key={kind}
              className={kind === 'neumorphic' ? 'rounded-3xl bg-(--cx-neu-base) p-4' : 'contents'}
            >
              <div
                tabIndex={0}
                data-cx-material={kind}
                className="cx-surface cx-pressable grid h-36 cursor-pointer content-end rounded-2xl p-4 select-none"
              >
                <strong className="text-sm">{LABELS[kind]}</strong>
                <span className="text-xs opacity-70">data-cx-material="{kind}"</span>
              </div>
            </div>
          ))}
        </section>

        <section className="flex flex-wrap items-center gap-4">
          <GlassButton tone="accent">Glass</GlassButton>
          <GlassButton material="liquid" shape="pill">
            Liquid Glass
          </GlassButton>
          <div className="rounded-3xl bg-(--cx-neu-base) p-3">
            <GlassButton material="neumorphic">Neumorphic</GlassButton>
          </div>
          <GlassButton material="solid" tone="accent">
            Solid 3D
          </GlassButton>
          <GlassButton material="solid" tone="danger" loading loadingText="Excluindo…">
            Excluir
          </GlassButton>
        </section>

        <section className="flex flex-wrap items-center gap-6">
          <GlassSwitch label="Glass" defaultChecked />
          <GlassSwitch label="Liquid" material="liquid" tone="success" defaultChecked />
          <div className="rounded-3xl bg-(--cx-neu-base) px-4 py-3">
            <GlassSwitch label="Neumorphic" material="neumorphic" />
          </div>
          <GlassSwitch label="Solid" material="solid" tone="danger" defaultChecked />
        </section>

        <section
          className="cx-surface h-[380px] rounded-3xl"
          data-cx-material="glass"
          data-testid="scene"
        >
          <ClexxusCanvas
            label="Formas 3D de vidro, liquid glass e sólido"
            animate
            camera={{ position: [0, 0, 6] }}
          >
            <HeroScene />
          </ClexxusCanvas>
        </section>
      </div>
    </main>
  );
}
