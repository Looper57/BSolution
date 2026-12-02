import { describe, expect, it } from 'vitest'
import { contactFormPage } from '@/lib/contact-form-context'
import { parseContactInput } from '@/lib/email/input'
import { createContactEmailContent } from '@/lib/email/template'
import { opportunityAreas, opportunityMessageContext, opportunityMetadata, pragueOpportunityHref } from '@/lib/prague-law-firm-opportunity'

describe('Prague opportunity handoff', () => {
  it('preserves the selected team and specialism through validation into the delivered email', async () => {
    const formPage = '/cs/prague-law-firm-opportunity'
    const message = `${opportunityMessageContext('team', 'tmt')}\n\nSynthetic confidential enquiry.`
    const input = await parseContactInput(new Request('https://www.bsolution.eu/api/contact', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test Enquiry', email: 'test@example.com', message, type: 'other', formPage }),
    }))
    const email = createContactEmailContent(input)
    expect(input.formPage).toBe(formPage)
    expect(email.text).toContain(`Submitted from: ${formPage}`)
    expect(email.text).toContain('Profile: Legal team')
    expect(email.text).toContain('Primary practice area: Technology, Media and Telecommunications')
    expect(email.html).toContain('Synthetic confidential enquiry.')
  })

  it('includes only the two real translations and preserves the location in each canonical URL', () => {
    for (const locale of ['en', 'cs'] as const) {
      const metadata = opportunityMetadata(locale)
      expect(metadata.alternates?.canonical).toBe(`https://www.bsolution.eu${pragueOpportunityHref(locale)}`)
      expect(Object.keys(metadata.alternates?.languages ?? {}).sort()).toEqual(['cs', 'en', 'x-default'])
      expect(contactFormPage(pragueOpportunityHref(locale))).toBe(pragueOpportunityHref(locale))
    }
    expect(pragueOpportunityHref('de')).toBe(pragueOpportunityHref('en'))
    expect(pragueOpportunityHref('pl')).toBe(pragueOpportunityHref('en'))
    expect(contactFormPage('/cs/prague-law-firm-opportunity?email=private@example.com')).toBeUndefined()
    expect(opportunityAreas).toHaveLength(11)
  })
})
