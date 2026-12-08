import type { Job } from '@/lib/jobs-data'
import type { Locale } from '@/lib/i18n/config'

export interface JobCardText {
  title: string
  location: string
  industry: string
  shortDescription: string
}

/** German and Polish card text of the example mandates on the Positions
 * listing (owner, 2026-12-07). The example detail pages keep their English
 * and Czech versions only (lib/routes.ts positionContentLocales). */
const CARD_COPY: Record<'de' | 'pl', Record<string, JobCardText>> = {
  de: {
    'general-counsel-prague': { title: 'General Counsel', location: 'Prag', industry: 'Technologie', shortDescription: 'Führendes Technologieunternehmen sucht einen erfahrenen General Counsel zur Leitung der Rechtsfunktion in Mittel- und Osteuropa.' },
    'head-of-legal-cee-vienna': { title: 'Head of Legal – Region CEE', location: 'Wien', industry: 'Finanzdienstleistungen', shortDescription: 'Internationale Finanzdienstleistungsgruppe sucht eine erfahrene juristische Führungskraft für ihre Geschäfte in Mittel- und Osteuropa.' },
    'chief-legal-officer-dubai': { title: 'Chief Legal Officer', location: 'Dubai', industry: 'Immobilien', shortDescription: 'Bedeutende Immobilienentwicklungsgruppe in den VAE sucht einen Chief Legal Officer für ihre Geschäftsleitung.' },
    'partner-banking-finance-london': { title: 'Partner – Banking & Finance', location: 'London', industry: 'Internationale Kanzlei', shortDescription: 'Internationale Spitzenkanzlei sucht einen Partner für Banking & Finance mit starker mitnehmbarer Praxis.' },
    'deputy-general-counsel-prague': { title: 'Deputy General Counsel', location: 'Prag', industry: 'Industrie', shortDescription: 'Globales Industrieunternehmen sucht einen Deputy General Counsel, der den GC unterstützt und die europäische Rechtsabteilung leitet.' },
    'regional-legal-director-emea-munich': { title: 'Regional Legal Director – EMEA', location: 'München', industry: 'Technologie', shortDescription: 'US-Technologieunternehmen baut seine Präsenz in Europa aus und sucht einen Regional Legal Director für EMEA.' },
    'senior-legal-counsel-ma-warsaw': { title: 'Senior Legal Counsel – M&A', location: 'Warschau', industry: 'Private Equity', shortDescription: 'Führende Private-Equity-Gesellschaft sucht einen erfahrenen M&A-Juristen zur Begleitung ihrer Investitionen in Mittel- und Osteuropa.' },
    'partner-corporate-ma-budapest': { title: 'Partner – Corporate/M&A', location: 'Budapest', industry: 'Regionale Kanzlei', shortDescription: 'Führende regionale Kanzlei sucht einen Partner für Corporate/M&A zur Leitung ihrer ungarischen Praxis.' },
  },
  pl: {
    'general-counsel-prague': { title: 'General Counsel', location: 'Praga', industry: 'Technologie', shortDescription: 'Wiodąca firma technologiczna poszukuje doświadczonego General Counsel do kierowania funkcją prawną w Europie Środkowo-Wschodniej.' },
    'head-of-legal-cee-vienna': { title: 'Head of Legal – region CEE', location: 'Wiedeń', industry: 'Usługi finansowe', shortDescription: 'Międzynarodowa grupa finansowa poszukuje doświadczonego lidera prawnego do nadzoru nad działalnością w Europie Środkowo-Wschodniej.' },
    'chief-legal-officer-dubai': { title: 'Chief Legal Officer', location: 'Dubaj', industry: 'Nieruchomości', shortDescription: 'Duża grupa deweloperska w ZEA poszukuje Chief Legal Officer do zarządu.' },
    'partner-banking-finance-london': { title: 'Partner – bankowość i finanse', location: 'Londyn', industry: 'Kancelaria międzynarodowa', shortDescription: 'Czołowa międzynarodowa kancelaria poszukuje partnera ds. bankowości i finansów z własną, przenośną praktyką.' },
    'deputy-general-counsel-prague': { title: 'Deputy General Counsel', location: 'Praga', industry: 'Produkcja', shortDescription: 'Globalna firma produkcyjna poszukuje Deputy General Counsel, który wesprze GC i pokieruje europejskim działem prawnym.' },
    'regional-legal-director-emea-munich': { title: 'Regional Legal Director – EMEA', location: 'Monachium', industry: 'Technologie', shortDescription: 'Amerykańska firma technologiczna rozwijająca obecność w Europie poszukuje Regional Legal Director na region EMEA.' },
    'senior-legal-counsel-ma-warsaw': { title: 'Senior Legal Counsel – M&A', location: 'Warszawa', industry: 'Private equity', shortDescription: 'Wiodący fundusz private equity poszukuje doświadczonego prawnika M&A do obsługi inwestycji w Europie Środkowo-Wschodniej.' },
    'partner-corporate-ma-budapest': { title: 'Partner – prawo spółek/M&A', location: 'Budapeszt', industry: 'Kancelaria regionalna', shortDescription: 'Wiodąca kancelaria regionalna poszukuje partnera ds. prawa spółek i M&A do kierowania praktyką węgierską.' },
  },
}

/** Card text of an example mandate in a page locale. */
export function jobCardText(job: Job, locale: Locale): JobCardText {
  if (locale === 'cs') return { title: job.titleCs, location: job.locationCs, industry: job.industryCs, shortDescription: job.shortDescriptionCs }
  if (locale === 'de' || locale === 'pl') {
    const text = CARD_COPY[locale][job.slug]
    if (text) return text
  }
  return { title: job.title, location: job.location, industry: job.industry, shortDescription: job.shortDescription }
}

/** Every example mandate has native de/pl card text (unit-tested). */
export function missingCardCopy(jobs: readonly Job[]): string[] {
  return (['de', 'pl'] as const).flatMap((locale) => jobs.filter((job) => !CARD_COPY[locale][job.slug]).map((job) => `${locale}:${job.slug}`))
}
