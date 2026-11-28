/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TURNSTILE_SITE_KEY?: string;
  readonly VITE_CAL_EMBED_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
