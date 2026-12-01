/** `clexxus-3d-ui/meta` — metadados de todos os componentes (para playgrounds e docs). */
import { glassButtonMeta } from '../components/GlassButton/GlassButton.meta';
import type { ComponentMeta } from './types';

export const componentRegistry: ComponentMeta[] = [glassButtonMeta];

export { glassButtonMeta };
export type { ComponentExample, ComponentMeta, PropControl, PropMeta } from './types';
