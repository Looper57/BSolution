import type { Locale } from '@/lib/i18n/config'
import type { LegalJob } from '@/lib/legal-jobs'

function shorten(value: string, budget: number): string {
  if (value.length <= budget) return value
  const prefix = value.slice(0, Math.max(1, budget - 1))
  const boundary = prefix.lastIndexOf(' ')
  return `${boundary >= budget * 0.6 ? prefix.slice(0, boundary) : prefix}…`
}
const normalized = (value: string | null) => (value ?? '').trim().toLowerCase()

// Keep the full employer-supplied title in the visible advert. Search titles
// identify the actual language and, when needed, a real differentiating fact.
// Never invent an employer or append a database identifier just for uniqueness.
function formatTitle(job: LegalJob, locale: Locale, qualifier = ''): string {
  const prefix = { en: '', cs: 'Pozice: ', de: 'Stelle: ', pl: 'Oferta: ' }[locale]
  const suffix = qualifier ? ` · ${shorten(qualifier, 20)}` : ''
  const location = job.city ? ` – ${shorten(job.city, 15)}` : ''
  const context = shorten(`${suffix}${location}`, 52 - prefix.length - 12)
  return `${prefix}${shorten(job.title, 52 - prefix.length - context.length)}${context}`
}

export function legalJobSearchTitle(job: LegalJob, locale: Locale, jobs: readonly LegalJob[]): string {
  const base = formatTitle(job, locale)
  const peers = jobs.filter(other => other.id !== job.id && formatTitle(other, locale) === base)
  const qualifier = peers.length === 0 ? ''
    : job.employer && peers.every(other => normalized(other.employer) !== normalized(job.employer)) ? job.employer
    : job.practiceAreas.find(area => peers.every(other => !other.practiceAreas.some(value => normalized(value) === normalized(area)))) ?? ''
  // 52 + root brand template (13) = 65. Distinguish even titles that
  // collide only after shortening, without using opaque identifiers.
  return formatTitle(job, locale, qualifier)
}
