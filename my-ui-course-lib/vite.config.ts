import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'

export default defineConfig({
  plugins: [react(), vanillaExtractPlugin()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test.setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    clearMocks: true,
    css: true,
  },
  build: {
    cssCodeSplit: false,
    rolldownOptions: {
      output: {
        assetFileNames: (asset) => {
          const isCss = asset.names.some((name) => name.endsWith('.css'))

          return isCss ? 'my-ui-library.css' : 'assets/[name]-[hash][extname]'
        },
      },
    },
  },
})
