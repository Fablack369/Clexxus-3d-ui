import { ClexxusCanvas, type ClexxusCanvasProps } from 'clexxus-3d-ui/three';
import { lazy } from 'react';

// A cena (e three.js) só é baixada quando o canvas aparece.
const HeroScene = lazy(() => import('../scenes/HeroScene'));

export function CanvasPreview(props: Partial<ClexxusCanvasProps>) {
  return (
    <div className="h-[380px] w-full">
      <ClexxusCanvas
        key={String(props.quality)}
        label="Formas 3D de vidro, liquid glass e sólido — clique para girar"
        camera={{ position: [0, 0, 6] }}
        {...props}
      >
        <HeroScene />
      </ClexxusCanvas>
    </div>
  );
}
