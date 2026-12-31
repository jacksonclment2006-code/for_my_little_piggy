import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base works on GitHub Pages subpaths, Netlify, and custom domains.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
})
