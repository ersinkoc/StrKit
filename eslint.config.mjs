import { oxogConfig } from './eslint.base.mjs';

export default [
  ...oxogConfig(),
  {
    // Repo policy kept from the 1.x config: no stray console output.
    files: ['src/**/*.ts', 'tests/**/*.ts'],
    rules: {
      'no-console': 'warn',
    },
  },
  {
    // Repo policy kept from the 1.x config: explicit return types in library code.
    files: ['src/**/*.ts'],
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'warn',
    },
  },
];
