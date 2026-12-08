import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SITE_URL, type Locale } from '@/lib/i18n/config'
import { getLivePositionBySlug, jobPostingJsonLd, livePositionSeo, positionVersion } from '@/lib/live-positions'
import { OpenPositionDetail } from '@/app/positions/open/[slug]/open-position-detail'

const ogLocales: Record<Locale, string> = { en: 'en_GB', cs: 'cs_CZ', de: 'de_DE', pl: 'pl_PL' }

/** Metadata of /[locale]/positions/open/[slug]: a real version in the page
 * language is self-canonical with hreflang among the real versions; the
 * original shown under a language label is noindex with a canonical to
 * the original's page and no hreflang. */
export async function livePositionMetadata(locale: Locale, slug: string): Promise<Metadata> {
  const position = await getLivePositionBySlug(slug)
  if (!position) return { title: 'Position Not Found', robots: { index: false, follow: true }, alternates: {} }
  const version = positionVersion(position, locale)
  const seo = livePositionSeo(position, locale)
  const place = [position.city, position.country].filter(Boolean).join(', ')
  const description = version.description.replace(/\s+/g, ' ').slice(0, 155)
  return {
    title: `${version.title} – ${place}`.slice(0, 60),
    description,
    alternates: seo.languages ? { canonical: seo.canonical, languages: seo.languages } : { canonical: seo.canonical },
    ...(seo.indexable ? {} : { robots: { index: false, follow: true } }),
    openGraph: { title: version.title, description, url: seo.canonical, siteName: 'B Solution', type: 'website', locale: ogLocales[locale], images: [{ url: `${SITE_URL}/images/og-image.jpg`, width: 1200, height: 630, alt: version.title }] },
  }
}

/** A position published for bsolution.eu in the LawBridge console. Gone
 * from a successful feed (closed/paused), or expired, means 404. An
 * unavailable feed throws instead of claiming that the position is gone.
 * JobPosting only from the version in the page language. */
export async function LivePositionPage({ locale, slug }: { locale: Locale; slug: string }) {
  const position = await getLivePositionBySlug(slug)
  if (!position) notFound()
  const jobPosting = jobPostingJsonLd(position, locale)
  return (
    <>
      {jobPosting ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPosting).replace(/</g, '\\u003c') }} /> : null}
      <OpenPositionDetail position={position} />
    </>
  )
}
