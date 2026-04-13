export type CartItem = {
  productId: string;
  size: string;
  color: string;
  quantity: number;
};

export type Coupon = {
  code: string;
  discountAmount: number;
};

export type CartContextType = {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  updateQuantity: (productId: string, color: string, size: string, delta: number) => void;
  removeItem: (productId: string, color: string, size: string) => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (coupon: Coupon) => void;
  removeCoupon: () => void;
  clearCart: () => void;
};
