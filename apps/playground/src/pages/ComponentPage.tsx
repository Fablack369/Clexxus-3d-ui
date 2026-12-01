import { componentRegistry } from 'clexxus-3d-ui/meta';
import { useMemo, useState } from 'react';
import { ControlsPanel, initialValues, type Values } from '../controls/ControlsPanel';
import { useCopy } from '../lib/clipboard';
import { toJsx } from '../lib/codegen';
import { previews } from '../previews/registry';
import { Badge } from '../ui/Badge';
import { CodeBlock } from '../ui/CodeBlock';
import { Check, Copy } from '../ui/icons';
import { Section } from '../ui/Section';
import { Stage } from '../ui/Stage';

const clean = (values: Values) =>
  Object.fromEntries(Object.entries(values).filter(([, v]) => v !== undefined && v !== ''));

export default function ComponentPage({ slug }: { slug: string }) {
  const meta = componentRegistry.find((c) => c.slug === slug);
  const entry = previews[slug];
  const defaults = useMemo(
    () => (meta ? initialValues(meta.props, entry?.initial) : {}),
    [meta, entry],
  );
  const [values, setValues] = useState<Values>(defaults);
  const { copied, copy } = useCopy();

  if (!meta || !entry) {
    return (
      <div className="grid gap-3 py-20 text-center">
        <h1 className="m-0 text-2xl font-semibold">Componente não encontrado</h1>
        <a href="#/" className="text-cx-accent">
          Voltar para a galeria
        </a>
      </div>
    );
  }

  const current = clean(values);
  const metaDefaults = Object.fromEntries(
    meta.props.filter((p) => p.default !== undefined).map((p) => [p.name, p.default]),
  );
  const code = toJsx(
    meta.name,
    entry.codeValues?.(current) ?? current,
    metaDefaults,
    entry.codeExtra?.(current),
  );
  const importLine = `import { ${meta.name} } from '${meta.importPath}';`;

  return (
    <article className="grid min-w-0 grid-cols-1 gap-12">
      <header className="grid min-w-0 grid-cols-1 gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge>{meta.category}</Badge>
          <Badge tone={meta.status === 'estável' ? 'success' : 'warning'}>{meta.status}</Badge>
          <Badge tone={meta.usesWebGL ? 'accent' : 'success'}>
            {meta.usesWebGL ? 'WebGL' : 'Somente CSS'}
          </Badge>
        </div>
        <h1 className="m-0 text-3xl font-semibold tracking-tight md:text-4xl">{meta.name}</h1>
        <p className="m-0 max-w-3xl text-cx-fg-muted">{meta.description}</p>
        <button
          type="button"
          onClick={() => copy(importLine)}
          className="cx-surface inline-flex w-fit max-w-full items-center gap-3 rounded-cx-sm px-3.5 py-2 text-left font-mono text-xs text-cx-fg"
          data-cx-material="glass"
        >
          <span className="sr-only">Copiar: </span>
          <span className="truncate">{importLine}</span>
          <span className="sr-only" aria-live="polite">
            {copied ? ' — copiado' : ''}
          </span>
          <span className="size-3.5 shrink-0 text-cx-fg-muted">
            {copied ? <Check /> : <Copy />}
          </span>
        </button>
      </header>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="grid min-w-0 grid-cols-1 gap-4">
          <Stage plate={entry.plate?.(values)} minHeight={meta.usesWebGL ? 420 : 320}>
            {entry.render(current)}
          </Stage>
          <CodeBlock code={code} title="Código gerado a partir das propriedades" />
        </div>
        <ControlsPanel
          props={meta.props}
          values={values}
          onChange={(name, value) => setValues((v) => ({ ...v, [name]: value }))}
          onReset={() => setValues(defaults)}
        />
      </div>

      <Section
        id="demos"
        title="Estados e animações"
        description="Demonstrações interativas — use o mouse, o teclado e as preferências da barra lateral."
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {entry.demos.map((demo) => (
            <figure key={demo.title} className="m-0 grid min-w-0 grid-cols-1 gap-3">
              <Stage minHeight={220}>{demo.render()}</Stage>
              <figcaption>
                <span className="text-sm font-medium">{demo.title}</span>
                {demo.description && (
                  <span className="block text-sm text-cx-fg-muted">{demo.description}</span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section id="exemplos" title="Exemplos de uso">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {meta.examples.map((ex) => (
            <CodeBlock key={ex.title} code={ex.code} title={ex.title} />
          ))}
        </div>
      </Section>

      <Section id="props" title="Propriedades">
        <div className="cx-surface overflow-x-auto rounded-cx-xl" data-cx-material="glass">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-cx-border text-xs text-cx-fg-muted">
                <th scope="col" className="px-4 py-3 font-medium">
                  Prop
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Tipo
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Padrão
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Descrição
                </th>
              </tr>
            </thead>
            <tbody>
              {meta.props.map((p) => (
                <tr key={p.name} className="border-b border-cx-border last:border-0 align-top">
                  <th
                    scope="row"
                    className="px-4 py-3 font-mono text-xs font-semibold text-cx-accent"
                  >
                    {p.name}
                  </th>
                  <td className="px-4 py-3 font-mono text-xs text-cx-fg-muted">{p.type}</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {p.default === undefined ? '—' : String(p.default)}
                  </td>
                  <td className="px-4 py-3 text-cx-fg-muted">{p.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="a11y" title="Acessibilidade">
        <ul className="m-0 grid gap-2 pl-5 text-sm text-cx-fg-muted">
          {meta.accessibility.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
    </article>
  );
}
