import type { GlassButtonProps } from 'clexxus-3d-ui/glass-button';
import { GlassButton } from 'clexxus-3d-ui/glass-button';
import type { GlassSwitchProps } from 'clexxus-3d-ui/glass-switch';
import { GlassSwitch } from 'clexxus-3d-ui/glass-switch';
import { useState, type ReactNode } from 'react';
import type { Values } from '../controls/ControlsPanel';
import { Stage } from '../ui/Stage';
import { ArrowRight, Check, Heart, Moon, Plus, Sparkles, Sun, X } from '../ui/icons';
import { CanvasPreview } from './CanvasPreview';

export interface Demo {
  title: string;
  description?: string;
  render: () => ReactNode;
}

export interface PreviewEntry {
  /** Valores extras que não vêm dos metadados (ex.: rótulo inicial). */
  initial?: Values;
  /** Preview principal, controlado pelo painel. */
  render: (values: Values) => ReactNode;
  /** Usa a placa neumórfica no palco? */
  plate?: (values: Values) => boolean;
  /** Transforma os valores antes de gerar o código. */
  codeValues?: (values: Values) => Values;
  /** Atributos extras no código gerado. */
  codeExtra?: (values: Values) => string[];
  /** Demonstrações de estados e animações. */
  demos: Demo[];
  /** Preview estático e leve para a galeria. */
  thumbnail: () => ReactNode;
}

const MATERIALS = ['glass', 'liquid', 'neumorphic', 'solid'] as const;
const row = 'flex flex-wrap items-center justify-center gap-4';

function LoadingDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <GlassButton
      tone="accent"
      material="solid"
      loading={loading}
      loadingText="Salvando…"
      leadingIcon={<Check />}
      onClick={() => {
        setLoading(true);
        setTimeout(() => setLoading(false), 1800);
      }}
    >
      Clique para salvar
    </GlassButton>
  );
}

function ControlledSwitchDemo() {
  const [dark, setDark] = useState(true);
  return (
    <div className="grid justify-items-center gap-4">
      <GlassSwitch
        size="lg"
        material="liquid"
        tone="neutral"
        icons={{ on: <Moon />, off: <Sun /> }}
        checked={dark}
        onCheckedChange={setDark}
        label={dark ? 'Modo escuro' : 'Modo claro'}
      />
      <GlassButton size="sm" shape="pill" onClick={() => setDark((d) => !d)}>
        Alternar pelo componente pai
      </GlassButton>
    </div>
  );
}

export const previews: Record<string, PreviewEntry> = {
  'glass-button': {
    initial: { children: 'Começar agora' },
    render: (v) => {
      const { children, ...props } = v as Partial<GlassButtonProps> & { children?: string };
      const circle = props.shape === 'circle';
      return (
        <GlassButton
          {...props}
          aria-label={circle ? 'Favoritar' : undefined}
          trailingIcon={!circle && props.size !== 'sm' ? <ArrowRight /> : undefined}
        >
          {circle ? <Heart /> : children}
        </GlassButton>
      );
    },
    plate: (v) => v.material === 'neumorphic',
    codeExtra: (v) =>
      v.shape === 'circle'
        ? ['aria-label="Favoritar"']
        : v.size !== 'sm'
          ? ['trailingIcon={<ArrowRight />}']
          : [],
    demos: [
      {
        title: 'Materiais × tons',
        description: 'Os quatro materiais com os tons semânticos.',
        render: () => (
          <div className="grid gap-5">
            {MATERIALS.map((m) => {
              const content = (
                <div className={row}>
                  {(['neutral', 'accent', 'success', 'danger'] as const).map((tone) => (
                    <GlassButton key={tone} material={m} tone={tone} size="sm">
                      {tone}
                    </GlassButton>
                  ))}
                </div>
              );
              return m === 'neumorphic' ? (
                <div key={m} className="rounded-cx-xl bg-(--cx-neu-base) p-4">
                  {content}
                </div>
              ) : (
                <div key={m}>{content}</div>
              );
            })}
          </div>
        ),
      },
      {
        title: 'Pressione e passe o mouse',
        description:
          'Mola de pressão, véu de hover e brilho especular que segue o ponteiro. O sólido afunda.',
        render: () => (
          <div className={row}>
            <GlassButton size="lg" leadingIcon={<Sparkles />}>
              Glass
            </GlassButton>
            <GlassButton size="lg" material="liquid" shape="pill">
              Liquid Glass
            </GlassButton>
            <GlassButton size="lg" material="solid" tone="accent">
              Solid 3D
            </GlassButton>
          </div>
        ),
      },
      {
        title: 'Carregamento',
        description: 'Spinner, aria-busy e bloqueio de cliques mantendo o foco.',
        render: () => (
          <div className={row}>
            <LoadingDemo />
            <GlassButton loading>Sem texto</GlassButton>
            <GlassButton disabled>Desabilitado</GlassButton>
          </div>
        ),
      },
      {
        title: 'Formas e ícones',
        render: () => (
          <div className={row}>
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
          </div>
        ),
      },
    ],
    thumbnail: () => (
      <div className="flex flex-wrap items-center justify-center gap-2">
        <GlassButton size="sm" tabIndex={-1}>
          Glass
        </GlassButton>
        <GlassButton size="sm" material="solid" tone="accent" tabIndex={-1}>
          Solid
        </GlassButton>
      </div>
    ),
  },

  'glass-switch': {
    initial: { label: 'Notificações', checked: true },
    codeValues: ({ checked, ...rest }) => ({ ...rest, defaultChecked: checked }),
    render: (v) => {
      const { checked, ...props } = v as Partial<GlassSwitchProps>;
      // `checked` do painel vira estado inicial; o switch continua interativo.
      return <GlassSwitch key={String(checked)} {...props} defaultChecked={Boolean(checked)} />;
    },
    plate: (v) => v.material === 'neumorphic',
    demos: [
      {
        title: 'Materiais × tons',
        render: () => (
          <div className="grid gap-5">
            {MATERIALS.map((m) => {
              const content = (
                <div className="flex flex-wrap items-center justify-center gap-5">
                  {(['accent', 'success', 'danger', 'neutral'] as const).map((tone) => (
                    <GlassSwitch
                      key={tone}
                      material={m}
                      tone={tone}
                      defaultChecked
                      aria-label={`${m} ${tone}`}
                    />
                  ))}
                  <GlassSwitch material={m} aria-label={`${m} desligado`} />
                </div>
              );
              return m === 'neumorphic' ? (
                <div key={m} className="rounded-cx-xl bg-(--cx-neu-base) p-4">
                  {content}
                </div>
              ) : (
                <div key={m}>{content}</div>
              );
            })}
          </div>
        ),
      },
      {
        title: 'Lista de ajustes',
        description: 'labelPosition="start" + fullWidth, com descrição associada.',
        render: () => (
          <div
            className="cx-surface grid w-full max-w-md divide-y divide-cx-border rounded-cx-xl"
            data-cx-material="glass"
          >
            {[
              ['Wi-Fi', 'Conectado a "Estúdio 5G"', true],
              ['Bluetooth', undefined, false],
              ['Backup automático', 'Todos os dias às 3h', true],
            ].map(([title, desc, on]) => (
              <div key={String(title)} className="px-5 py-4">
                <GlassSwitch
                  fullWidth
                  labelPosition="start"
                  label={title as string}
                  description={desc as string | undefined}
                  defaultChecked={on as boolean}
                />
              </div>
            ))}
          </div>
        ),
      },
      {
        title: 'Controlado com ícones',
        description: 'O estado vive no componente pai; ícones dentro do polegar.',
        render: () => <ControlledSwitchDemo />,
      },
      {
        title: 'Pressione',
        description: 'O polegar estica na direção do movimento enquanto pressionado.',
        render: () => (
          <div className="flex items-center gap-6">
            <GlassSwitch size="lg" aria-label="Exemplo 1" icons={{ on: <Check />, off: <X /> }} />
            <GlassSwitch
              size="lg"
              material="solid"
              tone="success"
              defaultChecked
              aria-label="Exemplo 2"
            />
          </div>
        ),
      },
    ],
    thumbnail: () => (
      <div className="flex items-center gap-3">
        <GlassSwitch defaultChecked aria-label="Exemplo" tabIndex={-1} />
        <GlassSwitch
          material="solid"
          tone="success"
          defaultChecked
          aria-label="Exemplo"
          tabIndex={-1}
        />
      </div>
    ),
  },

  'clexxus-canvas': {
    initial: { animate: true },
    render: (v) => <CanvasPreview {...v} />,
    codeValues: (v) => ({ ...v, children: '<Scene />' }),
    codeExtra: () => ['label="Formas de vidro"'],
    demos: [
      {
        title: 'Fallback (pôster CSS)',
        description:
          'Exibido ao carregar, sem WebGL, com contexto perdido ou enabled={false}. Não baixa three.js.',
        render: () => <CanvasPreview enabled={false} />,
      },
    ],
    // Miniatura sem WebGL: a galeria não baixa three.js.
    thumbnail: () => (
      <div className="relative grid size-24 place-items-center">
        <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_35%_35%,var(--cx-accent),transparent_60%),radial-gradient(circle_at_70%_70%,var(--cx-accent-2),transparent_60%)] blur-xl" />
        <span className="cx-surface size-20 rounded-full" data-cx-material="glass" />
      </div>
    ),
  },
};

export { Stage };
