/** `clexxus-3d-ui/meta` — metadados de todos os componentes (para playgrounds e docs). */
import { glassButtonMeta } from '../components/GlassButton/GlassButton.meta';
import { glassSwitchMeta } from '../components/GlassSwitch/GlassSwitch.meta';
import { clexxusCanvasMeta } from '../three/canvas/ClexxusCanvas.meta';
import type { ComponentMeta } from './types';

export const componentRegistry: ComponentMeta[] = [
  glassButtonMeta,
  glassSwitchMeta,
  clexxusCanvasMeta,
];

export { clexxusCanvasMeta, glassButtonMeta, glassSwitchMeta };
export type { ComponentExample, ComponentMeta, PropControl, PropMeta } from './types';
