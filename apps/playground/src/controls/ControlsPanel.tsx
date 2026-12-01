import type { PropMeta } from 'clexxus-3d-ui/meta';
import {
  BooleanField,
  ColorField,
  RangeField,
  SegmentedField,
  SelectField,
  TextField,
} from './fields';
import { Reset } from '../ui/icons';

export type Values = Record<string, unknown>;

/** Valores iniciais a partir de `default` dos metadados (apenas quando compatível com o controle). */
export function initialValues(props: PropMeta[], extra: Values = {}): Values {
  const values: Values = {};
  for (const p of props) {
    if (!p.control) continue;
    const d = p.default;
    switch (p.control.type) {
      case 'boolean':
        values[p.name] = typeof d === 'boolean' ? d : false;
        break;
      case 'number':
        values[p.name] = typeof d === 'number' ? d : p.control.min;
        break;
      case 'radio':
      case 'select':
        values[p.name] =
          typeof d === 'string' && p.control.options.includes(d) ? d : p.control.options[0];
        break;
      case 'color':
        values[p.name] = typeof d === 'string' ? d : '#5cbcff';
        break;
      default:
        values[p.name] = typeof d === 'string' ? d : '';
    }
  }
  return { ...values, ...extra };
}

/** Painel de propriedades gerado a partir dos metadados do componente. */
export function ControlsPanel({
  props,
  values,
  onChange,
  onReset,
}: {
  props: PropMeta[];
  values: Values;
  onChange: (name: string, value: unknown) => void;
  onReset: () => void;
}) {
  const controllable = props.filter((p) => p.control);
  const groups = [...new Set(controllable.map((p) => p.group ?? 'Geral'))];

  return (
    <aside
      aria-label="Propriedades"
      className="cx-surface grid content-start gap-5 rounded-cx-xl p-5"
      data-cx-material="glass"
    >
      <div className="flex items-center justify-between">
        <h2 className="m-0 text-sm font-semibold">Propriedades</h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-cx-fg-muted hover:text-cx-fg focus-visible:outline-2 focus-visible:outline-cx-focus"
        >
          <span className="size-3.5">
            <Reset />
          </span>
          Redefinir
        </button>
      </div>

      {groups.map((group) => (
        <fieldset key={group} className="m-0 grid gap-3.5 border-0 p-0">
          <legend className="mb-2 p-0 text-[11px] font-semibold tracking-[0.08em] text-cx-fg-subtle uppercase">
            {group}
          </legend>
          {controllable
            .filter((p) => (p.group ?? 'Geral') === group)
            .map((p) => {
              const c = p.control!;
              const v = values[p.name];
              const set = (next: unknown) => onChange(p.name, next);
              switch (c.type) {
                case 'radio':
                  return (
                    <SegmentedField
                      key={p.name}
                      label={p.name}
                      value={String(v)}
                      options={c.options}
                      onChange={set}
                    />
                  );
                case 'select':
                  return (
                    <SelectField
                      key={p.name}
                      label={p.name}
                      value={String(v)}
                      options={c.options}
                      onChange={set}
                    />
                  );
                case 'boolean':
                  return (
                    <BooleanField key={p.name} label={p.name} value={Boolean(v)} onChange={set} />
                  );
                case 'number':
                  return (
                    <RangeField
                      key={p.name}
                      label={p.name}
                      value={Number(v)}
                      min={c.min}
                      max={c.max}
                      step={c.step}
                      onChange={set}
                    />
                  );
                case 'color':
                  return (
                    <ColorField key={p.name} label={p.name} value={String(v)} onChange={set} />
                  );
                default:
                  return (
                    <TextField key={p.name} label={p.name} value={String(v ?? '')} onChange={set} />
                  );
              }
            })}
        </fieldset>
      ))}
    </aside>
  );
}
