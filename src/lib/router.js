// Tiny hash router: "#/about" shows a page, "#shop" (or nothing) shows the home page.
import { useEffect, useState } from 'react'
import { PAGES } from '../config/site'

const read = () => {
  const h = window.location.hash
  if (h.startsWith('#/')) {
    const key = h.slice(2).split(/[?#]/)[0]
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
