import type { ReactNode } from 'react';

/**
 * Pôster CSS exibido enquanto o 3D carrega e como fallback quando o 3D não está
 * disponível (sem WebGL, contexto perdido, desativado). Usa os mesmos tokens do tema.
 */
export function CanvasPoster({ children }: { children?: ReactNode }) {
  return (
    <div className="cx-canvas__poster" aria-hidden={children == null || undefined}>
      {children ?? (
        <>
          <span className="cx-canvas__poster-glow" />
          <span className="cx-surface cx-canvas__poster-orb" data-cx-material="glass" />
        </>
      )}
    </div>
  );
}
