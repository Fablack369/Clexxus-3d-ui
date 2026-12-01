import { describe, expect, it } from 'vitest';
import { spring, springToLinear } from './motion';

const values = (easing: string) =>
  easing
    .replace(/^linear\(|\)$/g, '')
    .split(',')
    .map(Number);

describe('springToLinear', () => {
  it('gera uma easing linear() que começa em 0 e termina em 1', () => {
    const { easing } = springToLinear(spring.snappy);
    const v = values(easing);
    expect(easing.startsWith('linear(')).toBe(true);
    expect(v[0]).toBe(0);
    expect(v.at(-1)).toBe(1);
    expect(v.length).toBeGreaterThanOrEqual(25);
  });

  it('molas mais amortecidas acomodam mais rápido', () => {
    expect(springToLinear(spring.snappy).durationMs).toBeLessThan(
      springToLinear(spring.gentle).durationMs,
    );
  });

  it('mola elástica ultrapassa o alvo; mola crítica não', () => {
    expect(Math.max(...values(springToLinear(spring.bouncy).easing))).toBeGreaterThan(1.1);
    const critical = { stiffness: 400, damping: 2 * Math.sqrt(400), mass: 1 };
    expect(Math.max(...values(springToLinear(critical).easing))).toBeLessThanOrEqual(1.0001);
  });

  it('durações ficam na faixa de micro-interações', () => {
    for (const s of Object.values(spring)) {
      const { durationMs } = springToLinear(s);
      expect(durationMs).toBeGreaterThan(150);
      expect(durationMs).toBeLessThan(1500);
    }
  });
});
