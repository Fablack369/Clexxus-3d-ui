import { GlassButton } from 'clexxus-3d-ui/glass-button';
import { componentRegistry } from 'clexxus-3d-ui/meta';
import { previews } from '../previews/registry';
import { Badge } from '../ui/Badge';
import { ArrowRight, Swatch } from '../ui/icons';

export function GalleryPage() {
  const categories = [...new Set(componentRegistry.map((c) => c.category))];
  return (
    <div className="grid grid-cols-1 gap-14">
      <header className="grid grid-cols-1 justify-items-start gap-6 pt-4">
        <Badge tone="accent">v0.1 · primeira entrega</Badge>
        <div className="grid gap-3">
          <h1 className="m-0 max-w-3xl text-4xl leading-[1.1] font-semibold tracking-tight md:text-5xl">
            Componentes de vidro, luz e profundidade para React.
          </h1>
          <p className="m-0 max-w-2xl text-base text-cx-fg-muted md:text-lg">
            Glassmorphism, Liquid Glass, Neumorphism e 3D guiados por um único design system. CSS
            primeiro, WebGL só onde agrega.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <GlassButton
            size="lg"
            material="solid"
            tone="accent"
            trailingIcon={<ArrowRight />}
            onClick={() =>
              document.getElementById('componentes')?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Explorar componentes
          </GlassButton>
          <GlassButton
            size="lg"
            leadingIcon={<Swatch />}
            onClick={() => (window.location.hash = '#/tokens')}
          >
            Design tokens
          </GlassButton>
        </div>
        <dl className="m-0 grid max-w-xl grid-cols-3 gap-4 pt-2">
          {[
            [String(componentRegistry.length), 'componentes'],
            ['4', 'materiais'],
            ['2', 'temas + custom'],
          ].map(([n, label]) => (
            <div key={label}>
              <dt className="sr-only">{label}</dt>
              <dd className="m-0 text-2xl font-semibold">{n}</dd>
              <dd className="m-0 text-xs text-cx-fg-muted">{label}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div id="componentes" className="grid scroll-mt-20 grid-cols-1 gap-12">
        {categories.map((cat) => (
          <section key={cat} aria-labelledby={`cat-${cat}`} className="grid grid-cols-1 gap-4">
            <h2
              id={`cat-${cat}`}
              className="m-0 text-sm font-semibold tracking-[0.08em] text-cx-fg-muted uppercase"
            >
              {cat}
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {componentRegistry
                .filter((c) => c.category === cat)
                .map((c) => (
                  <a
                    key={c.slug}
                    href={`#/components/${c.slug}`}
                    className="cx-surface group grid overflow-hidden rounded-cx-xl text-cx-fg no-underline transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cx-focus"
                    data-cx-material="glass"
                  >
                    <div
                      className="pointer-events-none grid h-40 place-items-center border-b border-cx-border bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--cx-accent)_18%,transparent),transparent_70%)]"
                      aria-hidden
                      inert
                    >
                      {previews[c.slug]?.thumbnail()}
                    </div>
                    <div className="grid gap-2 p-5">
                      <div className="flex items-center gap-2">
                        <h3 className="m-0 text-base font-semibold">{c.name}</h3>
                        <Badge>{c.status}</Badge>
                        <Badge tone={c.usesWebGL ? 'accent' : 'success'}>
                          {c.usesWebGL ? 'WebGL' : 'CSS'}
                        </Badge>
                      </div>
                      <p className="m-0 line-clamp-3 text-sm text-cx-fg-muted">{c.description}</p>
                      <code className="mt-1 font-mono text-xs text-cx-fg-subtle">
                        {c.importPath}
                      </code>
                    </div>
                  </a>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
