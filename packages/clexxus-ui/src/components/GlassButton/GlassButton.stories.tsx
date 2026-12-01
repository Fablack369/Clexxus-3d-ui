import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, Check, Heart, Plus, Sparkles, Trash } from '../../docs/icons';
import { GlassButton } from './GlassButton';

const row: CSSProperties = { display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' };
const col: CSSProperties = { display: 'grid', gap: 28, justifyItems: 'start' };
const label: CSSProperties = {
  font: '600 11px/1 var(--cx-font-sans)',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: 'var(--cx-fg-muted)',
  marginBottom: 12,
};

function Section({
  title,
  children,
  plate,
}: {
  title: string;
  children: ReactNode;
  plate?: boolean;
}) {
  return (
    <div>
      <div style={label}>{title}</div>
      <div
        style={
          plate ? { ...row, padding: 24, borderRadius: 28, background: 'var(--cx-neu-base)' } : row
        }
      >
        {children}
      </div>
    </div>
  );
}

const meta = {
  title: 'Componentes/GlassButton',
  component: GlassButton,
  args: {
    children: 'Começar agora',
    material: 'glass',
    tone: 'neutral',
    size: 'md',
    shape: 'rounded',
    loading: false,
    disabled: false,
    fullWidth: false,
  },
  argTypes: {
    material: { control: 'inline-radio', options: ['glass', 'liquid', 'neumorphic', 'solid'] },
    tone: { control: 'inline-radio', options: ['neutral', 'accent', 'success', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg', 'xl'] },
    shape: { control: 'inline-radio', options: ['rounded', 'pill', 'circle'] },
    children: { control: 'text' },
    loadingText: { control: 'text' },
    pressScale: { control: { type: 'range', min: 0.85, max: 1, step: 0.01 } },
    leadingIcon: { control: false },
    trailingIcon: { control: false },
    materialOverrides: { control: 'object' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Botão com quatro materiais (Glass, Liquid Glass, Neumorphic, Solid 3D), tons semânticos, ícones, ' +
          'estados de carregamento e micro-interações em CSS puro (mola via linear()). Sem WebGL. ' +
          'Importe individualmente: `import { GlassButton } from "clexxus-3d-ui/glass-button"`.',
      },
    },
  },
} satisfies Meta<typeof GlassButton>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Use os controles para explorar todas as props. */
export const Playground: Story = {
  render: (args) =>
    args.material === 'neumorphic' ? (
      <div style={{ padding: 32, borderRadius: 28, background: 'var(--cx-neu-base)' }}>
        <GlassButton {...args} />
      </div>
    ) : (
      <GlassButton {...args} />
    ),
};

export const Materiais: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={col}>
      <Section title="Glass">
        <GlassButton>Neutro</GlassButton>
        <GlassButton tone="accent" leadingIcon={<Sparkles />}>
          Destaque
        </GlassButton>
        <GlassButton tone="success">Sucesso</GlassButton>
        <GlassButton tone="danger">Perigo</GlassButton>
      </Section>
      <Section title="Liquid Glass">
        <GlassButton material="liquid">Neutro</GlassButton>
        <GlassButton material="liquid" tone="accent" leadingIcon={<Sparkles />}>
          Destaque
        </GlassButton>
        <GlassButton material="liquid" tone="success">
          Sucesso
        </GlassButton>
        <GlassButton material="liquid" tone="danger">
          Perigo
        </GlassButton>
      </Section>
      <Section title="Neumorphic" plate>
        <GlassButton material="neumorphic">Neutro</GlassButton>
        <GlassButton material="neumorphic" tone="accent" leadingIcon={<Sparkles />}>
          Destaque
        </GlassButton>
        <GlassButton material="neumorphic" tone="success">
          Sucesso
        </GlassButton>
        <GlassButton material="neumorphic" tone="danger">
          Perigo
        </GlassButton>
      </Section>
      <Section title="Solid 3D">
        <GlassButton material="solid">Neutro</GlassButton>
        <GlassButton material="solid" tone="accent" leadingIcon={<Sparkles />}>
          Destaque
        </GlassButton>
        <GlassButton material="solid" tone="success">
          Sucesso
        </GlassButton>
        <GlassButton material="solid" tone="danger">
          Perigo
        </GlassButton>
      </Section>
    </div>
  ),
};

export const Tamanhos: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={col}>
      {(['glass', 'solid'] as const).map((material) => (
        <Section key={material} title={material}>
          {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
            <GlassButton
              key={size}
              material={material}
              tone="accent"
              size={size}
              trailingIcon={<ArrowRight />}
            >
              Tamanho {size}
            </GlassButton>
          ))}
        </Section>
      ))}
    </div>
  ),
};

export const FormasEIcones: Story = {
  name: 'Formas e ícones',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={col}>
      <Section title="rounded · pill · circle">
        <GlassButton leadingIcon={<Heart />}>Favoritar</GlassButton>
        <GlassButton shape="pill" tone="accent" trailingIcon={<ArrowRight />}>
          Continuar
        </GlassButton>
        <GlassButton shape="circle" aria-label="Adicionar">
          <Plus />
        </GlassButton>
        <GlassButton shape="circle" material="liquid" size="lg" aria-label="Favoritar">
          <Heart />
        </GlassButton>
        <GlassButton shape="circle" material="solid" tone="accent" size="xl" aria-label="Gerar">
          <Sparkles />
        </GlassButton>
      </Section>
      <Section title="Largura total">
        <div style={{ width: 360 }}>
          <GlassButton fullWidth material="solid" tone="accent" size="lg">
            Criar conta
          </GlassButton>
        </div>
      </Section>
    </div>
  ),
};

export const Estados: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={col}>
      <Section title="Glass">
        <GlassButton tone="accent">Normal</GlassButton>
        <GlassButton tone="accent" loading>
          Carregando
        </GlassButton>
        <GlassButton tone="accent" loading loadingText="Salvando…">
          Salvar
        </GlassButton>
        <GlassButton tone="accent" disabled>
          Desabilitado
        </GlassButton>
      </Section>
      <Section title="Solid 3D">
        <GlassButton material="solid" tone="accent" leadingIcon={<Check />}>
          Normal
        </GlassButton>
        <GlassButton material="solid" tone="accent" loading>
          Carregando
        </GlassButton>
        <GlassButton material="solid" tone="danger" loading loadingText="Excluindo…">
          Excluir
        </GlassButton>
        <GlassButton material="solid" tone="danger" disabled leadingIcon={<Trash />}>
          Desabilitado
        </GlassButton>
      </Section>
    </div>
  ),
};

/**
 * Liquid Glass com refração real via SVG (Chromium). Nos demais navegadores,
 * o mesmo botão usa o vidro CSS automaticamente.
 */
export const LiquidGlass: Story = {
  name: 'Liquid Glass (refração)',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ ...row, gap: 24 }}>
      <GlassButton material="liquid" size="xl" shape="pill" trailingIcon={<ArrowRight />}>
        Explorar
      </GlassButton>
      <GlassButton
        material="liquid"
        size="xl"
        shape="pill"
        materialOverrides={{ refraction: 70, blur: 2 }}
        leadingIcon={<Sparkles />}
      >
        Refração 70
      </GlassButton>
      <GlassButton material="liquid" size="xl" shape="circle" aria-label="Favoritar">
        <Heart />
      </GlassButton>
    </div>
  ),
};

/** Variações por instância com `materialOverrides` — sem CSS novo. */
export const Variacoes: Story = {
  name: 'Variações de material',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={col}>
      <Section title="Glass">
        <GlassButton materialOverrides={{ blur: 4, opacity: 0.04 }}>Vidro limpo</GlassButton>
        <GlassButton materialOverrides={{ blur: 40, opacity: 0.2 }}>Vidro fosco</GlassButton>
        <GlassButton materialOverrides={{ tint: '#f472b6', opacity: 0.22, saturate: 2 }}>
          Vidro rosé
        </GlassButton>
      </Section>
      <Section title="Solid 3D">
        <GlassButton material="solid" materialOverrides={{ tone: '#f59e0b', depth: 6 }}>
          Âmbar profundo
        </GlassButton>
        <GlassButton material="solid" materialOverrides={{ tone: '#8b5cf6', depth: 2, gloss: 0.8 }}>
          Violeta brilhante
        </GlassButton>
      </Section>
    </div>
  ),
};
