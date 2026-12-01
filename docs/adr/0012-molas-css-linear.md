# 0012 — Molas em CSS `linear()` no lugar do Motion na UI DOM

- **Status:** aceita (substitui a parte de UI DOM da [0005](0005-motion-ui-gsap-3d.md))
- **Data:** 2026-12

## Contexto

A validação do pacote mediu o custo do `GlassButton` num app Vite: **~42 kB gzip** sobre o React,
quase todo do Motion (`LazyMotion` + `domAnimation`), usado apenas para a mola de pressão do botão
e o polegar do switch. A função CSS `linear()` (Chrome 113+, Safari 17.2+, Firefox 112+) permite
descrever qualquer curva — inclusive a trajetória de uma mola amortecida.

## Decisão

- O gerador de tokens simula cada mola (`spring.*`) e emite `--cx-spring-<nome>` (`linear()`) e
  `--cx-spring-<nome>-duration` (tempo de acomodação). Fallback `cubic-bezier` via `@supports`.
- `GlassButton` e `GlassSwitch` animam só com CSS: escala de pressão em `.cx-pressable`
  (`--cx-press-scale`) e polegar com `translate` + `width`.
- Velocidade global e movimento reduzido continuam via `--cx-motion-scale` (duração multiplicada;
  escala e esticada anuladas quando 0).
- O provider deixa de usar `MotionConfig`; **Motion sai das `peerDependencies`**.
- Componentes usam `joinClasses` (sem `tailwind-merge`); `cn()` segue exportado para os apps.

## Consequências

- Custo do `GlassButton`: de ~42 kB para **~1,8 kB gzip** de JS (botão + switch: ~2,6 kB).
- Medido no navegador: a curva do polegar reproduz a mola (ultrapassagem de ~2,8%, acomodação ~300 ms);
  instantânea e sem esticada com movimento reduzido.
- Interrupções no meio da animação recomeçam a partir do valor atual com a mesma curva (sem
  preservar a velocidade, como faria uma mola em JS) — imperceptível em micro-interações curtas.
- Gestos complexos (arrastar, layout animations) não fazem parte dos componentes atuais; se um
  componente futuro precisar, a decisão deve ser reavaliada para ele, mantendo a biblioteca opcional.
- `verify:package` passou a ter um orçamento de tamanho para evitar regressões.
