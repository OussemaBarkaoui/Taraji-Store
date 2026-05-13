/**
 * A curated group of products managed via `/admin/collections`. The home
 * rail and the collection detail screen consume the public shape.
 *
 * - `productCount` is the server-derived size of the `productIds` array.
 *   The list endpoint ships it instead of the full array to keep payloads small.
 * - `productIds` is only present on the detail endpoint (`/collections/:slug`).
 */
export interface Collection {
  _id: string;
  name: string;
  slug: string;
  imageUrl: string;
  description?: string;
  order: number;
  productCount: number;
}

/** Detail view — same as `Collection` plus the full membership array. */
export interface CollectionDetail extends Collection {
  productIds: string[];
}

export interface CollectionsListResponse {
  items: Collection[];
}
