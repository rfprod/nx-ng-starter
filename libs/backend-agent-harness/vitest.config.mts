import { defineConfig } from 'vitest/config';

import { sharedTestConfig } from '../../vitest.shared.mts';

export default defineConfig({
  root: import.meta.dirname,
  cacheDir: '/tmp/vitest/nx-ng-starter/libs/backend-agent-harness',
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    ...sharedTestConfig,
    environment: 'node',
    coverage: {
      enabled: true,
      clean: true,
      reporter: ['text', 'json', 'html', 'json-summary'],
      reportsDirectory: '../../dist/coverage/libs/backend-agent-harness',
      provider: 'istanbul',
      thresholds: {
        branches: 0,
        functions: 8,
        lines: 12,
        statements: 12,
      },
    },
    include: ['src/**/*.spec.ts'],
  },
});
