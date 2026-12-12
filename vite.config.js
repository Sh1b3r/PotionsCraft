import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    open: false,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        no: resolve(__dirname, 'no.html'),
        heroine: resolve(__dirname, 'heroine.html'),
      },
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
            return 'react-vendor';
          }
          if (id.includes('src/i18n/translations.js') || id.includes('src/i18n/potionDescriptions.js')) {
            return 'i18n-data';
          }
          if (id.includes('src/data/')) {
            return 'game-data';
          }
        },
      },
    },
  },
});
