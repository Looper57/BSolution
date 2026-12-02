import { test, expect } from '@playwright/test'
import { dachCopy, dachHref, dachSlugs } from '../../lib/dach-employers'

for (const slug of dachSlugs) for (const locale of ['en', 'de'] as const) {
  test(`${locale} ${slug}: role selection and retry preserve the employer enquiry`, async ({ page }) => {
    const requests: Record<string, unknown>[] = []
    await page.route('**/api/contact', route => {
      requests.push(route.request().postDataJSON())
      return route.fulfill({ status: requests.length === 1 ? 503 : 200, contentType: 'application/json', body: JSON.stringify({ success: requests.length > 1 }) })
    })
    const path = dachHref(slug, locale)
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(dachCopy[slug][locale].h1)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://www.bsolution.eu${path}`)
    const card = page.getByRole('article').filter({ has: page.getByRole('heading', { name: dachCopy[slug][locale].roles[1].title, exact: true }) })
    await card.getByRole('link').click()
    const form = page.locator('#contact-form')
    await expect(form.locator('#dach-role')).toHaveValue(dachCopy[slug].en.roles[1].title)
    await form.locator('#name').fill('Synthetic Employer')
    await form.locator('#email').fill('test@example.com')
    await form.locator('#message').fill('Synthetic hiring requirement. German and English, hybrid.')
    const submit = form.getByRole('button', { name: locale === 'de' ? 'Nachricht senden' : 'Send Message', exact: true })
    await form.locator('#dach-role').selectOption('')
    await submit.click()
    expect(requests).toHaveLength(0)
    await form.locator('#dach-role').selectOption(dachCopy[slug].en.roles[1].title)
    await form.locator('#discovery-source').selectOption('ai-assistant')
    await submit.click()
    await expect(form.getByRole('alert')).toBeVisible()
    await expect(form.locator('#dach-role')).toHaveValue(dachCopy[slug].en.roles[1].title)
    await submit.click()
    await expect(page.getByRole('heading', { name: locale === 'de' ? 'Vielen Dank' : 'Thank You', exact: true })).toBeVisible()
    expect(requests).toHaveLength(2)
    for (const request of requests) {
      expect(request.formPage).toBe(path)
      expect(request.recruitmentPage).toBe(path)
      expect(request.type).toBe('hiring')
      expect(request.discoverySource).toBe('ai-assistant')
      expect(request.message).toContain(`Country: ${slug.endsWith('germany') ? 'Germany' : 'Austria'}`)
      expect(request.message).toContain(`Role: ${dachCopy[slug].en.roles[1].title}`)
      expect(request.message).toContain('Synthetic hiring requirement.')
    }
  })
}

test('AI search crawlers receive server-rendered services, genuine translations and reference links', async ({ request }) => {
  for (const agent of ['OAI-SearchBot', 'bingbot', 'Googlebot']) {
    const response = await request.get('/de/hire-in-house-counsel-austria', { headers: { 'User-Agent': agent } })
    expect(response.status()).toBe(200)
    const html = await response.text()
    expect(html).toMatch(/<h1[^>]*>Unternehmensjuristen und Legal Counsel in Österreich finden<\/h1>/)
    expect(html).toContain('application/ld+json')
    expect(html).toContain('Corporate legal departments')
    expect(html).not.toMatch(/<meta[^>]+name="robots"[^>]+content="[^"]*noindex/)
  }
  const reference = await (await request.get('/llms.txt')).text()
  for (const slug of dachSlugs) for (const locale of ['en', 'de'] as const) expect(reference).toContain(`https://www.bsolution.eu${dachHref(slug, locale)}`)
})
