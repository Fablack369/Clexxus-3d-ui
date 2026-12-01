import { describe, expect, it } from 'vitest';
import { cn } from './cn';

describe('cn', () => {
  it('combina classes condicionais', () => {
    const isActive = false as boolean;
    expect(cn('a', isActive && 'b', 'c', { d: true, e: false })).toBe('a c d');
  });

  it('resolve conflitos de utilities com prefixo nx', () => {
    expect(cn('nx:px-2 nx:py-1', 'nx:px-4')).toBe('nx:py-1 nx:px-4');
  });

  it('preserva classes externas sem prefixo', () => {
    expect(cn('minha-classe', 'nx:p-2')).toBe('minha-classe nx:p-2');
  });
});
