import { describe, expect, it } from 'vitest';
import { estimateDeviceTier } from './deviceTier';

describe('estimateDeviceTier', () => {
  it('desktop forte → high', () => {
    expect(
      estimateDeviceTier({ cores: 12, memory: 16, renderer: 'ANGLE (NVIDIA GeForce RTX 4070)' }),
    ).toBe('high');
  });

  it('notebook médio → medium', () => {
    expect(estimateDeviceTier({ cores: 4, memory: 4, renderer: 'Intel Iris Xe' })).toBe('medium');
  });

  it('celular modesto → low', () => {
    expect(estimateDeviceTier({ cores: 4, memory: 2, mobile: true })).toBe('low');
  });

  it('renderizador por software → low', () => {
    expect(estimateDeviceTier({ cores: 16, memory: 32, renderer: 'Google SwiftShader' })).toBe(
      'low',
    );
  });

  it('economia de dados → low', () => {
    expect(estimateDeviceTier({ cores: 16, memory: 32, saveData: true })).toBe('low');
  });
});
