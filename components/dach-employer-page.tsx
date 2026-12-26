'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'
import { DachEmployerLinks } from '@/components/dach-employer-links'
import { LanguageProvider } from '@/lib/language-context'
import { dachCopy, dachHref, dachMessageContext, type DachLocale, type DachSlug } from '@/lib/dach-employers'
import { localizedPath } from '@/lib/i18n/config'

function Content({ slug, locale }: { slug: DachSlug; locale: DachLocale }) {
  const copy = dachCopy[slug][locale]
  const de = locale === 'de'
  const [role, setRole] = useState('')
  const cta = de ? 'Personalbedarf vertraulich anfragen' : 'Discuss your hiring requirement'
  const block = 'mx-auto max-w-[1280px]'
  return <>
    <Header />
    <main id="main-content">
      <section className="bg-navy px-6 pb-20 pt-40 text-white lg:px-16 lg:pt-48">
        <div className={block}>
          <p className="text-sm uppercase tracking-widest text-gold">B Solution · {de ? 'Juristische Personalberatung seit 2007' : 'Legal recruitment since 2007'}</p>
          <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-tight md:text-5xl">{copy.h1}</h1>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-white/90">{copy.intro}</p>
          <a className="mt-8 inline-flex min-h-12 items-center bg-gold px-6 py-4 font-semibold text-navy hover:bg-gold-light" href="#contact-form">{cta}</a>
          <p className="mt-6"><Link className="underline underline-offset-4" href={dachHref(slug, de ? 'en' : 'de')} lang={de ? 'en' : 'de'}>{de ? 'Read this page in English' : 'Diese Seite auf Deutsch lesen'} →</Link></p>
        </div>
      </section>
      <section className="bg-white px-6 py-16 lg:px-16"><div className={block}>
        <h2 className="font-serif text-3xl text-navy">{de ? 'Welche Verantwortung möchten Sie besetzen?' : 'What responsibility are you hiring for?'}</h2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-600">{copy.scope}</p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">{copy.roles.map((item, index) => <article key={item.title} className="border-t border-gold pt-6">
          <h3 className="font-serif text-2xl text-navy">{item.title}</h3><p className="mt-4 leading-relaxed text-gray-600">{item.text}</p>
          <a href="#contact-form" onClick={() => setRole(dachCopy[slug].en.roles[index].title)} className="mt-6 inline-block py-2 font-medium text-navy underline underline-offset-4">{de ? 'Diese Rolle anfragen' : 'Enquire about this role'} →</a>
        </article>)}</div>
      </div></section>
      {copy.example && (
        <section className="bg-cream px-6 py-12 lg:px-16" aria-labelledby="hiring-example">
          <div className={block}>
            <h2 id="hiring-example" className="max-w-3xl font-serif text-3xl text-navy">{copy.example.title}</h2>
            {copy.example.paragraphs.map(paragraph => (
              <p key={paragraph} className="mt-5 max-w-3xl leading-relaxed text-gray-600">{paragraph}</p>
            ))}
            <a href="#contact-form" className="mt-6 inline-block py-2 font-medium text-navy underline underline-offset-4">
              Discuss your first legal hire in Germany →
            </a>
          </div>
        </section>
      )}
      <section className="bg-cream px-6 py-16 lg:px-16"><div className={block}>
        <h2 className="font-serif text-3xl text-navy">{de ? 'Suchanlässe und Anforderungen' : 'Hiring situations and the questions to resolve'}</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">{copy.situations.map(item => <article key={item.title}><h3 className="font-serif text-2xl text-navy">{item.title}</h3><p className="mt-4 leading-relaxed text-gray-600">{item.text}</p></article>)}</div>
      </div></section>
      <section className="bg-white px-6 py-16 lg:px-16"><div className={block}>
        <h2 className="font-serif text-3xl text-navy">{de ? 'So bereiten Sie das Suchprofil vor' : 'Prepare a useful recruitment brief'}</h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">{copy.brief.map(item => <li key={item} className="border-l-2 border-gold pl-5 leading-relaxed text-gray-600">{item}</li>)}</ul>
        <h3 className="mt-12 font-serif text-2xl text-navy">{de ? 'Vom Bedarf zum abgestimmten Suchmandat' : 'From hiring need to an agreed search mandate'}</h3>
        <p className="mt-4 max-w-3xl leading-relaxed text-gray-600">{de ? 'Beschreiben Sie zuerst Rolle, Arbeitsort und Anlass. Im direkten Austausch werden Aufgaben, Suchumfang und Vertraulichkeit geklärt. Leistungsumfang, Vergütung und Bedingungen werden vor Beginn einer beauftragten Suche vereinbart.' : 'Start with the role, employment location and reason for hiring. A direct discussion clarifies responsibilities, search scope and confidentiality. Services, fees and terms are agreed before a commissioned search begins.'}</p>
        <Link className="mt-5 inline-block py-2 text-navy underline underline-offset-4" href={localizedPath(locale, '/services/legal-executive-search')}>{de ? 'Mehr zum Ablauf der Legal Executive Search' : 'Read about our Legal Executive Search process'} →</Link>
      </div></section>
      <section className="bg-cream px-6 py-16 lg:px-16"><div className="mx-auto max-w-[1280px] grid gap-12 lg:grid-cols-2">
        <div><h2 className="font-serif text-3xl text-navy">{cta}</h2>
          <p className="mt-6 leading-relaxed text-gray-600">{de ? 'Diese Anfrage richtet sich an Arbeitgeber. Nennen Sie Rolle, Rechtsgebiet, tatsächlichen Arbeitsort und Arbeitssprachen. Für den Einstieg sind weder Mandantennamen noch sensible Angaben zu bestehenden Mitarbeitenden nötig.' : 'This enquiry is for employers. Tell us the role, practice area, actual employment location and working languages. A first enquiry does not need client names or sensitive details about existing employees.'}</p>
          <p className="mt-6 leading-relaxed text-gray-600">{de ? 'Die Anfrage ist noch kein kostenpflichtiger Suchauftrag.' : 'Submitting an enquiry does not commission a paid search.'}</p>
          <p className="mt-8 text-navy">{de ? 'Direkter Kontakt' : 'Direct contact'}: <a className="break-all underline underline-offset-4" href="mailto:lukas@bsolution.eu">lukas@bsolution.eu</a></p>
          <p className="mt-6"><Link className="text-navy underline underline-offset-4" href={localizedPath(locale, '/candidates')}>{de ? 'Sie suchen selbst eine Position? Zum Kandidatenbereich' : 'Looking for your own next role? Visit our candidates section'} →</Link></p>
        </div>
        <ContactForm key={`${slug}-${locale}`} heading={cta} initialType="hiring" messageContext={dachMessageContext(slug, role)}>
          <label htmlFor="dach-role" className="block text-sm font-medium text-navy">{de ? 'Gesuchte Rolle' : 'Role to recruit'} *
            <select id="dach-role" name="dachRole" required value={role} onChange={event => setRole(event.target.value)} className="mt-2 block w-full rounded-md border border-gray-light bg-white px-3 py-3 text-navy focus:outline-none focus:ring-2 focus:ring-gold">
              <option value="">{de ? 'Bitte auswählen' : 'Please select'}</option>
              {copy.roles.map((item, index) => <option key={item.title} value={dachCopy[slug].en.roles[index].title}>{item.title}</option>)}
            </select>
          </label>
        </ContactForm>
      </div></section>
      <section className="bg-white px-6 py-16 lg:px-16"><div className={block}>
        <h2 className="font-serif text-3xl text-navy">{de ? 'Häufige Fragen von Arbeitgebern' : 'Questions from employers'}</h2>
        <div className="mt-8 max-w-4xl space-y-8">{copy.faqs.map(item => <article key={item.title}><h3 className="font-serif text-2xl text-navy">{item.title}</h3><p className="mt-4 leading-relaxed text-gray-600">{item.text}</p></article>)}</div>
      </div></section>
      <DachEmployerLinks locale={locale} current={slug} />
    </main>
    <Footer />
  </>
}
export function DachEmployerPage({ slug, locale }: { slug: DachSlug; locale: DachLocale }) {
  return <LanguageProvider><Content key={`${slug}-${locale}`} slug={slug} locale={locale} /></LanguageProvider>
}
