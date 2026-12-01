/** Escreve os arquivos CSS gerados a partir dos tokens. Uso: `pnpm tokens`. */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { GENERATED_FILES, generateTailwindThemeCss, generateTokensCss } from './tokens-css';

const root = resolve(import.meta.dirname, '..');
const outputs: [string, string][] = [
  [GENERATED_FILES.tokens, generateTokensCss()],
  [GENERATED_FILES.tailwindTheme, generateTailwindThemeCss()],
];

for (const [file, content] of outputs) {
  const path = resolve(root, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  console.log(`✓ ${file}`);
}
