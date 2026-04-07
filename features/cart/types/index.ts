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
