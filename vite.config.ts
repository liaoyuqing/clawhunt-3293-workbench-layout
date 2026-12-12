import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 构建版本与构建时间在构建期注入，供页脚展示，避免运行期读取本机环境。
const buildVersion = process.env.APP_VERSION ?? '1.0.0';
const buildTime = process.env.APP_BUILD_TIME ?? new Date().toISOString();

export default defineConfig({
  plugins: [react()],
  define: {
    __APP_VERSION__: JSON.stringify(buildVersion),
    __APP_BUILD_TIME__: JSON.stringify(buildTime)
  },
  server: { port: 5173 },
  preview: { port: 4173, strictPort: true },
  build: { outDir: 'dist', sourcemap: false }
});
