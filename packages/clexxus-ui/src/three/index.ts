/**
 * Entry 3D — `import { ... } from 'clexxus-3d-ui/three'`.
 *
 * Isolado do entry principal para que componentes CSS nunca carreguem three.js.
 * (Infraestrutura NexusCanvas, materiais e hooks 3D chegam na Etapa 5.)
 */
export const THREE_ENTRY = true;
