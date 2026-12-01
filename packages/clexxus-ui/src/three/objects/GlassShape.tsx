import { RoundedBox } from '@react-three/drei';
import { useFrame, type ThreeElements } from '@react-three/fiber';
import { useId, useMemo, useRef } from 'react';
import {
  CapsuleGeometry,
  IcosahedronGeometry,
  TorusGeometry,
  TorusKnotGeometry,
  type BufferGeometry,
  type Group,
} from 'three';
import { useMotionPreferences } from '../../animations/useMotionPreferences';
import type { PhysicalMaterialParams } from '../../materials/physical';
import type { MaterialKind } from '../../materials/surface';
import { QUALITY_PRESETS, useCanvasQuality } from '../canvas/quality';
import { ClexxusMaterial } from '../materials/ClexxusMaterial';

export type GlassShapeKind = 'sphere' | 'torus' | 'knot' | 'capsule' | 'box';

export type GlassShapeProps = Omit<ThreeElements['group'], 'children'> & {
  /** @default 'sphere' */
  shape?: GlassShapeKind;
  /** @default 'glass' */
  material?: MaterialKind;
  color?: string;
  materialOverrides?: Partial<PhysicalMaterialParams>;
  /** Flutuação suave (requer `animate` no canvas; desligada com movimento reduzido). @default false */
  float?: boolean;
  /** Rotação contínua em rad/s (requer `animate`). @default 0 */
  spin?: number;
};

function createGeometry(shape: Exclude<GlassShapeKind, 'box'>, segments: number): BufferGeometry {
  switch (shape) {
    case 'torus':
      return new TorusGeometry(0.7, 0.28, Math.round(segments / 2), segments * 2);
    case 'knot':
      return new TorusKnotGeometry(0.6, 0.22, segments * 3, Math.round(segments / 2));
    case 'capsule':
      return new CapsuleGeometry(0.45, 0.8, Math.round(segments / 4), segments);
    default:
      // Icosaedro subdividido: esfera mais uniforme com menos vértices que a UV sphere.
      return new IcosahedronGeometry(0.9, Math.max(2, Math.round(segments / 12)));
  }
}

function phaseFromId(id: string): number {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return (((h >>> 0) % 1000) / 1000) * Math.PI * 2;
}

/**
 * Forma primitiva com material do design system — bloco de construção de cenas.
 * A densidade da geometria acompanha a qualidade do canvas.
 */
export function GlassShape({
  shape = 'sphere',
  material = 'glass',
  color,
  materialOverrides,
  float = false,
  spin = 0,
  ...group
}: GlassShapeProps) {
  const quality = useCanvasQuality();
  const segments = QUALITY_PRESETS[quality].segments;
  const ref = useRef<Group>(null);
  const { reduce } = useMotionPreferences();
  // Fase determinística por instância: formas flutuam fora de sincronia, sem Math.random no render.
  const id = useId();
  const phase = useMemo(() => phaseFromId(id), [id]);

  const geometry = useMemo(
    () => (shape === 'box' ? null : createGeometry(shape, segments)),
    [shape, segments],
  );

  useFrame((state, delta) => {
    const g = ref.current;
    if (!g || reduce) return;
    if (spin) g.rotation.y += spin * delta;
    if (float) {
      const t = state.clock.elapsedTime + phase;
      g.position.y = Math.sin(t * 0.9) * 0.12;
      g.rotation.x = Math.sin(t * 0.5) * 0.12;
    }
  });

  const mat = <ClexxusMaterial kind={material} color={color} overrides={materialOverrides} />;

  return (
    <group {...group}>
      <group ref={ref}>
        {geometry ? (
          <mesh geometry={geometry}>{mat}</mesh>
        ) : (
          <RoundedBox args={[1.3, 1.3, 1.3]} radius={0.22} smoothness={Math.max(2, segments / 12)}>
            {mat}
          </RoundedBox>
        )}
      </group>
    </group>
  );
}
