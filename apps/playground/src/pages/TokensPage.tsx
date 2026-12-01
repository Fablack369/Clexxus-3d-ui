import { COLOR_VARS, useClexxusTheme, type SemanticColors } from 'clexxus-3d-ui';
import {
  blur,
  duration,
  easing,
  elevation,
  palette,
  radius,
  spring,
  springToLinear,
  toCssBezier,
} from 'clexxus-3d-ui/tokens';
import type { CSSProperties } from 'react';
import { CodeBlock } from '../ui/CodeBlock';
import { Section } from '../ui/Section';

const card = 'cx-surface rounded-cx-md p-3';

export default function TokensPage() {
  const { theme } = useClexxusTheme();
  return (
    <div className="grid grid-cols-1 gap-12">
      <header className="grid gap-3">
        <h1 className="m-0 text-3xl font-semibold tracking-tight md:text-4xl">Design tokens</h1>
        <p className="m-0 max-w-3xl text-cx-fg-muted">
          Fonte única em TypeScript que gera variáveis CSS, o tema do Tailwind e os valores usados
          por Motion, GSAP e three.js. Troque o tema na barra lateral — tudo abaixo é lido ao vivo.
        </p>
      </header>

      <Section id="cores" title={`Cores semânticas · tema ${theme.name}`}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {(Object.entries(COLOR_VARS) as [keyof SemanticColors, string][]).map(([key, cssVar]) => (
            <div key={key} className={card} data-cx-material="glass">
              <div
                className="h-12 rounded-cx-sm border border-cx-border"
                style={{ background: `var(${cssVar})` }}
              />
              <div className="mt-2 text-sm font-medium">{key}</div>
              <div className="font-mono text-[11px] text-cx-fg-muted">{cssVar}</div>
              <div className="font-mono text-[11px] text-cx-fg-subtle">{theme.colors[key]}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="paleta"
        title="Paleta primitiva"
        description="Base das cores semânticas — componentes não a usam diretamente."
      >
        <div className="grid gap-2">
          {Object.entries(palette).map(([hue, scale]) =>
            typeof scale === 'string' ? null : (
              <div
                key={hue}
                className="grid grid-cols-[80px_repeat(9,minmax(0,1fr))] items-center gap-1.5"
              >
                <span className="text-xs font-medium">{hue}</span>
                {Object.entries(scale).map(([step, value]) => (
                  <span
                    key={step}
                    title={`${hue}-${step} ${value}`}
                    className="h-9 rounded-md"
                    style={{ background: value }}
                  />
                ))}
              </div>
            ),
          )}
        </div>
      </Section>

      <Section id="forma" title="Raios e elevação">
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
          {Object.entries(radius).map(([k, v]) => (
            <div key={k} className="grid gap-1.5 text-center">
              <div
                className="h-14 bg-cx-accent"
                style={{ borderRadius: `var(--cx-radius-${k})` }}
              />
              <span className="text-xs font-medium">{k}</span>
              <span className="font-mono text-[11px] text-cx-fg-subtle">{v}px</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
          {Object.keys(elevation).map((level) => (
            <div
              key={level}
              className="grid h-20 place-items-center rounded-cx-md bg-cx-bg-elevated text-sm font-medium"
              style={{ boxShadow: `var(--cx-elevation-${level})` }}
            >
              {level}
            </div>
          ))}
        </div>
      </Section>

      <Section id="desfoque" title="Desfoque">
        <div className="relative overflow-hidden rounded-cx-xl p-6">
          <div
            aria-hidden
            className="absolute inset-0 bg-[repeating-linear-gradient(45deg,var(--cx-accent)_0_10px,transparent_10px_22px),radial-gradient(circle_at_30%_40%,var(--cx-accent-2),transparent_60%)] opacity-60"
          />
          <div className="relative grid grid-cols-3 gap-3 sm:grid-cols-7">
            {Object.entries(blur).map(([k, v]) => (
              <div
                key={k}
                className="grid h-20 place-items-center rounded-cx-md border border-cx-border bg-[color-mix(in_srgb,var(--cx-highlight)_8%,transparent)] text-center text-xs"
                style={{ backdropFilter: `blur(${v}px)`, WebkitBackdropFilter: `blur(${v}px)` }}
              >
                <span>
                  <strong className="block">{k}</strong>
                  <span className="font-mono text-cx-fg-muted">{v}px</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section
        id="movimento"
        title="Movimento"
        description="Curvas e molas compartilhadas por CSS, GSAP (e Motion, se o seu app usar); durações multiplicadas pela velocidade global."
      >
        <div className="grid gap-2.5">
          {Object.entries(easing).map(([name, curve]) => (
            <div
              key={name}
              className="cx-surface grid grid-cols-[110px_1fr] items-center gap-4 rounded-cx-md px-4 py-3 sm:grid-cols-[110px_220px_1fr]"
              data-cx-material="glass"
            >
              <span className="text-sm font-medium">{name}</span>
              <code className="hidden font-mono text-[11px] text-cx-fg-muted sm:block">
                {toCssBezier(curve)}
              </code>
              <span className="relative h-6 rounded-full bg-[color-mix(in_srgb,var(--cx-fg)_6%,transparent)]">
                <span
                  className="absolute top-1 left-1 size-4 rounded-full bg-cx-accent shadow-[0_0_14px_var(--cx-accent)] [animation:pg-travel_calc(var(--cx-duration-ambient)*var(--cx-motion-scale,1))_var(--pg-ease)_infinite_alternate]"
                  style={{ '--pg-ease': toCssBezier(curve) } as CSSProperties}
                />
              </span>
            </div>
          ))}
        </div>
        <div className="grid gap-2.5">
          <h3 className="m-0 text-sm font-semibold">
            Molas físicas em CSS puro (<code className="font-mono text-xs">--cx-spring-*</code>)
          </h3>
          {Object.entries(spring).map(([name, s]) => {
            const { durationMs } = springToLinear(s);
            return (
              <div
                key={name}
                className="cx-surface grid grid-cols-[110px_1fr] items-center gap-4 rounded-cx-md px-4 py-3 sm:grid-cols-[110px_220px_1fr]"
                data-cx-material="glass"
              >
                <span className="text-sm font-medium">{name}</span>
                <code className="hidden font-mono text-[11px] text-cx-fg-muted sm:block">
                  k={s.stiffness} c={s.damping} · {durationMs}ms
                </code>
                <span className="relative h-6 rounded-full bg-[color-mix(in_srgb,var(--cx-fg)_6%,transparent)]">
                  <span
                    className="absolute top-1 left-1 size-4 rounded-full bg-cx-accent-2 shadow-[0_0_14px_var(--cx-accent-2)] [animation:pg-travel_calc(var(--pg-dur)*var(--cx-motion-scale,1)*2.5)_var(--pg-ease)_infinite_alternate]"
                    style={
                      {
                        '--pg-ease': `var(--cx-spring-${name})`,
                        '--pg-dur': `var(--cx-spring-${name}-duration)`,
                      } as CSSProperties
                    }
                  />
                </span>
              </div>
            );
          })}
        </div>
        <div className="grid gap-2">
          {Object.entries(duration).map(([name, ms]) => (
            <div key={name} className="flex items-center gap-3 text-sm">
              <span className="w-20 font-medium">{name}</span>
              <span
                className="h-2 rounded-full bg-[linear-gradient(90deg,var(--cx-accent),var(--cx-accent-2))]"
                style={{ width: `${(ms / duration.ambient) * 70}%` }}
              />
              <span className="font-mono text-xs text-cx-fg-muted">{ms}ms</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="uso" title="Usando no seu projeto">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <CodeBlock
            title="CSS / Tailwind"
            code={`/* styles.css do seu app */
@import 'tailwindcss';
@import 'clexxus-3d-ui/theme.css';

/* classes: bg-cx-accent, text-cx-fg-muted,
   rounded-cx-lg, shadow-cx-3, ease-cx-out */`}
          />
          <CodeBlock
            title="TypeScript (Motion, GSAP, three.js)"
            code={`import { spring, gsapEase, duration } from 'clexxus-3d-ui/tokens';
import { useClexxusTheme } from 'clexxus-3d-ui';

<motion.div transition={spring.snappy} />;
gsap.to(mesh.position, { y: 1, ease: gsapEase.glide });
const { theme } = useClexxusTheme(); // theme.colors.accent`}
          />
        </div>
      </Section>
    </div>
  );
}
