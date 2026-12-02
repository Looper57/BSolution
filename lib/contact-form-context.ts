// Public form locations only: never accept a full URL, query, fragment or
// arbitrary path as enquiry context. This is the submission page, not a
// visitor identifier or first-touch/organic attribution.
export const contactFormPages = [
  '/de', '/pl', '/cs',
  '/hire-in-house-counsel-germany', '/de/hire-in-house-counsel-germany',
  '/hire-in-house-counsel-austria', '/de/hire-in-house-counsel-austria',
  '/law-firm-recruitment-germany', '/de/law-firm-recruitment-germany',
  '/law-firm-recruitment-austria', '/de/law-firm-recruitment-austria',

  '/contact', '/de/contact', '/pl/contact', '/cs/contact',
  '/hire-in-house-counsel', '/law-firm-recruitment',
  '/legal-recruitment-europe', '/legal-recruitment-germany',
  '/legal-recruitment-dubai', '/legal-recruitment-prague',
  '/prague-law-firm-opportunity', '/cs/prague-law-firm-opportunity',
] as const

export type ContactFormPage = typeof contactFormPages[number]

export function contactFormPage(value: unknown): ContactFormPage | undefined {
  return typeof value === 'string' && contactFormPages.some(page => page === value)
    ? value as ContactFormPage
    : undefined
}
