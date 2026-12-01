import type { ReactNode } from 'react';

/** Área de visualização com fundo "aurora" para evidenciar transparência e refração. */
export function Stage({
  children,
  plate = false,
  className = '',
  minHeight = 300,
}: {
  children: ReactNode;
  plate?: boolean;
  className?: string;
  minHeight?: number;
}) {
  return (
    <div
      className={`relative isolate overflow-hidden rounded-cx-xl border border-cx-border bg-cx-bg ${className}`}
      style={{ minHeight }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-24 -left-16 size-80 rounded-full bg-[radial-gradient(circle,var(--cx-accent),transparent_62%)] opacity-60" />
        <div className="absolute -right-16 -bottom-28 size-96 rounded-full bg-[radial-gradient(circle,var(--cx-accent-2),transparent_64%)] opacity-60" />
        <div className="absolute top-1/3 left-1/3 h-40 w-72 rounded-full bg-[radial-gradient(ellipse,#f472b6,transparent_66%)] opacity-40" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--cx-fg)_6%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--cx-fg)_6%,transparent)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]" />
      </div>
      <div className="grid h-full place-items-center p-8" style={{ minHeight }}>
        {plate ? <div className="rounded-cx-2xl bg-(--cx-neu-base) p-8">{children}</div> : children}
      </div>
    </div>
  );
}
