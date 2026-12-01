/**
 * Metadados de componentes — alimentam os controles e a documentação do playground.
 * Publicados em `clexxus-3d-ui/meta` (o código dos componentes não depende disto).
 */
export type PropControl =
  | { type: 'select'; options: readonly string[] }
  | { type: 'radio'; options: readonly string[] }
  | { type: 'boolean' }
  | { type: 'text' }
  | { type: 'number'; min: number; max: number; step: number }
  | { type: 'color' };

export interface PropMeta {
  name: string;
  /** Tipo TypeScript, para exibição. */
  type: string;
  default?: string | number | boolean;
  description: string;
  /** Controle no painel do playground. Omitido = apenas documentado. */
  control?: PropControl;
  group?: 'Aparência' | 'Conteúdo' | 'Estado' | 'Comportamento' | 'Material' | 'Acessibilidade';
}

export interface ComponentExample {
  title: string;
  code: string;
}

export interface ComponentMeta {
  name: string;
  slug: string;
  category: 'Ações' | 'Formulários' | 'Superfícies' | '3D';
  description: string;
  importPath: string;
  status: 'estável' | 'beta' | 'experimental';
  /** Renderiza com WebGL? */
  usesWebGL: boolean;
  props: PropMeta[];
  examples: ComponentExample[];
  accessibility: string[];
}
