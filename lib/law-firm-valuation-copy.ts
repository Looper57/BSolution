import type { Locale } from '@/lib/i18n/config'
import type { Currency, ValuationSourceId } from '@/lib/law-firm-valuation'

// Native copy for every locale; no fallback between languages. Multiples
// come from US and UK sources and the page says so. No real firm or deal is
// described: the worked examples are invented and labelled as such.

export interface Point { title: string; text: string; sources?: readonly ValuationSourceId[] }
export interface ScenarioRow { situation: string; inputs: string; calculation: string; result: string }
/** Formats an amount given in the scenario base unit (CZK) in the page currency. */
export type ScenarioMoney = (czkBase: number) => string

export interface ValuationCopy {
  meta: { title: string; description: string; ogLocale: string; imageAlt: string }
  currency: Currency
  /** Factor converting the CZK-based worked examples into the page currency. */
  scenarioScale: number
  breadcrumb: { label: string; home: string; page: string }
  eyebrow: string
  h1: string
  answer: string
  lead: string
  calc: {
    title: string
    privacy: string
    figuresLegend: string
    years: readonly [string, string, string]
    revenue: string
    profit: string
    partnerPay: string
    emptyYears: string
    adjustmentsLegend: string
    marketSalary: string
    period: string
    periods: { weighted: string; average: string; latest: string }
    currency: string
    multiplesLegend: string
    ownerFrom: string
    revenueFrom: string
    to: string
    risksLegend: string
    resultOwner: string
    resultRevenue: string
    revenueRow: string
    earningsRow: string
    marginRow: string
    warnNonPositive: string
    warnEmpty: string
    warnInvalid: string
    resultNote: string
    reset: string
  }
  risks: readonly { id: string; label: string; message: string }[]
  why: { title: string; items: readonly Point[] }
  higher: { title: string; realTitle: string; real: readonly string[]; unrealTitle: string; unreal: readonly string[] }
  exceptions: { title: string; intro: string; items: readonly Point[]; note: string }
  scenarios: { title: string; note: string; headers: readonly [string, string, string, string]; rows: (m: ScenarioMoney) => readonly ScenarioRow[] }
  prepare: { title: string; items: readonly Point[]; note: string }
  how: { title: string; steps: readonly Point[] }
  jurisdiction: { title: string; paragraphs: readonly string[] }
  faq: { title: string; items: readonly { question: string; answer: string }[] }
  sources: { title: string; items: readonly { text: string; ids: readonly ValuationSourceId[] }[] }
  process: { title: string; items: readonly string[] }
  contact: { title: string; text: string; link: string }
}

const en: ValuationCopy = {
  meta: {
    title: 'Law Firm Valuation: Calculator and Multiples',
    description: 'How much is a law firm worth? Calculate a value range from owner earnings and revenue, see which multiples apply and what to prepare for a sale.',
    ogLocale: 'en_GB',
    imageAlt: 'B Solution – law firm valuation calculator',
  },
  currency: 'EUR',
  scenarioScale: 1 / 25,
  breadcrumb: { label: 'Breadcrumb', home: 'Home', page: 'Law firm valuation' },
  eyebrow: 'Selling a law firm · Valuation guide',
  h1: 'How much is a law firm worth?',
  answer: 'A small law firm that depends on its partner usually sells for about 2–3 times its annual adjusted profit: profit plus the partner’s pay, minus a market salary for a lawyer who would replace the partner. More than 3 times is realistic only for a well-positioned firm (3–4 times) or a larger, managed firm valued on EBITDA (3–6 times; in the UK 5–8 times in sales to investors); revenue × 0.5–1.0 serves only as a cross-check.',
  lead: 'The calculator below works out both figures from your profit and loss statement. It shows what the number is based on, so that a seller starts negotiations with a realistic expectation rather than a hope.',
  calc: {
    title: 'Calculator: indicative value of a law firm',
    privacy: 'The calculation runs only in your browser. Nothing you type is sent to B Solution or stored on a server.',
    figuresLegend: 'Figures from the profit and loss statement',
    years: ['Year −2', 'Year −1', 'Latest year'],
    revenue: 'Revenue',
    profit: 'Profit before tax',
    partnerPay: 'Partner’s pay booked as a cost (salary, bonuses, personal expenses paid by the firm)',
    emptyYears: 'Empty years are skipped. Profit distributions (dividends) do not belong here; they are already part of the profit.',
    adjustmentsLegend: 'Adjustments',
    marketSalary: 'Annual market salary of a lawyer who would replace the partner',
    period: 'Period to calculate from',
    periods: { weighted: 'Weighted 3-year average (3 : 2 : 1, latest year counts most)', average: 'Simple 3-year average', latest: 'Latest year only (12 months)' },
    currency: 'Currency',
    multiplesLegend: 'Multiples (pre-filled from the sources below)',
    ownerFrom: 'Owner earnings × from',
    revenueFrom: 'Revenue × from',
    to: 'to',
    risksLegend: 'Risks and strengths (warnings only; they do not change the figure)',
    resultOwner: 'Indicative value from owner earnings',
    resultRevenue: 'Cross-check from revenue',
    revenueRow: 'Annual revenue (chosen period)',
    earningsRow: 'Annual owner earnings',
    marginRow: 'Owner earnings margin',
    warnNonPositive: 'After deducting a market salary, owner earnings are zero or negative. A value based on profit then makes no sense; a buyer would pay at most for clients who actually transfer.',
    warnEmpty: 'Enter revenue or profit for at least one year.',
    warnInvalid: 'These entries cannot be read unambiguously and are left out of the calculation. Type whole amounts such as 1500000, 1 500 000, 1,500,000 or 1.500.000, and multiples such as 2.5 or 2,5:',
    resultNote: 'Before a price: deduct net debt, add collectable work in progress and receivables. Part of the price usually depends on how many clients stay.',
    reset: 'Clear the calculator',
  },
  risks: [
    { id: 'client-concentration', label: 'One client accounts for a large share of revenue', message: 'Expect the lower end of the multiple and a deferred payment linked to keeping this client.' },
    { id: 'personal-clients', label: 'Clients are tied mainly to the partner personally', message: 'A US practice-management column on family-law practices suggests that where goodwill is personal to the lawyer, the multiple may be 0.75 × revenue or less, sometimes zero (ISBA, 2014). Part of the price is then usually paid according to retained revenue, and the partner stays through the handover.' },
    { id: 'contract-lawyers', label: 'Lawyers only cooperate, without non-solicitation agreements', message: 'A buyer will not count their clients in the price until new agreements are in place.' },
    { id: 'partner-leaving', label: 'The partner wants to leave immediately after the sale', message: 'Buyers then usually offer a lower price or a larger deferred part. Investors in particular want key lawyers to stay through a transition period.' },
    { id: 'no-statements', label: 'Profit and loss statements are not documented or accounts are missing', message: 'Without documented figures the result is only an estimate. A buyer will want to see them before signing.' },
    { id: 'recurring', label: 'Most revenue is recurring (retainers, long-standing clients)', message: 'A strength: it supports the upper part of the range.' },
  ],
  why: {
    title: 'Why the price is calculated this way',
    items: [
      { title: 'A buyer pays for future profit it keeps, not for revenue.', text: 'Two firms with the same revenue can have completely different profits. That is why revenue is only a cross-check.' },
      { title: 'The multiple is the number of years in which the purchase pays back.', text: 'For a small firm that is roughly 2–3 years of profit. The buyer carries the risk that clients leave with the partner and does not want to wait longer.' },
      { title: 'The partner’s pay is adjusted to a market salary.', text: 'If the partner draws little, the firm’s profit looks higher than what a buyer will really get, because the buyer must pay someone for that work. If the partner draws a lot, the opposite applies.' },
      { title: 'Clients tied to one person lower the price.', text: 'Clients choose their lawyer and cannot be “sold” with the firm. Part of the price is therefore often paid only according to retained revenue, and the partner stays during the handover.' },
      { title: 'A larger, managed firm earns a higher multiple', text: '(3–6 × EBITDA), because its income does not rest on one person.', sources: ['eton', 'leanlaw'] },
    ],
  },
  higher: {
    title: 'More than 3 × owner earnings: when it is realistic and when it is not',
    realTitle: 'A multiple above about 3 × annual owner earnings is realistic when:',
    real: [
      'the firm is run as a business and income does not rest on one person (several partners, its own business development, processes). It is then valued on EBITDA at 3–6 times; in the UK, firms bought by private equity entrants and listed groups have reached 5–8 times profit;',
      'most revenue is recurring: retainers, long-term corporate clients, compliance and regulatory work;',
      'revenue is spread across many clients and no single client accounts for a large share of it;',
      'the buyer is strategic: it gains a practice area, a market or a team it would otherwise build for years;',
      'profit and revenue are growing and documented by statements for several years.',
    ],
    unrealTitle: 'It is not realistic when:',
    unreal: [
      'the firm rests on one partner who wants to leave soon;',
      'one client makes up a large part of revenue;',
      'revenue or profit is falling, or comes from one-off work (a single large dispute);',
      'the figures are not documented or accounts are missing;',
      'the team consists largely of contract lawyers who can leave with clients.',
    ],
  },
  exceptions: {
    title: 'Exceptions to the standard calculation',
    intro: 'The calculation above is the standard for an ordinary sale. These situations follow different rules:',
    items: [
      { title: 'Merger of two firms:', text: 'commentators on law firm combinations note that typically no cash changes hands. In practice, the partners instead agree the ratio of equity or profit shares according to what each side brings (revenue, profit, clients, people).', sources: ['adamSmith'] },
      { title: 'A team moving to another firm:', text: 'in practice there is usually no purchase price. The terms of entry are negotiated instead: profit share, remuneration and, where agreed, a payment for clients who actually move.' },
      { title: 'Retirement or a sudden sale (illness, death):', text: 'the seller has a weaker position and clients are harder to hand over. The price tends to be at the lower limit. One US column reports that a few family-law practices in the Chicago area sold for 0.33 × gross revenue. In the Czech Republic only a lawyer can inherit a share in a law firm company; other heirs receive a settlement.', sources: ['isba', 'czechBarAct'] },
      { title: 'Sale to your own associate:', text: 'the associate often buys the firm gradually, share by share over several years, and the seller sometimes finances part of the price. Handing over clients tends to be smoother because the buyer already knows them.', sources: ['isbaAssociate'] },
      { title: 'Selling only the client base without the firm:', text: 'clients cannot be transferred without their consent, nor can files covered by professional secrecy. Payment is therefore made only for clients who move, usually in stages.' },
      { title: 'A buyer who is not a lawyer (investor):', text: 'in the Czech Republic such a buyer cannot acquire a share in a law firm company. In the UK and in some US states this is possible through other structures; in the UK, private equity entrants and listed firms have paid 5–8 × profit. They want key lawyers to stay after the deal, with earn-outs and transition periods.', sources: ['czechBarAct', 'armstrongWatson', 'msoSuccession'] },
      { title: 'A specialised area with barriers to entry', text: '(for example regulated financial services): in M&A generally, strategic buyers are often willing to pay more because they can realise synergies. For a law firm this holds only if the know-how and client relationships stay after the partner leaves.', sources: ['cfi'] },
    ],
    note: 'Where no source is given, the point describes common transaction practice, not a rule. The actual price is always set by negotiation and documented figures.',
  },
  scenarios: {
    title: 'Worked examples',
    note: 'Invented figures for illustration, not real firms. The multiples are taken from the sources below.',
    headers: ['Situation', 'Inputs (annual)', 'Calculation', 'Indicative value'],
    rows: m => [
      { situation: 'A sole practitioner sells the client base', inputs: `revenue ${m(3e6)}; profit after own pay ${m(3e5)}; own pay ${m(1.5e6)}; market salary of a replacement ${m(1.2e6)}`, calculation: `owner earnings ${m(6e5)} × 1.5–2.5; cross-check ${m(3e6)} × 0.33–0.75 (illustrative band for clients tied to the person, see ISBA below)`, result: `${m(9e5)}–${m(1.5e6)}, mostly as a deferred payment for clients retained` },
      { situation: 'A small firm: a partner and three associates', inputs: `revenue ${m(1e7)}; profit ${m(1.5e6)}; partner’s pay ${m(1.8e6)}; market salary ${m(1.8e6)}`, calculation: `owner earnings ${m(1.5e6)} × 2–3; cross-check ${m(1e7)} × 0.5–1.0 = ${m(5e6)}–${m(1e7)}`, result: `${m(3e6)}–${m(4.5e6)}. Revenue would suggest more, but the low margin lowers the price.` },
      { situation: 'A team with one practice area moves to another firm', inputs: `the team’s clients with revenue of ${m(6e6)}`, calculation: `Often no purchase price; the terms of entry are negotiated (profit share, remuneration). If a price is paid, then only for clients who really move: ${m(6e6)} × 0.33–0.75 (illustrative band).`, result: `up to ${m(1.98e6)}–${m(4.5e6)}, paid in stages as clients move` },
      { situation: 'A larger managed firm', inputs: `revenue ${m(6e7)}; EBITDA after market salaries for the partners ${m(9e6)}`, calculation: `${m(9e6)} × 3–6`, result: `${m(2.7e7)}–${m(5.4e7)}` },
    ],
  },
  prepare: {
    title: 'What to prepare before you start',
    items: [
      { title: 'Profit and loss statements for the last 3 years:', text: 'the revenue line and profit before tax. A balance sheet is not enough; it does not show revenue or profit before tax.' },
      { title: 'The partner’s pay for each year:', text: 'salary, bonuses and personal expenses paid by the firm (car, phone). Profit distributions do not belong here.' },
      { title: 'A market salary', text: 'for a lawyer who would take over the partner’s work. The buyer will have to pay it.' },
      { title: 'For talks with a buyer:', text: 'revenue by client (the share of the largest), by practice area and by lawyer; agreements with lawyers and associates; work in progress, receivables and debts.' },
    ],
    note: 'Without actual profit and the partner’s pay, the result is only a guess. For a seller, the key question is how much the firm earns without them.',
  },
  how: {
    title: 'How the calculation works',
    steps: [
      { title: 'Annual owner earnings', text: '= profit before tax + partner’s pay − market salary of a replacement. Pay is adjusted for each year separately. The buyer sees what the firm earns once it pays an ordinary salary for the partner’s work.' },
      { title: 'Period:', text: 'latest year, simple average or weighted 3-year average (3 : 2 : 1). Sources differ: revenue is commonly taken for the last 12 months, profit as a weighted multi-year average with the latest year counting most.' },
      { title: 'Value', text: '= annual owner earnings × multiple. A multiple of 2 means the buyer pays two years of profit. Cross-check: revenue × 0.5–1.0.' },
      { title: 'Then:', text: 'deduct net debt and add collectable work in progress and receivables. Part of the price usually depends on how many clients stay.' },
    ],
  },
  jurisdiction: {
    title: 'Who may buy a law firm: professional rules come first',
    paragraphs: [
      'The multiples on this page come from the United States and the United Kingdom. They have not been verified on transactions in the Czech Republic, Germany or Poland, so treat them as a starting point for negotiation, not as a market price.',
      'Professional rules limit who may own a law firm. In the Czech Republic, only lawyers may be partners in a law firm company and only a lawyer can inherit a share (Act No. 85/1996 Coll., on the Legal Profession, Section 15). Other countries have their own professional rules on ownership.',
      'A client base is not property that can be sold: clients choose their lawyer themselves, and files covered by professional secrecy can be handed over only with the client’s consent.',
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      { question: 'How much is a small law firm worth?', answer: 'Usually about 2–3 times annual owner earnings, meaning profit plus the partner’s pay minus a market salary for a replacement lawyer. Revenue × 0.5–1.0 is only a cross-check, because firms with the same revenue can have very different profits.' },
      { question: 'What are owner earnings (SDE)?', answer: 'Seller’s discretionary earnings: profit before tax plus the owner’s pay booked as a cost, minus the market salary of a lawyer who would do the owner’s work. It shows what the firm earns for a buyer who must pay someone for that work.' },
      { question: 'When can a law firm sell for more than 3 times owner earnings?', answer: 'When it is well positioned (3–4 times owner earnings) or a larger, managed firm whose income does not depend on one partner, with recurring revenue spread across many clients and documented growth. Such firms are valued on EBITDA at around 3–6 times; in the UK, private equity entrants and listed groups have paid 5–8 times profit.' },
      { question: 'Why is part of the price often paid later?', answer: 'Clients choose their lawyer personally and may leave after a sale. Buyers therefore often link part of the price to retained revenue (an earn-out) and ask the partner to stay through the handover.' },
      { question: 'Who can buy a law firm in the Czech Republic?', answer: 'Only lawyers may be partners in a Czech law firm company (Act No. 85/1996 Coll., Section 15), and only a lawyer can inherit a share. An investor who is not a lawyer cannot buy a share.' },
      { question: 'What should I prepare before selling my law firm?', answer: 'Profit and loss statements for three years, the partner’s pay for each year, a realistic market salary for a replacement, and revenue broken down by client, practice area and lawyer. Add agreements with lawyers, work in progress, receivables and debts.' },
      { question: 'Is my enquiry about selling confidential?', answer: 'Yes. Your name, your firm’s name and your contact details are not published and are used only for internal contact within B Solution and LawBridge. All communication with interested parties goes through us, and we connect and introduce the parties only after both have agreed. We process personal data in line with the GDPR and do not share it without consent.' },
    ],
  },
  sources: {
    title: 'Sources of the multiples',
    items: [
      { text: 'Owner earnings (SDE) of small firms: 1.50–2.26 × between the bottom and top quartile of sales, median 1.78 × (BizBuySell); 2.44–2.84 ×, well-positioned firms 3–4 × (LeanLaw). The calculator’s default range is 1.5–3 ×.', ids: ['bizbuysell', 'leanlaw'] },
      { text: 'Revenue: actual sales 2021–2025 had a median of 0.68 × and an upper quartile of 0.97 × (BizBuySell); commonly 0.5–1.5 × (Eton VS, LeanLaw). A 2014 US column on family-law practices: where goodwill is personal, 0.75 × or less, sometimes zero; a few Chicago family-law practices sold for 0.33 × (ISBA).', ids: ['bizbuysell', 'eton', 'leanlaw', 'isba'] },
      { text: 'Larger managed firms: 3–6 × EBITDA (Eton VS, LeanLaw). UK: maintainable earnings after a notional partner salary, 2–4 × for larger stable firms, 5–8 × in deals with private equity entrants and listed firms (Armstrong Watson).', ids: ['eton', 'leanlaw', 'armstrongWatson'] },
      { text: 'All multiples come from the US and the UK and have not been verified on Czech, German or Polish transactions. Czech Republic: only a lawyer may own a share in a law firm company (Act No. 85/1996 Coll., Section 15).', ids: ['czechBarAct'] },
    ],
  },
  process: {
    title: 'How it works with us',
    items: [
      'The calculator is indicative and does not commit you to anything. It calculates only in your browser.',
      'If you want to sell a law firm, a team or your own practice, you can contact us. Your name, your firm’s name and your contact details are not published; they are used only for internal contact within B Solution and LawBridge.',
      'All communication with interested parties goes through us, in both directions. Only after both parties have agreed do we connect them and introduce them to each other. We then guide you through the whole process.',
      'We process personal data in line with the GDPR and do not share it without consent.',
    ],
  },
  contact: {
    title: 'Considering a sale, a merger or a move to a larger firm?',
    text: 'B Solution speaks confidentially with partners, teams and smaller law firms about their next step.',
    link: 'Arrange a confidential conversation',
  },
}

const cs: ValuationCopy = {
  meta: {
    title: 'Jaká je hodnota advokátní kanceláře? Kalkulačka',
    description: 'Jaká je hodnota advokátní kanceláře? Kalkulačka spočítá pásmo ceny ze zisku pro vlastníka a z tržeb a ukáže, co si před prodejem připravit.',
    ogLocale: 'cs_CZ',
    imageAlt: 'B Solution – kalkulačka hodnoty advokátní kanceláře',
  },
  currency: 'CZK',
  scenarioScale: 1,
  breadcrumb: { label: 'Drobečková navigace', home: 'Úvod', page: 'Hodnota advokátní kanceláře' },
  eyebrow: 'Prodej advokátní kanceláře · Ocenění',
  h1: 'Jaká je hodnota advokátní kanceláře?',
  answer: 'Malá advokátní kancelář, která stojí na partnerovi, se obvykle prodává za 2–3násobek ročního upraveného zisku: zisk + odměna partnera − tržní mzda advokáta, který by ho nahradil. Víc než 3násobek je reálný jen u dobře postavené kanceláře (3–4×) nebo u větší řízené kanceláře oceňované z EBITDA (3–6×; ve Velké Británii při prodeji investorům 5–8×); tržby × 0,5–1,0 slouží jen jako kontrola.',
  lead: 'Kalkulačka níže spočítá obě čísla z výkazu zisku a ztráty. Ukazuje, z čeho výsledek vychází, aby prodávající šel do jednání s reálnou představou, ne s přáním.',
  calc: {
    title: 'Kalkulačka: orientační hodnota advokátní kanceláře',
    privacy: 'Výpočet probíhá jen ve vašem prohlížeči. Nic z toho, co zadáte, se neodesílá do B Solution ani neukládá na server.',
    figuresLegend: 'Čísla z výkazu zisku a ztráty',
    years: ['Rok −2', 'Rok −1', 'Poslední rok'],
    revenue: 'Tržby',
    profit: 'Zisk před zdaněním',
    partnerPay: 'Odměna partnera v nákladech firmy (mzda, bonusy, osobní náklady)',
    emptyYears: 'Prázdné roky se vynechají. Podíly na zisku (dividendy) sem nepatří, jsou už v zisku.',
    adjustmentsLegend: 'Úpravy',
    marketSalary: 'Roční tržní mzda advokáta, který by partnera nahradil',
    period: 'Z jakého období počítat',
    periods: { weighted: 'Vážený průměr 3 let (3 : 2 : 1, poslední rok nejvíc)', average: 'Prostý průměr 3 let', latest: 'Jen poslední rok (12 měsíců)' },
    currency: 'Měna',
    multiplesLegend: 'Násobky (předvyplněno podle zdrojů dole)',
    ownerFrom: 'Zisk pro vlastníka × od',
    revenueFrom: 'Tržby × od',
    to: 'do',
    risksLegend: 'Rizika a silné stránky (jen upozornění, do čísla nevstupují)',
    resultOwner: 'Orientační hodnota ze zisku pro vlastníka',
    resultRevenue: 'Kontrola z tržeb',
    revenueRow: 'Roční tržby (zvolené období)',
    earningsRow: 'Roční zisk pro vlastníka',
    marginRow: 'Marže zisku pro vlastníka',
    warnNonPositive: 'Zisk pro vlastníka je po odečtení tržní mzdy nulový nebo záporný. Hodnota ze zisku pak nedává smysl, kupec platí nanejvýš za klienty, kteří opravdu přejdou.',
    warnEmpty: 'Zadejte aspoň tržby nebo zisk za jeden rok.',
    warnInvalid: 'Tyto údaje nejde jednoznačně přečíst, a proto nejsou ve výpočtu. Částky pište celé, např. 1500000, 1 500 000, 1.500.000 nebo 1,500,000, násobky např. 2,5 nebo 2.5:',
    resultNote: 'Před stanovením ceny: odečíst čistý dluh, přičíst vybratelnou rozpracovanost a pohledávky. Část ceny obvykle záleží na tom, kolik klientů zůstane.',
    reset: 'Vymazat kalkulačku',
  },
  risks: [
    { id: 'client-concentration', label: 'Jeden klient tvoří velkou část tržeb', message: 'Počítejte spíš se spodní hranicí násobku a s doplatkem vázaným na udržení tohoto klienta.' },
    { id: 'personal-clients', label: 'Klienti jsou vázaní hlavně na osobu partnera', message: 'Americký odborný sloupek o praxích rodinného práva uvádí, že když klientela stojí na osobě advokáta, násobek může být 0,75× tržeb nebo méně, někdy i nula (ISBA, 2014). Část ceny se pak obvykle platí podle udržených tržeb a partner zůstává po dobu předání.' },
    { id: 'contract-lawyers', label: 'Advokáti jen spolupracují, bez smluv o nepřetahování klientů', message: 'Jejich klienty kupec do ceny nezapočítá, dokud nebudou nové smlouvy.' },
    { id: 'partner-leaving', label: 'Partner chce po prodeji hned odejít', message: 'Kupci pak obvykle nabízejí nižší cenu nebo větší odloženou část. Zvlášť investoři chtějí, aby klíčoví advokáti po přechodnou dobu zůstali.' },
    { id: 'no-statements', label: 'Výkazy zisku a ztráty nejsou doložené nebo chybí závěrky', message: 'Bez doložených čísel je výsledek jen odhad. Kupec je bude chtít vidět před podpisem.' },
    { id: 'recurring', label: 'Většina tržeb je opakovaná (paušály, stálí klienti)', message: 'Silná stránka: obhájí spíš horní část pásma.' },
  ],
  why: {
    title: 'Proč se cena počítá takhle',
    items: [
      { title: 'Kupec platí za budoucí zisk, který si ponechá, ne za tržby.', text: 'Dvě kanceláře se stejnými tržbami mohou mít úplně jiný zisk. Proto jsou tržby jen kontrola.' },
      { title: 'Násobek je počet let, za které se kupci nákup vrátí.', text: 'U malé kanceláře jsou to zhruba 2–3 roky zisku. Kupec nese riziko, že klienti po odchodu partnera odejdou, a déle čekat nechce.' },
      { title: 'Odměna partnera se upravuje na tržní mzdu.', text: 'Když si partner vyplácí málo, zisk firmy vypadá vyšší, než jaký kupec opravdu získá, protože za tuto práci bude muset někomu zaplatit. Když si vyplácí hodně, je to naopak.' },
      { title: 'Klienti vázaní na osobu snižují cenu.', text: 'Klient si advokáta vybírá sám a nemůže být „prodán“ s kanceláří. Proto se část ceny často platí až podle toho, kolik tržeb se udrží, a partner při předání zůstává.' },
      { title: 'Větší řízená kancelář má vyšší násobek', text: '(3–6× EBITDA, tedy zisku před úroky, daněmi a odpisy), protože její příjmy nestojí na jednom člověku.', sources: ['eton', 'leanlaw'] },
    ],
  },
  higher: {
    title: 'Víc než 3× zisku pro vlastníka: kdy je to reálné a kdy ne',
    realTitle: 'Násobek nad zhruba 3× ročního zisku pro vlastníka je reálný, když:',
    real: [
      'kancelář je řízená jako firma a příjmy nestojí na jednom člověku (několik partnerů, vlastní obchod, procesy). Pak se počítá z EBITDA 3–6×; ve Velké Británii kanceláře kupované investory a kótovanými skupinami dosáhly 5–8× zisku;',
      'většina tržeb je opakovaná: paušály, dlouhodobí firemní klienti, compliance a regulatorní agenda;',
      'tržby jsou rozložené mezi mnoho klientů a žádný netvoří velkou část tržeb;',
      'kupec je strategický: získá obor, trh nebo tým, který by si jinak budoval roky;',
      'zisk i tržby rostou a jsou doložené výkazy za několik let.',
    ],
    unrealTitle: 'Nereálný je, když:',
    unreal: [
      'kancelář stojí na jednom partnerovi, který chce brzy odejít;',
      'jeden klient tvoří velkou část tržeb;',
      'tržby nebo zisk klesají, nebo jsou jednorázové (jeden velký spor);',
      'čísla nejsou doložená, nebo chybí závěrky;',
      'tým je z velké části tvořený spolupracovníky, kteří mohou odejít i s klienty.',
    ],
  },
  exceptions: {
    title: 'Výjimky ze standardního výpočtu',
    intro: 'Výpočet výše je standard pro běžný prodej. Tyto situace se řídí jinak:',
    items: [
      { title: 'Fúze dvou kanceláří:', text: 'podle komentářů ke spojování advokátních kanceláří se obvykle neplatí hotovost. V praxi se místo toho urovná poměr podílů nebo podílů na zisku podle toho, co kdo přináší (tržby, zisk, klienti, lidé).', sources: ['adamSmith'] },
      { title: 'Přechod týmu do jiné kanceláře:', text: 'v praxi obvykle bez kupní ceny. Řeší se podmínky vstupu: podíl na zisku, odměny, případně platba za klienty, kteří opravdu přejdou.' },
      { title: 'Odchod do důchodu nebo náhlý prodej (nemoc, úmrtí):', text: 'prodávající má slabší pozici a klienti se hůř předávají. Cena bývá u spodní hranice. Jeden americký sloupek uvádí, že několik praxí rodinného práva v Chicagu se prodalo za 0,33× tržeb. V ČR může podíl v advokátní společnosti zdědit jen advokát, ostatní dědicové dostanou vypořádání.', sources: ['isba', 'czechBarAct'] },
      { title: 'Prodej vlastnímu koncipientovi nebo spolupracovníkovi:', text: 'kupec často přebírá kancelář postupně, po podílech během několika let, a prodávající mu někdy část ceny úvěruje. Předání klientů bývá jistější, protože je kupec už zná.', sources: ['isbaAssociate'] },
      { title: 'Prodej jen klientely bez firmy:', text: 'klienty nelze převést bez jejich souhlasu a spisy pod povinností mlčenlivosti také ne. Platí se tedy jen za klienty, kteří přejdou, obvykle postupně.' },
      { title: 'Kupec, který není advokát (investor):', text: 'v ČR podíl v advokátní společnosti koupit nemůže. Ve Velké Británii a v některých státech USA to jinými strukturami jde; ve Velké Británii investoři a kótované skupiny platili 5–8× zisku. Chtějí ale, aby klíčoví advokáti po transakci zůstali, s doplatky (earn-out) a přechodným obdobím.', sources: ['czechBarAct', 'armstrongWatson', 'msoSuccession'] },
      { title: 'Specializovaná oblast s bariérou vstupu', text: '(např. regulované finanční služby): obecně v M&A strategičtí kupci často zaplatí víc, protože mohou využít synergie. U advokátní kanceláře to platí jen tehdy, když know-how a vztahy s klienty zůstanou i po odchodu partnera.', sources: ['cfi'] },
    ],
    note: 'Kde není uveden zdroj, jde o popis obvyklé praxe transakcí, ne o pravidlo. Konkrétní cenu vždy určí jednání a doložená čísla.',
  },
  scenarios: {
    title: 'Modelové situace',
    note: 'Vymyšlená čísla pro ilustraci, ne skutečné kanceláře. Násobky jsou ze zdrojů níže.',
    headers: ['Situace', 'Vstupy (ročně)', 'Výpočet', 'Orientační hodnota'],
    rows: m => [
      { situation: 'Samostatný advokát prodává klientelu', inputs: `tržby ${m(3e6)}; zisk po jeho odměně ${m(3e5)}; odměna ${m(1.5e6)}; tržní mzda náhradníka ${m(1.2e6)}`, calculation: `zisk pro vlastníka ${m(6e5)} × 1,5–2,5; kontrola ${m(3e6)} × 0,33–0,75 (ilustrativní pásmo pro klienty vázané na osobu, viz ISBA níže)`, result: `${m(9e5)}–${m(1.5e6)}, většina jako doplatek podle udržených klientů` },
      { situation: 'Malá kancelář: partner a 3 koncipienti', inputs: `tržby ${m(1e7)}; zisk ${m(1.5e6)}; odměna partnera ${m(1.8e6)}; tržní mzda ${m(1.8e6)}`, calculation: `zisk pro vlastníka ${m(1.5e6)} × 2–3; kontrola ${m(1e7)} × 0,5–1,0 = ${m(5e6)}–${m(1e7)}`, result: `${m(3e6)}–${m(4.5e6)}. Tržby by ukázaly víc, ale nízká marže cenu snižuje.` },
      { situation: 'Tým s jednou oblastí přechází do jiné kanceláře', inputs: `klienti týmu s tržbami ${m(6e6)}`, calculation: `Často se neplatí kupní cena, řeší se podmínky vstupu (podíl na zisku, odměny). Když se cena platí, tak jen za klienty, kteří opravdu přejdou: ${m(6e6)} × 0,33–0,75 (ilustrativní pásmo).`, result: `do ${m(1.98e6)}–${m(4.5e6)}, vypláceno postupně podle přechodu klientů` },
      { situation: 'Větší řízená kancelář', inputs: `tržby ${m(6e7)}; EBITDA po tržní mzdě partnerů ${m(9e6)}`, calculation: `${m(9e6)} × 3–6`, result: `${m(2.7e7)}–${m(5.4e7)}` },
    ],
  },
  prepare: {
    title: 'Co si připravit, než začnete',
    items: [
      { title: 'Výkaz zisku a ztráty za poslední 3 roky:', text: 'řádky „Tržby z prodeje výrobků a služeb“ a „Výsledek hospodaření před zdaněním“. Rozvaha nestačí, neukazuje tržby ani zisk před zdaněním.' },
      { title: 'Odměna partnera za každý rok:', text: 'mzda, bonusy a osobní náklady placené firmou (auto, telefon). Podíly na zisku sem nepatří.' },
      { title: 'Tržní mzda advokáta,', text: 'který by práci partnera převzal. Kupec ji bude muset platit.' },
      { title: 'Pro jednání s kupcem:', text: 'tržby podle klientů (podíl největšího), podle oblastí a podle lidí; smlouvy s advokáty a koncipienty; rozpracovanost, pohledávky a dluhy.' },
    ],
    note: 'Bez skutečného zisku a odměny partnera je výsledek jen odhad. Pro prodávajícího je hlavní otázka, kolik kancelář vydělá bez něj.',
  },
  how: {
    title: 'Jak výpočet funguje',
    steps: [
      { title: 'Roční zisk pro vlastníka', text: '= zisk před zdaněním + odměna partnera − tržní mzda náhradníka. Odměna se upravuje za každý rok zvlášť. Kupec tak vidí, kolik kancelář vydělá, když za práci partnera zaplatí běžnou mzdu.' },
      { title: 'Období:', text: 'poslední rok, prostý průměr, nebo vážený průměr 3 let (3 : 2 : 1). Zdroje se liší: pro tržby se běžně bere posledních 12 měsíců, u zisku vážený průměr více let s největší vahou posledního roku.' },
      { title: 'Hodnota', text: '= roční zisk pro vlastníka × násobek. Násobek 2 znamená, že kupec zaplatí dvouletý zisk. Kontrola: tržby × 0,5–1,0.' },
      { title: 'Potom:', text: 'odečíst čistý dluh, přičíst vybratelnou rozpracovanost a pohledávky. Část ceny obvykle záleží na tom, kolik klientů zůstane.' },
    ],
  },
  jurisdiction: {
    title: 'Kdo smí advokátní kancelář koupit: nejdřív profesní pravidla',
    paragraphs: [
      'Násobky na této stránce pocházejí z USA a Velké Británie. Na transakcích v České republice, Německu ani Polsku ověřené nejsou, berte je proto jako výchozí bod jednání, ne jako tržní cenu.',
      'Profesní předpisy omezují, kdo smí advokátní kancelář vlastnit. V ČR mohou být společníky advokátní společnosti jen advokáti a podíl může zdědit jen advokát (zákon č. 85/1996 Sb., o advokacii, § 15). V jiných státech platí pro vlastnictví advokátních kanceláří jejich vlastní profesní pravidla.',
      'Klientela není majetek, který lze prodat: klient si advokáta vybírá sám a spisy pod povinností mlčenlivosti lze předat jen s jeho souhlasem.',
    ],
  },
  faq: {
    title: 'Časté otázky',
    items: [
      { question: 'Jaká je hodnota advokátní kanceláře a jak se počítá?', answer: 'Malá kancelář, která stojí na partnerovi, se obvykle prodává zhruba za 2–3násobek ročního zisku pro vlastníka, tedy zisku + odměny partnera − tržní mzdy náhradníka. Tržby × 0,5–1,0 jsou jen kontrola, protože kanceláře se stejnými tržbami mohou mít velmi rozdílný zisk.' },
      { question: 'Co je zisk pro vlastníka (SDE)?', answer: 'Zisk před zdaněním plus odměna vlastníka zaúčtovaná v nákladech, minus tržní mzda advokáta, který by jeho práci dělal. Ukazuje, kolik kancelář vydělá kupci, který za tuto práci musí někomu zaplatit.' },
      { question: 'Kdy se advokátní kancelář prodá za víc než 3× zisku pro vlastníka?', answer: 'Když je dobře postavená (3–4× zisku pro vlastníka) nebo jde o větší řízenou kancelář, jejíž příjmy nestojí na jednom partnerovi, s opakovanými tržbami rozloženými mezi mnoho klientů a doloženým růstem. Takové kanceláře se oceňují na 3–6× EBITDA; ve Velké Británii investoři a kótované skupiny platili 5–8× zisku.' },
      { question: 'Proč se část ceny často platí až později?', answer: 'Klienti si vybírají advokáta osobně a po prodeji mohou odejít. Kupci proto často vážou část ceny na udržené tržby (earn-out) a chtějí, aby partner po dobu předání zůstal.' },
      { question: 'Kdo může v ČR koupit advokátní kancelář?', answer: 'Společníky advokátní společnosti mohou být jen advokáti (zákon č. 85/1996 Sb., § 15) a podíl může zdědit jen advokát. Investor, který není advokát, podíl koupit nemůže.' },
      { question: 'Co si připravit před prodejem advokátní kanceláře?', answer: 'Výkazy zisku a ztráty za tři roky, odměnu partnera za každý rok, reálnou tržní mzdu náhradníka a tržby rozdělené podle klientů, oblastí a lidí. K tomu smlouvy s advokáty, rozpracovanost, pohledávky a dluhy.' },
      { question: 'Zůstane moje poptávka k prodeji důvěrná?', answer: 'Ano. Vaše jméno, název kanceláře a kontakty zůstávají neveřejné a slouží jen pro interní kontakt v B Solution a LawBridge. Veškerá komunikace se zájemci jde přes nás. Kontakty propojíme a strany vzájemně představíme až poté, co obě souhlasí. Osobní údaje zpracováváme podle GDPR a bez souhlasu je nesdílíme.' },
    ],
  },
  sources: {
    title: 'Zdroje násobků',
    items: [
      { text: 'Zisk pro vlastníka (SDE) u malých kanceláří: 1,50–2,26× mezi dolní a horní čtvrtinou prodejů, medián 1,78× (BizBuySell); 2,44–2,84×, dobře postavené kanceláře 3–4× (LeanLaw). Výchozí rozpětí v kalkulačce je 1,5–3×.', ids: ['bizbuysell', 'leanlaw'] },
      { text: 'Tržby: skutečné prodeje 2021–2025 medián 0,68×, horní čtvrtina 0,97× (BizBuySell); běžně 0,5–1,5× (Eton VS, LeanLaw). Americký sloupek z roku 2014 o praxích rodinného práva: když klientela stojí na osobě advokáta, 0,75× nebo méně, někdy i nula; několik praxí v Chicagu se prodalo za 0,33× (ISBA).', ids: ['bizbuysell', 'eton', 'leanlaw', 'isba'] },
      { text: 'Větší řízené kanceláře: 3–6× EBITDA (Eton VS, LeanLaw). Velká Británie: udržitelný zisk po odečtení fiktivní mzdy partnerů, 2–4× u větších stabilních kanceláří, 5–8× při prodeji investorům a kótovaným skupinám (Armstrong Watson).', ids: ['eton', 'leanlaw', 'armstrongWatson'] },
      { text: 'Všechny násobky jsou z USA a Velké Británie a na českých, německých ani polských transakcích ověřené nejsou. ČR: podíl v advokátní společnosti smí vlastnit jen advokát (zákon č. 85/1996 Sb., § 15).', ids: ['czechBarAct'] },
    ],
  },
  process: {
    title: 'Jak to u nás probíhá',
    items: [
      'Kalkulačka je orientační a k ničemu nezavazuje. Počítá jen ve vašem prohlížeči.',
      'Pokud chcete prodat kancelář, tým nebo vlastní praxi, můžete se nám ozvat. Vaše jméno, název kanceláře a kontakty zůstávají neveřejné a slouží jen pro interní kontakt v B Solution a LawBridge.',
      'Veškerá komunikace se zájemci jde přes nás, oběma směry. Kontakty propojíme a strany vzájemně představíme až poté, co obě souhlasí, a poté vás provedeme celým procesem.',
      'Osobní údaje zpracováváme podle GDPR a bez souhlasu je nesdílíme.',
    ],
  },
  contact: {
    title: 'Zvažujete prodej, fúzi nebo spojení s větší kanceláří?',
    text: 'B Solution důvěrně mluví s partnery, týmy a menšími advokátními kancelářemi o jejich dalším kroku.',
    link: 'Domluvit důvěrný rozhovor',
  },
}

const de: ValuationCopy = {
  meta: {
    title: 'Kanzlei verkaufen: Was ist die Kanzlei wert?',
    description: 'Was ist eine Anwaltskanzlei wert? Der Rechner ermittelt eine Wertspanne aus Inhabergewinn und Umsatz und zeigt, was Sie vor dem Verkauf vorbereiten.',
    ogLocale: 'de_DE',
    imageAlt: 'B Solution – Rechner für den Wert einer Anwaltskanzlei',
  },
  currency: 'EUR',
  scenarioScale: 1 / 25,
  breadcrumb: { label: 'Brotkrumennavigation', home: 'Startseite', page: 'Kanzleiwert' },
  eyebrow: 'Kanzleiverkauf · Kanzleibewertung',
  h1: 'Was ist eine Anwaltskanzlei wert?',
  answer: 'Eine kleine Anwaltskanzlei, die von ihrem Partner abhängt, wird meist für etwa das 2- bis 3-Fache ihres bereinigten Jahresgewinns verkauft: Gewinn plus Vergütung des Partners minus ein marktübliches Gehalt für einen Anwalt, der ihn ersetzen würde. Mehr als das 3-Fache ist nur bei gut aufgestellten Kanzleien (3–4-fach) oder bei größeren, geführten Kanzleien realistisch, die nach EBITDA bewertet werden (3–6-fach; in Großbritannien beim Verkauf an Investoren 5–8-fach); Umsatz × 0,5–1,0 dient nur zur Kontrolle.',
  lead: 'Der Rechner unten ermittelt beide Werte aus Ihrer Gewinn- und Verlustrechnung. Er zeigt, worauf das Ergebnis beruht, damit Verkäufer mit einer realistischen Vorstellung in die Verhandlung gehen.',
  calc: {
    title: 'Rechner: indikativer Wert einer Anwaltskanzlei',
    privacy: 'Die Berechnung läuft nur in Ihrem Browser. Ihre Eingaben werden weder an B Solution gesendet noch auf einem Server gespeichert.',
    figuresLegend: 'Zahlen aus der Gewinn- und Verlustrechnung',
    years: ['Jahr −2', 'Jahr −1', 'Letztes Jahr'],
    revenue: 'Umsatz',
    profit: 'Gewinn vor Steuern',
    partnerPay: 'Vergütung des Partners als Aufwand der Kanzlei (Gehalt, Boni, persönliche Kosten)',
    emptyYears: 'Leere Jahre werden übersprungen. Gewinnausschüttungen gehören nicht hierher; sie sind bereits im Gewinn enthalten.',
    adjustmentsLegend: 'Bereinigungen',
    marketSalary: 'Marktübliches Jahresgehalt eines Anwalts, der den Partner ersetzen würde (kalkulatorischer Unternehmerlohn)',
    period: 'Berechnungszeitraum',
    periods: { weighted: 'Gewichteter 3-Jahres-Durchschnitt (3 : 2 : 1, letztes Jahr am stärksten)', average: 'Einfacher 3-Jahres-Durchschnitt', latest: 'Nur das letzte Jahr (12 Monate)' },
    currency: 'Währung',
    multiplesLegend: 'Multiplikatoren (vorausgefüllt nach den Quellen unten)',
    ownerFrom: 'Inhabergewinn × von',
    revenueFrom: 'Umsatz × von',
    to: 'bis',
    risksLegend: 'Risiken und Stärken (nur Hinweise, sie ändern die Zahl nicht)',
    resultOwner: 'Indikativer Wert aus dem Inhabergewinn',
    resultRevenue: 'Kontrolle über den Umsatz',
    revenueRow: 'Jahresumsatz (gewählter Zeitraum)',
    earningsRow: 'Jährlicher Inhabergewinn',
    marginRow: 'Marge des Inhabergewinns',
    warnNonPositive: 'Nach Abzug des marktüblichen Gehalts ist der Inhabergewinn null oder negativ. Ein Wert aus dem Gewinn ergibt dann keinen Sinn; ein Käufer zahlt höchstens für Mandanten, die tatsächlich wechseln.',
    warnEmpty: 'Geben Sie Umsatz oder Gewinn für mindestens ein Jahr ein.',
    warnInvalid: 'Diese Eingaben lassen sich nicht eindeutig lesen und bleiben in der Berechnung unberücksichtigt. Geben Sie Beträge z. B. als 1500000, 1.500.000, 1 500 000 oder 1,500,000 ein, Multiplikatoren z. B. als 2,5 oder 2.5:',
    resultNote: 'Vor einem Preis: Nettoverschuldung abziehen, einbringliche unfertige Leistungen und Forderungen hinzurechnen. Ein Teil des Preises hängt meist davon ab, wie viele Mandanten bleiben.',
    reset: 'Rechner leeren',
  },
  risks: [
    { id: 'client-concentration', label: 'Ein Mandant macht einen großen Teil des Umsatzes aus', message: 'Rechnen Sie eher mit dem unteren Multiplikator und einer nachträglichen Zahlung, die an den Verbleib dieses Mandanten gebunden ist.' },
    { id: 'personal-clients', label: 'Die Mandanten sind vor allem an den Partner persönlich gebunden', message: 'Eine US-Fachkolumne zu familienrechtlichen Praxen nennt für Praxen, deren Goodwill an der Person des Anwalts hängt, einen Multiplikator von 0,75 × Umsatz oder weniger, manchmal null (ISBA, 2014). Ein Teil des Preises wird dann meist nach gehaltenem Umsatz gezahlt, und der Partner bleibt während der Übergabe.' },
    { id: 'contract-lawyers', label: 'Anwälte arbeiten nur frei mit, ohne Abwerbeverbote', message: 'Ihre Mandanten rechnet ein Käufer erst in den Preis ein, wenn neue Vereinbarungen bestehen.' },
    { id: 'partner-leaving', label: 'Der Partner will nach dem Verkauf sofort ausscheiden', message: 'Käufer bieten dann meist einen niedrigeren Preis oder einen größeren nachträglichen Teil. Besonders Investoren wollen, dass wichtige Anwälte eine Übergangszeit lang bleiben.' },
    { id: 'no-statements', label: 'Gewinn- und Verlustrechnungen sind nicht belegt oder Abschlüsse fehlen', message: 'Ohne belegte Zahlen ist das Ergebnis nur eine Schätzung. Ein Käufer wird sie vor der Unterschrift sehen wollen.' },
    { id: 'recurring', label: 'Der Großteil des Umsatzes ist wiederkehrend (Pauschalen, Stammmandanten)', message: 'Eine Stärke: Sie rechtfertigt eher den oberen Teil der Spanne.' },
  ],
  why: {
    title: 'Warum der Preis so berechnet wird',
    items: [
      { title: 'Ein Käufer bezahlt den künftigen Gewinn, der ihm bleibt, nicht den Umsatz.', text: 'Zwei Kanzleien mit gleichem Umsatz können völlig unterschiedliche Gewinne haben. Deshalb dient der Umsatz nur zur Kontrolle.' },
      { title: 'Der Multiplikator ist die Zahl der Jahre, in denen sich der Kauf amortisiert.', text: 'Bei einer kleinen Kanzlei sind das etwa 2–3 Jahresgewinne. Der Käufer trägt das Risiko, dass Mandanten mit dem Partner gehen, und will nicht länger warten.' },
      { title: 'Die Vergütung des Partners wird auf ein Marktgehalt bereinigt.', text: 'Entnimmt der Partner wenig, wirkt der Gewinn höher, als er für den Käufer tatsächlich ist, denn der Käufer muss jemanden für diese Arbeit bezahlen. Entnimmt er viel, gilt das Gegenteil.' },
      { title: 'An eine Person gebundene Mandanten senken den Preis.', text: 'Mandanten wählen ihren Anwalt selbst und lassen sich nicht mit der Kanzlei „verkaufen“. Ein Teil des Preises wird daher oft erst nach gehaltenem Umsatz gezahlt, und der Partner bleibt während der Übergabe.' },
      { title: 'Eine größere, geführte Kanzlei erzielt einen höheren Multiplikator', text: '(3–6 × EBITDA), weil ihre Einnahmen nicht an einer Person hängen.', sources: ['eton', 'leanlaw'] },
    ],
  },
  higher: {
    title: 'Mehr als das 3-Fache des Inhabergewinns: wann es realistisch ist und wann nicht',
    realTitle: 'Ein Multiplikator über etwa dem 3-Fachen des jährlichen Inhabergewinns ist realistisch, wenn:',
    real: [
      'die Kanzlei wie ein Unternehmen geführt wird und die Einnahmen nicht an einer Person hängen (mehrere Partner, eigene Akquise, Prozesse). Dann wird mit dem 3- bis 6-Fachen des EBITDA gerechnet; in Großbritannien erzielten Kanzleien beim Verkauf an Finanzinvestoren und börsennotierte Gruppen das 5- bis 8-Fache des Gewinns;',
      'der Großteil des Umsatzes wiederkehrend ist: Pauschalen, langjährige Unternehmensmandanten, Compliance und Regulierung;',
      'der Umsatz auf viele Mandanten verteilt ist und kein einzelner Mandant einen großen Teil ausmacht;',
      'der Käufer strategisch ist: Er gewinnt ein Rechtsgebiet, einen Markt oder ein Team, das er sonst jahrelang aufbauen müsste;',
      'Gewinn und Umsatz wachsen und über mehrere Jahre belegt sind.',
    ],
    unrealTitle: 'Nicht realistisch ist er, wenn:',
    unreal: [
      'die Kanzlei an einem Partner hängt, der bald ausscheiden will;',
      'ein Mandant einen großen Teil des Umsatzes ausmacht;',
      'Umsatz oder Gewinn sinken oder aus Einmalgeschäft stammen (ein großer Prozess);',
      'die Zahlen nicht belegt sind oder Abschlüsse fehlen;',
      'das Team großteils aus freien Mitarbeitern besteht, die mit Mandanten gehen können.',
    ],
  },
  exceptions: {
    title: 'Ausnahmen von der Standardberechnung',
    intro: 'Die Berechnung oben ist der Standard für einen gewöhnlichen Verkauf. Diese Fälle folgen anderen Regeln:',
    items: [
      { title: 'Fusion zweier Kanzleien:', text: 'Kommentatoren von Kanzleizusammenschlüssen stellen fest, dass in der Regel kein Geld fließt. In der Praxis wird stattdessen das Verhältnis der Anteile oder Gewinnanteile danach festgelegt, was jede Seite einbringt (Umsatz, Gewinn, Mandanten, Personal).', sources: ['adamSmith'] },
      { title: 'Wechsel eines Teams in eine andere Kanzlei:', text: 'in der Praxis meist ohne Kaufpreis. Verhandelt werden die Eintrittsbedingungen: Gewinnanteil, Vergütung und gegebenenfalls eine Zahlung für Mandanten, die tatsächlich wechseln.' },
      { title: 'Ruhestand oder plötzlicher Verkauf (Krankheit, Tod):', text: 'Der Verkäufer ist in einer schwächeren Position, und Mandanten lassen sich schwerer übergeben. Der Preis liegt eher an der Untergrenze. Eine US-Kolumne berichtet, dass einige familienrechtliche Praxen in Chicago für 0,33 × Umsatz verkauft wurden. In Tschechien kann nur ein Rechtsanwalt einen Anteil an einer Anwaltsgesellschaft erben; andere Erben erhalten eine Abfindung.', sources: ['isba', 'czechBarAct'] },
      { title: 'Verkauf an den eigenen angestellten Anwalt:', text: 'Der Käufer übernimmt die Kanzlei oft schrittweise, Anteil für Anteil über mehrere Jahre, und der Verkäufer finanziert manchmal einen Teil des Preises. Die Übergabe der Mandanten gelingt meist besser, weil der Käufer sie bereits kennt.', sources: ['isbaAssociate'] },
      { title: 'Verkauf nur des Mandantenstamms ohne Kanzlei:', text: 'Mandanten lassen sich nicht ohne ihre Zustimmung übertragen, ebenso wenig Akten, die der Verschwiegenheit unterliegen. Bezahlt wird daher nur für Mandanten, die wechseln, meist in Raten.' },
      { title: 'Ein Käufer, der kein Anwalt ist (Investor):', text: 'In Tschechien kann er keinen Anteil an einer Anwaltsgesellschaft erwerben. In Großbritannien und einigen US-Bundesstaaten ist das über andere Strukturen möglich; in Großbritannien haben Finanzinvestoren und börsennotierte Gruppen das 5- bis 8-Fache des Gewinns bezahlt. Sie wollen aber, dass wichtige Anwälte nach der Transaktion bleiben, mit Earn-outs und Übergangszeiten.', sources: ['czechBarAct', 'armstrongWatson', 'msoSuccession'] },
      { title: 'Spezialgebiet mit Markteintrittsbarrieren', text: '(etwa regulierte Finanzdienstleistungen): Allgemein im M&A zahlen strategische Käufer oft mehr, weil sie Synergien nutzen können. Für eine Kanzlei gilt das nur, wenn Know-how und Mandantenbeziehungen auch nach dem Ausscheiden des Partners bleiben.', sources: ['cfi'] },
    ],
    note: 'Wo keine Quelle angegeben ist, beschreibt der Punkt übliche Transaktionspraxis, keine Regel. Den konkreten Preis bestimmen immer die Verhandlung und belegte Zahlen.',
  },
  scenarios: {
    title: 'Rechenbeispiele',
    note: 'Erfundene Zahlen zur Veranschaulichung, keine realen Kanzleien. Die Multiplikatoren stammen aus den Quellen unten.',
    headers: ['Situation', 'Eingaben (jährlich)', 'Berechnung', 'Indikativer Wert'],
    rows: m => [
      { situation: 'Ein Einzelanwalt verkauft seinen Mandantenstamm', inputs: `Umsatz ${m(3e6)}; Gewinn nach eigener Vergütung ${m(3e5)}; eigene Vergütung ${m(1.5e6)}; Marktgehalt eines Nachfolgers ${m(1.2e6)}`, calculation: `Inhabergewinn ${m(6e5)} × 1,5–2,5; Kontrolle ${m(3e6)} × 0,33–0,75 (illustrative Spanne für personengebundene Mandanten, siehe ISBA unten)`, result: `${m(9e5)}–${m(1.5e6)}, überwiegend als nachträgliche Zahlung für gehaltene Mandanten` },
      { situation: 'Kleine Kanzlei: ein Partner und drei angestellte Anwälte', inputs: `Umsatz ${m(1e7)}; Gewinn ${m(1.5e6)}; Vergütung des Partners ${m(1.8e6)}; Marktgehalt ${m(1.8e6)}`, calculation: `Inhabergewinn ${m(1.5e6)} × 2–3; Kontrolle ${m(1e7)} × 0,5–1,0 = ${m(5e6)}–${m(1e7)}`, result: `${m(3e6)}–${m(4.5e6)}. Der Umsatz würde mehr nahelegen, aber die niedrige Marge senkt den Preis.` },
      { situation: 'Ein Team mit einem Rechtsgebiet wechselt in eine andere Kanzlei', inputs: `Mandanten des Teams mit einem Umsatz von ${m(6e6)}`, calculation: `Oft kein Kaufpreis; verhandelt werden die Eintrittsbedingungen (Gewinnanteil, Vergütung). Wird ein Preis gezahlt, dann nur für Mandanten, die wirklich wechseln: ${m(6e6)} × 0,33–0,75 (illustrative Spanne).`, result: `bis ${m(1.98e6)}–${m(4.5e6)}, gezahlt in Raten je nach Wechsel der Mandanten` },
      { situation: 'Größere, geführte Kanzlei', inputs: `Umsatz ${m(6e7)}; EBITDA nach Marktgehältern der Partner ${m(9e6)}`, calculation: `${m(9e6)} × 3–6`, result: `${m(2.7e7)}–${m(5.4e7)}` },
    ],
  },
  prepare: {
    title: 'Was Sie vorbereiten sollten',
    items: [
      { title: 'Gewinn- und Verlustrechnungen der letzten 3 Jahre:', text: 'Umsatzerlöse und Ergebnis vor Steuern. Eine Bilanz reicht nicht; sie zeigt weder den Umsatz noch den Gewinn vor Steuern.' },
      { title: 'Die Vergütung des Partners für jedes Jahr:', text: 'Gehalt, Boni und persönliche Kosten, die die Kanzlei trägt (Auto, Telefon). Gewinnausschüttungen gehören nicht dazu.' },
      { title: 'Ein marktübliches Gehalt', text: 'für einen Anwalt, der die Arbeit des Partners übernehmen würde. Der Käufer wird es zahlen müssen.' },
      { title: 'Für Gespräche mit einem Käufer:', text: 'Umsatz nach Mandanten (Anteil des größten), nach Rechtsgebieten und nach Anwälten; Verträge mit Anwälten und Mitarbeitern; unfertige Leistungen, Forderungen und Verbindlichkeiten.' },
    ],
    note: 'Ohne tatsächlichen Gewinn und die Vergütung des Partners ist das Ergebnis nur eine Schätzung. Für Verkäufer lautet die Kernfrage: Wie viel verdient die Kanzlei ohne sie?',
  },
  how: {
    title: 'So funktioniert die Berechnung',
    steps: [
      { title: 'Jährlicher Inhabergewinn', text: '= Gewinn vor Steuern + Vergütung des Partners − Marktgehalt eines Nachfolgers. Die Vergütung wird für jedes Jahr gesondert bereinigt. So sieht der Käufer, was die Kanzlei verdient, wenn er für die Arbeit des Partners ein übliches Gehalt zahlt.' },
      { title: 'Zeitraum:', text: 'letztes Jahr, einfacher Durchschnitt oder gewichteter 3-Jahres-Durchschnitt (3 : 2 : 1). Die Quellen unterscheiden sich: Beim Umsatz werden meist die letzten 12 Monate genommen, beim Gewinn ein gewichteter Mehrjahresdurchschnitt mit dem stärksten Gewicht auf dem letzten Jahr.' },
      { title: 'Wert', text: '= jährlicher Inhabergewinn × Multiplikator. Ein Multiplikator von 2 bedeutet, dass der Käufer zwei Jahresgewinne zahlt. Kontrolle: Umsatz × 0,5–1,0.' },
      { title: 'Danach:', text: 'Nettoverschuldung abziehen, einbringliche unfertige Leistungen und Forderungen hinzurechnen. Ein Teil des Preises hängt meist davon ab, wie viele Mandanten bleiben.' },
    ],
  },
  jurisdiction: {
    title: 'Wer eine Kanzlei kaufen darf: zuerst das Berufsrecht',
    paragraphs: [
      'Die Multiplikatoren auf dieser Seite stammen aus den USA und Großbritannien. An Transaktionen in Deutschland, Tschechien oder Polen sind sie nicht überprüft; verstehen Sie sie als Ausgangspunkt für Verhandlungen, nicht als Marktpreis. Die in Deutschland verbreiteten Ertragswert- und Umsatzverfahren können zu anderen Ergebnissen führen.',
      'Das Berufsrecht begrenzt, wer eine Kanzlei besitzen darf. In Tschechien können nur Rechtsanwälte Gesellschafter einer Anwaltsgesellschaft sein, und nur ein Rechtsanwalt kann einen Anteil erben (Gesetz Nr. 85/1996 Slg. über die Anwaltschaft, § 15). In Deutschland regeln die BRAO und die Berufsordnung, wer Gesellschafter sein darf.',
      'Ein Mandantenstamm ist kein Vermögensgegenstand, der sich verkaufen lässt: Mandanten wählen ihren Anwalt selbst, und Akten, die der Verschwiegenheit unterliegen, dürfen nur mit Zustimmung des Mandanten übergeben werden.',
    ],
  },
  faq: {
    title: 'Häufige Fragen',
    items: [
      { question: 'Was ist eine kleine Anwaltskanzlei wert?', answer: 'Meist etwa das 2- bis 3-Fache des jährlichen Inhabergewinns, also Gewinn plus Vergütung des Partners minus Marktgehalt eines Nachfolgers. Umsatz × 0,5–1,0 dient nur zur Kontrolle, weil Kanzleien mit gleichem Umsatz sehr unterschiedliche Gewinne haben können.' },
      { question: 'Was ist der Inhabergewinn (SDE)?', answer: 'Gewinn vor Steuern plus die als Aufwand gebuchte Vergütung des Inhabers, minus das Marktgehalt eines Anwalts, der seine Arbeit übernehmen würde (kalkulatorischer Unternehmerlohn). Er zeigt, was die Kanzlei einem Käufer einbringt, der für diese Arbeit jemanden bezahlen muss.' },
      { question: 'Wann erzielt eine Kanzlei mehr als das 3-Fache des Inhabergewinns?', answer: 'Wenn sie gut aufgestellt ist (3–4-fach) oder es sich um eine größere, geführte Kanzlei handelt, deren Einnahmen nicht von einem Partner abhängen, mit wiederkehrendem, breit verteiltem Umsatz und belegtem Wachstum. Solche Kanzleien werden mit etwa 3–6 × EBITDA bewertet; in Großbritannien zahlten Finanzinvestoren und börsennotierte Gruppen das 5- bis 8-Fache des Gewinns.' },
      { question: 'Warum wird ein Teil des Kaufpreises oft später gezahlt?', answer: 'Mandanten wählen ihren Anwalt persönlich und können nach einem Verkauf gehen. Käufer koppeln deshalb oft einen Teil des Preises an den gehaltenen Umsatz (Earn-out) und erwarten, dass der Partner während der Übergabe bleibt.' },
      { question: 'Wer darf eine Anwaltskanzlei kaufen?', answer: 'Das regelt das Berufsrecht des jeweiligen Landes. In Tschechien können nur Rechtsanwälte Gesellschafter einer Anwaltsgesellschaft sein (Gesetz Nr. 85/1996 Slg., § 15). In Deutschland regeln das die BRAO und die Berufsordnung.' },
      { question: 'Was sollte ich vor dem Verkauf meiner Kanzlei vorbereiten?', answer: 'Gewinn- und Verlustrechnungen für drei Jahre, die Vergütung des Partners für jedes Jahr, ein realistisches Marktgehalt für einen Nachfolger und den Umsatz nach Mandanten, Rechtsgebieten und Anwälten. Dazu Verträge mit Anwälten, unfertige Leistungen, Forderungen und Verbindlichkeiten.' },
      { question: 'Bleibt meine Verkaufsanfrage vertraulich?', answer: 'Ja. Ihr Name, der Name der Kanzlei und Ihre Kontaktdaten werden nicht veröffentlicht und dienen nur dem internen Kontakt bei B Solution und LawBridge. Die gesamte Kommunikation mit Interessenten läuft über uns. Erst wenn beide zugestimmt haben, verbinden wir die Kontakte und stellen die Parteien einander vor. Personenbezogene Daten verarbeiten wir nach der DSGVO und geben sie ohne Einwilligung nicht weiter.' },
    ],
  },
  sources: {
    title: 'Quellen der Multiplikatoren',
    items: [
      { text: 'Inhabergewinn (SDE) kleiner Kanzleien: 1,50–2,26 × zwischen unterem und oberem Quartil der Verkäufe, Median 1,78 × (BizBuySell); 2,44–2,84 ×, gut aufgestellte Kanzleien 3–4 × (LeanLaw). Die Standardspanne im Rechner ist 1,5–3 ×.', ids: ['bizbuysell', 'leanlaw'] },
      { text: 'Umsatz: tatsächliche Verkäufe 2021–2025 mit einem Median von 0,68 × und einem oberen Quartil von 0,97 × (BizBuySell); üblich 0,5–1,5 × (Eton VS, LeanLaw). US-Kolumne von 2014 zu familienrechtlichen Praxen: bei personengebundenem Goodwill 0,75 × oder weniger, manchmal null; einige Praxen in Chicago wurden für 0,33 × verkauft (ISBA).', ids: ['bizbuysell', 'eton', 'leanlaw', 'isba'] },
      { text: 'Größere, geführte Kanzleien: 3–6 × EBITDA (Eton VS, LeanLaw). Großbritannien: nachhaltiger Gewinn nach einem kalkulatorischen Partnergehalt, 2–4 × bei größeren stabilen Kanzleien, 5–8 × bei Käufen durch Finanzinvestoren und börsennotierte Gruppen (Armstrong Watson).', ids: ['eton', 'leanlaw', 'armstrongWatson'] },
      { text: 'Alle Multiplikatoren stammen aus den USA und Großbritannien und sind an deutschen, tschechischen oder polnischen Transaktionen nicht überprüft. Tschechien: Einen Anteil an einer Anwaltsgesellschaft darf nur ein Rechtsanwalt halten (Gesetz Nr. 85/1996 Slg., § 15).', ids: ['czechBarAct'] },
    ],
  },
  process: {
    title: 'So läuft es bei uns ab',
    items: [
      'Der Rechner ist indikativ und verpflichtet zu nichts. Er rechnet nur in Ihrem Browser.',
      'Wenn Sie eine Kanzlei, ein Team oder Ihre eigene Praxis verkaufen möchten, können Sie sich an uns wenden. Ihr Name, der Name der Kanzlei und Ihre Kontaktdaten werden nicht veröffentlicht; sie dienen nur dem internen Kontakt bei B Solution und LawBridge.',
      'Die gesamte Kommunikation mit Interessenten läuft in beide Richtungen über uns. Erst wenn beide zugestimmt haben, verbinden wir die Kontakte und stellen die Parteien einander vor. Danach begleiten wir Sie durch den gesamten Prozess.',
      'Personenbezogene Daten verarbeiten wir nach der DSGVO und geben sie ohne Einwilligung nicht weiter.',
    ],
  },
  contact: {
    title: 'Sie erwägen einen Verkauf, eine Fusion oder den Wechsel zu einer größeren Kanzlei?',
    text: 'B Solution spricht vertraulich mit Partnern, Teams und kleineren Kanzleien über ihren nächsten Schritt.',
    link: 'Vertrauliches Gespräch vereinbaren',
  },
}

const pl: ValuationCopy = {
  meta: {
    title: 'Sprzedaż kancelarii prawnej: ile jest warta?',
    description: 'Ile jest warta kancelaria prawna? Kalkulator wylicza przedział wartości z zysku właściciela i przychodów oraz pokazuje, co przygotować do sprzedaży.',
    ogLocale: 'pl_PL',
    imageAlt: 'B Solution – kalkulator wyceny kancelarii prawnej',
  },
  currency: 'PLN',
  scenarioScale: 1 / 5,
  breadcrumb: { label: 'Ścieżka nawigacji', home: 'Strona główna', page: 'Wycena kancelarii prawnej' },
  eyebrow: 'Sprzedaż kancelarii · Wycena',
  h1: 'Ile jest warta kancelaria prawna?',
  answer: 'Mała kancelaria prawna oparta na partnerze sprzedaje się zwykle za około 2–3-krotność rocznego skorygowanego zysku: zysk plus wynagrodzenie partnera minus rynkowe wynagrodzenie prawnika, który by go zastąpił. Więcej niż trzykrotność jest realna tylko w kancelarii o dobrej pozycji (3–4 ×) albo w większej, zarządzanej kancelarii wycenianej według EBITDA (3–6 ×; w Wielkiej Brytanii przy sprzedaży inwestorom 5–8 ×); przychody × 0,5–1,0 służą jedynie do kontroli.',
  lead: 'Poniższy kalkulator wylicza obie wartości z rachunku zysków i strat. Pokazuje, na czym opiera się wynik, aby sprzedający rozpoczynał negocjacje z realnym oczekiwaniem, a nie z życzeniem.',
  calc: {
    title: 'Kalkulator: orientacyjna wartość kancelarii prawnej',
    privacy: 'Obliczenia odbywają się wyłącznie w Twojej przeglądarce. Nic, co wpiszesz, nie jest wysyłane do B Solution ani zapisywane na serwerze.',
    figuresLegend: 'Dane z rachunku zysków i strat',
    years: ['Rok −2', 'Rok −1', 'Ostatni rok'],
    revenue: 'Przychody',
    profit: 'Zysk przed opodatkowaniem',
    partnerPay: 'Wynagrodzenie partnera ujęte w kosztach kancelarii (pensja, premie, koszty osobiste)',
    emptyYears: 'Puste lata są pomijane. Wypłat z zysku (dywidend) nie wlicza się tutaj; są już częścią zysku.',
    adjustmentsLegend: 'Korekty',
    marketSalary: 'Roczne rynkowe wynagrodzenie prawnika, który zastąpiłby partnera',
    period: 'Okres obliczeń',
    periods: { weighted: 'Średnia ważona z 3 lat (3 : 2 : 1, ostatni rok liczy się najbardziej)', average: 'Zwykła średnia z 3 lat', latest: 'Tylko ostatni rok (12 miesięcy)' },
    currency: 'Waluta',
    multiplesLegend: 'Mnożniki (wstępnie wypełnione według źródeł poniżej)',
    ownerFrom: 'Zysk właściciela × od',
    revenueFrom: 'Przychody × od',
    to: 'do',
    risksLegend: 'Ryzyka i mocne strony (tylko ostrzeżenia, nie zmieniają wyniku)',
    resultOwner: 'Orientacyjna wartość z zysku właściciela',
    resultRevenue: 'Kontrola z przychodów',
    revenueRow: 'Roczne przychody (wybrany okres)',
    earningsRow: 'Roczny zysk właściciela',
    marginRow: 'Marża zysku właściciela',
    warnNonPositive: 'Po odjęciu rynkowego wynagrodzenia zysk właściciela jest zerowy lub ujemny. Wartość z zysku nie ma wtedy sensu; kupujący zapłaci najwyżej za klientów, którzy rzeczywiście przejdą.',
    warnEmpty: 'Wpisz przychody lub zysk za co najmniej jeden rok.',
    warnInvalid: 'Tych danych nie da się jednoznacznie odczytać, dlatego pominięto je w wyliczeniu. Kwoty wpisuj np. jako 1500000, 1 500 000, 1.500.000 lub 1,500,000, a mnożniki np. jako 2,5 lub 2.5:',
    resultNote: 'Przed ustaleniem ceny: odjąć zadłużenie netto, dodać ściągalną, niezafakturowaną pracę w toku i należności. Część ceny zależy zwykle od tego, ilu klientów zostanie.',
    reset: 'Wyczyść kalkulator',
  },
  risks: [
    { id: 'client-concentration', label: 'Jeden klient odpowiada za dużą część przychodów', message: 'Licz się raczej z dolną granicą mnożnika i z dopłatą uzależnioną od utrzymania tego klienta.' },
    { id: 'personal-clients', label: 'Klienci są związani głównie osobiście z partnerem', message: 'Amerykański felieton o praktykach prawa rodzinnego podaje, że gdy klientela opiera się na osobie prawnika, mnożnik może wynosić 0,75 × przychodów lub mniej, czasem zero (ISBA, 2014). Część ceny płaci się wtedy zwykle według utrzymanych przychodów, a partner zostaje na czas przekazania.' },
    { id: 'contract-lawyers', label: 'Prawnicy tylko współpracują, bez umów o zakazie przejmowania klientów', message: 'Kupujący nie wliczy ich klientów do ceny, dopóki nie zostaną zawarte nowe umowy.' },
    { id: 'partner-leaving', label: 'Partner chce odejść zaraz po sprzedaży', message: 'Kupujący oferują wtedy zwykle niższą cenę albo większą część odroczoną. Zwłaszcza inwestorzy chcą, aby kluczowi prawnicy zostali przez okres przejściowy.' },
    { id: 'no-statements', label: 'Rachunki zysków i strat nie są udokumentowane albo brakuje sprawozdań', message: 'Bez udokumentowanych danych wynik jest tylko szacunkiem. Kupujący zechce je zobaczyć przed podpisaniem umowy.' },
    { id: 'recurring', label: 'Większość przychodów jest powtarzalna (ryczałty, stali klienci)', message: 'Mocna strona: uzasadnia raczej górną część przedziału.' },
  ],
  why: {
    title: 'Dlaczego cenę liczy się w ten sposób',
    items: [
      { title: 'Kupujący płaci za przyszły zysk, który zatrzyma, a nie za przychody.', text: 'Dwie kancelarie o takich samych przychodach mogą mieć zupełnie inny zysk. Dlatego przychody służą tylko do kontroli.' },
      { title: 'Mnożnik to liczba lat, w których zakup się zwraca.', text: 'W małej kancelarii to mniej więcej 2–3 lata zysku. Kupujący ponosi ryzyko, że klienci odejdą razem z partnerem, i nie chce czekać dłużej.' },
      { title: 'Wynagrodzenie partnera koryguje się do poziomu rynkowego.', text: 'Gdy partner wypłaca sobie mało, zysk wygląda na wyższy, niż kupujący faktycznie uzyska, bo za tę pracę będzie musiał komuś zapłacić. Gdy wypłaca dużo, jest odwrotnie.' },
      { title: 'Klienci związani z jedną osobą obniżają cenę.', text: 'Klient sam wybiera prawnika i nie może zostać „sprzedany” razem z kancelarią. Dlatego część ceny płaci się często dopiero według utrzymanych przychodów, a partner zostaje na czas przekazania.' },
      { title: 'Większa, zarządzana kancelaria ma wyższy mnożnik', text: '(3–6 × EBITDA), bo jej przychody nie zależą od jednej osoby.', sources: ['eton', 'leanlaw'] },
    ],
  },
  higher: {
    title: 'Więcej niż 3 × zysk właściciela: kiedy jest to realne, a kiedy nie',
    realTitle: 'Mnożnik powyżej około 3 × rocznego zysku właściciela jest realny, gdy:',
    real: [
      'kancelaria jest zarządzana jak firma, a przychody nie zależą od jednej osoby (kilku partnerów, własna sprzedaż, procesy). Wtedy liczy się 3–6 × EBITDA; w Wielkiej Brytanii kancelarie kupowane przez fundusze private equity i grupy giełdowe osiągały 5–8 × zysku;',
      'większość przychodów jest powtarzalna: ryczałty, długoletni klienci korporacyjni, compliance i sprawy regulacyjne;',
      'przychody są rozłożone na wielu klientów i żaden z nich nie odpowiada za dużą część przychodów;',
      'kupujący jest strategiczny: zyskuje specjalizację, rynek lub zespół, który inaczej budowałby latami;',
      'zysk i przychody rosną i są udokumentowane sprawozdaniami za kilka lat.',
    ],
    unrealTitle: 'Nie jest realna, gdy:',
    unreal: [
      'kancelaria opiera się na jednym partnerze, który chce wkrótce odejść;',
      'jeden klient stanowi dużą część przychodów;',
      'przychody lub zysk spadają albo pochodzą z jednorazowych spraw (jeden duży spór);',
      'dane nie są udokumentowane lub brakuje sprawozdań;',
      'zespół składa się w dużej mierze ze współpracowników, którzy mogą odejść z klientami.',
    ],
  },
  exceptions: {
    title: 'Wyjątki od standardowego wyliczenia',
    intro: 'Powyższe wyliczenie to standard dla zwykłej sprzedaży. Te sytuacje rządzą się innymi zasadami:',
    items: [
      { title: 'Połączenie dwóch kancelarii:', text: 'komentatorzy połączeń kancelarii zauważają, że zazwyczaj nie płaci się gotówką. W praktyce ustala się zamiast tego proporcję udziałów lub udziałów w zysku według tego, co wnosi każda strona (przychody, zysk, klienci, ludzie).', sources: ['adamSmith'] },
      { title: 'Przejście zespołu do innej kancelarii:', text: 'w praktyce zwykle bez ceny zakupu. Negocjuje się warunki wejścia: udział w zysku, wynagrodzenie i ewentualnie płatność za klientów, którzy rzeczywiście przejdą.' },
      { title: 'Przejście na emeryturę lub nagła sprzedaż (choroba, śmierć):', text: 'sprzedający ma słabszą pozycję, a klientów trudniej przekazać. Cena bywa przy dolnej granicy. Jeden amerykański felieton podaje, że kilka praktyk prawa rodzinnego w Chicago sprzedano za 0,33 × przychodów. W Czechach udział w spółce adwokackiej może odziedziczyć tylko adwokat; pozostali spadkobiercy otrzymują rozliczenie.', sources: ['isba', 'czechBarAct'] },
      { title: 'Sprzedaż własnemu aplikantowi lub współpracownikowi:', text: 'kupujący często przejmuje kancelarię stopniowo, udział po udziale przez kilka lat, a sprzedający czasem kredytuje część ceny. Przekazanie klientów bywa pewniejsze, bo kupujący już ich zna.', sources: ['isbaAssociate'] },
      { title: 'Sprzedaż samej klienteli bez kancelarii:', text: 'klientów nie można przenieść bez ich zgody, podobnie jak akt objętych tajemnicą zawodową. Płaci się więc tylko za klientów, którzy przejdą, zwykle etapami.' },
      { title: 'Kupujący, który nie jest prawnikiem (inwestor):', text: 'w Czechach nie może nabyć udziału w spółce adwokackiej. W Wielkiej Brytanii i w niektórych stanach USA jest to możliwe przez inne struktury; w Wielkiej Brytanii fundusze private equity i grupy giełdowe płaciły 5–8 × zysku. Chcą jednak, aby kluczowi prawnicy zostali po transakcji, z dopłatami (earn-out) i okresem przejściowym.', sources: ['czechBarAct', 'armstrongWatson', 'msoSuccession'] },
      { title: 'Specjalizacja z barierą wejścia', text: '(np. regulowane usługi finansowe): ogólnie w M&A kupujący strategiczni często płacą więcej, bo mogą wykorzystać synergie. W kancelarii dotyczy to tylko sytuacji, gdy know-how i relacje z klientami zostaną także po odejściu partnera.', sources: ['cfi'] },
    ],
    note: 'Tam, gdzie nie podano źródła, punkt opisuje typową praktykę transakcji, a nie regułę. Konkretną cenę zawsze ustalają negocjacje i udokumentowane dane.',
  },
  scenarios: {
    title: 'Przykładowe sytuacje',
    note: 'Wymyślone liczby dla ilustracji, nie prawdziwe kancelarie. Mnożniki pochodzą ze źródeł poniżej.',
    headers: ['Sytuacja', 'Dane (rocznie)', 'Wyliczenie', 'Orientacyjna wartość'],
    rows: m => [
      { situation: 'Prawnik prowadzący praktykę indywidualną sprzedaje klientelę', inputs: `przychody ${m(3e6)}; zysk po własnym wynagrodzeniu ${m(3e5)}; własne wynagrodzenie ${m(1.5e6)}; rynkowe wynagrodzenie następcy ${m(1.2e6)}`, calculation: `zysk właściciela ${m(6e5)} × 1,5–2,5; kontrola ${m(3e6)} × 0,33–0,75 (przedział poglądowy dla klientów związanych z osobą, zob. ISBA niżej)`, result: `${m(9e5)}–${m(1.5e6)}, głównie jako dopłata za utrzymanych klientów` },
      { situation: 'Mała kancelaria: partner i trzech aplikantów', inputs: `przychody ${m(1e7)}; zysk ${m(1.5e6)}; wynagrodzenie partnera ${m(1.8e6)}; wynagrodzenie rynkowe ${m(1.8e6)}`, calculation: `zysk właściciela ${m(1.5e6)} × 2–3; kontrola ${m(1e7)} × 0,5–1,0 = ${m(5e6)}–${m(1e7)}`, result: `${m(3e6)}–${m(4.5e6)}. Przychody sugerowałyby więcej, ale niska marża obniża cenę.` },
      { situation: 'Zespół z jedną specjalizacją przechodzi do innej kancelarii', inputs: `klienci zespołu z przychodami ${m(6e6)}`, calculation: `Często nie płaci się ceny zakupu; negocjuje się warunki wejścia (udział w zysku, wynagrodzenie). Jeśli cena jest płacona, to tylko za klientów, którzy naprawdę przejdą: ${m(6e6)} × 0,33–0,75 (przedział poglądowy).`, result: `do ${m(1.98e6)}–${m(4.5e6)}, wypłacane etapami w miarę przechodzenia klientów` },
      { situation: 'Większa, zarządzana kancelaria', inputs: `przychody ${m(6e7)}; EBITDA po rynkowych wynagrodzeniach partnerów ${m(9e6)}`, calculation: `${m(9e6)} × 3–6`, result: `${m(2.7e7)}–${m(5.4e7)}` },
    ],
  },
  prepare: {
    title: 'Co przygotować, zanim zaczniesz',
    items: [
      { title: 'Rachunki zysków i strat za ostatnie 3 lata:', text: 'przychody ze sprzedaży i zysk przed opodatkowaniem. Bilans nie wystarczy; nie pokazuje przychodów ani zysku przed opodatkowaniem.' },
      { title: 'Wynagrodzenie partnera za każdy rok:', text: 'pensja, premie i koszty osobiste opłacane przez kancelarię (samochód, telefon). Wypłat z zysku nie wlicza się tutaj.' },
      { title: 'Rynkowe wynagrodzenie', text: 'prawnika, który przejąłby pracę partnera. Kupujący będzie musiał je płacić.' },
      { title: 'Do rozmów z kupującym:', text: 'przychody według klientów (udział największego), specjalizacji i prawników; umowy z prawnikami i aplikantami; niezafakturowana praca w toku, należności i zobowiązania.' },
    ],
    note: 'Bez rzeczywistego zysku i wynagrodzenia partnera wynik jest tylko szacunkiem. Dla sprzedającego kluczowe pytanie brzmi: ile kancelaria zarabia bez niego?',
  },
  how: {
    title: 'Jak działa wyliczenie',
    steps: [
      { title: 'Roczny zysk właściciela', text: '= zysk przed opodatkowaniem + wynagrodzenie partnera − rynkowe wynagrodzenie następcy. Wynagrodzenie koryguje się osobno dla każdego roku. Kupujący widzi, ile kancelaria zarabia, gdy za pracę partnera płaci zwykłe wynagrodzenie.' },
      { title: 'Okres:', text: 'ostatni rok, zwykła średnia albo średnia ważona z 3 lat (3 : 2 : 1). Źródła się różnią: dla przychodów przyjmuje się zwykle ostatnie 12 miesięcy, dla zysku średnią ważoną z kilku lat z największą wagą ostatniego roku.' },
      { title: 'Wartość', text: '= roczny zysk właściciela × mnożnik. Mnożnik 2 oznacza, że kupujący płaci zysk z dwóch lat. Kontrola: przychody × 0,5–1,0.' },
      { title: 'Następnie:', text: 'odjąć zadłużenie netto, dodać ściągalną, niezafakturowaną pracę w toku i należności. Część ceny zależy zwykle od tego, ilu klientów zostanie.' },
    ],
  },
  jurisdiction: {
    title: 'Kto może kupić kancelarię: najpierw zasady zawodowe',
    paragraphs: [
      'Mnożniki na tej stronie pochodzą z USA i Wielkiej Brytanii. Nie zostały zweryfikowane na transakcjach w Polsce, Czechach ani Niemczech, dlatego traktuj je jako punkt wyjścia do negocjacji, a nie cenę rynkową.',
      'Przepisy zawodowe ograniczają, kto może być właścicielem kancelarii. W Czechach wspólnikami spółki adwokackiej mogą być wyłącznie adwokaci, a udział może odziedziczyć tylko adwokat (czeska ustawa nr 85/1996 Sb. o adwokacji, § 15). W Polsce dopuszczalne formy wykonywania zawodu i wymogi wobec wspólników określają Prawo o adwokaturze oraz ustawa o radcach prawnych.',
      'Klientela nie jest majątkiem, który można sprzedać: klient sam wybiera prawnika, a akta objęte tajemnicą zawodową można przekazać tylko za jego zgodą.',
    ],
  },
  faq: {
    title: 'Najczęstsze pytania',
    items: [
      { question: 'Ile jest warta mała kancelaria prawna?', answer: 'Zwykle około 2–3-krotności rocznego zysku właściciela, czyli zysku plus wynagrodzenia partnera minus rynkowego wynagrodzenia następcy. Przychody × 0,5–1,0 to tylko kontrola, bo kancelarie o tych samych przychodach mogą mieć bardzo różny zysk.' },
      { question: 'Czym jest zysk właściciela (SDE)?', answer: 'To zysk przed opodatkowaniem plus wynagrodzenie właściciela ujęte w kosztach, minus rynkowe wynagrodzenie prawnika, który wykonywałby jego pracę. Pokazuje, ile kancelaria zarobi dla kupującego, który za tę pracę musi komuś zapłacić.' },
      { question: 'Kiedy kancelaria sprzedaje się za więcej niż 3 × zysk właściciela?', answer: 'Gdy ma dobrą pozycję (3–4 ×) albo jest to większa, zarządzana kancelaria, której przychody nie zależą od jednego partnera, z powtarzalnymi przychodami rozłożonymi na wielu klientów i udokumentowanym wzrostem. Takie kancelarie wycenia się na około 3–6 × EBITDA; w Wielkiej Brytanii fundusze private equity i grupy giełdowe płaciły 5–8 × zysku.' },
      { question: 'Dlaczego część ceny płaci się często później?', answer: 'Klienci wybierają prawnika osobiście i po sprzedaży mogą odejść. Kupujący często uzależniają więc część ceny od utrzymanych przychodów (earn-out) i oczekują, że partner zostanie na czas przekazania.' },
      { question: 'Kto może kupić kancelarię prawną?', answer: 'Decydują o tym przepisy zawodowe danego kraju. W Czechach wspólnikami spółki adwokackiej mogą być tylko adwokaci (czeska ustawa nr 85/1996 Sb., § 15). W Polsce formy wykonywania zawodu i wymogi wobec wspólników określają Prawo o adwokaturze i ustawa o radcach prawnych.' },
      { question: 'Co przygotować przed sprzedażą kancelarii?', answer: 'Rachunki zysków i strat za trzy lata, wynagrodzenie partnera za każdy rok, realne rynkowe wynagrodzenie następcy oraz przychody według klientów, specjalizacji i prawników. Do tego umowy z prawnikami, niezafakturowaną pracę w toku, należności i zobowiązania.' },
      { question: 'Czy moje zapytanie o sprzedaż pozostanie poufne?', answer: 'Tak. Twoje imię i nazwisko, nazwa kancelarii i dane kontaktowe nie są publikowane i służą wyłącznie do wewnętrznego kontaktu w B Solution i LawBridge. Cała komunikacja z zainteresowanymi przechodzi przez nas. Dopiero gdy obie strony się zgodzą, łączymy kontakty i przedstawiamy strony sobie nawzajem. Dane osobowe przetwarzamy zgodnie z RODO i nie udostępniamy ich bez zgody.' },
    ],
  },
  sources: {
    title: 'Źródła mnożników',
    items: [
      { text: 'Zysk właściciela (SDE) w małych kancelariach: 1,50–2,26 × między dolnym a górnym kwartylem sprzedaży, mediana 1,78 × (BizBuySell); 2,44–2,84 ×, kancelarie o dobrej pozycji 3–4 × (LeanLaw). Domyślny przedział w kalkulatorze to 1,5–3 ×.', ids: ['bizbuysell', 'leanlaw'] },
      { text: 'Przychody: faktyczne sprzedaże 2021–2025, mediana 0,68 ×, górny kwartyl 0,97 × (BizBuySell); zwykle 0,5–1,5 × (Eton VS, LeanLaw). Amerykański felieton z 2014 r. o praktykach prawa rodzinnego: przy klienteli opartej na osobie prawnika 0,75 × lub mniej, czasem zero; kilka praktyk w Chicago sprzedano za 0,33 × (ISBA).', ids: ['bizbuysell', 'eton', 'leanlaw', 'isba'] },
      { text: 'Większe, zarządzane kancelarie: 3–6 × EBITDA (Eton VS, LeanLaw). Wielka Brytania: trwały zysk po odjęciu kalkulacyjnego wynagrodzenia partnerów, 2–4 × w większych stabilnych kancelariach, 5–8 × przy sprzedaży funduszom private equity i grupom giełdowym (Armstrong Watson).', ids: ['eton', 'leanlaw', 'armstrongWatson'] },
      { text: 'Wszystkie mnożniki pochodzą z USA i Wielkiej Brytanii i nie zostały zweryfikowane na transakcjach polskich, czeskich ani niemieckich. Czechy: udział w spółce adwokackiej może posiadać tylko adwokat (czeska ustawa nr 85/1996 Sb., § 15).', ids: ['czechBarAct'] },
    ],
  },
  process: {
    title: 'Jak to u nas wygląda',
    items: [
      'Kalkulator jest orientacyjny i do niczego nie zobowiązuje. Liczy wyłącznie w Twojej przeglądarce.',
      'Jeśli chcesz sprzedać kancelarię, zespół lub własną praktykę, możesz się z nami skontaktować. Twoje imię i nazwisko, nazwa kancelarii i dane kontaktowe nie są publikowane; służą wyłącznie do wewnętrznego kontaktu w B Solution i LawBridge.',
      'Cała komunikacja z zainteresowanymi przechodzi przez nas, w obu kierunkach. Dopiero gdy obie strony się zgodzą, łączymy kontakty i przedstawiamy strony sobie nawzajem. Następnie przeprowadzimy Cię przez cały proces.',
      'Dane osobowe przetwarzamy zgodnie z RODO i nie udostępniamy ich bez zgody.',
    ],
  },
  contact: {
    title: 'Rozważasz sprzedaż, połączenie lub przejście do większej kancelarii?',
    text: 'B Solution poufnie rozmawia z partnerami, zespołami i mniejszymi kancelariami o ich kolejnym kroku.',
    link: 'Umów poufną rozmowę',
  },
}

export const valuationCopy: Record<Locale, ValuationCopy> = { en, cs, de, pl }
