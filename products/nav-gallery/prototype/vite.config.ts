import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base './' so dist/ opens cleanly from any path (design-lint serves dist/ from disk).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        index: 'index.html',
        h1: 'h1.html',
        h2: 'h2.html',
        h3: 'h3.html',
        s1: 's1.html',
        s2: 's2.html',
        s3: 's3.html',
        states: 'states.html',
      },
    },
  },
});
