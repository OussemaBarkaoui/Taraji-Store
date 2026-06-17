export type PromoDestinationType =
  | "category"
  | "collection"
  | "product"
  | "screen";

/**
 * A merchandising promo card shown on the home screen, served from `/promos`.
 * Content + destination come from the backend; the card's gradient/animation
 * styling stays on the client. `accent` is an optional hex override — the FE
 * falls back to the brand red when it's absent.
 */
export interface Promo {
  _id: string;
  /** Small uppercase tag, e.g. "Youth Edit". */
  eyebrow: string;
  title: string;
  description: string;
  /** Button label, e.g. "Browse". */
  cta: string;
  /** Ionicons name, e.g. "people-outline". */
  icon: string;
  /** Optional hex accent; FE uses brand red when omitted. */
  accent?: string;
  destinationType: PromoDestinationType;
  /**
   * Per `destinationType`: category label, collection slug, product id, or
   * screen path.
   */
  destinationValue: string;
  order: number;
  isActive: boolean;
}
