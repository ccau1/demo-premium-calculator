import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@demo/fe-shared': resolve(__dirname, '../fe-shared/src'),
      '@demo/fe-shared-ui': resolve(__dirname, '../fe-shared-ui/src'),
      '@demo/formate': resolve(__dirname, '../formate/src'),
    },
  },
  root: resolve(__dirname, '.'),
  base: './',
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
  },
});
