import { describe, expect, it } from 'vitest';
import { createTheme } from './createTheme';
import { themeToCssVars } from './cssVars';
import { darkTheme } from './dark';
import { lightTheme } from './light';

describe('createTheme', () => {
  it('herda do tema dark por padrão e sobrescreve só o informado', () => {
    const t = createTheme({ name: 'brand', colors: { accent: '#ff5c8a' } });
    expect(t.colors.accent).toBe('#ff5c8a');
    expect(t.colors.bg).toBe(darkTheme.colors.bg);
    expect(t.materials).toEqual(darkTheme.materials);
  });

  it('aceita outro tema como base', () => {
    const t = createTheme({ materials: { glass: { blur: 40 } } }, lightTheme);
    expect(t.scheme).toBe('light');
    expect(t.materials.glass.blur).toBe(40);
    expect(t.materials.glass.opacity).toBe(lightTheme.materials.glass.opacity);
  });
});

describe('themeToCssVars', () => {
  const vars = themeToCssVars(darkTheme);

  it('gera cores semânticas', () => {
    expect(vars['--cx-accent']).toBe(darkTheme.colors.accent);
    expect(vars['--cx-accent-2']).toBe(darkTheme.colors.accentSecondary);
  });

  it('gera parâmetros de todos os materiais', () => {
    expect(vars['--cx-glass-blur']).toBe('18px');
    expect(vars['--cx-liquid-refraction']).toBe('28');
    expect(vars['--cx-neu-distance']).toBe('6px');
    expect(vars['--cx-solid-depth']).toBe('4px');
  });

  it('usa o destaque como tom do sólido quando não definido', () => {
    expect(vars['--cx-solid-tone']).toBe('var(--cx-accent)');
    const t = createTheme({ materials: { solid: { tone: '#10b981' } } });
    expect(themeToCssVars(t)['--cx-solid-tone']).toBe('#10b981');
  });

  it('gera iluminação, reflexo e sombras', () => {
    expect(vars['--cx-light-angle']).toBe('135deg');
    expect(vars['--cx-reflection']).toBe(String(darkTheme.reflection));
    expect(vars['--cx-shadow-strength']).toBe(String(darkTheme.shadowStrength));
  });
});
