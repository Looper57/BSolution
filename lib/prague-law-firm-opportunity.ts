import type { Metadata } from 'next'
import { SITE_URL, type Locale } from '@/lib/i18n/config'

export const pragueOpportunityPath = '/prague-law-firm-opportunity'
export type OpportunityLocale = 'en' | 'cs'
export function pragueOpportunityHref(locale: Locale) {
  return `${locale === 'cs' ? '/cs' : ''}${pragueOpportunityPath}`
}

// Owner-approved scope, 2 December 2026. Category names checked against
// https://www.legal500.com/c/czech-republic/practice-areas; fintech added
// explicitly by the owner. This is not a Legal 500 endorsement or ranking.
export const opportunityAreas = [
  { id: 'corporate', en: 'Commercial, Corporate and M&A', cs: 'Obchodní a korporátní právo, fúze a akvizice (M&A)' },
  { id: 'disputes', en: 'Dispute Resolution — litigation and arbitration', cs: 'Soudní spory a arbitráže' },
  { id: 'competition', en: 'EU and Competition', cs: 'Právo EU a hospodářská soutěž' },
  { id: 'employment', en: 'Employment', cs: 'Pracovní právo' },
  { id: 'ip', en: 'Intellectual Property (IP)', cs: 'Duševní vlastnictví (IP)' },
  { id: 'tmt', en: 'Technology, Media and Telecommunications (IT/TMT)', cs: 'Technologie, média a telekomunikace (IT/TMT)' },
  { id: 'energy', en: 'Projects and Energy', cs: 'Projekty a energetika' },
  { id: 'ppp', en: 'Projects and Public-Private Partnerships (PPP)', cs: 'Projekty a partnerství veřejného a soukromého sektoru (PPP)' },
  { id: 'real-estate', en: 'Real Estate and Construction', cs: 'Nemovitosti a stavebnictví' },
  { id: 'tax', en: 'Tax', cs: 'Daňové právo' },
  { id: 'fintech', en: 'Fintech', cs: 'Fintech' },
] as const

export const opportunityProfiles = [
  { id: 'partner', en: 'Partner', cs: 'Partner', description: { en: 'Explore the next chapter of your practice within a larger international law firm.', cs: 'Proberte další kapitolu své praxe v rámci větší mezinárodní advokátní kanceláře.' } },
  { id: 'senior', en: 'Senior lawyer', cs: 'Seniorní advokát', description: { en: 'Discuss an individual move and the role that would fit your experience and specialism.', cs: 'Proberte individuální přechod a roli odpovídající vašim zkušenostem a specializaci.' } },
  { id: 'team', en: 'Legal team', cs: 'Právní tým', description: { en: 'Explore a potential team move, including the practice areas and roles represented in your team.', cs: 'Proberte možný přechod týmu, jeho oborové zaměření a zastoupené role.' } },
  { id: 'boutique', en: 'Boutique law firm', cs: 'Menší advokátní kancelář', description: { en: 'Discuss combining your firm with a larger international practice and your mutual expectations.', cs: 'Proberte spojení své kanceláře s větší mezinárodní praxí a vzájemná očekávání.' } },
] as const

export function opportunityMessageContext(profile: string, area: string) {
  const selectedProfile = opportunityProfiles.find(item => item.id === profile)
  const selectedArea = opportunityAreas.find(item => item.id === area)
  return [
    'B Solution mandate: Prague — international law firm opportunity',
    `Profile: ${selectedProfile?.en ?? 'Not selected'}`,
    `Primary practice area: ${selectedArea?.en ?? 'Not selected'}`,
    'Location: Prague, Czech Republic',
  ].join('\n')
}

export const opportunityCopy = {
  en: {
    title: 'Prague: Partners, Senior Lawyers and Legal Teams',
    description: 'Explore joining a larger international law firm in Prague. Partners, senior lawyers, legal teams and boutique firms: request a confidential conversation with B Solution.',
    eyebrow: 'Prague · International law firm', headline: 'Your legal practice. An international future.',
    intro: 'Are you a partner or senior lawyer? Do you lead a legal team or a boutique law firm in Prague and see your future as part of a larger international law firm?',
    brief: 'B Solution is looking to speak with individuals, teams and smaller firms interested in exploring that opportunity.',
    cta: 'Discuss this opportunity', profiles: 'Who we are looking to speak with', areas: 'Practice areas',
    excluded: 'Banking & Finance is outside the scope of this search.',
    contactTitle: 'A confidential initial conversation',
    contactIntro: 'Tell us which profile and practice area best describe you, and what you would like to discuss. For a team or firm, you can describe additional specialisms in your message. You do not need to name clients or other team members at this stage.',
    profile: 'Your profile', area: 'Primary practice area', choose: 'Please select', selected: 'Selected',
    process: 'What happens next?', steps: ['Send your expression of interest to B Solution.', 'We discuss your experience, priorities and expectations with you.', 'Any further discussions and information sharing are agreed individually.'],
    privacy: 'By submitting this enquiry, you are asking B Solution to contact you about this opportunity.', policy: 'Privacy policy',
    direct: 'Prefer a direct conversation?', back: 'All opportunities', teaser: 'Prague: join a larger international law firm',
  },
  cs: {
    title: 'Praha: partneři, seniorní advokáti a právní týmy',
    description: 'Spojení s větší mezinárodní advokátní kanceláří v Praze. Pro partnery, seniorní advokáty, týmy a menší kanceláře: domluvte si důvěrný rozhovor s B Solution.',
    eyebrow: 'Praha · Mezinárodní advokátní kancelář', headline: 'Další kapitola vaší právní praxe.',
    intro: 'Jste partner či partnerka, seniorní advokát či advokátka? Vedete tým nebo menší advokátní kancelář v Praze a zvažujete spojení s větší mezinárodní advokátní kanceláří?',
    brief: 'V B Solution hledáme jednotlivce, týmy i menší kanceláře, které chtějí otevřít rozhovor o této možnosti.',
    cta: 'Probrat tuto příležitost', profiles: 'Koho hledáme', areas: 'Hledané specializace',
    excluded: 'Banking & Finance není součástí tohoto hledání.',
    contactTitle: 'Důvěrný úvodní rozhovor',
    contactIntro: 'Vyberte profil a hlavní specializaci a napište, co byste chtěli probrat. U týmu či kanceláře můžete ve zprávě doplnit další obory. V této fázi nemusíte uvádět jména klientů ani dalších členů týmu.',
    profile: 'Váš profil', area: 'Hlavní specializace', choose: 'Vyberte možnost', selected: 'Vybráno',
    process: 'Co bude následovat?', steps: ['Pošlete svůj zájem B Solution.', 'Společně probereme vaše zkušenosti, priority a očekávání.', 'Další jednání a rozsah sdílených informací domluvíme individuálně.'],
    privacy: 'Odesláním žádáte B Solution o kontaktování ve věci této příležitosti.', policy: 'Ochrana osobních údajů',
    direct: 'Dáváte přednost přímému kontaktu?', back: 'Všechny příležitosti', teaser: 'Praha: spojení s větší mezinárodní advokátní kanceláří',
  },
} as const

export function opportunityMetadata(locale: OpportunityLocale): Metadata {
  const copy = opportunityCopy[locale]
  const url = `${SITE_URL}${pragueOpportunityHref(locale)}`
  const image = `${SITE_URL}/images/prague-opportunity-${locale}.png`
  return {
    title: copy.title, description: copy.description,
    alternates: { canonical: url, languages: { en: `${SITE_URL}${pragueOpportunityPath}`, cs: `${SITE_URL}/cs${pragueOpportunityPath}`, 'x-default': `${SITE_URL}${pragueOpportunityPath}` } },
    openGraph: { title: copy.title, description: copy.description, url, type: 'website', siteName: 'B Solution', locale: locale === 'cs' ? 'cs_CZ' : 'en_GB', images: [{ url: image, alt: copy.headline }] },
    twitter: { card: 'summary_large_image', title: copy.title, description: copy.description, images: [image] },
  }
}
