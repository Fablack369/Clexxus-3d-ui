/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL do Storybook publicado (definida no build do GitHub Pages). Sem ela, o link fica oculto. */
  readonly VITE_STORYBOOK_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
