import {
  lightVars,
  materialVars,
  MATERIAL_KINDS,
  useClexxusTheme,
  type MaterialKind,
} from 'clexxus-3d-ui';
import { GlassButton } from 'clexxus-3d-ui/glass-button';
import { GlassSwitch } from 'clexxus-3d-ui/glass-switch';
import { useState, type CSSProperties } from 'react';
import { ColorField, RangeField, SegmentedField } from '../controls/fields';
import { CodeBlock } from '../ui/CodeBlock';
import { Sparkles } from '../ui/icons';
import { Stage } from '../ui/Stage';

type Params = Record<string, number | string>;

const SLIDERS: Record<
  MaterialKind,
  { key: string; label: string; min: number; max: number; step: number; unit?: string }[]
> = {
  glass: [
    { key: 'blur', label: 'Desfoque', min: 0, max: 64, step: 1, unit: 'px' },
    { key: 'opacity', label: 'Opacidade da tinta', min: 0, max: 1, step: 0.01 },
    { key: 'saturate', label: 'Saturação', min: 0.5, max: 3, step: 0.05 },
    { key: 'highlight', label: 'Brilho especular', min: 0, max: 1, step: 0.05 },
    { key: 'borderOpacity', label: 'Borda', min: 0, max: 1, step: 0.05 },
  ],
  liquid: [
    { key: 'blur', label: 'Desfoque', min: 0, max: 32, step: 1, unit: 'px' },
    { key: 'opacity', label: 'Opacidade da tinta', min: 0, max: 1, step: 0.01 },
    { key: 'refraction', label: 'Refração (Chromium)', min: 0, max: 80, step: 1 },
    { key: 'bezel', label: 'Borda lenticular', min: 0, max: 40, step: 1, unit: 'px' },
    { key: 'highlight', label: 'Brilho especular', min: 0, max: 1, step: 0.05 },
  ],
  neumorphic: [
    { key: 'distance', label: 'Distância', min: 0, max: 24, step: 1, unit: 'px' },
    { key: 'blur', label: 'Suavidade', min: 0, max: 48, step: 1, unit: 'px' },
    { key: 'intensity', label: 'Intensidade', min: 0, max: 1, step: 0.05 },
  ],
  solid: [
    { key: 'depth', label: 'Espessura', min: 0, max: 12, step: 1, unit: 'px' },
    { key: 'bevel', label: 'Bisel', min: 0, max: 1, step: 0.05 },
    { key: 'gloss', label: 'Verniz', min: 0, max: 1, step: 0.05 },
  ],
};

export default function MaterialsPage() {
  const { theme } = useClexxusTheme();
  const [kind, setKind] = useState<MaterialKind>('glass');
  const [angle, setAngle] = useState(theme.lighting.angle);
  const [params, setParams] = useState<Record<MaterialKind, Params>>(() => ({
    glass: { ...theme.materials.glass },
    liquid: { ...theme.materials.liquid },
    neumorphic: { ...theme.materials.neumorphic },
    solid: { ...theme.materials.solid, tone: theme.colors.accent },
  }));

  const current = params[kind];
  const overrides = Object.fromEntries(
    SLIDERS[kind]
      .map((s) => [s.key, current[s.key]])
      .concat(kind === 'solid' ? [['tone', current.tone]] : []),
  );
  const style = { ...materialVars(kind, overrides), ...lightVars(angle) } as CSSProperties;
  const set = (key: string, value: number | string) =>
    setParams((p) => ({ ...p, [kind]: { ...p[kind], [key]: value } }));

  const code = `import { materialVars, lightVars } from 'clexxus-3d-ui';

<div
  className="cx-surface"
  data-cx-material="${kind}"
  style={{
    ...materialVars('${kind}', ${JSON.stringify(overrides).replace(/"(\w+)":/g, '$1: ')}),
    ...lightVars(${angle}),
  }}
/>

// ou direto nos componentes:
<GlassButton material="${kind}" materialOverrides={…} />`;

  return (
    <div className="grid grid-cols-1 gap-10">
      <header className="grid gap-3">
        <h1 className="m-0 text-3xl font-semibold tracking-tight md:text-4xl">
          Laboratório de materiais
        </h1>
        <p className="m-0 max-w-3xl text-cx-fg-muted">
          Crie variações de qualquer material em tempo real. Os mesmos parâmetros valem para
          superfícies, botões e switches — e a luz orienta brilhos e sombras de todos.
        </p>
      </header>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <Stage plate={kind === 'neumorphic'} minHeight={440}>
          <div className="grid justify-items-center gap-8" style={style}>
            <div
              className="cx-surface cx-pressable grid h-44 w-72 max-w-full content-end gap-1 rounded-cx-xl p-5"
              data-cx-material={kind}
              tabIndex={0}
            >
              <strong className="text-base">Superfície</strong>
              <span className="text-xs opacity-75">
                class="cx-surface" data-cx-material="{kind}"
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5">
              <GlassButton
                material={kind}
                materialOverrides={overrides}
                leadingIcon={<Sparkles />}
                tone={kind === 'solid' ? 'accent' : 'neutral'}
              >
                GlassButton
              </GlassButton>
              <GlassSwitch
                material={kind}
                materialOverrides={overrides}
                defaultChecked
                aria-label="Exemplo de switch"
              />
            </div>
          </div>
        </Stage>

        <aside
          aria-label="Parâmetros do material"
          className="cx-surface grid gap-5 rounded-cx-xl p-5"
          data-cx-material="glass"
        >
          <SegmentedField
            label="Material"
            value={kind}
            options={MATERIAL_KINDS}
            onChange={(v) => setKind(v as MaterialKind)}
          />
          <RangeField
            label="Direção da luz"
            value={angle}
            min={0}
            max={360}
            step={1}
            unit="°"
            onChange={setAngle}
          />
          {SLIDERS[kind].map((s) => (
            <RangeField
              key={s.key}
              label={s.label}
              value={Number(current[s.key])}
              min={s.min}
              max={s.max}
              step={s.step}
              unit={s.unit}
              onChange={(v) => set(s.key, v)}
            />
          ))}
          {kind === 'solid' && (
            <ColorField
              label="Cor do corpo"
              value={String(current.tone)}
              onChange={(v) => set('tone', v)}
            />
          )}
        </aside>
      </div>

      <CodeBlock code={code} title="Código da variação" />
    </div>
  );
}
