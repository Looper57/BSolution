import { defineConfig } from '@playwright/test'
import base from './playwright.config'

// Published positions in every site language against a local fixture feed
// (tests/e2e/fixtures/positions-feed.mjs): new and old feed shapes.
const port = 3110
const feed = 'http://127.0.0.1:3197'

export default defineConfig({
  ...base,
  testMatch: '**/live-positions.scenario.ts',
  retries: 0,
  outputDir: 'test-results-positions',
  use: { ...base.use, baseURL: `http://127.0.0.1:${port}` },
  webServer: [
    { command: 'node tests/e2e/fixtures/positions-feed.mjs', url: `${feed}/health`, reuseExistingServer: false, timeout: 30_000 },
    {
      command: `pnpm exec next start -p ${port}`,
      url: `http://127.0.0.1:${port}/contact`,
      reuseExistingServer: false,
      timeout: 120_000,
      env: { LAWBRIDGE_POSITIONS_FEED_URL: `${feed}/positions?site=bsolution`, LAWBRIDGE_LEGAL_JOBS_FEED_URL: `${feed}/jobs` },
    },
  ],
})
