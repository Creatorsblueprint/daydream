export type DivisionId = "studio" | "technologies" | "labs";

export type CategorySlug =
  | "branded-websites"
  | "saas-platforms"
  | "ai-systems"
  | "automations"
  | "mobile-applications"
  | "digital-growth"
  | "custom-software"
  | "research-innovation";

export interface DivisionMeta {
  id: DivisionId;
  name: string;
  shortName: string;
  tagline: string;
  visionLine: string;
  description: string;
  ctaLabel: string;
  href: string;
  accent: string;
  accentTint: string;
  accentBorder: string;
  isDarkTheme?: boolean;
}

export const divisions: readonly DivisionMeta[] = [
  {
    id: "studio",
    name: "Daydream Studio",
    shortName: "Studio",
    tagline: "Engineering for today.",
    visionLine: "Studio funds the future.",
    description:
      "We design and engineer digital solutions that help businesses grow, operate more intelligently and deliver better experiences.",
    ctaLabel: "Explore Studio",
    href: "/studio",
    accent: "#064EF5",
    accentTint: "#EBF1FE",
    accentBorder: "#C5D7FC",
  },
  {
    id: "technologies",
    name: "Daydream Technologies",
    shortName: "Technologies",
    tagline: "Building what comes next.",
    visionLine: "Technologies builds the future.",
    description:
      "We develop proprietary software, intelligent systems and scalable technology products designed to solve meaningful problems.",
    ctaLabel: "Explore Technologies",
    href: "/technologies",
    accent: "#0F9D7A",
    accentTint: "#E6F6F1",
    accentBorder: "#B6E4D5",
    isDarkTheme: true,
  },
  {
    id: "labs",
    name: "Daydream Labs",
    shortName: "Labs",
    tagline: "Exploring what's possible.",
    visionLine: "Labs explores the future.",
    description:
      "Our research initiative explores emerging technologies and new ways for humans to interact with the digital and physical world.",
    ctaLabel: "Explore Labs",
    href: "/labs",
    accent: "#7C5CFA",
    accentTint: "#F1ECFE",
    accentBorder: "#D2C6FD",
    isDarkTheme: true,
  },
] as const;

export const DIVISION_MAP: Record<DivisionId, DivisionMeta> = {
  studio: divisions[0],
  technologies: divisions[1],
  labs: divisions[2],
};

export interface CategoryMeta {
  slug: CategorySlug;
  label: string;
  color: string;
  tintBg: string;
}

export const projectCategories: readonly CategoryMeta[] = [
  {
    slug: "branded-websites",
    label: "Branded Websites",
    color: "#648FE8",
    tintBg: "rgba(100, 143, 232, 0.14)",
  },
  {
    slug: "saas-platforms",
    label: "SaaS Platforms",
    color: "#37A98C",
    tintBg: "rgba(55, 169, 140, 0.14)",
  },
  {
    slug: "ai-systems",
    label: "AI Systems",
    color: "#9B7BDB",
    tintBg: "rgba(155, 123, 219, 0.14)",
  },
  {
    slug: "automations",
    label: "Automations",
    color: "#D89A52",
    tintBg: "rgba(216, 154, 82, 0.16)",
  },
  {
    slug: "mobile-applications",
    label: "Mobile Applications",
    color: "#D477A8",
    tintBg: "rgba(212, 119, 168, 0.14)",
  },
  {
    slug: "digital-growth",
    label: "Digital Growth",
    color: "#3CA9C4",
    tintBg: "rgba(60, 169, 196, 0.14)",
  },
  {
    slug: "custom-software",
    label: "Custom Software",
    color: "#8492A6",
    tintBg: "rgba(132, 146, 166, 0.16)",
  },
  {
    slug: "research-innovation",
    label: "Research & Innovation",
    color: "#C5B36A",
    tintBg: "rgba(197, 179, 106, 0.16)",
  },
] as const;

export const CATEGORY_MAP: Record<CategorySlug, CategoryMeta> = Object.fromEntries(
  projectCategories.map((c) => [c.slug, c])
) as Record<CategorySlug, CategoryMeta>;
