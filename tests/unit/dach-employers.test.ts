import { describe, expect, it } from 'vitest'
import { dachCopy, dachHref, dachMetadata, dachMessageContext, dachSlugs, dachStructuredData, isDachPath } from '@/lib/dach-employers'
import { contactFormPage } from '@/lib/contact-form-context'
import { recruitmentPage, recruitmentPageLabel } from '@/lib/enquiry-recruitment'
import { parseContactInput } from '@/lib/email/input'
import { createContactEmailContent } from '@/lib/email/template'
import { getEmployerSitemapEntries } from '@/lib/sitemap-entries'

for (const slug of dachSlugs) describe(slug, () => {
  for (const locale of ['en', 'de'] as const) it(`${locale}: delivers the employer's country, role and original brief; sitemap agrees with actual translation metadata`, async () => {
    const path = dachHref(slug, locale)
    const role = dachCopy[slug].en.roles[1].title
    const message = `${dachMessageContext(slug, role)}\n\nSynthetic hiring requirement.`
    const input = await parseContactInput(new Request('https://www.bsolution.eu/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test Employer', email: 'test@example.com', type: 'hiring', message, formPage: path, recruitmentPage: path }),
    }))
    const delivered = createContactEmailContent(input)
    expect(delivered.text).toContain(`Submitted from: ${path}`)
    expect(delivered.text).toContain(`Country: ${slug.endsWith('germany') ? 'Germany' : 'Austria'}`)
    expect(delivered.text).toContain(`Audience: ${slug.startsWith('hire-') ? 'Corporate legal department' : 'Law firm'}`)
    expect(delivered.text).toContain(`Role: ${role}`)
    expect(delivered.text).toContain('Synthetic hiring requirement.')
    expect(contactFormPage(path)).toBe(path)
    expect(recruitmentPage(path)).toBe(path)
    expect(recruitmentPageLabel(path as NonNullable<ReturnType<typeof recruitmentPage>>, locale)).toBeTruthy()
    const metadata = dachMetadata(slug, locale)
    expect(metadata.alternates?.canonical).toBe(`https://www.bsolution.eu${path}`)
    expect(Object.keys(metadata.alternates?.languages ?? {}).sort()).toEqual(['de', 'en', 'x-default'])
    const entry = getEmployerSitemapEntries().find(item => item.url === metadata.alternates?.canonical)
    expect(entry?.alternates?.languages).toEqual(metadata.alternates?.languages)
    const graph = dachStructuredData(slug, locale)['@graph']
    expect(graph[0]).toMatchObject({ name: dachCopy[slug][locale].h1, inLanguage: locale, url: entry?.url })
    expect(graph[1]).toMatchObject({ '@type': 'Service', areaServed: [{ '@type': 'Country', name: slug.endsWith('germany') ? 'Germany' : 'Austria' }] })
    expect(JSON.stringify(graph)).not.toContain('PostalAddress')
    const revised = slug === 'hire-in-house-counsel-germany' && locale === 'en'
    expect(entry?.lastModified).toBe(revised ? '2026-12-26' : '2026-12-02')
    if (revised) expect(graph[0]).toMatchObject({ dateModified: entry?.lastModified })
  })
  it('uses the real English page for unsupported languages and rejects arbitrary role context', () => {
    expect(dachHref(slug, 'cs')).toBe(dachHref(slug, 'en'))
    expect(dachHref(slug, 'pl')).toBe(dachHref(slug, 'en'))
    expect(isDachPath(`/${slug}`)).toBe(true)
    expect(contactFormPage(`/${slug}?email=private@example.com`)).toBeUndefined()
    expect(dachMessageContext(slug, '<script>')).toContain('Role: Not selected')
  })
})
