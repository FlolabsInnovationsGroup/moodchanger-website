import { renderOgCard, ogSize } from "@/lib/og-card";
import { socialCards } from "@/lib/social";

const card = socialCards["/pets"];

export const alt = card.alt;
export const size = ogSize;
export const contentType = "image/png";

/** Social preview card for /pets. */
export default function OpenGraphImage() {
  return renderOgCard(card);
}
