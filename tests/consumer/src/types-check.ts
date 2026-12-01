// Verificado com moduleResolution "nodenext": todos os entries devem expor tipos.
import type { ClexxusTheme, ClexxusThemeProviderProps } from 'clexxus-3d-ui';
import type { GlassButtonProps } from 'clexxus-3d-ui/glass-button';
import type { GlassSwitchProps } from 'clexxus-3d-ui/glass-switch';
import type { ClexxusCanvasProps, GlassShapeProps } from 'clexxus-3d-ui/three';
import type { Tokens } from 'clexxus-3d-ui/tokens';
import type { ComponentMeta } from 'clexxus-3d-ui/meta';

export type All = [
  ClexxusTheme,
  ClexxusThemeProviderProps,
  GlassButtonProps<'glass'>,
  GlassSwitchProps<'solid'>,
  ClexxusCanvasProps,
  GlassShapeProps,
  Tokens,
  ComponentMeta,
];
// Deve falhar a tipagem se a API mudar:
export const sample: GlassButtonProps<'neumorphic'> = {
  material: 'neumorphic',
  materialOverrides: { distance: 8 },
  tone: 'accent',
};
