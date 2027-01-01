import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

export default defineConfig({
  base: '/hunaysubhash-portfolio/',

  plugins: [
    react(),
    ViteImageOptimizer({
      includePublic: true,
      cache: true,
    }),
  ],

  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
})
