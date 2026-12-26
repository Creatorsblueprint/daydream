import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { divisions } from "@/config/divisions";

const HERO_DIVISIONS = divisions.map((div) => ({
  ...div,
  accentText:
    div.id === "studio"
      ? "#60A5FA"
      : div.id === "technologies"
        ? "#34D399"
        : "#C4B5FD",
  glow:
    div.id === "studio"
      ? "radial-gradient(95% 85% at 90% 0%, rgba(6, 78, 245, 0.28) 0%, rgba(6, 9, 17, 0) 70%)"
      : div.id === "technologies"
        ? "radial-gradient(95% 85% at 90% 0%, rgba(15, 157, 122, 0.24) 0%, rgba(6, 9, 17, 0) 70%)"
        : "radial-gradient(95% 85% at 90% 0%, rgba(124, 92, 250, 0.26) 0%, rgba(6, 9, 17, 0) 70%)",
  hoverBorder:
    div.id === "studio"
      ? "hover:border-[#3B82F6]/60"
      : div.id === "technologies"
        ? "hover:border-[#34D399]/60"
        : "hover:border-[#A78BFA]/60",
}));

export function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-[#060911] text-white">
      {/* Deep Obsidian + Luminous Blueprint Blue Atmospheric Flare */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-obsidian-surface"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-full w-[62vw] max-w-[880px] hero-blue-flare hero-flare-breathe"
      />

      <section
        data-track-section="hero"
        data-track-label="Hero"
        className="relative z-10 mx-auto flex min-h-[calc(100svh-64px)] md:min-h-[calc(100svh-72px)] w-full max-w-[1320px] flex-col justify-between px-4 sm:px-8 lg:px-10 pt-10 pb-8 lg:pt-14 lg:pb-10"
      >
        {/* Accessible H1 for SEO & Screen Readers */}
        <h1 className="sr-only">
          Daydream by CreatorsBlueprint: You dream it. We build it.
        </h1>

        {/* Center Stage: Sculpted "daydream" Wordmark + Micro-Positioning + Action Buttons */}
        <div className="my-auto flex flex-col items-center justify-center text-center py-6 lg:py-10">
          <p
            style={{ animationDelay: "160ms" }}
            className="animate-hero-rise mb-3 sm:mb-4 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.24em] text-white/75"
          >
            You dream it. We build it.
          </p>

          <div className="animate-hero-wordmark relative flex w-full items-center justify-center select-none">
            <span
              aria-hidden="true"
              className="daydream-3d-wordmark font-display font-extrabold tracking-[-0.055em] lowercase leading-[1.02] py-1 text-[21vw] sm:text-[18.5vw] lg:text-[16vw] xl:text-[224px] whitespace-nowrap"
            >
              daydream
            </span>
          </div>

          <p
            style={{ animationDelay: "240ms" }}
            className="animate-hero-rise mt-3 sm:mt-4 max-w-xl text-[14px] sm:text-[16px] leading-relaxed text-white/65 px-2"
          >
            Websites, custom software, AI systems, and original tech products.
          </p>

          <div
            style={{ animationDelay: "320ms" }}
            className="animate-hero-rise relative z-10 mt-5 sm:mt-6 lg:mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-5 sm:px-7 py-3 sm:py-3.5 text-[13.5px] sm:text-[15px] font-semibold text-[#060911] hover:bg-[#064EF5] hover:text-white transition-colors min-h-[46px] sm:min-h-[50px]"
            >
              <span>Start a Project</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>

            <a
              href="#work"
              className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-[#060911]/65 px-5 sm:px-7 py-3 sm:py-3.5 text-[13.5px] sm:text-[15px] font-semibold text-white backdrop-blur-md hover:border-white/45 hover:bg-white/[0.08] transition-colors min-h-[46px] sm:min-h-[50px]"
            >
              <span>Explore work</span>
              <ArrowDown
                className="w-4 h-4 text-[#60A5FA] transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Lower Hero: Compact Studio · Technologies · Labs Strip */}
        <div className="space-y-4 pt-2">
          <div
            id="divisions"
            data-track-section="three_divisions"
            data-track-label="Hero Divisions"
            className="mx-auto grid max-w-[920px] grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3"
          >
            {HERO_DIVISIONS.map((div, idx) => (
              <Link
                key={div.id}
                href={div.href}
                style={{
                  backgroundImage: div.glow,
                  animationDelay: `${400 + idx * 70}ms`,
                }}
                className={`animate-hero-rise group relative flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0B101E]/65 px-4 py-2.5 sm:px-4 sm:py-3 backdrop-blur-md transition-[border-color,background-color] duration-200 hover:bg-[#0E1528]/90 ${div.hoverBorder}`}
              >
                <div className="min-w-0">
                  <p className="font-display text-[13.5px] sm:text-[14px] font-bold tracking-[-0.01em] text-white">
                    {div.shortName}
                  </p>
                  <p
                    className="text-[11px] font-medium truncate"
                    style={{ color: div.accentText }}
                  >
                    {div.tagline}
                  </p>
                </div>

                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                  style={{ color: div.accentText }}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>

          <p
            style={{ animationDelay: "620ms" }}
            className="animate-hero-rise hidden lg:block pt-1 text-center text-xs font-medium text-white/40"
          >
            Studio funds the future · Technologies builds the future · Labs explores the future
          </p>
        </div>
      </section>

      {/* Smooth Atmospheric Blend from Obsidian Hero into Light Warm Cream */}
      <div
        aria-hidden="true"
        className="relative z-20 -mt-6 h-32 sm:h-44 lg:h-56 w-full pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(6, 9, 17, 0) 0%, rgba(12, 18, 34, 0.35) 22%, rgba(36, 44, 65, 0.62) 44%, rgba(118, 121, 130, 0.78) 64%, rgba(215, 206, 193, 0.94) 84%, #F7F1E7 100%)",
        }}
      />
    </div>
  );
}
