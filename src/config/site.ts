export const siteConfig = {
  name: "Daydream",
  fullName: "Daydream by CreatorsBlueprint",
  parentName: "CreatorsBlueprint",
  parentUrl: "https://www.creatorsblueprint.io",
  tagline: "You dream it. We build it.",
  supportingStatement: "Building for today. Engineering for tomorrow.",
  divisionMotto:
    "Studio funds the future. Technologies builds the future. Labs explores the future.",
  description:
    "Daydream by CreatorsBlueprint develops premium digital experiences, proprietary software, AI systems and emerging technology through Studio, Technologies and Labs.",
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
  ogImageAlt:
    "Daydream by CreatorsBlueprint | Technology, Software Engineering & Digital Innovation",
  contactEmail: null as string | null,
  instagramHandle: "daydream.si",
  instagramUrl: "https://www.instagram.com/daydream.si/",
  instagramDmUrl: "https://ig.me/m/daydream.si",
  legal: {
    privacyUrl: "https://www.creatorsblueprint.io/legal/privacy",
    termsUrl: "https://www.creatorsblueprint.io/legal/terms",
  },
  analytics: {
    measurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-L9QMKP52VE",
  },
} as const;
