import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  plugins: [
    react(),
    viteStaticCopy({
      targets: [
        {
          src: 'assets/**/*',
          dest: 'assets',
        },
      ],
    }),
  ],
  resolve: {
    alias: {
      config: path.resolve(__dirname, 'src/config.ts'),
    },
  },
  define: {
    __API_URL__: JSON.stringify(process.env.API_URL || 'https://flask-shop-api.vercel.app'),
    global: 'window',
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
  server: {
    port: 8080,
    open: true,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
  },
});
