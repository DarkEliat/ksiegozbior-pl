import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@config': path.resolve(__dirname, 'src/config'),
      '@db': path.resolve(__dirname, 'src/db'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@pages': path.resolve(__dirname, 'src/components/pages'),
      '@ui': path.resolve(__dirname, 'src/components/ui'),
      '@scripts': path.resolve(__dirname, 'src/scripts'),
      '@contexts': path.resolve(__dirname, 'src/components/contexts'),
    },
  },
  build: {
    outDir: 'build', // Change name of production output directory
  },
  publicDir: 'public', // Content of this directory will be copied to the root of the output directory
});
