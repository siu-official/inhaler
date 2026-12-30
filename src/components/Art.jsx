<<<<<<< HEAD
import catLogo from '../assets/cat-logo.webp'
import wordmark from '../assets/wordmark.webp'
=======
<<<<<<< HEAD
import catLogo from '../assets/cat-logo.webp'
import wordmark from '../assets/wordmark.webp'
=======
// Hand-built SVG botanical art used across sections.
// Swap these for real macro photography when available.

export function LeafSVG({ kind = 'mint', className = '', style, ...rest }) {
  const c = {
    mint: ['#5aa246', '#2f7a2a', '#bde3a0'],
    eucalyptus: ['#8fb1a2', '#5d8574', '#d6e6dc'],
    bay: ['#6a8c3f', '#45672a', '#c4d99a'],
    lime: ['#DCE6D6', '#8fb86e', '#eef7e4'],
  }[kind]
  const id = `lg-${kind}`
  const shape = {
    mint: 'M50 4 C 76 18 92 46 84 72 C 78 90 62 98 50 100 C 38 98 22 90 16 72 C 8 46 24 18 50 4 Z',
    eucalyptus: 'M50 2 C 66 22 70 52 62 78 C 58 90 54 96 50 100 C 46 96 42 90 38 78 C 30 52 34 22 50 2 Z',
    bay: 'M50 2 C 70 20 76 50 68 76 C 63 90 56 97 50 100 C 44 97 37 90 32 76 C 24 50 30 20 50 2 Z',
    lime: 'M50 4 C 76 18 92 46 84 72 C 78 90 62 98 50 100 C 38 98 22 90 16 72 C 8 46 24 18 50 4 Z',
  }[kind]
  return (
    <svg viewBox="0 0 100 104" className={className} style={style} aria-hidden="true" {...rest}>
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={c[0]} />
          <stop offset="1" stopColor={c[1]} />
        </linearGradient>
      </defs>
      <path d={shape} fill={`url(#${id})`} />
      <path d="M50 8 L50 100" stroke={c[2]} strokeWidth="1.6" opacity="0.8" />
      {[22, 38, 54, 70].map((y) => (
        <g key={y} stroke={c[2]} strokeWidth="1" opacity="0.55" fill="none">
          <path d={`M50 ${y + 12} Q 38 ${y + 4} 26 ${y}`} />
          <path d={`M50 ${y + 12} Q 62 ${y + 4} 74 ${y}`} />
        </g>
      ))}
      <path d="M50 100 L50 104" stroke={c[1]} strokeWidth="2" />
    </svg>
  )
}

export function BotanicalLines({ className = '' }) {
  return (
    <svg viewBox="0 0 400 400" className={className} fill="none" stroke="currentColor" strokeWidth="0.8" aria-hidden="true">
      <path d="M200 390 C 200 300 190 200 230 90" />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const y = 350 - i * 48
        const x = 200 + i * 5
        return (
          <g key={i}>
            <path d={`M${x} ${y} C ${x - 40} ${y - 10} ${x - 70} ${y - 40} ${x - 80} ${y - 70} C ${x - 40} ${y - 60} ${x - 10} ${y - 30} ${x} ${y}`} />
            <path d={`M${x + 2} ${y - 20} C ${x + 40} ${y - 30} ${x + 70} ${y - 60} ${x + 80} ${y - 92} C ${x + 40} ${y - 80} ${x + 10} ${y - 50} ${x + 2} ${y - 20}`} />
          </g>
        )
      })}
    </svg>
  )
}

// Macro-style ingredient illustrations
export function IngredientArt({ k, className = '' }) {
  const bg = {
    satpodina: ['#e3f1dc', '#DCE6D6'],
    bhimsaini: ['#f6efdf', '#e2d3b0'],
    eucalyptus: ['#e2ece7', '#a9c4b8'],
    camphor: ['#f5f6f1', '#d9ddd2'],
    lemongrass: ['#eef5d9', '#c9dc8e'],
    lavang: ['#f3e7dc', '#c9a58a'],
    coriander: ['#f4ecdc', '#d8bf92'],
    tejpatta: ['#ebf0dd', '#b5c78c'],
    excipients: ['#F5F3EB', '#e4e5dc'],
  }[k]
  const gid = `ia-${k}`
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={gid} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.45" stopColor={bg[0]} />
          <stop offset="1" stopColor={bg[1]} />
        </radialGradient>
        <filter id={`${gid}-s`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#1d3527" floodOpacity="0.22" />
        </filter>
      </defs>
      <circle cx="100" cy="100" r="100" fill={`url(#${gid})`} />
      <g filter={`url(#${gid}-s)`}>{ART[k]}</g>
    </svg>
  )
}

const crystal = (x, y, s, fill = '#ffffff', stroke = '#cfd3c6') => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <polygon points="0,-22 19,-8 14,18 -12,20 -20,-4" fill={fill} stroke={stroke} strokeWidth="1.2" />
    <polygon points="0,-22 19,-8 2,-2" fill="#ffffff" opacity="0.7" />
    <polygon points="-20,-4 2,-2 -12,20" fill={stroke} opacity="0.35" />
  </g>
)

const leaf = (x, y, r, s, kind) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <LeafSVG kind={kind} x="-50" y="-52" width="100" height="104" />
  </g>
)

const clove = (x, y, r) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d="M-4 0 L4 0 L2 56 L-2 56 Z" fill="#5d3521" />
    <circle cx="0" cy="-6" r="9" fill="#6f3e23" />
    {[-1, 1].map((d) => (
      <path key={d} d={`M0 -2 L${d * 13} -14 L${d * 5} -1 Z`} fill="#4b2a17" />
    ))}
    <path d="M0 -2 L0 -20 L4 -6 Z" fill="#4b2a17" />
  </g>
)

const ART = {
  satpodina: (
    <>
      {leaf(80, 88, -30, 0.9, 'mint')}
      {crystal(126, 120, 1.2)}
      {crystal(100, 140, 0.8)}
      {crystal(140, 80, 0.7)}
    </>
  ),
  bhimsaini: (
    <>
      {crystal(84, 96, 1.6, '#f3ead3', '#d3c39c')}
      {crystal(126, 118, 1.2, '#efe4c8', '#ccb88b')}
      {crystal(110, 70, 0.8, '#f6efdc', '#d3c39c')}
    </>
  ),
  eucalyptus: (
    <>
      {leaf(86, 92, 25, 1.1, 'eucalyptus')}
      <path d="M132 84 C 148 110 152 122 140 134 C 128 144 112 134 116 118 C 118 108 126 98 132 84 Z" fill="#e5cf68" opacity="0.85" />
      <ellipse cx="128" cy="116" rx="5" ry="8" fill="#fff" opacity="0.6" />
    </>
  ),
  camphor: (
    <>
      <rect x="62" y="80" width="46" height="46" rx="4" fill="#fbfbf8" stroke="#d7dbd0" transform="rotate(-12 85 103)" />
      <rect x="104" y="92" width="38" height="38" rx="4" fill="#ffffff" stroke="#d7dbd0" transform="rotate(14 123 111)" />
      <rect x="86" y="58" width="28" height="28" rx="3" fill="#f6f7f2" stroke="#d7dbd0" transform="rotate(6 100 72)" />
    </>
  ),
  lemongrass: (
    <>
      {[-18, -6, 6, 18].map((r, i) => (
        <path key={i} d={`M100 170 C ${96 + r} 120 ${92 + r * 2} 70 ${88 + r * 3} 28`} stroke={i % 2 ? '#9cbf4f' : '#7ea43a'} strokeWidth="9" strokeLinecap="round" fill="none" />
      ))}
      <rect x="88" y="150" width="24" height="26" rx="6" fill="#e8efc7" />
    </>
  ),
  lavang: (
    <>
      {clove(80, 70, -25)}
      {clove(118, 66, 18)}
      {clove(100, 96, -4)}
    </>
  ),
  coriander: (
    <>
      {Array.from({ length: 14 }).map((_, i) => {
        const a = i * 2.4
        const r = 10 * Math.sqrt(i + 1)
        return (
          <g key={i}>
            <circle cx={100 + Math.cos(a) * r} cy={102 + Math.sin(a) * r} r="11" fill="#b98c4f" />
            <path d={`M${100 + Math.cos(a) * r - 6} ${102 + Math.sin(a) * r} Q ${100 + Math.cos(a) * r} ${96 + Math.sin(a) * r} ${100 + Math.cos(a) * r + 6} ${102 + Math.sin(a) * r}`} stroke="#d9b680" strokeWidth="1.2" fill="none" />
          </g>
        )
      })}
    </>
  ),
  tejpatta: (
    <>
      {leaf(92, 96, -35, 1.25, 'bay')}
      {leaf(120, 110, 20, 0.8, 'bay')}
    </>
  ),
  excipients: (
    <>
      {Array.from({ length: 60 }).map((_, i) => {
        const a = i * 2.39996
        const r = 5 * Math.sqrt(i)
        return <circle key={i} cx={100 + Math.cos(a) * r} cy={104 + Math.sin(a) * r * 0.6} r={2 + (i % 3)} fill="#ffffff" stroke="#e2e3da" strokeWidth="0.6" />
      })}
    </>
  ),
}

>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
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

<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
// Brand mark: the INHALE cat + the INHALE wordmark from the packaging.
export function Logo({ className = '', size = 'md' }) {
  const big = size === 'lg'
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <img src={catLogo} alt="" width="256" height="195" className={big ? 'h-14 w-auto' : 'h-8 w-auto sm:h-10 lg:h-11'} />
<<<<<<< HEAD
      <img src={wordmark} alt="INHALE" width="288" height="66" className={big ? "h-11 w-auto" : "h-6 w-auto sm:h-7 lg:h-8"} />
=======
      <img src={wordmark} alt="INHALE" width="288" height="54" className={big ? 'h-9 w-auto' : 'h-[1.05rem] w-auto sm:h-6 lg:h-7'} />
=======
export function Logo({ className = '', light = false }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 32 32" className="w-7 h-7" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill={light ? '#DCE6D6' : '#193D2D'} />
        <path d="M16 7 C 22 11 23 18 16 25 C 9 18 10 11 16 7 Z" fill={light ? '#193D2D' : '#DCE6D6'} />
        <path d="M16 10 L16 25" stroke={light ? '#DCE6D6' : '#193D2D'} strokeWidth="1" />
      </svg>
      <span className="font-serif text-[1.55rem] font-semibold tracking-[0.18em] leading-none">INHALE</span>
>>>>>>> bf5a5a1d1262c331567778619f317beb6613b9e3
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
    </span>
  )
}
