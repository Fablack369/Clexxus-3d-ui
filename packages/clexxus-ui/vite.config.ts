import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import pkg from './package.json' with { type: 'json' };

/**
 * Vite Library Mode — build da biblioteca publicável.
 *
 * - Multi-entry: cada subpath público em package.json#exports tem um entry aqui.
 * - preserveModules: mantém um arquivo por módulo para tree-shaking real.
 * - Dependências e peerDependencies ficam externas (nunca embutidas no bundle).
 * - O CSS é compilado separadamente pela CLI do Tailwind (ver script build:css).
 */
const entries = {
  index: resolve(import.meta.dirname, 'src/index.ts'),
  'three/index': resolve(import.meta.dirname, 'src/three/index.ts'),
  'tokens/index': resolve(import.meta.dirname, 'src/tokens/index.ts'),
  'meta/index': resolve(import.meta.dirname, 'src/meta/index.ts'),
  'components/GlassButton/index': resolve(
    import.meta.dirname,
    'src/components/GlassButton/index.ts',
  ),
};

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
