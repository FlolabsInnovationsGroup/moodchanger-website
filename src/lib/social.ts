import { site } from "./site";

export type SocialCard = { headline: string; subline: string; alt: string };

/**
 * Per-route social preview card content: drives each route's generated
 * opengraph-image / twitter-image and the og:image:alt in its metadata.
 */
export const socialCards = {
  "/": {
    headline: site.tagline,
    subline: "All your AI in one app — to boost productivity, wellness, and lifestyle.",
    alt: `${site.name} — ${site.tagline}`,
  },
  "/wearables": {
    headline: "Wearables",
    subline:
      "Smart glasses, EEG hardware, rings, insoles, exoskeletons and more — each paired with CAIPO.",
    alt: `${site.name} wearables — smart glasses, EEG hardware, rings, insoles, exoskeletons and more`,
  },
  "/smart-devices": {
    headline: "Smart Devices",
    subline: "AI Health Insights, Smart Scale, Smart Bottle and Smart Robots — connected to CAIPO.",
    alt: `${site.name} smart devices — AI Health Insights, Smart Scale, Smart Bottle and Smart Robots`,
  },
  "/people": {
    headline: "For People",
    subline:
      "Personalized AI support for people managing allergies, stuttering, cognitive loss and everyday wellbeing.",
    alt: `${site.name} for People — AI support for allergies, stuttering and cognitive loss`,
  },
  "/athletes": {
    headline: "For Athletes",
    subline: "Track readiness, build resilience, recover smarter and stay focused with real-time insights.",
    alt: `${site.name} for Athletes — readiness, resilience, recovery and focus insights`,
  },
  "/pets": {
    headline: "Smart AI Pet Health Monitoring",
    subline: "Notice anxiety, stress and behavior patterns your pet cannot tell you about.",
    alt: `${site.name} for Pets — Smart AI Pet Health Monitoring`,
  },
  "/careers": {
    headline: "Careers",
    subline: "Remote internships helping build AI wellbeing insights from wearables and smart devices.",
    alt: `Careers at ${site.name} — remote internships`,
  },
} satisfies Record<string, SocialCard>;

export type SocialPath = keyof typeof socialCards;
