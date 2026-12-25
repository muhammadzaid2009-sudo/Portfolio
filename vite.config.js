import { defineConfig } from 'vite';
import { cpSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

export default defineConfig({
  base: "./",
  plugins: [{
    name: 'copy-portfolio-assets',
    closeBundle() {
      mkdirSync(resolve('dist'), { recursive: true });
      for (const item of ['assets', '404.html', 'robots.txt', 'sitemap.xml', 'site.webmanifest', 'google648f4c4df68b6eab.html']) {
        cpSync(resolve(item), resolve('dist', item), { recursive: true });
      }
    },
  }],
});
