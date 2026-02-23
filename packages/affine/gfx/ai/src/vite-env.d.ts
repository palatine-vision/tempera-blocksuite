/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AI_SERVER_URL?: string;
  readonly VITE_DISTRIBUTION_CHANNEL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
