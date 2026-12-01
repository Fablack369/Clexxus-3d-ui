export {
  MATERIAL_KINDS,
  MATERIAL_VAR_SPEC,
  lightVars,
  materialVars,
  type GlassParams,
  type LiquidParams,
  type MaterialKind,
  type MaterialOverrides,
  type MaterialParamsMap,
  type NeumorphicParams,
  type SolidParams,
} from './surface';
export { physicalMaterialPresets, type PhysicalMaterialParams } from './physical';
export {
  LIQUID_FILTER_ID,
  LiquidRefractionFilter,
  supportsBackdropRefraction,
  type LiquidRefractionFilterProps,
} from './filters/LiquidRefractionFilter';
