import { SLOGAN } from '../config/site'
import PageShell from './PageShell'

// Article titles and summaries from the client. The full articles are still to be written,
// so each card is marked "Coming soon" rather than linking to an empty page.
const POSTS = [
  { title: 'The Goodness of Mint', copy: 'Discover the refreshing character of mint and its place in traditional wellness rituals.' },
  { title: 'Eucalyptus – A Fresh Perspective', copy: 'Learn about eucalyptus, its distinctive aroma and its traditional uses.' },
  { title: 'Tulsi – The Sacred Herb', copy: 'Explore the heritage and traditional importance of Tulsi in Indian culture.' },
  { title: 'Nature in Every Breath', copy: 'Discover how botanical ingredients inspire our INHALE herbal inhaler.' },
  { title: 'The Story Behind INHALE', copy: 'Learn about our inspiration, our ingredients and the idea behind creating INHALE.' },
  { title: 'Freshness On The Go', copy: 'Simple everyday rituals for bringing a refreshing experience wherever life takes you.' },
]

export default function Journal() {
  return (
    <PageShell page="journal" wide eyebrow="Discover the goodness of nature" intro="Welcome to the INHALE Journal – your space to explore nature-inspired freshness, botanical ingredients, everyday rituals and simple ways to embrace a refreshing lifestyle.">
      <h2 className="text-2xl font-extrabold uppercase text-[#14321c]">Explore our blogs</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {POSTS.map((p, i) => (
          <article key={p.title} className="flex flex-col rounded-[20px] border border-[#14321c]/10 bg-white p-6">
            <span className="text-sm font-extrabold text-[#2d7a2c]">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-2 text-xl font-extrabold leading-tight text-[#14321c]">{p.title}</h3>
            <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-[#3a4a3a]">{p.copy}</p>
            <span className="mt-5 self-start rounded-full bg-[#14321c]/5 px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-[#14321c]/60">Coming soon</span>
          </article>
        ))}
      </div>
      <section className="mt-14 rounded-[22px] bg-[#1f5a24] p-8 text-center text-white">
        <h2 className="text-2xl font-extrabold uppercase">Stay inspired. Stay fresh.</h2>
        <p className="mx-auto mt-2 max-w-xl text-white/85">At INHALE, we celebrate nature, simplicity and everyday freshness. Discover, learn and experience the little things that make everyday life feel fresh.</p>
        <p className="mt-4 font-semibold text-[#f3dc8f]">INHALE – {SLOGAN}</p>
      </section>
    </PageShell>
  )
}
