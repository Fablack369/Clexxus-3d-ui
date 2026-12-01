import type { ComponentMeta } from '../../meta/types';

export const glassButtonMeta: ComponentMeta = {
  name: 'GlassButton',
  slug: 'glass-button',
  category: 'Ações',
  description:
    'Botão com materiais Glass, Liquid Glass, Neumorphic e Solid 3D. 100% CSS, inclusive a mola de pressão (linear()) — sem WebGL e sem biblioteca de animação.',
  importPath: 'clexxus-3d-ui/glass-button',
  status: 'beta',
  usesWebGL: false,
  props: [
    {
      name: 'material',
      type: "'glass' | 'liquid' | 'neumorphic' | 'solid'",
      default: 'glass',
      description: 'Material da superfície.',
      control: { type: 'radio', options: ['glass', 'liquid', 'neumorphic', 'solid'] },
      group: 'Material',
    },
    {
      name: 'tone',
      type: "'neutral' | 'accent' | 'success' | 'danger'",
      default: 'neutral',
      description:
        'Cor semântica. No vidro tinge a superfície; no sólido define o corpo; no neumórfico colore o texto.',
      control: { type: 'select', options: ['neutral', 'accent', 'success', 'danger'] },
      group: 'Aparência',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg' | 'xl'",
      default: 'md',
      description: 'Altura 32 / 40 / 48 / 56 px.',
      control: { type: 'radio', options: ['sm', 'md', 'lg', 'xl'] },
      group: 'Aparência',
    },
    {
      name: 'shape',
      type: "'rounded' | 'pill' | 'circle'",
      default: 'rounded',
      description: '`circle` é para botões só com ícone (exige aria-label).',
      control: { type: 'radio', options: ['rounded', 'pill', 'circle'] },
      group: 'Aparência',
    },
    {
      name: 'children',
      type: 'ReactNode',
      description: 'Rótulo do botão.',
      control: { type: 'text' },
      group: 'Conteúdo',
    },
    {
      name: 'leadingIcon',
      type: 'ReactNode',
      description: 'Ícone antes do texto (decorativo).',
      group: 'Conteúdo',
    },
    {
      name: 'trailingIcon',
      type: 'ReactNode',
      description: 'Ícone depois do texto (decorativo).',
      group: 'Conteúdo',
    },
    {
      name: 'loading',
      type: 'boolean',
      default: false,
      description: 'Mostra o spinner, define aria-busy e bloqueia cliques mantendo o foco.',
      control: { type: 'boolean' },
      group: 'Estado',
    },
    {
      name: 'loadingText',
      type: 'ReactNode',
      description: 'Texto exibido durante o carregamento.',
      control: { type: 'text' },
      group: 'Estado',
    },
    {
      name: 'disabled',
      type: 'boolean',
      default: false,
      description: 'Desabilita o botão.',
      control: { type: 'boolean' },
      group: 'Estado',
    },
    {
      name: 'fullWidth',
      type: 'boolean',
      default: false,
      description: 'Ocupa toda a largura disponível.',
      control: { type: 'boolean' },
      group: 'Aparência',
    },
    {
      name: 'glow',
      type: 'boolean',
      default: true,
      description:
        'Brilho especular que segue o ponteiro (apenas mouse). Padrão: ativo em glass/liquid, inativo nos demais.',
      control: { type: 'boolean' },
      group: 'Comportamento',
    },
    {
      name: 'pressScale',
      type: 'number | false',
      default: 0.97,
      description:
        'Escala ao pressionar, com mola física em CSS (linear()). Anulada com movimento reduzido.',
      control: { type: 'number', min: 0.85, max: 1, step: 0.01 },
      group: 'Comportamento',
    },
    {
      name: 'materialOverrides',
      type: 'MaterialOverrides<K>',
      description:
        'Variação do material só para esta instância, ex.: { blur: 32, tint: "#7dd3fc" }.',
      group: 'Material',
    },
    {
      name: 'loadingLabel',
      type: 'string',
      default: 'Carregando',
      description: 'Texto lido por leitores de tela durante o carregamento.',
      group: 'Acessibilidade',
    },
  ],
  examples: [
    {
      title: 'Básico',
      code: `import { GlassButton } from 'clexxus-3d-ui/glass-button';

<GlassButton tone="accent">Começar agora</GlassButton>`,
    },
    {
      title: 'Liquid Glass com ícone',
      code: `<GlassButton material="liquid" size="lg" shape="pill" trailingIcon={<ArrowRight />}>
  Continuar
</GlassButton>`,
    },
    {
      title: 'Só ícone',
      code: `<GlassButton shape="circle" aria-label="Adicionar">
  <Plus />
</GlassButton>`,
    },
    {
      title: 'Carregando',
      code: `<GlassButton loading loadingText="Salvando…" tone="accent">Salvar</GlassButton>`,
    },
    {
      title: 'Variação do material',
      code: `<GlassButton materialOverrides={{ blur: 32, opacity: 0.18, tint: '#7dd3fc' }}>
  Vidro fosco
</GlassButton>`,
    },
  ],
  accessibility: [
    'Elemento <button> nativo, type="button" por padrão (não envia formulários sem querer).',
    'Foco visível com anel de 2px na cor --cx-focus.',
    'Em loading usa aria-busy + aria-disabled e permanece focável; o estado é anunciado via texto oculto.',
    'Ícones são decorativos (aria-hidden). Botões só com ícone exigem aria-label (aviso em desenvolvimento).',
    'Animação de pressão desativada com movimento reduzido; cores de sistema em forced-colors.',
  ],
};
