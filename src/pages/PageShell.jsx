import { ChevronRight } from 'lucide-react'
import { PAGES } from '../config/site'

// Common layout for the separate pages: breadcrumb, title, readable column.
export default function PageShell({ page, eyebrow, intro, wide = false, children }) {
  return (
    <main className="bg-[#F5F3EB] pb-24 pt-16 lg:pt-[4.5rem]">
      <div className="border-b border-[#14321c]/10 bg-[#1f5a24] text-white">
        <div className={`hero-in mx-auto px-5 py-12 lg:px-8 lg:py-16 ${wide ? 'max-w-[1100px]' : 'max-w-[820px]'}`}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-white/70">
            <a href="#" className="hover:text-white">
              Home
            </a>
            <ChevronRight className="h-3.5 w-3.5" />
            <span aria-current="page" className="text-white">
              {PAGES[page]}
            </span>
          </nav>
          {eyebrow && <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-[#f3dc8f]">{eyebrow}</p>}
          <h1 className="mt-2 text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.01em]">{PAGES[page]}</h1>
          {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">{intro}</p>}
        </div>
      </div>
      <div data-reveal className={`mx-auto px-5 pt-12 lg:px-8 lg:pt-16 ${wide ? 'max-w-[1100px]' : 'max-w-[820px]'}`}>{children}</div>
    </main>
  )
}
