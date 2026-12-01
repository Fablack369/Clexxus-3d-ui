/**
 * Filtro SVG de refração do Liquid Glass.
 *
 * Usado como `backdrop-filter: url(#id) blur(...)` — apenas em navegadores Chromium
 * (os demais ignoram a refração e mantêm o vidro CSS). O mapa de deslocamento é
 * composto de dois gradientes (R = eixo X, G = eixo Y) com um centro neutro:
 * só as bordas desviam a luz, como uma lente espessa.
 */
export const LIQUID_FILTER_ID = 'cx-liquid-refraction';

const svgUrl = (svg: string) => `data:image/svg+xml,${encodeURIComponent(svg)}`;

const RED_RAMP = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ff0000"/><stop offset="1" stop-color="#000000"/></linearGradient></defs><rect width="100" height="100" fill="url(#g)"/></svg>`,
);
const GREEN_RAMP = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#00ff00"/><stop offset="1" stop-color="#000000"/></linearGradient></defs><rect width="100" height="100" fill="url(#g)"/></svg>`,
);

/** Centro neutro (sem deslocamento) com bordas suaves; `bezel` em % do elemento. */
const neutralCenter = (bezel: number) =>
  svgUrl(
    `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><filter id="b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${bezel / 2.5}"/></filter></defs><rect x="${bezel}" y="${bezel}" width="${100 - bezel * 2}" height="${100 - bezel * 2}" rx="${bezel}" fill="#808000" filter="url(#b)"/></svg>`,
  );

export interface LiquidRefractionFilterProps {
  /** ID do filtro (`url(#id)`). @default 'cx-liquid-refraction' */
  id?: string;
  /** Força do deslocamento (px). */
  scale: number;
  /** Largura da borda que refrata (% do elemento, 4–40). @default 18 */
  bezel?: number;
}

export function LiquidRefractionFilter({
  id = LIQUID_FILTER_ID,
  scale,
  bezel = 18,
}: LiquidRefractionFilterProps) {
  const b = Math.min(40, Math.max(4, bezel));
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{
        position: 'absolute',
        width: 0,
        height: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      <filter id={id} x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
        <feImage href={RED_RAMP} preserveAspectRatio="none" result="r" />
        <feImage href={GREEN_RAMP} preserveAspectRatio="none" result="g" />
        <feComposite in="r" in2="g" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="rg" />
        <feImage href={neutralCenter(b)} preserveAspectRatio="none" result="n" />
        <feComposite in="n" in2="rg" operator="over" result="map" />
        <feDisplacementMap
          in="SourceGraphic"
          in2="map"
          scale={scale}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
}

/**
 * A refração via SVG em `backdrop-filter` só funciona no Chromium.
 * Em outros motores a declaração com `url()` invalidaria o desfoque inteiro,
 * por isso a refração é ativada apenas quando detectada.
 */
export function supportsBackdropRefraction(): boolean {
  if (typeof navigator === 'undefined') return false;
  const brands = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } })
    .userAgentData?.brands;
  return Boolean(brands?.some((b) => /Chromium/i.test(b.brand)));
}
