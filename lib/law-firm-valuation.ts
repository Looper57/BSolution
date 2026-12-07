import type { Metadata } from 'next'
import { absoluteUrl, buildAlternates, type Locale } from '@/lib/i18n/config'
import { contentDateMetadata } from '@/lib/content-dates'

// Law firm valuation guide and calculator (owner brief, 7 December 2026).
// Every locale carries native content, so the page uses the standard
// four-locale hreflang cluster. The calculator runs only in the browser:
// nothing typed into it is sent to or stored on a server.
export const lawFirmValuationPath = '/law-firm-valuation' as const
export const lawFirmValuationRevision = '2026-12-07'

export type PeriodMode = 'weighted' | 'average' | 'latest'
export type Currency = 'CZK' | 'EUR' | 'PLN' | 'USD' | 'GBP'
export const currencies: readonly Currency[] = ['EUR', 'CZK', 'PLN', 'USD', 'GBP']

/** Market multiples pre-filled in the calculator (sources listed on the page). */
export const defaultMultiples = { ownerLow: 1.5, ownerHigh: 3, revenueLow: 0.5, revenueHigh: 1 } as const

/** Parses an amount typed with spaces, non-breaking spaces or a decimal comma. */
export function parseAmount(raw: string): number | null {
  const cleaned = raw.replace(/[\s  ']/g, '').replace(',', '.')
  if (cleaned === '') return null
  if (!/^-?\d+(?:\.\d+)?$/.test(cleaned)) return null
  const value = Number(cleaned)
  return Number.isFinite(value) ? value : null
}

/**
 * Annual figure for the chosen period. Values are ordered oldest → latest
 * (year −2, year −1, latest year); empty years are skipped. The weighted
 * mode gives the years weights 1 : 2 : 3, so the latest year counts most,
 * and a missing year simply drops out with its weight.
 */
export function periodValue(values: readonly (number | null)[], mode: PeriodMode): number | null {
  const years = values
    .map((value, index) => ({ value, weight: index + 1 }))
    .filter((year): year is { value: number; weight: number } => year.value !== null && Number.isFinite(year.value))
  if (years.length === 0) return null
  if (mode === 'latest') return years[years.length - 1].value
  if (mode === 'average') return years.reduce((sum, year) => sum + year.value, 0) / years.length
  const totalWeight = years.reduce((sum, year) => sum + year.weight, 0)
  return years.reduce((sum, year) => sum + year.value * year.weight, 0) / totalWeight
}

/**
 * Owner earnings for one year: pre-tax profit + the partner's pay booked as a
 * cost − the market salary of a lawyer who would replace the partner. The
 * partner's pay is normalised year by year, never across several years.
 * Without a profit figure the year is empty.
 */
export function ownerEarnings(profit: number | null, partnerPay: number | null, marketSalary: number | null): number | null {
  if (profit === null) return null
  return profit + (partnerPay ?? 0) - (marketSalary ?? 0)
}

export interface ValuationInput {
  revenue: readonly (number | null)[]
  profit: readonly (number | null)[]
  partnerPay: readonly (number | null)[]
  marketSalary: number | null
  period: PeriodMode
  ownerMultiple: readonly [number | null, number | null]
  revenueMultiple: readonly [number | null, number | null]
}

export interface ValuationResult {
  revenue: number | null
  ownerEarnings: number | null
  /** Owner earnings as a share of revenue, in per cent. */
  margin: number | null
  /** Main method. Null when owner earnings are missing, zero or negative. */
  ownerRange: readonly [number, number] | null
  /** Cross-check from revenue. */
  revenueRange: readonly [number, number] | null
  nonPositiveEarnings: boolean
  empty: boolean
}

function multipleRange(range: readonly [number | null, number | null], fallback: readonly [number, number]): readonly [number, number] {
  const low = range[0] !== null && Number.isFinite(range[0]) && range[0] >= 0 ? range[0] : fallback[0]
  const high = range[1] !== null && Number.isFinite(range[1]) && range[1] >= 0 ? range[1] : fallback[1]
  return low <= high ? [low, high] : [high, low]
}

export function valueLawFirm(input: ValuationInput): ValuationResult {
  const revenue = periodValue(input.revenue, input.period)
  const yearlyOwnerEarnings = [0, 1, 2].map(index => ownerEarnings(input.profit[index] ?? null, input.partnerPay[index] ?? null, input.marketSalary))
  const earnings = periodValue(yearlyOwnerEarnings, input.period)
  const [ownerLow, ownerHigh] = multipleRange(input.ownerMultiple, [defaultMultiples.ownerLow, defaultMultiples.ownerHigh])
  const [revenueLow, revenueHigh] = multipleRange(input.revenueMultiple, [defaultMultiples.revenueLow, defaultMultiples.revenueHigh])
  const nonPositiveEarnings = earnings !== null && earnings <= 0
  return {
    revenue,
    ownerEarnings: earnings,
    margin: revenue !== null && revenue > 0 && earnings !== null ? (earnings / revenue) * 100 : null,
    ownerRange: earnings !== null && earnings > 0 ? [earnings * ownerLow, earnings * ownerHigh] : null,
    revenueRange: revenue !== null && revenue > 0 ? [revenue * revenueLow, revenue * revenueHigh] : null,
    nonPositiveEarnings,
    empty: revenue === null && earnings === null,
  }
}

export const intlLocale: Record<Locale, string> = { en: 'en-GB', cs: 'cs-CZ', de: 'de-DE', pl: 'pl-PL' }

export function formatMoney(value: number, currency: Currency, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale[locale], { style: 'currency', currency, maximumFractionDigits: 0 }).format(Math.round(value))
}

/** Short form for the worked examples, e.g. "3 mil. Kč" or "€120K". */
export function formatMoneyShort(value: number, currency: Currency, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale[locale], { style: 'currency', currency, notation: 'compact', maximumFractionDigits: 2 }).format(value)
}

export function lawFirmValuationHref(locale: Locale): string {
  return locale === 'en' ? lawFirmValuationPath : `/${locale}${lawFirmValuationPath}`
}

export interface ValuationMetaCopy { title: string; description: string; ogLocale: string; imageAlt: string }

export function lawFirmValuationMetadata(locale: Locale, copy: ValuationMetaCopy): Metadata {
  const url = absoluteUrl(locale, lawFirmValuationPath)
  const image = 'https://www.bsolution.eu/images/og-image.jpg'
  return {
    title: copy.title,
    description: copy.description,
    alternates: buildAlternates(locale, lawFirmValuationPath),
    openGraph: { title: `${copy.title} | B Solution`, description: copy.description, url, type: 'website', siteName: 'B Solution', locale: copy.ogLocale, images: [{ url: image, width: 1200, height: 630, alt: copy.imageAlt }] },
    twitter: { card: 'summary_large_image', title: copy.title, description: copy.description, images: [image] },
    ...contentDateMetadata(url),
  }
}

/** Sources cited on the page; ids are referenced by the localized copy. */
export const valuationSources = {
  bizbuysell: { label: 'BizBuySell, Law Firm valuation benchmarks (sales 2021–2025)', url: 'https://www.bizbuysell.com/learning-center/valuation-benchmarks/law-firm/' },
  leanlaw: { label: 'LeanLaw, Valuing a law practice (2025)', url: 'https://www.leanlaw.co/blog/valuing-a-law-practice-key-financial-metrics-for-selling-your-firm-or-bringing-in-a-partner/' },
  eton: { label: 'Eton Venture Services, How to value a law firm (2025)', url: 'https://etonvs.com/valuation/how-to-value-a-law-firm/' },
  isba: { label: 'Illinois State Bar Association (J. W. Olmstead), Establishing the value of a family law practice (2014)', url: 'https://www.isba.org/node/50809' },
  isbaAssociate: { label: 'Illinois State Bar Association, Gradually selling a law practice to an associate (2018)', url: 'https://www.isba.org/node/59054' },
  armstrongWatson: { label: 'Armstrong Watson, How much is my law firm worth? (UK, 2025)', url: 'https://www.armstrongwatson.co.uk/news/2025/10/how-much-my-law-firm-worth' },
  adamSmith: { label: 'Adam Smith, Esq., Why aren’t law firms bought & sold? (2018)', url: 'https://adamsmithesq.com/2018/09/why-arent-law-firms-bought-sold/' },
  cfi: { label: 'Corporate Finance Institute, Strategic buyer vs financial buyer', url: 'https://corporatefinanceinstitute.com/resources/valuation/strategic-buyer-vs-financial-buyer' },
  msoSuccession: { label: 'Bloomberg Law, How MSOs and outside capital could solve law firm succession (2026)', url: 'https://news.bgov.com/legal-exchange-insights-and-commentary/how-msos-and-outside-capital-could-solve-law-firm-succession' },
  czechBarAct: { label: 'Zákon č. 85/1996 Sb., o advokacii, § 15', url: 'https://www.zakonyprolidi.cz/cs/1996-85' },
} as const

export type ValuationSourceId = keyof typeof valuationSources
