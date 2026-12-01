/**
 * Componentes de documentação dos tokens (Storybook). Leem os tokens TS e
 * exibem as variáveis CSS ao vivo — trocar o tema na barra atualiza tudo.
 */
import type { CSSProperties } from 'react';
import { COLOR_VARS } from '../themes/cssVars';
import { useClexxusTheme } from '../themes/useClexxusTheme';
import type { SemanticColors } from '../themes/types';
import { blur } from '../tokens/blur';
import { palette } from '../tokens/colors';
import {
  duration,
  easing,
  spring,
  springToLinear,
  toCssBezier,
  type CubicBezier,
} from '../tokens/motion';
import { radius } from '../tokens/radius';
import { elevation } from '../tokens/shadow';
import { transparency } from '../tokens/transparency';
import './docs.css';

const card = 'cx-surface cxd-card';

export function SemanticColorsDoc() {
  const { theme } = useClexxusTheme();
  return (
    <section className="cxd">
      <div>
        <h3>Cores semânticas · tema {theme.name}</h3>
        <div className="cxd-grid">
          {(Object.entries(COLOR_VARS) as [keyof SemanticColors, string][]).map(([key, cssVar]) => (
            <div key={key} className={card} data-cx-material="glass">
              <div className="cxd-swatch" style={{ background: `var(${cssVar})` }} />
              <div className="cxd-label">{key}</div>
              <div className="cxd-meta">{cssVar}</div>
              <div className="cxd-meta">{theme.colors[key]}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PaletteDoc() {
  return (
    <section className="cxd">
      <h3>Paleta primitiva</h3>
      {Object.entries(palette).map(([hue, scale]) =>
        typeof scale === 'string' ? null : (
          <div key={hue} className="cxd-palette">
            <div className="cxd-label">{hue}</div>
            {Object.entries(scale).map(([step, value]) => (
              <div key={step} title={`--cx-color-${hue}-${step}: ${value}`}>
                <div className="cxd-chip" style={{ background: value }} />
                <div className="cxd-meta">{step}</div>
              </div>
            ))}
          </div>
        ),
      )}
    </section>
  );
}

export function ShapeDoc() {
  return (
    <section className="cxd">
      <div>
        <h3>Raios (--cx-radius-*)</h3>
        <div className="cxd-grid" style={{ '--cxd-min': '110px' } as CSSProperties}>
          {Object.entries(radius).map(([k, v]) => (
            <div key={k} className={card} data-cx-material="glass">
              <div
                className="cxd-swatch"
                style={{
                  borderRadius: `var(--cx-radius-${k})`,
                  background: 'var(--cx-accent)',
                  height: 64,
                }}
              />
              <div className="cxd-label">{k}</div>
              <div className="cxd-meta">{v}px</div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3>Elevação (--cx-elevation-*)</h3>
        <div className="cxd-grid" style={{ '--cxd-min': '140px' } as CSSProperties}>
          {Object.keys(elevation).map((level) => (
            <div
              key={level}
              className="cxd-card"
              style={{
                background: 'var(--cx-bg-elevated)',
                boxShadow: `var(--cx-elevation-${level})`,
                height: 90,
              }}
            >
              <div className="cxd-label">{level}</div>
              <div className="cxd-meta">shadow-{level}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TransparencyDoc() {
  return (
    <section className="cxd">
      <div>
        <h3>Desfoque (--cx-blur-*)</h3>
        <div className="cxd-grid" style={{ '--cxd-min': '120px' } as CSSProperties}>
          {Object.entries(blur).map(([k, v]) => (
            <div
              key={k}
              className="cxd-card"
              style={{
                height: 90,
                backdropFilter: `blur(var(--cx-blur-${k}))`,
                WebkitBackdropFilter: `blur(var(--cx-blur-${k}))`,
                background: 'color-mix(in srgb, var(--cx-highlight) 6%, transparent)',
                border: '1px solid var(--cx-border)',
              }}
            >
              <div className="cxd-label">{k}</div>
              <div className="cxd-meta">{v}px</div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3>Transparência (--cx-alpha-*)</h3>
        <div className="cxd-grid" style={{ '--cxd-min': '110px' } as CSSProperties}>
          {Object.entries(transparency).map(([k, v]) => (
            <div
              key={k}
              className="cxd-card"
              style={{
                height: 80,
                background: `color-mix(in srgb, var(--cx-highlight) ${v * 100}%, transparent)`,
                border: '1px solid var(--cx-border)',
              }}
            >
              <div className="cxd-label" style={{ mixBlendMode: 'difference', color: '#fff' }}>
                {k}
              </div>
              <div className="cxd-meta">{v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BezierPlot({ curve }: { curve: CubicBezier }) {
  const [x1, y1, x2, y2] = curve;
  const s = 56;
  const pad = 14;
  const p = (x: number, y: number) => `${pad + x * s},${pad + (1 - y) * s}`;
  return (
    <svg width={s + pad * 2} height={s + pad * 2} aria-hidden>
      <rect x={pad} y={pad} width={s} height={s} fill="none" stroke="var(--cx-border)" />
      <path
        d={`M${p(0, 0)} C${p(x1, y1)} ${p(x2, y2)} ${p(1, 1)}`}
        fill="none"
        stroke="var(--cx-accent)"
        strokeWidth={2.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MotionDoc() {
  return (
    <section className="cxd">
      <div>
        <h3>Curvas de movimento (--cx-ease-*)</h3>
        <div style={{ display: 'grid', gap: 10 }}>
          {Object.entries(easing).map(([name, curve]) => (
            <div key={name} className={`${card} cxd-row`} data-cx-material="glass">
              <BezierPlot curve={curve} />
              <div style={{ width: 150 }}>
                <div className="cxd-label">{name}</div>
                <div className="cxd-meta">{toCssBezier(curve)}</div>
              </div>
              <div className="cxd-track">
                <span
                  className="cxd-dot"
                  style={{ '--cxd-ease': toCssBezier(curve) } as CSSProperties}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3>Molas em CSS puro (--cx-spring-*) · linear() gerado da física</h3>
        <div style={{ display: 'grid', gap: 10 }}>
          {Object.entries(spring).map(([name, s]) => {
            const { durationMs } = springToLinear(s);
            return (
              <div key={name} className={`${card} cxd-row`} data-cx-material="glass">
                <div style={{ width: 150 }}>
                  <div className="cxd-label">{name}</div>
                  <div className="cxd-meta">
                    k={s.stiffness} c={s.damping} · {durationMs}ms
                  </div>
                </div>
                <div className="cxd-track">
                  <span
                    className="cxd-dot"
                    style={
                      {
                        '--cxd-ease': `var(--cx-spring-${name})`,
                        animationDuration: `calc(var(--cx-spring-${name}-duration) * var(--cx-motion-scale, 1) * 2.5)`,
                      } as CSSProperties
                    }
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <h3>Durações (--cx-duration-*) · multiplicadas por --cx-motion-scale</h3>
        <div style={{ display: 'grid', gap: 8 }}>
          {Object.entries(duration).map(([name, ms]) => (
            <div key={name} className="cxd-row">
              <div className="cxd-label" style={{ width: 80 }}>
                {name}
              </div>
              <div
                style={{
                  height: 10,
                  width: `${(ms / duration.ambient) * 100}%`,
                  minWidth: 6,
                  borderRadius: 99,
                  background: 'linear-gradient(90deg, var(--cx-accent), var(--cx-accent-2))',
                }}
              />
              <div className="cxd-meta">{ms}ms</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
