import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import { DEV_SERVER } from './src/config/devServer.ts'

export default defineConfig({
  plugins: [react()],
  server: DEV_SERVER,
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
