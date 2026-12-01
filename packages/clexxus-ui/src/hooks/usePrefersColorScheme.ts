import type { ThemeScheme } from '../themes/types';
import { useMediaQuery } from './useMediaQuery';

/** Esquema de cores preferido pelo sistema operacional. */
export const usePrefersColorScheme = (): ThemeScheme =>
  useMediaQuery('(prefers-color-scheme: dark)', true) ? 'dark' : 'light';
