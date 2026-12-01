import { addons } from 'storybook/manager-api';
import { clexxusTheme } from './clexxusTheme';

addons.setConfig({
  theme: clexxusTheme,
  sidebar: { showRoots: true },
});
