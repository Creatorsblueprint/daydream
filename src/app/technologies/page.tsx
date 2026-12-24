import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getProjectsByDivision } from "@/data/projects";
import { CbStudioShowcase } from "@/components/portfolio/showcases/CbStudioShowcase";
import { CreatiAiShowcase } from "@/components/portfolio/showcases/CreatiAiShowcase";
import { TechnologiesStoryStage } from "@/components/sections/TechnologiesStoryStage";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Daydream Technologies | Proprietary Software, SaaS & AI Products",
  description:
    "Daydream Technologies engineers proprietary software, creator monetisation platforms, and AI-powered creator tools including CB Studio by CreatorsBlueprint, Creati AI, Product Studio, and Goals.",
  keywords: [
    "proprietary software development",
    "creator economy technology",
    "creator monetisation platforms",
    "AI-powered creator tools",
    "SaaS technology UAE",
  ],
  alternates: { canonical: "/technologies/" },
  openGraph: {
    title: "Daydream Technologies | Building What Comes Next",
    description:
      "Flagship software products including CB Studio by CreatorsBlueprint and Creati AI.",
    url: "/technologies/",
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630 }],
  },
};

export default function TechnologiesPage() {
  const techProjects = getProjectsByDivision("technologies");
  const cbStudio = techProjects.find((p) => p.slug === "cb-studio");
  const creatiAi = techProjects.find((p) => p.slug === "creati-ai");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "CB Studio by CreatorsBlueprint",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: "https://cbstudio.me",
        description:
          "All-in-one creator economy SaaS platform for personalised mini-sites, digital product sales, 1:1 bookings, email marketing, and AI-assisted creation.",
        creator: {
          "@type": "Organization",
          name: siteConfig.parentName,
          url: siteConfig.parentUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.siteUrl}/` },
          { "@type": "ListItem", position: 2, name: "Technologies", item: `${siteConfig.siteUrl}/technologies/` },
        ],
      },
    ],
  };

  return (
    <div
      className="bg-[#070A12] text-white"
      style={{
        backgroundImage:
          "radial-gradient(90% 42% at 80% 0%, rgba(15, 157, 122, 0.26) 0%, rgba(15, 157, 122, 0.1) 36%, rgba(7, 10, 18, 0.01) 66%, rgba(7, 10, 18, 0) 100%)",
      }}
    >
      {/* Hero */}
      <section
        data-track-section="technologies_hero"
        data-track-label="Technologies Hero"
        className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-24"
      >
        <div className="max-w-3xl space-y-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#34D399]">
            Daydream Technologies · Proprietary Software
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-[-0.036em] leading-[1.03] text-white">
            Building what comes next<span className="text-[#0F9D7A]">.</span>
          </h1>

          <p className="text-base sm:text-xl leading-relaxed text-white/75">
            We develop proprietary software, intelligent systems, and scalable
            technology products designed to solve meaningful problems, anchored
            by{" "}
            <strong className="font-semibold text-white">
              CB Studio by CreatorsBlueprint
            </strong>{" "}
            and <strong className="font-semibold text-white">Creati AI</strong>.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="https://cbstudio.me"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#0F9D7A] px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-[#0B7F62] transition-colors min-h-[50px]"
            >
              <span>Visit cbstudio.me</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              href="/work/cb-studio"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-[15px] font-semibold text-white/90 hover:text-white hover:border-white/40 transition-colors min-h-[50px]"
            >
              <span>CB Studio Case Study</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Pinned Product Storytelling Stage (Zipline / Figma pattern) */}
      <section className="border-t border-white/10 bg-[#090D18] py-12 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#34D399]">
              Flagship Product Suite
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-white">
              CB Studio by CreatorsBlueprint.
            </h2>
            <p className="text-[15px] leading-relaxed text-white/70">
              Ownership of CB Studio remains with CreatorsBlueprint. Daydream
              Technologies engineers and evolves the core platform, Creati AI,
              Product Studio, and upcoming creator modules.
            </p>
          </div>

          <TechnologiesStoryStage />
        </div>
      </section>

      {/* Deep Interactive Showcases */}
      <section className="border-t border-white/10 bg-[#070A12] py-12 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10">
          {cbStudio && <CbStudioShowcase project={cbStudio} />}
          {creatiAi && <CreatiAiShowcase project={creatiAi} />}
        </div>
      </section>

      {/* Extensible Product Pipeline Slot */}
      <section className="border-t border-white/10 bg-[#090D18] py-12 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div className="rounded-3xl border border-dashed border-white/20 bg-white/[0.03] p-8 sm:p-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#34D399]">
                Multi-Product Architecture
              </p>
              <h3 className="font-display text-2xl font-bold text-white">
                Built for future proprietary products.
              </h3>
              <p className="text-sm text-white/70">
                New internal platforms and intelligent systems slot directly into
                the Daydream Technologies registry as they move from prototype to
                release.
              </p>
            </div>
            <Link
              href="/labs"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:border-[#7C5CFA] transition-colors shrink-0"
            >
              <span>Explore Daydream Labs</span>
              <ArrowUpRight className="w-4 h-4 text-[#C4B5FD]" aria-hidden="true" />
            </Link>
          </div>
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
