import { defineConfig } from 'vite';
import { resolve, relative } from 'node:path';
import { readdirSync } from 'node:fs';
import FullReload from 'vite-plugin-full-reload';

const rootDir = resolve(__dirname, 'webApp');

/**
 * webApp 폴더 안의 모든 html 자동 수집
 */
function getHtmlFiles(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = resolve(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...getHtmlFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(fullPath);
    }
  }

  return files;
}

const htmlFiles = getHtmlFiles(rootDir);

/**
 * html 파일들을 entry로 변환
 */
const input = Object.fromEntries(
  htmlFiles.map((file) => {
    const relativePath = relative(rootDir, file).replace(/\\/g, '/');
    const name = relativePath.replace(/\.html$/, '');
    return [name, file];
  })
);

export default defineConfig({
  root: rootDir,
  base: '/',

  plugins: [FullReload(['**/*.html', 'includes/**/*'])],

  server: {
    port: 5173,
    strictPort: true,
    open: '/html/_ui_worklist/worklist.html',

    watch: {
      usePolling: true,
      interval: 200,
    },
  },

  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
    target: 'es2020',

    rollupOptions: {
      input,
    },
  },
});
