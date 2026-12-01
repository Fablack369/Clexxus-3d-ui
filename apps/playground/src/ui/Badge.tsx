import type { ReactNode } from 'react';

const tones = {
  neutral: 'border-cx-border text-cx-fg-muted',
  accent: 'border-[color-mix(in_srgb,var(--cx-accent)_45%,transparent)] text-cx-accent',
  success: 'border-[color-mix(in_srgb,var(--cx-success)_45%,transparent)] text-cx-success',
  warning: 'border-[color-mix(in_srgb,var(--cx-warning)_45%,transparent)] text-cx-warning',
};

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
