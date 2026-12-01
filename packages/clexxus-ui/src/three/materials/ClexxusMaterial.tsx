import { MeshTransmissionMaterial } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import { physicalMaterialPresets, type PhysicalMaterialParams } from '../../materials/physical';
import type { MaterialKind } from '../../materials/surface';
import { useClexxusTheme } from '../../themes/useClexxusTheme';
import { QUALITY_PRESETS, useCanvasQuality } from '../canvas/quality';
import {
  createPhysicalMaterial,
  defaultMaterialColor,
  glassBackdropColor,
} from './createPhysicalMaterial';

export interface ClexxusMaterialProps {
  /** @default 'glass' */
  kind?: MaterialKind;
  color?: string;
  overrides?: Partial<PhysicalMaterialParams>;
}

/**
 * Material 3D do design system — use como filho de um `<mesh>`.
 * Escolhe a técnica pela qualidade do canvas:
 * `high` → MeshTransmissionMaterial (drei) · `medium` → MeshPhysicalMaterial · `low` → transparência simples.
 *
 * @example
 * <mesh><sphereGeometry /><ClexxusMaterial kind="liquid" /></mesh>
 */
export function ClexxusMaterial({ kind = 'glass', color, overrides }: ClexxusMaterialProps) {
  const { theme } = useClexxusTheme();
  const quality = useCanvasQuality();
  const useDrei =
    QUALITY_PRESETS[quality].transmission === 'drei' &&
    physicalMaterialPresets[kind].transmission > 0;

  // overrides comparado por valor: objetos literais não recriam o material a cada render.
  const overridesKey = JSON.stringify(overrides ?? {});
  const material = useMemo(
    () =>
      useDrei
        ? null
        : createPhysicalMaterial(kind, {
            theme,
            quality,
            color,
            overrides: JSON.parse(overridesKey) as Partial<PhysicalMaterialParams>,
          }),
    [useDrei, kind, theme, quality, color, overridesKey],
  );

  useEffect(() => () => material?.dispose(), [material]);

  if (material) return <primitive object={material} attach="material" />;

  return <TransmissionMaterial kind={kind} color={color} overrides={overrides} />;
}

/** Variante `high`: refração com amostragem múltipla (drei). */
function TransmissionMaterial({ kind = 'glass', color, overrides }: ClexxusMaterialProps) {
  const { theme } = useClexxusTheme();
  // O canvas é transparente: sem um fundo explícito a refração amostra um buffer vazio (vidro preto).
  // Fundo do tema clareado pelo highlight → vidro fosco luminoso, coerente com as superfícies DOM.
  const background = useMemo(() => glassBackdropColor(theme), [theme]);
  const p = { ...physicalMaterialPresets[kind], ...overrides };
  return (
    <MeshTransmissionMaterial
      background={background}
      color={color ?? defaultMaterialColor(kind, theme)}
      samples={6}
      resolution={512}
      transmission={p.transmission}
      thickness={p.thickness}
      roughness={p.roughness}
      ior={p.ior}
      clearcoat={p.clearcoat}
      clearcoatRoughness={p.clearcoatRoughness}
      chromaticAberration={p.chromaticAberration ?? 0.03}
      anisotropicBlur={p.anisotropicBlur ?? 0.1}
      distortion={p.distortion ?? 0}
      distortionScale={p.distortionScale ?? 0.3}
      temporalDistortion={p.temporalDistortion ?? 0}
      envMapIntensity={p.envMapIntensity * theme.reflection * 2}
      backside={false}
    />
  );
}
