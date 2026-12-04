import angular from '@analogjs/vite-plugin-angular';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  root: import.meta.dirname,
  cacheDir: '/tmp/vite/nx-ng-starter/libs/client-core-components',
  plugins: [angular({ tsconfig: './tsconfig.lib.json' })],
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    outDir: '../../dist/libs/client-core-components',
    emptyOutDir: true,
    reportCompressedSize: true,
  },
  define: {
    ['import.meta.vitest']: mode !== 'production',
  },
}));
