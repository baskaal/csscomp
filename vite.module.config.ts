import path, { resolve } from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import dts from 'vite-plugin-dts'

export default defineConfig(() => ({
  root: path.join(__dirname, 'src'),
  resolve: {
    alias: {
      '@/app': path.resolve(__dirname, './app'),
      '@/core': path.resolve(__dirname, './src'),
    },
  },
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
      copyDtsFiles: true,
      include: [
        './src',
      ],
    })
  ],
  build: {
    sourcemap: true,
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'csscomp',
      formats: ['es', 'umd'],
      fileName: (format) => `csscomp.${format}.js`
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
        interop: 'compat'
      }
    }
  }
}))
