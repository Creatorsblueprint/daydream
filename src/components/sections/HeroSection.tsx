import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { HeroComposition } from "@/components/branding/HeroComposition";
import { MobileHeroComposition } from "@/components/branding/MobileHeroComposition";

export function HeroSection() {
  return (
    <>
      {/* Dedicated Mobile & Tablet Hero (< lg) */}
      <section
        data-track-section="hero"
        data-track-label="Hero Mobile"
        className="flex lg:hidden min-h-[calc(100svh-64px)] md:min-h-[calc(100svh-72px)] flex-col justify-between bg-[#F7F1E7] px-4 sm:px-8 pt-6 pb-6 sm:pt-10 sm:pb-8"
      >
        <div className="mx-auto my-auto flex w-full max-w-[520px] flex-col items-center text-center gap-4">
          <a
            href={siteConfig.parentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-hero-rise text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#635F59] hover:text-[#064EF5] transition-colors"
          >
            By CreatorsBlueprint
          </a>

          <h1 className="animate-hero-rise font-display text-[clamp(36px,9.6vw,48px)] font-extrabold tracking-[-0.036em] leading-[1.04] text-[#111111]">
            You dream it.
            <br />
            We build it<span className="text-[#064EF5]">.</span>
          </h1>

          <p
            className="animate-hero-rise text-[15px] font-semibold tracking-[-0.01em] text-[#111111]"
            style={{ animationDelay: "50ms" }}
          >
            {siteConfig.supportingStatement}
          </p>

          <p
            className="animate-hero-rise max-w-[380px] text-[14px] leading-[1.5] text-[#3A3835]"
            style={{ animationDelay: "90ms" }}
          >
            A technology company building commercial digital experiences,
            proprietary software, and emerging technologies across Studio,
            Technologies, and Labs.
          </p>

          <div
            className="animate-hero-rise flex flex-wrap items-center justify-center gap-2.5 pt-0.5"
            style={{ animationDelay: "130ms" }}
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#111111] px-6 h-[46px] text-[14px] font-semibold text-white hover:bg-[#064EF5] transition-colors"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href="#divisions"
              className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#E2D5C4] bg-[#FAF6F0] px-5 h-[46px] text-[14px] font-semibold text-[#111111]"
            >
              <span>Our Divisions</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#064EF5]" aria-hidden="true" />
            </a>
          </div>

          <MobileHeroComposition className="pt-2" />
        </div>

        <div className="pt-4 flex justify-center">
          <a
            href="#divisions"
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#635F59] hover:text-[#111111] transition-colors"
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#064EF5]" aria-hidden="true" />
            <span>Scroll to explore</span>
          </a>
        </div>
      </section>

      {/* Desktop Cinematic Minimal Hero (>= lg) */}
      <section
        data-track-section="hero"
        data-track-label="Hero Desktop"
        className="relative hidden lg:flex min-h-[calc(100svh-72px)] flex-col justify-between bg-[#F7F1E7]"
      >
        <div className="mx-auto flex w-full max-w-[1320px] flex-1 items-center px-8 lg:px-10 py-8">
          <div className="grid w-full grid-cols-12 items-center gap-10 xl:gap-14">
            {/* Editorial Positioning */}
            <div className="col-span-6 xl:col-span-5 space-y-6">
              <div className="animate-hero-rise inline-flex flex-wrap items-center gap-x-2 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#635F59]">
                <span>Technology &amp; Innovation Company</span>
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

              <h1 className="animate-hero-rise font-display text-[56px] xl:text-[72px] font-extrabold tracking-[-0.038em] leading-[0.98] text-[#111111]">
                You dream it.
                <br />
                We build it<span className="text-[#064EF5]">.</span>
              </h1>

              <p
                className="animate-hero-rise font-display text-[19px] font-bold tracking-[-0.015em] text-[#111111]"
                style={{ animationDelay: "70ms" }}
              >
                {siteConfig.supportingStatement}
              </p>

              <p
                className="animate-hero-rise max-w-[490px] text-[17px] leading-[1.6] text-[#3A3835]"
                style={{ animationDelay: "120ms" }}
              >
                Developing commercial digital experiences, proprietary software
                platforms, and emerging technology initiatives through{" "}
                <Link href="/studio" className="font-semibold text-[#111111] underline decoration-[#064EF5]/50 underline-offset-4 hover:text-[#064EF5]">
                  Studio
                </Link>
                ,{" "}
                <Link href="/technologies" className="font-semibold text-[#111111] underline decoration-[#0F9D7A]/50 underline-offset-4 hover:text-[#0F9D7A]">
                  Technologies
                </Link>
                , and{" "}
                <Link href="/labs" className="font-semibold text-[#111111] underline decoration-[#7C5CFA]/50 underline-offset-4 hover:text-[#7C5CFA]">
                  Labs
                </Link>
                .
              </p>

              <div
                className="animate-hero-rise flex flex-wrap items-center gap-3 pt-1"
                style={{ animationDelay: "170ms" }}
              >
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#111111] px-7 py-3.5 text-[15px] font-semibold text-white hover:bg-[#064EF5] transition-colors min-h-[50px]"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href="#divisions"
                  className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#E2D5C4] bg-[#FAF6F0] px-7 py-3.5 text-[15px] font-semibold text-[#111111] hover:border-[#111111] transition-colors min-h-[50px]"
                >
                  <span>Explore divisions</span>
                  <ArrowDown
                    className="w-4 h-4 text-[#064EF5] transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Live Moving Project Video Stage */}
            <div className="col-span-6 xl:col-span-7">
              <HeroComposition />
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator & Vision Line */}
        <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between px-8 lg:px-10 pb-6 pt-2">
          <a
            href="#divisions"
            className="group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#635F59] hover:text-[#111111] transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2D5C4] bg-[#FAF6F0] group-hover:border-[#111111] transition-colors">
              <ArrowDown
                className="w-3.5 h-3.5 text-[#064EF5] transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </span>
            <span>Scroll to explore</span>
          </a>

          <span className="text-xs font-medium text-[#635F59]">
            {siteConfig.divisionMotto}
          </span>
        </div>
      </section>
    </>
  );
}
