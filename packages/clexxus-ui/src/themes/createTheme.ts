import { deepMerge } from '../utils/deepMerge';
import type { DeepPartial } from '../utils/types';
import { darkTheme } from './dark';
import type { ClexxusTheme } from './types';

/**
 * Cria um tema a partir de outro (padrão: dark), sobrescrevendo apenas o necessário.
 *
 * @example
 * const brand = createTheme({ name: 'brand', colors: { accent: '#ff5c8a' } });
 * const frosted = createTheme({ materials: { glass: { blur: 32, opacity: 0.16 } } }, lightTheme);
 */
export function createTheme(
  overrides: DeepPartial<ClexxusTheme>,
  base: ClexxusTheme = darkTheme,
): ClexxusTheme {
  return deepMerge<ClexxusTheme>(base, overrides);
}
