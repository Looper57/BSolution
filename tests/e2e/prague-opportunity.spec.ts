import { test, expect } from '@playwright/test'

for (const locale of ['en', 'cs'] as const) {
  const path = `${locale === 'cs' ? '/cs' : ''}/prague-law-firm-opportunity`
  test(`${locale}: profile selection, required specialism and retry retain the enquiry context`, async ({ page }) => {
    const requests: Record<string, unknown>[] = []
    // Intercept this test's own submissions: no real email or CRM entry.
    await page.route('**/api/contact', route => {
      requests.push(route.request().postDataJSON())
      return route.fulfill({ status: requests.length === 1 ? 503 : 200, contentType: 'application/json', body: JSON.stringify({ success: requests.length !== 1 }) })
    })
    await page.goto(path)
    await expect(page.locator('h1')).toContainText(locale === 'cs' ? 'Další kapitola' : 'Your legal practice')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://www.bsolution.eu${path}`)
    await expect(page.getByRole('link', { name: locale === 'cs' ? 'Read this opportunity in English →' : 'Číst tuto příležitost česky →', exact: true })).toHaveAttribute('href', `${locale === 'cs' ? '' : '/cs'}/prague-law-firm-opportunity`)
    const teamCard = page.getByRole('article').filter({ has: page.getByRole('heading', { name: locale === 'cs' ? 'Právní tým' : 'Legal team', exact: true }) })
    await teamCard.getByRole('link').click()
    const form = page.locator('#contact-form')
    await expect(form.locator('#opportunity-profile')).toHaveValue('team')
    await form.locator('#name').fill('Synthetic Enquiry')
    await form.locator('#email').fill('test@example.com')
    await form.locator('#message').fill('Synthetic expression of interest, no personal candidate details.')
    await form.getByRole('button', { name: locale === 'cs' ? 'Odeslat zprávu' : 'Send Message', exact: true }).click()
    expect(requests).toHaveLength(0)
    await form.locator('#opportunity-area').selectOption('ip')
    await form.getByRole('button', { name: locale === 'cs' ? 'Odeslat zprávu' : 'Send Message', exact: true }).click()
    await expect(form.getByRole('alert')).toBeVisible()
    await expect(form.locator('#opportunity-area')).toHaveValue('ip')
    await form.getByRole('button', { name: locale === 'cs' ? 'Odeslat zprávu' : 'Send Message', exact: true }).click()
    await expect(page.getByRole('heading', { name: locale === 'cs' ? 'Děkujeme' : 'Thank You', exact: true })).toBeVisible()
    expect(requests).toHaveLength(2)
    for (const request of requests) {
      expect(request.formPage).toBe(path)
      expect(request.message).toContain('Profile: Legal team')
      expect(request.message).toContain('Primary practice area: Intellectual Property (IP)')
      expect(request.message).toContain('Location: Prague, Czech Republic')
    }
  })
}
