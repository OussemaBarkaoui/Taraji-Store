export type ShippingInfo = {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
};

export type BillingInfo = ShippingInfo;

export type PaymentMethod = "cod" | "card";
