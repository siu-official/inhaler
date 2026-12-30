import { createContext, useContext } from 'react'

// Shared cart context; the provider lives in ./cart.jsx
export const CartCtx = createContext(null)
export const useCart = () => useContext(CartCtx)
