import type { CategorySlug, DivisionId } from "@/config/divisions";

export type ProjectKind = "flagship" | "client" | "concept";
export type ProjectTier = "lead" | "selected" | "additional";
export type ProjectStatus =
  | "live"
  | "beta"
  | "prototype"
  | "in-development"
  | "concept";
export type ShowcaseLayout =
  | "cb-studio"
  | "creati-ai"
  | "asim-swati"
  | "hajira-khan"
  | "busy-avocado"
  | "dr-anuraag"
  | "curiousme"
  | "vlegal"
  | "adam-global"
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

export interface VideoAsset {
  src: string;
  mobileSrc: string;
  poster: string;
  alt: string;
  durationSec: number;
  title?: string;
  description?: string;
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

export interface ProjectSeoMeta {
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
}

export interface Project {
  slug: string;
  order: number;
  name: string;
  kind: ProjectKind;
  division: DivisionId;
  primaryCategory: CategorySlug;
  secondaryCategories: CategorySlug[];
  industry: string;
  conceptSeries?: "what-if";
  isPublished: boolean;
  featured: boolean;
  featuredTier: ProjectTier;
  showcaseLayout: ShowcaseLayout;
  status: ProjectStatus;
  statusLabel: string;
  productBadge?: string;
  category: string;
  shortTagline: string;
  summary: string;
  fullDescription: string;
  challenge: string;
  approach: string;
  techStack: string[];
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
  heroVideo?: VideoAsset;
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
  seo?: ProjectSeoMeta;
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
    division: "technologies",
    primaryCategory: "saas-platforms",
    secondaryCategories: ["custom-software", "automations", "ai-systems"],
    industry: "Creator Economy & Digital Commerce",
    isPublished: true,
    featured: true,
    featuredTier: "lead",
    showcaseLayout: "cb-studio",
    status: "live",
    statusLabel: "Live Product",
    category: "SaaS · Creator Economy · E-commerce",
    shortTagline:
      "A complete digital business platform for creators to build their presence, sell products and monetise their audience.",
    summary:
      "CB Studio by CreatorsBlueprint is an all-in-one SaaS platform uniting personalised creator mini-sites, digital product storefronts, 1:1 consultation bookings, email marketing, and audience analytics.",
    fullDescription:
      "Built as the flagship proprietary platform under CreatorsBlueprint and Daydream Technologies, CB Studio replaces disconnected link-in-bio, checkout, calendar, and newsletter subscriptions with one unified creator operating system.",
    challenge:
      "Independent creators and advisors juggle four or five separate tools just to publish a storefront, sell digital products, book paid calls, and email subscribers, creating fragmented branding and unnecessary fees.",
    approach:
      "We engineered a multi-tenant SaaS workspace with instant handle reservation, tailored mobile-first mini-site themes, integrated Stripe Connect payouts, 1:1 scheduling, email broadcasts, and an expanding AI product creation studio.",
    techStack: ["Next.js", "TypeScript", "React", "Stripe Connect", "Tailwind CSS", "Cloud APIs"],
    liveUrl: "https://cbstudio.me",
    liveDomainLabel: "cbstudio.me",
    accentColor: "#0F9D7A",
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
      "Custom creator mini-sites with tailored visual themes & typography",
      "Digital product creation studio & multi-page eBook editor",
      "1-on-1 consultation booking & automated calendar workflows",
      "Audience email marketing broadcasts & campaign management",
    ],
    highlights: [
      "Replaces separate link-in-bio, storefront, booking, and email tools inside one creator-owned platform.",
      "Supports custom mobile-first mini-site styles, live digital product editing, and automated digital delivery.",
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
    heroVideo: {
      src: "/videos/cb-studio-desktop.mp4",
      mobileSrc: "/videos/cb-studio-mobile.mp4",
      poster: "/videos/posters/cb-studio.webp",
      alt: "CB Studio creator business platform walkthrough",
      durationSec: 13,
      title: "CB Studio Platform Demo",
      description:
        "Looping product preview of CB Studio creator mini-sites, digital product management, email marketing, and 1:1 bookings.",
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
    seo: {
      title: "CB Studio | Creator Monetisation SaaS Platform",
      description:
        "All-in-one creator economy SaaS platform by CreatorsBlueprint featuring personalised mini-sites, digital product sales, 1:1 bookings, and email marketing.",
      keywords: [
        "creator monetisation platform UAE",
        "CB Studio CreatorsBlueprint",
        "creator economy SaaS",
        "digital product platform Dubai",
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
    division: "technologies",
    primaryCategory: "ai-systems",
    secondaryCategories: ["saas-platforms", "custom-software"],
    industry: "AI Creative Software & Digital Products",
    isPublished: true,
    featured: true,
    featuredTier: "lead",
    showcaseLayout: "creati-ai",
    status: "live",
    statusLabel: "Live",
    productBadge: "In Production",
    category: "Artificial Intelligence · Product Creation",
    shortTagline:
      "An AI-powered creative workspace helping creators turn their knowledge and ideas into digital products.",
    summary:
      "Integrated directly inside CB Studio, Creati AI transforms creator context and plain-language prompts into structured multi-page digital product drafts, custom editorial covers, and editable visual layouts.",
    fullDescription:
      "Creati AI is an integrated intelligence system built under Daydream Technologies for CB Studio. Instead of acting like a generic chat window, it pairs a reactive character experience with guided product workflows across 12 niches and a freeform visual page editor.",
    challenge:
      "Most creators know their topic deeply but stall at blank documents, formatting, cover design, and product structure when trying to launch a digital guide or workbook.",
    approach:
      "We designed a multi-stage guided studio where Creati understands audience context, generates structured drafts and cover concepts, and hands full creative control over to a freeform canvas editor (currently in beta inside CB Studio).",
    techStack: ["React", "TypeScript", "Framer Motion", "LLM Pipelines", "Canvas Editor", "PDF Engine"],
    accentColor: "#9B7BDB",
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
    heroVideo: {
      src: "/videos/creati-ai-desktop.mp4",
      mobileSrc: "/videos/creati-ai-mobile.mp4",
      poster: "/videos/posters/creati-ai.webp",
      alt: "Creati AI product creation workspace and editor preview",
      durationSec: 13,
      title: "Creati AI Workspace Demo",
      description:
        "Looping preview of Creati AI ideation, generated product blueprints, and freeform canvas editing inside CB Studio.",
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
    seo: {
      title: "Creati AI | AI-Powered Digital Product Workspace",
      description:
        "Integrated AI product creation workspace inside CB Studio turning creator knowledge into editable digital products, templates, and covers.",
      keywords: [
        "AI creator tools",
        "Creati AI",
        "AI digital product creation",
        "AI systems UAE",
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "CreatorsBlueprint/cb-app/cb-saas",
    },
  },
  {
    slug: "adam-global",
    order: 3,
    name: "ADAM Global",
    kind: "client",
    division: "studio",
    primaryCategory: "custom-software",
    secondaryCategories: ["branded-websites", "ai-systems"],
    industry: "Global Corporate Advisory & Business Setup",
    isPublished: true,
    featured: true,
    featuredTier: "selected",
    showcaseLayout: "adam-global",
    status: "prototype",
    statusLabel: "Interactive Prototype",
    productBadge: "Interactive Prototype",
    category: "Corporate Platform · Interactive Tools · Bilingual Concept",
    shortTagline:
      "An interactive bilingual corporate advisory platform concept featuring pathway navigation, global footprint mapping, and advisory tools.",
    summary:
      "Built as a custom interactive showcase prototype for ADAM Global, combining pathway-based business setup navigation, an interactive global presence map, a guided cost calculator, and an ADAM AI assistant concept across English and Arabic.",
    fullDescription:
      "This interactive prototype explores how a 24-year global corporate services firm can evolve from a traditional brochure site into a guided digital advisory platform with structured service pathways, interactive calculators, contextual enquiry drawers, and bilingual (EN/AR) presentation.",
    challenge:
      "Large corporate advisory websites often bury hundreds of jurisdictions, tax frameworks, and setup services behind dense menus that slow down founders and enterprise decision-makers.",
    approach:
      "We architected a calm, executive prototype centered around four clear pathways (Start, Manage, Expand, Guidance), paired with an interactive world map, guided estimator, adaptive light/dark navigation, and contextual enquiry flows.",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "SVG World Map", "EN / AR RTL"],
    accentColor: "#064EF5",
    theme: {
      surfaceBg: "#0B1628",
      surfaceAltBg: "#13233E",
      textColor: "#FFFFFF",
      mutedTextColor: "#B7C6DC",
      accentColor: "#3B82F6",
      badgeBg: "#172A47",
      badgeText: "#93C5FD",
      isDark: true,
    },
    metrics: [
      { value: "4", label: "Guided advisory pathways" },
      { value: "EN / AR", label: "Bilingual architecture" },
      { value: "Prototype", label: "Interactive showcase build" },
    ],
    deliverables: [
      "Four-pathway corporate advisory architecture (Start, Manage, Expand, Guidance)",
      "Interactive global presence world map & regional explorer",
      "Guided business setup calculator & contextual enquiry drawer",
      "Adaptive light/dark navigation theme & bilingual EN/AR concept",
    ],
    highlights: [
      "Demonstrates an enterprise-ready digital experience for multi-jurisdiction corporate advisory without claiming live production deployment.",
      "Integrates interactive calculators, regional maps, and an ADAM AI assistant interface concept inside one cohesive flow.",
      "Includes responsive desktop and mobile demo captures engineered directly from the working prototype.",
    ],
    pillars: {
      purpose:
        "Show how complex international corporate services can feel clear, interactive, and effortless to navigate.",
      design:
        "Executive navy surfaces, adaptive navigation rails, clean typographic hierarchy, and restrained analytical motion.",
      engineering:
        "Componentised React pathway views, interactive SVG world-map filtering, stateful calculator logic, and responsive mobile action bars.",
    },
    heroVideo: {
      src: "/videos/adam-global-desktop.mp4",
      mobileSrc: "/videos/adam-global-mobile.mp4",
      poster: "/videos/posters/adam-global.webp",
      alt: "ADAM Global interactive corporate advisory prototype demo",
      durationSec: 13,
      title: "ADAM Global Interactive Prototype",
      description:
        "Screen recording of the interactive ADAM Global prototype featuring pathway navigation, global footprint exploration, and advisory tools.",
    },
    media: {
      heroDesktop: {
        src: "/projects/adam-global/hero-desktop.webp",
        alt: "ADAM Global interactive advisory platform prototype hero on desktop",
        width: 1920,
        height: 1080,
        caption: "Interactive pathway hero built for the ADAM Global showcase prototype.",
        viewport: "1920 × 1080",
      },
      heroMobile: {
        src: "/projects/adam-global/hero-mobile.webp",
        alt: "ADAM Global prototype mobile experience",
        width: 780,
        height: 1688,
        caption: "Mobile-first advisory hero and action bar.",
        viewport: "780 × 1688",
      },
      gallery: [
        {
          src: "/projects/adam-global/adam-ai-desktop.webp",
          alt: "ADAM AI guided advisory assistant interface prototype",
          width: 1600,
          height: 1000,
          caption: "ADAM AI guided assistant interface concept.",
          viewport: "1600 × 1000",
        },
        {
          src: "/projects/adam-global/global-map-desktop.webp",
          alt: "ADAM Global interactive world map showing regional presence",
          width: 1600,
          height: 1000,
          caption: "Interactive global presence explorer across regions.",
          viewport: "1600 × 1000",
        },
        {
          src: "/projects/adam-global/calculator-desktop.webp",
          alt: "ADAM Global interactive business setup calculator results screen",
          width: 1600,
          height: 1000,
          caption: "Interactive estimation & advisory calculator results.",
          viewport: "1600 × 1000",
        },
      ],
    },
    seo: {
      title: "ADAM Global | Interactive Corporate Advisory Prototype",
      description:
        "Interactive bilingual corporate advisory platform prototype featuring pathway navigation, global footprint mapping, calculator tools, and AI assistant concepts.",
      keywords: [
        "corporate advisory web platform Dubai",
        "custom software development UAE",
        "bilingual enterprise website",
        "interactive prototype Dubai",
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "adam-global-shwocase",
      note: "Accurately labeled as an Interactive Prototype.",
    },
  },
  {
    slug: "vlegal",
    order: 4,
    name: "VLegal",
    kind: "client",
    division: "studio",
    primaryCategory: "branded-websites",
    secondaryCategories: ["digital-growth"],
    industry: "Legal Consultancy & Corporate Advisory",
    isPublished: true,
    featured: true,
    featuredTier: "selected",
    showcaseLayout: "vlegal",
    status: "live",
    statusLabel: "Live",
    category: "Legal Flagship · Branded Website · SEO",
    shortTagline:
      "A commanding editorial legal website in Dubai built around corporate advisory credibility, recognition, and consultation enquiries.",
    summary:
      "Designed and engineered for Vishal Tinani and VLegal in Dubai, translating legal authority across corporate advisory, commercial disputes, M&A, real estate, and fintech into a crisp consultation-driven web flagship.",
    fullDescription:
      "VLegal required a distinguished digital presence that feels unmistakably executive across the UAE legal landscape. We crafted a deep emerald and champagne-ivory identity pairing founder storytelling, media recognition, structured practice areas, and direct consultation flows.",
    challenge:
      "Most law firm websites in the region look dated, text-heavy, and indistinguishable, failing to reflect the caliber of leadership and modern advisory practice behind the firm.",
    approach:
      "We built a sharp, high-contrast editorial flagship led by deep forest-emerald surfaces, structured honours and press strips, clear practice expertise sections, and full technical SEO instrumentation with analytics.",
    techStack: ["React", "Vite", "Tailwind CSS", "GA4", "Technical SEO", "Static Prerender"],
    liveUrl: "https://vishaltinani.com",
    liveDomainLabel: "vishaltinani.com",
    accentColor: "#648FE8",
    theme: {
      surfaceBg: "#0B1912",
      surfaceAltBg: "#12261C",
      textColor: "#F5F2E9",
      mutedTextColor: "#B7C2B9",
      accentColor: "#D8C394",
      badgeBg: "#173124",
      badgeText: "#E5D2A7",
      isDark: true,
    },
    deliverables: [
      "Deep emerald & ivory executive visual direction",
      "Founder recognition, press honours & practice expertise architecture",
      "Responsive desktop & mobile consultation booking journeys",
      "Technical SEO head injection, favicons, manifest & GA4 analytics",
    ],
    highlights: [
      "Establishes unmistakable legal authority immediately above the fold with editorial typography and balanced recognition proof.",
      "Guides prospective corporate and private clients cleanly toward consultation booking.",
      "Engineered for fast static delivery, clean mobile reading, and search visibility across Dubai and the UAE.",
    ],
    pillars: {
      purpose:
        "Position VLegal and Vishal Tinani as a modern, authoritative strategic legal consultancy in the UAE.",
      design:
        "Deep forest-emerald atmosphere paired with refined serif typography, ivory CTAs, and restrained media proof.",
      engineering:
        "Fast static React build with structured SEO metadata, web app manifest, responsive image delivery, and GA4 tracking.",
    },
    heroVideo: {
      src: "/videos/vlegal-desktop.mp4",
      mobileSrc: "/videos/vlegal-mobile.mp4",
      poster: "/videos/posters/vlegal.webp",
      alt: "VLegal Dubai legal consultancy website scroll preview",
      durationSec: 13,
      title: "VLegal Website Showcase",
      description:
        "Live desktop scroll recording of vishaltinani.com featuring deep emerald editorial branding and legal advisory sections.",
    },
    media: {
      heroDesktop: {
        src: "/projects/vlegal/hero-desktop.webp",
        alt: "VLegal Dubai legal consultancy editorial hero featuring Vishal Tinani",
        width: 1920,
        height: 1200,
        caption: "Executive legal flagship hero on vishaltinani.com.",
        viewport: "1920 × 1200 (DPR 2)",
        sourceUrl: "https://vishaltinani.com",
      },
      heroMobile: {
        src: "/projects/vlegal/hero-mobile.webp",
        alt: "VLegal responsive mobile website",
        width: 780,
        height: 1688,
        caption: "Responsive mobile navigation and advisory hero.",
        viewport: "780 × 1688 (DPR 2)",
        sourceUrl: "https://vishaltinani.com",
      },
      gallery: [
        {
          src: "/projects/vlegal/practice-desktop.webp",
          alt: "VLegal practice areas and corporate advisory expertise section",
          width: 1440,
          height: 900,
          caption: "Structured expertise and legal advisory sections on vishaltinani.com.",
          viewport: "1440 × 900",
          sourceUrl: "https://vishaltinani.com",
        },
      ],
    },
    seo: {
      title: "VLegal | Executive Legal Consultancy Website in Dubai",
      description:
        "Custom emerald-and-ivory legal consultancy flagship built for Vishal Tinani and VLegal in Dubai, UAE.",
      keywords: [
        "legal website design Dubai",
        "web development Dubai",
        "VLegal Vishal Tinani",
        "corporate website UAE",
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "CB_Client_Websites/Frontend/VLegal",
    },
  },
  {
    slug: "asim-swati",
    order: 5,
    name: "Asim Swati",
    kind: "client",
    division: "studio",
    primaryCategory: "branded-websites",
    secondaryCategories: ["digital-growth", "automations"],
    industry: "Executive Business Advisory",
    isPublished: true,
    featured: true,
    featuredTier: "selected",
    showcaseLayout: "asim-swati",
    status: "live",
    statusLabel: "Live",
    category: "Website Redesign · Personal Brand · Bookings",
    shortTagline:
      "A premium digital presence designed to turn professional credibility into private consultation opportunities.",
    summary:
      "A full website redesign transforming a legacy personal page into a dark-and-gold Dubai business advisory flagship with structured two-tier consultation bookings and technical SEO.",
    fullDescription:
      "We partnered with Dubai business advisor Asim Swati to rebuild his digital presence from the ground up, replacing a cluttered legacy layout with an obsidian and champagne-gold advisory experience engineered to convert executive credibility into booked 1-on-1 consultations.",
    challenge:
      "His previous website lacked visual hierarchy, buried key advisory pillars, and offered only a generic unframed calendar embed without tier clarity.",
    approach:
      "We repositioned the narrative around four core UAE advisory pillars, curated press and venture proof, designed a two-tier consultation booking flow (Discovery Call & Business Consultation), and instrumented complete SEO schema and analytics.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Calendly Integration", "JSON-LD SEO", "GA4"],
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
      "Pairs custom editorial photography and venture ecosystem proof with clean technical SEO.",
    ],
    pillars: {
      purpose:
        "Convert executive credibility in Dubai's business ecosystem into high-intent 1-on-1 advisory bookings.",
      design:
        "Deep obsidian surfaces with champagne gold accents, signature lockups, and confident editorial spacing.",
      engineering:
        "Smooth scroll choreography, integrated dark-mode Calendly booking studio, conversion tracking, and structured search data.",
    },
    heroVideo: {
      src: "/videos/asim-swati-desktop.mp4",
      mobileSrc: "/videos/asim-swati-mobile.mp4",
      poster: "/videos/posters/asim-swati.webp",
      alt: "Asim Swati dark-and-gold executive website scroll demo",
      durationSec: 13,
      title: "Asim Swati Redesign Walkthrough",
      description:
        "Smooth desktop showcase of the redesigned asimswati.com advisory website, pillars, and consultation booking tiers.",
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
    seo: {
      title: "Asim Swati | Executive Advisory Website Redesign",
      description:
        "Before-and-after website redesign transforming Asim Swati's Dubai advisory presence into a consultation-focused obsidian and champagne-gold experience.",
      keywords: [
        "executive website redesign Dubai",
        "personal brand website UAE",
        "consultation booking site",
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "CB_Client_Websites/Frontend/Asim_Portfolio",
    },
  },
  {
    slug: "curiousme",
    order: 6,
    name: "CuriousMe",
    kind: "client",
    division: "studio",
    primaryCategory: "mobile-applications",
    secondaryCategories: ["custom-software"],
    industry: "Digital Health & Wellness (iOS)",
    isPublished: true,
    featured: true,
    featuredTier: "selected",
    showcaseLayout: "curiousme",
    status: "live",
    statusLabel: "Live on iOS",
    category: "iOS App · Health & Wellness · By Caroline Labouchere",
    productBadge: "iOS Mobile App",
    shortTagline:
      "An iOS health and wellness app created with Caroline Labouchere, uniting body mapping, symptom timelines, medication schedules, and medical records in one calm space.",
    summary:
      "Designed and engineered for Apple iOS in collaboration with Caroline Labouchere, CuriousMe replaces fragmented health notes with a calm daily check-in hub, an interactive front-and-back body map, smart medication reminders, and an encrypted pocket medical vault with clinician-ready PDF exports.",
    fullDescription:
      "CuriousMe brings everyday symptom tracking, interactive spatial body mapping, medication schedules, appointment timelines, and medical imaging records together inside one calm, espresso-toned mobile experience built for Apple iOS.",
    challenge:
      "Patients managing ongoing symptoms, perimenopause, or medications often scatter critical records across phone notes, camera rolls, and clinic portals, making doctor appointments stressful and incomplete.",
    approach:
      "We crafted a warm, non-clinical iOS experience featuring draggable 3D & 2D body-map pins, daily check-in trends, chronological timelines, encrypted document storage, and one-tap PDF summary exports.",
    techStack: ["iOS", "Mobile UI/UX", "Spatial Body Mapping", "PDF Export", "Reminders"],
    accentColor: "#D477A8",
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
    heroVideo: {
      src: "/videos/curiousme-desktop.mp4",
      mobileSrc: "/videos/curiousme-mobile.mp4",
      poster: "/videos/posters/curiousme.webp",
      alt: "CuriousMe iOS health and wellness mobile app showcase",
      durationSec: 13,
      title: "CuriousMe iOS App Showcase",
      description:
        "Visual walkthrough of CuriousMe's body map, daily health dashboard, medical vault, and medication reminders.",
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
        caption: "Everything in one calm space: daily check-ins, trends & quick exports.",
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
    seo: {
      title: "CuriousMe | iOS Health & Wellness Mobile Application",
      description:
        "Apple iOS health and wellness application created with Caroline Labouchere featuring 3D body mapping, symptom timelines, medication schedules, and medical records.",
      keywords: [
        "iOS app development Dubai",
        "health app design UAE",
        "CuriousMe app",
        "mobile application development",
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "curious_app",
      note: "Published using approved Apple iOS App Store captures and wordmarks.",
    },
  },
  {
    slug: "dr-anuraag",
    order: 7,
    name: "Dr. Anuraag Guglaani",
    kind: "client",
    division: "studio",
    primaryCategory: "branded-websites",
    secondaryCategories: ["digital-growth"],
    industry: "Executive Advisory & Publishing",
    isPublished: true,
    featured: false,
    featuredTier: "selected",
    showcaseLayout: "dr-anuraag",
    status: "live",
    statusLabel: "Live",
    category: "Executive Flagship · Author Platform · SEO",
    shortTagline:
      "A dual-theme executive flagship and author platform uniting governance authority, speaking, and book discovery.",
    summary:
      "A dual-theme executive flagship and author platform for Dr. Anuraag Guglaani, international business advisor, investor, and author.",
    fullDescription:
      "Bringing together three decades of global reinvention, board advisory credentials, keynote speaking, media features, and the book You Will Not Fly into one calm, flicker-free dual-theme editorial website.",
    challenge:
      "With credentials spanning 26 industries and 35 countries, his digital presence needed to balance gravitas and depth with effortless reading on both desktop and mobile.",
    approach:
      "We designed a seamless obsidian-dark and warm-alabaster light theme toggle, structured 11 focused sections, and built rich semantic search metadata for traditional and AI search engines.",
    techStack: ["React", "Vite", "Tailwind CSS", "Dual-Theme Engine", "JSON-LD SEO"],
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
    heroVideo: {
      src: "/videos/dr-anuraag-desktop.mp4",
      mobileSrc: "/videos/dr-anuraag-mobile.mp4",
      poster: "/videos/posters/dr-anuraag.webp",
      alt: "Dr. Anuraag Guglaani dual-theme executive flagship demo",
      durationSec: 13,
      title: "Dr. Anuraag Guglaani Website",
      description:
        "Desktop scroll preview of dranuraagguglaani.com showcasing executive positioning, speaking, and book discovery.",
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
    seo: {
      title: "Dr. Anuraag Guglaani | Executive Flagship & Author Website",
      description:
        "Dual-theme dark and light executive website and author platform built for Dr. Anuraag Guglaani featuring board advisory, speaking, and book discovery.",
      keywords: [
        "executive website Dubai",
        "author platform design UAE",
        "dual theme website",
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "CB_Client_Websites/Frontend/Anuraag/Anuraag-Project",
    },
  },
  {
    slug: "hajira-khan",
    order: 8,
    name: "Hajira Khan",
    kind: "client",
    division: "studio",
    primaryCategory: "branded-websites",
    secondaryCategories: ["digital-growth"],
    industry: "Creator Media & Digital Commerce",
    isPublished: true,
    featured: false,
    featuredTier: "selected",
    showcaseLayout: "hajira-khan",
    status: "live",
    statusLabel: "Live",
    category: "Creator Platform · Digital Commerce",
    shortTagline:
      "A personalised digital experience bringing a creator's content, collaborations and business together.",
    summary:
      "A personalised creator portfolio and multi-currency digital product storefront uniting social reach proof, brand collaborations, downloadable media kit, and curated playlists.",
    fullDescription:
      "Built around Hajira Khan's own expressive editorial identity, the site combines community stats, UAE brand collaboration proof, a downloadable media kit, and a dedicated multi-currency Spotify Playlist product page.",
    challenge:
      "Agencies and brands needed instant clarity on audience reach and past campaigns while followers needed a simple storefront to purchase digital products in their local currency.",
    approach:
      "We crafted a luminous sakura-editorial portfolio paired with structured collaboration proof and a 10-currency digital checkout route.",
    techStack: ["React", "Vite", "Tailwind CSS", "Multi-Currency Converter", "GA4"],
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
    heroVideo: {
      src: "/videos/hajira-khan-desktop.mp4",
      mobileSrc: "/videos/hajira-khan-mobile.mp4",
      poster: "/videos/posters/hajira-khan.webp",
      alt: "Hajira Khan creator portfolio scroll walkthrough",
      durationSec: 13,
      title: "Hajira Khan Platform Demo",
      description:
        "Desktop scroll preview of hajirakhan.com showcasing brand collaborations, media kit, and digital storefront.",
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
    seo: {
      title: "Hajira Khan | Creator Portfolio & Digital Storefront",
      description:
        "Personalised creator website and multi-currency digital product storefront built for Hajira Khan featuring media kit and brand collaboration proof.",
      keywords: [
        "creator website design Dubai",
        "digital storefront UAE",
        "Hajira Khan portfolio",
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "CB_Client_Websites/Frontend/HajiraPortfolio",
    },
  },
  {
    slug: "busy-avocado",
    order: 9,
    name: "Busy Avocado",
    kind: "client",
    division: "studio",
    primaryCategory: "branded-websites",
    secondaryCategories: ["digital-growth"],
    industry: "Culinary Brand & Digital Publishing",
    isPublished: true,
    featured: false,
    featuredTier: "selected",
    showcaseLayout: "busy-avocado",
    status: "live",
    statusLabel: "Live",
    category: "Brand Website · Digital Cookbook Storefront",
    shortTagline:
      "A warm culinary brand experience and digital cookbook storefront built around everyday real-life cooking.",
    summary:
      "A warm culinary brand experience and digital cookbook storefront built for Busy Avocado Kitchen by Diana Zavzeatii.",
    fullDescription:
      "Translating a loyal culinary community into a calm, tactile digital flagship focused on Food for Real Life, pairing approachable kitchen storytelling with instant digital cookbook checkout.",
    challenge:
      "The cookbook launch needed a welcoming, clutter-free destination that felt authentic to Diana's everyday kitchen aesthetic and worked seamlessly from mobile social traffic.",
    approach:
      "We crafted a fresh sage-green and oat culinary identity with crisp photography, email-validated digital delivery, and fast responsive performance.",
    techStack: ["React", "Vite", "Tailwind CSS", "Digital Checkout"],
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
        src: "/projects/busy-avocado/hero-desktop.webp",
        alt: "Busy Avocado Kitchen full-bleed hero featuring Diana Zavzeatii",
        width: 2880,
        height: 1800,
        caption: "Full-bleed culinary hero on busyavocado.com.",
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
          src: "/projects/busy-avocado/product-desktop.webp",
          alt: "Busy Avocado Kitchen digital cookbook storefront for Food for Real Life",
          width: 2880,
          height: 1800,
          caption: "Busy Avocado Kitchen digital cookbook storefront on busyavocado.com.",
          viewport: "2880 × 1800 (DPR 2)",
          sourceUrl: "https://busyavocado.com",
        },
        {
          src: "/projects/busy-avocado/busyavocado-ebook-cover.png",
          alt: "Busy Avocado Kitchen: Recipes I Actually Make digital cookbook cover",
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
    seo: {
      title: "Busy Avocado | Culinary Brand & Digital Cookbook Storefront",
      description:
        "Warm culinary brand website and digital cookbook storefront built for Busy Avocado Kitchen by Diana Zavzeatii.",
      keywords: [
        "digital cookbook storefront",
        "brand website design UAE",
        "Busy Avocado Kitchen",
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      sourceRepo: "CB_Client_Websites/Frontend/Diana/Diana-Portfolio",
    },
  },
  {
    slug: "padel-masters-league",
    order: 7,
    name: "Padel Masters League",
    kind: "client",
    division: "studio",
    primaryCategory: "branded-websites",
    secondaryCategories: ["digital-growth"],
    industry: "Sports & Competitive Padel League",
    isPublished: true,
    featured: true,
    featuredTier: "selected",
    showcaseLayout: "default",
    status: "live",
    statusLabel: "Live",
    category: "Sports Flagship · League Portal · Editorial",
    shortTagline:
      "A bold editorial home for Dubai's eight-team padel league covering fixtures, format, teams, rules, and standings.",
    summary:
      "Designed and built for the Dubai Padel Masters League, bringing an eight-team, 28-fixture, four-day competition to life with clear schedules, match rules, opening squads, standings, and enquiry flows.",
    fullDescription:
      "Padel Masters League needed a sharp, high-contrast digital headquarters worthy of a four-day Dubai tournament. We built a fast editorial sports site centered on the league's format under International Padel Federation rules, guiding players, captains, and sponsors smoothly from the draw and round-robin fixtures through the Final Four table and direct organiser enquiries.",
    challenge:
      "Tournament sites often bury key format details, tie-breakers, and team rosters across messy PDFs or static flyers, leaving players and sponsors hunting for basic schedule information.",
    approach:
      "We structured the entire league into a single crisp dark-mode editorial flow: headline metrics, a four-day Path to the Title timeline, eight opening team profiles, on-court photography, match rules including Star Point and tie-breakers, a structured pre-tournament league table with Final Four bracket, and direct organiser email actions.",
    techStack: ["HTML", "CSS", "JavaScript", "WebP Media", "Responsive Editorial Layout", "Technical SEO"],
    liveUrl: "https://padelmastersleague.ae",
    liveDomainLabel: "padelmastersleague.ae",
    accentColor: "#648FE8",
    theme: {
      surfaceBg: "#0B0D11",
      surfaceAltBg: "#131722",
      textColor: "#FFFFFF",
      mutedTextColor: "#B7C6DC",
      accentColor: "#064EF5",
      badgeBg: "#132245",
      badgeText: "#60A5FA",
      isDark: true,
    },
    metrics: [
      { value: "8", label: "Teams in the draw" },
      { value: "28", label: "Round-robin fixtures" },
      { value: "4", label: "Days in Dubai" },
    ],
    deliverables: [
      "Dark sports editorial direction and typography system",
      "Four-day tournament structure and Path to the Title timeline",
      "Eight opening team profiles and International Padel Federation rules breakdown",
      "League standings table, tie-breaker hierarchy, and Final Four layout",
      "Responsive desktop and mobile experience with direct organiser enquiries",
    ],
    highlights: [
      "Presents the full 8-team, 28-fixture, 4-day competition format clearly from the opening screen.",
      "Breaks down match rules (Star Point, late-to-court policy, tie-breakers) and the Final Four bracket without clutter.",
      "Pairs moody on-court photography with fast-loading WebP imagery and direct contact routes for players, captains, and sponsors.",
    ],
    pillars: {
      purpose:
        "Give players, captains, and sponsors one clear, reliable destination for Dubai Padel Masters League.",
      design:
        "High-contrast midnight slate surfaces paired with bold condensed sports typography and crisp court photography.",
      engineering:
        "Lightweight static front-end with optimised WebP assets, accessible skip links, smooth section navigation, and mobile-first layout.",
    },
    heroVideo: {
      src: "/videos/padel-masters-league-desktop.mp4",
      mobileSrc: "/videos/padel-masters-league-mobile.mp4",
      poster: "/videos/posters/padel-masters-league.webp",
      alt: "Padel Masters League Dubai website scroll showcase",
      durationSec: 13,
      title: "Padel Masters League Website Showcase",
      description:
        "Live desktop scroll recording of padelmastersleague.ae featuring the hero, league numbers, Path to the Title, eight teams, on-court photography, match rules, and standings table.",
    },
    media: {
      heroDesktop: {
        src: "/projects/padel-masters-league/hero-desktop.webp",
        alt: "Padel Masters League Dubai editorial hero featuring two players shaking hands on a blue court",
        width: 1600,
        height: 1000,
        caption: "Opening editorial hero on padelmastersleague.ae.",
        viewport: "1600 × 1000",
        sourceUrl: "https://padelmastersleague.ae",
      },
      heroMobile: {
        src: "/projects/padel-masters-league/hero-mobile.webp",
        alt: "Padel Masters League Dubai responsive mobile website",
        width: 780,
        height: 1688,
        caption: "Responsive mobile navigation and tournament hero.",
        viewport: "780 × 1688 (DPR 2)",
        sourceUrl: "https://padelmastersleague.ae",
      },
      gallery: [
        {
          src: "/projects/padel-masters-league/section-desktop.webp",
          alt: "Padel Masters League path to the title and eight teams section",
          width: 1600,
          height: 1000,
          caption: "Tournament format timeline and eight opening squads on padelmastersleague.ae.",
          viewport: "1600 × 1000",
          sourceUrl: "https://padelmastersleague.ae",
        },
      ],
    },
    seo: {
      title: "Padel Masters League | Dubai Eight-Team Padel League Website",
      description:
        "Editorial dark-mode sports website built for Dubai Padel Masters League covering eight teams, 28 round-robin fixtures, rules, standings, and sponsor enquiries.",
      keywords: [
        "Padel Masters League Dubai",
        "sports website design Dubai",
        "web development Dubai",
        "tournament website UAE",
      ],
    },
    internalMeta: {
      approvalStatus: "approved",
      note: "Verified live at https://padelmastersleague.ae on 2026-12-24. Footer carries Built by Daydream.",
    },
  },
  // Future "What If? by Daydream" concept architecture — hidden until concepts launch.
  {
    slug: "what-if-series-blueprint",
    order: 99,
    name: "What If? by Daydream",
    kind: "concept",
    division: "labs",
    primaryCategory: "research-innovation",
    secondaryCategories: ["ai-systems"],
    industry: "Research & Speculative Concepts",
    conceptSeries: "what-if",
    isPublished: false,
    featured: false,
    featuredTier: "additional",
    showcaseLayout: "default",
    status: "concept",
    statusLabel: "Concept",
    category: "What If? · Speculative Product Concepts",
    shortTagline:
      "A creative series exploring imaginative digital product concepts and bold redesigns.",
    summary:
      "Creative explorations reimagining everyday digital products through Daydream's design and engineering lens.",
    fullDescription:
      "Reserved slot inside Daydream Labs for future speculative concepts and published experiments.",
    challenge: "Explore bold ideas beyond commercial briefs.",
    approach: "Prototype and document experimental digital systems openly.",
    techStack: [],
    accentColor: "#7C5CFA",
    theme: {
      surfaceBg: "#12101F",
      textColor: "#FFFFFF",
      mutedTextColor: "#C4BFE0",
      accentColor: "#7C5CFA",
      badgeBg: "#241E42",
      badgeText: "#C4B5FD",
      isDark: true,
    },
    deliverables: ["Speculative product exploration", "Interactive concept prototypes"],
    highlights: ["Future concept series ready for launch."],
    pillars: {
      purpose: "Explore bold product thinking beyond client briefs.",
      design: "Editorial layouts and custom interaction studies.",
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

export function getProjectsByDivision(division: DivisionId): Project[] {
  return getPublishedProjects().filter((p) => p.division === division);
}

export function getProjectsByCategory(category: CategorySlug): Project[] {
  return getPublishedProjects().filter(
    (p) =>
      p.primaryCategory === category ||
      p.secondaryCategories.includes(category)
  );
}

export function getFeaturedHeroProjects(): Project[] {
  return getPublishedProjects().filter((p) => p.featured && p.heroVideo);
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

export function getRelatedProjects(currentSlug: string, limit = 3): Project[] {
  const current = getProjectBySlug(currentSlug);
  const others = getPublishedProjects().filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);

  return others
    .sort((a, b) => {
      const aScore =
        (a.division === current.division ? 2 : 0) +
        (a.primaryCategory === current.primaryCategory ? 2 : 0) +
        a.secondaryCategories.filter((c) =>
          current.secondaryCategories.includes(c)
        ).length;
      const bScore =
        (b.division === current.division ? 2 : 0) +
        (b.primaryCategory === current.primaryCategory ? 2 : 0) +
        b.secondaryCategories.filter((c) =>
          current.secondaryCategories.includes(c)
        ).length;
      return bScore - aScore || a.order - b.order;
    })
    .slice(0, limit);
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
