import { defineConfig } from 'vite';
import { resolve } from 'path';
import FullReload from 'vite-plugin-full-reload';

export default defineConfig({
  root: resolve(__dirname, 'webApp'),
  base: '/',

  plugins: [FullReload(['**/*.html', 'includes/**/*'])],

  server: {
    port: 5173,
    strictPort: true,
    open: '/html/_ui_worklist/worklist.todo.html',

    watch: {
      usePolling: true,
      interval: 200,
    },
  },

  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
  },
});
