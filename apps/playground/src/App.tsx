import { TOKENS_VERSION } from 'clexxus-3d-ui';

/** Shell provisório da Etapa 1 — o playground completo chega na Etapa 6. */
export function App() {
  return (
    <main className="grid min-h-dvh place-items-center bg-[radial-gradient(ellipse_at_top,#1e2a4a,#0b0f1a_60%)] p-6">
      <div className="rounded-2xl border border-white/15 bg-white/5 px-10 py-8 text-center backdrop-blur-xl">
        <h1 className="text-2xl font-semibold tracking-tight">Clexxus 3D UI</h1>
        <p className="mt-2 text-sm text-white/60">
          Playground · tokens v{TOKENS_VERSION} · biblioteca conectada ✓
        </p>
      </div>
    </main>
  );
}
