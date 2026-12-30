// Shared "sunlit garden" background for the green sections (static, no effects).
// A tiny pre-blurred image scaled up: cheap to draw and loads instantly.
import garden from '../assets/garden-blur.webp'

export function GardenBackdrop({ focus = '50% 50%' }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <img src={garden} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: focus }} />
      <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_30%_30%,rgba(170,205,90,0.3),rgba(32,74,26,0.62)_62%,rgba(14,38,14,0.9))]" />
    </div>
  )
}

export function Ribbon({ children, className = '' }) {
  return <p className={`ribbon ${className}`}>{children}</p>
}
