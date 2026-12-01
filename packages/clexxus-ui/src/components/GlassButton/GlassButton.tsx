import { domAnimation, LazyMotion, type MotionStyle } from 'motion/react';
import * as m from 'motion/react-m';
import {
  useEffect,
  useId,
  type ComponentPropsWithRef,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { useMotionPreferences } from '../../animations/useMotionPreferences';
import { LiquidRefractionFilter } from '../../materials/filters/LiquidRefractionFilter';
import {
  materialVars,
  type LiquidParams,
  type MaterialKind,
  type MaterialOverrides,
} from '../../materials/surface';
import { cn } from '../../utils/cn';

export type GlassButtonSize = 'sm' | 'md' | 'lg' | 'xl';
export type GlassButtonShape = 'rounded' | 'pill' | 'circle';
export type GlassButtonTone = 'neutral' | 'accent' | 'success' | 'danger';

/** Props nativas de <button>, exceto as que conflitam com o Motion. */
type NativeButtonProps = Omit<
  ComponentPropsWithRef<'button'>,
  | 'children'
  | 'onDrag'
  | 'onDragStart'
  | 'onDragEnd'
  | 'onAnimationStart'
  | 'onAnimationEnd'
  | 'onAnimationIteration'
>;

export interface GlassButtonProps<K extends MaterialKind = MaterialKind> extends NativeButtonProps {
  /** Material da superfície. @default 'glass' */
  material?: K;
  /** Variação do material só para esta instância (ex.: `{ blur: 32 }`). */
  materialOverrides?: MaterialOverrides<K>;
  /** @default 'md' */
  size?: GlassButtonSize;
  /** `circle` é para botões só com ícone (exige `aria-label`). @default 'rounded' */
  shape?: GlassButtonShape;
  /** Cor semântica. @default 'neutral' */
  tone?: GlassButtonTone;
  /** Ícone antes do texto (decorativo). */
  leadingIcon?: ReactNode;
  /** Ícone depois do texto (decorativo). */
  trailingIcon?: ReactNode;
  /** Mostra o indicador de carregamento e bloqueia cliques (o botão continua focável). */
  loading?: boolean;
  /** Texto exibido durante o carregamento. Sem ele, o spinner cobre o conteúdo mantendo a largura. */
  loadingText?: ReactNode;
  /** Texto para leitores de tela durante o carregamento. @default 'Carregando' */
  loadingLabel?: string;
  /** Ocupa toda a largura disponível. */
  fullWidth?: boolean;
  /** Brilho especular que segue o ponteiro. @default true em glass/liquid */
  glow?: boolean;
  /** Escala ao pressionar (mola). `false` desativa. @default 0.97 */
  pressScale?: number | false;
  children?: ReactNode;
}

function Spinner() {
  return (
    <svg className="cx-button__spinner" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}

/**
 * Botão com materiais Glass, Liquid Glass, Neumorphic e Solid 3D.
 * Renderizado só com CSS + Motion (sem WebGL).
 *
 * @example
 * <GlassButton tone="accent" leadingIcon={<Sparkles />}>Gerar</GlassButton>
 * <GlassButton material="liquid" size="lg" shape="pill">Continuar</GlassButton>
 * <GlassButton shape="circle" aria-label="Adicionar"><Plus /></GlassButton>
 */
export function GlassButton<K extends MaterialKind = 'glass'>({
  material = 'glass' as K,
  materialOverrides,
  size = 'md',
  shape = 'rounded',
  tone = 'neutral',
  leadingIcon,
  trailingIcon,
  loading = false,
  loadingText,
  loadingLabel = 'Carregando',
  fullWidth = false,
  glow,
  pressScale = 0.97,
  disabled,
  type = 'button',
  className,
  style,
  children,
  onClick,
  onPointerMove,
  ...rest
}: GlassButtonProps<K>) {
  const motion = useMotionPreferences();
  const inactive = Boolean(disabled || loading);
  const glowEnabled = glow ?? (material === 'glass' || material === 'liquid');

  // Refração customizada por instância → filtro SVG próprio.
  const reactId = useId();
  const refraction =
    material === 'liquid'
      ? (materialOverrides as Partial<LiquidParams> | undefined)?.refraction
      : undefined;
  const filterId = `cx-lr-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const ariaLabel = rest['aria-label'];
  const ariaLabelledBy = rest['aria-labelledby'];
  const hasText = children != null;
  useEffect(() => {
    if (!import.meta.env?.DEV || hasText || ariaLabel || ariaLabelledBy) return;
    console.warn(
      '[clexxus-3d-ui] GlassButton sem texto precisa de `aria-label` ou `aria-labelledby`.',
    );
  }, [hasText, ariaLabel, ariaLabelledBy]);

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(event);
    if (!glowEnabled || event.pointerType !== 'mouse') return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--cx-pointer-x', `${((event.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty('--cx-pointer-y', `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const showLoadingText = loading && loadingText != null;

  return (
    <LazyMotion features={domAnimation}>
      <m.button
        {...rest}
        type={type}
        disabled={disabled}
        aria-disabled={loading || undefined}
        aria-busy={loading || undefined}
        className={cn('cx-surface cx-pressable cx-button', className)}
        data-cx-material={material}
        data-size={size}
        data-shape={shape}
        data-tone={tone}
        data-glow={glowEnabled || undefined}
        data-loading={loading || undefined}
        data-loading-text={showLoadingText || undefined}
        data-full-width={fullWidth || undefined}
        style={
          {
            ...materialVars(material, materialOverrides),
            ...(refraction !== undefined && { '--cx-liquid-filter': `url(#${filterId})` }),
            ...style,
          } as MotionStyle
        }
        whileTap={!inactive && !motion.reduce && pressScale ? { scale: pressScale } : undefined}
        transition={motion.spring('snappy')}
        onClick={handleClick}
        onPointerMove={handlePointerMove}
      >
        {refraction !== undefined && <LiquidRefractionFilter id={filterId} scale={refraction} />}
        {loading && <Spinner />}
        {loading && <span className="cx-sr-only">{loadingLabel}</span>}
        {leadingIcon != null && !showLoadingText && (
          <span className="cx-button__icon" aria-hidden="true">
            {leadingIcon}
          </span>
        )}
        {showLoadingText ? (
          <span className="cx-button__label">{loadingText}</span>
        ) : (
          children != null && <span className="cx-button__label">{children}</span>
        )}
        {trailingIcon != null && !showLoadingText && (
          <span className="cx-button__icon" aria-hidden="true">
            {trailingIcon}
          </span>
        )}
      </m.button>
    </LazyMotion>
  );
}
