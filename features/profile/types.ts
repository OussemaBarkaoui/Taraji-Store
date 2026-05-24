/**
 * A saved shipping address. `_id` is server-generated and required for
 * update/delete. Field names match the order `shippingAddress` shape so a
 * saved address can be reused at checkout without remapping.
 */
export interface Address {
  _id: string;
  label?: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state?: string;
  postcode: string;
  isDefault: boolean;
}

/** Create/update payload — everything except the server-owned `_id`. */
export type AddressInput = Omit<Address, "_id">;
