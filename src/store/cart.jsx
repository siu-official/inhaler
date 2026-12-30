<<<<<<< HEAD
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { CartCtx } from './useCart'
import { PRODUCTS } from '../config/site'

const KEY = 'inhale.cart.v2'
=======
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react'
import { PRODUCTS } from '../config/site'

const KEY = 'inhale.cart.v2'
const CartCtx = createContext(null)
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c

const load = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]')
    return Array.isArray(raw) ? raw.filter((i) => PRODUCTS.some((p) => p.id === i.id) && i.qty > 0) : []
  } catch {
    return []
  }
}

function reducer(state, a) {
  switch (a.type) {
    case 'add': {
      const found = state.find((i) => i.id === a.id)
      if (found) return state.map((i) => (i.id === a.id ? { ...i, qty: Math.min(99, i.qty + a.qty) } : i))
      return [...state, { id: a.id, qty: Math.min(99, a.qty) }]
    }
    case 'set':
      if (a.qty <= 0) return state.filter((i) => i.id !== a.id)
      return state.map((i) => (i.id === a.id ? { ...i, qty: Math.min(99, a.qty) } : i))
    case 'remove':
      return state.filter((i) => i.id !== a.id)
    case 'clear':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, load)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable */
    }
  }, [items])

  const add = useCallback((id, qty = 1) => dispatch({ type: 'add', id, qty }), [])
  const setQty = useCallback((id, qty) => dispatch({ type: 'set', id, qty }), [])
  const remove = useCallback((id) => dispatch({ type: 'remove', id }), [])
  const clear = useCallback(() => dispatch({ type: 'clear' }), [])

  const value = useMemo(() => {
    const lines = items.map((i) => {
      const p = PRODUCTS.find((x) => x.id === i.id)
      return { ...i, product: p, subtotal: p.price * i.qty }
    })
    return {
      lines,
      count: items.reduce((s, i) => s + i.qty, 0),
      total: lines.reduce((s, l) => s + l.subtotal, 0),
      add,
      setQty,
      remove,
      clear,
      open,
      setOpen,
    }
  }, [items, open, add, setQty, remove, clear])

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

<<<<<<< HEAD
=======
export const useCart = () => useContext(CartCtx)
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
