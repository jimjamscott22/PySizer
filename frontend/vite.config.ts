/// <reference types="vitest/config" />

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const backendUrl = `http://127.0.0.1:${process.env.PYSIZER_BACKEND_PORT || 8000}`

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    clearMocks: true,
  },
  server: {
    proxy: {
      '/projects': backendUrl,
      '/health': backendUrl,
    },
  },
})
