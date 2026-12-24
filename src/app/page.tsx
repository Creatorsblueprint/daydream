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
      {/* 1. Minimal Obsidian + Blueprint Blue 3D Hero with Studio · Technologies · Labs */}
      <HeroSection />

      {/* 2. FLORA-Style Asymmetric Bento Portfolio with Real Project Logos */}
      <FloraBentoPortfolio projects={allPublished} />

      {/* Subtle Dark Transition into Operating Principles */}
      <div
        aria-hidden="true"
        className="h-12 sm:h-16 w-full bridge-obsidian-to-ink"
      />

      {/* 3. Corporate Philosophy Monograph */}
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
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#60A5FA]">
              Daydream by CreatorsBlueprint
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
            {siteConfig.philosophy.map((pillar, idx) => (
              <Reveal key={pillar.title} delayMs={idx * 60} className="space-y-3">
                <span className="inline-block text-xs font-bold tracking-[0.18em] text-[#60A5FA]">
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

      {/* 4. Final CTA */}
      <FinalCta />
    </>
  );
}
