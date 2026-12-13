import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { atlas } from './tools/vite/atlas.js';

export default defineConfig({
  base: './',
  appType: 'mpa',
  plugins: [vue(), atlas()],
  build: { sourcemap: false, reportCompressedSize: false },
});
