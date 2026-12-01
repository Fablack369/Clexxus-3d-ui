import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** Config Vite exclusiva do Storybook (sem library mode / geração de .d.ts). */
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
