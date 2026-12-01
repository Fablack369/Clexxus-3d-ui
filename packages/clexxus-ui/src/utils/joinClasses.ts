/**
 * Junta classes ignorando valores falsos — versão mínima (sem tailwind-merge) usada
 * internamente pelos componentes, que só combinam classes próprias (`cx-*`) com o
 * `className` do usuário. Para mesclar utilities conflitantes no seu app, use `cn()`.
 */
export function joinClasses(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
