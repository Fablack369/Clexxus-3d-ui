import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentType, CSSProperties } from 'react';
import { MATERIAL_KINDS } from '../materials/surface';
import { useTween3D } from './animation/useTween3D';
import { ClexxusCanvas } from './canvas/ClexxusCanvas';
import { GlassShape, type GlassShapeProps } from './objects/GlassShape';

const frame: CSSProperties = {
  width: 'min(920px, 92vw)',
  height: 460,
  borderRadius: 28,
};

/** Forma clicável: gira meia volta com GSAP usando os tokens de movimento. */
function InteractiveShape(props: GlassShapeProps) {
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
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = '')}
    />
  );
}

function ShowcaseScene() {
  return (
    <>
      <InteractiveShape shape="knot" material="glass" float spin={0.25} scale={1.15} />
      <InteractiveShape
        shape="sphere"
        material="liquid"
        float
        position={[-2.6, 0.6, -0.6]}
        scale={0.6}
      />
      <InteractiveShape
        shape="box"
        material="solid"
        float
        spin={0.4}
        position={[2.5, -0.5, -0.4]}
        scale={0.55}
      />
      <InteractiveShape
        shape="capsule"
        material="neumorphic"
        float
        position={[2.1, 1.3, -1.5]}
        scale={0.5}
        rotation={[0, 0, 0.6]}
      />
      <InteractiveShape
        shape="torus"
        material="glass"
        float
        position={[-2.2, -1.2, -1]}
        scale={0.55}
        rotation={[0.8, 0.3, 0]}
      />
    </>
  );
}

interface CanvasStoryArgs {
  quality: 'auto' | 'low' | 'medium' | 'high';
  animate: boolean;
  enabled: boolean;
  lights: boolean;
  environment: boolean;
}

const meta = {
  title: '3D/ClexxusCanvas',
  // Cast: a story controla só as props simples; a cena (children) vem de cada render.
  component: ClexxusCanvas as unknown as ComponentType<CanvasStoryArgs>,
  args: { quality: 'auto', animate: true, enabled: true, lights: true, environment: true },
  argTypes: {
    quality: { control: 'inline-radio', options: ['auto', 'low', 'medium', 'high'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Canvas 3D econômico: carregamento sob demanda (three.js só baixa quando o canvas aparece), ' +
          '`frameloop="demand"` por padrão, pausa fora da tela e com a aba oculta, DPR adaptativo, ' +
          'qualidade por dispositivo e pôster CSS quando o 3D não está disponível. ' +
          'Clique nas formas: giro com GSAP usando os tokens de movimento.',
      },
    },
  },
} satisfies Meta<CanvasStoryArgs>;

export default meta;
type Story = StoryObj<CanvasStoryArgs>;

export const Vitrine: Story = {
  render: (args) => (
    <div className="cx-surface" data-cx-material="glass" style={frame}>
      <ClexxusCanvas
        {...args}
        label="Vitrine de formas 3D com os quatro materiais"
        camera={{ position: [0, 0, 6] }}
      >
        <ShowcaseScene />
      </ClexxusCanvas>
    </div>
  ),
};

/** Os quatro materiais do design system em 3D. */
export const Materiais3D: Story = {
  name: 'Materiais 3D',
  args: { quality: 'medium', animate: false },
  render: (args) => (
    <div className="cx-surface" data-cx-material="glass" style={{ ...frame, height: 300 }}>
      <ClexxusCanvas
        {...args}
        label="Esferas nos materiais glass, liquid, neumorphic e solid"
        camera={{ position: [0, 0, 7] }}
      >
        {MATERIAL_KINDS.map((kind, i) => (
          <InteractiveShape
            key={kind}
            shape="sphere"
            material={kind}
            position={[(i - 1.5) * 2.2, 0, 0]}
          />
        ))}
      </ClexxusCanvas>
    </div>
  ),
};

/** Mesma cena nos três níveis de qualidade (a qualidade `auto` escolhe pelo dispositivo). */
export const Qualidade: Story = {
  args: { animate: false },
  parameters: { controls: { include: ['lights', 'environment'] } },
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 280px)', gap: 16 }}>
      {(['low', 'medium', 'high'] as const).map((q) => (
        <div key={q} style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
          <div
            className="cx-surface"
            data-cx-material="glass"
            style={{ width: 280, height: 240, borderRadius: 20 }}
          >
            <ClexxusCanvas
              {...args}
              quality={q}
              label={`Nó de vidro em qualidade ${q}`}
              camera={{ position: [0, 0, 4.2] }}
            >
              <GlassShape shape="knot" material="glass" />
            </ClexxusCanvas>
          </div>
          <code style={{ color: 'var(--cx-fg-muted)', fontSize: 12 }}>quality="{q}"</code>
        </div>
      ))}
    </div>
  ),
};

/** Pôster CSS usado ao carregar e quando o 3D não está disponível (sem WebGL, desativado, contexto perdido). */
export const Fallback: Story = {
  args: { enabled: false },
  render: (args) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 320px)', gap: 16 }}>
      <div
        className="cx-surface"
        data-cx-material="glass"
        style={{ height: 260, borderRadius: 20 }}
      >
        <ClexxusCanvas {...args} label="Pôster padrão">
          <ShowcaseScene />
        </ClexxusCanvas>
      </div>
      <div
        className="cx-surface"
        data-cx-material="glass"
        style={{ height: 260, borderRadius: 20 }}
      >
        <ClexxusCanvas
          {...args}
          label="Fallback personalizado"
          fallback={
            <p style={{ color: 'var(--cx-fg-muted)', font: '500 14px var(--cx-font-sans)' }}>
              Visualização 3D indisponível
            </p>
          }
        >
          <ShowcaseScene />
        </ClexxusCanvas>
      </div>
    </div>
  ),
};
