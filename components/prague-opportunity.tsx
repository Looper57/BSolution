"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'
import { LanguageProvider } from '@/lib/language-context'
import { opportunityAreas, opportunityCopy, opportunityMessageContext, opportunityProfiles, pragueOpportunityHref, type OpportunityLocale } from '@/lib/prague-law-firm-opportunity'
import { localizedPath, type Locale } from '@/lib/i18n/config'
import { lawFirmValuationHref, valuationDiscoveryCopy } from '@/lib/law-firm-valuation-discovery'

function OpportunityContent({ locale }: { locale: OpportunityLocale }) {
  const copy = opportunityCopy[locale]
  const valuation = valuationDiscoveryCopy[locale]
  const [profile, setProfile] = useState('')
  const [area, setArea] = useState('')
  const selectClass = 'mt-2 block w-full rounded-md border border-gray-light bg-white px-3 py-3 text-sm text-navy focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold'
  return <>
    <Header />
    <main id="main-content">
      <section className="relative overflow-hidden bg-navy px-6 pb-24 pt-40 text-white lg:px-16 lg:pb-32 lg:pt-48">
        <div className="absolute inset-0 bg-[url('/images/prague-opportunity-hero.png')] bg-cover bg-center opacity-55" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/70 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1280px]">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">{copy.eyebrow}</p>
          <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-tight md:text-5xl lg:text-6xl">{copy.headline}</h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/90">{copy.intro}</p>
          <p className="mt-5 max-w-2xl leading-relaxed text-white/80">{copy.brief}</p>
          <a href="#contact-form" className="mt-8 inline-block bg-gold px-6 py-4 font-semibold text-navy hover:bg-gold-light">{copy.cta}</a>
          <p className="mt-6"><Link href={localizedPath(locale, '/positions')} className="text-sm underline underline-offset-4">← {copy.back}</Link></p>
          <p className="mt-4"><Link href={pragueOpportunityHref(locale === 'cs' ? 'en' : 'cs')} lang={locale === 'cs' ? 'en' : 'cs'} className="text-sm underline underline-offset-4">{locale === 'cs' ? 'Read this opportunity in English' : 'Číst tuto příležitost česky'} →</Link></p>
        </div>
      </section>
      <section className="bg-white px-6 py-12 lg:px-16" aria-labelledby="opportunity-valuation-prompt" data-testid="opportunity-valuation-prompt">
        <div className="mx-auto max-w-[1280px] border-l-4 border-gold pl-6">
          <h2 id="opportunity-valuation-prompt" className="font-serif text-2xl text-navy md:text-3xl">{valuation.prompt}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/80">{valuation.summary}</p>
          <Link href={lawFirmValuationHref(locale)} className="mt-6 inline-block bg-navy px-6 py-4 font-semibold text-white hover:bg-navy/90">{valuation.action} →</Link>
        </div>
      </section>
      <section className="bg-cream px-6 py-16 lg:px-16">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="font-serif text-3xl text-navy">{copy.profiles}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">{opportunityProfiles.map(item => <article key={item.id} className="border-t border-gold pt-6">
            <h3 className="font-serif text-2xl text-navy">{item[locale]}</h3>
            <p className="mt-4 leading-relaxed text-charcoal/80">{item.description[locale]}</p>
            <a href="#contact-form" onClick={() => setProfile(item.id)} className="mt-5 inline-block font-medium text-navy underline underline-offset-4">{copy.cta} →</a>
          </article>)}</div>
        </div>
      </section>
      <section className="bg-white px-6 py-16 lg:px-16">
        <div className="mx-auto max-w-[1280px]">
          <h2 className="font-serif text-3xl text-navy">{copy.areas}</h2>
          <ul className="mt-8 grid gap-x-12 gap-y-4 md:grid-cols-2">{opportunityAreas.map(item => <li key={item.id} className="border-b border-navy/10 pb-4 text-lg text-navy">{item[locale]}</li>)}</ul>
          <p className="mt-8 font-medium text-navy">{copy.excluded}</p>
        </div>
      </section>
      <section className="bg-cream px-6 py-16 lg:px-16" aria-labelledby="opportunity-contact-title">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="opportunity-contact-title" className="font-serif text-3xl text-navy">{copy.contactTitle}</h2>
            <p className="mt-6 leading-relaxed text-charcoal/80">{copy.contactIntro}</p>
            <h3 className="mt-8 font-serif text-2xl text-navy">{copy.process}</h3>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-charcoal/80">{copy.steps.map(step => <li key={step}>{step}</li>)}</ol>
            <p className="mt-8 text-navy">{copy.direct}<br /><a className="inline-block py-2 underline underline-offset-4" href="mailto:lukas@bsolution.eu">lukas@bsolution.eu</a></p>
            <p className="mt-6 text-sm leading-relaxed text-charcoal/70">{copy.privacy} <Link href={localizedPath(locale, '/privacy')} className="underline underline-offset-4">{copy.policy}</Link>.</p>
          </div>
          <ContactForm heading={copy.contactTitle} initialType="other" messageContext={opportunityMessageContext(profile, area)}>
            <fieldset className="space-y-5 border-t border-gold/30 pt-5">
              <legend className="px-1 text-sm font-medium text-navy">{copy.eyebrow}</legend>
              <label className="block text-sm text-navy" htmlFor="opportunity-profile">{copy.profile} *
                <select id="opportunity-profile" name="opportunityProfile" required value={profile} onChange={event => setProfile(event.target.value)} className={selectClass}>
                  <option value="">{copy.choose}</option>{opportunityProfiles.map(item => <option key={item.id} value={item.id}>{item[locale]}</option>)}
                </select>
              </label>
              <label className="block text-sm text-navy" htmlFor="opportunity-area">{copy.area} *
                <select id="opportunity-area" name="opportunityArea" required value={area} onChange={event => setArea(event.target.value)} className={selectClass}>
                  <option value="">{copy.choose}</option>{opportunityAreas.map(item => <option key={item.id} value={item.id}>{item[locale]}</option>)}
                </select>
              </label>
            </fieldset>
          </ContactForm>
        </div>
      </section>
    </main>
    <Footer />
  </>
}

export function PragueOpportunityPage({ locale }: { locale: OpportunityLocale }) {
  return <LanguageProvider><OpportunityContent locale={locale} /></LanguageProvider>
}

export function PragueOpportunityTeaser({ locale }: { locale: Locale }) {
  const copy = opportunityCopy[locale === 'cs' ? 'cs' : 'en']
  return <section className="bg-cream px-8 py-12 lg:px-20"><div className="mx-auto max-w-[1280px] border-l-2 border-gold pl-6">
    <h2 className="font-serif text-2xl text-navy"><Link href={pragueOpportunityHref(locale)} className="hover:underline">{copy.teaser}</Link></h2>
    <p className="mt-4 text-charcoal/80">{opportunityProfiles.map(item => item[locale === 'cs' ? 'cs' : 'en']).join(' · ')}</p>
    <Link href={pragueOpportunityHref(locale)} className="mt-4 inline-block font-medium text-navy underline underline-offset-4">{copy.cta} →</Link>
  </div></section>
}
