import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getHomepageProjects } from "@/data/projects";
import { servicesData } from "@/data/services";
import { processStages } from "@/data/process";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceIcon } from "@/components/branding/ServiceIcons";
import { ProcessIcon } from "@/components/branding/ProcessIcons";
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

  return (
    <>
      {/* Section 1 — Full-Viewport Editorial Hero */}
      <HeroSection />

      {/* Section 2 — Selected Work (Visually Led Portfolio Showcases) */}
      <section
        id="work"
        aria-labelledby="selected-work-heading"
        className="border-t border-[#E2D5C4] bg-[#FFFFFF] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 space-y-10 lg:space-y-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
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

          <div className="space-y-10 lg:space-y-12">
            {/* Flagship Platform — CB Studio */}
            {cbStudio && (
              <Reveal>
                <CbStudioShowcase project={cbStudio} />
              </Reveal>
            )}

            {/* Flagship Innovation — Creati AI */}
            {creatiAi && (
              <Reveal>
                <CreatiAiShowcase project={creatiAi} />
              </Reveal>
            )}

            {/* Executive Redesign & Interactive Before/After — Asim Swati */}
            {asimSwati && (
              <Reveal>
                <AsimSwatiShowcase project={asimSwati} />
              </Reveal>
            )}

            {/* Asymmetric Creator & Brand Pair — Hajira Khan + Busy Avocado */}
            {(hajiraKhan || busyAvocado) && (
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {hajiraKhan && (
                  <Reveal className="lg:col-span-7">
                    <HajiraKhanShowcase project={hajiraKhan} />
                  </Reveal>
                )}
                {busyAvocado && (
                  <Reveal delayMs={80} className="lg:col-span-5">
                    <BusyAvocadoShowcase project={busyAvocado} />
                  </Reveal>
                )}
              </div>
            )}

            {/* Dual-Theme Executive Flagship — Dr. Anuraag Guglaani */}
            {drAnuraag && (
              <Reveal>
                <DrAnuraagShowcase project={drAnuraag} />
              </Reveal>
            )}

            {/* Apple iOS Mobile Experience — CuriousMe */}
            {curiousMe && (
              <Reveal>
                <CuriousMeShowcase project={curiousMe} />
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Section 3 — What We Build (Borderless Editorial Capabilities) */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="border-t border-[#E2D5C4] bg-[#F7F1E7] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 space-y-12">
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
        aria-labelledby="process-heading"
        className="border-t border-[#E2D5C4] bg-[#FFFFFF] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 space-y-12">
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
              One connected studio journey—from shaping the initial idea to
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
        aria-labelledby="philosophy-heading"
        className="bg-[#111111] py-16 lg:py-24 text-[#F7F1E7]"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 space-y-12">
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
