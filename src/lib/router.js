// Tiny hash router: "#/about" shows a page, "#shop" (or nothing) shows the home page.
import { useEffect, useState } from 'react'
import { PAGES } from '../config/site'

<<<<<<< HEAD
// old links: bulk orders live on the Contact page, the journal became About Us
const MOVED = { bulk: 'contact?bulk' }

=======
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
const read = () => {
  const h = window.location.hash
  if (h.startsWith('#/')) {
    const key = h.slice(2).split(/[?#]/)[0]
<<<<<<< HEAD
    if (MOVED[key]) {
      history.replaceState(null, '', `#/${MOVED[key]}`)
      return 'contact'
    }
    if (key === 'journal') return 'about'
=======
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
    return PAGES[key] ? key : 'home'
  }
  return 'home'
}

export function usePage() {
  const [page, setPage] = useState(read)
  useEffect(() => {
    const on = () => setPage(read())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return page
}

export const pageHref = (key) => `#/${key}`
export const onPage = () => window.location.hash.startsWith('#/')
