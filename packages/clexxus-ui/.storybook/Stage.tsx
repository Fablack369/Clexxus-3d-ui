import type { ReactNode } from 'react';
import './stage.css';

export type StageVariant = 'aurora' | 'plain' | 'none';

/**
 * Palco das stories: fundo do tema + formas coloridas para evidenciar
 * transparência, desfoque e refração dos materiais.
 */
export function Stage({
  variant = 'aurora',
  inDocs = false,
  centered = true,
  children,
}: {
  variant?: StageVariant;
  inDocs?: boolean;
  centered?: boolean;
  children: ReactNode;
}) {
  if (variant === 'none') return <>{children}</>;
  return (
    <div
      className="sb-stage"
      data-variant={variant}
      data-docs={inDocs || undefined}
      data-centered={centered || undefined}
    >
      {variant === 'aurora' && (
        <div className="sb-stage__art" aria-hidden>
          <span className="sb-stage__blob sb-stage__blob--a" />
          <span className="sb-stage__blob sb-stage__blob--b" />
          <span className="sb-stage__blob sb-stage__blob--c" />
          <span className="sb-stage__grid" />
        </div>
      )}
      <div className="sb-stage__content">{children}</div>
    </div>
  );
}
