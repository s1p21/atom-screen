import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 开发/构建直连各包源码，无需先构建 workspace 包
const pkgSrc = (name: string) => new URL(`../../packages/${name}/src`, import.meta.url).pathname;

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^@atom-screen\/core$/, replacement: `${pkgSrc('core')}/index.ts` },
      {
        find: /^@atom-screen\/core\/style\.css$/,
        replacement: `${pkgSrc('core')}/components/Screen/Screen.css`,
      },
      { find: /^@atom-screen\/charts$/, replacement: `${pkgSrc('charts')}/index.ts` },
      {
        find: /^@atom-screen\/charts\/style\.css$/,
        replacement: `${pkgSrc('charts')}/components/BarChart/BarChart.module.css`,
      },
      { find: /^@atom-screen\/decorations$/, replacement: `${pkgSrc('decorations')}/index.ts` },
      {
        find: /^@atom-screen\/decorations\/style\.css$/,
        replacement: `${pkgSrc('decorations')}/components/BorderBox/BorderBox.module.css`,
      },
      { find: /^@atom-screen\/themes$/, replacement: `${pkgSrc('themes')}/index.ts` },
    ],
  },
});
