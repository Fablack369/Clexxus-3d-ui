/**
 * Clexxus 3D UI — entry 3D: `import { ClexxusCanvas, GlassShape } from 'clexxus-3d-ui/three'`.
 *
 * Requer as peerDependencies opcionais: three, @react-three/fiber, @react-three/drei (e gsap para useTween3D).
 * O `ClexxusCanvas` carrega o R3F sob demanda; para manter three.js fora do bundle inicial,
 * carregue também a sua cena com `React.lazy`.
 */
export { ClexxusCanvas, type ClexxusCanvasProps } from './canvas/ClexxusCanvas';
export {
  CanvasQualityContext,
  QUALITY_PRESETS,
  useCanvasQuality,
  type CanvasQuality,
} from './canvas/quality';
export { ClexxusLights, type ClexxusLightsProps } from './lighting/ClexxusLights';
export { ClexxusEnvironment } from './lighting/ClexxusEnvironment';
export { ClexxusMaterial, type ClexxusMaterialProps } from './materials/ClexxusMaterial';
export {
  createPhysicalMaterial,
  defaultMaterialColor,
  glassBackdropColor,
  type PhysicalMaterialOptions,
} from './materials/createPhysicalMaterial';
export { GlassShape, type GlassShapeKind, type GlassShapeProps } from './objects/GlassShape';
export { useTween3D, type Tween3DTarget, type Tween3DVars } from './animation/useTween3D';

// Conveniências (sem three.js) reexportadas para quem usa só este entry.
export { useDeviceTier } from '../hooks/useDeviceTier';
export { useInViewport } from '../hooks/useInViewport';
export { usePageVisible } from '../hooks/usePageVisible';
export { useWebGLSupport } from '../hooks/useWebGLSupport';
