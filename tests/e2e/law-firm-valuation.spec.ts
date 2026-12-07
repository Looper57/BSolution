import { test, expect } from '@playwright/test'

const pages = [
  { locale: 'en', path: '/law-firm-valuation', h1: 'How much is a law firm worth?', revenue: 'Revenue – Latest year', profit: 'Profit before tax – Latest year', period: 'Latest year only (12 months)', expected: /€3,000,000\s–\s€4,500,000/ },
  { locale: 'cs', path: '/cs/law-firm-valuation', h1: 'Jaká je hodnota advokátní kanceláře?', revenue: 'Tržby – Poslední rok', profit: 'Zisk před zdaněním – Poslední rok', period: 'Jen poslední rok (12 měsíců)', expected: /3\s000\s000\sKč\s–\s4\s500\s000\sKč/ },
  { locale: 'de', path: '/de/law-firm-valuation', h1: 'Was ist eine Anwaltskanzlei wert?', revenue: 'Umsatz – Letztes Jahr', profit: 'Gewinn vor Steuern – Letztes Jahr', period: 'Nur das letzte Jahr (12 Monate)', expected: /3\.000\.000\s€\s–\s4\.500\.000\s€/ },
  { locale: 'pl', path: '/pl/law-firm-valuation', h1: 'Ile jest warta kancelaria prawna?', revenue: 'Przychody – Ostatni rok', profit: 'Zysk przed opodatkowaniem – Ostatni rok', period: 'Tylko ostatni rok (12 miesięcy)', expected: /3\s000\s000\szł\s–\s4\s500\s000\szł/ },
] as const

for (const item of pages) {
  test(`${item.locale}: valuation guide is self-canonical and the calculator works only in the browser`, async ({ page }) => {
    const apiRequests: string[] = []
    page.on('request', request => { if (new URL(request.url()).pathname.startsWith('/api/')) apiRequests.push(request.url()) })
    await page.goto(item.path)
    await expect(page.locator('h1')).toHaveText(item.h1)
    await expect(page.locator('html')).toHaveAttribute('lang', item.locale)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://www.bsolution.eu${item.path}`)
    await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(5)
    const jsonLd = (await page.locator('script[type="application/ld+json"]').allTextContents()).join('\n')
    expect(jsonLd).toContain('"FAQPage"')
    expect(jsonLd).toContain('"BreadcrumbList"')

    const form = page.getByTestId('valuation-form')
    await form.getByRole('combobox').first().selectOption({ label: item.period })
    await form.getByRole('textbox', { name: item.revenue, exact: true }).fill('10 000 000')
    await form.getByRole('textbox', { name: item.profit, exact: true }).fill('1500000')
    await form.locator('input[name="partnerPay-2"]').fill('1800000')
    await form.locator('input[name="marketSalary"]').fill('1800000')
    await form.locator('input[name="ownerLow"]').fill('2')
    await form.locator('select[name="currency"]').selectOption(item.locale === 'cs' ? 'CZK' : item.locale === 'pl' ? 'PLN' : 'EUR')
    await expect(page.getByTestId('valuation-owner-range')).toHaveText(item.expected)

    await form.locator('input[name="profit-2"]').fill('-2000000')
    await expect(page.getByTestId('valuation-owner-range')).toHaveText('–')
    await expect(page.getByTestId('valuation-result').getByRole('status')).toBeVisible()
    await form.locator('input[type="checkbox"]').first().check()
    await expect(page.getByTestId('valuation-result').locator('li')).toHaveCount(1)
    expect(apiRequests).toEqual([])
  })
}

for (const [path, revenue, profit] of [['/law-firm-valuation', '10,000,000', '1,500,000'], ['/de/law-firm-valuation', '10.000.000', '1.500.000']] as const) {
  test(`${path}: thousands separators are read as whole amounts and unreadable entries are named`, async ({ page }) => {
    await page.goto(path)
    const form = page.getByTestId('valuation-form')
    await form.locator('select[name="period"]').selectOption('latest')
    await form.locator('input[name="revenue-2"]').fill(revenue)
    await form.locator('input[name="profit-2"]').fill(profit)
    await expect(page.getByTestId('valuation-owner-earnings')).toHaveText(path.startsWith('/de') ? /1\.500\.000\s€/ : /€1,500,000/)
    await expect(page.getByTestId('valuation-revenue-range')).toHaveText(path.startsWith('/de') ? /5\.000\.000\s€\s–\s10\.000\.000\s€/ : /€5,000,000\s–\s€10,000,000/)
    await expect(page.getByTestId('valuation-invalid')).toHaveCount(0)
    await form.locator('input[name="partnerPay-2"]').fill('1.2.3')
    await expect(page.getByTestId('valuation-invalid')).toBeVisible()
    await expect(form.locator('input[name="partnerPay-2"]')).toHaveAttribute('aria-invalid', 'true')
  })
}

test('footer links to the valuation guide in the page language', async ({ page }) => {
  await page.goto('/de/contact')
  await expect(page.getByRole('contentinfo').getByRole('link', { name: 'Kanzleiwert berechnen', exact: true })).toHaveAttribute('href', '/de/law-firm-valuation')
})

// Discovery follow-up (7 December 2026): the guide is reachable from the
// services overview in every locale, from each homepage footer and from the
// Prague law firm opportunity (en, cs), also at a 360 px mobile width.
const discovery = [
  { prefix: '', card: 'Law firm valuation', footer: 'Law firm valuation' },
  { prefix: '/cs', card: 'Hodnota advokátní kanceláře', footer: 'Hodnota advokátní kanceláře' },
  { prefix: '/de', card: 'Kanzleiwert berechnen', footer: 'Kanzleiwert berechnen' },
  { prefix: '/pl', card: 'Wycena kancelarii prawnej', footer: 'Wycena kancelarii prawnej' },
] as const

for (const item of discovery) {
  test(`${item.prefix || '/'}: services overview and homepage footer link to the valuation guide`, async ({ page }) => {
    const target = `${item.prefix}/law-firm-valuation`
    await page.goto(`${item.prefix}/services`)
    const card = page.getByTestId('services-valuation-card')
    await expect(card).toHaveAttribute('href', target)
    await expect(card.getByRole('heading', { name: item.card, exact: true })).toBeVisible()
    await page.goto(item.prefix || '/')
    await expect(page.locator('footer').getByTestId('footer-valuation-link')).toHaveAttribute('href', target)
    await expect(page.locator('footer').getByTestId('footer-valuation-link')).toHaveText(item.footer)
  })
}

for (const item of [
  { path: '/prague-law-firm-opportunity', prompt: 'Considering selling your firm or moving your team?', action: 'Calculate an indicative value →', target: '/law-firm-valuation' },
  { path: '/cs/prague-law-firm-opportunity', prompt: 'Zvažujete prodej kanceláře nebo přechod týmu?', action: 'Spočítejte si orientační hodnotu →', target: '/cs/law-firm-valuation' },
] as const) {
  test(`${item.path}: prompts sellers to calculate an indicative value, without overflow at 360 px`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 })
    await page.goto(item.path)
    const prompt = page.getByTestId('opportunity-valuation-prompt')
    await expect(prompt.getByRole('heading', { name: item.prompt, exact: true })).toBeVisible()
    const link = prompt.getByRole('link', { name: item.action, exact: true })
    await expect(link).toHaveAttribute('href', item.target)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
    await page.getByRole('button', { name: 'Toggle menu' }).click()
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
    await page.getByRole('button', { name: 'Toggle menu' }).click()
    await link.click()
    await expect(page).toHaveURL(new RegExp(`${item.target}$`))
  })
}

test('services overview card fits a 360 px screen', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 })
  await page.goto('/de/services')
  await expect(page.getByTestId('services-valuation-card')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
})
