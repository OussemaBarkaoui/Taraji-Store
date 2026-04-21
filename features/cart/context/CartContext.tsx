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
      if (incoming.isCustom) {
        const lineId =
          incoming.lineId ?? `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        return [...prev, { ...incoming, lineId, quantity: 1 }];
      }
      const idx = prev.findIndex(
        (i) =>
          !i.isCustom &&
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

  const matchItem = (item: CartItem, productId: string, color: string, size: string, lineId?: string) => {
    if (lineId) return item.lineId === lineId;
    return (
      !item.isCustom &&
      item.productId === productId &&
      item.color === color &&
      item.size === size
    );
  };

  const updateQuantity = useCallback(
    (productId: string, color: string, size: string, delta: number, lineId?: string) => {
      setCartItems((prev) =>
        prev
          .map((item) =>
            matchItem(item, productId, color, size, lineId)
              ? { ...item, quantity: Math.max(0, item.quantity + delta) }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const removeItem = useCallback(
    (productId: string, color: string, size: string, lineId?: string) => {
      setCartItems((prev) =>
        prev.filter((item) => !matchItem(item, productId, color, size, lineId))
      );
    },
    []
  );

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