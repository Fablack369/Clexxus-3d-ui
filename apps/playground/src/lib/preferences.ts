import { useCallback, useState } from 'react';

/** Preferências do playground persistidas no navegador. */
export interface Preferences {
  theme: 'dark' | 'light';
  speed: number;
  reducedMotion: 'user' | 'always';
}

const KEY = 'clexxus-playground:prefs';
const DEFAULTS: Preferences = { theme: 'dark', speed: 1, reducedMotion: 'user' };

function read(): Preferences {
  try {
    return {
      ...DEFAULTS,
      ...(JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<Preferences>),
    };
  } catch {
    return DEFAULTS;
  }
}

export function usePreferences() {
  const [prefs, setPrefs] = useState<Preferences>(read);
  const update = useCallback((patch: Partial<Preferences>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* armazenamento indisponível */
      }
      return next;
    });
  }, []);
  return [prefs, update] as const;
}
