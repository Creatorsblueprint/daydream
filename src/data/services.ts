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
    summary: "Make a lasting first impression.",
  },
  {
    id: "apps",
    title: "Mobile & web apps",
    summary: "Create better digital experiences.",
  },
  {
    id: "software",
    title: "Custom software",
    summary: "Build tools around your business.",
  },
  {
    id: "ai",
    title: "AI solutions",
    summary: "Make intelligent technology work for you.",
  },
  {
    id: "automation",
    title: "Business automation",
    summary: "Spend less time on repetitive tasks.",
  },
  {
    id: "growth",
    title: "SEO & digital growth",
    summary: "Help the right people discover you.",
  },
] as const;
