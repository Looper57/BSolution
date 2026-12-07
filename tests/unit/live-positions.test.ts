import { afterEach, describe, expect, it, vi } from 'vitest'
import { getLivePositionBySlug, getLivePositions, inferSourceLocale, jobPostingJsonLd, livePositionPath, livePositionSeo, parseFeedPosition, positionLocales, positionVersion, sourceLanguageLabel } from '@/lib/live-positions'
import { LOCALES } from '@/lib/i18n/config'

const future = new Date(Date.now() + 30 * 86_400_000).toISOString()
const past = new Date(Date.now() - 86_400_000).toISOString()
const feed = (positions: unknown[]) => vi.fn(async () => new Response(JSON.stringify({ positions }), { status: 200 }))

afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers() })

describe('open positions from the LawBridge console (M4, 2026-10-24)', () => {
  it('shows only positions still open, each with a stable slug', async () => {
    vi.stubGlobal('fetch', feed([
      { id: 501, title: 'Senior Associate – M&A', city: 'Praha', country: 'Czech Republic', employer: '', description: 'A role.', postedAt: '2026-10-24T00:00:00Z', validThrough: future },
      { id: 502, title: 'Expired', city: 'Brno', country: 'Czech Republic', employer: '', description: 'Old.', postedAt: null, validThrough: past },
    ]))
    const positions = await getLivePositions()
    expect(positions.map((p) => p.id)).toEqual([501])
    expect(livePositionPath(positions[0])).toBe('/positions/open/501-senior-associate-m-a')
    expect((await getLivePositionBySlug('501-anything'))?.id).toBe(501)
    expect(await getLivePositionBySlug('999-missing')).toBeNull()
  })

  it('shows nothing (and never fails the page) when the feed is down', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('offline') }))
    expect(await getLivePositions()).toEqual([])
  })

  it.each(['offline', 'http', 'malformed'])('does not turn an unavailable %s feed into a missing job or empty sitemap', async failure => {
    vi.stubGlobal('fetch', vi.fn(async () => {
      if (failure === 'offline') throw new Error('private upstream details')
      return failure === 'http' ? new Response('', { status: 503 }) : new Response('{"unrelated":[]}', { status: 200 })
    }))
    await expect(getLivePositionBySlug('501-role')).rejects.toThrow('Published positions temporarily unavailable')
    await expect(getLivePositions({ required: true })).rejects.toThrow('Published positions temporarily unavailable')
    expect(await getLivePositions()).toEqual([])
  })

  it('treats a successful empty publication list as actual absence', async () => {
    vi.stubGlobal('fetch', feed([]))
    expect(await getLivePositions({ required: true })).toEqual([])
    expect(await getLivePositionBySlug('501-role')).toBeNull()
  })

  it('rechecks expiry at read time even when the cached feed still contains the position', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-11-13T10:00:00Z'))
    const request = feed([{ id: 501, title: 'Legal Counsel', validThrough: '2026-11-13T10:01:00Z' }])
    vi.stubGlobal('fetch', request)
    expect((await getLivePositionBySlug('501-role'))?.id).toBe(501)
    vi.setSystemTime(new Date('2026-11-13T10:01:00Z'))
    expect(await getLivePositionBySlug('501-role')).toBeNull()
    expect(await getLivePositions({ required: true })).toEqual([])
  })

  it('builds a JobPosting with the real place of work, the end date and a confidential employer', () => {
    const json = jobPostingJsonLd(parseFeedPosition({ id: 7, title: 'Koncipient', city: 'Brno', country: 'Czech Republic', employer: '', description: 'Line 1\nLine <2>', postedAt: '2026-10-24T08:00:00Z', validThrough: future, sourceLocale: 'cs' }), 'cs')!
    expect(json['@type']).toBe('JobPosting')
    expect(json.jobLocation.address).toEqual({ '@type': 'PostalAddress', addressLocality: 'Brno', addressCountry: 'Czech Republic' })
    expect(json.validThrough).toBe(future)
    expect(json.hiringOrganization.name).toBe('B Solution')
    expect(json.description).toBe('<p>Line 1</p><p>Line &lt;2&gt;</p>')
  })
})

// Owner brief 2026-12-07: positions are shown in the page language when a
// person confirmed that version in the LawBridge console; otherwise the
// original with a label naming its language. Old and new feed shapes.
const czech = { id: 976511700741382, title: 'Advokát/ka – Corporate / M&A', city: 'Praha', country: 'Czech Republic', employer: '', description: 'Pro velkou českou advokátní kancelář hledáme advokáta.\nPožadujeme:\n- zápis v seznamu advokátů ČAK', postedAt: '2026-11-11T05:22:11.397', validThrough: future }

describe('language versions of published positions (2026-12-07)', () => {
  it('reads the old feed shape: the original only, its language inferred', async () => {
    vi.stubGlobal('fetch', feed([czech]))
    const [position] = await getLivePositions()
    expect(position.sourceLocale).toBe('cs')
    expect(positionLocales(position)).toEqual(['cs'])
    expect(position.slug).toBe('976511700741382-advokat-ka-corporate-m-a')
  })

  it('infers the original language from its letters', () => {
    expect(inferSourceLocale('Hledáme advokáta, zápis v ČAK')).toBe('cs')
    expect(inferSourceLocale('Szukamy prawnika, wpis na listę')).toBe('pl')
    expect(inferSourceLocale('Wir suchen Rechtsanwälte für München')).toBe('de')
    expect(inferSourceLocale('We are looking for a senior associate')).toBe('en')
  })

  it('reads the new shape: confirmed translations, ignoring malformed entries and unknown locales', async () => {
    vi.stubGlobal('fetch', feed([{ ...czech, sourceLocale: 'cs', translations: {
      cs: { title: czech.title, description: czech.description },
      en: { title: 'Attorney – Corporate / M&A', description: 'For a large Czech law firm we are looking for an attorney.' },
      de: { title: '', description: 'empty title is ignored' },
      fr: { title: 'Avocat', description: 'not a site locale' },
      pl: 'not an object',
    } }]))
    const [position] = await getLivePositions()
    expect(positionLocales(position)).toEqual(['en', 'cs'])
    expect(position.versions.cs?.title).toBe(czech.title)
  })

  it('a malformed translations field or sourceLocale never breaks the feed', async () => {
    vi.stubGlobal('fetch', feed([{ ...czech, sourceLocale: 42, translations: ['x'] }]))
    const [position] = await getLivePositions({ required: true })
    expect(position.sourceLocale).toBe('cs')
    expect(positionLocales(position)).toEqual(['cs'])
  })

  it('shows the page language when confirmed, otherwise the original with a native label', () => {
    const position = parseFeedPosition({ ...czech, sourceLocale: 'cs', translations: { en: { title: 'Attorney – Corporate / M&A', description: 'For a large Czech law firm.' } } })
    expect(positionVersion(position, 'en')).toMatchObject({ title: 'Attorney – Corporate / M&A', available: true, translated: true, isSource: false, label: null, locale: 'en' })
    expect(positionVersion(position, 'cs')).toMatchObject({ title: czech.title, available: true, translated: false, isSource: true, label: null })
    expect(positionVersion(position, 'de')).toMatchObject({ title: czech.title, available: false, locale: 'cs', label: 'Anzeige auf Tschechisch' })
    expect(positionVersion(position, 'pl')).toMatchObject({ title: czech.title, available: false, label: 'Ogłoszenie w języku czeskim' })
  })

  it('names the original language in every page language', () => {
    expect(sourceLanguageLabel('en', 'cs')).toBe('Listing in Czech')
    expect(sourceLanguageLabel('de', 'cs')).toBe('Anzeige auf Tschechisch')
    expect(sourceLanguageLabel('pl', 'cs')).toBe('Ogłoszenie w języku czeskim')
    expect(sourceLanguageLabel('cs', 'en')).toBe('Inzerát v angličtině')
    expect(sourceLanguageLabel('cs', 'cs')).toBeNull()
    for (const page of LOCALES) for (const source of [...LOCALES, 'fr']) {
      if (page !== source) expect(sourceLanguageLabel(page, source)).toBeTruthy()
    }
  })

  it('emits JobPosting only from a real version in the page language', () => {
    const old = parseFeedPosition(czech)
    expect(jobPostingJsonLd(old, 'cs')?.title).toBe(czech.title)
    expect(jobPostingJsonLd(old, 'cs')?.url).toBe('https://www.bsolution.eu/cs/positions/open/976511700741382-advokat-ka-corporate-m-a')
    for (const locale of ['en', 'de', 'pl'] as const) expect(jobPostingJsonLd(old, locale)).toBeNull()
    const translated = parseFeedPosition({ ...czech, sourceLocale: 'cs', translations: { de: { title: 'Rechtsanwalt (m/w/d) – Corporate / M&A', description: 'Für eine große tschechische Kanzlei suchen wir.' } } })
    expect(jobPostingJsonLd(translated, 'de')).toMatchObject({ title: 'Rechtsanwalt (m/w/d) – Corporate / M&A', url: 'https://www.bsolution.eu/de/positions/open/976511700741382-advokat-ka-corporate-m-a' })
    expect(jobPostingJsonLd(translated, 'en')).toBeNull()
  })

  it('canonical and hreflang: real versions self-canonical in one cluster, others point to the original without hreflang', () => {
    const position = parseFeedPosition({ ...czech, sourceLocale: 'cs', translations: { de: { title: 'Rechtsanwalt', description: 'Für eine große Kanzlei.' } } })
    const base = 'https://www.bsolution.eu'
    const path = '/positions/open/976511700741382-advokat-ka-corporate-m-a'
    expect(livePositionSeo(position, 'de')).toEqual({ canonical: `${base}/de${path}`, indexable: true, languages: { cs: `${base}/cs${path}`, de: `${base}/de${path}`, 'x-default': `${base}/cs${path}` } })
    expect(livePositionSeo(position, 'en')).toEqual({ canonical: `${base}/cs${path}`, indexable: false })
    expect(livePositionPath(position, 'pl')).toBe(`/pl${path}`)
    const withEnglish = parseFeedPosition({ ...czech, translations: { en: { title: 'Attorney', description: 'For a large firm.' } } })
    expect(livePositionSeo(withEnglish, 'cs').languages?.['x-default']).toBe(`${base}${path}`)
  })
})
