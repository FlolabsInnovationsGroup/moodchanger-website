import { renderOgCard, ogSize } from "@/lib/og-card";
import { socialCards } from "@/lib/social";

const card = socialCards["/"];

export const alt = card.alt;
export const size = ogSize;
export const contentType = "image/png";

/** Home social card: the site tagline. */
export default function OpenGraphImage() {
  return renderOgCard(card);
}
