import { GlassSwitch } from 'clexxus-3d-ui/glass-switch';
import { useId } from 'react';

const labelCls = 'text-xs font-medium text-cx-fg-muted';
const inputCls =
  'w-full rounded-cx-sm border border-cx-border bg-[color-mix(in_srgb,var(--cx-bg)_60%,transparent)] px-3 py-2 text-sm text-cx-fg outline-none transition-colors focus-visible:border-cx-accent focus-visible:ring-2 focus-visible:ring-cx-focus/40';

/** Controle segmentado (radiogroup) — opções curtas. */
export function SegmentedField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="grid gap-1.5">
      <span id={id} className={labelCls}>
        {label}
      </span>
      <div
        role="radiogroup"
        aria-labelledby={id}
        className="flex flex-wrap gap-1 rounded-cx-sm border border-cx-border bg-[color-mix(in_srgb,var(--cx-bg)_50%,transparent)] p-1"
      >
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            role="radio"
            aria-checked={value === opt}
            onClick={() => onChange(opt)}
            className={`flex-1 rounded-[7px] px-2.5 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-cx-focus ${
              value === opt
                ? 'bg-cx-accent text-cx-accent-fg shadow-cx-1'
                : 'text-cx-fg-muted hover:bg-[color-mix(in_srgb,var(--cx-fg)_8%,transparent)] hover:text-cx-fg'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={inputCls}>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

export function TextField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputCls}
      />
    </div>
  );
}

export function RangeField({
  label,
  value,
  min,
  max,
  step,
  unit = '',
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  onChange: (v: number) => void;
}) {
  const id = useId();
  return (
    <div className="grid gap-1.5">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className={labelCls}>
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-xs text-cx-fg">
          {value}
          {unit}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-(--cx-accent)"
      />
    </div>
  );
}

export function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs text-cx-fg">{value}</span>
        <input
          id={id}
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="size-8 cursor-pointer rounded-md border border-cx-border bg-transparent p-0.5"
        />
      </div>
    </div>
  );
}

/** Booleano usando o próprio GlassSwitch da biblioteca. */
export function BooleanField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <GlassSwitch
      size="sm"
      label={<span className={labelCls}>{label}</span>}
      labelPosition="start"
      fullWidth
      checked={value}
      onCheckedChange={onChange}
    />
  );
}
