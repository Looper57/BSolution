import { contentRevisionDate } from '@/lib/content-dates'
import type { Locale } from '@/lib/i18n/config'

export const STRUCTURED_DATA_IDS = {
  organization: 'https://www.bsolution.eu/#organization',
  person: 'https://www.bsolution.eu/#lukas-benatcan',
  website: 'https://www.bsolution.eu/#website',
  professionalService: 'https://www.bsolution.eu/#professional-service',
} as const

export const organizationSchema = {
  '@type': 'Organization',
  '@id': STRUCTURED_DATA_IDS.organization,
  name: 'B Solution',
  // The operating company (ARES 2026-11-13); "B Solution s.r.o." does not exist.
  legalName: 'Yours Solution s.r.o.',
  identifier: { '@type': 'PropertyValue', propertyID: 'IČO', value: '19233043' },
  // The brand people search for. Without it Google tends to read "B Solution"
  // as the EU "b-solutions" initiative (search check 2026-10-24).
  alternateName: ['B Solution', 'B Solution Legal Executive Search', 'bsolution.eu'],
  url: 'https://www.bsolution.eu',
  logo: {
    '@type': 'ImageObject',
    '@id': 'https://www.bsolution.eu/#logo',
    url: 'https://www.bsolution.eu/images/logo.png',
  },
  description:
    'Specialist legal recruitment brand for law firms and corporate legal departments across Europe and the Middle East. Legal recruitment experience since 2007.',
  // Experience since 2007 is not the incorporation date of the legal operator.
  // ARES records Yours Solution s.r.o. from 2023-04-06. Brand founding is not asserted here.
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Školská 689/20',
    postalCode: '110 00',
    addressLocality: 'Prague',
    addressCountry: 'CZ',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+420-272-681-206',
    contactType: 'recruitment',
    email: 'info@bsolution.eu',
    availableLanguage: ['English', 'Czech'],
  },
  areaServed: [
    { '@type': 'Place', name: 'Europe' },
    { '@type': 'Place', name: 'Middle East' },
  ],
  knowsAbout: [
    'Executive Search',
    'Legal Executive Search',
    'Cross-border Executive Search',
    'Law firm recruitment',
    'Corporate legal department recruitment',
    'General Counsel recruitment',
    'Partner recruitment',
    'Leadership recruitment',
  ],
  sameAs: ['https://www.linkedin.com/company/b-solution-executive-search'],
} as const

export const personSchema = {
  '@type': 'Person',
  '@id': STRUCTURED_DATA_IDS.person,
  name: 'Lukáš Benátčan',
  worksFor: { '@id': STRUCTURED_DATA_IDS.organization },
} as const

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': STRUCTURED_DATA_IDS.website,
  name: 'B Solution',
  url: 'https://www.bsolution.eu',
  publisher: { '@id': STRUCTURED_DATA_IDS.organization },
  inLanguage: ['en', 'cs', 'de', 'pl'],
} as const

export const professionalServiceSchema = {
  '@type': 'ProfessionalService',
  '@id': STRUCTURED_DATA_IDS.professionalService,
  name: 'B Solution Legal Executive Search',
  url: 'https://www.bsolution.eu',
  description:
    'Legal Executive Search and cross-border recruitment for law firms and corporate legal departments across Europe and the Middle East.',
  // Ahrefs 2026-11-03: serviceType is not a ProfessionalService property
  // (schema.org error on every page); knowsAbout is (via Organization).
  knowsAbout: [
    'Executive Search',
    'Legal Executive Search',
    'Cross-border recruitment',
    'Law firm recruitment',
    'In-house counsel recruitment',
  ],
  areaServed: [
    { '@type': 'Place', name: 'Europe' },
    { '@type': 'Place', name: 'Middle East' },
  ],
  // ProfessionalService is a LocalBusiness subtype: Google requires its
  // own address; the parent Organization's address is not inherited.
  address: organizationSchema.address,
  parentOrganization: { '@id': STRUCTURED_DATA_IDS.organization },
} as const

export const globalStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    organizationSchema,
    personSchema,
    websiteSchema,
    professionalServiceSchema,
  ],
} as const

interface PageSchemaInput {
  name: string
  description: string
  url: string
  locale: Locale
}

export function buildWebPageSchema({ name, description, url, locale }: PageSchemaInput) {
  return {
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    name,
    description,
    url,
    inLanguage: locale,
    ...(contentRevisionDate(url) ? { dateModified: contentRevisionDate(url) } : {}),
    isPartOf: { '@id': STRUCTURED_DATA_IDS.website },
    about: { '@id': STRUCTURED_DATA_IDS.organization },
    publisher: { '@id': STRUCTURED_DATA_IDS.organization },
  }
}

export function buildArticleSchema({ name, description, url, locale }: PageSchemaInput) {
  return {
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: name,
    description,
    url,
    inLanguage: locale,
    ...(contentRevisionDate(url) ? { dateModified: contentRevisionDate(url) } : {}),
    mainEntityOfPage: { '@id': `${url}#webpage` },
    isPartOf: { '@id': STRUCTURED_DATA_IDS.website },
    publisher: { '@id': STRUCTURED_DATA_IDS.organization },
  }
}

export function buildServiceSchema({ name, description, url }: PageSchemaInput) {
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    description,
    url,
    serviceType: name,
    provider: { '@id': STRUCTURED_DATA_IDS.organization },
    areaServed: [
      { '@type': 'Place', name: 'Europe' },
      { '@type': 'Place', name: 'Middle East' },
    ],
  }
}

interface BreadcrumbItem {
  name: string
  item: string
}

export function buildBreadcrumbSchema(url: string, items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  }
}

interface FaqItem {
  question: string
  answer: string
}

export function buildFaqPageSchema(url: string, items: FaqItem[]) {
  if (items.length === 0) return null

  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}


export function buildCollectionPageSchema(input: PageSchemaInput, items: readonly { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    ...buildWebPageSchema(input),
    '@type': 'CollectionPage',
    mainEntity: {
      '@type': 'ItemList',
      '@id': `${input.url}#items`,
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, url: item.url })),
    },
  }
}
