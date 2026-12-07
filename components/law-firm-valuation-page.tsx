import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { LawFirmValuationCalculator } from '@/components/law-firm-valuation-calculator'
import { LanguageProvider } from '@/lib/language-context'
import { absoluteUrl, localizedPath, type Locale } from '@/lib/i18n/config'
import { formatMoneyShort, lawFirmValuationPath, valuationSources, type ValuationSourceId } from '@/lib/law-firm-valuation'
import { valuationCopy, type Point } from '@/lib/law-firm-valuation-copy'
import { buildBreadcrumbSchema, buildFaqPageSchema, buildWebPageSchema, serializeJsonLd } from '@/lib/structured-data'

function SourceLinks({ ids }: { ids?: readonly ValuationSourceId[] }) {
  if (!ids?.length) return null
  return <> {ids.map((sourceId, index) => (
    <span key={sourceId}>{index > 0 ? ' · ' : '('}<a href={valuationSources[sourceId].url} rel="noopener" target="_blank" className="underline underline-offset-4 hover:text-gold">{valuationSources[sourceId].label}</a>{index === ids.length - 1 ? ')' : ''}</span>
  ))}</>
}

function PointList({ items }: { items: readonly Point[] }) {
  return <ul className="mt-6 space-y-4">{items.map(item => (
    <li key={item.title} className="border-l-2 border-gold/60 pl-4 leading-relaxed text-charcoal/80">
      <strong className="font-medium text-navy">{item.title}</strong> {item.text}<SourceLinks ids={item.sources} />
    </li>
  ))}</ul>
}

const sectionClass = 'px-6 py-16 lg:px-16 lg:py-20'
const innerClass = 'mx-auto max-w-[1100px]'
const h2Class = 'font-serif text-3xl leading-tight text-navy md:text-4xl'

export function LawFirmValuationPage({ locale }: { locale: Locale }) {
  const copy = valuationCopy[locale]
  const url = absoluteUrl(locale, lawFirmValuationPath)
  const money = (czkBase: number) => formatMoneyShort(czkBase * copy.scenarioScale, copy.currency, locale)
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      buildWebPageSchema({ name: copy.meta.title, description: copy.meta.description, url, locale }),
      buildBreadcrumbSchema(url, [
        { name: copy.breadcrumb.home, item: absoluteUrl(locale, '/') },
        { name: copy.breadcrumb.page, item: url },
      ]),
      buildFaqPageSchema(url, copy.faq.items.map(item => ({ question: item.question, answer: item.answer }))),
    ],
  }

  return (
    <LanguageProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <Header />
      <main id="main-content">
        <section className="bg-navy px-6 pb-16 pt-36 text-white lg:px-16 lg:pb-20 lg:pt-44">
          <div className={innerClass}>
            <nav aria-label={copy.breadcrumb.label} className="text-sm text-white/60">
              <ol className="flex flex-wrap gap-2">
                <li><Link href={localizedPath(locale, '/')} className="underline underline-offset-4 hover:text-gold">{copy.breadcrumb.home}</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{copy.breadcrumb.page}</li>
              </ol>
            </nav>
            <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-gold">{copy.eyebrow}</p>
            <h1 className="mt-4 max-w-4xl font-serif text-4xl leading-tight md:text-5xl">{copy.h1}</h1>
            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/90" data-testid="valuation-answer">{copy.answer}</p>
            <p className="mt-5 max-w-3xl leading-relaxed text-white/70">{copy.lead}</p>
          </div>
        </section>

        <section className={`bg-white ${sectionClass}`} aria-labelledby="valuation-calculator-title">
          <div className={innerClass}>
            <h2 id="valuation-calculator-title" className={h2Class}>{copy.calc.title}</h2>
            <p className="mt-4 max-w-3xl text-sm text-charcoal/70">{copy.calc.privacy}</p>
            <LawFirmValuationCalculator locale={locale} calc={copy.calc} risks={copy.risks} defaultCurrency={copy.currency} />
          </div>
        </section>

        <section className={`bg-cream ${sectionClass}`} aria-labelledby="valuation-why">
          <div className={innerClass}>
            <h2 id="valuation-why" className={h2Class}>{copy.why.title}</h2>
            <PointList items={copy.why.items} />
          </div>
        </section>

        <section className={`bg-white ${sectionClass}`} aria-labelledby="valuation-higher">
          <div className={innerClass}>
            <h2 id="valuation-higher" className={h2Class}>{copy.higher.title}</h2>
            <div className="mt-8 grid gap-10 md:grid-cols-2">
              <div>
                <h3 className="text-xl font-medium text-navy">{copy.higher.realTitle}</h3>
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-charcoal/80">{copy.higher.real.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <h3 className="text-xl font-medium text-navy">{copy.higher.unrealTitle}</h3>
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-charcoal/80">{copy.higher.unreal.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section className={`bg-cream ${sectionClass}`} aria-labelledby="valuation-exceptions">
          <div className={innerClass}>
            <h2 id="valuation-exceptions" className={h2Class}>{copy.exceptions.title}</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-charcoal/80">{copy.exceptions.intro}</p>
            <PointList items={copy.exceptions.items} />
            <p className="mt-6 text-sm leading-relaxed text-charcoal/70">{copy.exceptions.note}</p>
          </div>
        </section>

        <section className={`bg-white ${sectionClass}`} aria-labelledby="valuation-scenarios">
          <div className={innerClass}>
            <h2 id="valuation-scenarios" className={h2Class}>{copy.scenarios.title}</h2>
            <p className="mt-4 text-sm text-charcoal/70">{copy.scenarios.note}</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
                <thead><tr>{copy.scenarios.headers.map(header => <th key={header} scope="col" className="border-b border-navy/20 p-3 font-medium text-navy">{header}</th>)}</tr></thead>
                <tbody>{copy.scenarios.rows(money).map(row => (
                  <tr key={row.situation} className="align-top">
                    <th scope="row" className="border-b border-navy/10 p-3 font-medium text-navy">{row.situation}</th>
                    <td className="border-b border-navy/10 p-3 text-charcoal/80">{row.inputs}</td>
                    <td className="border-b border-navy/10 p-3 text-charcoal/80">{row.calculation}</td>
                    <td className="border-b border-navy/10 p-3 font-medium text-navy">{row.result}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        </section>

        <section className={`bg-cream ${sectionClass}`} aria-labelledby="valuation-prepare">
          <div className={innerClass}>
            <h2 id="valuation-prepare" className={h2Class}>{copy.prepare.title}</h2>
            <PointList items={copy.prepare.items} />
            <p className="mt-6 font-medium text-navy">{copy.prepare.note}</p>
          </div>
        </section>

        <section className={`bg-white ${sectionClass}`} aria-labelledby="valuation-how">
          <div className={innerClass}>
            <h2 id="valuation-how" className={h2Class}>{copy.how.title}</h2>
            <ol className="mt-6 list-decimal space-y-4 pl-6 leading-relaxed text-charcoal/80">{copy.how.steps.map(step => <li key={step.title}><strong className="font-medium text-navy">{step.title}</strong> {step.text}</li>)}</ol>
          </div>
        </section>

        <section className={`bg-cream ${sectionClass}`} aria-labelledby="valuation-jurisdiction">
          <div className={innerClass}>
            <h2 id="valuation-jurisdiction" className={h2Class}>{copy.jurisdiction.title}</h2>
            <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-charcoal/80">{copy.jurisdiction.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
          </div>
        </section>

        <section className={`bg-white ${sectionClass}`} aria-labelledby="valuation-faq">
          <div className={innerClass}>
            <h2 id="valuation-faq" className={h2Class}>{copy.faq.title}</h2>
            <dl className="mt-8 max-w-4xl space-y-8">{copy.faq.items.map(item => (
              <div key={item.question}><dt className="text-xl font-medium leading-relaxed text-navy">{item.question}</dt><dd className="mt-3 leading-relaxed text-charcoal/80">{item.answer}</dd></div>
            ))}</dl>
          </div>
        </section>

        <section className={`bg-cream ${sectionClass}`} aria-labelledby="valuation-sources">
          <div className={innerClass}>
            <h2 id="valuation-sources" className={h2Class}>{copy.sources.title}</h2>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-charcoal/80">{copy.sources.items.map(item => <li key={item.text}>{item.text}<SourceLinks ids={item.ids} /></li>)}</ul>
          </div>
        </section>

        <section className={`bg-white ${sectionClass}`} aria-labelledby="valuation-process">
          <div className={innerClass}>
            <h2 id="valuation-process" className={h2Class}>{copy.process.title}</h2>
            <ul className="mt-6 max-w-3xl list-disc space-y-3 pl-5 leading-relaxed text-charcoal/80">{copy.process.items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </section>

        <section className={`bg-navy ${sectionClass} text-white`} aria-labelledby="valuation-contact">
          <div className={innerClass}>
            <h2 id="valuation-contact" className="font-serif text-3xl leading-tight md:text-4xl">{copy.contact.title}</h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-white/80">{copy.contact.text}</p>
            <Link href={localizedPath(locale, '/contact')} className="mt-8 inline-flex min-h-12 items-center bg-gold px-6 py-4 font-medium text-navy hover:bg-gold-light">{copy.contact.link}</Link>
          </div>
        </section>
      </main>
      <Footer />
    </LanguageProvider>
  )
}
