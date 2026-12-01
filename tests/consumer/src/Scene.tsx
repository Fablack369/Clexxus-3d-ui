import { ClexxusMaterial, GlassShape, useTween3D } from 'clexxus-3d-ui/three';

export default function Scene() {
  const tween = useTween3D();
  return (
    <>
      <GlassShape shape="knot" onClick={(e) => tween(e.eventObject.rotation, { y: '+=3.14' })} />
      <mesh position={[2, 0, 0]}>
        <boxGeometry />
        <ClexxusMaterial kind="solid" />
      </mesh>
    </>
  );
}
