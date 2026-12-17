import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Fills `%SITE_URL%` in index.html from VITE_SITE_URL (e.g. https://varad.dev).
 * Without it, tags marked `data-requires-site-url` (canonical, og:url) are
 * dropped and image URLs fall back to root-relative paths.
 */
function siteUrlPlugin(siteUrl) {
  const base = (siteUrl || '').trim().replace(/\/+$/, '');
  return {
    name: 'site-url',
    transformIndexHtml(html) {
      const cleaned = base ? html : html.replace(/^\s*<[^>]*data-requires-site-url[^>]*>\s*$/gm, '');
      return cleaned.replaceAll('%SITE_URL%', base).replaceAll(' data-requires-site-url', '');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
    plugins: [react(), siteUrlPlugin(env.VITE_SITE_URL)],
  };
});
