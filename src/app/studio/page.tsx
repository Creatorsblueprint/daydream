import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getProjectsByDivision } from "@/data/projects";
import { processStages } from "@/data/process";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { Reveal } from "@/components/interactive/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Daydream Studio | Software, Web & AI Engineering in Dubai, UAE",
  description:
    "Daydream Studio is our commercial engineering division building branded websites, custom software, SaaS platforms, AI automation solutions, mobile applications, and digital growth systems in Dubai and the UAE.",
  keywords: [
    "software development company Dubai",
    "web development Dubai",
    "custom software development UAE",
    "AI automation solutions UAE",
    "digital transformation services",
    "SaaS development Dubai",
  ],
  alternates: { canonical: "/studio/" },
  openGraph: {
    title: "Daydream Studio | Commercial Engineering & Digital Services",
    description:
      "Engineering for today. Branded websites, SaaS, AI systems, automations, mobile apps, and digital growth built in Dubai, UAE.",
    url: "/studio/",
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
};

const STUDIO_CAPABILITIES = [
  {
    title: "Branded Websites",
    summary:
      "Executive flagships, corporate sites, and editorial digital storefronts built to convert and rank.",
    color: "#648FE8",
  },
  {
    title: "SaaS Development",
    summary:
      "Multi-tenant software products, billing infrastructure, dashboards, and scalable cloud architecture.",
    color: "#37A98C",
  },
  {
    title: "AI Systems",
    summary:
      "Production AI assistants, knowledge-to-product engines, and structured LLM workflow integrations.",
    color: "#9B7BDB",
  },
  {
    title: "Business Automations",
    summary:
      "Automated scheduling, CRM sync, email pipelines, and operational tooling that remove manual work.",
    color: "#D89A52",
  },
  {
    title: "Mobile Applications",
    summary:
      "Consumer and enterprise iOS and cross-platform apps designed around fluid daily usability.",
    color: "#D477A8",
  },
  {
    title: "Custom Software",
    summary:
      "Custom portals, internal tools, and interactive enterprise prototypes engineered around your operations.",
    color: "#8492A6",
  },
  {
    title: "Digital Growth & SEO",
    summary:
      "Technical SEO, structured schema, Core Web Vitals optimization, and GA4 conversion analytics.",
    color: "#3CA9C4",
  },
] as const;

export default function StudioPage() {
  const studioProjects = getProjectsByDivision("studio");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Daydream Studio: Commercial Engineering & Digital Services",
        provider: {
          "@type": "Organization",
          name: siteConfig.fullName,
          url: siteConfig.siteUrl,
        },
        areaServed: ["Dubai", "United Arab Emirates", "Middle East", "Worldwide"],
        serviceType: STUDIO_CAPABILITIES.map((c) => c.title),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Studio", item: `${siteConfig.siteUrl}/studio/` },
        ],
      },
    ],
  };

  return (
    <div
      className="bg-[#F7F1E7] text-[#111111]"
      style={{
        backgroundImage:
          "radial-gradient(90% 42% at 80% 0%, rgba(6, 78, 245, 0.1) 0%, rgba(37, 99, 235, 0.04) 38%, rgba(247, 241, 231, 0) 74%)",
      }}
    >
      {/* Studio Hero */}
      <section
        data-track-section="studio_hero"
        data-track-label="Studio Hero"
        className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-24"
      >
        <div className="max-w-3xl space-y-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#064EF5]">
            Daydream Studio · Commercial Engineering
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-[-0.036em] leading-[1.03] text-[#111111]">
            Engineering for today<span className="text-[#064EF5]">.</span>
          </h1>

          <p className="text-base sm:text-xl leading-relaxed text-[#3A3835]">
            A senior-led engineering and design team taking enterprise
            platforms, custom software, AI systems, and flagship digital
            experiences from initial ideation to full-scale execution, built in
            Dubai across the UAE and worldwide.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#064EF5] px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-[#043ED1] transition-colors min-h-[50px]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href="#studio-work"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#E2D5C4] bg-[#FFFFFF] px-6 py-3.5 text-[15px] font-semibold text-[#111111] hover:border-[#111111] transition-colors min-h-[50px]"
            >
              <span>See Studio work</span>
            </a>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section
        data-track-section="studio_capabilities"
        data-track-label="Studio Capabilities"
        className="border-t border-[#E2D5C4] bg-[#FAF6F0] py-12 lg:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#064EF5]">
              Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111111]">
              Seven core engineering disciplines.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {STUDIO_CAPABILITIES.map((cap, idx) => (
              <Reveal
                key={cap.title}
                delayMs={idx * 45}
                className="rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-6 space-y-3 hover:border-[#064EF5]/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: cap.color }}
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold tracking-[0.14em] text-[#635F59]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#111111]">
                  {cap.title}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[#3A3835]">
                  {cap.summary}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Client Projects */}
      <section
        id="studio-work"
        data-track-section="studio_projects"
        data-track-label="Studio Client Projects"
        className="border-t border-[#E2D5C4] bg-[#F7F1E7] py-12 lg:py-20 scroll-mt-16"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#064EF5]">
                Studio Portfolio
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111111]">
                Real client builds &amp; prototypes.
              </h2>
            </div>
            <p className="text-sm text-[#635F59]">
              {studioProjects.length} published Studio projects
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {studioProjects.map((project, idx) => (
              <Reveal key={project.slug} delayMs={(idx % 2) * 70}>
                <ProjectCard
                  project={project}
                  priority={idx < 2}
                  showDivision={false}
                  darkSurface={false}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Process */}
      <section
        data-track-section="studio_process"
        data-track-label="Studio Process"
        className="border-t border-[#E2D5C4] bg-[#FAF6F0] py-12 lg:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#064EF5]">
              How We Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111111]">
              From requirements to continuous growth.
            </h2>
          </div>

          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {processStages.map((stage) => (
              <li
                key={stage.id}
                className="flex flex-col gap-3 rounded-2xl border border-[#E2D5C4] bg-[#FFFFFF] p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold tracking-[0.18em] text-[#064EF5]">
                    {stage.step}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-[2px] w-5 bg-[#064EF5]/70"
                  />
                </div>
                <h3 className="font-display text-lg font-bold text-[#111111]">
                  {stage.title}
                </h3>
                <p className="text-[13px] leading-relaxed text-[#3A3835]">
                  {stage.caption}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FinalCta />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </div>
  );
}
