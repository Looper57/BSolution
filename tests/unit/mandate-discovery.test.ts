import { expect, it } from 'vitest'
import { jobsData } from '@/lib/jobs-data'
import { mandateSearchDescription, relatedMandates } from '@/lib/mandate-discovery'
import { COPY, relatedLegalJobs, type LegalJob } from '@/lib/legal-jobs'

it('labels every mandate snippet as an example and preserves concise meaningful descriptions in both real languages', () => {
  for (const job of jobsData) for (const locale of ['en','cs'] as const) {
    const text=mandateSearchDescription(job,locale)
    expect(text.length).toBeGreaterThanOrEqual(100)
    expect(text.length).toBeLessThanOrEqual(155)
    expect(text).toContain(locale==='cs'?'Ukázka mandátu':'Example mandate')
    expect(text).toContain(locale==='cs'?'není otevřená':'not open')
  }
})
it('gives every example a contextual incoming link from another example of the same kind', () => {
  const inbound=new Map(jobsData.map(job=>[job.slug,0]))
  for (const job of jobsData) for (const peer of relatedMandates(job)) {
    expect(peer.slug).not.toBe(job.slug)
    expect(peer.type).toBe(job.type)
    inbound.set(peer.slug,(inbound.get(peer.slug)??0)+1)
  }
  expect([...inbound.values()].every(count=>count>=1)).toBe(true)
})
it('keeps long country names in useful, concise Czech and German market snippets', () => {
  for (const locale of ['cs','de'] as const) {
    const text=COPY[locale].countryMeta(locale==='cs'?'Spojené království':'Vereinigtes Königreich')
    expect(text.length).toBeLessThanOrEqual(155)
    expect(text).toContain(locale==='cs'?'Spojené království':'Vereinigtes Königreich')
  }
})
it('related external adverts are open and mutually reachable, without reviving closed roles', () => {
  const base={ id:'one',role:'in_house_counsel',status:'open' } as LegalJob
  const jobs=[base,{...base,id:'two'},{...base,id:'three'},{...base,id:'withdrawn',status:'closed' as const}]
  for (const job of jobs.slice(0,3)) {
    const related=relatedLegalJobs(job,jobs)
    expect(related.map(item=>item.id)).not.toContain('withdrawn')
    expect(related.map(item=>item.id)).not.toContain(job.id)
    expect(related).toHaveLength(2)
  }
  expect(relatedLegalJobs(jobs[3],jobs)).toEqual([])
})
