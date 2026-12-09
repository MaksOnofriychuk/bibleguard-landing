// @ts-check
import { defineConfig } from 'astro/config';

// The site lives at https://maksonofriychuk.github.io/bibleguard-landing/ until a custom domain is set:
// then SITE becomes that origin and BASE becomes '/'.
const SITE = process.env.SITE ?? 'https://maksonofriychuk.github.io';
const BASE = process.env.BASE ?? '/bibleguard-landing';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
});
