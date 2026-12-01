# Registro de decisões (ADR)

| #    | Decisão                                                                             | Status                    |
| ---- | ----------------------------------------------------------------------------------- | ------------------------- |
| 0001 | [Monorepo pnpm com biblioteca e playground separados](0001-monorepo-pnpm.md)        | aceita                    |
| 0002 | [CSS primeiro; WebGL apenas onde agrega](0002-css-first.md)                         | aceita                    |
| 0003 | [Tokens em TypeScript como fonte única](0003-tokens-fonte-unica.md)                 | aceita                    |
| 0004 | [Tailwind v4 com prefixo `cx:` e sem preflight](0004-tailwind-prefixo-cx.md)        | aceita                    |
| 0005 | [Motion para UI, GSAP para 3D](0005-motion-ui-gsap-3d.md)                           | substituída (UI) por 0012 |
| 0006 | [Entry 3D isolado e carregado sob demanda](0006-3d-sob-demanda.md)                  | aceita                    |
| 0007 | [Materiais via contrato `--cx-surface-*`](0007-contrato-de-superficie.md)           | aceita                    |
| 0008 | [Liquid Glass: refração SVG apenas no Chromium](0008-liquid-glass-refracao-svg.md)  | aceita                    |
| 0009 | [Distribuição ESM-only com subpaths](0009-distribuicao-esm.md)                      | aceita                    |
| 0010 | [Metadados de componentes alimentam o playground](0010-metadados-de-componentes.md) | aceita                    |
| 0011 | [Contraste WCAG AA nos tokens](0011-contraste-aa.md)                                | aceita                    |
| 0012 | [Molas em CSS `linear()` no lugar do Motion na UI DOM](0012-molas-css-linear.md)    | aceita                    |

Formato: contexto → decisão → consequências. Novas decisões recebem o próximo número;
decisões substituídas mudam o status para "substituída por NNNN".
