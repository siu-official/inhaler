import { useState } from 'react'
import { Mail, MessageCircle } from 'lucide-react'
import { CONTACT } from '../config/site'
import { useAuth } from '../store/useAuth'

// No server is connected yet, so the form hands the filled-in message to the
// visitor's email app or WhatsApp, addressed to the brand. Nothing is faked.
export default function EnquiryForm({ fields, subject, submitLabel = 'Send message' }) {
  const { addEnquiry } = useAuth()
  const [v, setV] = useState({})
  const [err, setErr] = useState('')
  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }))

  const body = () => fields.map((f) => (v[f.key] ? `${f.label}: ${v[f.key]}` : null)).filter(Boolean).join('\n')
  const check = () => {
    const missing = fields.filter((f) => f.required && !String(v[f.key] || '').trim())
    if (missing.length) {
      setErr(`Please fill in: ${missing.map((f) => f.label).join(', ')}`)
      return false
    }
    setErr('')
    return true
  }
  const viaEmail = (e) => {
    e.preventDefault()
    if (!check()) return
    const subj = v.subject ? `${subject}: ${v.subject}` : subject
    addEnquiry({
      name: v.name,
      email: v.email,
      type: v.type || subject,
      subject: subj,
      message: v.message || body(),
    })
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body())}`
  }
  const viaWhatsApp = () => {
    if (!check()) return
    addEnquiry({
      name: v.name,
      email: v.email,
      type: v.type || subject,
      subject: v.subject ? `${subject}: ${v.subject}` : subject,
      message: v.message || body(),
    })
    window.open(`https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(`${subject}\n${body()}`)}`, '_blank', 'noopener')
  }

  const input = 'mt-1.5 w-full rounded-[12px] border border-[#14321c]/20 bg-white px-4 py-3 text-[#14321c] outline-none focus:border-[#2d7a2c] focus:ring-2 focus:ring-[#2d7a2c]/20'
  return (
    <form onSubmit={viaEmail} noValidate className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => (
        <label key={f.key} className={`block text-sm font-semibold text-[#14321c] ${f.wide || f.type === 'textarea' || f.type === 'choice' ? 'sm:col-span-2' : ''}`}>
          {f.label}
          {f.required && <span className="text-[#b3261e]"> *</span>}
          {f.type === 'textarea' ? (
            <textarea rows={5} value={v[f.key] || ''} onChange={set(f.key)} className={input} />
          ) : f.type === 'choice' ? (
            <span className="mt-2 flex flex-wrap gap-2">
              {f.options.map((o) => (
                <button type="button" key={o} onClick={() => setV((s) => ({ ...s, [f.key]: o }))} aria-pressed={v[f.key] === o} className={`rounded-full border px-4 py-2 text-sm font-semibold ${v[f.key] === o ? 'border-[#1f5a24] bg-[#1f5a24] text-white' : 'border-[#14321c]/20 bg-white text-[#14321c] hover:border-[#1f5a24]'}`}>
                  {o}
                </button>
              ))}
            </span>
          ) : (
            <input type={f.type || 'text'} value={v[f.key] || ''} onChange={set(f.key)} autoComplete={f.auto} className={input} />
          )}
        </label>
      ))}
      {err && <p role="alert" className="text-sm font-semibold text-[#b3261e] sm:col-span-2">{err}</p>}
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button type="submit" className="btn h-12 bg-[#1f5a24] px-7 font-bold text-white hover:bg-[#2a6e2f]">
          <Mail className="h-4 w-4" /> {submitLabel}
        </button>
        <button type="button" onClick={viaWhatsApp} className="btn h-12 border-2 border-[#1f5a24] px-6 font-bold text-[#1f5a24] hover:bg-[#1f5a24]/5">
          <MessageCircle className="h-4 w-4" /> Send on WhatsApp
        </button>
      </div>
      <p className="text-xs text-[#3a4a3a]/80 sm:col-span-2">This opens your email app (or WhatsApp) with your message ready to send to {CONTACT.email}.</p>
    </form>
  )
}
