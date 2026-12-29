import { Leaf } from 'lucide-react'
import { INGREDIENTS } from '../config/site'

// Slow strip of the real ingredient names under the hero.
export default function Ticker() {
  const names = INGREDIENTS.filter((g) => g.pct).map((g) => g.name)
  const row = [...names, ...names]
  return (
    <div className="marquee-wrap overflow-hidden border-y border-[#d9bb6e]/50 bg-[#f3dc8f] py-3 text-[#14321c]" aria-label={`Ingredients: ${names.join(', ')}`}>
      <div className="marquee flex w-max items-center gap-8 whitespace-nowrap" aria-hidden="true">
        {[...row, ...row].map((n, i) => (
          <span key={i} className="flex items-center gap-8 text-sm font-extrabold uppercase tracking-[0.14em]">
            {n}
            <Leaf className="h-4 w-4 text-[#2d7a2c]" />
          </span>
        ))}
      </div>
    </div>
  )
}
