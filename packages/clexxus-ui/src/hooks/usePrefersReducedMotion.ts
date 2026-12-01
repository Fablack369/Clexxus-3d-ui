import { useMediaQuery } from './useMediaQuery';

/** `true` quando o usuário pediu menos movimento no sistema operacional. */
export const usePrefersReducedMotion = (): boolean =>
  useMediaQuery('(prefers-reduced-motion: reduce)', false);
