import type { Metadata } from 'next'
import { buildWebPageSchema, buildServiceSchema } from '@/lib/structured-data'
import { SITE_URL, type Locale } from '@/lib/i18n/config'

export const dachSlugs = ['hire-in-house-counsel-germany', 'hire-in-house-counsel-austria', 'law-firm-recruitment-germany', 'law-firm-recruitment-austria'] as const
export type DachSlug = typeof dachSlugs[number]
export type DachLocale = 'en' | 'de'
type Section = { title: string; text: string }
type Copy = { example?: { title: string; paragraphs: string[] }; title: string; description: string; h1: string; intro: string; scope: string; roles: Section[]; situations: Section[]; brief: string[]; faqs: Section[] }
export function isDachPath(path: string): boolean { return dachSlugs.some(slug => path === `/${slug}`) }
export function dachHref(slug: DachSlug, locale: Locale): string { return `${locale === 'de' ? '/de' : ''}/${slug}` }

export const dachCopy: Record<DachSlug, Record<DachLocale, Copy>> = {
  'hire-in-house-counsel-germany': {
    en: {
      title: 'Hire Legal Counsel in Germany | In-House Recruitment',
      example: {
        title: 'Your first legal hire in Germany: Legal Counsel or Head of Legal?',
        paragraphs: [
          'A German sales team needs someone to negotiate customer contracts in German. Group Legal in London wants to keep control of exceptions to its standard terms. Should the first lawyer in Germany be a Legal Counsel or a Head of Legal?',
          'Start with three recent matters. For each one, identify who negotiated the terms, who could approve a departure from policy and where the decision stalled. If the main need is to negotiate agreements within agreed limits, the search can focus on a commercially experienced Legal Counsel. If the new hire will also set those limits, advise the managing director and manage external counsel, consider a Head of Legal brief.',
          'For an interview, use a fictional contract with a disputed liability cap. Ask the candidate to explain the issue to the German sales lead and give headquarters a short recommendation in English. This tests the work you need in both languages.',
          'To discuss the search with B Solution, outline the location, reporting line and decisions the lawyer will own. Leave client names and confidential contracts out of the initial enquiry.',
        ],
      },
      description: 'Hire a Legal Counsel, first in-house lawyer, Head of Legal or General Counsel in Germany. Discuss the role, languages and regional remit with B Solution.',
      h1: 'Hire in-house legal counsel in Germany',
      intro: 'Your German business needs a lawyer who can turn legal advice into decisions. B Solution helps employers define and recruit for Legal Counsel, Senior Legal Counsel, Head of Legal and General Counsel roles, including the first legal hire in a growing company.',
      scope: 'Start with the work the person will own: German commercial contracts, advice to management, coordination with external counsel, or responsibility across several countries. A role based in Germany and a role advising on Germany from a regional hub need different search briefs.',
      roles: [
        { title: 'First in-house lawyer', text: 'Define which contracts and business decisions should move in-house, who will supervise the role, and which specialist matters remain with external counsel. Practical autonomy matters as much as experience in a large legal team.' },
        { title: 'Legal Counsel or Senior Legal Counsel', text: 'Separate a broad commercial remit from a specialist requirement in employment, technology, data protection, corporate transactions or regulation. Specify the level of independent negotiation and direct business partnering.' },
        { title: 'Head of Legal or General Counsel', text: 'Agree reporting lines, management access, legal team size and responsibility for risk, budget and external advisers. Distinguish a German country lead from a DACH or wider European leadership role.' },
      ],
      situations: [
        { title: 'An international company building its German legal capability', text: 'Clarify the division of work between local management and group legal. Identify which matters require German legal expertise and when the counsel must work in English with headquarters, sales or procurement.' },
        { title: 'Replacing a key lawyer discreetly', text: 'Agree the initial confidentiality requirements, the people involved in decisions and the information that can be shared at each stage. The enquiry can begin with a role outline rather than sensitive employee details.' },
        { title: 'A Germany-based role with a cross-border remit', text: 'List the countries supported and the actual workload in each. German fluency, English negotiation skills and experience coordinating CEE advisers are separate requirements; one should not be assumed from another.' },
      ],
      brief: ['Employment location and on-site or hybrid expectations, for example Berlin, Frankfurt, Munich, Hamburg or Düsseldorf.', 'Main responsibilities in the first year and the specialist issues that will stay with external counsel.', 'German and English proficiency required for contracts, management advice and internal communication.', 'Reporting line, decision-making authority, team structure and approved compensation range.', 'Whether admission or a Syndikusrechtsanwalt role is required, with eligibility assessed separately for the position.'],
      faqs: [
        { title: 'Can we discuss a role before the job description is final?', text: 'Yes. Start with the business problem, reporting line and work you want to bring in-house. The search brief should resolve the level and scope before a shortlist is assessed.' },
        { title: 'Is this a service for employers or a list of job vacancies?', text: 'This page is for businesses hiring a lawyer for their own legal department. Describe your requirement through the employer enquiry form; job seekers can use the separate candidates section.' },
        { title: 'Can the position cover Austria or other European markets?', text: 'A regional remit can be included in the brief. Specify the employment location separately from the jurisdictions covered and identify where local external legal support will still be needed.' },
      ],
    },
    de: {
      title: 'Unternehmensjuristen in Deutschland finden | B Solution',
      description: 'Legal Counsel, Unternehmensjuristen oder General Counsel in Deutschland finden. Mit B Solution Aufgaben und Suchprofil für Ihr Unternehmen klären.',
      h1: 'Unternehmensjuristen und Legal Counsel in Deutschland finden',
      intro: 'Ihr Unternehmen braucht juristische Beratung, die im Geschäftsalltag zu Entscheidungen führt. B Solution unterstützt Arbeitgeber bei der Besetzung von Legal Counsel, Senior Legal Counsel, Head of Legal und General Counsel – auch wenn erstmals eine interne juristische Position entsteht.',
      scope: 'Entscheidend ist die tatsächliche Verantwortung: deutsche Wirtschaftsverträge, Beratung der Geschäftsführung, Steuerung externer Kanzleien oder mehrere betreute Länder. Eine Position mit Arbeitsort Deutschland braucht ein anderes Suchprofil als eine regionale Rolle, die Deutschland aus einem anderen Land betreut.',
      roles: [
        { title: 'Erster Unternehmensjurist', text: 'Legen Sie fest, welche Verträge und Entscheidungen künftig intern betreut werden, an wen die Position berichtet und welche Spezialfragen extern bleiben. Selbstständiges Arbeiten zählt ebenso wie Erfahrung in einer großen Rechtsabteilung.' },
        { title: 'Legal Counsel oder Senior Legal Counsel', text: 'Trennen Sie eine breite wirtschaftsrechtliche Aufgabe von einem Schwerpunkt in Arbeitsrecht, Technologie, Datenschutz, Transaktionen oder Regulierung. Beschreiben Sie die erwartete Verhandlungssicherheit und die direkte Zusammenarbeit mit den Fachbereichen.' },
        { title: 'Head of Legal oder General Counsel', text: 'Klären Sie Berichtslinie, Zugang zur Geschäftsführung sowie Verantwortung für Team, Risiken, Budget und externe Berater. Eine deutsche Länderfunktion unterscheidet sich von der Leitung einer DACH- oder europäischen Rechtsabteilung.' },
      ],
      situations: [
        { title: 'Juristische Kompetenz für das deutsche Geschäft aufbauen', text: 'Verteilen Sie Aufgaben zwischen lokaler Geschäftsführung und Konzernrechtsabteilung. Welche Themen erfordern deutsche Rechtsexpertise? Wann muss die Person mit Zentrale, Vertrieb oder Einkauf auf Englisch verhandeln?' },
        { title: 'Eine Schlüsselposition vertraulich nachbesetzen', text: 'Stimmen Sie Vertraulichkeit, beteiligte Entscheider und die Freigabe von Informationen je Suchphase ab. Für die erste Anfrage reicht ein Rollenprofil ohne sensible Angaben zu bestehenden Mitarbeitenden.' },
        { title: 'Von Deutschland aus mehrere Länder betreuen', text: 'Benennen Sie betreute Länder und den jeweiligen Arbeitsumfang. Deutschkenntnisse, englische Verhandlungssicherheit und die Koordination von Beratern in Mittel- und Osteuropa sind eigenständige Anforderungen.' },
      ],
      brief: ['Arbeitsort und Präsenz- oder Hybridmodell, etwa Berlin, Frankfurt, München, Hamburg oder Düsseldorf.', 'Wichtigste Aufgaben im ersten Jahr und Spezialfragen, die externe Kanzleien weiter übernehmen.', 'Erforderliches Deutsch und Englisch für Verträge, Managementberatung und interne Kommunikation.', 'Berichtslinie, Entscheidungsspielraum, Teamstruktur und freigegebener Vergütungsrahmen.', 'Ob eine Zulassung oder Tätigkeit als Syndikusrechtsanwalt erforderlich ist; die Voraussetzungen werden für die konkrete Stelle gesondert geprüft.'],
      faqs: [
        { title: 'Können wir anfragen, bevor die Stellenbeschreibung feststeht?', text: 'Ja. Ausgangspunkt sind Ihr geschäftlicher Bedarf, die Berichtslinie und die Aufgaben, die Sie intern abdecken möchten. Verantwortung und Seniorität sollten vor der Bewertung von Kandidaten geklärt sein.' },
        { title: 'Ist dies ein Angebot für Arbeitgeber oder eine Stellenbörse?', text: 'Diese Seite richtet sich an Unternehmen, die eine eigene juristische Position besetzen möchten. Nutzen Sie das Formular für Ihren Personalbedarf. Für Bewerber gibt es einen getrennten Kandidatenbereich.' },
        { title: 'Kann die Rolle auch Österreich oder weitere Länder abdecken?', text: 'Ein regionaler Verantwortungsbereich lässt sich im Suchprofil berücksichtigen. Trennen Sie Arbeitsort und betreute Rechtsordnungen und benennen Sie den verbleibenden Bedarf an lokaler externer Beratung.' },
      ],
    },
  },
  'hire-in-house-counsel-austria': {
    en: {
      title: 'Hire In-House Legal Counsel in Austria | B Solution',
      description: 'Hire a Legal Counsel, Head of Legal or first in-house lawyer in Austria. Discuss Vienna-based and regional legal recruitment with B Solution.',
      h1: 'Hire in-house legal counsel in Austria',
      intro: 'For an Austrian company or an international group with operations in Austria, the right legal hire depends on how the business works. B Solution helps employers shape and recruit for corporate legal roles, from a first Unternehmensjurist to the head of a legal department.',
      scope: 'A Vienna-based regional team, an industrial business in Upper Austria and a company building its first legal function have different requirements. Define the employment location, Austrian legal responsibilities and any CEE or DACH remit before deciding on the candidate profile.',
      roles: [
        { title: 'First Unternehmensjurist or Legal Counsel', text: 'Identify recurring commercial contracts, the management decisions requiring legal input and the outside-counsel budget. A first hire needs a clear mandate and a practical route to specialist support.' },
        { title: 'Senior Legal Counsel', text: 'Decide whether the priority is commercial contracting, employment, corporate matters, technology, real estate or a regulated business. Translate that priority into examples of decisions the person must handle independently.' },
        { title: 'Head of Legal or General Counsel', text: 'Set the leadership remit: an Austrian legal function, group-level advice or a regional team. Define reporting lines, relationships with compliance and finance, team responsibilities and external counsel oversight.' },
      ],
      situations: [
        { title: 'A Vienna-based regional legal role', text: 'A headquarters or regional hub may support Austria alongside CEE markets. List the jurisdictions, internal stakeholders and travel expectations; regional coordination experience does not replace every country-specific qualification.' },
        { title: 'A legal hire close to an operating business', text: 'For a manufacturing, technology or services business, the ability to advise local teams matters. State whether the person must regularly work in Linz, Graz, Salzburg or another employment location, rather than assuming Vienna is the only talent market.' },
        { title: 'Moving recurring legal work in-house', text: 'Map contract volumes, escalation points and the work currently handled by external firms. This helps distinguish a commercially focused generalist from a specialist or a leadership appointment.' },
      ],
      brief: ['Employment location in Austria, workplace attendance, travel and relocation expectations.', 'Austrian responsibilities and any countries supported from the same role.', 'German and English requirements for legal drafting, negotiations and internal advice.', 'Core legal workload, industry context and access to external specialist advisers.', 'Reporting line, seniority, budget and responsibilities during the first year.'],
      faqs: [
        { title: 'Can a role in Austria include CEE responsibilities?', text: 'Yes, the search brief can include regional coordination. Identify where the lawyer will be employed, the legal work performed directly and the jurisdictions supported through local advisers.' },
        { title: 'Do we need a generalist or a specialist?', text: 'Start with the recurring workload and the decisions causing delays. A generalist may be right for broad commercial support; a specialist profile should be tied to a defined need rather than a long list of unrelated subjects.' },
        { title: 'Can we enquire about a role outside Vienna?', text: 'Yes. Include the actual employment location and attendance requirements in your enquiry so these can be discussed before the search scope is agreed.' },
      ],
    },
    de: {
      title: 'Unternehmensjuristen in Österreich finden | B Solution',
      description: 'Unternehmensjuristen, Legal Counsel oder Head of Legal für Österreich finden. Mit B Solution Aufgaben, Arbeitsort und regionales Suchprofil klären.',
      h1: 'Unternehmensjuristen und Legal Counsel in Österreich finden',
      intro: 'Für ein österreichisches Unternehmen oder eine internationale Gruppe mit Geschäft in Österreich muss die juristische Besetzung zum tatsächlichen Betrieb passen. B Solution unterstützt Arbeitgeber vom ersten Unternehmensjuristen bis zur Leitung einer Rechtsabteilung.',
      scope: 'Ein regionales Team in Wien, ein Industriebetrieb in Oberösterreich und ein Unternehmen mit der ersten internen Rechtsfunktion brauchen unterschiedliche Profile. Klären Sie Arbeitsort, österreichische Zuständigkeiten und einen möglichen CEE- oder DACH-Auftrag, bevor das Kandidatenprofil festgelegt wird.',
      roles: [
        { title: 'Erster Unternehmensjurist oder Legal Counsel', text: 'Erfassen Sie wiederkehrende Wirtschaftsverträge, Beratungsbedarf der Geschäftsführung und das Budget für externe Kanzleien. Die erste interne Besetzung braucht einen klaren Auftrag und Zugang zu Spezialberatung.' },
        { title: 'Senior Legal Counsel', text: 'Liegt der Schwerpunkt auf Wirtschaftsverträgen, Arbeitsrecht, Gesellschaftsrecht, Technologie, Immobilien oder einem regulierten Geschäft? Beschreiben Sie anhand konkreter Entscheidungen, was die Person selbstständig übernehmen soll.' },
        { title: 'Head of Legal oder General Counsel', text: 'Bestimmen Sie die Führungsaufgabe: österreichische Rechtsabteilung, Konzernberatung oder regionales Team. Dazu gehören Berichtslinie, Zusammenarbeit mit Compliance und Finanzen, Personalverantwortung und Steuerung externer Kanzleien.' },
      ],
      situations: [
        { title: 'Regionale Rechtsfunktion mit Arbeitsort Wien', text: 'Eine Zentrale oder ein regionaler Hub kann Österreich und CEE-Märkte betreuen. Benennen Sie Rechtsordnungen, interne Ansprechpartner und Reisetätigkeit. Erfahrung in regionaler Koordination ersetzt nicht jede länderspezifische Qualifikation.' },
        { title: 'Juristische Unterstützung nah am operativen Geschäft', text: 'In Industrie, Technologie und Dienstleistungen zählt die Zusammenarbeit mit lokalen Teams. Geben Sie an, ob regelmäßige Präsenz in Linz, Graz, Salzburg oder einem anderen Arbeitsort nötig ist, statt Wien als einzigen Kandidatenmarkt vorauszusetzen.' },
        { title: 'Wiederkehrende Rechtsarbeit intern abdecken', text: 'Erfassen Sie Vertragsvolumen, Eskalationswege und bisher extern bearbeitete Aufgaben. So lässt sich unterscheiden, ob ein wirtschaftsnaher Generalist, ein Spezialist oder eine juristische Führungskraft gebraucht wird.' },
      ],
      brief: ['Arbeitsort in Österreich, Präsenzmodell, Reisetätigkeit und mögliche Umzugsanforderungen.', 'Österreichische Zuständigkeiten und weitere Länder, die dieselbe Position betreuen soll.', 'Deutsch und Englisch für Vertragsgestaltung, Verhandlungen und interne Beratung.', 'Juristisches Tagesgeschäft, Branche und Zugang zu externer Spezialberatung.', 'Berichtslinie, Seniorität, Budget und Verantwortung im ersten Jahr.'],
      faqs: [
        { title: 'Kann eine Position in Österreich auch CEE-Aufgaben umfassen?', text: 'Ja, regionale Koordination kann Teil des Suchprofils sein. Trennen Sie den Beschäftigungsort, direkt bearbeitete Rechtsfragen und Länder, in denen lokale Berater eingebunden bleiben.' },
        { title: 'Brauchen wir einen Generalisten oder Spezialisten?', text: 'Beginnen Sie mit dem wiederkehrenden Arbeitsumfang und Entscheidungen, die heute stocken. Für breite wirtschaftsrechtliche Unterstützung kann ein Generalist passen; ein Spezialprofil sollte an einen klaren Bedarf anknüpfen.' },
        { title: 'Können wir eine Position außerhalb Wiens anfragen?', text: 'Ja. Nennen Sie tatsächlichen Arbeitsort und Präsenzanforderungen, damit diese vor der Vereinbarung des Suchumfangs besprochen werden können.' },
      ],
    },
  },
  'law-firm-recruitment-germany': {
    en: {
      title: 'Law Firm Recruitment Germany | Partners, Counsel & Teams',
      description: 'Recruit partners, counsel and legal teams for law firms in Germany. Discuss practice requirements and a confidential search brief with B Solution.',
      h1: 'Recruit partners, counsel and legal teams in Germany',
      intro: 'A law firm hiring in Germany needs more than a matching practice-area label. B Solution helps firms define senior lawyer, partner and team recruitment around the work to be delivered, the practice strategy and the conditions for a successful move.',
      scope: 'Whether you are strengthening an established office or exploring a new practice, separate delivery capacity, specialist expertise and business development expectations. A senior associate appointment is different from a lateral partner move or the integration of a team.',
      roles: [
        { title: 'Senior Associate or Counsel', text: 'Define the complexity of matters, independent client contact, supervision and the intended progression. Align the title with the responsibilities rather than assuming titles mean the same thing across firms.' },
        { title: 'Lateral Partner', text: 'Clarify the practice strategy, governance, remuneration model and business development expectations. Discuss the basis for assessing client relationships without treating any client or revenue as guaranteed to transfer.' },
        { title: 'Practice team', text: 'Map each role, leadership, capacity, support requirements and integration responsibilities. A team move needs an agreed operating model as well as an assessment of individual lawyers.' },
      ],
      situations: [
        { title: 'Adding capacity in an established German office', text: 'Explain which matters are growing and where the current team lacks time or expertise. State the actual employment location, for example Frankfurt, Munich, Berlin, Hamburg or Düsseldorf, and the expected presence with clients and colleagues.' },
        { title: 'Building a cross-border practice', text: 'Define German-law work separately from international coordination. English-language client work, DACH relationships and CEE experience may all matter, but they should be weighted against the practice you intend to build.' },
        { title: 'Planning succession or a discreet lateral move', text: 'Agree who will know about the search, when the firm can be identified and what information is needed before each meeting. Start with a confidential mandate outline rather than client names or sensitive files.' },
      ],
      brief: ['Practice area and matter mix: corporate/M&A, disputes, employment, IP/IT, real estate, competition, tax, energy or financial services.', 'Office location, professional qualification required and working languages.', 'Seniority, supervision, client responsibility and realistic development path.', 'Partner or team integration, decision-makers and remuneration framework.', 'Confidentiality requirements, hiring reason and the stages of the selection process.'],
      faqs: [
        { title: 'Can we enquire about both an individual and a team?', text: 'Yes. Describe the capability you need and whether an individual hire or a team could meet it. Team composition and integration should be assessed separately from individual qualifications.' },
        { title: 'Do partner searches assume a portable client book?', text: 'No. The brief should state business development expectations explicitly. Existing client relationships require careful assessment; client choice and future revenues cannot be assumed.' },
        { title: 'Can the initial discussion remain confidential?', text: 'Use a high-level practice and role description in the enquiry. The disclosure process and detailed search scope can then be agreed directly before sensitive information is shared.' },
      ],
    },
    de: {
      title: 'Personalberatung für Kanzleien in Deutschland | B Solution',
      description: 'Partner, Counsel und Anwaltsteams für Kanzleien in Deutschland finden. Mit B Solution Praxisbedarf, Integration und Suchumfang besprechen.',
      h1: 'Partner, Counsel und Anwaltsteams für Kanzleien in Deutschland finden',
      intro: 'Bei einer Kanzleibesetzung reicht das passende Rechtsgebiet allein nicht aus. B Solution unterstützt Kanzleien bei der Suche nach erfahrenen Anwälten, Partnern und Teams – ausgehend von Mandatsarbeit, Praxisstrategie und den Voraussetzungen eines tragfähigen Wechsels.',
      scope: 'Ob Sie einen bestehenden Standort verstärken oder ein Rechtsgebiet aufbauen: Trennen Sie Bearbeitungskapazität, Spezialwissen und Erwartungen an die Geschäftsentwicklung. Ein Senior Associate erfordert ein anderes Suchprofil als ein Partnerwechsel oder die Integration eines Teams.',
      roles: [
        { title: 'Senior Associate oder Counsel', text: 'Definieren Sie Komplexität der Mandate, selbstständigen Mandantenkontakt, fachliche Führung und Entwicklungsperspektive. Titel sollten zur Verantwortung passen; sie sind zwischen Kanzleien nicht ohne Weiteres vergleichbar.' },
        { title: 'Lateral Partner', text: 'Klären Sie Praxisstrategie, Entscheidungsstrukturen, Vergütungsmodell und Erwartungen an den Geschäftsaufbau. Bestehende Mandantenbeziehungen müssen bewertet werden, ohne einen Übergang von Mandaten oder Umsatz vorauszusetzen.' },
        { title: 'Anwaltsteam', text: 'Erfassen Sie einzelne Rollen, Leitung, Kapazität, Unterstützungsbedarf und Integrationsverantwortung. Ein Teamwechsel braucht neben der Bewertung der Anwälte ein abgestimmtes Modell für die Zusammenarbeit.' },
      ],
      situations: [
        { title: 'Einen deutschen Kanzleistandort verstärken', text: 'Welche Mandate wachsen, wo fehlen Zeit oder Fachkenntnisse? Benennen Sie den tatsächlichen Arbeitsort, etwa Frankfurt, München, Berlin, Hamburg oder Düsseldorf, und die erwartete Präsenz bei Mandanten und im Team.' },
        { title: 'Eine grenzüberschreitende Praxis entwickeln', text: 'Trennen Sie Arbeit im deutschen Recht von internationaler Koordination. Englische Mandatsarbeit, DACH-Beziehungen und CEE-Erfahrung können relevant sein; gewichten Sie sie nach der Praxis, die entstehen soll.' },
        { title: 'Nachfolge oder einen vertraulichen Wechsel vorbereiten', text: 'Klären Sie Mitwisser, Zeitpunkt der Offenlegung des Kanzleinamens und Informationsbedarf vor jedem Gespräch. Für den Einstieg genügt ein vertraulicher Mandatsrahmen ohne Mandantennamen oder sensible Unterlagen.' },
      ],
      brief: ['Rechtsgebiet und Mandatsstruktur: Gesellschaftsrecht/M&A, Streitbeilegung, Arbeitsrecht, IP/IT, Immobilien, Kartellrecht, Steuern, Energie oder Finanzdienstleistungen.', 'Kanzleistandort, benötigte berufliche Qualifikation und Arbeitssprachen.', 'Seniorität, fachliche Führung, Mandantenverantwortung und realistische Entwicklungsperspektive.', 'Integration von Partner oder Team, Entscheider und Vergütungsrahmen.', 'Vertraulichkeit, Anlass der Besetzung und Schritte des Auswahlverfahrens.'],
      faqs: [
        { title: 'Können wir sowohl Einzelpersonen als auch Teams anfragen?', text: 'Ja. Beschreiben Sie die benötigte Kompetenz und ob eine einzelne Person oder ein Team diese abdecken könnte. Teamzusammensetzung und Integration werden getrennt von individuellen Qualifikationen betrachtet.' },
        { title: 'Wird bei einer Partnersuche ein übertragbarer Mandantenstamm vorausgesetzt?', text: 'Nein. Erwartungen an den Geschäftsaufbau gehören ausdrücklich ins Suchprofil. Bestehende Mandantenbeziehungen müssen sorgfältig geprüft werden; Mandantenentscheidung und künftige Umsätze lassen sich nicht voraussetzen.' },
        { title: 'Kann der erste Austausch vertraulich bleiben?', text: 'Nutzen Sie für die Anfrage eine allgemeine Beschreibung von Praxis und Rolle. Offenlegung und Suchumfang können direkt abgestimmt werden, bevor sensible Informationen geteilt werden.' },
      ],
    },
  },
  'law-firm-recruitment-austria': {
    en: {
      title: 'Law Firm Recruitment Austria | Partners, Counsel & Teams',
      description: 'Recruit senior lawyers, partners and teams for a law firm in Austria. Discuss practice growth, succession and Vienna or regional hiring with B Solution.',
      h1: 'Recruit senior lawyers, partners and teams in Austria',
      intro: 'For an Austrian law firm, a senior appointment should strengthen the practice you intend to build. B Solution helps firms define partner, experienced lawyer and team searches around Austrian client work, international mandates and the practical requirements of integration.',
      scope: 'A Vienna-based international practice and a specialist firm elsewhere in Austria may need different experience, client skills and working arrangements. Begin with the mandate mix and the level of responsibility, then decide whether an individual or team is the appropriate solution.',
      roles: [
        { title: 'Experienced lawyer or Counsel', text: 'Define independent matter handling, client relationships and supervision of junior colleagues. State the Austrian qualification needed and assess the intended responsibility separately from a title used at a previous firm.' },
        { title: 'Partner appointment', text: 'Set out the strategic reason for the hire, governance, remuneration and expectations for practice development. Clarify how the new partner would work with existing Austrian and international teams.' },
        { title: 'Team or practice integration', text: 'Define which expertise is needed, how each person would fit and what operational support is available. Agree leadership, conflicts review and integration planning without assuming that clients will automatically move.' },
      ],
      situations: [
        { title: 'Strengthening an international practice in Vienna', text: 'Separate Austrian-law capability from the coordination of cross-border mandates. Specify German and English drafting requirements, direct client contact and any regional CEE responsibilities.' },
        { title: 'Building expertise beyond the current team', text: 'A firm may need depth in technology, employment, disputes, real estate, corporate work or another practice. Describe the matters to be handled and the working location, including requirements outside Vienna.' },
        { title: 'Succession and sustainable practice development', text: 'Clarify the handover, existing team responsibilities and the leadership role expected of the incoming lawyer. Allow for a structured discussion of professional fit, governance and the continuity of client service.' },
      ],
      brief: ['Practice area, Austrian legal responsibilities and the mix of domestic and international mandates.', 'Employment location, attendance requirements, working languages and professional qualification.', 'Matter ownership, client responsibility and supervision expected from the new colleague.', 'For partners or teams: governance, remuneration, operational support and integration.', 'Reason for the search, confidentiality boundaries and the people approving the appointment.'],
      faqs: [
        { title: 'Is the service limited to Vienna?', text: 'No. Describe the actual Austrian employment location and presence requirements. These should be discussed at the outset rather than treating all Austrian searches as Vienna-based.' },
        { title: 'Can a search include corporate, disputes or specialist practices?', text: 'The enquiry can specify your practice area and the level of expertise needed. Describe the relevant matters and client responsibilities so the scope can be agreed for your firm.' },
        { title: 'What should we share in a first enquiry?', text: 'A high-level description of the role, practice, location and hiring reason is enough to start. Please leave out client names, confidential matter details and personal information about existing employees.' },
      ],
    },
    de: {
      title: 'Personalberatung für Kanzleien in Österreich | B Solution',
      description: 'Rechtsanwälte, Partner und Teams für Kanzleien in Österreich finden. Mit B Solution Praxisaufbau, Nachfolge und den passenden Suchumfang besprechen.',
      h1: 'Rechtsanwälte, Partner und Teams für Kanzleien in Österreich finden',
      intro: 'Eine erfahrene juristische Besetzung soll die Praxis stärken, die Ihre Kanzlei entwickeln möchte. B Solution unterstützt Kanzleien bei Partner-, Anwalts- und Teamsuchen mit Blick auf österreichische Mandatsarbeit, internationale Aufgaben und die praktische Integration.',
      scope: 'Eine internationale Praxis in Wien und eine spezialisierte Kanzlei in einem anderen Teil Österreichs brauchen unterschiedliche Erfahrung, Mandantenkompetenz und Arbeitsmodelle. Beginnen Sie mit Mandatsstruktur und Verantwortung, bevor Sie sich auf eine einzelne Person oder ein Team festlegen.',
      roles: [
        { title: 'Erfahrener Rechtsanwalt oder Counsel', text: 'Definieren Sie selbstständige Mandatsbearbeitung, Mandantenbeziehungen und Anleitung jüngerer Kollegen. Benennen Sie die benötigte österreichische Berufsqualifikation und bewerten Sie die Verantwortung unabhängig vom bisherigen Kanzleititel.' },
        { title: 'Partnerbesetzung', text: 'Klären Sie strategischen Anlass, Entscheidungsstrukturen, Vergütung und Erwartungen an die Praxisentwicklung. Wie soll der neue Partner mit bestehenden österreichischen und internationalen Teams zusammenarbeiten?' },
        { title: 'Integration eines Teams oder einer Praxis', text: 'Bestimmen Sie benötigte Kompetenzen, einzelne Rollen und verfügbare Unterstützung. Vereinbaren Sie Leitung, Konfliktprüfung und Integration, ohne den automatischen Wechsel von Mandanten vorauszusetzen.' },
      ],
      situations: [
        { title: 'Eine internationale Praxis in Wien verstärken', text: 'Trennen Sie österreichische Rechtsexpertise von der Koordination grenzüberschreitender Mandate. Definieren Sie deutsche und englische Vertragsarbeit, direkten Mandantenkontakt und mögliche regionale CEE-Aufgaben.' },
        { title: 'Zusätzliche fachliche Tiefe aufbauen', text: 'Gesucht werden kann Verstärkung etwa für Technologie, Arbeitsrecht, Streitbeilegung, Immobilien oder Gesellschaftsrecht. Beschreiben Sie konkrete Mandate und den Arbeitsort, auch wenn dieser außerhalb Wiens liegt.' },
        { title: 'Nachfolge und nachhaltige Praxisentwicklung', text: 'Klären Sie Übergabe, Zuständigkeiten des bestehenden Teams und die Führungsaufgabe der neuen Person. Berufliche Passung, Entscheidungsstrukturen und Kontinuität der Mandantenbetreuung gehören in ein strukturiertes Gespräch.' },
      ],
      brief: ['Rechtsgebiet, österreichische Zuständigkeiten und Verhältnis nationaler zu internationalen Mandaten.', 'Arbeitsort, Präsenzmodell, Arbeitssprachen und benötigte Berufsqualifikation.', 'Selbstständige Mandatsführung, Mandantenverantwortung und fachliche Anleitung.', 'Bei Partnern oder Teams: Entscheidungsstrukturen, Vergütung, Unterstützung und Integration.', 'Suchanlass, Grenzen der Vertraulichkeit und an der Besetzung beteiligte Entscheider.'],
      faqs: [
        { title: 'Beschränkt sich die Suche auf Wien?', text: 'Nein. Beschreiben Sie tatsächlichen Arbeitsort und Präsenzanforderungen in Österreich. Diese gehören an den Anfang des Gesprächs, statt jede österreichische Suche als Wiener Besetzung zu behandeln.' },
        { title: 'Können wir Gesellschaftsrecht, Streitbeilegung oder Spezialgebiete anfragen?', text: 'Nennen Sie Ihr Rechtsgebiet und die benötigte Erfahrung. Konkrete Mandate und Mandantenverantwortung helfen, den Suchumfang für Ihre Kanzlei abzustimmen.' },
        { title: 'Welche Angaben reichen für die erste Anfrage?', text: 'Eine allgemeine Beschreibung von Rolle, Rechtsgebiet, Standort und Suchanlass genügt. Lassen Sie Mandantennamen, vertrauliche Mandatsdetails und persönliche Angaben zu bestehenden Mitarbeitenden bitte weg.' },
      ],
    },
  },
}

export function dachMetadata(slug: DachSlug, locale: DachLocale): Metadata {
  const copy = dachCopy[slug][locale]
  const canonical = `${SITE_URL}${dachHref(slug, locale)}`
  return { title: { absolute: copy.title.endsWith(' | B Solution') ? copy.title : `${copy.title} | B Solution` }, description: copy.description,
    alternates: { canonical, languages: { en: `${SITE_URL}${dachHref(slug, 'en')}`, de: `${SITE_URL}${dachHref(slug, 'de')}`, 'x-default': `${SITE_URL}${dachHref(slug, 'en')}` } },
    openGraph: { title: copy.title, description: copy.description, url: canonical, type: 'website', locale: locale === 'de' ? 'de_DE' : 'en_GB', images: [{ url: '/images/og-image.jpg', width: 1200, height: 630 }] },
  }
}
export function dachMessageContext(slug: DachSlug, role: string): string {
  const copy = dachCopy[slug].en
  const selected = copy.roles.find(item => item.title === role)?.title ?? 'Not selected'
  return `Employer enquiry: ${copy.h1}\nCountry: ${slug.endsWith('germany') ? 'Germany' : 'Austria'}\nAudience: ${slug.startsWith('hire-') ? 'Corporate legal department' : 'Law firm'}\nRole: ${selected}`
}

// Page-specific descriptions match the visible copy; country means service
// coverage, never an assertion of a local office or local establishment.
export function dachStructuredData(slug: DachSlug, locale: DachLocale) {
  const copy = dachCopy[slug][locale]
  const url = `${SITE_URL}${dachHref(slug, locale)}`
  const country = slug.endsWith('germany') ? 'Germany' : 'Austria'
  return { '@context': 'https://schema.org', '@graph': [
    { ...buildWebPageSchema({ name: copy.h1, description: copy.intro, url, locale }), mainEntity: { '@id': `${url}#service` } },
    { ...buildServiceSchema({ name: copy.h1, description: copy.intro, url, locale }),
      areaServed: [{ '@type': 'Country', name: country }],
      audience: { '@type': 'Audience', audienceType: slug.startsWith('hire-') ? 'Corporate legal departments' : 'Law firms' },
    },
  ] }
}
