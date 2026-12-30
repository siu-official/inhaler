import { useEffect } from 'react'
import Contact from '../sections/Contact'
import Bulk from '../sections/Bulk'

// Contact Us page: general enquiries, then distribution & bulk orders.
// "#/contact?bulk" opens the page at the bulk section.
export default function ContactPage() {
  useEffect(() => {
    const go = () => {
      if (!window.location.hash.includes('?bulk')) return
      const el = document.getElementById('bulk')
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 64, behavior: 'smooth' })
    }
    const t = setTimeout(go, 60)
    window.addEventListener('hashchange', go)
    return () => {
      clearTimeout(t)
      window.removeEventListener('hashchange', go)
    }
  }, [])
  return (
    <main className="pt-16 lg:pt-[4.5rem]">
      <Contact />
      <Bulk />
    </main>
  )
}
