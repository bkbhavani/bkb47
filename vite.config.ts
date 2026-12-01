import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// Single self-contained index.html — opens directly in Chrome via file://
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile()],
  build: {
    // Inline the portrait so the single-file build stays self-contained
    assetsInlineLimit: 1024 * 1024,
  },
});
