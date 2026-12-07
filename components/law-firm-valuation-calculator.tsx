"use client"

import { useId, useMemo, useState } from 'react'
import type { Locale } from '@/lib/i18n/config'
import type { ValuationCopy } from '@/lib/law-firm-valuation-copy'
import { currencies, defaultMultiples, formatMoney, intlLocale, parseAmount, parseMultiple, readAmount, readMultiple, valueLawFirm, type Currency, type PeriodMode } from '@/lib/law-firm-valuation'

type Row = 'revenue' | 'profit' | 'partnerPay'
const rows: readonly Row[] = ['revenue', 'profit', 'partnerPay']
const emptyYears = ['', '', ''] as const

const inputClass = 'block w-full min-h-11 rounded-md border border-navy/20 bg-white px-3 py-2 text-base text-navy focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold'
const labelClass = 'mt-4 block text-sm text-navy/70'

function initialMultiples(locale: Locale) {
  const text = (value: number) => (locale === 'en' ? String(value) : String(value).replace('.', ','))
  return { ownerLow: text(defaultMultiples.ownerLow), ownerHigh: text(defaultMultiples.ownerHigh), revenueLow: text(defaultMultiples.revenueLow), revenueHigh: text(defaultMultiples.revenueHigh) }
}

// Values stay in component state only: no storage, no network request.
export function LawFirmValuationCalculator({ locale, calc: t, risks: riskItems, defaultCurrency }: { locale: Locale; calc: ValuationCopy['calc']; risks: ValuationCopy['risks']; defaultCurrency: Currency }) {
  const id = useId()
  const [years, setYears] = useState<Record<Row, readonly string[]>>({ revenue: emptyYears, profit: emptyYears, partnerPay: emptyYears })
  const [marketSalary, setMarketSalary] = useState('')
  const [period, setPeriod] = useState<PeriodMode>('weighted')
  const [currency, setCurrency] = useState<Currency>(defaultCurrency)
  const [multiples, setMultiples] = useState(initialMultiples(locale))
  const [risks, setRisks] = useState<readonly string[]>([])

  const result = useMemo(() => valueLawFirm({
    revenue: years.revenue.map(parseAmount),
    profit: years.profit.map(parseAmount),
    partnerPay: years.partnerPay.map(parseAmount),
    marketSalary: parseAmount(marketSalary),
    period,
    ownerMultiple: [parseMultiple(multiples.ownerLow), parseMultiple(multiples.ownerHigh)],
    revenueMultiple: [parseMultiple(multiples.revenueLow), parseMultiple(multiples.revenueHigh)],
  }), [years, marketSalary, period, multiples])

  const money = (value: number) => formatMoney(value, currency, locale)
  const range = (value: readonly [number, number] | null) => value ? `${money(value[0])} – ${money(value[1])}` : '–'
  const setYear = (row: Row, index: number, value: string) => setYears(previous => ({ ...previous, [row]: previous[row].map((item, i) => (i === index ? value : item)) }))
  const reset = () => {
    setYears({ revenue: emptyYears, profit: emptyYears, partnerPay: emptyYears })
    setMarketSalary('')
    setPeriod('weighted')
    setMultiples(initialMultiples(locale))
    setRisks([])
  }
  const multipleLabels = { ownerLow: t.ownerFrom, ownerHigh: `${t.ownerFrom} … ${t.to}`, revenueLow: t.revenueFrom, revenueHigh: `${t.revenueFrom} … ${t.to}` } as const
  // Unreadable entries are left out of the calculation and named visibly.
  const invalidFields = [
    ...rows.flatMap(row => years[row].flatMap((value, index) => (readAmount(value).kind === 'invalid' ? [`${t[row]} – ${t.years[index]}`] : []))),
    ...(readAmount(marketSalary).kind === 'invalid' ? [t.marketSalary] : []),
    ...(Object.keys(multiples) as (keyof typeof multiples)[]).filter(key => readMultiple(multiples[key]).kind === 'invalid').map(key => multipleLabels[key]),
  ]
  const warning = result.nonPositiveEarnings ? t.warnNonPositive : result.empty ? t.warnEmpty : ''
  const checkedRisks = riskItems.filter(risk => risks.includes(risk.id))

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <form onSubmit={event => event.preventDefault()} autoComplete="off" aria-labelledby="valuation-calculator-title" data-testid="valuation-form" className="min-w-0">
        <fieldset className="min-w-0 border-t border-navy/15 pt-4">
          <legend className="pt-2 font-medium text-navy">{t.figuresLegend}</legend>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[30rem] border-collapse text-sm">
              <thead>
                <tr>
                  <th scope="col" className="w-2/5 p-1" ><span className="sr-only">{t.figuresLegend}</span></th>
                  {t.years.map(year => <th key={year} scope="col" className="p-1 text-left font-medium text-navy/70">{year}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map(row => (
                  <tr key={row}>
                    <th scope="row" className="p-1 pr-3 text-left align-middle font-normal text-navy">{t[row]}</th>
                    {[0, 1, 2].map(index => (
                      <td key={index} className="p-1">
                        <input
                          id={`${id}-${row}-${index}`}
                          name={`${row}-${index}`}
                          inputMode="decimal"
                          aria-label={`${t[row]} – ${t.years[index]}`}
                          aria-invalid={readAmount(years[row][index]).kind === 'invalid' || undefined}
                          value={years[row][index]}
                          onChange={event => setYear(row, index, event.target.value)}
                          className={inputClass}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-navy/60">{t.emptyYears}</p>
        </fieldset>

        <fieldset className="min-w-0 mt-8 border-t border-navy/15 pt-4">
          <legend className="pt-2 font-medium text-navy">{t.adjustmentsLegend}</legend>
          <label className={labelClass} htmlFor={`${id}-salary`}>{t.marketSalary}</label>
          <input id={`${id}-salary`} name="marketSalary" inputMode="decimal" aria-invalid={readAmount(marketSalary).kind === 'invalid' || undefined} value={marketSalary} onChange={event => setMarketSalary(event.target.value)} className={inputClass} />
          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_10rem]">
            <div>
              <label className={labelClass} htmlFor={`${id}-period`}>{t.period}</label>
              <select id={`${id}-period`} name="period" value={period} onChange={event => setPeriod(event.target.value as PeriodMode)} className={inputClass}>
                <option value="weighted">{t.periods.weighted}</option>
                <option value="average">{t.periods.average}</option>
                <option value="latest">{t.periods.latest}</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor={`${id}-currency`}>{t.currency}</label>
              <select id={`${id}-currency`} name="currency" value={currency} onChange={event => setCurrency(event.target.value as Currency)} className={inputClass}>
                {currencies.map(code => <option key={code} value={code}>{code}</option>)}
              </select>
            </div>
          </div>
        </fieldset>

        <fieldset className="min-w-0 mt-8 border-t border-navy/15 pt-4">
          <legend className="pt-2 font-medium text-navy">{t.multiplesLegend}</legend>
          <div className="grid grid-cols-2 gap-4">
            {([['ownerLow', t.ownerFrom], ['ownerHigh', t.to], ['revenueLow', t.revenueFrom], ['revenueHigh', t.to]] as const).map(([key, label]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`${id}-${key}`}>{label}</label>
                <input id={`${id}-${key}`} name={key} inputMode="decimal" aria-invalid={readMultiple(multiples[key]).kind === 'invalid' || undefined} value={multiples[key]} onChange={event => setMultiples(previous => ({ ...previous, [key]: event.target.value }))} className={inputClass} />
              </div>
            ))}
          </div>
        </fieldset>

        <fieldset className="min-w-0 mt-8 border-t border-navy/15 pt-4">
          <legend className="pt-2 font-medium text-navy">{t.risksLegend}</legend>
          <div className="mt-3 space-y-2">
            {riskItems.map(risk => (
              <label key={risk.id} className="flex min-h-11 items-start gap-3 text-navy">
                <input
                  type="checkbox"
                  name={risk.id}
                  checked={risks.includes(risk.id)}
                  onChange={event => setRisks(previous => event.target.checked ? [...previous, risk.id] : previous.filter(item => item !== risk.id))}
                  className="mt-1 size-5 shrink-0 accent-navy"
                />
                <span>{risk.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <button type="button" onClick={reset} className="mt-6 min-h-11 text-sm text-navy underline underline-offset-4 hover:text-gold">{t.reset}</button>
      </form>

      <aside className="self-start rounded-md bg-cream p-6 lg:sticky lg:top-28" aria-live="polite" data-testid="valuation-result">
        <p className="text-sm text-navy/70">{t.resultOwner}</p>
        <p className="mt-1 text-3xl font-semibold leading-tight text-navy md:text-4xl" data-testid="valuation-owner-range">
          {result.ownerRange ? <mark className="bg-gold/40 px-1 text-navy">{range(result.ownerRange)}</mark> : '–'}
        </p>
        <p className="mt-5 text-sm text-navy/70">{t.resultRevenue}</p>
        <p className="mt-1 text-xl font-medium text-navy md:text-2xl" data-testid="valuation-revenue-range">{range(result.revenueRange)}</p>
        <dl className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-2 border-t border-navy/15 pt-4 text-sm">
          <dt className="text-navy/70">{t.revenueRow}</dt><dd className="text-right font-medium text-navy">{result.revenue === null ? '–' : money(result.revenue)}</dd>
          <dt className="text-navy/70">{t.earningsRow}</dt><dd className="text-right font-medium text-navy" data-testid="valuation-owner-earnings">{result.ownerEarnings === null ? '–' : money(result.ownerEarnings)}</dd>
          <dt className="text-navy/70">{t.marginRow}</dt><dd className="text-right font-medium text-navy">{result.margin === null ? '–' : `${new Intl.NumberFormat(intlLocale[locale]).format(Math.round(result.margin))} %`}</dd>
        </dl>
        {invalidFields.length > 0 && <div className="mt-4 rounded border border-red-700/40 bg-white p-3 text-sm text-red-800" role="alert" data-testid="valuation-invalid"><p className="font-medium">{t.warnInvalid}</p><ul className="mt-1 list-disc pl-5">{invalidFields.map(field => <li key={field}>{field}</li>)}</ul></div>}
        {warning && <p className="mt-4 text-sm font-medium text-navy" role="status">{warning}</p>}
        {checkedRisks.length > 0 && (
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-navy/80">
            {checkedRisks.map(risk => <li key={risk.id}><strong className="font-medium text-navy">{risk.label}:</strong> {risk.message}</li>)}
          </ul>
        )}
        <p className="mt-5 text-sm leading-relaxed text-navy/60">{t.resultNote}</p>
      </aside>
    </div>
  )
}
