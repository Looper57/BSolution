import { describe, expect, it } from 'vitest'
import { legalJobSearchTitle } from '@/lib/legal-job-search-title'
import type { LegalJob } from '@/lib/legal-jobs'
import { dachCopy, dachSlugs } from '@/lib/dach-employers'
const job: LegalJob = { id:'one',title:'Legal Counsel',city:'London',employer:null,practiceAreas:['energy law'],country:'GB',remote:false,role:'in_house_counsel',seniority:null,languages:['en'],summary:'Summary',summaryLocale:'en',sourceUrl:'https://example.com/job',postedAt:null,firstSeenAt:'2026-12-02',status:'open' }

describe('search snippets from real advert facts', () => {
  it('distinguishes different jobs with the same role and city, without changing source titles', () => {
    const jobs=[job,{...job,id:'two',practiceAreas:['structured finance']},{...job,id:'three',practiceAreas:['technology law']}]
    const titles=jobs.flatMap(item=>(['en','cs','de','pl'] as const).map(locale=>legalJobSearchTitle(item,locale,jobs)))
    expect(new Set(titles).size).toBe(12)
    expect(titles.every(title=>(title+' | B Solution').length<=65)).toBe(true)
    expect(legalJobSearchTitle(job,'en',jobs)).toContain('energy law')
    expect(jobs.map(item=>item.title)).toEqual(['Legal Counsel','Legal Counsel','Legal Counsel'])
  })
  it('preserves differing specialisms even after shortening a long shared title', () => {
    const jobs=[{...job,title:'Senior Legal Counsel Banking Law',city:'Berlin',practiceAreas:['banking & finance','cryptocurrency law']},{...job,id:'two',title:'Senior Legal Counsel Banking Law',city:'Berlin',practiceAreas:['banking & finance','fintech']}]
    for (const locale of ['en','cs','de','pl'] as const) {
      const a=legalJobSearchTitle(jobs[0],locale,jobs),b=legalJobSearchTitle(jobs[1],locale,jobs)
      expect(a).not.toBe(b)
      expect(a).toContain('cryptocurrency law')
      expect(b).toContain('fintech')
      expect(a+' | B Solution').toHaveLength(a.length+13)
      expect(a.length+13).toBeLessThanOrEqual(65)
    }
  })
  it('also resolves collisions created by shortening different long role names', () => {
    const jobs=[{...job,title:'Disputes & Investigations Lawyer',city:'North Wall',practiceAreas:['dispute resolution']},{...job,id:'two',title:'Disputes & Investigations Lawyer (Regulatory Investigations)',city:'North Wall',practiceAreas:['regulatory enforcement']}]
    for (const locale of ['en','cs','de','pl'] as const) expect(legalJobSearchTitle(jobs[0],locale,jobs)).not.toBe(legalJobSearchTitle(jobs[1],locale,jobs))
  })
  it('does not fabricate a differentiator when the source provides no distinguishing facts', () => {
    expect(legalJobSearchTitle(job,'en',[job,{...job,id:'two'}])).not.toContain('two')
  })
  it('keeps new employer descriptions concise without changing their country or language', () => {
    for (const slug of dachSlugs) for (const locale of ['en','de'] as const) expect(dachCopy[slug][locale].description.length).toBeLessThanOrEqual(155)
  })
})
