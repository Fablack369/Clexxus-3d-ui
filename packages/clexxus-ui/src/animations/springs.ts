import {
  duration,
  easing,
  msToS,
  spring,
  type DurationToken,
  type EasingToken,
  type SpringToken,
} from '../tokens/motion';

export interface SpringTransition {
  type: 'spring';
  stiffness: number;
  damping: number;
  mass: number;
}

/**
 * Reescala uma mola no tempo, preservando sua forma (razão de amortecimento).
 * `scale = 2` → mesma curva, duas vezes mais lenta. `scale <= 0` → instantânea.
 *
 * Física: ω = √(k/m) ⇒ k' = k / s² · ζ = c / 2√(km) constante ⇒ c' = c / s.
 */
export function withSpeed(
  base: Omit<SpringTransition, 'type'> & { type?: string },
  scale: number,
): SpringTransition | { duration: 0 } {
  if (scale <= 0) return { duration: 0 };
  return {
    type: 'spring',
    stiffness: base.stiffness / (scale * scale),
    damping: base.damping / scale,
    mass: base.mass,
  };
}

/** Transições prontas para Motion, a partir dos tokens, já ajustadas à velocidade global. */
export function motionTransitions(scale: number) {
  return {
    spring: (name: SpringToken) => withSpeed(spring[name], scale),
    tween: (d: DurationToken = 'base', e: EasingToken = 'standard') => ({
      duration: msToS(duration[d]) * Math.max(0, scale),
      ease: [...easing[e]] as [number, number, number, number],
    }),
  };
}
