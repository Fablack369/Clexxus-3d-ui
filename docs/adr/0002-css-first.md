# 0002 — CSS primeiro; WebGL apenas onde agrega

- **Status:** aceita
- **Data:** 2026-12

## Contexto

Efeitos de vidro, profundidade e micro-interações podem ser feitos com CSS a uma fração do custo de GPU, bateria e bundle do WebGL.

## Decisão

Componentes de interface (botões, switches, superfícies) são **100% CSS**, inclusive as molas (`linear()`, ver ADR 0012). three.js/R3F ficam restritos ao entry `clexxus-3d-ui/three`, para geometria real, iluminação física e cenas.

## Consequências

Componentes DOM funcionam sem WebGL, em qualquer dispositivo, com acessibilidade nativa. O 3D é opcional e carregado sob demanda.
