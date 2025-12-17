// apps/web/hooks/useCart.js
'use client';

import { createContext, useContext } from 'react';

// Context giỏ hàng – value sẽ được bơm từ CartProvider
export const CartContext = createContext(undefined);

/** Hook công khai cho toàn app */
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within <CartProvider>');
  return ctx;
}
