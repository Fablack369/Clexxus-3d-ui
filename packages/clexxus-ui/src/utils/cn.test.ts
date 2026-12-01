import { describe, expect, it } from 'vitest';
import { cn } from './cn';

describe('cn', () => {
  it('combina classes condicionais', () => {
    const isActive = false as boolean;
    expect(cn('a', isActive && 'b', 'c', { d: true, e: false })).toBe('a c d');
  });

  it('resolve conflitos de utilities com prefixo cx', () => {
    expect(cn('cx:px-2 cx:py-1', 'cx:px-4')).toBe('cx:py-1 cx:px-4');
  });

  it('preserva classes externas sem prefixo', () => {
    expect(cn('minha-classe', 'cx:p-2')).toBe('minha-classe cx:p-2');
  });
});
