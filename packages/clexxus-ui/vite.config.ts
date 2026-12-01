import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import pkg from './package.json' with { type: 'json' };

/**
 * Vite Library Mode — build da biblioteca publicável.
 *
 * - Multi-entry: gerado a partir de package.json#exports.
 * - preserveModules: mantém um arquivo por módulo para tree-shaking real.
 * - Dependências e peerDependencies ficam externas (nunca embutidas no bundle).
 * - O CSS é compilado separadamente pela CLI do Tailwind (ver script build:css).
 */
type ExportTarget = { 'clexxus-source'?: string; import?: string };

/**
 * Entries derivados de package.json#exports (fonte única): cada subpath com
 * `import` + `clexxus-source` vira um entry. Adicionar um componente = adicionar o export.
 */
const entries = Object.fromEntries(
  Object.values(pkg.exports as Record<string, ExportTarget | string>)
    .filter(
      (t): t is Required<ExportTarget> =>
        typeof t === 'object' && !!t.import && !!t['clexxus-source'],
    )
    .map((t) => [
      t.import.replace(/^\.\/dist\//, '').replace(/\.js$/, ''),
      resolve(import.meta.dirname, t['clexxus-source']),
    ]),
);

const externalPackages = [
  ...Object.keys(pkg.peerDependencies ?? {}),
  ...Object.keys(pkg.dependencies ?? {}),
];
// Externaliza o pacote e qualquer subpath dele (ex.: react/jsx-runtime, three/examples/...).
const isExternal = (id: string) =>
  externalPackages.some((name) => id === name || id.startsWith(`${name}/`));

export default defineConfig({
  plugins: [
    react(),
    dts({
      tsconfigPath: './tsconfig.build.json',
      entryRoot: 'src',
      exclude: ['**/*.stories.tsx', '**/*.test.ts', '**/*.test.tsx', 'src/test/**', 'src/docs/**'],
    }),
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    sourcemap: true,
    minify: false,
    target: 'es2022',
    copyPublicDir: false,
    lib: {
      entry: entries,
      formats: ['es'],
    },
    rolldownOptions: {
      external: isExternal,
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
  },
});
