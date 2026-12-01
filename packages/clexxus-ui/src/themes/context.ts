import { createContext } from 'react';
import { darkTheme } from './dark';
import type { ClexxusTheme, ThemeInput, ThemeScheme } from './types';

export interface ClexxusThemeContextValue {
  /** Tema resolvido (objeto completo) — use em 3D, GSAP, canvas etc. */
  theme: ClexxusTheme;
  /** Entrada atual (`'dark' | 'light' | 'system' | tema customizado`). */
  themeInput: ThemeInput;
  /** Esquema efetivo. */
  scheme: ThemeScheme;
  /** Troca o tema (no modo controlado, apenas dispara `onThemeChange`). */
  setTheme: (theme: ThemeInput) => void;
  /** Movimento reduzido efetivo (preferência do usuário + configuração do provider). */
  reducedMotion: boolean;
  /** Multiplicador de duração aplicado às animações (0 = sem animação). */
  motionScale: number;
  /** `true` quando há um provider acima na árvore. */
  hasProvider: boolean;
}

/** Valor padrão: componentes funcionam sem provider, no tema dark. */
export const ClexxusThemeContext = createContext<ClexxusThemeContextValue>({
  theme: darkTheme,
  themeInput: 'dark',
  scheme: 'dark',
  setTheme: () => {
    if (import.meta.env?.DEV) {
      console.warn('[clexxus-3d-ui] setTheme chamado sem <ClexxusThemeProvider>.');
    }
  },
  reducedMotion: false,
  motionScale: 1,
  hasProvider: false,
});
ClexxusThemeContext.displayName = 'ClexxusThemeContext';
