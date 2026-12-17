import { nxReadySignal } from '@nx/vite/plugins/nx-ready-signal.plugin';
import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  plugins: [nxReadySignal()],
  root: import.meta.dirname,
  cacheDir: '/tmp/vite/nx-ng-starter/apps/agent',
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    outDir: '../../dist/apps/agent',
    emptyOutDir: true,
    reportCompressedSize: true,
  },
  define: {
    ['import.meta.vitest']: mode !== 'production',
  },
}));
