import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

// Test only: two local servers, synthetic public advert, GET requests only.
// No production database, mail, payment or application endpoint is used.
let state: 'open' | 'empty' | 'http-failure' | 'invalid' = 'open'
const id = '11111111-1111-4111-8111-111111111111'
const fixture = createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json')
  if (req.url?.startsWith('/positions')) return res.end(JSON.stringify({ positions: [] }))
  if (state === 'http-failure') { res.statusCode = 503; return res.end('{}') }
  if (state === 'invalid') return res.end(JSON.stringify({ jobs: null }))
  const locale = new URL(req.url ?? '/', 'http://fixture').searchParams.get('locale') ?? 'en'
  return res.end(JSON.stringify({ jobs: state === 'empty' ? [] : [{
    id, title: 'Synthetic Legal Counsel', employer: 'Test fixture', country: 'CZ', city: 'Prague',
    remote: false, role: 'in_house_counsel', seniority: 'senior', practiceAreas: ['corporate'], languages: ['en'],
    summary: 'Synthetic fixture for local availability verification.', summaryLocale: locale,
    sourceUrl: 'https://example.com/synthetic-advert', postedAt: null, firstSeenAt: '2026-11-01T00:00:00Z', status: 'open',
  }] }))
})
fixture.listen(0, '127.0.0.1')
await once(fixture, 'listening')
const fixtureAddress = fixture.address()
assert(fixtureAddress && typeof fixtureAddress !== 'string')
const fixtureOrigin = `http://127.0.0.1:${fixtureAddress.port}`
const reservation = createServer()
reservation.listen(0, '127.0.0.1')
await once(reservation, 'listening')
const address = reservation.address()
assert(address && typeof address !== 'string')
const port = address.port
await new Promise<void>(resolve => reservation.close(() => resolve()))
const server = spawn(process.execPath, [resolve('node_modules/next/dist/bin/next'), 'start', '-p', String(port)], {
  env: { ...process.env, LAWBRIDGE_LEGAL_JOBS_FEED_URL: `${fixtureOrigin}/legal-jobs`, LAWBRIDGE_POSITIONS_FEED_URL: `${fixtureOrigin}/positions` },
  stdio: ['ignore', 'pipe', 'pipe'],
})
let logs = ''
for (const stream of [server.stdout, server.stderr]) stream?.on('data', chunk => { logs = (logs + String(chunk)).slice(-6000) })
const origin = `http://127.0.0.1:${port}`
const results: { state: string; path: string; status: number }[] = []
async function check(path: string, expected: number | 'temporary') {
  const response = await fetch(`${origin}${path}`, { redirect: 'manual', headers: { 'User-Agent': 'Googlebot/2.1 (+http://www.google.com/bot.html)' }, signal: AbortSignal.timeout(20000) })
  const text = await response.text()
  results.push({ state, path, status: response.status })
  if (expected === 'temporary') assert(response.status >= 500, `${state} ${path}: expected temporary 5xx, got ${response.status}`)
  else assert.equal(response.status, expected, `${state} ${path}`)
  if (path.endsWith('sitemap.xml') && state !== 'open' && state !== 'empty' && !path.includes('employer')) {
    assert.equal(response.headers.get('Retry-After'), '60')
    assert(!text.includes('<urlset'), 'A failure must not publish a partial sitemap')
  }
  if (state === 'open' && path.endsWith('sitemap.xml') && !path.includes('employer')) assert(text.includes(id))
  if (state === 'empty' && path.endsWith('sitemap.xml')) assert(!text.includes(id))
}
try {
  let ready = false
  for (let attempt = 0; attempt < 60; attempt++) {
    try { if ((await fetch(`${origin}/employer-sitemap.xml`)).ok) { ready = true; break } } catch { /* server starting */ }
    await new Promise(resolve => setTimeout(resolve, 500))
  }
  assert(ready, 'Fixture app did not become ready')
  const prefixes = ['', '/cs', '/de', '/pl']
  for (const prefix of prefixes) await check(`${prefix}/legal-jobs/${id}`, 200)
  await check('/site-sitemap.xml', 200)
  for (const failure of ['http-failure', 'invalid'] as const) {
    state = failure
    for (const prefix of prefixes) {
      await check(`${prefix}/legal-jobs/${id}`, 'temporary')
      await check(`${prefix}/legal-jobs/cz`, 'temporary')
      await check(`${prefix}/legal-jobs`, 'temporary')
    }
    await check('/site-sitemap.xml', 503)
    await check('/sitemap.xml', 503)
    await check('/employer-sitemap.xml', 200)
    await check('/legal-jobs/not-a-job-id', 404)
  }
  state = 'open'
  await check(`/legal-jobs/${id}`, 200)
  await check('/site-sitemap.xml', 200)
  state = 'empty'
  for (const prefix of prefixes) await check(`${prefix}/legal-jobs/${id}`, 404)
  await check('/site-sitemap.xml', 200)
  const legacy: Record<string, string> = { '/for-clients': '/clients', '/for-clients?lang=sk': '/clients?lang=sk', '/for-clients?lang=ar': '/clients?lang=ar', '/for-candidates?lang=sk': '/candidates?lang=sk' }
  for (const [path, destination] of Object.entries(legacy)) {
    const response = await fetch(`${origin}${path}`, { redirect: 'manual' })
    assert.equal(response.status, 301)
    assert.equal(response.headers.get('Location'), destination)
    await check(destination, 200)
    results.push({ state: 'legacy', path, status: response.status })
  }
  await mkdir('artifacts', { recursive: true })
  await writeFile('artifacts/feed-availability-proof.json', JSON.stringify({ checkedAt: new Date().toISOString(), results }, null, 2))
  console.log(`Feed availability: ${results.length} HTTP checks passed (active → unavailable → recovered → withdrawn; all locales; sitemap aliases; legacy redirects).`)
} catch (error) {
  console.error(logs)
  throw error
} finally {
  server.kill('SIGTERM')
  fixture.closeAllConnections()
  await new Promise<void>(resolve => fixture.close(() => resolve()))
}
