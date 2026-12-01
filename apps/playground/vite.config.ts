import { defineConfig, defaultClientConditions } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * O playground importa `clexxus-3d-ui` exatamente como um projeto consumidor.
 *
 * - modo padrão (dev/build): resolve a condição de export "clexxus-source",
 *   apontando para o código-fonte da biblioteca → HMR instantâneo.
 * - `--mode dist`: ignora essa condição e usa o pacote compilado (dist/),
 *   validando o build publicável de ponta a ponta.
 */
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  resolve: {
    conditions:
      mode === 'dist'
        ? [...defaultClientConditions]
        : ['clexxus-source', ...defaultClientConditions],
  },
  build: {
    target: 'es2022',
  },
}));
