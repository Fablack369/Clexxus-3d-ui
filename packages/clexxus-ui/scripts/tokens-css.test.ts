import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { GENERATED_FILES, generateTailwindThemeCss, generateTokensCss } from './tokens-css';

const read = (file: string) => readFileSync(resolve(import.meta.dirname, '..', file), 'utf8');

describe('CSS gerado a partir dos tokens', () => {
  it('tokens.css está sincronizado com os tokens TS (rode `pnpm tokens` se falhar)', () => {
    expect(read(GENERATED_FILES.tokens)).toBe(generateTokensCss());
  });

  it('tailwind-theme.css está sincronizado (rode `pnpm tokens` se falhar)', () => {
    expect(read(GENERATED_FILES.tailwindTheme)).toBe(generateTailwindThemeCss());
  });

  it('declara variáveis dos dois temas embutidos', () => {
    const css = generateTokensCss();
    expect(css).toContain("[data-cx-theme='light']");
    expect(css).toContain('--cx-accent: #5cbcff;');
    expect(css).toContain('--cx-glass-blur: 18px;');
    expect(css).toContain('--cx-solid-tone: var(--cx-accent);');
  });
});
