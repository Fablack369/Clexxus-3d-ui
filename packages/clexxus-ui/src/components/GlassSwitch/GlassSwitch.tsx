import { domAnimation, LazyMotion, type MotionStyle, type Variants } from 'motion/react';
import * as m from 'motion/react-m';
import {
  useEffect,
  useId,
  type ComponentPropsWithRef,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { useMotionPreferences } from '../../animations/useMotionPreferences';
import { useControllableState } from '../../hooks/useControllableState';
import { materialVars, type MaterialKind, type MaterialOverrides } from '../../materials/surface';
import { cn } from '../../utils/cn';

export type GlassSwitchSize = 'sm' | 'md' | 'lg';
export type GlassSwitchTone = 'accent' | 'neutral' | 'success' | 'danger';

/** Dimensões (px) — fonte única para o CSS (variáveis inline) e para a animação. */
export const SWITCH_SIZES = {
  sm: { width: 36, height: 20, thumb: 14, pad: 2, fontSize: 13 },
  md: { width: 46, height: 26, thumb: 20, pad: 2, fontSize: 14 },
  lg: { width: 58, height: 32, thumb: 26, pad: 2, fontSize: 15 },
} as const satisfies Record<
  GlassSwitchSize,
  { width: number; height: number; thumb: number; pad: number; fontSize: number }
>;

const TRACK_BORDER = 1;
/** Quanto o polegar "estica" ao pressionar (fração do diâmetro). */
const PRESS_STRETCH = 0.24;

type NativeButtonProps = Omit<
  ComponentPropsWithRef<'button'>,
  | 'children'
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'onDrag'
  | 'onDragStart'
  | 'onDragEnd'
  | 'onAnimationStart'
  | 'onAnimationEnd'
  | 'onAnimationIteration'
>;

export interface GlassSwitchProps<K extends MaterialKind = MaterialKind> extends NativeButtonProps {
  /** Estado controlado. */
  checked?: boolean;
  /** Estado inicial no modo não controlado. @default false */
  defaultChecked?: boolean;
  /** Chamado com o novo estado. */
  onCheckedChange?: (checked: boolean) => void;
  /** Material do trilho. @default 'glass' */
  material?: K;
  /** Variação do material só para esta instância. */
  materialOverrides?: MaterialOverrides<K>;
  /** @default 'md' */
  size?: GlassSwitchSize;
  /** Cor do estado ligado. @default 'accent' */
  tone?: GlassSwitchTone;
  /** Rótulo visível (associado via <label for>). Sem ele, use `aria-label`. */
  label?: ReactNode;
  /** Texto auxiliar (associado via aria-describedby). */
  description?: ReactNode;
  /** Rótulo depois (`end`) ou antes (`start`) do switch. @default 'end' */
  labelPosition?: 'start' | 'end';
  /** Campo ocupa a largura toda (rótulo e switch nas extremidades) — ideal para listas de ajustes. */
  fullWidth?: boolean;
  /** Ícones dentro do polegar. */
  icons?: { on?: ReactNode; off?: ReactNode };
  /** Nome para envio em formulários (envia `value` quando ligado). */
  name?: string;
  /** @default 'on' */
  value?: string;
}

/**
 * Interruptor (role="switch") com materiais Glass, Liquid Glass, Neumorphic e Solid 3D.
 * CSS + Motion; o polegar se move com mola e "estica" ao pressionar.
 *
 * @example
 * <GlassSwitch label="Wi-Fi" defaultChecked />
 * <GlassSwitch checked={dark} onCheckedChange={setDark} aria-label="Modo escuro" />
 */
export function GlassSwitch<K extends MaterialKind = 'glass'>({
  checked,
  defaultChecked = false,
  onCheckedChange,
  material = 'glass' as K,
  materialOverrides,
  size = 'md',
  tone = 'accent',
  label,
  description,
  labelPosition = 'end',
  fullWidth = false,
  icons,
  name,
  value = 'on',
  disabled,
  id,
  className,
  style,
  onClick,
  ...rest
}: GlassSwitchProps<K>) {
  const [isOn, setOn] = useControllableState({
    value: checked,
    defaultValue: defaultChecked,
    onChange: onCheckedChange,
  });
  const motion = useMotionPreferences();

  const autoId = useId();
  const switchId = id ?? `cx-switch-${autoId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const descriptionId = `${switchId}-description`;

  const dims = SWITCH_SIZES[size];
  const travel = dims.width - TRACK_BORDER * 2 - dims.pad * 2 - dims.thumb;
  const stretch = Math.round(dims.thumb * PRESS_STRETCH);

  const thumbVariants: Variants = {
    off: { x: 0, width: dims.thumb },
    on: { x: travel, width: dims.thumb },
    pressedOff: { x: 0, width: dims.thumb + stretch },
    pressedOn: { x: travel - stretch, width: dims.thumb + stretch },
  };

  const ariaLabel = rest['aria-label'];
  const ariaLabelledBy = rest['aria-labelledby'];
  const hasLabel = label != null;
  useEffect(() => {
    if (!import.meta.env?.DEV || hasLabel || ariaLabel || ariaLabelledBy) return;
    console.warn(
      '[clexxus-3d-ui] GlassSwitch sem `label` precisa de `aria-label` ou `aria-labelledby`.',
    );
  }, [hasLabel, ariaLabel, ariaLabelledBy]);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || disabled) return;
    setOn(!isOn);
  };

  const sizeVars = {
    '--cx-switch-w': `${dims.width}px`,
    '--cx-switch-h': `${dims.height}px`,
    '--cx-switch-thumb': `${dims.thumb}px`,
    '--cx-switch-pad': `${dims.pad}px`,
    '--cx-switch-fs': `${dims.fontSize}px`,
  } as CSSProperties;

  const hasField = label != null || description != null;
  const describedBy = [description != null ? descriptionId : null, rest['aria-describedby']]
    .filter(Boolean)
    .join(' ');

  const control = (
    <m.button
      {...rest}
      id={switchId}
      type="button"
      role="switch"
      aria-checked={isOn}
      aria-describedby={describedBy || undefined}
      disabled={disabled}
      className={cn('cx-surface cx-switch', !hasField && className)}
      data-cx-material={material}
      data-size={size}
      data-tone={tone}
      data-state={isOn ? 'on' : 'off'}
      style={
        {
          ...(!hasField && sizeVars),
          ...materialVars(material, materialOverrides),
          ...(!hasField && style),
        } as MotionStyle
      }
      initial={false}
      animate={isOn ? 'on' : 'off'}
      whileTap={!disabled && !motion.reduce ? (isOn ? 'pressedOn' : 'pressedOff') : undefined}
      onClick={handleClick}
    >
      <span className="cx-switch__fill" aria-hidden="true" />
      <m.span
        className="cx-switch__thumb"
        aria-hidden="true"
        variants={thumbVariants}
        transition={motion.spring('snappy')}
      >
        {icons?.on != null && (
          <span className="cx-switch__icon" data-icon="on">
            {icons.on}
          </span>
        )}
        {icons?.off != null && (
          <span className="cx-switch__icon" data-icon="off">
            {icons.off}
          </span>
        )}
      </m.span>
    </m.button>
  );

  const hiddenInput = name != null && isOn && !disabled && (
    <input type="hidden" name={name} value={value} />
  );

  return (
    <LazyMotion features={domAnimation}>
      {hasField ? (
        <div
          className={cn('cx-switch-field', className)}
          style={{ ...sizeVars, ...style }}
          data-label-position={labelPosition}
          data-has-description={description != null || undefined}
          data-full-width={fullWidth || undefined}
          data-disabled={disabled || undefined}
        >
          {control}
          <div className="cx-switch__text">
            {label != null && (
              <label htmlFor={switchId} className="cx-switch__label">
                {label}
              </label>
            )}
            {description != null && (
              <span id={descriptionId} className="cx-switch__description">
                {description}
              </span>
            )}
          </div>
          {hiddenInput}
        </div>
      ) : (
        <>
          {control}
          {hiddenInput}
        </>
      )}
    </LazyMotion>
  );
}
