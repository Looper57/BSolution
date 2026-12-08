import { expect, test, type Page } from '@playwright/test'

// Owner brief 2026-12-07: a published position appears in the page language
// when a person confirmed that version; otherwise the original under a native
// language label. Fixture feed: tests/e2e/fixtures/positions-feed.mjs.
const SITE = 'https://www.bsolution.eu'
const A = '/positions/open/900000000000001-advokat-ka-corporate-m-a'
const B = '/positions/open/900000000000002-koncipient-ka-soudni-spory'

const cases = [
  { locale: 'en', prefix: '', openTitle: 'Open positions now', aTitle: 'Attorney – Corporate / M&A', aReal: true, bLabel: 'Listing in Czech', interest: 'I am interested in this position', back: 'All positions' },
  { locale: 'cs', prefix: '/cs', openTitle: 'Aktuálně otevřené pozice', aTitle: 'Advokát/ka – Corporate / M&A', aReal: true, bLabel: null, interest: 'Mám zájem o tuto pozici', back: 'Všechny pozice' },
  { locale: 'de', prefix: '/de', openTitle: 'Aktuell offene Positionen', aTitle: 'Rechtsanwalt (m/w/d) – Corporate / M&A', aReal: true, bLabel: 'Anzeige auf Tschechisch', interest: 'Ich interessiere mich für diese Position', back: 'Alle Positionen' },
  { locale: 'pl', prefix: '/pl', openTitle: 'Aktualnie otwarte stanowiska', aTitle: 'Advokát/ka – Corporate / M&A', aReal: false, bLabel: 'Ogłoszenie w języku czeskim', interest: 'Jestem zainteresowany/a tym stanowiskiem', back: 'Wszystkie stanowiska' },
] as const

async function jobPostings(page: Page) {
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents()
  return blocks.map((text) => JSON.parse(text)).flatMap((data) => (Array.isArray(data) ? data : [data])).filter((data) => data['@type'] === 'JobPosting')
}

async function expectNoHorizontalOverflow(page: Page) {
  const width = await page.evaluate(() => document.documentElement.scrollWidth)
  expect(width).toBeLessThanOrEqual(360)
}

for (const c of cases) {
  test(`${c.locale}: listing shows published positions in the page language`, async ({ page }) => {
    await page.goto(`${c.prefix}/positions`)
    const section = page.getByTestId('open-positions')
    await expect(section.getByRole('heading', { level: 2 })).toHaveText(c.openTitle)
    const cardA = section.locator(`a[href="${c.prefix}${A}"]`)
    await expect(cardA.getByRole('heading', { level: 3 })).toHaveText(c.aTitle)
    await expect(cardA.getByTestId('source-language-label')).toHaveCount(c.aReal ? 0 : 1)
    const cardB = section.locator(`a[href="${c.prefix}${B}"]`)
    if (c.bLabel) await expect(cardB.getByTestId('source-language-label')).toHaveText(c.bLabel)
    else await expect(cardB.getByTestId('source-language-label')).toHaveCount(0)
  })

  test(`${c.locale}: detail of a translated position, JobPosting only for a real version`, async ({ page }) => {
    await page.goto(`${c.prefix}${A}`)
    await expect(page.locator('html')).toHaveAttribute('lang', c.locale)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(c.aTitle)
    await expect(page.getByRole('link', { name: c.interest })).toBeVisible()
    await expect(page.getByRole('link', { name: `← ${c.back}` })).toBeVisible()
    const postings = await jobPostings(page)
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href')
    const robots = await page.locator('meta[name="robots"]').getAttribute('content')
    if (c.aReal) {
      expect(postings).toHaveLength(1)
      expect(postings[0].title).toBe(c.aTitle)
      expect(postings[0].url).toBe(`${SITE}${c.prefix}${A}`)
      expect(canonical).toBe(`${SITE}${c.prefix}${A}`)
      expect(robots ?? '').not.toContain('noindex')
      const hreflangs = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((links) => links.map((l) => `${l.getAttribute('hreflang')}=${l.getAttribute('href')}`).sort())
      expect(hreflangs).toEqual([`cs=${SITE}/cs${A}`, `de=${SITE}/de${A}`, `en=${SITE}${A}`, `x-default=${SITE}${A}`])
    } else {
      expect(postings).toHaveLength(0)
      expect(canonical).toBe(`${SITE}/cs${A}`)
      expect(robots).toContain('noindex')
      await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0)
      await expect(page.getByTestId('source-language-label')).toHaveText(c.bLabel!)
    }
  })

  test(`${c.locale}: an old-feed position (original only) is labelled outside Czech`, async ({ page }) => {
    await page.goto(`${c.prefix}${B}`)
    const postings = await jobPostings(page)
    expect(postings).toHaveLength(c.locale === 'cs' ? 1 : 0)
    if (c.bLabel) await expect(page.getByTestId('source-language-label')).toHaveText(c.bLabel)
    else await expect(page.getByTestId('source-language-label')).toHaveCount(0)
  })

  test(`${c.locale}: listing and detail fit a 360 px phone`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 })
    await page.goto(`${c.prefix}/positions`)
    await expect(page.getByTestId('open-positions')).toBeVisible()
    await expectNoHorizontalOverflow(page)
    await page.goto(`${c.prefix}${A}`)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByRole('link', { name: c.interest })).toBeVisible()
    await expectNoHorizontalOverflow(page)
  })
}

test('the language switch on a detail page keeps the position', async ({ page }) => {
  await page.goto(A)
  await page.getByRole('button', { name: 'Auf Deutsch umschalten' }).first().click()
  await expect(page).toHaveURL(new RegExp(`/de${A}$`))
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Rechtsanwalt (m/w/d) – Corporate / M&A')
})

test('the sitemap lists only real language versions', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text()
  for (const url of [`${SITE}${A}`, `${SITE}/cs${A}`, `${SITE}/de${A}`, `${SITE}/cs${B}`]) expect(xml).toContain(`<loc>${url}</loc>`)
  for (const url of [`${SITE}/pl${A}`, `${SITE}${B}`, `${SITE}/de${B}`, `${SITE}/pl${B}`]) expect(xml).not.toContain(`<loc>${url}</loc>`)
})
