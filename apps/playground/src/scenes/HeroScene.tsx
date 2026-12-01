import { GlassShape, useTween3D, type GlassShapeProps } from 'clexxus-3d-ui/three';

function Clickable(props: GlassShapeProps) {
  const tween = useTween3D();
  return (
    <GlassShape
      {...props}
      onClick={(e) => {
        e.stopPropagation();
        tween(e.eventObject.rotation, {
          y: `+=${Math.PI}`,
          durationToken: 'slower',
          easeToken: 'overshoot',
        });
      }}
    />
  );
}

/** Cena carregada sob demanda — three.js fica fora do bundle inicial. */
export default function HeroScene() {
  return (
    <>
      <Clickable shape="knot" material="glass" float spin={0.25} scale={1.1} />
      <Clickable shape="sphere" material="liquid" float position={[-2.5, 0.5, -0.5]} scale={0.6} />
      <Clickable
        shape="box"
        material="solid"
        float
        spin={0.4}
        position={[2.4, -0.4, -0.4]}
        scale={0.55}
      />
    </>
  );
}
