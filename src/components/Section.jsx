// Consistent section heading: small label, title, optional line under it.
export function SectionHead({ eyebrow, title, sub, dark = true, className = '' }) {
  return (
    <header data-reveal className={`mx-auto max-w-3xl text-center ${className}`}>
      {eyebrow && <p className={`text-xs font-bold uppercase tracking-[0.22em] ${dark ? 'text-[#f3dc8f]' : 'text-[#2d7a2c]'}`}>{eyebrow}</p>}
      <h2 className={`mt-3 font-sans text-[clamp(2rem,4.2vw,3.6rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.01em] ${dark ? 'text-white' : 'text-[#14321c]'}`}>{title}</h2>
      {sub && <p className={`mx-auto mt-3 max-w-xl text-[0.95rem] sm:mt-4 sm:text-base leading-relaxed lg:text-lg ${dark ? 'text-white/80' : 'text-[#3a4a3a]'}`}>{sub}</p>}
    </header>
  )
}
