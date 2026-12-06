import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getHomepageProjects } from "@/data/projects";
import { servicesData } from "@/data/services";
import { processStages } from "@/data/process";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceIcon, type ServiceIconKey } from "@/components/branding/ServiceIcons";
import { ProcessIcon } from "@/components/branding/ProcessIcons";
import { MobileProcessJourney } from "@/components/sections/MobileProcessJourney";
import { CbStudioShowcase } from "@/components/portfolio/showcases/CbStudioShowcase";
import { CreatiAiShowcase } from "@/components/portfolio/showcases/CreatiAiShowcase";
import { AsimSwatiShowcase } from "@/components/portfolio/showcases/AsimSwatiShowcase";
import { HajiraKhanShowcase } from "@/components/portfolio/showcases/HajiraKhanShowcase";
import { BusyAvocadoShowcase } from "@/components/portfolio/showcases/BusyAvocadoShowcase";
import { DrAnuraagShowcase } from "@/components/portfolio/showcases/DrAnuraagShowcase";
import { CuriousMeShowcase } from "@/components/portfolio/showcases/CuriousMeShowcase";
import { Reveal } from "@/components/interactive/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";

export default function HomePage() {
  const { featured, selected } = getHomepageProjects();

  const cbStudio = featured.find((p) => p.slug === "cb-studio");
  const creatiAi = featured.find((p) => p.slug === "creati-ai");
  const asimSwati = selected.find((p) => p.slug === "asim-swati");
  const hajiraKhan = selected.find((p) => p.slug === "hajira-khan");
  const busyAvocado = selected.find((p) => p.slug === "busy-avocado");
  const drAnuraag = selected.find((p) => p.slug === "dr-anuraag");
  const curiousMe = selected.find((p) => p.slug === "curiousme");

  const mobileServiceMeta: Record<
    ServiceIconKey,
    { title: string; summary: string }
  > = {
    websites: { title: "Websites", summary: "Build a stronger online presence." },
    apps: { title: "Apps", summary: "Create experiences people love." },
    software: { title: "Software", summary: "Tools built around your business." },
    ai: { title: "AI", summary: "Intelligent solutions with real purpose." },
    automation: { title: "Automation", summary: "Make everyday work effortless." },
    growth: { title: "SEO & growth", summary: "Help the right people find you." },
  };

  return (
    <>
      {/* Section 1 — Full-Viewport Editorial Hero */}
      <HeroSection />

      {/* Section 2 — Selected Work (Visually Led Portfolio Showcases) */}
      <section
        id="work"
        data-track-section="selected_work"
        data-track-label="Selected Work"
        aria-labelledby="selected-work-heading"
        className="scroll-mt-16 border-t border-[#E2D5C4] bg-[#FFFFFF] py-10 sm:py-14 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 space-y-5 lg:space-y-14">
          {/* Compact Mobile Header (< lg) */}
          <div className="lg:hidden space-y-1">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="font-display text-[28px] font-extrabold tracking-[-0.03em] text-[#111111]">
                Selected work<span className="text-[#064EF5]">.</span>
              </h2>
              <Link
                href="/work"
                className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#111111] hover:text-[#064EF5] transition-colors min-h-[44px] shrink-0"
              >
                <span>View all</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#064EF5]" aria-hidden="true" />
              </Link>
            </div>
            <p className="text-[14px] text-[#4A4742]">
              Designed and built to perform.
            </p>
          </div>

          {/* Desktop Header (>= lg, unchanged) */}
          <div className="hidden lg:flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
                Selected Work
              </p>
              <h2
                id="selected-work-heading"
                className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#111111]"
              >
                Designed and built to perform.
              </h2>
            </div>
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#064EF5] transition-colors duration-200 self-start sm:self-auto"
            >
              <span>View all projects</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="space-y-5 lg:space-y-12">
            {/* Flagship Platform — CB Studio */}
            {cbStudio && (
              <Reveal trackSection="showcase_cb_studio" trackLabel="Showcase: CB Studio">
                <CbStudioShowcase project={cbStudio} />
              </Reveal>
            )}

            {/* Flagship Innovation — Creati AI */}
            {creatiAi && (
              <Reveal trackSection="showcase_creati_ai" trackLabel="Showcase: Creati AI">
                <CreatiAiShowcase project={creatiAi} />
              </Reveal>
            )}

            {/* Executive Redesign & Interactive Before/After — Asim Swati */}
            {asimSwati && (
              <Reveal trackSection="showcase_asim_swati" trackLabel="Showcase: Asim Swati">
                <AsimSwatiShowcase project={asimSwati} />
              </Reveal>
            )}

            {/* Asymmetric Creator & Brand Pair — Hajira Khan + Busy Avocado */}
            {(hajiraKhan || busyAvocado) && (
              <div className="grid grid-cols-1 gap-5 lg:gap-8 lg:grid-cols-12">
                {hajiraKhan && (
                  <Reveal
                    trackSection="showcase_hajira_khan"
                    trackLabel="Showcase: Hajira Khan"
                    className="lg:col-span-7"
                  >
                    <HajiraKhanShowcase project={hajiraKhan} />
                  </Reveal>
                )}
                {busyAvocado && (
                  <Reveal
                    trackSection="showcase_busy_avocado"
                    trackLabel="Showcase: Busy Avocado"
                    delayMs={80}
                    className="lg:col-span-5"
                  >
                    <BusyAvocadoShowcase project={busyAvocado} />
                  </Reveal>
                )}
              </div>
            )}

            {/* Dual-Theme Executive Flagship — Dr. Anuraag Guglaani */}
            {drAnuraag && (
              <Reveal trackSection="showcase_dr_anuraag" trackLabel="Showcase: Dr. Anuraag Guglaani">
                <DrAnuraagShowcase project={drAnuraag} />
              </Reveal>
            )}

            {/* Apple iOS Mobile Experience — CuriousMe */}
            {curiousMe && (
              <Reveal trackSection="showcase_curiousme" trackLabel="Showcase: CuriousMe">
                <CuriousMeShowcase project={curiousMe} />
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Section 3 — What We Build */}
      <section
        id="services"
        data-track-section="services"
        data-track-label="What We Build"
        aria-labelledby="services-heading"
        className="scroll-mt-16 border-t border-[#E2D5C4] bg-[#F7F1E7] py-10 sm:py-14 lg:py-24"
      >
        {/* Mobile 2-Column Illustrated Layout (< lg) */}
        <div className="lg:hidden mx-auto max-w-[1320px] px-4 sm:px-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
              Capabilities
            </p>
            <h2 className="font-display text-[28px] font-extrabold tracking-[-0.03em] text-[#111111]">
              What we build<span className="text-[#064EF5]">.</span>
            </h2>
            <p className="text-[14px] text-[#3A3835]">
              Whatever you need, we build it.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-6">
            {servicesData.map((service) => {
              const compactMeta = mobileServiceMeta[service.id];
              return (
                <div
                  key={service.id}
                  className="border-t border-[#E2D5C4] pt-4 space-y-2"
                >
                  <ServiceIcon name={service.id} className="w-12 h-12" />
                  <div className="space-y-0.5">
                    <h3 className="font-display text-[17px] font-bold tracking-[-0.015em] text-[#111111]">
                      {compactMeta.title}
                    </h3>
                    <p className="text-[13px] leading-[1.4] text-[#3A3835]">
                      {compactMeta.summary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop Editorial Capabilities (>= lg, unchanged) */}
        <div className="hidden lg:block mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
                Capabilities
              </p>
              <h2
                id="services-heading"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111111]"
              >
                What we build.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#3A3835]">
              Everything needed to take a digital idea from first sketch to
              lasting growth under one roof.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service, idx) => (
              <Reveal
                key={service.id}
                delayMs={idx * 45}
                className="group/svc border-t border-[#E2D5C4] pt-6 flex items-start gap-5"
              >
                <ServiceIcon
                  name={service.id}
                  className="w-20 h-20 shrink-0 transition-transform duration-200 ease-out group-hover/svc:-translate-y-0.5"
                />
                <div className="space-y-1.5 pt-1">
                  <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-[#111111]">
                    {service.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#3A3835]">
                    {service.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 — Connected End-to-End Visual Journey */}
      <section
        data-track-section="process"
        data-track-label="Process Journey"
        aria-labelledby="process-heading"
        className="border-t border-[#E2D5C4] bg-[#FFFFFF] py-10 sm:py-14 lg:py-20"
      >
        {/* Mobile Connected 2x3 Visual Process (< lg) */}
        <div className="lg:hidden mx-auto max-w-[1320px] px-4 sm:px-8 space-y-6">
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
              End-to-End Journey
            </p>
            <h2 className="font-display text-[28px] font-extrabold tracking-[-0.03em] leading-[1.08] text-[#111111]">
              From imagination to impact.
            </h2>
          </div>

          <MobileProcessJourney />
        </div>

        {/* Desktop Connected 6-Stage Journey (>= lg, unchanged) */}
        <div className="hidden lg:block mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
                End-to-End Journey
              </p>
              <h2
                id="process-heading"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111111]"
              >
                From imagination to impact.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#3A3835]">
              One connected studio journey, from shaping the initial idea to
              putting your product in front of the right audience.
            </p>
          </div>

          <div className="relative">
            {/* Desktop connecting Blueprint curve spanning behind stage icons */}
            <svg
              viewBox="0 0 1200 72"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute top-11 left-[6%] w-[88%] h-14"
              preserveAspectRatio="none"
            >
              <path
                d="M 10 36 Q 110 8, 220 36 T 440 36 T 660 36 T 880 36 T 1190 36"
                stroke="#064EF5"
                strokeOpacity="0.28"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
            </svg>

            {/* Mobile/tablet vertical spine */}
            <div
              aria-hidden="true"
              className="lg:hidden absolute top-6 bottom-6 left-7 w-[2px] bg-[#E2D5C4]"
            />

            <ol className="relative z-10 grid grid-cols-1 gap-7 lg:grid-cols-6 lg:gap-5">
              {processStages.map((stage, idx) => (
                <Reveal
                  key={stage.id}
                  delayMs={idx * 45}
                  className="flex items-start gap-4 lg:flex-col lg:items-start lg:gap-3"
                >
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FAF6F0]">
                    <ProcessIcon name={stage.id} className="w-14 h-14" />
                  </div>

                  <div className="space-y-1 pt-0.5 lg:pt-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold tracking-[0.16em] text-[#064EF5]">
                        {stage.step}
                      </span>
                      {idx < processStages.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="text-xs text-[#635F59] hidden lg:inline"
                        >
                          →
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#111111]">
                      {stage.title}
                    </h3>
                    <p className="text-[13px] leading-relaxed text-[#3A3835]">
                      {stage.caption}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Section 5 — Brand Philosophy Monograph */}
      <section
        data-track-section="philosophy"
        data-track-label="Studio Philosophy"
        aria-labelledby="philosophy-heading"
        className="bg-[#111111] py-10 sm:py-14 lg:py-24 text-[#F7F1E7]"
      >
        {/* Mobile Compact Philosophy (< lg) */}
        <div className="lg:hidden mx-auto max-w-[1320px] px-4 sm:px-8 space-y-5">
          <div className="flex items-center justify-between border-b border-[#2A2927] pb-3.5">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B8B0A6]">
              Our studio philosophy
            </h2>
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#064EF5]">
              Daydream
            </span>
          </div>

          <div className="divide-y divide-[#242321]">
            {siteConfig.philosophy.map((pillar, idx) => (
              <div key={pillar.title} className="py-4 first:pt-1 last:pb-1 space-y-1">
                <div className="flex items-baseline gap-2.5">
                  <span className="text-xs font-bold tracking-[0.16em] text-[#064EF5]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-[22px] font-extrabold tracking-[-0.025em] text-[#FFFFFF]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="pl-7 text-[13.5px] leading-[1.45] text-[#C7BFB4]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Monograph (>= lg, unchanged) */}
        <div className="hidden lg:block mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b border-[#2A2927] pb-6">
            <h2
              id="philosophy-heading"
              className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8B0A6]"
            >
              Our studio philosophy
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
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#FFFFFF]">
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

      {/* Section 6 — Final Conversion CTA */}
      <FinalCta />
    </>
  );
}
