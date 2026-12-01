import { useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { useCallback, useEffect, useRef } from 'react';
import { useMotionPreferences } from '../../animations/useMotionPreferences';
import {
  duration,
  gsapEase,
  msToS,
  type DurationToken,
  type EasingToken,
} from '../../tokens/motion';

export type Tween3DVars = gsap.TweenVars & {
  /** Duração por token (multiplicada pela velocidade global). @default 'slow' */
  durationToken?: DurationToken;
  /** Curva por token. @default 'glide' */
  easeToken?: EasingToken;
};

/**
 * Tweens GSAP para objetos 3D usando os tokens de movimento.
 * - Respeita velocidade global e movimento reduzido (duração 0).
 * - Chama `invalidate()` a cada quadro — funciona com `frameloop="demand"`.
 * - Mata os tweens ao desmontar.
 *
 * @example
 * const tween = useTween3D();
 * <mesh onClick={(e) => tween(e.object.rotation, { y: '+=' + Math.PI })} />
 */
export function useTween3D() {
  const invalidate = useThree((s) => s.invalidate);
  const { scale } = useMotionPreferences();
  const active = useRef(new Set<gsap.core.Tween>());

  useEffect(() => {
    const set = active.current;
    return () => {
      set.forEach((t) => t.kill());
      set.clear();
    };
  }, []);

  return useCallback(
    (
      target: gsap.TweenTarget,
      { durationToken = 'slow', easeToken = 'glide', onUpdate, onComplete, ...vars }: Tween3DVars,
    ) => {
      const tween = gsap.to(target, {
        duration: msToS(duration[durationToken]) * scale,
        ease: gsapEase[easeToken],
        ...vars,
        onUpdate(...args) {
          invalidate();
          onUpdate?.apply(this, args);
        },
        onComplete(...args) {
          active.current.delete(tween);
          invalidate();
          onComplete?.apply(this, args);
        },
      });
      active.current.add(tween);
      return tween;
    },
    [invalidate, scale],
  );
}
