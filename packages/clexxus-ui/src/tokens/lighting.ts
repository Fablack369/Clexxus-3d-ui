export type Vec3 = readonly [number, number, number];

export interface LightSource {
  color: string;
  intensity: number;
  position: Vec3;
}

/**
 * Iluminação compartilhada por CSS e 3D.
 * - `angle`: direção em que a luz viaja, em graus CSS (135 = vem do canto superior esquerdo).
 *   Orienta highlights, sombras neumórficas e o key light das cenas 3D.
 */
export interface LightingParams {
  angle: number;
  /** Multiplicador geral de brilho (0–2). */
  intensity: number;
  /** Luz ambiente 3D. */
  ambient: number;
  key: LightSource;
  rim: LightSource;
  /** Intensidade do ambiente (reflexos) 3D. */
  environmentIntensity: number;
}

export const lightingPresets = {
  /** Neutra e equilibrada — padrão. */
  studio: {
    angle: 135,
    intensity: 1,
    ambient: 0.45,
    key: { color: '#ffffff', intensity: 1.2, position: [3, 5, 4] },
    rim: { color: '#a78bfa', intensity: 0.8, position: [-4, 2, -3] },
    environmentIntensity: 1,
  },
  /** Difusa, contraste baixo — interfaces claras. */
  soft: {
    angle: 160,
    intensity: 0.9,
    ambient: 0.7,
    key: { color: '#ffffff', intensity: 0.9, position: [2, 6, 5] },
    rim: { color: '#bfe4ff', intensity: 0.4, position: [-3, 3, -4] },
    environmentIntensity: 0.8,
  },
  /** Contraste alto, rim light forte — vitrines e heros. */
  dramatic: {
    angle: 120,
    intensity: 1.2,
    ambient: 0.2,
    key: { color: '#ffffff', intensity: 1.8, position: [4, 4, 2] },
    rim: { color: '#5cbcff', intensity: 1.6, position: [-5, 1, -2] },
    environmentIntensity: 1.3,
  },
} as const satisfies Record<string, LightingParams>;

export type LightingPreset = keyof typeof lightingPresets;
