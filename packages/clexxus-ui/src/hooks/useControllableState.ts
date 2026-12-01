import { useCallback, useState } from 'react';

interface Options<T> {
  /** Valor controlado. `undefined` → modo não controlado. */
  value?: T;
  /** Valor inicial no modo não controlado. */
  defaultValue: T;
  onChange?: (value: T) => void;
}

/**
 * Estado que funciona nos modos controlado e não controlado — padrão de todos
 * os componentes de formulário da biblioteca.
 */
export function useControllableState<T>({ value, defaultValue, onChange }: Options<T>) {
  const [internal, setInternal] = useState<T>(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;

  const setValue = useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next);
      onChange?.(next);
    },
    [isControlled, onChange],
  );

  return [current, setValue, isControlled] as const;
}
