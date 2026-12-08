import { absoluteUrl, LOCALES, localizedPath, SITE_URL, type Locale } from '@/lib/i18n/config'

/**
 * Positions published for bsolution.eu in the LawBridge console (roadmap
 * M4, 2026-10-24). PCRecruiter is the record; the LawBridge feed returns
 * only positions published for this site with a publication end in the
 * future, so an empty feed simply shows nothing extra.
 *
 * Language versions (owner, 2026-12-07): `title`/`description` are the
 * original text as entered in the console. The feed may add `sourceLocale`
 * and `translations` — versions a person confirmed in the console. Older
 * feeds have neither; the original's language is then inferred from its
 * letters. A page shows its own language when a real version exists,
 * otherwise the original with a label naming its language.
 */
export interface LivePositionText {
  title: string
  description: string
}

export interface LivePosition {
  id: number
  slug: string
  /** The original text (source language). */
  title: string
  city: string
  country: string
  /** Empty unless the employer agreed to be named. */
  employer: string
  description: string
  postedAt: string | null
  validThrough: string
  /** Two-letter language of the original text (may be outside the site locales). */
  sourceLocale: string
  /** Confirmed site-locale versions, the original included when it is a site locale. */
  versions: Partial<Record<Locale, LivePositionText>>
}

const FEED_URL = process.env.LAWBRIDGE_POSITIONS_FEED_URL ?? 'https://www.lawbridge.eu/api/recruitment/positions?site=bsolution'

function slugify(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)
}

const isLocale = (value: unknown): value is Locale => typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
const isText = (value: unknown): value is LivePositionText =>
  Boolean(value) && typeof value === 'object'
  && typeof (value as LivePositionText).title === 'string' && (value as LivePositionText).title.trim() !== ''
  && typeof (value as LivePositionText).description === 'string' && (value as LivePositionText).description.trim() !== ''

/** The original's language when an older feed does not say it. */
export function inferSourceLocale(text: string): string {
  if (/[ěščřžůĚŠČŘŽŮ]/.test(text)) return 'cs'
  if (/[ąęłńśźżĄĘŁŃŚŹŻ]/.test(text)) return 'pl'
  if (/[äöüßÄÖÜ]/.test(text)) return 'de'
  return 'en'
}

type FeedPosition = Omit<LivePosition, 'slug' | 'sourceLocale' | 'versions'> & { sourceLocale?: unknown; translations?: unknown }

/** One feed entry, old or new shape. Malformed translations and unknown
 * locales are ignored; the original always wins for its own language. */
export function parseFeedPosition(raw: FeedPosition): LivePosition {
  const sourceLocale = typeof raw.sourceLocale === 'string' && /^[a-z]{2}$/.test(raw.sourceLocale)
    ? raw.sourceLocale
    : inferSourceLocale(`${raw.title}\n${raw.description ?? ''}`)
  const versions: Partial<Record<Locale, LivePositionText>> = {}
  if (raw.translations && typeof raw.translations === 'object' && !Array.isArray(raw.translations)) {
    for (const [locale, text] of Object.entries(raw.translations as Record<string, unknown>)) {
      if (isLocale(locale) && isText(text)) versions[locale] = { title: text.title.trim(), description: text.description.trim() }
    }
  }
  if (isLocale(sourceLocale)) versions[sourceLocale] = { title: raw.title, description: raw.description ?? '' }
  return {
    id: raw.id,
    slug: `${raw.id}-${slugify(raw.title) || 'position'}`,
    title: raw.title,
    city: typeof raw.city === 'string' ? raw.city : '',
    country: typeof raw.country === 'string' ? raw.country : '',
    employer: typeof raw.employer === 'string' ? raw.employer : '',
    description: typeof raw.description === 'string' ? raw.description : '',
    postedAt: typeof raw.postedAt === 'string' ? raw.postedAt : null,
    validThrough: raw.validThrough,
    sourceLocale,
    versions,
  }
}

/** Listings, details and sitemaps use the same short-lived collection.
 * Required readers must distinguish an unavailable feed from a successful
 * empty publication list: an upstream failure is not evidence of closure. */
export async function getLivePositions(options: { required?: boolean } = {}): Promise<LivePosition[]> {
  try {
    // One cache key/policy for every reader. Never keep the old hourly
    // sitemap snapshot while independently fetching each detail uncached.
    const response = await fetch(FEED_URL, { next: { revalidate: 60 } })
    if (!response.ok) throw new Error('Published positions temporarily unavailable')
    const body = (await response.json()) as { positions?: FeedPosition[] }
    if (!Array.isArray(body?.positions)) throw new Error('Published positions temporarily unavailable')
    return body.positions
      .filter((p) => p && Number.isSafeInteger(p.id) && p.id > 0 && typeof p.title === 'string' && p.title && new Date(p.validThrough) > new Date())
      .map(parseFeedPosition)
  } catch {
    if (options.required) throw new Error('Published positions temporarily unavailable')
    return []
  }
}

export async function getLivePositionBySlug(slug: string): Promise<LivePosition | null> {
  const id = Number(slug.split('-')[0])
  if (!Number.isSafeInteger(id)) return null
  return (await getLivePositions({ required: true })).find((p) => p.id === id) ?? null
}

/** The site locales that have a real version (original or confirmed), in site order. */
export function positionLocales(position: Pick<LivePosition, 'versions'>): Locale[] {
  return LOCALES.filter((locale) => position.versions[locale])
}

/** Where the original text lives: its own locale page, or English when the
 * original is in a language the site does not offer. */
export function positionSourcePageLocale(position: Pick<LivePosition, 'sourceLocale'>): Locale {
  return isLocale(position.sourceLocale) ? position.sourceLocale : 'en'
}

export function livePositionPath(position: Pick<LivePosition, 'slug'>, locale: Locale = 'en'): string {
  return localizedPath(locale, `/positions/open/${position.slug}`)
}

const LANGUAGE_NAMES: Record<Locale, Record<string, string>> = {
  en: { en: 'English', cs: 'Czech', de: 'German', pl: 'Polish' },
  cs: { en: 'angličtině', cs: 'češtině', de: 'němčině', pl: 'polštině' },
  de: { en: 'Englisch', cs: 'Tschechisch', de: 'Deutsch', pl: 'Polnisch' },
  pl: { en: 'angielskim', cs: 'czeskim', de: 'niemieckim', pl: 'polskim' },
}

/** "Listing in Czech", in the page language; null when the page shows its own language. */
export function sourceLanguageLabel(pageLocale: Locale, sourceLocale: string): string | null {
  if (pageLocale === sourceLocale) return null
  const name = LANGUAGE_NAMES[pageLocale][sourceLocale]
  if (pageLocale === 'en') return name ? `Listing in ${name}` : 'Listing in the original language'
  if (pageLocale === 'cs') return name ? `Inzerát v ${name}` : 'Inzerát v původním jazyce'
  if (pageLocale === 'de') return name ? `Anzeige auf ${name}` : 'Anzeige in der Originalsprache'
  return name ? `Ogłoszenie w języku ${name}` : 'Ogłoszenie w języku oryginału'
}

export interface PositionVersion extends LivePositionText {
  /** Language of the text shown. */
  locale: string
  /** The page shows a real version in its own language. */
  available: boolean
  /** A confirmed translation, not the original. */
  translated: boolean
  isSource: boolean
  /** Shown above the text when the page falls back to the original. */
  label: string | null
}

export function positionVersion(position: LivePosition, locale: Locale): PositionVersion {
  const own = position.versions[locale]
  if (own) {
    const isSource = position.sourceLocale === locale
    return { ...own, locale, available: true, translated: !isSource, isSource, label: null }
  }
  return { title: position.title, description: position.description, locale: position.sourceLocale, available: false, translated: false, isSource: true, label: sourceLanguageLabel(locale, position.sourceLocale) }
}

/** Canonical, hreflang and robots of one locale's detail page. A real
 * version is self-canonical and lists every real version; a page without
 * one points to the original and carries no hreflang (a non-canonical page
 * must not author a cluster). */
export function livePositionSeo(position: LivePosition, locale: Locale): { canonical: string; languages?: Record<string, string>; indexable: boolean } {
  const real = positionLocales(position)
  if (!real.includes(locale)) return { canonical: absoluteUrl(positionSourcePageLocale(position), `/positions/open/${position.slug}`), indexable: false }
  const languages: Record<string, string> = Object.fromEntries(real.map((l) => [l, absoluteUrl(l, `/positions/open/${position.slug}`)]))
  languages['x-default'] = languages.en ?? absoluteUrl(positionSourcePageLocale(position), `/positions/open/${position.slug}`)
  return { canonical: absoluteUrl(locale, `/positions/open/${position.slug}`), languages, indexable: true }
}

/** Google JobPosting for a real, open position in the page language only:
 * the true place of work and the publication end. A recruiter posting names
 * B Solution unless the employer agreed to be named. null when the page has
 * no real version in its language — a Czech text never goes out as a German
 * JobPosting. */
export function jobPostingJsonLd(position: LivePosition, locale: Locale = positionSourcePageLocale(position)) {
  const version = position.versions[locale]
  if (!version) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: version.title,
    description: version.description.split('\n').filter(Boolean).map((line) => `<p>${line.replace(/[<>&]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;' })[c] ?? c)}</p>`).join(''),
    datePosted: (position.postedAt ?? new Date().toISOString()).slice(0, 10),
    validThrough: position.validThrough,
    hiringOrganization: position.employer
      ? { '@type': 'Organization', name: position.employer }
      : { '@type': 'Organization', name: 'B Solution', sameAs: SITE_URL },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: position.city, addressCountry: position.country } },
    identifier: { '@type': 'PropertyValue', name: 'B Solution', value: String(position.id) },
    directApply: false,
    url: absoluteUrl(locale, `/positions/open/${position.slug}`),
  }
}
