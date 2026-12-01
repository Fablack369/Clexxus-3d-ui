/**
 * Sondagem única de WebGL (resultado em cache). Não importa three.js.
 */
export interface WebGLProbe {
  supported: boolean;
  /** WebGL 2 disponível. */
  webgl2: boolean;
  /** Nome do renderizador da GPU, quando exposto pelo navegador. */
  renderer?: string;
}

let cached: WebGLProbe | undefined;

export function probeWebGL(): WebGLProbe {
  if (cached) return cached;
  if (typeof document === 'undefined') return { supported: false, webgl2: false };

  let result: WebGLProbe = { supported: false, webgl2: false };
  try {
    const canvas = document.createElement('canvas');
    const gl2 = canvas.getContext('webgl2');
    const gl = gl2 ?? canvas.getContext('webgl') ?? canvas.getContext('experimental-webgl');
    if (gl && 'getParameter' in gl) {
      const ctx = gl as WebGLRenderingContext;
      const info = ctx.getExtension('WEBGL_debug_renderer_info');
      const renderer = info
        ? String(ctx.getParameter(info.UNMASKED_RENDERER_WEBGL))
        : String(ctx.getParameter(ctx.RENDERER));
      result = { supported: true, webgl2: Boolean(gl2), renderer };
      // Libera o contexto de teste imediatamente (navegadores limitam contextos ativos).
      ctx.getExtension('WEBGL_lose_context')?.loseContext();
    }
  } catch {
    result = { supported: false, webgl2: false };
  }
  cached = result;
  return result;
}

/** Apenas para testes. */
export function __resetWebGLProbe(): void {
  cached = undefined;
}
