import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'build', // Change name of production output directory
  },
  publicDir: 'public', // Content of this directory will be copied to the root of the output directory
});
