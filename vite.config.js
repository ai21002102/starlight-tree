import { defineConfig } from 'vite';

export default defineConfig({
  base: './',          // 用相對路徑，放在網域根目錄或子路徑（例如 GitHub Pages）都能跑
  server: {
    port: 5173,
    open: false,
  },
  build: {
    target: 'esnext',
  },
});
