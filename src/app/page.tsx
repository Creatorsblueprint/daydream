import React from "react";
import { siteConfig } from "@/config/site";
import { getPublishedProjects } from "@/data/projects";
import { HeroSection } from "@/components/sections/HeroSection";
import { FloraBentoPortfolio } from "@/components/portfolio/FloraBentoPortfolio";
import { Reveal } from "@/components/interactive/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";

export default function HomePage() {
  const allPublished = getPublishedProjects();

  return (
    <>
      {/* 1. Minimal Obsidian + Blueprint Blue 3D Hero blending smoothly into Warm Cream */}
      <HeroSection />

      {/* 2. Light Warm Cream Portfolio (Compact Mobile Snap Carousel + Clean Desktop Bento) */}
      <FloraBentoPortfolio projects={allPublished} />

      {/* 3. Corporate Philosophy Monograph on Soft Alabaster */}
      <section
        data-track-section="philosophy"
        data-track-label="Studio Philosophy"
        aria-labelledby="philosophy-heading"
        className="border-t border-[#E2D5C4] bg-[#FAF6F0] py-12 sm:py-16 lg:py-24 text-[#111111]"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-10 lg:space-y-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#E2D5C4] pb-6">
            <h2
              id="philosophy-heading"
              className="text-xs font-bold uppercase tracking-[0.2em] text-[#635F59]"
            >
              Operating principles
            </h2>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#064EF5]">
              Daydream by CreatorsBlueprint
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {siteConfig.philosophy.map((pillar, idx) => (
              <Reveal key={pillar.title} delayMs={idx * 60} className="space-y-3">
                <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#064EF5]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#111111]">
                  {pillar.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#3A3835]">
                  {pillar.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Final CTA */}
      <FinalCta />
    </>
  );
}
