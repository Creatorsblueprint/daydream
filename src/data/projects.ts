export type ProjectKind = "flagship" | "client" | "concept";
export type ProjectTier = "lead" | "selected" | "additional";
export type ProjectStatus = "live" | "beta" | "concept";
export type ShowcaseLayout =
  | "cb-studio"
  | "creati-ai"
  | "asim-swati"
  | "hajira-khan"
  | "busy-avocado"
  | "dr-anuraag"
  | "curiousme"
  | "default";

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  viewport: string;
  sourceUrl?: string;
}

export interface BeforeAfterComparison {
  status: "verified";
  beforeLabel: string;
  afterLabel: string;
  beforeImage: MediaAsset;
  afterImage: MediaAsset;
  caption: string;
}

export interface SectionBeforeAfterComparison extends BeforeAfterComparison {
  id: string;
  tabLabel: string;
  title: string;
  contextNote?: string;
}

export interface ProjectTheme {
  surfaceBg: string;
  surfaceAltBg?: string;
  textColor: string;
  mutedTextColor: string;
  accentColor: string;
  badgeBg: string;
  badgeText: string;
  isDark: boolean;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  order: number;
  name: string;
  kind: ProjectKind;
  conceptSeries?: "what-if";
  isPublished: boolean;
  featuredTier: ProjectTier;
  showcaseLayout: ShowcaseLayout;
  status: ProjectStatus;
  productBadge?: string;
  category: string;
  shortTagline: string;
  summary: string;
  liveUrl?: string;
  liveDomainLabel?: string;
  accentColor: string;
  theme: ProjectTheme;
  metrics?: ProjectMetric[];
  deliverables: string[];
  highlights: string[];
  pillars: {
    purpose: string;
    design: string;
    engineering: string;
  };
  media: {
    heroDesktop?: MediaAsset;
    heroMobile?: MediaAsset;
    secondaryScreens?: MediaAsset[];
    generatedCovers?: MediaAsset[];
    brandLogo?: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
    dualTheme?: {
      darkImage: MediaAsset;
      lightImage: MediaAsset;
    };
    gallery?: MediaAsset[];
  };
  beforeAfter?: BeforeAfterComparison;
  additionalComparisons?: SectionBeforeAfterComparison[];
  /** Internal studio metadata — never rendered on public pages. */
  internalMeta?: {
    approvalStatus: "approved" | "pending";
    sourceRepo?: string;
    note?: string;
  };
}

export const projects: readonly Project[] = [
  {
    slug: "cb-studio",
    order: 1,
    name: "CB Studio",
    kind: "flagship",
    isPublished: true,
    featuredTier: "lead",
    showcaseLayout: "cb-studio",
    status: "live",
    category: "SaaS · Creator Economy · E-commerce",
    shortTagline:
      "A complete digital business platform for creators to build their presence, sell products and monetise their audience.",
    summary:
      "A complete digital business platform for creators to build their presence, sell products and monetise their audience.",
    liveUrl: "https://cbstudio.me",
    liveDomainLabel: "cbstudio.me",
    accentColor: "#1D4ED8",
    theme: {
      surfaceBg: "#0F1B3D",
      surfaceAltBg: "#16244C",
      textColor: "#FFFFFF",
      mutedTextColor: "#CBD5E1",
      accentColor: "#FF4D00",
      badgeBg: "#1D4ED8",
      badgeText: "#FFFFFF",
      isDark: true,
    },
    metrics: [
      { value: "9", label: "Custom storefront themes" },
      { value: "12", label: "Digital product categories" },
      { value: "0%", label: "Platform fee on Creator Plan" },
    ],
    deliverables: [
      "Custom creator mini-sites with bespoke visual themes & typography",
      "Digital product creation studio & multi-page eBook editor",
      "1-on-1 consultation booking & automated calendar workflows",
      "Audience email marketing broadcasts & campaign management",
    ],
    highlights: [
      "Replaces separate link-in-bio, storefront, booking, and email tools inside one creator-owned platform.",
      "Supports bespoke mobile-first mini-site styles, live digital product editing, and automated digital delivery.",
      "Includes direct Stripe Connect payouts, 1-on-1 calendar scheduling, and creator email broadcasts.",
    ],
    pillars: {
      purpose:
        "Give independent creators one cohesive studio to turn audience attention into products, consultations, and recurring relationships.",
      design:
        "Warm paper clarity balanced against deep editorial navy, cobalt blue, and crisp mobile-first storefront themes.",
      engineering:
        "Multi-tenant mini-site routing, integrated Stripe payouts, booking scheduling, email broadcasts, and creator analytics.",
    },
    media: {
      brandLogo: {
        src: "/projects/cb-studio/cb-studio-logo-white.svg",
        alt: "CB Studio",
        width: 250,
        height: 80,
      },
      heroDesktop: {
        src: "/projects/cb-studio/platform/creatorsblueprint-desktop.webp",
        alt: "CB Studio and CreatorsBlueprint platform showing creator mini-site claim and mobile storefronts",
        width: 2880,
        height: 1800,
        caption: "CreatorsBlueprint platform & live mobile storefront preview.",
        viewport: "2880 × 1800 (DPR 2)",
        sourceUrl: "https://www.creatorsblueprint.io",
      },
      heroMobile: {
        src: "/projects/cb-studio/mini-sites/rena-mobile.webp",
        alt: "Live CB Studio creator mini-site on mobile",
        width: 1170,
        height: 2532,
        caption: "Live creator mini-site on cbstudio.me.",
        viewport: "1170 × 2532 (DPR 3)",
        sourceUrl: "https://cbstudio.me/rena_sibaei",
      },
      secondaryScreens: [
        {
          src: "/projects/cb-studio/platform/creatorsblueprint-features-desktop.webp",
          alt: "Creator storefronts and GCC creator stories on CreatorsBlueprint",
          width: 2880,
          height: 1800,
          caption: "Creator mini-site themes and published creator storefronts.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://www.creatorsblueprint.io",
        },
        {
          src: "/projects/cb-studio/email-marketing/campaign-review.webp",
          alt: "CB Studio Email Marketing campaign review and newsletter preview workspace",
          width: 2880,
          height: 1800,
          caption: "Email Marketing campaign review & live inbox preview (Example workspace · Demo data).",
          viewport: "2880 × 1800 (DPR 2)",
        },
        {
          src: "/projects/cb-studio/bookings/sessions-dashboard.webp",
          alt: "CB Studio 1:1 Bookings & Scheduling session catalog",
          width: 2880,
          height: 1800,
          caption: "1:1 Bookings & Scheduling session studio (Example workspace · Demo data).",
          viewport: "2880 × 1800 (DPR 2)",
        },
      ],
      gallery: [
        {
          src: "/projects/cb-studio/email-marketing/campaign-review.webp",
          alt: "CB Studio Review Campaign interface with pre-flight checklist and editorial email preview",
          width: 2880,
          height: 1800,
          caption: "Email Marketing Review & Pre-Flight Check (Example workspace · Demo data).",
          viewport: "2880 × 1800 (DPR 2)",
        },
        {
          src: "/projects/cb-studio/email-marketing/campaign-dashboard.webp",
          alt: "CB Studio Email Marketing campaigns and subscriber overview",
          width: 2880,
          height: 1800,
          caption: "Email Marketing campaign overview (Example workspace · Demo data).",
          viewport: "2880 × 1800 (DPR 2)",
        },
        {
          src: "/projects/cb-studio/bookings/sessions-dashboard.webp",
          alt: "CB Studio 1:1 Bookings session cards for strategy, branding, product planning, and discovery calls",
          width: 2880,
          height: 1800,
          caption: "1:1 Bookings & Scheduling session studio (Example workspace · Demo data).",
          viewport: "2880 × 1800 (DPR 2)",
        },
        {
          src: "/projects/cb-studio/bookings/appointments.webp",
          alt: "CB Studio Booked Appointments table displaying upcoming and completed bookings",
          width: 2880,
          height: 1800,
          caption: "Booked Appointments manager with status tracking (Example workspace · Demo data).",
          viewport: "2880 × 1800 (DPR 2)",
        },
        {
          src: "/projects/cb-studio/platform/cbstudio-desktop.webp",
          alt: "CB Studio handle reservation desktop view",
          width: 2880,
          height: 1800,
          caption: "Instant mini-site handle reservation at cbstudio.me.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://cbstudio.me",
        },
        {
          src: "/projects/cb-studio/platform/cbstudio-pricing-desktop.webp",
          alt: "CB Studio transparent Free Plan and Monthly Creator Plan pricing",
          width: 2880,
          height: 1800,
          caption: "Free and Creator Plan tiers with 0% transaction fees.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://cbstudio.me/pricing",
        },
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "CreatorsBlueprint/cb-app/cb-saas",
    },
  },
  {
    slug: "creati-ai",
    order: 2,
    name: "Creati AI",
    kind: "flagship",
    isPublished: true,
    featuredTier: "lead",
    showcaseLayout: "creati-ai",
    status: "beta",
    productBadge: "Beta",
    category: "Artificial Intelligence · Product Creation",
    shortTagline:
      "An AI-powered creative workspace helping creators turn their knowledge and ideas into digital products.",
    summary:
      "An AI-powered creative workspace helping creators turn their knowledge and ideas into digital products.",
    accentColor: "#064EF5",
    theme: {
      surfaceBg: "#F3F6FC",
      surfaceAltBg: "#FFFFFF",
      textColor: "#101828",
      mutedTextColor: "#475569",
      accentColor: "#064EF5",
      badgeBg: "#E8EFFD",
      badgeText: "#064EF5",
      isDark: false,
    },
    metrics: [
      { value: "12", label: "Guided product categories" },
      { value: "Beta", label: "Freeform AI workspace" },
    ],
    deliverables: [
      "Creati Studio conversational product ideation workspace",
      "Curated multi-page digital product templates across 12 niches",
      "AI-generated editorial covers & structured product drafts",
      "Freeform visual canvas editor with PDF export",
    ],
    highlights: [
      "Guides creators from a plain-language product idea or curated niche template into a structured, multi-page draft.",
      "Generates custom editorial cover artwork tailored to fitness, beauty, travel, wellness, and business niches.",
      "Opens directly inside a freeform visual page editor so creators stay in complete control of layout, typography, and copy (currently in beta inside CB Studio).",
    ],
    pillars: {
      purpose:
        "Turn a creator's hard-won expertise into a polished, sellable guide or workbook without blank-page overwhelm.",
      design:
        "A friendly, uncluttered creative workspace that pairs approachable AI prompts with tactile page-editing tools.",
      engineering:
        "Multi-stage product structuring, cover generation, and an interactive rich-text & freeform canvas editor with print-ready PDF rendering.",
    },
    media: {
      heroDesktop: {
        src: "/projects/creati-ai/creati-assistant-desktop.png",
        alt: "Creati Studio AI workspace welcoming creators with prompt suggestions and quick-start product chips",
        width: 1440,
        height: 1000,
        caption: "Creati Studio workspace for turning ideas into structured product drops.",
        viewport: "1440 × 1000",
      },
      heroMobile: {
        src: "/projects/creati-ai/creati-assistant-mobile.png",
        alt: "Creati Studio responsive mobile prompt workspace",
        width: 390,
        height: 844,
        caption: "Creati AI mobile ideation flow.",
        viewport: "390 × 844",
      },
      secondaryScreens: [
        {
          src: "/projects/creati-ai/creati-studio-create-desktop.png",
          alt: "CB Studio V2 Beta Freeform Product Creation Studio showing 12 niche filters and starting options",
          width: 1440,
          height: 1000,
          caption: "Product Creation Studio with templates, blank canvas, and Creati AI.",
          viewport: "1440 × 1000",
        },
        {
          src: "/projects/creati-ai/creati-template-fullpage-desktop.png",
          alt: "Multi-page interactive digital product blueprint in Creati Studio",
          width: 1440,
          height: 1000,
          caption: "Interactive 7-page product blueprint ready to customise.",
          viewport: "1440 × 1000",
        },
        {
          src: "/projects/creati-ai/creati-template-preview-desktop.png",
          alt: "Interactive multi-page product template preview modal in Creati Studio",
          width: 1440,
          height: 1000,
          caption: "Multi-page blueprint preview before entering the editor.",
          viewport: "1440 × 1000",
        },
      ],
      generatedCovers: [
        {
          src: "/projects/creati-ai/cover-pilates.png",
          alt: "AI-generated digital guide cover: Beginner's Pilates at Home Guide",
          width: 1024,
          height: 1536,
          caption: "Wellness & Pilates digital guide cover.",
          viewport: "1024 × 1536",
        },
        {
          src: "/projects/creati-ai/cover-beauty.png",
          alt: "AI-generated digital playbook cover: The Paid UGC Beauty Playbook",
          width: 1024,
          height: 1536,
          caption: "Beauty creator playbook cover.",
          viewport: "1024 × 1536",
        },
        {
          src: "/projects/creati-ai/cover-travel.png",
          alt: "AI-generated travel guide cover: Slow Coastal Europe Carry-On Guide",
          width: 1024,
          height: 1536,
          caption: "Travel editorial guide cover.",
          viewport: "1024 × 1536",
        },
      ],
      gallery: [
        {
          src: "/projects/creati-ai/creati-studio-create-desktop.png",
          alt: "Product Creation Studio niche gallery and Creati AI entry point",
          width: 1440,
          height: 1000,
          caption: "12 niche categories and multi-format product starting points.",
          viewport: "1440 × 1000",
        },
        {
          src: "/projects/creati-ai/creati-template-fullpage-desktop.png",
          alt: "Full-page blueprint view of a 7-page interactive fitness training product",
          width: 1440,
          height: 1000,
          caption: "Multi-page product layout inspection.",
          viewport: "1440 × 1000",
        },
        {
          src: "/projects/creati-ai/creati-template-preview-desktop.png",
          alt: "Interactive template preview modal in Creati Studio",
          width: 1440,
          height: 1000,
          caption: "Interactive product blueprint preview.",
          viewport: "1440 × 1000",
        },
        {
          src: "/projects/creati-ai/creati-studio-create-mobile.png",
          alt: "Mobile view of Product Creation Studio",
          width: 390,
          height: 844,
          caption: "Responsive mobile studio creation flow.",
          viewport: "390 × 844",
        },
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "CreatorsBlueprint/cb-app/cb-saas",
    },
  },
  {
    slug: "asim-swati",
    order: 3,
    name: "Asim Swati",
    kind: "client",
    isPublished: true,
    featuredTier: "selected",
    showcaseLayout: "asim-swati",
    status: "live",
    category: "Website Redesign · Personal Brand · Bookings",
    shortTagline:
      "A premium digital presence designed to turn professional credibility into private consultation opportunities.",
    summary:
      "A premium digital presence designed to turn professional credibility into private consultation opportunities.",
    liveUrl: "https://asimswati.com",
    liveDomainLabel: "asimswati.com",
    accentColor: "#D4AF6A",
    theme: {
      surfaceBg: "#0A0A0A",
      surfaceAltBg: "#141414",
      textColor: "#FFFFFF",
      mutedTextColor: "#B8B2A6",
      accentColor: "#D4AF6A",
      badgeBg: "#241E14",
      badgeText: "#E6C785",
      isDark: true,
    },
    metrics: [
      { value: "12+", label: "Years advising in Dubai" },
      { value: "1,000+", label: "Founders & ventures advised" },
      { value: "2", label: "Private consultation tiers" },
    ],
    deliverables: [
      "Luxury dark-and-gold executive brand direction",
      "Four-pillar UAE corporate advisory architecture",
      "On-site Discovery Call & Business Consultation booking studio",
      "Structured search schema and analytics funnel",
    ],
    highlights: [
      "Repositioned the digital presence from a boxed monochrome layout into an authoritative champagne-gold executive experience.",
      "Guides prospective founders directly into a seamless two-tier private consultation booking studio.",
      "Pairs bespoke editorial photography and venture ecosystem proof with clean technical SEO.",
    ],
    pillars: {
      purpose:
        "Convert executive credibility in Dubai's business ecosystem into high-intent 1-on-1 advisory bookings.",
      design:
        "Deep obsidian surfaces with champagne gold accents, signature lockups, and confident editorial spacing.",
      engineering:
        "Smooth scroll choreography, integrated dark-mode Calendly booking studio, conversion tracking, and structured search data.",
    },
    media: {
      brandLogo: {
        src: "/projects/asim-swati/asim-signature.svg",
        alt: "Asim Swati signature",
        width: 180,
        height: 54,
      },
      heroDesktop: {
        src: "/projects/asim-swati/after/hero.webp",
        alt: "Asim Swati luxury obsidian and champagne gold executive homepage",
        width: 2880,
        height: 1800,
        caption: "Executive positioning and venture ecosystem bar on asimswati.com.",
        viewport: "2880 × 1800 (DPR 2)",
        sourceUrl: "https://asimswati.com",
      },
      heroMobile: {
        src: "/projects/asim-swati/after/hero-mobile.webp",
        alt: "Asim Swati responsive mobile homepage",
        width: 1170,
        height: 2532,
        caption: "Responsive mobile navigation and advisory hero.",
        viewport: "1170 × 2532 (DPR 3)",
        sourceUrl: "https://asimswati.com",
      },
      secondaryScreens: [
        {
          src: "/projects/asim-swati/after/consultations.webp",
          alt: "Asim Swati private 1-on-1 consultation tiers on desktop",
          width: 2880,
          height: 1800,
          caption: "Private Discovery Call and Business Consultation booking flow.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://asimswati.com/#Consultation",
        },
      ],
      gallery: [
        {
          src: "/projects/asim-swati/after/consultations.webp",
          alt: "Asim Swati 1-on-1 private consultation tier cards",
          width: 2880,
          height: 1800,
          caption: "Two-tier private consultation selection and booking studio.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://asimswati.com/#Consultation",
        },
        {
          src: "/projects/asim-swati/after/credibility.webp",
          alt: "Asim Swati four advisory pillars section",
          width: 2880,
          height: 1800,
          caption: "Market Entry, Corporate Structuring, Banking, and Expansion pillars.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://asimswati.com",
        },
        {
          src: "/projects/asim-swati/after/gallery.webp",
          alt: "Asim Swati Inside the Network press and leadership proof section",
          width: 2880,
          height: 1800,
          caption: "Press features, podcast interviews, and leadership network proof.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://asimswati.com",
        },
      ],
    },
    beforeAfter: {
      status: "verified",
      beforeLabel: "Original Version",
      afterLabel: "Redesigned Experience",
      beforeImage: {
        src: "/projects/asim-swati/before/hero.webp",
        alt: "Original Asim Swati website featuring Quickwork CTA and blue blazer portrait",
        width: 1440,
        height: 900,
        caption: "Original Quickwork-focused personal website prior to the advisory redesign.",
        viewport: "1440 × 900",
      },
      afterImage: {
        src: "/projects/asim-swati/after/hero.webp",
        alt: "Redesigned obsidian and champagne gold Asim Swati advisory website",
        width: 2880,
        height: 1800,
        caption: "Redesigned consultation-focused obsidian and champagne gold experience.",
        viewport: "2880 × 1800 (DPR 2)",
        sourceUrl: "https://asimswati.com",
      },
      caption:
        "Drag to compare the original Quickwork personal site against the redesigned consultation-first advisory experience.",
    },
    additionalComparisons: [
      {
        id: "credibility",
        tabLabel: "Credibility & Services",
        title: "Authority & Advisory Pillars",
        status: "verified",
        beforeLabel: "Original Version",
        afterLabel: "Redesigned Experience",
        beforeImage: {
          src: "/projects/asim-swati/before/credibility.webp",
          alt: "Original Why Learn Dubai From Me section with uneven partner logos and Quickwork CTA",
          width: 1440,
          height: 900,
          caption: "Original text-heavy service list and Quickwork call to action.",
          viewport: "1440 × 900",
        },
        afterImage: {
          src: "/projects/asim-swati/after/credibility.webp",
          alt: "Redesigned four-pillar UAE corporate advisory architecture on asimswati.com",
          width: 2880,
          height: 1800,
          caption: "Structured 4-pillar UAE advisory framework and unified venture logo scroller.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://asimswati.com",
        },
        caption:
          "Replaced the long Quickwork block with a unified venture logo ticker and scannable four-pillar advisory grid.",
      },
      {
        id: "gallery",
        tabLabel: "Gallery & Proof",
        title: "Proof, Press & Leadership Network",
        status: "verified",
        beforeLabel: "Original Version",
        afterLabel: "Redesigned Experience",
        beforeImage: {
          src: "/projects/asim-swati/before/gallery.webp",
          alt: "Original generic photo slider titled A Gallery of My Activities",
          width: 1440,
          height: 900,
          caption: "Original unlabelled activity carousel with dot pagination.",
          viewport: "1440 × 900",
        },
        afterImage: {
          src: "/projects/asim-swati/after/gallery.webp",
          alt: "Redesigned Inside the Network editorial press and podcast showcase",
          width: 2880,
          height: 1800,
          caption: "Editorial press coverage, podcast feature, and executive network cards.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://asimswati.com",
        },
        caption:
          "Transformed an unlabelled photo carousel into contextualised press features, video interviews, and executive proof.",
      },
      {
        id: "consultations",
        tabLabel: "Consultation Offers",
        title: "Consultation Packages & Booking Flow",
        status: "verified",
        beforeLabel: "Original Version",
        afterLabel: "Redesigned Experience",
        beforeImage: {
          src: "/projects/asim-swati/before/consultations.webp",
          alt: "Original single generic 30-minute meeting calendar embed",
          width: 1440,
          height: 900,
          caption: "Original generic 30-minute meeting calendar without service tiers.",
          viewport: "1440 × 900",
        },
        afterImage: {
          src: "/projects/asim-swati/after/consultations.webp",
          alt: "Redesigned Discovery Call and Business Consultation package tiers",
          width: 2880,
          height: 1800,
          caption: "Clear two-tier consultation packages guiding founders to private advisory.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://asimswati.com/#Consultation",
        },
        caption:
          "Replaced a single generic calendar embed with structured consultation tiers and an intro-guided booking step.",
      },
    ],
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "CB_Client_Websites/Frontend/Asim_Portfolio",
    },
  },
  {
    slug: "hajira-khan",
    order: 4,
    name: "Hajira Khan",
    kind: "client",
    isPublished: true,
    featuredTier: "selected",
    showcaseLayout: "hajira-khan",
    status: "live",
    category: "Creator Platform · Digital Commerce",
    shortTagline:
      "A personalised digital experience bringing a creator's content, collaborations and business together.",
    summary:
      "A personalised digital experience bringing a creator's content, collaborations and business together.",
    liveUrl: "https://www.hajirakhan.com",
    liveDomainLabel: "hajirakhan.com",
    accentColor: "#B52B82",
    theme: {
      surfaceBg: "#FFF2FA",
      surfaceAltBg: "#FFFFFF",
      textColor: "#491636",
      mutedTextColor: "#7E3B65",
      accentColor: "#B52B82",
      badgeBg: "#FFFFFF",
      badgeText: "#8C1D63",
      isDark: false,
    },
    metrics: [
      { value: "300K+", label: "Audience across socials" },
      { value: "16+", label: "Brands represented" },
      { value: "100+", label: "Campaigns filmed" },
    ],
    deliverables: [
      "Personal editorial portfolio & #TEAMHAJIRA showcase",
      "Brand collaboration proof wall & downloadable media kit",
      "Multi-currency curated Spotify Playlist storefront",
      "Responsive mobile navigation & brand inquiry flows",
    ],
    highlights: [
      "Pairs a soft sakura-pink editorial identity with concrete campaign metrics and major UAE brand partnerships.",
      "Integrates a dedicated curated playlist product experience supporting 10 currencies at checkout.",
      "Gives brands and agencies instant access to social reach proof, downloadable media kit, and direct collaboration inquiries.",
    ],
    pillars: {
      purpose:
        "Unite creator storytelling, commercial brand proof, and direct digital product sales under one personal destination.",
      design:
        "Expressive sakura-blush palettes, Italian serif display type, and luminous social metric cards tailored to Hajira's own aesthetic.",
      engineering:
        "Multi-route creator storefront featuring a live 10-currency converter, media kit delivery, and motion-driven masonry galleries.",
    },
    media: {
      heroDesktop: {
        src: "/projects/hajira-khan/hero-desktop.webp",
        alt: "Hajira Khan creator portfolio showing editorial portrait and 300K social reach proof",
        width: 2880,
        height: 1800,
        caption: "Editorial hero and social proof metrics on hajirakhan.com.",
        viewport: "2880 × 1800 (DPR 2)",
        sourceUrl: "https://www.hajirakhan.com",
      },
      heroMobile: {
        src: "/projects/hajira-khan/hero-mobile.webp",
        alt: "Hajira Khan responsive mobile creator portfolio",
        width: 1170,
        height: 2532,
        caption: "Mobile portfolio layout.",
        viewport: "1170 × 2532 (DPR 3)",
        sourceUrl: "https://www.hajirakhan.com",
      },
      secondaryScreens: [
        {
          src: "/projects/hajira-khan/playlist-desktop.webp",
          alt: "Hajira Khan curated Spotify Playlist digital product page with multi-currency checkout",
          width: 2880,
          height: 1800,
          caption: "Curated Playlist digital product storefront (/playlist).",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://www.hajirakhan.com/playlist",
        },
        {
          src: "/projects/hajira-khan/collabs-desktop.webp",
          alt: "Hajira Khan brand collaboration wall featuring Activia, du, McDonald's, Dunkin', ADNOC, Dubai, and Bath & Body Works",
          width: 2880,
          height: 1800,
          caption: "Brand collaborations and editorial masonry gallery.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://www.hajirakhan.com",
        },
      ],
      gallery: [
        {
          src: "/projects/hajira-khan/playlist-desktop.webp",
          alt: "Hajira Khan Spotify Playlist storefront with 10-currency selector",
          width: 2880,
          height: 1800,
          caption: "Curated Spotify Playlist storefront with 10 currencies.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://www.hajirakhan.com/playlist",
        },
        {
          src: "/projects/hajira-khan/collabs-desktop.webp",
          alt: "Hajira Khan brand collaboration wall and campaign gallery",
          width: 2880,
          height: 1800,
          caption: "Brand collaboration proof and campaign showcase.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://www.hajirakhan.com",
        },
        {
          src: "/projects/hajira-khan/playlist-mobile.webp",
          alt: "Hajira Khan playlist storefront on mobile",
          width: 1170,
          height: 2532,
          caption: "Mobile playlist checkout flow.",
          viewport: "1170 × 2532 (DPR 3)",
          sourceUrl: "https://www.hajirakhan.com/playlist",
        },
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "CB_Client_Websites/Frontend/HajiraPortfolio",
    },
  },
  {
    slug: "busy-avocado",
    order: 5,
    name: "Busy Avocado",
    kind: "client",
    isPublished: true,
    featuredTier: "selected",
    showcaseLayout: "busy-avocado",
    status: "live",
    category: "Brand Website · Digital Cookbook Storefront",
    shortTagline:
      "A warm culinary brand experience and digital cookbook storefront built around everyday real-life cooking.",
    summary:
      "A warm culinary brand experience and digital cookbook storefront built for Busy Avocado Kitchen by Diana Zavzeatii.",
    liveUrl: "https://busyavocado.com",
    liveDomainLabel: "busyavocado.com",
    accentColor: "#8AB086",
    theme: {
      surfaceBg: "#E9F1E7",
      surfaceAltBg: "#8AB086",
      textColor: "#1A2419",
      mutedTextColor: "#40513E",
      accentColor: "#5E845A",
      badgeBg: "#8AB086",
      badgeText: "#1A2419",
      isDark: false,
    },
    deliverables: [
      "Busy Avocado Kitchen brand website & story narrative",
      "Food for Real Life digital cookbook checkout flow",
      "Floating lifestyle food photography & recipe preview cards",
      "Responsive mobile storefront & direct email delivery",
    ],
    highlights: [
      "Reflects Busy Avocado's signature sage green, warm oat, and clean white culinary aesthetic.",
      "Streamlines reader discovery directly into an instant digital eBook purchase experience.",
      "Designed for fast visual storytelling across desktop and mobile without distracting clutter.",
    ],
    pillars: {
      purpose:
        "Turn a decade of loyal social culinary storytelling into a welcoming home for Busy Avocado's digital cookbook.",
      design:
        "Fresh sage green, crisp white surfaces, League Spartan typography, and natural kitchen photography.",
      engineering:
        "Smooth single-page navigation, email-validated checkout flows, and responsive motion framing.",
    },
    media: {
      brandLogo: {
        src: "/projects/busy-avocado/busyavocado-logo.svg",
        alt: "Busy Avocado",
        width: 180,
        height: 40,
      },
      heroDesktop: {
        src: "/projects/busy-avocado/product-desktop.webp",
        alt: "Busy Avocado Kitchen digital cookbook storefront for Food for Real Life",
        width: 2880,
        height: 1800,
        caption: "Busy Avocado Kitchen digital cookbook storefront on busyavocado.com.",
        viewport: "2880 × 1800 (DPR 2)",
        sourceUrl: "https://busyavocado.com",
      },
      heroMobile: {
        src: "/projects/busy-avocado/hero-mobile.webp",
        alt: "Busy Avocado Kitchen mobile website",
        width: 1170,
        height: 2532,
        caption: "Responsive mobile hero and story view.",
        viewport: "1170 × 2532 (DPR 3)",
        sourceUrl: "https://busyavocado.com",
      },
      secondaryScreens: [
        {
          src: "/projects/busy-avocado/hero-desktop.webp",
          alt: "Busy Avocado Kitchen full-bleed hero featuring Diana Zavzeatii",
          width: 2880,
          height: 1800,
          caption: "Full-bleed culinary hero on busyavocado.com.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://busyavocado.com",
        },
        {
          src: "/projects/busy-avocado/busyavocado-ebook-cover.png",
          alt: "Busy Avocado Kitchen — Recipes I Actually Make digital cookbook cover",
          width: 884,
          height: 1250,
          caption: "Food for Real Life digital cookbook cover.",
          viewport: "884 × 1250",
        },
      ],
      gallery: [
        {
          src: "/projects/busy-avocado/hero-desktop.webp",
          alt: "Busy Avocado Kitchen full-bleed hero",
          width: 2880,
          height: 1800,
          caption: "Opening hero and story introduction.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://busyavocado.com",
        },
        {
          src: "/projects/busy-avocado/product-desktop.webp",
          alt: "Busy Avocado digital cookbook purchase section",
          width: 2880,
          height: 1800,
          caption: "Food for Real Life eBook storefront section.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://busyavocado.com",
        },
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "CB_Client_Websites/Frontend/Diana/Diana-Portfolio",
    },
  },
  {
    slug: "dr-anuraag",
    order: 6,
    name: "Dr. Anuraag Guglaani",
    kind: "client",
    isPublished: true,
    featuredTier: "selected",
    showcaseLayout: "dr-anuraag",
    status: "live",
    category: "Executive Flagship · Author Platform · SEO",
    shortTagline:
      "A dual-theme executive flagship and author platform uniting governance authority, speaking, and book discovery.",
    summary:
      "A dual-theme executive flagship and author platform for Dr. Anuraag Guglaani — international business advisor, investor, and author.",
    liveUrl: "https://dranuraagguglaani.com",
    liveDomainLabel: "dranuraagguglaani.com",
    accentColor: "#C7A967",
    theme: {
      surfaceBg: "#0E1216",
      surfaceAltBg: "#F5F2EA",
      textColor: "#F5F5F1",
      mutedTextColor: "#ABB0A4",
      accentColor: "#C7A967",
      badgeBg: "#1A2128",
      badgeText: "#E1C68E",
      isDark: true,
    },
    metrics: [
      { value: "30+", label: "Years of reinvention" },
      { value: "26", label: "Industries explored" },
      { value: "35", label: "Countries of experience" },
    ],
    deliverables: [
      "Dual obsidian & warm alabaster editorial theme system",
      "11-section executive, speaking, media & advisory showcase",
      "Featured book launch experience for You Will Not Fly",
      "Structured search architecture & AI-ready metadata",
    ],
    highlights: [
      "Gives visitors an instant dark-and-light editorial theme experience tailored to executive authority.",
      "Unites board governance credentials, keynote speaking, television appearances, and book discovery in one cohesive journey.",
      "Built with rich semantic search structure so both traditional search engines and AI assistants surface accurate leadership context.",
    ],
    pillars: {
      purpose:
        "Establish an enduring digital headquarters for an international advisor, investor, educator, and published author.",
      design:
        "Playfair Display serif gravitas paired with Plus Jakarta Sans precision across obsidian dark and warm alabaster palettes.",
      engineering:
        "Clean multi-route navigation, instant theme switching without flicker, and comprehensive structured search metadata.",
    },
    media: {
      heroDesktop: {
        src: "/projects/dr-anuraag/dark-desktop.webp",
        alt: "Dr. Anuraag Guglaani dark editorial executive homepage",
        width: 2880,
        height: 1800,
        caption: "Dark editorial executive hero on dranuraagguglaani.com.",
        viewport: "2880 × 1800 (DPR 2)",
        sourceUrl: "https://dranuraagguglaani.com",
      },
      heroMobile: {
        src: "/projects/dr-anuraag/hero-mobile.webp",
        alt: "Dr. Anuraag Guglaani responsive mobile experience",
        width: 1170,
        height: 2532,
        caption: "Responsive mobile editorial hero.",
        viewport: "1170 × 2532 (DPR 3)",
        sourceUrl: "https://dranuraagguglaani.com",
      },
      dualTheme: {
        darkImage: {
          src: "/projects/dr-anuraag/dark-desktop.webp",
          alt: "Dr. Anuraag Guglaani dark obsidian editorial mode",
          width: 2880,
          height: 1800,
          caption: "Obsidian dark editorial theme.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://dranuraagguglaani.com",
        },
        lightImage: {
          src: "/projects/dr-anuraag/light-desktop.webp",
          alt: "Dr. Anuraag Guglaani warm alabaster light editorial mode",
          width: 2880,
          height: 1800,
          caption: "Warm alabaster light editorial theme.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://dranuraagguglaani.com",
        },
      },
      gallery: [
        {
          src: "/projects/dr-anuraag/light-desktop.webp",
          alt: "Dr. Anuraag Guglaani warm alabaster light mode",
          width: 2880,
          height: 1800,
          caption: "Warm alabaster light editorial theme.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://dranuraagguglaani.com",
        },
        {
          src: "/projects/dr-anuraag/book-desktop.webp",
          alt: "You Will Not Fly book showcase and speaking calendar section",
          width: 2880,
          height: 1800,
          caption: "Featured book and keynote speaking showcase.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://dranuraagguglaani.com",
        },
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "CB_Client_Websites/Frontend/Anuraag/Anuraag-Project",
    },
  },
  {
    slug: "curiousme",
    order: 7,
    name: "CuriousMe",
    kind: "client",
    isPublished: true,
    featuredTier: "selected",
    showcaseLayout: "curiousme",
    status: "live",
    category: "iOS App · Health & Wellness · By Caroline Labouchere",
    productBadge: "iOS Mobile App",
    shortTagline:
      "An iOS health and wellness app created with Caroline Labouchere, uniting body mapping, symptom timelines, medication schedules, and medical records in one calm space.",
    summary:
      "Designed and engineered for Apple iOS in collaboration with Caroline Labouchere, CuriousMe replaces fragmented health notes with a calm daily check-in hub, an interactive front-and-back body map, smart medication reminders, and an encrypted pocket medical vault with clinician-ready PDF exports.",
    accentColor: "#59B5E2",
    theme: {
      surfaceBg: "#3B261C",
      surfaceAltBg: "#4B3226",
      textColor: "#FFFFFF",
      mutedTextColor: "#E5D5C8",
      accentColor: "#59B5E2",
      badgeBg: "#4D3327",
      badgeText: "#8FD4F4",
      isDark: true,
    },
    metrics: [
      { value: "iOS", label: "Apple mobile experience" },
      { value: "3D & 2D", label: "Interactive body map" },
      { value: "100%", label: "Clinician-ready exports" },
    ],
    deliverables: [
      "Interactive front-and-back 3D & 2D symptom body map with draggable pins",
      "Daily check-in dashboard, adherence trends & chronological health timeline",
      "Encrypted pocket medical vault for scans, bloodwork & doctor letters",
      "Smart medication schedules, dose reminders & PDF report export",
    ],
    highlights: [
      "Crafted in warm espresso tones and soft sky-blue accents to keep daily health tracking calm and personal.",
      "Brings symptom logs, medications, appointments, and imaging records into one synchronized mobile journey.",
      "Built for real clinical usefulness with doctor-ready PDF health overviews and timetable exports.",
    ],
    pillars: {
      purpose:
        "Empower people managing perimenopause, pain, and ongoing care to track symptoms clearly and walk into every appointment prepared.",
      design:
        "Tactile iOS warmth pairing deep espresso surfaces with soothing sky-blue markers, readable serif headlines, and zero clinical coldness.",
      engineering:
        "Interactive spatial body mapping, structured chronological logging, medication schedule reminders, document uploads, and PDF report exports.",
    },
    media: {
      brandLogo: {
        src: "/projects/curiousme/curious-wordmark-white.svg",
        alt: "CuriousMe",
        width: 220,
        height: 48,
      },
      heroMobile: {
        src: "/projects/curiousme/curiousme-home.jpg",
        alt: "CuriousMe iOS daily health hub and symptom check-in screen",
        width: 430,
        height: 932,
        caption: "Everything in one calm space — daily check-ins, trends & quick exports.",
        viewport: "iOS App Store · 430 × 932",
      },
      secondaryScreens: [
        {
          src: "/projects/curiousme/curiousme-bodymap.jpg",
          alt: "CuriousMe interactive front and back body map screen on iOS",
          width: 430,
          height: 932,
          caption: "Pinpoint exactly where it hurts with draggable symptom pins.",
          viewport: "iOS App Store · 430 × 932",
        },
        {
          src: "/projects/curiousme/curiousme-timeline.jpg",
          alt: "CuriousMe chronological health timeline screen on iOS",
          width: 430,
          height: 932,
          caption: "Full health history in sync across symptoms, doses & notes.",
          viewport: "iOS App Store · 430 × 932",
        },
        {
          src: "/projects/curiousme/curiousme-vault.jpg",
          alt: "CuriousMe encrypted medical vault screen for scans and blood results",
          width: 430,
          height: 932,
          caption: "Encrypted Medical Vault keeping MRI scans, lab reports & letters in pocket.",
          viewport: "iOS App Store · 430 × 932",
        },
        {
          src: "/projects/curiousme/curiousme-schedules.jpg",
          alt: "CuriousMe smart medication schedules and reminders screen on iOS",
          width: 430,
          height: 932,
          caption: "Smart medication schedules, adherence streaks & follow-up reminders.",
          viewport: "iOS App Store · 430 × 932",
        },
        {
          src: "/projects/curiousme/curiousme-trial.jpg",
          alt: "CuriousMe All-Access iOS membership overview screen",
          width: 430,
          height: 932,
          caption: "CuriousMe All-Access membership & transparent 7-day trial flow.",
          viewport: "iOS App Store · 430 × 932",
        },
      ],
      gallery: [
        {
          src: "/projects/curiousme/curiousme-home.jpg",
          alt: "CuriousMe iOS home dashboard",
          width: 430,
          height: 932,
          caption: "Calm daily hub with check-ins, 7-day health trends, and PDF export.",
          viewport: "iOS App Store · 430 × 932",
        },
        {
          src: "/projects/curiousme/curiousme-bodymap.jpg",
          alt: "CuriousMe interactive 3D & 2D body map on iOS",
          width: 430,
          height: 932,
          caption: "Precision front-and-back body map with draggable symptom markers.",
          viewport: "iOS App Store · 430 × 932",
        },
        {
          src: "/projects/curiousme/curiousme-timeline.jpg",
          alt: "CuriousMe chronological health timeline on iOS",
          width: 430,
          height: 932,
          caption: "Chronological timeline unifying medications, symptoms, thoughts & routines.",
          viewport: "iOS App Store · 430 × 932",
        },
        {
          src: "/projects/curiousme/curiousme-vault.jpg",
          alt: "CuriousMe medical document vault on iOS",
          width: 430,
          height: 932,
          caption: "Medical Vault organizing MRI imaging, blood panels, and doctor letters.",
          viewport: "iOS App Store · 430 × 932",
        },
        {
          src: "/projects/curiousme/curiousme-schedules.jpg",
          alt: "CuriousMe medication reminders on iOS",
          width: 430,
          height: 932,
          caption: "Smart daily medication reminders alongside upcoming appointments.",
          viewport: "iOS App Store · 430 × 932",
        },
        {
          src: "/projects/curiousme/curiousme-trial.jpg",
          alt: "CuriousMe All-Access Apple onboarding",
          width: 430,
          height: 932,
          caption: "Transparent 7-day free trial timeline and All-Access feature breakdown.",
          viewport: "iOS App Store · 430 × 932",
        },
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "curious_app",
      note: "Published using approved Apple iOS App Store captures and wordmarks.",
    },
  },
  // Future "What If? by Daydream" concept architecture — hidden until concepts launch.
  {
    slug: "what-if-series-blueprint",
    order: 99,
    name: "What If? by Daydream",
    kind: "concept",
    conceptSeries: "what-if",
    isPublished: false,
    featuredTier: "additional",
    showcaseLayout: "default",
    status: "concept",
    category: "What If? · Speculative Product Concepts",
    shortTagline:
      "A creative series exploring imaginative digital product concepts and bold redesigns.",
    summary:
      "Creative explorations reimagining everyday digital products through Daydream's design and engineering lens.",
    accentColor: "#064EF5",
    theme: {
      surfaceBg: "#FAF6F0",
      textColor: "#111111",
      mutedTextColor: "#635F59",
      accentColor: "#064EF5",
      badgeBg: "#E8EFFD",
      badgeText: "#064EF5",
      isDark: false,
    },
    deliverables: ["Speculative product exploration", "Interactive concept prototypes"],
    highlights: ["Future creative series ready for launch."],
    pillars: {
      purpose: "Explore bold product thinking beyond client briefs.",
      design: "Editorial layouts and bespoke interaction studies.",
      engineering: "Interactive prototypes built on the Daydream system.",
    },
    media: {},
    internalMeta: {
      approvalStatus: "pending",
      note: "Reserved internal slot for future concept series.",
    },
  },
] as const;

export function getPublishedProjects(): Project[] {
  return projects
    .filter((p) => p.isPublished)
    .sort((a, b) => a.order - b.order);
}

export function getHomepageProjects(): {
  featured: Project[];
  selected: Project[];
} {
  const published = getPublishedProjects().filter((p) => p.kind !== "concept");
  return {
    featured: published.filter((p) => p.featuredTier === "lead"),
    selected: published.filter((p) => p.featuredTier !== "lead"),
  };
}

export function getConceptProjects(): Project[] {
  return projects
    .filter((p) => p.kind === "concept" && p.isPublished)
    .sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug && p.isPublished);
}

export function getNextProject(currentSlug: string): Project {
  const published = getPublishedProjects();
  const idx = published.findIndex((p) => p.slug === currentSlug);
  if (idx === -1 || published.length === 0) return published[0];
  return published[(idx + 1) % published.length];
}
