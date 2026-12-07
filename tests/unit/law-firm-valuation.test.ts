import { describe, expect, it } from 'vitest'
import { lawFirmValuationHref, lawFirmValuationMetadata, lawFirmValuationPath, ownerEarnings, parseAmount, parseMultiple, periodValue, readAmount, readMultiple, valueLawFirm, type ValuationInput } from '@/lib/law-firm-valuation'
import { valuationCopy } from '@/lib/law-firm-valuation-copy'
import { LOCALES } from '@/lib/i18n/config'
import sitemap from '@/lib/sitemap-entries'
import { vi } from 'vitest'

const base: ValuationInput = {
  revenue: [null, null, null], profit: [null, null, null], partnerPay: [null, null, null],
  marketSalary: null, period: 'weighted', ownerMultiple: [1.5, 3], revenueMultiple: [0.5, 1],
}

describe('law firm valuation calculation', () => {
  it('weights the three years 1 : 2 : 3 with the latest year counting most', () => {
    expect(periodValue([100, 200, 300], 'weighted')).toBeCloseTo((100 * 1 + 200 * 2 + 300 * 3) / 6)
    expect(periodValue([100, 200, 300], 'average')).toBe(200)
    expect(periodValue([100, 200, 300], 'latest')).toBe(300)
  })

  it('skips empty years and keeps the weights of the remaining ones', () => {
    expect(periodValue([null, 200, 300], 'weighted')).toBeCloseTo((200 * 2 + 300 * 3) / 5)
    expect(periodValue([100, null, 300], 'weighted')).toBeCloseTo((100 + 300 * 3) / 4)
    expect(periodValue([100, 200, null], 'latest')).toBe(200)
    expect(periodValue([null, null, 300], 'average')).toBe(300)
    expect(periodValue([null, null, null], 'weighted')).toBeNull()
  })

  it('normalises the partner pay to a market salary year by year', () => {
    expect(ownerEarnings(1_500_000, 1_800_000, 1_200_000)).toBe(2_100_000)
    expect(ownerEarnings(1_500_000, null, 1_200_000)).toBe(300_000)
    expect(ownerEarnings(null, 1_800_000, 1_200_000)).toBeNull()
    const result = valueLawFirm({ ...base, profit: [1_000_000, 1_000_000, 2_000_000], partnerPay: [500_000, 1_000_000, 1_000_000], marketSalary: 800_000 })
    // Per-year owner earnings: 700k, 1.2M, 2.2M; weighted (700 + 2·1200 + 3·2200) / 6 = 1 616 667.
    expect(result.ownerEarnings).toBeCloseTo((700_000 + 2 * 1_200_000 + 3 * 2_200_000) / 6)
    expect(result.ownerRange?.[0]).toBeCloseTo(result.ownerEarnings! * 1.5)
    expect(result.ownerRange?.[1]).toBeCloseTo(result.ownerEarnings! * 3)
  })

  it('returns no value from profit when owner earnings are zero or negative', () => {
    const negative = valueLawFirm({ ...base, revenue: [null, null, 3_000_000], profit: [null, null, -200_000], partnerPay: [null, null, 900_000], marketSalary: 1_200_000 })
    expect(negative.ownerEarnings).toBe(-500_000)
    expect(negative.ownerRange).toBeNull()
    expect(negative.nonPositiveEarnings).toBe(true)
    expect(negative.revenueRange).toEqual([1_500_000, 3_000_000])
    expect(valueLawFirm({ ...base, profit: [null, null, 0] }).nonPositiveEarnings).toBe(true)
  })

  it('reports an empty calculator and repairs invalid or reversed multiples', () => {
    expect(valueLawFirm(base).empty).toBe(true)
    const reversed = valueLawFirm({ ...base, revenue: [null, null, 1_000], ownerMultiple: [null, null], revenueMultiple: [1, 0.5] })
    expect(reversed.revenueRange).toEqual([500, 1_000])
    expect(reversed.margin).toBeNull()
  })

  it('reproduces the small-firm worked example from the page', () => {
    const result = valueLawFirm({ ...base, period: 'latest', revenue: [null, null, 10_000_000], profit: [null, null, 1_500_000], partnerPay: [null, null, 1_800_000], marketSalary: 1_800_000, ownerMultiple: [2, 3] })
    expect(result.ownerRange).toEqual([3_000_000, 4_500_000])
    expect(result.revenueRange).toEqual([5_000_000, 10_000_000])
    expect(result.margin).toBe(15)
  })

  it('reads thousands separators of every site language as whole amounts', () => {
    for (const typed of ['150,000', '150.000', '150 000', '150\u00a0000', "150'000"]) expect(parseAmount(typed)).toBe(150_000)
    for (const typed of ['1,500,000', '1.500.000', '1 500 000', '1\u00a0500\u202f000', '1500000']) expect(parseAmount(typed)).toBe(1_500_000)
    expect(parseAmount('1.500.000,50')).toBe(1_500_000.5)
    expect(parseAmount('1,500,000.50')).toBe(1_500_000.5)
    expect(parseAmount('-300,000')).toBe(-300_000)
    expect(parseAmount('2,5')).toBe(2.5)
    expect(parseAmount('2.5')).toBe(2.5)
    expect(parseAmount('2,50')).toBe(2.5)
    expect(parseAmount('1.500.000,05')).toBe(1_500_000.05)
  })

  it('flags entries that cannot be read unambiguously instead of dropping them silently', () => {
    expect(readAmount('')).toEqual({ kind: 'empty' })
    for (const typed of ['abc', '1.2.3', '12,34,567', '1,500.000.0', '1.5.000', '1,50,000', '€100', '1,500.000,5', '1.500,000', '1,500.000', '1,5000', '1.5000', '12,3456', '1.500.000,505']) expect(readAmount(typed)).toEqual({ kind: 'invalid' })
    expect(parseAmount('1.2.3')).toBeNull()
  })

  it('reads multiples with a decimal comma or dot', () => {
    expect(parseMultiple('1,5')).toBe(1.5)
    expect(parseMultiple('1.5')).toBe(1.5)
    expect(parseMultiple('3')).toBe(3)
    expect(readMultiple('')).toEqual({ kind: 'empty' })
    for (const typed of ['1.500.000', '1,5,0', 'x2', '-1']) expect(readMultiple(typed)).toEqual({ kind: 'invalid' })
  })

  it('computes the margin only over years that have both revenue and profit', () => {
    const result = valueLawFirm({ ...base, period: 'average', revenue: [null, 1_000_000, 2_000_000], profit: [500_000, null, 400_000] })
    expect(result.margin).toBe(20)
    expect(valueLawFirm({ ...base, revenue: [1_000_000, null, null], profit: [null, null, 400_000] }).margin).toBeNull()
  })
})

describe('law firm valuation page', () => {
  it('has native copy, a self-canonical URL and a full hreflang cluster in every locale', () => {
    for (const locale of LOCALES) {
      const copy = valuationCopy[locale]
      const metadata = lawFirmValuationMetadata(locale, copy.meta)
      expect(metadata.alternates?.canonical).toBe(`https://www.bsolution.eu${lawFirmValuationHref(locale)}`)
      expect(Object.keys(metadata.alternates?.languages ?? {}).sort()).toEqual(['cs', 'de', 'en', 'pl', 'x-default'])
      expect(`${copy.meta.title} | B Solution`.length).toBeLessThanOrEqual(60)
      expect(copy.meta.description.length).toBeLessThanOrEqual(155)
      expect(copy.faq.items.length).toBeGreaterThanOrEqual(5)
      expect(copy.faq.items.length).toBeLessThanOrEqual(7)
      expect(copy.scenarios.rows(() => 'x')).toHaveLength(4)
    }
    const texts = LOCALES.map(locale => JSON.stringify({ ...valuationCopy[locale], scenarios: undefined }))
    expect(new Set(texts).size).toBe(LOCALES.length)
    expect(JSON.stringify(valuationCopy.cs)).toContain('silné stránky')
    expect(JSON.stringify(valuationCopy.cs)).not.toContain('silé')
  })

  it('labels the worked examples as invented and keeps every locale in the sitemap', async () => {
    for (const locale of LOCALES) expect(valuationCopy[locale].scenarios.note.length).toBeGreaterThan(40)
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ positions: [], jobs: [] }), { status: 200 })))
    const entries = await sitemap()
    vi.unstubAllGlobals()
    const valuation = entries.filter(entry => new URL(entry.url).pathname.endsWith(lawFirmValuationPath))
    expect(valuation.map(entry => entry.url).sort()).toEqual(LOCALES.map(locale => `https://www.bsolution.eu${lawFirmValuationHref(locale)}`).sort())
    for (const entry of valuation) expect(entry.lastModified).toBe('2026-12-07')
  })
})
