import { lazy, Suspense, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useMotionPreferences } from '../../animations/useMotionPreferences';
import { useDeviceTier } from '../../hooks/useDeviceTier';
import { useInViewport } from '../../hooks/useInViewport';
import { usePageVisible } from '../../hooks/usePageVisible';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { joinClasses } from '../../utils/joinClasses';
import { CanvasPoster } from './CanvasPoster';
import type { CanvasImplProps } from './CanvasImpl';
import type { CanvasQuality } from './quality';

// three.js / R3F só são baixados quando um canvas realmente aparece.
const CanvasImpl = lazy(() => import('./CanvasImpl'));

export interface ClexxusCanvasProps {
  /** Cena R3F (meshes, luzes, controles...). */
  children: ReactNode;
  /** Descrição da cena para leitores de tela (`role="img"`). */
  label?: string;
  /** Conteúdo quando o 3D não está disponível. Padrão: pôster CSS do tema. */
  fallback?: ReactNode;
  /** `auto` escolhe pelo dispositivo (GPU, memória, núcleos, economia de dados). @default 'auto' */
  quality?: 'auto' | CanvasQuality;
  /**
   * `false` (padrão): renderiza só quando algo muda (`frameloop="demand"`).
   * `true`: animação contínua — pausada fora da tela, com a aba oculta e com movimento reduzido.
   */
  animate?: boolean;
  /** `visible` adia o carregamento até o canvas se aproximar da viewport. @default 'visible' */
  mount?: 'visible' | 'immediate';
  /** Com movimento reduzido: quadro estático (`static`) ou pôster CSS (`fallback`). @default 'static' */
  reducedMotion?: 'static' | 'fallback';
  /** Permite desligar o 3D (ex.: preferência do usuário). @default true */
  enabled?: boolean;
  /** Câmera perspectiva. */
  camera?: { position?: [number, number, number]; fov?: number };
  /** Inclui as luzes do tema (`ClexxusLights`). @default true */
  lights?: boolean;
  /** Inclui o ambiente procedural do tema (`ClexxusEnvironment`). @default true */
  environment?: boolean;
  /** Ativa shadow maps (custo alto — prefira ContactShadows). @default false */
  shadows?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * Canvas 3D econômico, pronto para produção:
 * carrega sob demanda, renderiza só quando necessário, pausa fora da tela,
 * adapta a resolução ao desempenho e cai para um pôster CSS quando preciso.
 *
 * @example
 * const Scene = lazy(() => import('./Scene')); // mantém three.js fora do bundle inicial
 * <ClexxusCanvas label="Esfera de vidro" animate>
 *   <Scene />
 * </ClexxusCanvas>
 */
export function ClexxusCanvas({
  children,
  label,
  fallback,
  quality = 'auto',
  animate = false,
  mount = 'visible',
  reducedMotion = 'static',
  enabled = true,
  camera,
  lights = true,
  environment = true,
  shadows = false,
  className,
  style,
}: ClexxusCanvasProps) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInViewport(ref, { rootMargin: '200px' });
  const pageVisible = usePageVisible();
  const webgl = useWebGLSupport();
  const tier = useDeviceTier();
  const motion = useMotionPreferences();

  const [activated, setActivated] = useState(mount === 'immediate');
  const [ready, setReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  // Trava: depois de se aproximar da viewport uma vez, o canvas permanece montado
  // (fora da tela ele apenas pausa). Atualização de estado derivado durante o render.
  if (near && !activated) setActivated(true);

  const resolvedQuality: CanvasQuality = quality === 'auto' ? tier : quality;
  const showFallback =
    !enabled || webgl === false || contextLost || (motion.reduce && reducedMotion === 'fallback');
  const shouldMount = webgl === true && activated && !showFallback;

  const frameloop: CanvasImplProps['frameloop'] =
    !near || !pageVisible ? 'never' : animate && !motion.reduce ? 'always' : 'demand';

  return (
    <div
      ref={ref}
      className={joinClasses('cx-canvas', className)}
      style={style}
      role="img"
      aria-label={label}
      data-state={showFallback ? 'fallback' : ready ? 'ready' : 'loading'}
      data-quality={resolvedQuality}
    >
      <CanvasPoster>{showFallback ? fallback : undefined}</CanvasPoster>
      {shouldMount && (
        <Suspense fallback={null}>
          <div className="cx-canvas__stage">
            <CanvasImpl
              quality={resolvedQuality}
              frameloop={frameloop}
              camera={camera}
              lights={lights}
              environment={environment}
              shadows={shadows}
              onReady={() => setReady(true)}
              onContextLost={() => setContextLost(true)}
            >
              {children}
            </CanvasImpl>
          </div>
        </Suspense>
      )}
    </div>
  );
}
