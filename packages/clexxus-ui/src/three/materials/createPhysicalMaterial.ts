import { Color, MeshPhysicalMaterial } from 'three';
import { physicalMaterialPresets, type PhysicalMaterialParams } from '../../materials/physical';
import type { MaterialKind } from '../../materials/surface';
import type { ClexxusTheme } from '../../themes/types';
import type { CanvasQuality } from '../canvas/quality';

export interface PhysicalMaterialOptions {
  theme: ClexxusTheme;
  quality?: CanvasQuality;
  /** Cor base. Padrão por material: vidro branco, sólido = tom do tema, neumórfico = base. */
  color?: string;
  overrides?: Partial<PhysicalMaterialParams>;
}

/** Cor padrão de cada material a partir do tema. */
export function defaultMaterialColor(kind: MaterialKind, theme: ClexxusTheme): string {
  if (kind === 'solid') return theme.materials.solid.tone ?? theme.colors.accent;
  // Tom iluminado da base: no tema dark a base pura some contra o fundo.
  if (kind === 'neumorphic') return theme.materials.neumorphic.light;
  return '#ffffff';
}

/**
 * Cor que o vidro "vê" através de si: fundo do tema clareado pelo highlight.
 * Usada como fundo da refração (drei) e como atenuação (MeshPhysicalMaterial),
 * para que os níveis de qualidade tenham a mesma aparência de vidro fosco.
 */
export function glassBackdropColor(theme: ClexxusTheme): Color {
  return new Color(theme.colors.bg).lerp(new Color(theme.colors.highlight), 0.45);
}

/**
 * Cria um MeshPhysicalMaterial a partir dos presets + tema.
 * Em qualidade `low`, vidros usam transparência simples (sem passe de transmissão).
 * Quem chama é responsável por `dispose()` (o componente `ClexxusMaterial` faz isso).
 */
export function createPhysicalMaterial(
  kind: MaterialKind,
  { theme, quality = 'medium', color, overrides }: PhysicalMaterialOptions,
): MeshPhysicalMaterial {
  const p = { ...physicalMaterialPresets[kind], ...overrides };
  const base = color ?? defaultMaterialColor(kind, theme);
  // reflection 0.5 (padrão) → 1× a intensidade do preset.
  const envMapIntensity = p.envMapIntensity * theme.reflection * 2;

  if (p.transmission > 0 && quality === 'low') {
    return new MeshPhysicalMaterial({
      color: base,
      roughness: Math.max(p.roughness, 0.12),
      metalness: 0,
      transparent: true,
      opacity: 0.32,
      clearcoat: p.clearcoat,
      clearcoatRoughness: p.clearcoatRoughness,
      envMapIntensity,
      depthWrite: false,
    });
  }

  return new MeshPhysicalMaterial({
    color: base,
    roughness: p.roughness,
    metalness: p.metalness,
    transmission: p.transmission,
    thickness: p.thickness,
    ior: p.ior,
    clearcoat: p.clearcoat,
    clearcoatRoughness: p.clearcoatRoughness,
    envMapIntensity,
    ...(p.transmission > 0 && {
      // A transmissão física do three satura para branco sobre canvas transparente;
      // atenuar com o fundo escurecido devolve volume ao vidro (sobretudo no tema light).
      attenuationColor:
        theme.scheme === 'dark'
          ? glassBackdropColor(theme).multiplyScalar(0.7)
          : new Color(theme.colors.bg).lerp(new Color(theme.colors.shade), 0.4),
      attenuationDistance: 1,
    }),
  });
}
