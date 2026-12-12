/// <reference types="vite/client" />

// 构建期注入（见 vite.config.ts / vitest.config.ts）
declare const __APP_VERSION__: string;
declare const __APP_BUILD_TIME__: string;
