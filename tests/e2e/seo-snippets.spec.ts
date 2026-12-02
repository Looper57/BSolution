import { test, expect } from '@playwright/test'
import { dachSlugs, dachHref } from '../../lib/dach-employers'

test('localized core titles name the brand once and employer snippets remain concise', async ({ request }) => {
  for (const path of ['/de/about','/de/contact','/cs/contact','/pl/contact']) {
    const response=await request.get(path)
    expect(response.status()).toBe(200)
    const html=await response.text()
    const title=html.match(/<title>([\s\S]*?)<\/title>/)?.[1]??''
    expect(title.match(/B Solution/g)).toHaveLength(1)
    expect(html).toContain(`href="https://www.bsolution.eu${path}"`)
  }
  for (const slug of dachSlugs) for (const locale of ['en','de'] as const) {
    const response=await request.get(dachHref(slug,locale))
    expect(response.status()).toBe(200)
    const html=await response.text()
    const description=html.match(/<meta name="description" content="([^"]*)"/)?.[1]??''
    expect(description.length).toBeGreaterThan(50)
    expect(description.length).toBeLessThanOrEqual(155)
  }
})
