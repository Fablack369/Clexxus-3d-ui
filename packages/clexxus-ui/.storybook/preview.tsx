import type { Decorator, Preview } from '@storybook/react-vite';
import { ClexxusThemeProvider } from '../src/themes';
import '../src/styles/index.css';
import { clexxusTheme } from './clexxusTheme';
import './preview.css';
import { Stage, type StageVariant } from './Stage';

/** Envolve todas as stories no tema escolhido na barra de ferramentas + palco. */
const withClexxus: Decorator = (Story, context) => {
  const stage = (context.parameters.stage as StageVariant | undefined) ?? 'aurora';
  const centered = context.parameters.stageAlign !== 'top';
  return (
    <ClexxusThemeProvider
      theme={context.globals.theme ?? 'dark'}
      speed={context.globals.speed ?? 1}
      reducedMotion={context.globals.motion ?? 'user'}
    >
      <Stage variant={stage} inDocs={context.viewMode === 'docs'} centered={centered}>
        <Story />
      </Stage>
    </ClexxusThemeProvider>
  );
};

const preview: Preview = {
  decorators: [withClexxus],
  globalTypes: {
    theme: {
      description: 'Tema Clexxus',
      toolbar: {
        title: 'Tema',
        icon: 'paintbrush',
        items: [
          { value: 'dark', title: 'Dark', icon: 'moon' },
          { value: 'light', title: 'Light', icon: 'sun' },
        ],
        dynamicTitle: true,
      },
    },
    speed: {
      description: 'Velocidade das animações',
      toolbar: {
        title: 'Velocidade',
        icon: 'lightning',
        items: [
          { value: 0.5, title: 'Rápida (0.5×)' },
          { value: 1, title: 'Normal (1×)' },
          { value: 2, title: 'Lenta (2×)' },
          { value: 4, title: 'Câmera lenta (4×)' },
        ],
        dynamicTitle: true,
      },
    },
    motion: {
      description: 'Movimento reduzido',
      toolbar: {
        title: 'Movimento',
        icon: 'accessibility',
        items: [
          { value: 'user', title: 'Preferência do sistema' },
          { value: 'always', title: 'Sempre reduzido' },
          { value: 'never', title: 'Nunca reduzido' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'dark',
    speed: 1,
    motion: 'user',
  },
  parameters: {
    layout: 'fullscreen',
    backgrounds: { disable: true },
    controls: {
      expanded: true,
      matchers: { color: /(background|color|tint|tone)$/i },
    },
    docs: { theme: clexxusTheme },
    options: {
      storySort: {
        order: [
          'Introdução',
          'Design System',
          ['Visão geral', 'Tokens', 'Materiais'],
          'Componentes',
          '3D',
        ],
      },
    },
    a11y: { test: 'todo' },
  },
  tags: ['autodocs'],
};

export default preview;
