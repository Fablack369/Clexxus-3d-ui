import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  LiquidRefractionFilter,
  supportsBackdropRefraction,
} from '../materials/filters/LiquidRefractionFilter';
import { usePrefersColorScheme } from '../hooks/usePrefersColorScheme';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import type { CssVars } from '../utils/types';
import { ClexxusThemeContext, type ClexxusThemeContextValue } from './context';
import { themeToCssVars } from './cssVars';
import { darkTheme } from './dark';
import { lightTheme } from './light';
import type { BuiltInThemeName, ClexxusTheme, ThemeInput } from './types';

export const builtInThemes: Record<BuiltInThemeName, ClexxusTheme> = {
  dark: darkTheme,
  light: lightTheme,
};

const noopSubscribe = () => () => {};

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export interface ClexxusThemeProviderProps {
  /** Tema controlado. Omitido → não controlado, iniciando em `defaultTheme`. */
  theme?: ThemeInput;
  /** Tema inicial no modo não controlado. @default 'system' */
  defaultTheme?: ThemeInput;
  /** Chamado quando `setTheme` é usado. */
  onThemeChange?: (theme: ThemeInput) => void;
  /**
   * Velocidade global das animações (multiplica as durações).
   * 1 = normal, 0.5 = metade da duração (mais rápido), 2 = mais lento. @default 1
   */
  speed?: number;
  /**
   * Política de movimento reduzido.
   * - `user`: respeita a preferência do sistema (padrão)
   * - `always`: sempre reduz · `never`: nunca reduz
   *
   * Aplicada via `--cx-motion-scale` (CSS) e `useClexxusTheme().reducedMotion` (JS/3D).
   * Se o seu app usa Motion, repasse: `<MotionConfig reducedMotion={...}>`.
   */
  reducedMotion?: 'user' | 'always' | 'never';
  /**
   * - `local`: aplica o tema num wrapper (`display: contents`) — permite temas aninhados.
   * - `document`: aplica no `<html>` — use uma única vez na raiz da aplicação.
   * @default 'local'
   */
  scope?: 'local' | 'document';
  /**
   * Refração real (SVG) no material Liquid Glass. `auto` ativa apenas onde é suportada
   * (Chromium); nos demais navegadores o vidro CSS é usado. @default 'auto'
   */
  liquidRefraction?: 'auto' | 'off';
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/**
 * Provê tema, variáveis CSS e preferências de movimento para os componentes Clexxus.
 *
 * @example
 * <ClexxusThemeProvider defaultTheme="system" scope="document">
 *   <App />
 * </ClexxusThemeProvider>
 */
export function ClexxusThemeProvider({
  theme,
  defaultTheme = 'system',
  onThemeChange,
  speed = 1,
  reducedMotion = 'user',
  scope = 'local',
  liquidRefraction = 'auto',
  className,
  style,
  children,
}: ClexxusThemeProviderProps) {
  const [uncontrolled, setUncontrolled] = useState<ThemeInput>(defaultTheme);
  const themeInput = theme ?? uncontrolled;

  const systemScheme = usePrefersColorScheme();
  const userPrefersReduced = usePrefersReducedMotion();

  const resolved: ClexxusTheme =
    typeof themeInput === 'object'
      ? themeInput
      : themeInput === 'system'
        ? builtInThemes[systemScheme]
        : builtInThemes[themeInput];

  const refractionSupported = useSyncExternalStore(
    noopSubscribe,
    supportsBackdropRefraction,
    () => false,
  );
  const refract = liquidRefraction === 'auto' && refractionSupported;

  const isReduced = reducedMotion === 'always' || (reducedMotion === 'user' && userPrefersReduced);
  const motionScale = isReduced ? 0 : Math.max(0, speed);

  // Temas embutidos já estão no CSS; só temas customizados precisam de variáveis inline.
  const vars = useMemo<CssVars>(() => {
    const out: CssVars = typeof themeInput === 'object' ? themeToCssVars(themeInput) : {};
    out['--cx-motion-scale'] = String(motionScale);
    return out;
  }, [themeInput, motionScale]);

  const setTheme = useCallback(
    (next: ThemeInput) => {
      if (theme === undefined) setUncontrolled(next);
      onThemeChange?.(next);
    },
    [theme, onThemeChange],
  );

  const value = useMemo<ClexxusThemeContextValue>(
    () => ({
      theme: resolved,
      themeInput,
      scheme: resolved.scheme,
      setTheme,
      reducedMotion: isReduced,
      motionScale,
      hasProvider: true,
    }),
    [resolved, themeInput, setTheme, isReduced, motionScale],
  );

  useIsomorphicLayoutEffect(() => {
    if (scope !== 'document') return;
    const root = document.documentElement;
    root.setAttribute('data-cx-theme', resolved.scheme);
    if (refract) root.setAttribute('data-cx-liquid', 'refract');
    const entries = Object.entries(vars) as [string, string][];
    for (const [name, v] of entries) root.style.setProperty(name, v);
    return () => {
      root.removeAttribute('data-cx-theme');
      root.removeAttribute('data-cx-liquid');
      for (const [name] of entries) root.style.removeProperty(name);
    };
  }, [scope, resolved.scheme, vars, refract]);

  const content = (
    <ClexxusThemeContext.Provider value={value}>
      {refract && <LiquidRefractionFilter scale={resolved.materials.liquid.refraction} />}
      {children}
    </ClexxusThemeContext.Provider>
  );

  if (scope === 'document') return content;

  return (
    <div
      data-cx-root=""
      data-cx-theme={resolved.scheme}
      data-cx-liquid={refract ? 'refract' : undefined}
      className={className}
      style={{ ...(vars as CSSProperties), ...style }}
    >
      {content}
    </div>
  );
}
