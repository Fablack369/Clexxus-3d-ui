import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { materialVars, type MaterialKind } from '../materials/surface';
import './docs.css';

const DESCRIPTIONS: Record<MaterialKind, { title: string; text: string }> = {
  glass: { title: 'Glass', text: 'Véu translúcido + desfoque do fundo' },
  liquid: { title: 'Liquid Glass', text: 'Vidro espesso, bordas lenticulares' },
  neumorphic: { title: 'Neumorphic', text: 'Extrudado do próprio fundo' },
  solid: { title: 'Solid 3D', text: 'Corpo tátil com bisel e espessura' },
};

function MaterialCard({ kind, style }: { kind: MaterialKind; style?: CSSProperties }) {
  return (
    <div
      className="cx-surface cx-pressable cxd-material"
      data-cx-material={kind}
      style={style}
      tabIndex={0}
    >
      <strong>{DESCRIPTIONS[kind].title}</strong>
      <span>{DESCRIPTIONS[kind].text}</span>
    </div>
  );
}

const meta = {
  title: 'Design System/Materiais',
  tags: ['!autodocs'],
} satisfies Meta;

export default meta;

/** Os quatro materiais com os valores padrão do tema. Clique/pressione para ver o estado pressionado. */
export const Galeria: StoryObj = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="cxd" style={{ '--cxd-min': '210px' } as CSSProperties}>
      <div className="cxd-grid">
        <MaterialCard kind="glass" />
        <MaterialCard kind="liquid" />
        <div className="cxd-plate">
          <MaterialCard kind="neumorphic" />
        </div>
        <MaterialCard kind="solid" />
      </div>
    </div>
  ),
};

interface LabArgs {
  material: MaterialKind;
  lightAngle: number;
  reflection: number;
  blur: number;
  opacity: number;
  saturate: number;
  highlight: number;
  refraction: number;
  bezel: number;
  distance: number;
  neuBlur: number;
  intensity: number;
  tone: string;
  depth: number;
  gloss: number;
}

const isGlassy = { arg: 'material', neq: 'neumorphic' } as const;
const range = (min: number, max: number, step: number, category: string) => ({
  control: { type: 'range' as const, min, max, step },
  table: { category },
});

/**
 * Laboratório: crie variações de qualquer material em tempo real.
 * Os valores viram variáveis CSS via `materialVars(kind, params)`.
 */
export const Laboratorio: StoryObj<LabArgs> = {
  name: 'Laboratório',
  args: {
    material: 'glass',
    lightAngle: 135,
    reflection: 0.5,
    blur: 18,
    opacity: 0.08,
    saturate: 1.6,
    highlight: 0.35,
    refraction: 28,
    bezel: 14,
    distance: 6,
    neuBlur: 16,
    intensity: 0.9,
    tone: '#5cbcff',
    depth: 4,
    gloss: 0.3,
  },
  argTypes: {
    material: {
      control: 'inline-radio',
      options: ['glass', 'liquid', 'neumorphic', 'solid'],
      table: { category: 'Material' },
    },
    lightAngle: range(0, 360, 1, 'Iluminação'),
    reflection: range(0, 1, 0.05, 'Iluminação'),
    blur: { ...range(0, 64, 1, 'Vidro'), if: isGlassy },
    opacity: { ...range(0, 1, 0.01, 'Vidro'), if: isGlassy },
    saturate: { ...range(0.5, 3, 0.05, 'Vidro'), if: isGlassy },
    highlight: { ...range(0, 1, 0.05, 'Vidro'), if: isGlassy },
    refraction: { ...range(0, 80, 1, 'Liquid'), if: { arg: 'material', eq: 'liquid' } },
    bezel: { ...range(0, 40, 1, 'Liquid'), if: { arg: 'material', eq: 'liquid' } },
    distance: { ...range(0, 24, 1, 'Neumorphic'), if: { arg: 'material', eq: 'neumorphic' } },
    neuBlur: { ...range(0, 48, 1, 'Neumorphic'), if: { arg: 'material', eq: 'neumorphic' } },
    intensity: { ...range(0, 1, 0.05, 'Neumorphic'), if: { arg: 'material', eq: 'neumorphic' } },
    tone: { control: 'color', table: { category: 'Solid' }, if: { arg: 'material', eq: 'solid' } },
    depth: { ...range(0, 12, 1, 'Solid'), if: { arg: 'material', eq: 'solid' } },
    gloss: { ...range(0, 1, 0.05, 'Solid'), if: { arg: 'material', eq: 'solid' } },
  },
  render: (a) => {
    const glassy = {
      blur: a.blur,
      opacity: a.opacity,
      saturate: a.saturate,
      highlight: a.highlight,
    };
    const vars =
      a.material === 'glass'
        ? materialVars('glass', glassy)
        : a.material === 'liquid'
          ? materialVars('liquid', { ...glassy, refraction: a.refraction, bezel: a.bezel })
          : a.material === 'neumorphic'
            ? materialVars('neumorphic', {
                distance: a.distance,
                blur: a.neuBlur,
                intensity: a.intensity,
              })
            : materialVars('solid', { tone: a.tone, depth: a.depth, gloss: a.gloss });
    const style = {
      ...vars,
      '--cx-light-angle': `${a.lightAngle}deg`,
      '--cx-reflection': String(a.reflection),
      width: 320,
      minHeight: 190,
    } as CSSProperties;
    const card = <MaterialCard kind={a.material} style={style} />;
    return a.material === 'neumorphic' ? <div className="cxd-plate">{card}</div> : card;
  },
};
