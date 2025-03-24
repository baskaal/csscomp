import react from '@vitejs/plugin-react'
import path, { resolve } from 'path'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

export default defineConfig(() => ({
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
      exclude: [
        '**/*.test.ts',
        '**/*.test.tsx',
        '**/test-setup.ts',
      ],
    })
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
    exclude: [
      '**/node_modules/**',
      '**/app/**',
      '**/dist/**',
      '**/sheets/**',
      '**/*.config.ts/**'
    ],
    coverage: {
      exclude: [
        '**/node_modules/**',
        '**/app/**',
        '**/dist/**',
        '**/sheets/**',
        '**/*.config.ts/**'
      ]
    }
  },
  build: {
    sourcemap: true,
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'csscomp',
      formats: ['es', 'umd'],
      fileName: (format) => `csscomp.${format}.js`
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'ReactJsxRuntime',
        },
        interop: 'compat'
      }
    }
  }
}))
