import { describe, expect, it } from 'vitest';
import { createTheme } from '../../themes/createTheme';
import { darkTheme } from '../../themes/dark';
import { createPhysicalMaterial } from './createPhysicalMaterial';

describe('createPhysicalMaterial', () => {
  it('vidro em qualidade média usa transmissão física', () => {
    const m = createPhysicalMaterial('glass', { theme: darkTheme, quality: 'medium' });
    expect(m.transmission).toBe(1);
    expect(m.transparent).toBe(false);
    expect(m.ior).toBeCloseTo(1.45);
    m.dispose();
  });

  it('vidro em qualidade baixa troca transmissão por transparência simples', () => {
    const m = createPhysicalMaterial('glass', { theme: darkTheme, quality: 'low' });
    expect(m.transmission).toBe(0);
    expect(m.transparent).toBe(true);
    expect(m.opacity).toBeLessThan(0.5);
    m.dispose();
  });

  it('sólido usa o destaque do tema como cor', () => {
    const m = createPhysicalMaterial('solid', { theme: darkTheme });
    expect(`#${m.color.getHexString()}`).toBe(darkTheme.colors.accent);
    m.dispose();
  });

  it('respeita cor e overrides explícitos', () => {
    const m = createPhysicalMaterial('solid', {
      theme: darkTheme,
      color: '#10b981',
      overrides: { roughness: 0.9 },
    });
    expect(`#${m.color.getHexString()}`).toBe('#10b981');
    expect(m.roughness).toBeCloseTo(0.9);
    m.dispose();
  });

  it('escala os reflexos com theme.reflection', () => {
    const shiny = createTheme({ reflection: 1 });
    const a = createPhysicalMaterial('glass', { theme: darkTheme });
    const b = createPhysicalMaterial('glass', { theme: shiny });
    expect(b.envMapIntensity).toBeCloseTo(a.envMapIntensity * 2);
    a.dispose();
    b.dispose();
  });
});
