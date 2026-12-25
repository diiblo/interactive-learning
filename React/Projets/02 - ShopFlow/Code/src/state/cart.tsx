import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react';

export type Cart = Record<number, number>;
type Action = { type: 'add'; id: number } | { type: 'remove'; id: number } | { type: 'clear' };

export function cartReducer(state: Cart, action: Action): Cart {
  if (action.type === 'clear') return {};
  if (action.type === 'add') return { ...state, [action.id]: Math.min(99, (state[action.id] ?? 0) + 1) };
  const next = { ...state };
  if ((next[action.id] ?? 0) <= 1) delete next[action.id];
  else next[action.id] -= 1;
  return next;
}

function loadCart(): Cart {
  try {
    const data: unknown = JSON.parse(localStorage.getItem('shopflow-cart-v1') ?? '{}');
    if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
    return Object.fromEntries(Object.entries(data).filter(([id, count]) =>
      /^\d+$/.test(id) && typeof count === 'number' && Number.isInteger(count) && count > 0 && count <= 99));
  } catch { return {}; }
}

type CartContextValue = { cart: Cart; add: (id: number) => void; remove: (id: number) => void; clear: () => void };
const CartContext = createContext<CartContextValue | null>(null);
export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, dispatch] = useReducer(cartReducer, undefined, loadCart);
  useEffect(() => { try { localStorage.setItem('shopflow-cart-v1', JSON.stringify(cart)); } catch { /* storage désactivé */ } }, [cart]);
  return <CartContext.Provider value={{
    cart, add: id => dispatch({ type: 'add', id }),
    remove: id => dispatch({ type: 'remove', id }), clear: () => dispatch({ type: 'clear' }),
  }}>{children}</CartContext.Provider>;
}
export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart nécessite CartProvider');
  return value;
}
