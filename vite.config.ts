import mdx from '@mdx-js/rollup'
import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  root: path.join(__dirname, 'app'),
  resolve: {
    alias: {
      '@/app': path.resolve(__dirname, './app'),
      '@/core': path.resolve(__dirname, './src'),
    },
  },
  plugins: [
    react(),
    mdx()
  ],
})
