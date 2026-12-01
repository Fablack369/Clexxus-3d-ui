import { useEffect, useState, type RefObject } from 'react';

export interface UseInViewportOptions {
  /** Margem ao redor da viewport (ex.: '200px' para preparar antes de aparecer). */
  rootMargin?: string;
  /** Para de observar depois da primeira vez visível. */
  once?: boolean;
}

/** `true` enquanto o elemento está na viewport (sem IntersectionObserver → sempre `true`). */
export function useInViewport<T extends Element>(
  ref: RefObject<T | null>,
  { rootMargin = '0px', once = false }: UseInViewportOptions = {},
): boolean {
  const [inView, setInView] = useState(
    () => typeof window !== 'undefined' && typeof IntersectionObserver === 'undefined',
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        setInView(visible);
        if (visible && once) observer.disconnect();
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, once]);

  return inView;
}
