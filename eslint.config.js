import { javascript, react, typescriptBase } from './internal/eslint-config/src/index.js';

export default [
  {
    ignores: [
      '**/dist/**',
      '**/coverage/**',
      '**/node_modules/**',
      '**/storybook-static/**',
      '**/*.md',
      'pnpm-lock.yaml',
      '.changeset/**',
    ],
  },
  ...typescriptBase,
  ...react,
  javascript,
];
