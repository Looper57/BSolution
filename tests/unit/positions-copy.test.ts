import { describe, expect, it } from 'vitest'
import { getAllJobs } from '@/lib/jobs-data'
import { jobCardText, missingCardCopy } from '@/lib/jobs-card-copy'
import { positionsCopy } from '@/lib/positions-copy'
import { LOCALES } from '@/lib/i18n/config'

describe('Positions page copy in every site language (2026-12-07)', () => {
  it('every example mandate has native de and pl card text', () => {
    expect(missingCardCopy(getAllJobs())).toEqual([])
    const job = getAllJobs().find((j) => j.slug === 'senior-legal-counsel-ma-warsaw')!
    expect(jobCardText(job, 'pl').location).toBe('Warszawa')
    expect(jobCardText(job, 'de').location).toBe('Warschau')
    expect(jobCardText(job, 'cs').location).toBe(job.locationCs)
  })

  it('no de or pl string repeats the English one, except names and terms kept on purpose', () => {
    const keep = new Set(['dateLocale'])
    for (const locale of ['de', 'pl'] as const) {
      for (const [key, value] of Object.entries(positionsCopy[locale])) {
        if (keep.has(key) || typeof value === 'function') continue
        expect(value, `${locale}.${key}`).not.toBe(positionsCopy.en[key as keyof typeof positionsCopy.en])
      }
    }
  })

  it('counts are grammatical', () => {
    expect(positionsCopy.cs.showing(3)).toBe('Zobrazeno 3 příležitosti')
    expect(positionsCopy.pl.showing(5)).toBe('Wyświetlono 5 ofert')
    expect(positionsCopy.pl.showing(22)).toBe('Wyświetlono 22 oferty')
    expect(positionsCopy.de.showing(1)).toBe('1 Position angezeigt')
    for (const locale of LOCALES) expect(positionsCopy[locale].openUntil('1.1.2027')).toContain('1.1.2027')
  })
})
