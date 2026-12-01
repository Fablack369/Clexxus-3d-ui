import type { MaterialKind } from './surface';

/**
 * Parâmetros de materiais físicos 3D (dados puros, sem importar three.js).
 * Compatíveis com MeshPhysicalMaterial e, nos campos extras, com o
 * MeshTransmissionMaterial do drei. As fábricas que criam os materiais three.js
 * ficam no entry `clexxus-3d-ui/three`.
 */
export interface PhysicalMaterialParams {
  roughness: number;
  metalness: number;
  /** 0–1. Transmissão de luz (vidro). Custo alto de GPU — ver `quality`. */
  transmission: number;
  thickness: number;
  ior: number;
  clearcoat: number;
  clearcoatRoughness: number;
  /** Multiplicado pelo `reflection` do tema. */
  envMapIntensity: number;
  /** Extras do MeshTransmissionMaterial (drei). */
  chromaticAberration?: number;
  distortion?: number;
  distortionScale?: number;
  temporalDistortion?: number;
  anisotropicBlur?: number;
}

export const physicalMaterialPresets = {
  glass: {
    roughness: 0.08,
    metalness: 0,
    transmission: 1,
    thickness: 0.6,
    ior: 1.45,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1,
    chromaticAberration: 0.03,
    anisotropicBlur: 0.1,
  },
  liquid: {
    roughness: 0.02,
    metalness: 0,
    transmission: 1,
    thickness: 1.2,
    ior: 1.33,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    envMapIntensity: 1.2,
    chromaticAberration: 0.08,
    distortion: 0.3,
    distortionScale: 0.4,
    temporalDistortion: 0.1,
    anisotropicBlur: 0.05,
  },
  neumorphic: {
    roughness: 0.85,
    metalness: 0,
    transmission: 0,
    thickness: 0,
    ior: 1.5,
    clearcoat: 0,
    clearcoatRoughness: 1,
    envMapIntensity: 0.4,
  },
  solid: {
    roughness: 0.35,
    metalness: 0.1,
    transmission: 0,
    thickness: 0,
    ior: 1.5,
    clearcoat: 0.6,
    clearcoatRoughness: 0.2,
    envMapIntensity: 0.8,
  },
} as const satisfies Record<MaterialKind, PhysicalMaterialParams>;
