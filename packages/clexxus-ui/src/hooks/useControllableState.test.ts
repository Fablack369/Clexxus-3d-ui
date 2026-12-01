import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useControllableState } from './useControllableState';

describe('useControllableState', () => {
  it('não controlado: guarda o estado internamente e notifica', () => {
    const onChange = vi.fn();
    const { result } = renderHook(() => useControllableState({ defaultValue: false, onChange }));
    expect(result.current[0]).toBe(false);
    act(() => result.current[1](true));
    expect(result.current[0]).toBe(true);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it('controlado: segue a prop e apenas notifica', () => {
    const onChange = vi.fn();
    const { result, rerender } = renderHook(
      ({ value }) => useControllableState({ value, defaultValue: false, onChange }),
      { initialProps: { value: false } },
    );
    act(() => result.current[1](true));
    expect(result.current[0]).toBe(false);
    expect(onChange).toHaveBeenCalledWith(true);
    rerender({ value: true });
    expect(result.current[0]).toBe(true);
    expect(result.current[2]).toBe(true);
  });
});
