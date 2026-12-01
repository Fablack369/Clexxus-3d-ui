import { describe, expect, it } from 'vitest';
import { lightVars, materialVars } from './surface';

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

describe('lightVars', () => {
  it('gera ângulo e componentes x/y da direção da luz', () => {
    expect(lightVars(135)).toEqual({
      '--cx-light-angle': '135deg',
      '--cx-light-x': '0.7071',
      '--cx-light-y': '0.7071',
    });
    expect(lightVars(0)['--cx-light-y']).toBe('-1');
  });
});
