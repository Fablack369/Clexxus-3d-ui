import type { Preview } from '@storybook/react-vite';
import '../src/styles/index.css';
import './preview.css';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: {
      expanded: true,
      matchers: { color: /(background|color)$/i },
    },
    backgrounds: {
      options: {
        aurora: { name: 'Aurora', value: '#0b0f1a' },
        light: { name: 'Light', value: '#eef1f6' },
      },
    },
    a11y: { test: 'todo' },
  },
  initialGlobals: {
    backgrounds: { value: 'aurora' },
  },
  tags: ['autodocs'],
};

export default preview;
