import { localizedPath, type Locale } from '@/lib/i18n/config'
import { lawFirmValuationPath } from '@/lib/law-firm-valuation'

export function lawFirmValuationHref(locale: Locale) {
  return localizedPath(locale, lawFirmValuationPath)
}

/**
 * Discovery links to the valuation page from other parts of the site
 * (follow-up to PR #67, 7 December 2026): a card in the services overview
 * of every locale and a prompt on the Prague law firm opportunity (en, cs).
 * The wording only describes what the page already offers.
 */
export const valuationDiscoveryCopy: Record<Locale, { eyebrow: string; title: string; summary: string; action: string; prompt: string }> = {
  en: {
    eyebrow: 'Guide and calculator',
    title: 'Law firm valuation',
    summary: 'How much is a law firm worth? Calculate an indicative value range from owner earnings and revenue and see what to prepare before a sale.',
    action: 'Calculate an indicative value',
    prompt: 'Considering selling your firm or moving your team?',
  },
  cs: {
    eyebrow: 'Průvodce a kalkulačka',
    title: 'Hodnota advokátní kanceláře',
    summary: 'Jaká je hodnota advokátní kanceláře? Spočítejte si orientační pásmo ceny ze zisku pro vlastníka a z tržeb a zjistěte, co si před prodejem připravit.',
    action: 'Spočítejte si orientační hodnotu',
    prompt: 'Zvažujete prodej kanceláře nebo přechod týmu?',
  },
  de: {
    eyebrow: 'Leitfaden und Rechner',
    title: 'Kanzleiwert berechnen',
    summary: 'Was ist eine Anwaltskanzlei wert? Berechnen Sie eine unverbindliche Wertspanne aus Inhabergewinn und Umsatz und sehen Sie, was Sie vor dem Verkauf vorbereiten.',
    action: 'Unverbindlichen Wert berechnen',
    prompt: 'Erwägen Sie den Verkauf Ihrer Kanzlei oder den Wechsel Ihres Teams?',
  },
  pl: {
    eyebrow: 'Poradnik i kalkulator',
    title: 'Wycena kancelarii prawnej',
    summary: 'Ile jest warta kancelaria prawna? Oblicz orientacyjny przedział wartości z zysku właściciela i przychodów i sprawdź, co przygotować przed sprzedażą.',
    action: 'Oblicz orientacyjną wartość',
    prompt: 'Rozważasz sprzedaż kancelarii lub przejście zespołu?',
  },
}
