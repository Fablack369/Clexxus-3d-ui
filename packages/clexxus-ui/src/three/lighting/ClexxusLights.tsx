import { useClexxusTheme } from '../../themes/useClexxusTheme';

export interface ClexxusLightsProps {
  /** Multiplicador sobre a intensidade do tema. @default 1 */
  intensity?: number;
  /** Projeta sombras a partir do key light (requer `shadows` no canvas). */
  castShadow?: boolean;
}

/** Rig de luzes (ambiente + key + rim) a partir de `theme.lighting`. */
export function ClexxusLights({ intensity = 1, castShadow = false }: ClexxusLightsProps) {
  const { theme } = useClexxusTheme();
  const l = theme.lighting;
  const k = l.intensity * intensity;
  return (
    <>
      <ambientLight intensity={l.ambient * k} />
      <directionalLight
        position={[...l.key.position]}
        color={l.key.color}
        intensity={l.key.intensity * k}
        castShadow={castShadow}
      />
      <directionalLight
        position={[...l.rim.position]}
        color={l.rim.color}
        intensity={l.rim.intensity * k}
      />
    </>
  );
}
