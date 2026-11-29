import { BULK_MIN_BOTTLES, PACK_BOTTLES } from "@/lib/commerce";

export const SEARCH_TITLE = "SitSafe Toilet Seat Sanitizer · ASAS SitSafe";
export { PACK_BOTTLES };

/** Facts Google can quote. Questions go to WhatsApp, not the call number. */
export function shopSearchDescription() {
  return `ASAS SitSafe. WhatsApp 024 364 6400 for questions. GH₵20 a bottle. A pack contains ${PACK_BOTTLES} bottles. GH₵15 each from ${BULK_MIN_BOTTLES} bottles. Delivery GH₵0.00 to every region.`;
}
