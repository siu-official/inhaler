import terms from '../content/terms.txt?raw'
import privacy from '../content/privacy.txt?raw'
import shipping from '../content/shipping.txt?raw'
import returns from '../content/returns.txt?raw'
import { CONTACT } from '../config/site'
import PageShell from './PageShell'

const TEXT = { terms, privacy, shipping, returns }

// Fill the placeholders we have real details for; anything still in [brackets] stays visible.
const fill = (s) =>
  s
    .replace(/\[(?:Insert |Your )?Official(?: Business)? Email(?: Address)?\]/gi, CONTACT.email)
    .replace(/\[(?:Insert |Your )?Business (?:Contact|WhatsApp) Number\]/gi, CONTACT.phone)

const DETAIL = /^(Brand|Company|Business Entity|Email|WhatsApp|Phone|Address|Registered Address|Country|Location):\s*(.*)$/

function Value({ k, v }) {
  if (/^\[.*\]$/.test(v)) return <span className="rounded bg-[#fff3c4] px-1.5 py-0.5 text-[#7a5a10]">{v}</span>
  if (k === 'Email') return <a className="font-semibold text-[#1f5a24] underline" href={`mailto:${v}`}>{v}</a>
  if (k === 'WhatsApp' || k === 'Phone') return <a className="font-semibold text-[#1f5a24] underline" href={`tel:+${CONTACT.phoneRaw}`}>{v}</a>
  return v
}

// Turns the plain policy text into headings, paragraphs, lists and a details block.
function render(raw) {
  const lines = fill(raw).split(/\r?\n/).slice(1) // first line is the title
  const out = []
  let list = null
  let details = null
  const flush = () => {
    if (list) out.push(<ul key={`u${out.length}`} className="my-4 list-disc space-y-1.5 pl-6 marker:text-[#2d7a2c]">{list}</ul>)
    if (details) out.push(<dl key={`d${out.length}`} className="my-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-[16px] border border-[#14321c]/10 bg-white p-5">{details}</dl>)
    list = details = null
  }
  lines.forEach((l, i) => {
    const t = l.trim()
    if (!t) return
    if (t.startsWith('* ')) {
      if (details) flush()
      ;(list ||= []).push(<li key={i}>{t.slice(2)}</li>)
      return
    }
    const d = t.match(DETAIL)
    if (d) {
      if (list) flush()
      ;(details ||= []).push(
        <dt key={`k${i}`} className="font-semibold text-[#14321c]">{d[1]}</dt>,
        <dd key={`v${i}`} className="text-[#3a4a3a]"><Value k={d[1]} v={d[2]} /></dd>,
      )
      return
    }
    flush()
    if (t.startsWith('Last Updated')) out.push(<p key={i} className="mb-6 text-sm font-semibold text-[#2d7a2c]">{t}</p>)
    else if (t === '⸻') out.push(<hr key={i} className="my-8 border-[#14321c]/15" />)
    else if (/^\d+\.\s+\S/.test(t) && t.length < 70) out.push(<h2 key={i} className="mb-3 mt-10 text-xl font-extrabold text-[#14321c]">{t}</h2>)
    else out.push(<p key={i} className="my-3 leading-relaxed text-[#2f3a30]">{t}</p>)
  })
  flush()
  return out
}

export default function Legal({ page }) {
  return (
    <PageShell page={page}>
      <article className="text-[1.02rem]">{render(TEXT[page])}</article>
    </PageShell>
  )
}
