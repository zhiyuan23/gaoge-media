import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: {
      '@gaoge-news/shared-content': new URL(
        './packages/shared/content/src/index.ts',
        import.meta.url,
      ).pathname,
      '@gaoge-news/sdk-content-client': new URL(
        './packages/sdk/content-client/src/index.ts',
        import.meta.url,
      ).pathname,
    },
  },
  test: {
    include: [
      'tests/**/*.test.ts',
      'tests/**/*.test.tsx',
      'apps/**/*.test.ts',
      'apps/**/*.test.tsx',
    ],
    environmentMatchGlobs: [['**/*.test.tsx', 'jsdom']],
    setupFiles: ['./vitest.setup.ts'],
  },
})
