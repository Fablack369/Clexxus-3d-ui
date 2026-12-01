import { describe, expect, it } from 'vitest';
import { deepMerge } from './deepMerge';

describe('deepMerge', () => {
  const base = { a: 1, nested: { b: 2, c: 3 }, list: [1, 2, 3] };

  it('mescla objetos aninhados sem mutar a base', () => {
    const out = deepMerge(base, { nested: { c: 30 } });
    expect(out).toEqual({ a: 1, nested: { b: 2, c: 30 }, list: [1, 2, 3] });
    expect(base.nested.c).toBe(3);
  });

  it('substitui arrays em vez de mesclar', () => {
    expect(deepMerge(base, { list: [9] }).list).toEqual([9]);
  });

  it('ignora valores undefined', () => {
    expect(deepMerge(base, { a: undefined }).a).toBe(1);
  });
});
