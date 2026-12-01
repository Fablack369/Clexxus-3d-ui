/** Curva cúbica de Bézier [x1, y1, x2, y2]. */
export type CubicBezier = readonly [number, number, number, number];

/** Durações (ms). No CSS, são multiplicadas por `--cx-motion-scale` (velocidade global). */
export const duration = {
  instant: 80,
  fast: 150,
  base: 240,
  slow: 400,
  slower: 640,
  ambient: 1200,
} as const;

export type DurationToken = keyof typeof duration;

/** Curvas de movimento — fonte única para CSS, Motion e GSAP. */
export const easing = {
  /** Uso geral em transições de estado. */
  standard: [0.4, 0, 0.2, 1],
  /** Entradas: começa rápido, assenta suave (expo out). */
  out: [0.16, 1, 0.3, 1],
  /** Saídas: começa suave, termina rápido. */
  in: [0.7, 0, 0.84, 0],
  /** Movimentos de A→B na tela. */
  inOut: [0.65, 0, 0.35, 1],
  /** Leve ultrapassagem — feedback tátil, toggles. */
  overshoot: [0.34, 1.56, 0.64, 1],
  /** Deslizamento longo e macio — elementos grandes, cenas 3D. */
  glide: [0.22, 1, 0.36, 1],
} as const satisfies Record<string, CubicBezier>;

export type EasingToken = keyof typeof easing;

/** Equivalentes GSAP (eases nativos mais próximos — sem plugin). */
export const gsapEase: Record<EasingToken, string> = {
  standard: 'power2.inOut',
  out: 'expo.out',
  in: 'expo.in',
  inOut: 'power3.inOut',
  overshoot: 'back.out(1.6)',
  glide: 'power4.out',
};

/** Molas para Motion (`transition={spring.snappy}`). */
export const spring = {
  /** Resposta imediata, sem oscilação perceptível — switches, botões. */
  snappy: { type: 'spring', stiffness: 520, damping: 34, mass: 1 },
  /** Padrão para movimentos de layout. */
  smooth: { type: 'spring', stiffness: 300, damping: 30, mass: 1 },
  /** Elástica — uso pontual para encanto. */
  bouncy: { type: 'spring', stiffness: 380, damping: 16, mass: 1 },
  /** Lenta e suave — elementos grandes. */
  gentle: { type: 'spring', stiffness: 160, damping: 22, mass: 1 },
} as const;

export type SpringToken = keyof typeof spring;

/** `[0.4, 0, 0.2, 1]` → `cubic-bezier(0.4, 0, 0.2, 1)` */
export const toCssBezier = (curve: CubicBezier): string => `cubic-bezier(${curve.join(', ')})`;

/** ms → segundos (Motion e GSAP trabalham em segundos). */
export const msToS = (ms: number): number => ms / 1000;
