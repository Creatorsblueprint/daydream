import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getPublishedProjects } from "@/data/projects";
import { HeroSection } from "@/components/sections/HeroSection";
import { ThreeDivisionsSection } from "@/components/sections/ThreeDivisionsSection";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { CbStudioShowcase } from "@/components/portfolio/showcases/CbStudioShowcase";
import { CreatiAiShowcase } from "@/components/portfolio/showcases/CreatiAiShowcase";
import { Reveal } from "@/components/interactive/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";

export default function HomePage() {
  const allPublished = getPublishedProjects();
  const cbStudio = allPublished.find((p) => p.slug === "cb-studio");
  const creatiAi = allPublished.find((p) => p.slug === "creati-ai");
  const studioHighlights = allPublished.filter((p) =>
    ["adam-global", "vlegal", "asim-swati", "curiousme", "dr-anuraag", "hajira-khan"].includes(
      p.slug
    )
  );

  return (
    <>
      {/* 1. Cinematic Minimal Hero with Live Moving Video Previews */}
      <HeroSection />

      {/* 2. Three Divisions. One Vision. */}
      <ThreeDivisionsSection />

      {/* 3. Selected Work — Powered by the Centralised Registry */}
      <section
        id="work"
        data-track-section="selected_work"
        data-track-label="Selected Work"
        aria-labelledby="selected-work-heading"
        className="scroll-mt-16 border-t border-[#E2D5C4] bg-[#FFFFFF] py-12 sm:py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10 lg:space-y-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
                Selected Work
              </p>
              <h2
                id="selected-work-heading"
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] text-[#111111]"
              >
                Engineered across industries.
              </h2>
            </div>
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#064EF5] transition-colors self-start sm:self-auto"
            >
              <span>Explore all work</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Flagship Proprietary Products */}
          <div className="space-y-6 lg:space-y-10">
            {cbStudio && (
              <Reveal trackSection="showcase_cb_studio" trackLabel="Showcase: CB Studio">
                <CbStudioShowcase project={cbStudio} />
              </Reveal>
            )}
            {creatiAi && (
              <Reveal trackSection="showcase_creati_ai" trackLabel="Showcase: Creati AI">
                <CreatiAiShowcase project={creatiAi} />
              </Reveal>
            )}
          </div>

          {/* Commercial Engineering & Mobile Highlights Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {studioHighlights.map((project, idx) => (
              <Reveal key={project.slug} delayMs={(idx % 2) * 60}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Corporate Philosophy Monograph */}
      <section
        data-track-section="philosophy"
        data-track-label="Studio Philosophy"
        aria-labelledby="philosophy-heading"
        className="bg-[#111111] py-12 sm:py-16 lg:py-24 text-[#F7F1E7]"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10 lg:space-y-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#2A2927] pb-6">
            <h2
              id="philosophy-heading"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8B0A6]"
            >
              Operating principles
            </h2>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
              Daydream by CreatorsBlueprint
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {siteConfig.philosophy.map((pillar, idx) => (
              <Reveal key={pillar.title} delayMs={idx * 60} className="space-y-3">
                <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#064EF5]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-white">
                  {pillar.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#C7BFB4]">
                  {pillar.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <FinalCta />
    </>
  );
}
