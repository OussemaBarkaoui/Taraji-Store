export type Customization = {
  playerName: string;
  playerNumber: string;
};

export type CartItem = {
  productId: string;
  size: string;
  color: string;
  quantity: number;
  lineId?: string;
  isCustom?: boolean;
  customization?: Customization;
  customizationFee?: number;
  nonRefundable?: boolean;
};

export type Coupon = {
  code: string;
  discountAmount: number;
};

export type CartContextType = {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  updateQuantity: (productId: string, color: string, size: string, delta: number, lineId?: string) => void;
  removeItem: (productId: string, color: string, size: string, lineId?: string) => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (coupon: Coupon) => void;
  removeCoupon: () => void;
  clearCart: () => void;
};
