/** Torna todas as propriedades (recursivamente) opcionais. Arrays/tuplas são substituídos, não mesclados. */
export type DeepPartial<T> = T extends readonly unknown[]
  ? T
  : T extends object
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : T;

/** Nome de variável CSS da biblioteca. */
export type CssVarName = `--cx-${string}`;

/** Mapa de variáveis CSS, compatível com a prop `style` do React. */
export type CssVars = Partial<Record<CssVarName, string>>;
