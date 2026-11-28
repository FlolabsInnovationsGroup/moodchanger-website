/** Single source of truth for site-wide constants used by metadata and chrome. */
export const site = {
  name: "MoodChanger.ai",
  /** Canonical production origin — drives metadataBase, canonical URLs and OG. */
  url: "https://www.moodchanger.ai",
  tagline: "Transforming your wellbeing, one insight at a time",
  description:
    "Powered by FloBrain, MoodChanger.ai turns data from your wearables and smart devices into personalized insights for mood, focus, recovery and wellbeing.",
  parent: "FloLabs Innovations Group",
  parentUrl: "https://www.flolabsinnovations.com/",
  email: "hello@moodchanger.ai",
  demoMailto: "mailto:hello@moodchanger.ai?subject=Request%20a%20demo",
  social: {
    youtube: "https://www.youtube.com/@flolabsinnovation",
    linkedin: "https://www.linkedin.com/company/flolabs-innovation/",
    facebook: "https://www.facebook.com/people/Flo-Labs-RD/61572285432918/",
    instagram: "https://www.instagram.com/flolabsinnovations/",
    tiktok: "https://www.tiktok.com/@flomadlabs",
    reddit: "https://www.reddit.com/user/FloLabs_Innovations/",
  },
} as const;
