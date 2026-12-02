import { contentDateMetadata } from '@/lib/content-dates'
import type { Metadata } from 'next'
import { mandateSearchDescription } from '@/lib/mandate-discovery'
import { notFound } from 'next/navigation'
import AboutPage from '@/app/about/page'
import ClientsPage from '@/app/clients/page'
import CandidatesPage from '@/app/candidates/page'
import ContactPage from '@/app/contact/page'
import PositionsPage from '@/app/positions/page'
import PrivacyPage from '@/app/privacy/page'
import CookiesPage from '@/app/cookies/page'
import { ServicesOverview } from '@/app/services/page'
import { JobDetailClient } from '@/app/positions/[slug]/job-detail-client'
import { getAllJobs, getJobBySlug } from '@/lib/jobs-data'
import { AuthorityPage } from '@/components/authority-page'
import { ProductionAuthorityPage } from '@/components/production-authority-page'
import { AuthorityHub } from '@/components/authority-hub'
import { authoritySections, getEntitiesForSection, getEntity } from '@/lib/content'
import { absoluteUrl, buildAlternates, LOCALES, SITE_URL, type Locale } from '@/lib/i18n/config'
import { legalJobsMetadata, legalJobsPage } from '@/lib/legal-jobs-route'
import { AvailableLawyersListing } from '@/components/available-lawyers'
import { availableLawyersMetadata } from '@/lib/available-lawyers'
import { hubRouteMetadata, staticRouteMetadata } from '@/lib/i18n/route-metadata'
import { authorityHubKinds, isLocalizedLegalRoute, localizedStaticPages } from '@/lib/routes'
import {
  buildProductionAuthorityMetadata,
  getAuthorityEvidenceViewModel,
  getProductionAuthorityViewModel,
} from '@/lib/authority-pages'

const staticPages = { about: AboutPage, clients: ClientsPage, candidates: CandidatesPage, contact: ContactPage } as const
const legalPages = { privacy: PrivacyPage, cookies: CookiesPage } as const
const ogLocales: Record<Locale, string> = { en: 'en_GB', cs: 'cs_CZ', de: 'de_DE', pl: 'pl_PL' }

// Every branch below that falls through to `notFound()` must declare this
// explicitly — an empty `{}` doesn't override the root layout's global
// `robots: { index: true }`, so a genuinely 404'd path rendered indexable
// (2026-08-22 Ahrefs audit).
const NOT_FOUND_METADATA: Metadata = { robots: { index: false, follow: true } }

// A de/pl positions page has no genuine translated content (jobsData has no
// de/pl fields) and its own canonical points at the en/cs original, so it
// must not also declare hreflang annotations on itself — a page whose
// canonical points elsewhere is not the page hreflang should be authored on.
// Emitting `languages` there anyway is exactly what Ahrefs' "Hreflang to
// non-canonical" check flags (2026-08-22 Ahrefs audit: 18 occurrences, every
// /de and /pl positions listing and detail page).
function positionAlternates(locale: Locale, path: string) {
  const canonicalLocale = locale === 'cs' ? 'cs' : 'en'
  const canonical = absoluteUrl(canonicalLocale, path)
  if (locale !== canonicalLocale) return { canonical }
  return {
    canonical,
    languages: {
      en: absoluteUrl('en', path),
      cs: absoluteUrl('cs', path),
      'x-default': absoluteUrl('en', path),
    },
  }
}

function parseSegments(segments: string[]) {
  const first = segments[0]
  const locale: Locale = LOCALES.includes(first as Locale) ? first as Locale : 'en'
  return { locale, path: locale === 'en' ? segments : segments.slice(1) }
}

function socialMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = absoluteUrl(locale, path)
  return {
    title: title.includes('B Solution') ? { absolute: title } : title, description, alternates: buildAlternates(locale, path), ...contentDateMetadata(url),
    openGraph: { title, description, url, siteName: 'B Solution', type: 'website', locale: ogLocales[locale], images: [{ url: `${SITE_URL}/images/og-image.jpg`, width: 1200, height: 630, alt: `${title} — B Solution` }] },
    twitter: { card: 'summary_large_image', title, description, images: [`${SITE_URL}/images/og-image.jpg`] },
  }
}

export async function generateMetadata({ params }: { params: Promise<{ segments: string[] }> }): Promise<Metadata> {
  const { locale, path } = parseSegments((await params).segments)
  if (locale !== 'en' && path[0] === 'legal-jobs' && path.length <= 2) return legalJobsMetadata(locale, path[1] ?? null)
  if (locale !== 'en' && path.length === 1 && path[0] === 'available-lawyers') return availableLawyersMetadata(locale)
  if (path.length === 1 && path[0] in authorityHubKinds) {
    const copy = hubRouteMetadata[locale][path[0]]
    return socialMetadata(locale, `/${path[0]}`, copy.title, copy.description)
  }
  if (path.length === 1 && path[0] in staticPages) {
    const copy = staticRouteMetadata[locale][path[0]]
    return socialMetadata(locale, `/${path[0]}`, copy.title, copy.description)
  }
  if (path.length === 1 && path[0] === 'positions') {
    const copy = staticRouteMetadata[locale].positions
    const metadata = socialMetadata(locale, '/positions', copy.title, copy.description)
    metadata.alternates = positionAlternates(locale, '/positions')
    if (locale === 'de' || locale === 'pl') metadata.robots = { index: false, follow: true }
    return metadata
  }
  if (path.length === 1 && path[0] in legalPages && isLocalizedLegalRoute(`/${path[0]}`, locale)) {
    const title = path[0] === 'privacy'
      ? (locale === 'cs' ? 'Ochrana osobních údajů' : 'Privacy Policy')
      : (locale === 'cs' ? 'Zásady používání cookies' : 'Cookie Policy')
    const description = path[0] === 'privacy'
      ? (locale === 'cs' ? 'Zásady ochrany osobních údajů B Solution: jaké údaje shromažďujeme, k jakému účelu je používáme, jak dlouho je uchováváme a jak je chráníme.' : 'Learn how B Solution collects, uses, and protects personal data.')
      : (locale === 'cs' ? 'Zásady používání cookies na webu B Solution: jaké cookies a podobné technologie web používá, k čemu slouží a jak dlouho se uchovávají.' : 'Learn how B Solution uses cookies and similar technologies.')
    const metadata = socialMetadata(locale, `/${path[0]}`, title, description)
    metadata.alternates = {
      canonical: absoluteUrl(locale, `/${path[0]}`),
      languages: {
        en: absoluteUrl('en', `/${path[0]}`),
        cs: absoluteUrl('cs', `/${path[0]}`),
        'x-default': absoluteUrl('en', `/${path[0]}`),
      },
    }
    return metadata
  }
  if (path.length === 2 && path[0] === 'positions') {
    const job = getJobBySlug(path[1])
    if (!job) return NOT_FOUND_METADATA
    const title = locale === 'cs' ? job.titleCs : job.title
    const description = mandateSearchDescription(job, locale)
    const jobPath = `/positions/${job.slug}`
    const metadata = socialMetadata(locale, jobPath, `${title} - ${locale === 'cs' ? job.locationCs : job.location}`, description)
    metadata.alternates = positionAlternates(locale, jobPath)
    if (locale === 'de' || locale === 'pl') metadata.robots = { index: false, follow: true }
    return metadata
  }
  if (path.length !== 2) return NOT_FOUND_METADATA
  if (path[0] === 'services' && path[1] === 'legal-executive-search') {
    return buildProductionAuthorityMetadata(locale)
  }
  const entity = getEntity(path[0], path[1])
  if (!entity) return NOT_FOUND_METADATA
  const copy = entity.content[locale]
  return socialMetadata(locale, entity.basePath, copy.metaTitle ?? copy.title, copy.metaDescription ?? copy.summary)
}

export function generateStaticParams() {
  const details = LOCALES.flatMap((locale) => authoritySections.flatMap((section) => getEntitiesForSection(section).map((entity) => ({ segments: [...(locale === 'en' ? [] : [locale]), section, entity.slug] }))))
  const hubs = LOCALES.flatMap((locale) => Object.keys(authorityHubKinds)
    .filter((section) => !(locale === 'en' && section === 'services'))
    .map((section) => ({ segments: [...(locale === 'en' ? [] : [locale]), section] })))
  const localizedStatic = LOCALES.filter((locale) => locale !== 'en').flatMap((locale) => [
    ...localizedStaticPages.map((page) => ({ segments: [locale, page.slice(1)] })),
    { segments: [locale, 'positions'] },
    { segments: [locale, 'available-lawyers'] },
  ])
  const localizedLegal = [{ segments: ['cs', 'privacy'] }, { segments: ['cs', 'cookies'] }]
  const localizedJobs = LOCALES.filter((locale) => locale !== 'en').flatMap((locale) =>
    getAllJobs().map((job) => ({ segments: [locale, 'positions', job.slug] }))
  )
  return [...details, ...hubs, ...localizedStatic, ...localizedLegal, ...localizedJobs]
}

export default async function Page({ params }: { params: Promise<{ segments: string[] }> }) {
  const { locale, path } = parseSegments((await params).segments)
  // External legal positions (M13.3); English lives in app/legal-jobs.
  if (locale !== 'en' && path[0] === 'legal-jobs' && path.length <= 2) {
    const page = await legalJobsPage(locale, path[1] ?? null)
    if (page) return page
    notFound()
  }
  // Anonymous profiles (pilot 2026-11-03); English lives in app/available-lawyers.
  if (locale !== 'en' && path.length === 1 && path[0] === 'available-lawyers') return <AvailableLawyersListing locale={locale} />
  if (path.length === 1 && path[0] in staticPages) {
    const StaticPage = staticPages[path[0] as keyof typeof staticPages]
    return <StaticPage />
  }
  if (path.length === 1 && path[0] === 'positions') return <PositionsPage />
  if (path.length === 1 && path[0] in legalPages && isLocalizedLegalRoute(`/${path[0]}`, locale)) {
    const LegalPage = legalPages[path[0] as keyof typeof legalPages]
    return <LegalPage />
  }
  if (path.length === 1 && path[0] in authorityHubKinds) {
    const section = path[0]
    return <AuthorityHub locale={locale} kind={authorityHubKinds[section as keyof typeof authorityHubKinds]} path={`/${section}`} entities={getEntitiesForSection(section)} supplement={section === 'services' && (locale === 'en' || locale === 'cs') ? <ServicesOverview /> : undefined} />
  }
  if (path.length === 2 && path[0] === 'positions') {
    const job = getJobBySlug(path[1])
    if (job) return <JobDetailClient job={job} />
  }
  if (path.length === 2) {
    if (path[0] === 'services' && path[1] === 'legal-executive-search') {
      return (
        <ProductionAuthorityPage
          viewModel={getProductionAuthorityViewModel(locale)}
          evidence={getAuthorityEvidenceViewModel(locale)}
        />
      )
    }
    const entity = getEntity(path[0], path[1])
    if (entity) return <AuthorityPage entity={entity} locale={locale} section={path[0]} />
  }
  notFound()
}

// Calendar-approved text is evaluated again after this bounded cache interval.
export const revalidate = 60
