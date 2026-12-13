import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['library/src/**/*.test.{ts,tsx}'],
  },
})
