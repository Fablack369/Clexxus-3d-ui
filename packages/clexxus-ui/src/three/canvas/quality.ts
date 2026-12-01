import { createContext, useContext } from 'react';
import type { DeviceTier } from '../../utils/deviceTier';

export type CanvasQuality = DeviceTier;

/** Parâmetros de renderização por nível de qualidade. */
export const QUALITY_PRESETS = {
  low: {
    dpr: [1, 1] as [number, number],
    antialias: false,
    transmission: 'fake',
    envResolution: 64,
    segments: 24,
  },
  medium: {
    dpr: [1, 1.5] as [number, number],
    antialias: true,
    transmission: 'physical',
    envResolution: 128,
    segments: 48,
  },
  high: {
    dpr: [1, 2] as [number, number],
    antialias: true,
    transmission: 'drei',
    envResolution: 256,
    segments: 64,
  },
} as const satisfies Record<
  CanvasQuality,
  {
    dpr: [number, number];
    antialias: boolean;
    /** fake = transparência simples · physical = MeshPhysicalMaterial · drei = MeshTransmissionMaterial */
    transmission: 'fake' | 'physical' | 'drei';
    envResolution: number;
    segments: number;
  }
>;

export const CanvasQualityContext = createContext<CanvasQuality>('medium');

/** Qualidade efetiva do `ClexxusCanvas` atual — use dentro da cena para adaptar detalhes. */
export const useCanvasQuality = (): CanvasQuality => useContext(CanvasQualityContext);
