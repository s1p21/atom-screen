import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es', 'cjs'],
      fileName: (format) => `index.${format === 'es' ? 'js' : 'cjs'}`,
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', /^@atom-screen\//, /^echarts/],
      output: {
        // CSS 产物统一命名为 style.css，与包 exports 声明保持一致
        assetFileNames: 'style.[ext]',
      },
    },
  },
});
