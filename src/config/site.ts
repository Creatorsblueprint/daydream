export const siteConfig = {
  name: "Daydream",
  fullName: "Daydream by CreatorsBlueprint",
  parentName: "CreatorsBlueprint",
  parentUrl: "https://www.creatorsblueprint.io",
  tagline: "You dream it. We build it.",
  description:
    "Daydream is a creative technology studio by CreatorsBlueprint building websites, mobile apps, custom software, AI systems, and digital growth engines.",
  philosophy: [
    {
      title: "Beautiful by design.",
      detail:
        "Editorial clarity, bespoke visual systems, and tactile interfaces built with restraint.",
    },
    {
      title: "Intelligent by engineering.",
      detail:
        "Fast, maintainable architectures, reliable software, and practical AI integrations.",
    },
    {
      title: "Purposeful by default.",
      detail:
        "Every line of code and layout decision serves revenue, clarity, or operational leverage.",
    },
  ],
  // Domain is pending final confirmation; override via NEXT_PUBLIC_SITE_URL at launch.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? null,
  domainConfirmed: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
  // Contact & social fields remain null until confirmed — UI omits unconfigured links.
  contactEmail: null as string | null,
  instagramUrl: null as string | null,
  legal: {
    privacyUrl: "https://www.creatorsblueprint.io/legal/privacy",
    termsUrl: "https://www.creatorsblueprint.io/legal/terms",
  },
  analytics: {
    // Configure NEXT_PUBLIC_GA_MEASUREMENT_ID or Plausible domain when ready for launch.
    measurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? null,
  },
} as const;
