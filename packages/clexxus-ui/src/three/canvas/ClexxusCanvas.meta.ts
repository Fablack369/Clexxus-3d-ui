import type { ComponentMeta } from '../../meta/types';

export const clexxusCanvasMeta: ComponentMeta = {
  name: 'ClexxusCanvas',
  slug: 'clexxus-canvas',
  category: '3D',
  description:
    'Canvas 3D econômico: carrega three.js sob demanda, renderiza só quando necessário, pausa fora da tela, adapta resolução e qualidade ao dispositivo e cai para um pôster CSS quando o 3D não está disponível.',
  importPath: 'clexxus-3d-ui/three',
  status: 'beta',
  usesWebGL: true,
  props: [
    {
      name: 'children',
      type: 'ReactNode',
      description:
        'Cena R3F. Carregue-a com React.lazy para manter three.js fora do bundle inicial.',
      group: 'Conteúdo',
    },
    {
      name: 'label',
      type: 'string',
      description: 'Descrição da cena para leitores de tela (role="img").',
      control: { type: 'text' },
      group: 'Acessibilidade',
    },
    {
      name: 'fallback',
      type: 'ReactNode',
      description: 'Conteúdo quando o 3D não está disponível. Padrão: pôster CSS do tema.',
      group: 'Conteúdo',
    },
    {
      name: 'quality',
      type: "'auto' | 'low' | 'medium' | 'high'",
      default: 'auto',
      description:
        'auto escolhe pelo dispositivo. low: transparência simples · medium: transmissão física · high: MeshTransmissionMaterial.',
      control: { type: 'radio', options: ['auto', 'low', 'medium', 'high'] },
      group: 'Aparência',
    },
    {
      name: 'animate',
      type: 'boolean',
      default: false,
      description:
        'Loop contínuo (pausado fora da tela, com a aba oculta e com movimento reduzido). Sem ele, renderiza sob demanda.',
      control: { type: 'boolean' },
      group: 'Comportamento',
    },
    {
      name: 'mount',
      type: "'visible' | 'immediate'",
      default: 'visible',
      description: 'visible adia o carregamento até o canvas se aproximar da viewport (200px).',
      control: { type: 'radio', options: ['visible', 'immediate'] },
      group: 'Comportamento',
    },
    {
      name: 'reducedMotion',
      type: "'static' | 'fallback'",
      default: 'static',
      description: 'Com movimento reduzido: quadro estático ou pôster CSS.',
      control: { type: 'radio', options: ['static', 'fallback'] },
      group: 'Acessibilidade',
    },
    {
      name: 'enabled',
      type: 'boolean',
      default: true,
      description: 'Desliga o 3D (ex.: preferência do usuário).',
      control: { type: 'boolean' },
      group: 'Estado',
    },
    {
      name: 'lights',
      type: 'boolean',
      default: true,
      description: 'Inclui as luzes do tema.',
      control: { type: 'boolean' },
      group: 'Aparência',
    },
    {
      name: 'environment',
      type: 'boolean',
      default: true,
      description: 'Inclui o ambiente de reflexos procedural do tema.',
      control: { type: 'boolean' },
      group: 'Aparência',
    },
    {
      name: 'shadows',
      type: 'boolean',
      default: false,
      description: 'Shadow maps (custo alto).',
      group: 'Aparência',
    },
    {
      name: 'camera',
      type: '{ position?: [x, y, z]; fov?: number }',
      description: 'Câmera perspectiva.',
      group: 'Aparência',
    },
  ],
  examples: [
    {
      title: 'Cena carregada sob demanda',
      code: `import { lazy } from 'react';
import { ClexxusCanvas } from 'clexxus-3d-ui/three';

const Scene = lazy(() => import('./Scene'));

<ClexxusCanvas label="Esfera de vidro" animate>
  <Scene />
</ClexxusCanvas>`,
    },
    {
      title: 'Cena (Scene.tsx)',
      code: `import { GlassShape, useTween3D } from 'clexxus-3d-ui/three';

export default function Scene() {
  const tween = useTween3D();
  return (
    <GlassShape
      shape="knot"
      material="glass"
      float
      onClick={(e) => tween(e.eventObject.rotation, { y: '+=' + Math.PI })}
    />
  );
}`,
    },
    {
      title: 'Material do design system num mesh próprio',
      code: `<mesh>
  <torusGeometry />
  <ClexxusMaterial kind="liquid" />
</mesh>`,
    },
  ],
  accessibility: [
    'Container com role="img" e aria-label descrevendo a cena.',
    'Com movimento reduzido o loop para (quadro estático) ou mostra o pôster CSS.',
    'Sem WebGL, com contexto perdido ou enabled={false}: fallback sem quebrar o layout.',
  ],
};
