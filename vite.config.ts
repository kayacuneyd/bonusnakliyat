import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  // Relative asset paths: the built `dist/` folder works from any domain or sub-folder.
  base: './',
  plugins: [react(), tailwindcss()],
});
