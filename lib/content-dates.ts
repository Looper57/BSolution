// Dates represent reviewed source changes, never request/build time.
// PRs #54–63 changed employer content, snippets and related-role navigation
// on 2026-12-02. Keep this revision stable until the content changes again.
export const employerContentUpdates: Readonly<Record<string, string>> = {
  '/': '2026-11-13',
  '/de': '2026-12-02',
  '/clients': '2026-11-13',
  '/cs/clients': '2026-11-13',
  '/de/clients': '2026-11-14',
  '/pl/clients': '2026-11-13',
  '/for-companies': '2026-11-14',
  '/hire-legal-leader': '2026-11-14',
  '/law-firm-recruitment': '2026-12-02',
  '/hire-in-house-counsel-germany': '2026-12-26',
  '/hire-in-house-counsel': '2026-12-02',
  '/de/hire-in-house-counsel': '2026-12-02',
  '/legal-recruitment-europe': '2026-12-02',
  '/locations/united-kingdom': '2026-11-13',
  '/cs/locations/united-kingdom': '2026-11-13',
  '/de/locations/united-kingdom': '2026-11-13',
  '/pl/locations/united-kingdom': '2026-11-13',
  '/legal-recruitment-germany': '2026-12-02',
  '/legal-recruitment-dubai': '2026-11-13',
  '/practice-areas/compliance-officer': '2026-11-13',
  '/services/legal-executive-search': '2026-11-13',
  '/cs/services/legal-executive-search': '2026-11-13',
  '/de/services/legal-executive-search': '2026-11-13',
  '/pl/services/legal-executive-search': '2026-11-13',
  '/practice-areas/general-counsel': '2026-11-14',
  '/de/practice-areas/general-counsel': '2026-11-14',
  '/cs/practice-areas/general-counsel': '2026-11-14',
  '/pl/practice-areas/general-counsel': '2026-11-14',
}

export function contentRevisionDate(urlOrPath: string): string | undefined {
  const path = new URL(urlOrPath, 'https://www.bsolution.eu').pathname.replace(/\/$/, '') || '/'
  if (/^\/(?:cs\/|de\/|pl\/)?legal-jobs(?:\/|$)/.test(path)) return '2026-12-02'
  if (/^\/(?:cs\/)?positions(?:\/|$)/.test(path) && !path.includes('/positions/open/')) return '2026-12-02'
  if (/^\/(?:cs\/|de\/|pl\/)?case-studies\/general-counsel-fintech$/.test(path)) {
    // Last actual source edit: a5f95b7, 2026-08-22; original publication
    // is not documented, so do not invent a datePublished value.
    return '2026-08-22'
  }
  if (/^\/(?:cs\/|de\/|pl\/)?case-studies$/.test(path)) return '2026-12-02'
  if (/^\/(?:cs\/|de\/|pl\/)?law-firm-valuation$/.test(path)) return '2026-12-07'
  if (['/cs/contact', '/de/contact', '/pl/contact', '/de/about', '/prague-law-firm-opportunity', '/cs/prague-law-firm-opportunity'].includes(path)) return '2026-12-02'
  return employerContentUpdates[path]
}

export function contentDateMetadata(urlOrPath: string) {
  const date = contentRevisionDate(urlOrPath)
  return date ? { other: { 'article:modified_time': date } } : {}
}
