import { useMemo } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useClexxusTheme } from '../themes/useClexxusTheme';
import { motionTransitions } from './springs';

/**
 * Preferências de movimento efetivas para componentes animados.
 * - Com provider: segue `reducedMotion` e `speed` do provider.
 * - Sem provider: segue a preferência do sistema operacional.
 */
export function useMotionPreferences() {
  const { hasProvider, reducedMotion, motionScale } = useClexxusTheme();
  const systemReduced = usePrefersReducedMotion();
  const reduce = hasProvider ? reducedMotion : systemReduced;
  const scale = reduce ? 0 : hasProvider ? motionScale : 1;

  return useMemo(() => ({ reduce, scale, ...motionTransitions(scale) }), [reduce, scale]);
}
