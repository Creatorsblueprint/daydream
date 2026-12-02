import type { ServiceIconKey } from "@/components/branding/ServiceIcons";

export interface ServiceItem {
  id: ServiceIconKey;
  title: string;
  summary: string;
}

export const servicesData: readonly ServiceItem[] = [
  {
    id: "websites",
    title: "Websites",
    summary:
      "Portfolio-grade brand sites, landing systems, and editorial experiences engineered to convert.",
  },
  {
    id: "apps",
    title: "Mobile & web apps",
    summary:
      "Responsive web platforms and mobile applications designed around everyday usability and speed.",
  },
  {
    id: "software",
    title: "Custom software",
    summary:
      "Full-stack SaaS products, client portals, creator storefronts, and payment infrastructure.",
  },
  {
    id: "ai",
    title: "Artificial intelligence",
    summary:
      "Practical AI interfaces, content-to-product generators, and context-aware workflows.",
  },
  {
    id: "automation",
    title: "Business automation",
    summary:
      "Connected pipelines that remove manual handoffs across bookings, CRM, and operations.",
  },
  {
    id: "growth",
    title: "SEO & digital growth",
    summary:
      "Technical search architecture, semantic structure, and discoverability built into every launch.",
  },
] as const;
