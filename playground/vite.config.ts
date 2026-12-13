import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'my-ui-course-library': resolve(import.meta.dirname, '../library/src/index.ts'),
    },
  },
})
