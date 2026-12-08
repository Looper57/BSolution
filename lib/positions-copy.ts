import type { Locale } from '@/lib/i18n/config'

/** Native UI copy of the Positions page and the open-position detail, in
 * every site locale (owner, 2026-12-07: no English fallback where the page
 * offers the language). */
export interface PositionsCopy {
  heroTitle: string
  heroBody: string
  openTitle: string
  viewPosition: string
  filterHeading: string
  type: string
  allTypes: string
  corporateInHouse: string
  corporate: string
  lawFirm: string
  location: string
  allLocations: string
  showing: (count: number) => string
  examplesTitle: string
  moreExamples: string
  viewDetails: string
  noResults: string
  noResultsHint: string
  clearFilters: string
  confidentialTitle: string
  confidentialBody: string
  confidentialCta: string
  legalJobsLink: string
  // Open-position detail
  allPositions: string
  openUntil: (date: string) => string
  employerConfidential: string
  interest: string
  otherVersions: string
  dateLocale: string
}

export const positionsCopy: Record<Locale, PositionsCopy> = {
  en: {
    heroTitle: 'Legal Career Opportunities',
    heroBody: 'Open positions first, then examples of the legal leadership mandates we fill across Europe and the Middle East. For similar roles, send us your CV.',
    openTitle: 'Open positions now',
    viewPosition: 'View position',
    filterHeading: 'Filter Opportunities',
    type: 'Type',
    allTypes: 'All Types',
    corporateInHouse: 'Corporate / In-house',
    corporate: 'Corporate',
    lawFirm: 'Law Firm',
    location: 'Location',
    allLocations: 'All Locations',
    showing: (n) => `Showing ${n} ${n === 1 ? 'opportunity' : 'opportunities'}`,
    examplesTitle: 'Examples of mandates we fill',
    moreExamples: 'More examples',
    viewDetails: 'View Position Details',
    noResults: 'No positions currently match your criteria.',
    noResultsHint: 'Please adjust your filters or contact us for confidential opportunities.',
    clearFilters: 'Clear Filters',
    confidentialTitle: 'Confidential Opportunities',
    confidentialBody: 'Many of our most significant mandates remain confidential. If you are a legal executive exploring your next leadership role, we would welcome a confidential conversation.',
    confidentialCta: 'Schedule a Confidential Discussion',
    legalJobsLink: 'Browse open legal jobs from employers across Europe and the UAE',
    allPositions: 'All positions',
    openUntil: (date) => `Open until ${date}`,
    employerConfidential: 'The employer remains confidential',
    interest: 'I am interested in this position',
    otherVersions: 'This listing in other languages',
    dateLocale: 'en-GB',
  },
  cs: {
    heroTitle: 'Kariérní příležitosti v právu',
    heroBody: 'Nahoře aktuálně otevřené pozice, pod nimi příklady právních vedoucích mandátů, které obsazujeme v Evropě a na Blízkém východě. Pro podobné role nám pošlete životopis.',
    openTitle: 'Aktuálně otevřené pozice',
    viewPosition: 'Detail pozice',
    filterHeading: 'Filtrovat příležitosti',
    type: 'Typ',
    allTypes: 'Všechny typy',
    corporateInHouse: 'Korporát / In-house',
    corporate: 'Korporát',
    lawFirm: 'Advokátní kancelář',
    location: 'Lokalita',
    allLocations: 'Všechny lokality',
    showing: (n) => `Zobrazeno ${n} ${n === 1 ? 'příležitost' : n >= 2 && n <= 4 ? 'příležitosti' : 'příležitostí'}`,
    examplesTitle: 'Příklady mandátů, které obsazujeme',
    moreExamples: 'Další příklady',
    viewDetails: 'Zobrazit detail pozice',
    noResults: 'Momentálně neodpovídají žádné pozice vašim kritériím.',
    noResultsHint: 'Upravte prosím filtry nebo nás kontaktujte ohledně důvěrných příležitostí.',
    clearFilters: 'Zrušit filtry',
    confidentialTitle: 'Důvěrné příležitosti',
    confidentialBody: 'Řada našich nejvýznamnějších mandátů zůstává důvěrná. Pokud jste právní exekutiva zvažující svou další vedoucí roli, rádi s vámi povedeme důvěrný rozhovor.',
    confidentialCta: 'Domluvit důvěrnou konzultaci',
    legalJobsLink: 'Prohlédnout volné právnické pozice zaměstnavatelů v Evropě a SAE',
    allPositions: 'Všechny pozice',
    openUntil: (date) => `Inzerát platí do ${date}`,
    employerConfidential: 'Zaměstnavatel zůstává důvěrný',
    interest: 'Mám zájem o tuto pozici',
    otherVersions: 'Inzerát v dalších jazycích',
    dateLocale: 'cs-CZ',
  },
  de: {
    heroTitle: 'Karrieremöglichkeiten im Recht',
    heroBody: 'Oben die aktuell offenen Positionen, darunter Beispiele für juristische Führungsmandate, die wir in Europa und im Nahen Osten besetzen. Für ähnliche Rollen senden Sie uns Ihren Lebenslauf.',
    openTitle: 'Aktuell offene Positionen',
    viewPosition: 'Position ansehen',
    filterHeading: 'Positionen filtern',
    type: 'Art',
    allTypes: 'Alle Arten',
    corporateInHouse: 'Unternehmen / Inhouse',
    corporate: 'Unternehmen',
    lawFirm: 'Kanzlei',
    location: 'Standort',
    allLocations: 'Alle Standorte',
    showing: (n) => `${n} ${n === 1 ? 'Position' : 'Positionen'} angezeigt`,
    examplesTitle: 'Beispiele für Mandate, die wir besetzen',
    moreExamples: 'Weitere Beispiele',
    viewDetails: 'Positionsdetails ansehen',
    noResults: 'Derzeit entsprechen keine Positionen Ihren Kriterien.',
    noResultsHint: 'Bitte passen Sie die Filter an oder kontaktieren Sie uns zu vertraulichen Möglichkeiten.',
    clearFilters: 'Filter zurücksetzen',
    confidentialTitle: 'Vertrauliche Möglichkeiten',
    confidentialBody: 'Viele unserer wichtigsten Mandate bleiben vertraulich. Wenn Sie als juristische Führungskraft Ihren nächsten Schritt prüfen, freuen wir uns auf ein vertrauliches Gespräch.',
    confidentialCta: 'Vertrauliches Gespräch vereinbaren',
    legalJobsLink: 'Offene juristische Stellen von Arbeitgebern in Europa und den VAE ansehen',
    allPositions: 'Alle Positionen',
    openUntil: (date) => `Ausgeschrieben bis ${date}`,
    employerConfidential: 'Der Arbeitgeber bleibt vertraulich',
    interest: 'Ich interessiere mich für diese Position',
    otherVersions: 'Diese Anzeige in weiteren Sprachen',
    dateLocale: 'de-DE',
  },
  pl: {
    heroTitle: 'Oferty kariery w prawie',
    heroBody: 'Na górze aktualnie otwarte stanowiska, poniżej przykłady kierowniczych mandatów prawniczych, które obsadzamy w Europie i na Bliskim Wschodzie. W sprawie podobnych ról prześlij nam swoje CV.',
    openTitle: 'Aktualnie otwarte stanowiska',
    viewPosition: 'Zobacz stanowisko',
    filterHeading: 'Filtruj oferty',
    type: 'Rodzaj',
    allTypes: 'Wszystkie rodzaje',
    corporateInHouse: 'Firma / In-house',
    corporate: 'Firma',
    lawFirm: 'Kancelaria',
    location: 'Lokalizacja',
    allLocations: 'Wszystkie lokalizacje',
    showing: (n) => `Wyświetlono ${n} ${n === 1 ? 'ofertę' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'oferty' : 'ofert'}`,
    examplesTitle: 'Przykłady mandatów, które obsadzamy',
    moreExamples: 'Więcej przykładów',
    viewDetails: 'Szczegóły stanowiska',
    noResults: 'Obecnie żadne stanowisko nie spełnia wybranych kryteriów.',
    noResultsHint: 'Zmień filtry lub skontaktuj się z nami w sprawie poufnych ofert.',
    clearFilters: 'Wyczyść filtry',
    confidentialTitle: 'Poufne oferty',
    confidentialBody: 'Wiele naszych najważniejszych mandatów pozostaje poufnych. Jeśli jako kadra kierownicza w prawie rozważasz kolejny krok, zapraszamy na poufną rozmowę.',
    confidentialCta: 'Umów poufną rozmowę',
    legalJobsLink: 'Zobacz otwarte oferty pracy dla prawników u pracodawców w Europie i ZEA',
    allPositions: 'Wszystkie stanowiska',
    openUntil: (date) => `Ogłoszenie ważne do ${date}`,
    employerConfidential: 'Nazwa pracodawcy pozostaje poufna',
    interest: 'Jestem zainteresowany/a tym stanowiskiem',
    otherVersions: 'To ogłoszenie w innych językach',
    dateLocale: 'pl-PL',
  },
}
