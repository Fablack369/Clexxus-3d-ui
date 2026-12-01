import { describe, expect, it } from 'vitest';
import { materialVars } from './surface';

describe('materialVars', () => {
  it('converte parâmetros em variáveis CSS com unidades', () => {
    expect(materialVars('glass', { blur: 32, opacity: 0.2, tint: '#ff0000' })).toEqual({
      '--cx-glass-blur': '32px',
      '--cx-glass-opacity': '0.2',
      '--cx-glass-tint': '#ff0000',
    });
  });

  it('usa o prefixo de cada material', () => {
    expect(materialVars('liquid', { refraction: 40, bezel: 10 })).toEqual({
      '--cx-liquid-refraction': '40',
      '--cx-liquid-bezel': '10px',
    });
    expect(materialVars('neumorphic', { distance: 8 })).toEqual({ '--cx-neu-distance': '8px' });
    expect(materialVars('solid', { tone: '#22c55e' })).toEqual({ '--cx-solid-tone': '#22c55e' });
  });

  it('ignora chaves desconhecidas e entrada vazia', () => {
    expect(materialVars('glass', undefined)).toEqual({});
    expect(materialVars('glass', { foo: 1 } as never)).toEqual({});
  });
});
