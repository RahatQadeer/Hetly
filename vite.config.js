import { defineConfig } from 'vite';
import { resolve } from 'path';
import { fileURLToPath } from 'url';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  server: {
    host: true,
    port: 5173,
    open: false,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        explore: resolve(root, 'explore.html'),
        tuesday: resolve(root, 'tuesday.html'),
      },
    },
  },
});
