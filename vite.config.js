import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

const page = (path) => fileURLToPath(new URL(path, import.meta.url));
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: page('./index.html'),
        debtor: page('./field-notes/debtor/index.html'),
        bloom: page('./field-notes/bloom/index.html'),
        gocart: page('./field-notes/gocart/index.html'),
        ecommerce: page('./field-notes/ecommerce/index.html'),
      },
    },
  },
});
