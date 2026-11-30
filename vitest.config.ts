import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      reportsDirectory: './coverage',
      include: ['src/**/*.ts'],
      exclude: ['src/**/*.d.ts', 'src/**/*.test.ts'],
      // Kept just under the measured coverage so regressions fail CI
      thresholds: {
        lines: 99.5,
        functions: 99,
        branches: 92,
        statements: 99.5,
      },
    },
    typecheck: {
      tsconfig: './tsconfig.test.json',
    },
  },
  esbuild: {
    target: 'es2020',
  },
});
