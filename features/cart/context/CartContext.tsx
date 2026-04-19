import { createContext, useCallback, useContext, useState } from 'react';
import { CartContextType, CartItem, Coupon } from '@/features/cart/types';

export type { CartItem, Coupon };



const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([
  ]);

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  const addToCart = useCallback((incoming: CartItem) => {
    setCartItems((prev) => {
      const idx = prev.findIndex(
        (i) =>
          i.productId === incoming.productId &&
          i.size === incoming.size &&
          i.color === incoming.color
      );
      if (idx !== -1) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + incoming.quantity } : item
        );
      }
      return [...prev, incoming];
    });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, color: string, size: string, delta: number) => {
      setCartItems((prev) =>
        prev
          .map((item) =>
            item.productId === productId && item.color === color && item.size === size
              ? { ...item, quantity: Math.max(0, item.quantity + delta) }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const removeItem = useCallback((productId: string, color: string, size: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(item.productId === productId && item.color === color && item.size === size)
      )
    );
  }, []);

  const applyCoupon = useCallback((coupon: Coupon) => {
    setAppliedCoupon(coupon);
  }, []);

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setAppliedCoupon(null);
  }, []);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeItem,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}