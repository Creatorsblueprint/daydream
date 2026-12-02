export type ProjectKind = "flagship" | "client" | "concept";
export type ProjectTier = "lead" | "selected" | "additional";
export type ProjectStatus =
  | "live"
  | "beta"
  | "in-audit"
  | "pending-approval"
  | "concept";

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

export interface Project {
  slug: string;
  order: number;
  name: string;
  kind: ProjectKind;
  conceptSeries?: "what-if";
  isPublished: boolean;
  featuredTier: ProjectTier;
  status: ProjectStatus;
  statusLabel: string;
  category: string;
  shortTagline: string;
  summary: string;
  liveUrl?: string;
  liveDomainLabel?: string;
  accentColor: string;
  deliverables: string[];
  verifiedFacts: string[];
  assetAuditNote?: string;
  pillars: {
    purpose: string;
    design: string;
    engineering: string;
  };
  media: {
    heroDesktop?: MediaAsset;
    heroMobile?: MediaAsset;
    gallery?: MediaAsset[];
    placeholderSpec?: {
      label: string;
      device: "desktop" | "mobile" | "workflow";
      note: string;
      modules: string[];
    };
  };
  beforeAfter?: BeforeAfterComparison;
}

export const projects: readonly Project[] = [
  {
    slug: "cb-studio",
    order: 1,
    name: "CB Studio",
    kind: "flagship",
    isPublished: true,
    featuredTier: "lead",
    status: "live",
    statusLabel: "Live SaaS Platform",
    category: "SaaS · E-commerce · Creator economy",
    shortTagline:
      "Full-scale creator monetisation infrastructure powering storefronts, digital products, and direct payouts.",
    summary:
      "CB Studio is CreatorsBlueprint's flagship SaaS platform enabling creators to claim personalised mini sites, launch digital storefronts, sell eBooks and guides, and accept direct payouts.",
    liveUrl: "https://cbstudio.me",
    liveDomainLabel: "cbstudio.me",
    accentColor: "#064EF5",
    deliverables: [
      "Personalised mini-site claim & handle system",
      "Custom creator storefront & link-in-bio themes",
      "Digital product hosting & Stripe payout flows",
      "UAE Brand Hub & creator onboarding portal",
    ],
    verifiedFacts: [
      "Public handle claim flow live at cbstudio.me with instant mini-site reservation.",
      "CreatorsBlueprint platform supports custom creator stores, digital product selling, UAE brand partnerships, and Stripe payouts.",
      "Authenticated creator dashboard, mini-site editor, and analytics views are staged for replacement once demo environment captures are supplied.",
    ],
    assetAuditNote:
      "Public claim interface and CreatorsBlueprint platform views captured directly from production. Authenticated studio dashboard, mini-site editor, and analytics captures require local demo session access.",
    pillars: {
      purpose:
        "Replace fragmented link-in-bio, checkout, and booking tools with one creator-owned business hub.",
      design:
        "High-clarity mobile-first creator storefronts paired with an uncluttered, focused studio onboarding flow.",
      engineering:
        "Multi-tenant mini-site routing, digital product delivery, and integrated Stripe payout architecture.",
    },
    media: {
      heroDesktop: {
        src: "/projects/cb-studio/creatorsblueprint-desktop.png",
        alt: "CB Studio and CreatorsBlueprint desktop platform overview showing mobile creator storefronts and core capabilities",
        width: 1440,
        height: 1000,
        caption:
          "CreatorsBlueprint & CB Studio desktop experience showcasing creator storefronts and digital product selling.",
        viewport: "1440 × 1000",
        sourceUrl: "https://www.creatorsblueprint.io",
      },
      heroMobile: {
        src: "/projects/cb-studio/cbstudio-mobile.png",
        alt: "CB Studio mobile mini-site handle claim interface at 390px viewport",
        width: 390,
        height: 844,
        caption: "CB Studio live mobile mini-site claim screen.",
        viewport: "390 × 844",
        sourceUrl: "https://cbstudio.me",
      },
      gallery: [
        {
          src: "/projects/cb-studio/cbstudio-desktop.png",
          alt: "CB Studio desktop handle claim screen at cbstudio.me",
          width: 1440,
          height: 1000,
          caption: "Public mini-site handle reservation flow on cbstudio.me.",
          viewport: "1440 × 1000",
          sourceUrl: "https://cbstudio.me",
        },
        {
          src: "/projects/cb-studio/creatorsblueprint-mobile.png",
          alt: "CreatorsBlueprint mobile landing view at 390px viewport",
          width: 390,
          height: 844,
          caption: "Responsive mobile onboarding flow for creators.",
          viewport: "390 × 844",
          sourceUrl: "https://www.creatorsblueprint.io",
        },
      ],
    },
  },
  {
    slug: "creati-ai",
    order: 2,
    name: "Creati AI",
    kind: "flagship",
    isPublished: true,
    featuredTier: "lead",
    status: "beta",
    statusLabel: "Delivered Core · Beta Workflows",
    category: "Artificial intelligence · Product engineering",
    shortTagline:
      "AI-powered product engine helping creators turn existing content and expertise into editable digital products.",
    summary:
      "Built within the CreatorsBlueprint ecosystem, Creati AI connects creator content context to structured digital product generation, with editable outputs and clearly scoped beta workflows.",
    accentColor: "#064EF5",
    deliverables: [
      "AI-assisted eBook & digital guide generation pipeline (live)",
      "Creator niche & topic structuring workflows",
      "Editable product draft interface (beta)",
      "Audience-insight product recommendations (in development)",
    ],
    verifiedFacts: [
      "AI-powered eBook creation is publicly referenced as part of CB Studio's digital product workflow.",
      "Advanced personalised creator-context reasoning and full interactive editing interfaces remain in active beta / development and are labelled accordingly.",
      "Authenticated interface screenshots will replace architectural previews once local repository demo captures are approved.",
    ],
    assetAuditNote:
      "Local Creati AI source repository was not mounted in this environment. Visual preview below uses an architectural workflow blueprint rather than fabricated product screenshots.",
    pillars: {
      purpose:
        "Shorten the path from creator knowledge and social posts to structured, sellable digital assets.",
      design:
        "Calm, editor-first AI surfaces that prioritise human editing and review over opaque prompt boxes.",
      engineering:
        "Structured generation pipelines that separate completed publishing flows from iterative beta features.",
    },
    media: {
      placeholderSpec: {
        label: "Beta Interface · Authenticated Captures Pending",
        device: "workflow",
        note: "Architectural blueprint of the delivered AI product-drafting flow and beta editing stages. Real authenticated screenshots will be dropped in from local demo access.",
        modules: [
          "Creator Context Input (Live Core)",
          "AI eBook & Guide Structuring (Live Core)",
          "Editable Chapter & Product Canvas (Beta)",
          "Audience Monetisation Prompts (In Development)",
        ],
      },
    },
  },
  {
    slug: "asim-swati",
    order: 3,
    name: "Asim Swati",
    kind: "client",
    isPublished: true,
    featuredTier: "selected",
    status: "live",
    statusLabel: "Live Client Website",
    category: "Website redesign · Personal branding · SEO",
    shortTagline:
      "Executive advisory digital presence and 1-on-1 consultation funnel for a Dubai-based entrepreneur and advisor.",
    summary:
      "A conversion-focused personal brand and advisory website built around private 1-on-1 corporate structuring, UAE market-entry strategy, and high-trust consultation booking.",
    liveUrl: "https://asimswati.com",
    liveDomainLabel: "asimswati.com",
    accentColor: "#111111",
    deliverables: [
      "Editorial executive homepage & authority positioning",
      "Four-pillar UAE advisory architecture",
      "Discovery Call & Business Consultation funnel",
      "Structured semantic headings & local SEO metadata",
    ],
    verifiedFacts: [
      "Live at asimswati.com with dedicated Discovery Call and Business Consultation booking sections.",
      "Structures services into Market Entry Strategy, Corporate Structuring, Banking & Governance, and Expansion & Network.",
      "Historical pre-redesign screenshots were unavailable in this environment; desktop and mobile live views are presented side-by-side instead of fabricating a 'before' state.",
    ],
    assetAuditNote:
      "Live desktop, advisory section, and mobile views captured directly from asimswati.com. Ready to upgrade to Before/After comparison if historical archive screenshots are supplied.",
    pillars: {
      purpose:
        "Turn executive authority in the UAE business ecosystem into qualified 1-on-1 advisory bookings.",
      design:
        "Restrained dark-editorial contrast with warm gold highlights that signal private advisory credibility.",
      engineering:
        "Fast static rendering, responsive desktop-to-mobile pacing, and clear semantic hierarchy for search.",
    },
    media: {
      heroDesktop: {
        src: "/projects/asim-swati/asimswati-desktop.png",
        alt: "Asim Swati live desktop homepage featuring Dubai private business advisory positioning and consultation CTA",
        width: 1440,
        height: 1000,
        caption: "Live desktop hero and venture ecosystem bar on asimswati.com.",
        viewport: "1440 × 1000",
        sourceUrl: "https://asimswati.com",
      },
      heroMobile: {
        src: "/projects/asim-swati/asimswati-mobile.png",
        alt: "Asim Swati live mobile layout at 390px viewport",
        width: 390,
        height: 844,
        caption: "Responsive mobile navigation and advisory hero.",
        viewport: "390 × 844",
        sourceUrl: "https://asimswati.com",
      },
      gallery: [
        {
          src: "/projects/asim-swati/asimswati-sections-desktop.png",
          alt: "Asim Swati advisory pillars section on desktop",
          width: 1440,
          height: 1000,
          caption:
            "Advisory architecture covering Market Entry, Corporate Structuring, Banking, and Expansion.",
          viewport: "1440 × 1000",
          sourceUrl: "https://asimswati.com",
        },
      ],
    },
  },
  {
    slug: "hajira-khan",
    order: 4,
    name: "Hajira Khan",
    kind: "client",
    isPublished: true,
    featuredTier: "selected",
    status: "live",
    statusLabel: "Live Creator Platform",
    category: "Personal website · Creator monetisation",
    shortTagline:
      "Story-driven UAE creator portfolio uniting brand collaborations, media kit, and curated playlist experiences.",
    summary:
      "A bespoke creator website for UAE digital storyteller and model Hajira Khan, highlighting campaign reach, brand partnerships, downloadable portfolio PDF, and direct collaboration inquiries.",
    liveUrl: "https://www.hajirakhan.com",
    liveDomainLabel: "hajirakhan.com",
    accentColor: "#064EF5",
    deliverables: [
      "Personal creator portfolio & #TEAMHAJIRA showcase",
      "Curated Playlist experience (/playlist)",
      "Audience & collaboration proof grid (300K reach, 16+ brands, 100+ campaigns)",
      "Direct brand-booking inquiry & media kit distribution",
    ],
    verifiedFacts: [
      "Live at hajirakhan.com with Home, Curated Playlist (/playlist), Portfolio PDF, and direct brand contact.",
      "Highlights 5 years of experience, 300K audience across socials, 16+ companies represented, and 100+ #ad campaigns filmed.",
      "Footer credits creatorsblueprint.io as the studio platform behind the build.",
    ],
    assetAuditNote:
      "Live desktop and mobile captures taken directly from hajirakhan.com. Ready to attach Before/After comparison if prior site captures are supplied.",
    pillars: {
      purpose:
        "Give brands and agencies a single destination to review campaign proof, download the media kit, and book collaborations.",
      design:
        "Editorial portrait framing paired with high-legibility proof cards and an expressive personal colour accent.",
      engineering:
        "Lightweight multi-route portfolio integrating curated playlist navigation and direct asset downloads.",
    },
    media: {
      heroDesktop: {
        src: "/projects/hajira-khan/hajirakhan-desktop.png",
        alt: "Hajira Khan live desktop portfolio showing About Me, social reach metrics, and brand collaboration framing",
        width: 1440,
        height: 1000,
        caption: "Live desktop hero and audience proof grid on hajirakhan.com.",
        viewport: "1440 × 1000",
        sourceUrl: "https://www.hajirakhan.com",
      },
      heroMobile: {
        src: "/projects/hajira-khan/hajirakhan-mobile.png",
        alt: "Hajira Khan live mobile portfolio at 390px viewport",
        width: 390,
        height: 844,
        caption: "Responsive mobile view of hajirakhan.com.",
        viewport: "390 × 844",
        sourceUrl: "https://www.hajirakhan.com",
      },
    },
  },
  {
    slug: "busy-avocado",
    order: 5,
    name: "Busy Avocado",
    kind: "client",
    isPublished: true,
    featuredTier: "selected",
    status: "in-audit",
    statusLabel: "Codebase Audit Pending",
    category: "Brand & web build · Scope pending repo audit",
    shortTagline:
      "Case study slot prepared for Busy Avocado; deliverables and visuals will populate directly from source inspection.",
    summary:
      "Busy Avocado is queued in the Daydream portfolio architecture. Final brief, shipped deliverables, and live/historical visuals remain unpopulated until the local repository and brand assets are mounted.",
    accentColor: "#111111",
    deliverables: [
      "Original brief & scope verification (pending repo access)",
      "Visual identity & interface captures (pending source assets)",
      "Historical vs. redesigned comparison (if prior version exists)",
    ],
    verifiedFacts: [
      "No Busy Avocado repository or public screenshots were present in the local audit environment.",
      "Per studio accuracy standards, zero project claims, outcomes, or mockups have been fabricated.",
    ],
    assetAuditNote:
      "Mount the Busy Avocado repository or supply verified screenshots to populate this case study and optional Before/After comparison.",
    pillars: {
      purpose:
        "To be confirmed directly from the original Busy Avocado brief and project documentation.",
      design:
        "To be documented from verified brand guidelines and production interface captures.",
      engineering:
        "To be verified from the project codebase once local repository access is provided.",
    },
    media: {
      placeholderSpec: {
        label: "Awaiting Local Repository & Asset Audit",
        device: "desktop",
        note: "Reserved architectural slot for Busy Avocado desktop and mobile deliverables once source files are inspected.",
        modules: [
          "Original Project Brief",
          "Shipped Interface Captures",
          "Verified Deliverables List",
        ],
      },
    },
  },
  {
    slug: "curiousme",
    order: 6,
    name: "CuriousMe",
    kind: "client",
    isPublished: true,
    featuredTier: "additional",
    status: "pending-approval",
    statusLabel: "Pending Asset Approval",
    category: "Mobile application · Health technology",
    shortTagline:
      "Mobile UI/UX and interactive tracking architecture demonstrating Daydream's native application craft.",
    summary:
      "An additional mobile application showcase highlighting tactile health-tracking flows, interactive body-map architecture, and privacy-first data presentation—ready for approved, anonymised client screens.",
    accentColor: "#064EF5",
    deliverables: [
      "Mobile UI/UX architecture & interaction system",
      "Interactive body-map selection patterns",
      "Anonymised daily tracking & symptom log flows",
    ],
    verifiedFacts: [
      "Positioned as an additional mobile capability showcase subject to formal client asset approval.",
      "Zero real medical, personal, or patient data is displayed anywhere in the preview.",
    ],
    assetAuditNote:
      "Replace architectural mobile frame with approved, anonymised CuriousMe UI captures prior to public launch.",
    pillars: {
      purpose:
        "Make complex personal health tracking intuitive, calm, and fast on a mobile screen.",
      design:
        "Tactile mobile controls with clear visual feedback, generous touch targets, and non-clinical warmth.",
      engineering:
        "Interactive spatial selection states and structured client-side tracking workflows.",
    },
    media: {
      placeholderSpec: {
        label: "Mobile Showcase · Client Asset Approval Pending",
        device: "mobile",
        note: "Reserved mobile frame for approved, anonymised CuriousMe screens (interactive body map and tracking flows, no real user data).",
        modules: [
          "Interactive Body Map UI",
          "Daily Check-In & Tracking Flow",
          "Privacy-First Anonymised Screens",
        ],
      },
    },
  },
  // Future "What If? by Daydream" concept architecture — hidden from homepage at launch.
  {
    slug: "what-if-series-blueprint",
    order: 99,
    name: "What If? by Daydream",
    kind: "concept",
    conceptSeries: "what-if",
    isPublished: false,
    featuredTier: "additional",
    status: "concept",
    statusLabel: "Concept Series Architecture",
    category: "What If? · Speculative product concepts",
    shortTagline:
      "An upcoming creative series exploring imaginative digital product concepts and bold redesigns.",
    summary:
      "Architectural template demonstrating how future 'What If? by Daydream' concept studies plug directly into the portfolio data model without altering commissioned client work.",
    accentColor: "#064EF5",
    deliverables: [
      "Speculative product & UX exploration",
      "Interactive prototype concepts",
    ],
    verifiedFacts: [
      "Concept entry — clearly distinguished from commissioned client builds and unpublished at launch.",
    ],
    pillars: {
      purpose:
        "Demonstrate creative range and forward-looking product thinking beyond client briefs.",
      design:
        "Experimental editorial layouts and bespoke interaction studies.",
      engineering:
        "Rapid interactive prototypes built on the Daydream component system.",
    },
    media: {
      placeholderSpec: {
        label: "Concept Series Ready",
        device: "desktop",
        note: "Set isPublished: true on any kind: 'concept' record to launch the What If? archive filter automatically.",
        modules: ["Concept Hypothesis", "Interactive Prototype"],
      },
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
