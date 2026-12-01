import { describe, expect, it } from 'vitest';
import { motionTransitions, withSpeed } from './springs';

describe('withSpeed', () => {
  const base = { stiffness: 400, damping: 30, mass: 1 };

  it('mantém a mola em escala 1', () => {
    expect(withSpeed(base, 1)).toEqual({ type: 'spring', ...base });
  });

  it('desacelera preservando a razão de amortecimento', () => {
    const slow = withSpeed(base, 2) as { stiffness: number; damping: number; mass: number };
    expect(slow.stiffness).toBe(100);
    expect(slow.damping).toBe(15);
    const zeta = (s: typeof slow) => s.damping / (2 * Math.sqrt(s.stiffness * s.mass));
    expect(zeta(slow)).toBeCloseTo(zeta(base));
  });

  it('vira instantânea com escala 0', () => {
    expect(withSpeed(base, 0)).toEqual({ duration: 0 });
  });
});

describe('motionTransitions', () => {
  it('converte duração em segundos multiplicada pela escala', () => {
    const t = motionTransitions(2).tween('base', 'out');
    expect(t.duration).toBeCloseTo(0.48);
    expect(t.ease).toEqual([0.16, 1, 0.3, 1]);
  });
});
