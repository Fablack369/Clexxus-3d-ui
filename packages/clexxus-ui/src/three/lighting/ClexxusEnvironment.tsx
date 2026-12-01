import { Environment, Lightformer } from '@react-three/drei';
import { useClexxusTheme } from '../../themes/useClexxusTheme';
import { QUALITY_PRESETS, useCanvasQuality } from '../canvas/quality';

/**
 * Ambiente de reflexos procedural (sem baixar HDRIs): softboxes brancos e
 * tiras nas cores de destaque do tema. Renderizado uma única vez (`frames={1}`).
 */
export function ClexxusEnvironment() {
  const { theme } = useClexxusTheme();
  const quality = useCanvasQuality();
  const i = theme.lighting.environmentIntensity;
  return (
    <Environment
      key={`${theme.name}-${quality}`}
      frames={1}
      resolution={QUALITY_PRESETS[quality].envResolution}
    >
      <Lightformer
        form="rect"
        intensity={2.5 * i}
        color="#ffffff"
        position={[0, 5, -6]}
        scale={[12, 4, 1]}
      />
      <Lightformer
        form="rect"
        intensity={1.2 * i}
        color="#ffffff"
        position={[0, -4, 3]}
        rotation-x={Math.PI / 2}
        scale={[10, 6, 1]}
      />
      <Lightformer
        form="ring"
        intensity={3 * i}
        color={theme.colors.accent}
        position={[-5, 1, -1]}
        scale={3}
      />
      <Lightformer
        form="rect"
        intensity={3 * i}
        color={theme.colors.accentSecondary}
        position={[5, 1, -1]}
        rotation-y={-Math.PI / 2}
        scale={[8, 2, 1]}
      />
    </Environment>
  );
}
