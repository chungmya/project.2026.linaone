import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: resolve(__dirname, 'webApp'),
  base: '/',
  publicDir: resolve(__dirname, 'webApp'),
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'webApp/index.html'),
      },
      output: {
        // preserve the folder structure from webApp
        entryFileNames: `[name].js`,
        chunkFileNames: `[name].js`,
        assetFileNames: `[name].[ext]`,
      },
    },
  },
  server: {
    fs: {
      // allow serving files from the project root
      allow: [resolve(__dirname, 'webApp')],
    },
  },
});
