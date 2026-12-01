/**
 * Verifica, após o build, que todo arquivo referenciado em package.json#exports existe.
 * Uso: `pnpm check:exports` (roda automaticamente no fim de `pnpm build`).
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8')) as {
  exports: Record<string, string | Record<string, string>>;
};

const missing: string[] = [];
for (const [subpath, target] of Object.entries(pkg.exports)) {
  const files =
    typeof target === 'string'
      ? [target]
      : Object.entries(target)
          .filter(([condition]) => condition !== 'clexxus-source')
          .map(([, file]) => file);
  for (const file of files) {
    if (!existsSync(resolve(root, file))) missing.push(`${subpath} → ${file}`);
  }
}

if (missing.length) {
  console.error(`✗ exports apontando para arquivos inexistentes:\n  ${missing.join('\n  ')}`);
  process.exit(1);
}
console.log(`✓ ${Object.keys(pkg.exports).length} exports válidos`);
