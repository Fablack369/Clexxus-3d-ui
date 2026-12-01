/**
 * Pós-build: adiciona extensões `.js` aos imports relativos dos `.d.ts` publicados.
 *
 * Com `moduleResolution: "node16" | "nodenext"`, o TypeScript exige especificadores
 * relativos completos em módulos ESM. O código-fonte usa a resolução `bundler`
 * (sem extensão), então os tipos emitidos são corrigidos aqui:
 *   './components'   → './components/index.js'
 *   './GlassButton'  → './GlassButton.js'
 */
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const dist = resolve(import.meta.dirname, '..', 'dist');
// from './x' · import('./x') · import './x' (inclui `export ... from`)
const SPECIFIER = /(\bfrom\s*|\bimport\s*\(\s*|\bimport\s+)(['"])(\.{1,2}\/[^'"]*)\2/g;
// Linhas de comentário (exemplos em JSDoc não são imports reais).
const COMMENT_LINE = /^\s*(\*|\/\/|\/\*)/;

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : path.endsWith('.d.ts') ? [path] : [];
  });
}

let changed = 0;
const unresolved: string[] = [];

for (const file of walk(dist)) {
  const source = readFileSync(file, 'utf8');

  const fixSpecifier = (match: string, prefix: string, quote: string, spec: string) => {
    if (/\.(js|mjs|cjs|json|css)$/.test(spec)) return match;
    const base = resolve(dirname(file), spec);
    const target = existsSync(`${base}.d.ts`)
      ? `${spec}.js`
      : existsSync(join(base, 'index.d.ts'))
        ? `${spec.replace(/\/$/, '')}/index.js`
        : null;
    if (!target) {
      unresolved.push(`${file.replace(dist, 'dist')}: ${spec}`);
      return match;
    }
    return `${prefix}${quote}${target}${quote}`;
  };

  const output = source
    .split('\n')
    .map((line) => (COMMENT_LINE.test(line) ? line : line.replace(SPECIFIER, fixSpecifier)))
    .join('\n');

  if (output !== source) {
    writeFileSync(file, output);
    changed++;
  }
}

if (unresolved.length) {
  console.error(`✗ imports relativos sem destino nos .d.ts:\n  ${unresolved.join('\n  ')}`);
  process.exit(1);
}
console.log(`✓ extensões .js adicionadas em ${changed} arquivos .d.ts`);
