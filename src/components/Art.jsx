import catLogo from '../assets/cat-logo.webp'
import wordmark from '../assets/wordmark.webp'
export function SocialIcon({ name, className = 'w-5 h-5' }) {
  const p = {
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
      </>
    ),
    facebook: <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H7v3h2v9h3v-9h2.5l.5-3h-3V7a1 1 0 0 1 1-1h2z" />,
    youtube: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <path d="M10 9l5 3-5 3z" fill="currentColor" />
      </>
    ),
    x: <path d="M4 4l16 16M20 4L4 20" />,
  }[name]
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p}
    </svg>
  )
}

// Brand mark: the INHALE cat + the INHALE wordmark from the packaging.
export function Logo({ className = '', size = 'md' }) {
  const big = size === 'lg'
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <img src={catLogo} alt="" width="256" height="195" className={big ? 'h-14 w-auto' : 'h-8 w-auto sm:h-10 lg:h-11'} />
      <img src={wordmark} alt="INHALE" width="288" height="54" className={big ? 'h-9 w-auto' : 'h-[1.05rem] w-auto sm:h-6 lg:h-7'} />
    </span>
  )
}
