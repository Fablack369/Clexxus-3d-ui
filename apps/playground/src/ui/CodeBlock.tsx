import { useCopy } from '../lib/clipboard';
import { Check, Copy } from './icons';

export function CodeBlock({ code, title }: { code: string; title?: string }) {
  const { copied, copy } = useCopy();
  return (
    <figure className="cx-surface m-0 overflow-hidden rounded-cx-lg" data-cx-material="glass">
      <figcaption className="flex items-center justify-between gap-3 border-b border-cx-border px-4 py-2">
        <span className="text-xs font-medium text-cx-fg-muted">{title ?? 'TSX'}</span>
        <button
          type="button"
          onClick={() => copy(code)}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-cx-fg-muted transition-colors hover:text-cx-fg focus-visible:outline-2 focus-visible:outline-cx-focus"
        >
          <span className="size-3.5">{copied ? <Check /> : <Copy />}</span>
          <span aria-live="polite">{copied ? 'Copiado' : 'Copiar'}</span>
        </button>
      </figcaption>
      {/* tabIndex: blocos com rolagem horizontal precisam ser alcançáveis pelo teclado. */}
      <pre
        tabIndex={0}
        aria-label={title ?? 'Código'}
        className="m-0 overflow-x-auto p-4 focus-visible:outline-2 focus-visible:outline-cx-focus font-mono text-[12.5px] leading-relaxed text-cx-fg"
      >
        <code>{code}</code>
      </pre>
    </figure>
  );
}
