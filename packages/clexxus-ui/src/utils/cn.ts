import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * Prefixo de todas as utilities Tailwind da biblioteca (`nx:flex`, `nx:rounded-lg`...).
 * Evita colisão com o Tailwind (ou qualquer CSS) do projeto consumidor.
 */
export const TW_PREFIX = 'nx';

const twMerge = extendTailwindMerge({ prefix: TW_PREFIX });

/** Combina classes condicionais e resolve conflitos de utilities Tailwind. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
