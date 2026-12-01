import { create } from 'storybook/theming';

/** Identidade visual do Storybook (manager + páginas de docs). */
export const clexxusTheme = create({
  base: 'dark',
  brandTitle: 'Clexxus 3D UI',
  brandTarget: '_self',

  colorPrimary: '#5cbcff',
  colorSecondary: '#5cbcff',

  appBg: '#0a0d16',
  appContentBg: '#070a12',
  appPreviewBg: '#070a12',
  appBorderColor: '#ffffff14',
  appBorderRadius: 12,

  fontBase:
    "'Inter Variable', Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  fontCode: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",

  textColor: '#eef2fa',
  textMutedColor: '#a9b3c7',
  textInverseColor: '#070a12',

  barBg: '#0e1320',
  barTextColor: '#a9b3c7',
  barSelectedColor: '#5cbcff',
  barHoverColor: '#8fd3ff',

  inputBg: '#141926',
  inputBorder: '#ffffff1f',
  inputTextColor: '#eef2fa',
  inputBorderRadius: 10,

  buttonBg: '#141926',
  buttonBorder: '#ffffff1f',
  booleanBg: '#141926',
  booleanSelectedBg: '#1a7ae6',
});
