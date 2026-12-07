import { test, expect } from '@playwright/test'

const pages = [
  { locale: 'en', path: '/law-firm-valuation', h1: 'How much is a law firm worth?', revenue: 'Revenue – Latest year', profit: 'Profit before tax – Latest year', period: 'Latest year only (12 months)', expected: /€3,000,000\s–\s€4,500,000/ },
  { locale: 'cs', path: '/cs/law-firm-valuation', h1: 'Kolik je advokátní kancelář hodna?', revenue: 'Tržby – Poslední rok', profit: 'Zisk před zdaněním – Poslední rok', period: 'Jen poslední rok (12 měsíců)', expected: /3\s000\s000\sKč\s–\s4\s500\s000\sKč/ },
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
