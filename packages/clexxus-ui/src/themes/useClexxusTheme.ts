import { useContext } from 'react';
import { ClexxusThemeContext, type ClexxusThemeContextValue } from './context';

/** Acessa o tema atual, o esquema e as preferências de movimento. */
export const useClexxusTheme = (): ClexxusThemeContextValue => useContext(ClexxusThemeContext);
