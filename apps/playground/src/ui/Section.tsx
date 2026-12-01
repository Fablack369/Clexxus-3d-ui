import type { ReactNode } from 'react';

export function Section({
  id,
  title,
  description,
  children,
}: {
  id?: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-title` : undefined}
      className="grid min-w-0 grid-cols-1 gap-4"
    >
      <div>
        <h2
          id={id ? `${id}-title` : undefined}
          className="m-0 text-lg font-semibold tracking-tight"
        >
          {title}
        </h2>
        {description && <p className="mt-1 mb-0 text-sm text-cx-fg-muted">{description}</p>}
      </div>
      {children}
    </section>
  );
}
