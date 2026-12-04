import angular from '@analogjs/vite-plugin-angular';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  root: import.meta.dirname,
  cacheDir: '/tmp/vite/nx-ng-starter/libs/client-chatbot',
  plugins: [angular({ tsconfig: './tsconfig.lib.json' })],
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    outDir: '../../dist/libs/client-chatbot',
    emptyOutDir: true,
    reportCompressedSize: true,
  },
  define: {
    ['import.meta.vitest']: mode !== 'production',
  },
}));
