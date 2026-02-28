/// <reference types="vitest" />
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  return {
    build: {
      manifest: 'manifest.json',
      outDir: env.BUILD_DIST === 'prod' ? env.BUILD_DIST_PROD : env.BUILD_DIST_DEV,
    },
    resolve: {
      alias: {
        api: path.resolve(__dirname, 'src/api'),
        app: path.resolve(__dirname, 'src/app'),
        assets: path.resolve(__dirname, 'src/assets'),
        components: path.resolve(__dirname, 'src/components'),
        entities: path.resolve(__dirname, 'src/entities'),
        features: path.resolve(__dirname, 'src/features'),
        lib: path.resolve(__dirname, 'src/lib'),
        pages: path.resolve(__dirname, 'src/pages'),
        shared: path.resolve(__dirname, 'src/shared'),
        theme: path.resolve(__dirname, 'src/theme'),
        utils: path.resolve(__dirname, 'src/utils'),
      },
    },
    plugins: [react()],
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: './tests/setup.ts',
    },
  };
});
