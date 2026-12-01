import { describe, expect, it } from 'vitest';
import { joinClasses } from './joinClasses';

describe('joinClasses', () => {
  it('junta classes e ignora valores falsos', () => {
    expect(joinClasses('a', false, undefined, null, '', 'b')).toBe('a b');
  });
});
