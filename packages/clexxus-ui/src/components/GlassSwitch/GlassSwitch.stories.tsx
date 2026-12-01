import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { Check, Moon, Sun, X } from '../../docs/icons';
import { GlassButton } from '../GlassButton/GlassButton';
import { GlassSwitch } from './GlassSwitch';

const row: CSSProperties = { display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' };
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
  title: 'Componentes/GlassSwitch',
  component: GlassSwitch,
  args: {
    label: 'Notificações',
    material: 'glass',
    tone: 'accent',
    size: 'md',
    labelPosition: 'end',
    disabled: false,
    fullWidth: false,
    defaultChecked: true,
  },
  argTypes: {
    material: { control: 'inline-radio', options: ['glass', 'liquid', 'neumorphic', 'solid'] },
    tone: { control: 'inline-radio', options: ['accent', 'neutral', 'success', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    labelPosition: { control: 'inline-radio', options: ['start', 'end'] },
    label: { control: 'text' },
    description: { control: 'text' },
    checked: { control: 'boolean' },
    icons: { control: false },
    materialOverrides: { control: 'object' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Interruptor acessível (`role="switch"`) com quatro materiais, tons, três tamanhos, rótulo e descrição ' +
          'associados, ícones no polegar e envio em formulários. Mola física em CSS puro (linear()). ' +
          'Importe individualmente: `import { GlassSwitch } from "clexxus-3d-ui/glass-switch"`.',
      },
    },
  },
} satisfies Meta<typeof GlassSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) =>
    args.material === 'neumorphic' ? (
      <div style={{ padding: 32, borderRadius: 28, background: 'var(--cx-neu-base)' }}>
        <GlassSwitch {...args} />
      </div>
    ) : (
      <GlassSwitch {...args} />
    ),
};

export const Materiais: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={col}>
      <Section title="Glass">
        <GlassSwitch aria-label="Glass desligado" />
        <GlassSwitch aria-label="Glass ligado" defaultChecked />
        <GlassSwitch aria-label="Glass sucesso" tone="success" defaultChecked />
        <GlassSwitch aria-label="Glass perigo" tone="danger" defaultChecked />
      </Section>
      <Section title="Liquid Glass">
        <GlassSwitch material="liquid" aria-label="Liquid desligado" />
        <GlassSwitch material="liquid" aria-label="Liquid ligado" defaultChecked />
        <GlassSwitch material="liquid" aria-label="Liquid sucesso" tone="success" defaultChecked />
        <GlassSwitch material="liquid" aria-label="Liquid perigo" tone="danger" defaultChecked />
      </Section>
      <Section title="Neumorphic" plate>
        <GlassSwitch material="neumorphic" aria-label="Neumorphic desligado" />
        <GlassSwitch material="neumorphic" aria-label="Neumorphic ligado" defaultChecked />
        <GlassSwitch
          material="neumorphic"
          aria-label="Neumorphic sucesso"
          tone="success"
          defaultChecked
        />
        <GlassSwitch
          material="neumorphic"
          aria-label="Neumorphic perigo"
          tone="danger"
          defaultChecked
        />
      </Section>
      <Section title="Solid 3D">
        <GlassSwitch material="solid" aria-label="Solid desligado" />
        <GlassSwitch material="solid" aria-label="Solid ligado" defaultChecked />
        <GlassSwitch material="solid" aria-label="Solid sucesso" tone="success" defaultChecked />
        <GlassSwitch material="solid" aria-label="Solid perigo" tone="danger" defaultChecked />
      </Section>
    </div>
  ),
};

export const Tamanhos: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={row}>
      <GlassSwitch size="sm" label="Pequeno" defaultChecked />
      <GlassSwitch size="md" label="Médio" defaultChecked />
      <GlassSwitch size="lg" label="Grande" defaultChecked />
    </div>
  ),
};

export const RotulosEDescricao: Story = {
  name: 'Rótulos e descrição',
  parameters: { controls: { disable: true } },
  render: () => (
    <div
      className="cx-surface"
      data-cx-material="glass"
      style={{ width: 420, padding: 8, borderRadius: 24 }}
    >
      {[
        ['Wi-Fi', 'Conectado a "Estúdio 5G"', true],
        ['Bluetooth', undefined, false],
        ['Backup automático', 'Todos os dias às 3h. Usa até 2 GB.', true],
        ['Modo avião', 'Indisponível durante chamadas', false, true],
      ].map(([title, desc, on, disabled]) => (
        <div key={String(title)} style={{ padding: '14px 16px' }}>
          <GlassSwitch
            fullWidth
            labelPosition="start"
            label={title as string}
            description={desc as string | undefined}
            defaultChecked={on as boolean}
            disabled={Boolean(disabled)}
          />
        </div>
      ))}
    </div>
  ),
};

export const ComIcones: Story = {
  name: 'Ícones no polegar',
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={row}>
      <GlassSwitch
        size="lg"
        aria-label="Confirmar"
        icons={{ on: <Check />, off: <X /> }}
        defaultChecked
      />
      <GlassSwitch
        size="lg"
        material="solid"
        tone="success"
        aria-label="Ativo"
        icons={{ on: <Check />, off: <X /> }}
      />
      <GlassSwitch
        size="lg"
        material="liquid"
        tone="neutral"
        aria-label="Modo escuro"
        icons={{ on: <Moon />, off: <Sun /> }}
        defaultChecked
      />
    </div>
  ),
};

/** Exemplo controlado — o estado vive no componente pai. */
export const Controlado: Story = {
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [on, setOn] = useState(false);
    return (
      <div style={{ display: 'grid', gap: 20, justifyItems: 'center' }}>
        <GlassSwitch
          size="lg"
          label={on ? 'Ligado' : 'Desligado'}
          checked={on}
          onCheckedChange={setOn}
        />
        <GlassButton size="sm" shape="pill" onClick={() => setOn((v) => !v)}>
          Alternar pelo pai
        </GlassButton>
      </div>
    );
  },
};

export const Estados: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={row}>
      <GlassSwitch label="Desligado" />
      <GlassSwitch label="Ligado" defaultChecked />
      <GlassSwitch label="Desabilitado" disabled />
      <GlassSwitch label="Desabilitado ligado" disabled defaultChecked />
    </div>
  ),
};
