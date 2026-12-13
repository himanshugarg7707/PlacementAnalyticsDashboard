import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { proxy: { '/api/openings': 'http://127.0.0.1:3001' } },
  preview: { proxy: { '/api/openings': 'http://127.0.0.1:3001' } },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('zustand')) return 'zustand-vendor';
            if (id.includes('@reduxjs/toolkit') || id.includes('react-redux') || id.includes('redux')) {
              return 'redux-vendor';
            }
            if (id.includes('react-router')) return 'router-vendor';
            if (id.includes('react-dom') || id.includes('react')) return 'react-vendor';
          }
          if (id.includes('/src/data/')) {
            return 'placement-data';
          }
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    css: true,
  },
});
