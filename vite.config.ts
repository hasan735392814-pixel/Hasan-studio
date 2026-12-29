import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import path from 'node:path';

const STATIC_PAGES = ['/applications', '/about', '/achievements', '/contact'];

function seoFiles(): Plugin {
  let siteUrl = '';
  let outDir = '';

  return {
    name: 'seo-files',
    apply: 'build',
    configResolved(config) {
      const env = loadEnv(config.mode, config.root, 'VITE_');
      siteUrl = (env.VITE_SITE_URL ?? '').replace(/\/+$/, '');
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      if (!siteUrl) {
        console.warn('VITE_SITE_URL is not set: sitemap.xml and robots.txt were not generated.');
        return;
      }

      const productsSource = readFileSync(
        fileURLToPath(new URL('./src/data/products.ts', import.meta.url)),
        'utf-8'
      );
      const slugs = [...productsSource.matchAll(/slug:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);
      const paths = ['/', ...STATIC_PAGES, ...slugs.map((slug) => `/applications/${slug}`)];

      const urls = paths
        .map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`)
        .join('\n');

      writeFileSync(
        path.join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      );
      writeFileSync(
        path.join(outDir, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
      );
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), seoFiles()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
