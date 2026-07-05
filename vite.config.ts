import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';

const ilibBrowserEntry = fileURLToPath(new URL('./node_modules/ilib/lib/ilib.js', import.meta.url));
const emptyPlatformModule = '\0empty-ilib-platform-module';

export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'resolve-ilib-browser-entry',
      enforce: 'pre',
      resolveId(source) {
        if (source === 'ilib' || source.endsWith('/node_modules/ilib/index.js')) {
          return ilibBrowserEntry;
        }

        if (/ilib-(node|qt|rhino|ringo)\.js/.test(source)) {
          return emptyPlatformModule;
        }

        return null;
      },
      load(id) {
        return id === emptyPlatformModule ? 'module.exports = {};' : null;
      },
    },
    react(),
  ],
  resolve: {
    alias: [
      {
        find: /^ilib$/,
        replacement: ilibBrowserEntry,
      },
      {
        find: '~@enact',
        replacement: fileURLToPath(new URL('./node_modules/@enact', import.meta.url)),
      },
    ],
  },
  build: {
    target: 'es2020',
    outDir: 'dist',
    emptyOutDir: true,
    commonjsOptions: {
      ignoreDynamicRequires: true,
    },
  },
  server: {
    port: 5173,
  },
});
