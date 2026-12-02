import { jobsData, type Job } from '@/lib/jobs-data'
import type { Locale } from '@/lib/i18n/config'

export function mandateSearchDescription(job: Job, locale: Locale): string {
  const cs = locale === 'cs'
  const prefix = cs ? 'Ukázka mandátu: ' : 'Example mandate: '
  const suffix = cs
    ? '. Typ právní role a další příležitosti v přehledu pozic B Solution; tato ukázka není otevřená pozice.'
    : '. Explore this legal recruitment example and current opportunities with B Solution; this example is not open.'
  const role = `${cs ? job.titleCs : job.title} – ${cs ? job.locationCs : job.location}`
  const budget = 155 - prefix.length - suffix.length
  return prefix + (role.length <= budget ? role : role.slice(0, budget - 1).trimEnd() + '…') + suffix
}

export function relatedMandates(job: Job): Job[] {
  const group = jobsData.filter(item => item.type === job.type)
  const index = group.findIndex(item => item.slug === job.slug)
  if (index < 0) return []
  return Array.from({ length: Math.min(2, group.length - 1) }, (_, offset) => group[(index + offset + 1) % group.length])
}
