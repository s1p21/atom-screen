import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// 测试直连 core 源码，无需先构建
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@atom-screen/core': new URL('../core/src/index.ts', import.meta.url).pathname,
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
