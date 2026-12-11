// @ts-check
import { defineConfig } from 'astro/config';

// The site lives at https://smeet-hsv99.github.io/yaadgar-web/ (a GitHub Pages project site).
export default defineConfig({
  site: 'https://smeet-hsv99.github.io',
  base: '/yaadgar-web',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Small CSS stays inline; this keeps pages fast.
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
  devToolbar: { enabled: false },
});
