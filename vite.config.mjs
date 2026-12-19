import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  ssgOptions: {
    entry: 'src/main.jsx',
    script: 'async',
  },
});
