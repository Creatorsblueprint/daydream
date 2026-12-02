import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { bookingConfig, getBookingHref, isExternalBookingConfigured } from "@/config/booking";
import { getHomepageProjects } from "@/data/projects";
import { servicesData } from "@/data/services";
import { processStages } from "@/data/process";
import { BrandComposition } from "@/components/branding/BrandComposition";
import { ServiceIcon } from "@/components/branding/ServiceIcons";
import { ProcessIcon } from "@/components/branding/ProcessIcons";
import { ProjectVisualStage } from "@/components/portfolio/ProjectVisualStage";
import { Reveal } from "@/components/interactive/Reveal";
import { FinalCta } from "@/components/sections/FinalCta";

export default function HomePage() {
  const { featured, selected } = getHomepageProjects();
  const bookingHref = getBookingHref();
  const external = isExternalBookingConfigured();

  const [cbStudio, creatiAi] = featured;
  const [asimSwati, hajiraKhan, busyAvocado, curiousMe] = selected;

  return (
    <>
      {/* Section 1 — Compact Editorial Hero */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 pt-5 pb-10 lg:pt-8 lg:pb-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#635F59]">
              <span>Creative Technology Studio</span>
              <span aria-hidden="true" className="text-[#064EF5]">
                ·
              </span>
              <a
                href={siteConfig.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#111111] hover:text-[#064EF5] transition-colors"
              >
                By CreatorsBlueprint
              </a>
            </div>

            <h1 className="font-display text-[42px] sm:text-[56px] lg:text-[66px] font-extrabold tracking-[-0.035em] leading-[1.01] text-[#111111]">
              You dream it.
              <br />
              We build it<span className="text-[#064EF5]">.</span>
            </h1>

            <p className="max-w-xl text-base sm:text-[18px] leading-relaxed text-[#3A3835]">
              Daydream is a creative technology studio building websites, apps,
              and intelligent digital products that look exceptional and deliver
              their purpose.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              {external ? (
                <a
                  href={bookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-[15px] font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors min-h-[48px]"
                >
                  <span>{bookingConfig.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={bookingHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-[15px] font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors min-h-[48px]"
                >
                  <span>{bookingConfig.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}

              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-[#E2D5C4] bg-[#FAF6F0] px-6 py-3.5 text-[15px] font-semibold text-[#111111] hover:border-[#111111] transition-colors min-h-[48px]"
              >
                <span>{bookingConfig.secondaryCtaLabel}</span>
                <ArrowDown className="w-4 h-4 text-[#064EF5]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <BrandComposition className="max-w-[460px] mx-auto lg:ml-auto" />
          </div>
        </div>
      </section>

      {/* Section 2 — Selected Work (Portfolio-led dominant anchor) */}
      <section
        id="work"
        aria-labelledby="selected-work-heading"
        className="border-t border-[#E2D5C4] bg-[#FFFFFF] py-14 lg:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 space-y-14 lg:space-y-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
                Portfolio
              </p>
              <h2
                id="selected-work-heading"
                className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-[#111111]"
              >
                Selected work.
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#064EF5] transition-colors self-start sm:self-auto"
            >
              <span>View all projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Lead Project 1 — CB Studio */}
          {cbStudio && (
            <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12 pb-12 lg:pb-16 border-b border-[#E2D5C4]">
              <div className="lg:col-span-7">
                <ProjectVisualStage
                  project={cbStudio}
                  variant="featured"
                  priority
                />
              </div>
              <div className="lg:col-span-5 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#111111] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]">
                    Flagship Project
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#635F59]">
                    {cbStudio.category}
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111111]">
                  {cbStudio.name}
                </h3>

                <p className="text-[16px] leading-relaxed text-[#3A3835]">
                  {cbStudio.summary}
                </p>

                <ul className="space-y-1.5 border-l-2 border-[#064EF5] pl-4 text-sm text-[#3A3835]">
                  {cbStudio.deliverables.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-5 pt-2">
                  <Link
                    href={`/work/${cbStudio.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors min-h-[44px]"
                  >
                    <span>Explore case study</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  {cbStudio.liveUrl && (
                    <a
                      href={cbStudio.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#111111] hover:text-[#064EF5] transition-colors"
                    >
                      <span>Visit {cbStudio.liveDomainLabel}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          )}

          {/* Lead Project 2 — Creati AI */}
          {creatiAi && (
            <Reveal>
              <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12 pb-12 lg:pb-16 border-b border-[#E2D5C4]">
                <div className="lg:col-span-5 lg:order-1 order-2 space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full bg-[#E8EFFD] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#064EF5]">
                      {creatiAi.statusLabel}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#635F59]">
                      {creatiAi.category}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111111]">
                    {creatiAi.name}
                  </h3>

                  <p className="text-[16px] leading-relaxed text-[#3A3835]">
                    {creatiAi.summary}
                  </p>

                  <ul className="space-y-1.5 border-l-2 border-[#111111] pl-4 text-sm text-[#3A3835]">
                    {creatiAi.deliverables.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      href={`/work/${creatiAi.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors min-h-[44px]"
                    >
                      <span>Explore case study</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7 lg:order-2 order-1">
                  <ProjectVisualStage project={creatiAi} variant="featured" />
                </div>
              </article>
            </Reveal>
          )}

          {/* Client Work Asymmetric Editorial Rows */}
          <div className="space-y-12">
            {/* Row 1: Asim Swati (7) + Hajira Khan (5) */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {asimSwati && (
                <Reveal className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[#E2D5C4] bg-[#F7F1E7] p-5 sm:p-7">
                  <div className="space-y-5">
                    <ProjectVisualStage project={asimSwati} variant="featured" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#635F59]">
                        {asimSwati.category}
                      </span>
                      <span className="text-xs font-semibold text-[#064EF5]">
                        {asimSwati.statusLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111111]">
                      {asimSwati.name}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#3A3835]">
                      {asimSwati.shortTagline}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2D5C4] pt-4">
                    <Link
                      href={`/work/${asimSwati.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#064EF5] transition-colors"
                    >
                      <span>Explore case study</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    {asimSwati.liveUrl && (
                      <a
                        href={asimSwati.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#635F59] hover:text-[#111111]"
                      >
                        <span>{asimSwati.liveDomainLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </Reveal>
              )}

              {hajiraKhan && (
                <Reveal
                  delayMs={80}
                  className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#E2D5C4] bg-[#F7F1E7] p-5 sm:p-7"
                >
                  <div className="space-y-5">
                    <ProjectVisualStage project={hajiraKhan} variant="card" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#635F59]">
                        {hajiraKhan.category}
                      </span>
                      <span className="text-xs font-semibold text-[#064EF5]">
                        {hajiraKhan.statusLabel}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111111]">
                      {hajiraKhan.name}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#3A3835]">
                      {hajiraKhan.shortTagline}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2D5C4] pt-4">
                    <Link
                      href={`/work/${hajiraKhan.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#064EF5] transition-colors"
                    >
                      <span>Explore case study</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    {hajiraKhan.liveUrl && (
                      <a
                        href={hajiraKhan.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#635F59] hover:text-[#111111]"
                      >
                        <span>{hajiraKhan.liveDomainLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </Reveal>
              )}
            </div>

            {/* Row 2: Busy Avocado (5) + CuriousMe (7) */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {busyAvocado && (
                <Reveal className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#E2D5C4] bg-[#FAF6F0] p-5 sm:p-7">
                  <div className="space-y-4">
                    <ProjectVisualStage project={busyAvocado} variant="card" />
                    <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-[#635F59]">
                      {busyAvocado.category}
                    </span>
                    <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111111]">
                      {busyAvocado.name}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#3A3835]">
                      {busyAvocado.shortTagline}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#E2D5C4] pt-4">
                    <Link
                      href={`/work/${busyAvocado.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#064EF5] transition-colors"
                    >
                      <span>View audit slot</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              )}

              {curiousMe && (
                <Reveal
                  delayMs={80}
                  className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-[#E2D5C4] bg-[#FAF6F0] p-5 sm:p-7"
                >
                  <div className="space-y-4">
                    <ProjectVisualStage project={curiousMe} variant="card" />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#635F59]">
                        {curiousMe.category}
                      </span>
                      <span className="text-xs font-semibold text-[#635F59]">
                        Additional Mobile Showcase
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#111111]">
                      {curiousMe.name}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#3A3835]">
                      {curiousMe.shortTagline}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#E2D5C4] pt-4">
                    <Link
                      href={`/work/${curiousMe.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:text-[#064EF5] transition-colors"
                    >
                      <span>Explore showcase brief</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — What We Build (Compact 2×3 Grid) */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="border-t border-[#E2D5C4] bg-[#F7F1E7] py-14 lg:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-10">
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
              Every discipline under one studio—from positioning and interface
              craft to production engineering and search visibility.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E2D5C4]">
            {servicesData.map((service, idx) => (
              <Reveal
                key={service.id}
                delayMs={idx * 40}
                className="border-r border-b border-[#E2D5C4] bg-[#F7F1E7] p-6 sm:p-8 flex flex-col gap-4"
              >
                <ServiceIcon name={service.id} className="w-16 h-16" />
                <div className="space-y-1.5">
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

      {/* Section 4 — From Imagination to Impact */}
      <section
        aria-labelledby="process-heading"
        className="border-t border-[#E2D5C4] bg-[#FFFFFF] py-14 lg:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#064EF5]">
                End-to-End Delivery
              </p>
              <h2
                id="process-heading"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111111]"
              >
                From imagination to impact.
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-[#3A3835]">
              Daydream manages the entire digital journey—initial concept,
              design, engineering, launch, discoverability, and onward growth.
            </p>
          </div>

          <ol className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {processStages.map((stage, idx) => (
              <Reveal
                key={stage.id}
                delayMs={idx * 40}
                className="rounded-2xl border border-[#E2D5C4] bg-[#FAF6F0] p-4 sm:p-5 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.14em] text-[#064EF5]">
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
                <ProcessIcon name={stage.id} className="w-12 h-12" />
                <div className="space-y-1">
                  <h3 className="font-display text-base font-bold text-[#111111]">
                    {stage.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#3A3835]">
                    {stage.caption}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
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
