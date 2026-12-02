import type { ProcessIconKey } from "@/components/branding/ProcessIcons";

export interface ProcessStage {
  step: string;
  id: ProcessIconKey;
  title: string;
  caption: string;
}

export const processStages: readonly ProcessStage[] = [
  {
    step: "01",
    id: "imagine",
    title: "Imagine",
    caption: "Clarify the core idea, audience, and commercial purpose.",
  },
  {
    step: "02",
    id: "design",
    title: "Design",
    caption: "Shape the brand language, flows, and visual hierarchy.",
  },
  {
    step: "03",
    id: "build",
    title: "Build",
    caption: "Engineer fast, maintainable software and interfaces.",
  },
  {
    step: "04",
    id: "launch",
    title: "Launch",
    caption: "Ship cleanly with verified performance and accessibility.",
  },
  {
    step: "05",
    id: "discover",
    title: "Discover",
    caption: "Structure pages and metadata for organic search visibility.",
  },
  {
    step: "06",
    id: "grow",
    title: "Grow",
    caption: "Iterate from real usage, conversion, and product feedback.",
  },
] as const;
