/**
 * Implementação do canvas (carregada sob demanda). Único ponto que importa o R3F
 * a partir do ClexxusCanvas.
 */
import { PerformanceMonitor } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Suspense, useState, type ReactNode } from 'react';
import { ClexxusEnvironment } from '../lighting/ClexxusEnvironment';
import { ClexxusLights } from '../lighting/ClexxusLights';
import { CanvasQualityContext, QUALITY_PRESETS, type CanvasQuality } from './quality';

export interface CanvasImplProps {
  quality: CanvasQuality;
  frameloop: 'always' | 'demand' | 'never';
  camera?: { position?: [number, number, number]; fov?: number };
  lights: boolean;
  environment: boolean;
  shadows: boolean;
  onReady: () => void;
  onContextLost: () => void;
  children: ReactNode;
}

export default function CanvasImpl({
  quality,
  frameloop,
  camera,
  lights,
  environment,
  shadows,
  onReady,
  onContextLost,
  children,
}: CanvasImplProps) {
  const preset = QUALITY_PRESETS[quality];
  const [minDpr, maxDpr] = preset.dpr;
  const [dpr, setDpr] = useState(maxDpr);

  return (
    <Canvas
      frameloop={frameloop}
      dpr={dpr}
      shadows={shadows}
      camera={{
        position: camera?.position ?? [0, 0, 5],
        fov: camera?.fov ?? 40,
        near: 0.1,
        far: 100,
      }}
      gl={{
        antialias: preset.antialias,
        alpha: true,
        powerPreference: quality === 'high' ? 'high-performance' : 'default',
      }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener('webglcontextlost', (event) => {
          event.preventDefault();
          onContextLost();
        });
        // Aguarda o primeiro quadro antes de revelar o canvas (sem "flash" vazio).
        requestAnimationFrame(() => onReady());
      }}
    >
      <CanvasQualityContext.Provider value={quality}>
        {frameloop === 'always' && minDpr !== maxDpr && (
          <PerformanceMonitor
            onChange={({ factor }) => setDpr(+(minDpr + (maxDpr - minDpr) * factor).toFixed(2))}
          />
        )}
        {lights && <ClexxusLights />}
        {environment && <ClexxusEnvironment />}
        <Suspense fallback={null}>{children}</Suspense>
      </CanvasQualityContext.Provider>
    </Canvas>
  );
}
