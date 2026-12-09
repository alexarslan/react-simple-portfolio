import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // keep the CRA output folder so existing deploy settings still work
    outDir: 'build',
  },
});
