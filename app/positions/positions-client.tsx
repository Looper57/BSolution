"use client"

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { MapPin, Building2, ChevronRight, Filter } from 'lucide-react'
import { LanguageProvider, useLanguage } from '@/lib/language-context'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { PragueOpportunityTeaser } from '@/components/prague-opportunity'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { getAllJobs, type Job } from '@/lib/jobs-data'
import { localizedPath } from '@/lib/i18n/config'
import { positionDetailLocale } from '@/lib/routes'
import { livePositionPath, positionVersion, type LivePosition } from '@/lib/live-positions'
import { positionsCopy } from '@/lib/positions-copy'
import { jobCardText } from '@/lib/jobs-card-copy'

function PageHeader() {
  const { language: locale } = useLanguage()
  const copy = positionsCopy[locale]

  return (
    <section className="bg-navy pt-40 pb-20 lg:pt-48 lg:pb-28">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-20">
        <div className="max-w-3xl">
          <div className="w-16 h-px bg-gold mb-8" />
          <h1 className="text-white text-[clamp(2rem,5vw,3.5rem)] font-serif leading-[1.1]">
            {copy.heroTitle}
          </h1>
          <p className="mt-8 text-xl text-white/50 leading-relaxed">
            {copy.heroBody}
          </p>
        </div>
      </div>
    </section>
  )
}

function PositionCard({ job, featured = false }: { job: Job; featured?: boolean }) {
  const { language: locale } = useLanguage()
  const copy = positionsCopy[locale]
  const { title, location, industry, shortDescription: description } = jobCardText(job, locale)

  if (featured) {
    return (
      <Link href={localizedPath(positionDetailLocale(locale), `/positions/${job.slug}`)} className="block bg-navy p-8 lg:p-10 group hover:bg-navy-light transition-colors">
        <div className="flex items-center justify-between gap-4 mb-6">
          <span className="text-gold text-[10px] font-semibold tracking-[0.2em] uppercase">
            {job.type === 'inhouse'
              ? copy.corporate
              : copy.lawFirm
            }
          </span>
          <span className="text-white/30 text-[10px] tracking-wider uppercase">{job.level}</span>
        </div>
        <h4 className="font-serif text-xl lg:text-2xl font-normal text-white group-hover:text-gold transition-colors">
          {title}
        </h4>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-white/40">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            {location}
          </span>
          <span className="text-gold/70">
            {industry}
          </span>
        </div>
        <p className="mt-6 text-white/50 text-[15px] leading-relaxed line-clamp-3">
          {description}
        </p>
        <div className="mt-8 inline-flex items-center text-gold text-[11px] font-semibold uppercase tracking-[0.12em] group-hover:text-gold-light transition-colors">
          {copy.viewDetails}
          <ChevronRight className="ml-1 h-4 w-4" />
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={localizedPath(positionDetailLocale(locale), `/positions/${job.slug}`)}
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-7 hover:bg-cream/50 transition-colors px-6 -mx-6 group"
    >
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <span className={cn(
            "text-[10px] font-semibold tracking-[0.15em] uppercase",
            job.type === 'inhouse' ? "text-gold" : "text-navy"
          )}>
            {job.type === 'inhouse'
              ? copy.corporate
              : copy.lawFirm
            }
          </span>
          <span className="text-charcoal/20">|</span>
          <span className="text-charcoal/40 text-[10px] tracking-wider uppercase">{job.level}</span>
          <span className="text-charcoal/20">|</span>
          <span className="text-charcoal/40 text-[10px] tracking-wider uppercase">{industry}</span>
        </div>
        <h4 className="font-serif text-lg font-normal text-navy group-hover:text-gold transition-colors">
          {title}
        </h4>
        <div className="mt-1.5 flex items-center gap-1.5 text-sm text-charcoal/50">
          <MapPin className="h-3.5 w-3.5" />
          {location}
        </div>
      </div>
      <div className="shrink-0 flex items-center text-gold text-[11px] font-semibold uppercase tracking-[0.12em]">
        {copy.viewDetails}
        <ChevronRight className="ml-1 h-4 w-4" />
      </div>
    </Link>
  )
}

function PositionsListSection() {
  const { language: locale } = useLanguage()
  const copy = positionsCopy[locale]
  const [typeFilter, setTypeFilter] = useState<'all' | 'lawfirm' | 'inhouse'>('all')
  const [locationFilter, setLocationFilter] = useState<string>('all')

  const allJobs = getAllJobs()

  // Get unique locations for the filter
  const locations = useMemo(() => {
    const locs = new Set<string>()
    allJobs.forEach(job => {
      locs.add(job.location)
    })
    return Array.from(locs).sort()
  }, [allJobs])
  const locationLabel = (loc: string) => {
    const job = allJobs.find((j) => j.location === loc)
    return job ? jobCardText(job, locale).location : loc
  }

  const filteredJobs = useMemo(() => {
    return allJobs.filter(job => {
      const matchesType = typeFilter === 'all' || job.type === typeFilter
      const matchesLocation = locationFilter === 'all' || job.location === locationFilter
      return matchesType && matchesLocation
    })
  }, [allJobs, typeFilter, locationFilter])

  const featuredJobs = filteredJobs.filter(j => j.featured)
  const regularJobs = filteredJobs.filter(j => !j.featured)

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-20">
        {/* Filters */}
        <div className="mb-16 lg:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <Filter className="h-4 w-4 text-charcoal/40" />
            <span className="text-[11px] font-semibold text-charcoal/50 uppercase tracking-[0.15em]">
              {copy.filterHeading}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Type Filter */}
            <div>
              <label className="text-[10px] font-medium text-charcoal/40 uppercase tracking-[0.12em] mb-3 block">
                {copy.type}
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setTypeFilter('all')}
                  className={cn(
                    "px-5 py-2.5 text-[11px] font-medium transition-all border",
                    typeFilter === 'all'
                      ? "bg-navy text-white border-navy"
                      : "bg-white text-charcoal/60 border-gray-200 hover:border-navy hover:text-navy"
                  )}
                >
                  {copy.allTypes}
                </button>
                <button
                  onClick={() => setTypeFilter('inhouse')}
                  className={cn(
                    "px-5 py-2.5 text-[11px] font-medium transition-all border",
                    typeFilter === 'inhouse'
                      ? "bg-navy text-white border-navy"
                      : "bg-white text-charcoal/60 border-gray-200 hover:border-navy hover:text-navy"
                  )}
                >
                  {copy.corporateInHouse}
                </button>
                <button
                  onClick={() => setTypeFilter('lawfirm')}
                  className={cn(
                    "px-5 py-2.5 text-[11px] font-medium transition-all border",
                    typeFilter === 'lawfirm'
                      ? "bg-navy text-white border-navy"
                      : "bg-white text-charcoal/60 border-gray-200 hover:border-navy hover:text-navy"
                  )}
                >
                  {copy.lawFirm}
                </button>
              </div>
            </div>

            {/* Location Filter */}
            <div>
              <label className="text-[10px] font-medium text-charcoal/40 uppercase tracking-[0.12em] mb-3 block">
                {copy.location}
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setLocationFilter('all')}
                  className={cn(
                    "px-5 py-2.5 text-[11px] font-medium transition-all border",
                    locationFilter === 'all'
                      ? "bg-navy text-white border-navy"
                      : "bg-white text-charcoal/60 border-gray-200 hover:border-navy hover:text-navy"
                  )}
                >
                  {copy.allLocations}
                </button>
                {locations.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => setLocationFilter(loc)}
                    className={cn(
                      "px-5 py-2.5 text-[11px] font-medium transition-all border",
                      locationFilter === loc
                        ? "bg-navy text-white border-navy"
                        : "bg-white text-charcoal/60 border-gray-200 hover:border-navy hover:text-navy"
                    )}
                  >
                    {locationLabel(loc)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-10 text-[12px] text-charcoal/50">
          {copy.showing(filteredJobs.length)}
        </div>

        {/* Featured Positions */}
        {featuredJobs.length > 0 && (
          <div className="mb-20">
            <h3 className="text-[10px] font-semibold text-charcoal/40 uppercase tracking-[0.2em] mb-8">
              {copy.examplesTitle}
            </h3>
            <div className="grid lg:grid-cols-3 gap-px bg-gray-200">
              {featuredJobs.map((job) => (
                <PositionCard key={job.id} job={job} featured />
              ))}
            </div>
          </div>
        )}

        {/* Regular Positions */}
        {regularJobs.length > 0 && (
          <div>
            <h3 className="text-[10px] font-semibold text-charcoal/40 uppercase tracking-[0.2em] mb-8">
              {copy.moreExamples}
            </h3>
            <div className="divide-y divide-gray-100 border-t border-b border-gray-100">
              {regularJobs.map((job) => (
                <PositionCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        )}

        {/* No results */}
        {filteredJobs.length === 0 && (
          <div className="text-center py-20 bg-cream/50">
            <p className="text-charcoal/50 text-lg mb-6">
              {copy.noResults}
            </p>
            <p className="text-charcoal/40 text-sm mb-8">
              {copy.noResultsHint}
            </p>
            <Button
              variant="outline"
              className="border-navy text-navy hover:bg-navy hover:text-white"
              onClick={() => {
                setTypeFilter('all')
                setLocationFilter('all')
              }}
            >
              {copy.clearFilters}
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}

function ConfidentialSection() {
  const { language: locale } = useLanguage()
  const copy = positionsCopy[locale]

  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-20">
        <div className="bg-navy px-6 py-12 sm:p-12 lg:p-20 text-center">
          <Building2 className="h-10 w-10 text-gold mx-auto" />
          <h2 className="mt-8 text-white text-2xl lg:text-3xl font-serif">
            {copy.confidentialTitle}
          </h2>
          <p className="mt-6 text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
            {copy.confidentialBody}
          </p>
          <div className="mt-10">
            <Button
              asChild
              size="lg"
              className="bg-gold hover:bg-gold-dark text-navy font-semibold h-auto min-h-14 max-w-full whitespace-normal px-6 py-3 sm:px-12"
            >
              <Link href={localizedPath(locale, '/contact')}>
                {copy.confidentialCta}
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <p className="mt-8">
            {/* M13.3: external positions from employers' own job boards. */}
            <Link href={localizedPath(locale, '/legal-jobs')} className="text-gold underline-offset-4 hover:underline">
              {copy.legalJobsLink}
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}

/** Positions published for bsolution.eu in the LawBridge console (M4):
 * the page language's confirmed version, otherwise the original with a
 * label naming its language; each card links to this locale's own page. */
function OpenPositionsSection({ positions }: { positions: LivePosition[] }) {
  const { language: locale } = useLanguage()
  const copy = positionsCopy[locale]
  if (positions.length === 0) return null
  return (
    <section className="bg-white py-16 lg:py-20" data-testid="open-positions">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-20">
        <h2 className="text-navy text-2xl lg:text-3xl font-serif">{copy.openTitle}</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {positions.map((position) => {
            const version = positionVersion(position, locale)
            return (
              <li key={position.id} className="min-w-0 border border-navy/10 p-6">
                <Link href={livePositionPath(position, locale)} className="block">
                  {version.label ? <span data-testid="source-language-label" className="mb-3 inline-block bg-cream px-2 py-1 text-xs font-medium text-navy/70">{version.label}</span> : null}
                  <h3 lang={version.locale} className="text-navy text-xl font-serif break-words">{version.title}</h3>
                  <p className="mt-2 flex items-center gap-2 text-navy/60 text-sm"><MapPin className="h-4 w-4 shrink-0" />{[position.city, position.country].filter(Boolean).join(', ')}</p>
                  <p lang={version.locale} className="mt-3 text-navy/70 text-sm line-clamp-3 break-words">{version.description}</p>
                  <span className="mt-4 inline-flex items-center text-gold text-sm">{copy.viewPosition}<ChevronRight className="ml-1 h-4 w-4" /></span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function PositionsPage({ livePositions }: { livePositions: LivePosition[] }) {
  const { language } = useLanguage()
  return (
    <>
      <Header />
      <main>
        <PageHeader />
        <PragueOpportunityTeaser locale={language} />
        <OpenPositionsSection positions={livePositions} />
        <PositionsListSection />
        <ConfidentialSection />
      </main>
      <Footer />
    </>
  )
}

export function PositionsPageContent({ livePositions = [] }: { livePositions?: LivePosition[] }) {
  return (
    <LanguageProvider>
      <PositionsPage livePositions={livePositions} />
    </LanguageProvider>
  )
}
