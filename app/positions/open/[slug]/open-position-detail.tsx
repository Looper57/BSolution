"use client"

import Link from 'next/link'
import { MapPin, CalendarClock, ChevronRight } from 'lucide-react'
import { LanguageProvider, useLanguage } from '@/lib/language-context'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { LOCALE_META, localizedPath } from '@/lib/i18n/config'
import { livePositionPath, positionLocales, positionVersion, type LivePosition } from '@/lib/live-positions'
import { positionsCopy } from '@/lib/positions-copy'
import { APPLICATIONS_ENABLED } from '@/lib/candidate-consent'
import { ApplyForm } from './apply-form'

function Detail({ position }: { position: LivePosition }) {
  const { language: locale } = useLanguage()
  const copy = positionsCopy[locale]
  const version = positionVersion(position, locale)
  const others = positionLocales(position).filter((l) => l !== locale)
  const place = [position.city, position.country].filter(Boolean).join(', ')
  const until = new Date(position.validThrough).toLocaleDateString(copy.dateLocale)
  return (
    <>
      <Header />
      <main className="bg-cream">
        <section className="max-w-[960px] mx-auto px-6 sm:px-8 py-24 lg:py-32">
          <Link href={localizedPath(locale, '/positions')} className="text-sm text-gold">← {copy.allPositions}</Link>
          {version.label ? <p data-testid="source-language-label" className="mt-6 inline-block bg-white px-3 py-1 text-sm font-medium text-navy/70">{version.label}</p> : null}
          <h1 lang={version.locale} className="mt-6 text-3xl lg:text-4xl font-serif text-navy break-words">{version.title}</h1>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-navy/60 text-sm">
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 shrink-0" />{place}</span>
            <span className="flex items-center gap-2"><CalendarClock className="h-4 w-4 shrink-0" />{copy.openUntil(until)}</span>
          </div>
          <p className="mt-2 text-navy/50 text-sm">{position.employer || copy.employerConfidential}</p>
          <div lang={version.locale} className="mt-10 space-y-4 text-navy/80 leading-relaxed break-words">
            {version.description.split('\n').filter(Boolean).map((paragraph, i) => <p key={i}>{paragraph}</p>)}
          </div>
          {APPLICATIONS_ENABLED ? <ApplyForm jobId={position.id} locale={locale} /> : null}
          <div className="mt-12">
            <Button asChild size="lg" className="bg-gold hover:bg-gold-dark text-navy font-semibold h-auto min-h-14 px-6 sm:px-10 py-3 whitespace-normal text-left">
              <Link href={localizedPath(locale, '/contact')}>
                {copy.interest}
                <ChevronRight className="ml-2 h-4 w-4 shrink-0" />
              </Link>
            </Button>
          </div>
          {others.length > 0 ? (
            <nav aria-label={copy.otherVersions} className="mt-12 text-sm text-navy/60" data-testid="other-versions">
              <span>{copy.otherVersions}: </span>
              {others.map((l, i) => (
                <span key={l}>
                  {i > 0 ? ' · ' : null}
                  <Link href={livePositionPath(position, l)} hrefLang={l} lang={l} className="text-gold underline-offset-4 hover:underline">{LOCALE_META[l].label}</Link>
                </span>
              ))}
            </nav>
          ) : null}
        </section>
      </main>
      <Footer />
    </>
  )
}

export function OpenPositionDetail({ position }: { position: LivePosition }) {
  return (
    <LanguageProvider>
      <Detail position={position} />
    </LanguageProvider>
  )
}
