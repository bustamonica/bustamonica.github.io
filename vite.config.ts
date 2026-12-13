import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function githubPagesSpaFallback(): Plugin {
  return {
    name: 'github-pages-spa-fallback',
    closeBundle() {
      const distDir = resolve(__dirname, 'dist');
      const indexHtml = resolve(distDir, 'index.html');
      copyFileSync(indexHtml, resolve(distDir, '404.html'));
      for (const route of ['projects', 'blog']) {
        const dir = resolve(distDir, route);
        mkdirSync(dir, { recursive: true });
        copyFileSync(indexHtml, resolve(dir, 'index.html'));
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), githubPagesSpaFallback()],
  base: '/',
});
