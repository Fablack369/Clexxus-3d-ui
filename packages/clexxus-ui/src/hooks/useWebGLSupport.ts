import { useSyncExternalStore } from 'react';
import { probeWebGL } from '../utils/webgl';

const noopSubscribe = () => () => {};

/**
 * `true`/`false` conforme o suporte a WebGL; `null` no servidor e na hidratação
 * (ainda desconhecido). A sondagem acontece uma única vez por página.
 */
export function useWebGLSupport(): boolean | null {
  return useSyncExternalStore(
    noopSubscribe,
    () => probeWebGL().supported,
    () => null,
  );
}
