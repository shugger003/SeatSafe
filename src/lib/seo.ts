import { BULK_MIN_BOTTLES } from "@/lib/commerce";

export const SEARCH_TITLE = "SitSafe Toilet Seat Sanitizer · ASAS SitSafe";
export const PACK_BOTTLES = 12;

/** Facts Google can quote: bottle price, pack size, wholesale, delivery, and the call number. */
export function shopSearchDescription() {
  return `ASAS SitSafe sells SitSafe Toilet Seat Sanitizer in Accra, Ghana. GH₵20 a bottle. A pack contains ${PACK_BOTTLES} bottles. GH₵15 each from ${BULK_MIN_BOTTLES} bottles. Delivery is GH₵0.00 to every region. Call 026 561 7666.`;
}
