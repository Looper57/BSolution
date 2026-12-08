// Test only: a local stand-in for the LawBridge positions feed with one
// position in the new shape (Czech original, confirmed en + de, no pl) and
// one in the old shape (no sourceLocale, no translations). Synthetic text.
import { createServer } from 'node:http'

const port = Number(process.env.POSITIONS_FIXTURE_PORT ?? 3197)
const validThrough = '2099-12-31T23:59:59Z'
const positions = [
  {
    id: 900000000000001, title: 'Advokát/ka – Corporate / M&A', city: 'Praha', country: 'Czech Republic', employer: '',
    description: 'Pro větší českou advokátní kancelář hledáme advokáta nebo advokátku.\n\nPožadujeme:\n- zápis v seznamu advokátů ČAK\n- výbornou angličtinu',
    postedAt: '2026-11-11T05:22:11.397', validThrough, sourceLocale: 'cs',
    translations: {
      en: { title: 'Attorney – Corporate / M&A', description: 'For a larger Czech law firm we are looking for an attorney.\n\nRequirements:\n- admission to the Czech Bar Association\n- excellent English' },
      de: { title: 'Rechtsanwalt (m/w/d) – Corporate / M&A', description: 'Für eine größere tschechische Kanzlei suchen wir einen Rechtsanwalt (m/w/d).\n\nAnforderungen:\n- Zulassung bei der Tschechischen Rechtsanwaltskammer\n- sehr gutes Englisch' },
    },
  },
  {
    id: 900000000000002, title: 'Koncipient/ka – soudní spory', city: 'Brno', country: 'Czech Republic', employer: '',
    description: 'Pro menší kancelář v Brně hledáme koncipienta se zájmem o soudní spory.', postedAt: '2026-11-12T08:00:00Z', validThrough,
  },
]

createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json')
  if (req.url?.startsWith('/positions')) return res.end(JSON.stringify({ positions }))
  if (req.url === '/health') return res.end('{}')
  return res.end(JSON.stringify({ jobs: [] }))
}).listen(port, '127.0.0.1')
