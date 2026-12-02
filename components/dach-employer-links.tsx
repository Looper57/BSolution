import Link from 'next/link'
import { dachCopy, dachHref, dachSlugs, type DachLocale, type DachSlug } from '@/lib/dach-employers'

export function DachEmployerLinks({ locale = 'en', current }: { locale?: DachLocale; current?: DachSlug }) {
  return <section className="bg-cream px-6 py-16 lg:px-16" aria-labelledby="dach-markets-heading">
    <div className="mx-auto max-w-[1280px]">
      <h2 id="dach-markets-heading" className="max-w-3xl font-serif text-3xl text-navy">{locale === 'de' ? 'Juristische Positionen in Deutschland und Österreich besetzen' : 'Legal recruitment for employers in Germany and Austria'}</h2>
      <p className="mt-5 max-w-3xl leading-relaxed text-gray-600">{locale === 'de' ? 'Wählen Sie Ihr Land und den Bedarf Ihres Unternehmens oder Ihrer Kanzlei. Jede Seite führt zu einem passenden Suchprofil und einer direkten Anfrage.' : 'Choose the country and hiring need for your business or law firm. Each guide leads to a role-specific brief and a direct employer enquiry.'}</p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">{dachSlugs.filter(slug => slug !== current).map(slug => <Link key={slug} href={dachHref(slug, locale)} className="border-t border-gold py-5 text-lg font-medium text-navy underline decoration-navy/30 underline-offset-4 hover:text-gold">{dachCopy[slug][locale].h1} →</Link>)}</div>
    </div>
  </section>
}
