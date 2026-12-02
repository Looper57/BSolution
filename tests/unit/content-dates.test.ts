import { describe, it, expect } from 'vitest'
import { contentRevisionDate, contentDateMetadata } from '../../lib/content-dates'
import { buildArticleSchema, buildWebPageSchema } from '../../lib/structured-data'

describe('reviewed content revision dates', () => {
  it('uses the real role-template revision in every locale without inventing publication dates', () => {
    for (const prefix of ['', '/cs', '/de', '/pl']) {
      expect(contentRevisionDate(`${prefix}/legal-jobs/123`)).toBe('2026-12-02')
      if (prefix === '' || prefix === '/cs') expect(contentRevisionDate(`${prefix}/positions/general-counsel-prague`)).toBe('2026-12-02')
    }
    expect(contentRevisionDate('/positions/open/123-counsel')).toBeUndefined()
    expect(contentRevisionDate('/unrelated-unchanged-page')).toBeUndefined()
    expect(contentRevisionDate('/legal-jobs-unrelated')).toBeUndefined()
    expect(contentDateMetadata('/de').other?.['article:modified_time']).toBe('2026-12-02')
  })
  it('preserves the documented older case-study edit and keeps WebPage and Article consistent', () => {
    const input = { name: 'Case study', description: 'Illustrative case study', locale: 'en' as const, url: 'https://www.bsolution.eu/case-studies/general-counsel-fintech' }
    expect(buildArticleSchema(input).dateModified).toBe('2026-08-22')
    expect(buildWebPageSchema(input).dateModified).toBe('2026-08-22')
    expect(buildArticleSchema(input)).not.toHaveProperty('datePublished')
  })
})
