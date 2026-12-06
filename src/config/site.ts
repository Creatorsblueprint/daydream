export const siteConfig = {
  name: "Daydream",
  fullName: "Daydream by CreatorsBlueprint",
  parentName: "CreatorsBlueprint",
  parentUrl: "https://www.creatorsblueprint.io",
  tagline: "You dream it. We build it.",
  description:
    "Daydream by CreatorsBlueprint is a creative technology studio in Dubai, UAE building custom websites, mobile apps, SaaS platforms, AI infrastructure, and automation.",
  philosophy: [
    {
      title: "Beautiful by design.",
      detail:
        "Digital experiences that look exceptional and feel effortless to use.",
    },
    {
      title: "Intelligent by engineering.",
      detail:
        "Reliable technology built to perform and grow with your business.",
    },
    {
      title: "Purposeful by default.",
      detail:
        "Every decision serves the reason your product exists.",
    },
  ],
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://daydream.ae").replace(
    /\/+$/,
    ""
  ),
  domainConfirmed: true,
  ogImage: "/og-image.png",
  ogImageAlt: "Daydream by CreatorsBlueprint | Creative Technology Studio",
  // Contact & social fields remain null until confirmed — UI omits unconfigured links.
  contactEmail: null as string | null,
  instagramHandle: "daydream.bycb",
  instagramUrl: "https://www.instagram.com/daydream.bycb/",
  instagramDmUrl: "https://ig.me/m/daydream.bycb",
  legal: {
    privacyUrl: "https://www.creatorsblueprint.io/legal/privacy",
    termsUrl: "https://www.creatorsblueprint.io/legal/terms",
  },
  analytics: {
    measurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-L9QMKP52VE",
  },
} as const;
