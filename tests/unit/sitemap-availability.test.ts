import { afterEach, describe, expect, it, vi } from 'vitest'
import sitemap from '@/lib/sitemap-entries'
import { GET } from '@/app/site-sitemap.xml/route'

afterEach(() => vi.unstubAllGlobals())

describe('public sitemap inventory availability', () => {
  it.each(['http', 'invalid-shape', 'translation'] as const)('withholds the full inventory on %s feed failure instead of deleting jobs from a successful XML response', async failure => {
    vi.stubGlobal('fetch', vi.fn(async (url: string) => {
      if (url.includes('/positions?')) return new Response(JSON.stringify({ positions: [] }))
      if (failure === 'http') return new Response('unavailable', { status: 503 })
      if (failure === 'invalid-shape') return new Response(JSON.stringify({ jobs: null }))
      if (url.endsWith('?locale=de')) throw new Error('private upstream details')
      return new Response(JSON.stringify({ jobs: [] }))
    }))
    await expect(sitemap()).rejects.toThrow('Legal positions temporarily unavailable')
    const response = await GET()
    expect(response.status).toBe(503)
    expect(response.headers.get('Retry-After')).toBe('60')
    expect(response.headers.get('Cache-Control')).toBe('no-store')
    expect(await response.text()).not.toContain('private upstream details')
  })
})
