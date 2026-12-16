import { renderOgCard, ogSize } from "@/lib/og-card";
import { socialCards } from "@/lib/social";

const card = socialCards["/careers"];

export const alt = card.alt;
export const size = ogSize;
export const contentType = "image/png";

/** Social preview card for /careers. */
export default function OpenGraphImage() {
  return renderOgCard(card);
}
