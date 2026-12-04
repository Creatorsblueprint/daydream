import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  bookingConfig,
  getBookingHref,
  isExternalBookingConfigured,
} from "@/config/booking";
import { HeroComposition } from "@/components/branding/HeroComposition";
import { MobileHeroComposition } from "@/components/branding/MobileHeroComposition";

export function HeroSection() {
  const bookingHref = getBookingHref();
  const external = isExternalBookingConfigured();

  return (
    <>
      {/* Dedicated Mobile & Compact Tablet Hero (< lg) */}
      <section className="flex lg:hidden flex-col bg-[#F7F1E7] px-5 sm:px-8 pt-4 pb-6 sm:pt-7 sm:pb-9">
        <div className="mx-auto flex w-full max-w-[460px] flex-col items-center text-center gap-3.5 sm:gap-4">
          <a
            href={siteConfig.parentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="animate-hero-rise text-[11px] font-semibold uppercase tracking-[0.2em] text-[#635F59] hover:text-[#064EF5] transition-colors duration-200"
          >
            By CreatorsBlueprint
          </a>

          <h1 className="animate-hero-rise font-display text-[clamp(34px,9.4vw,42px)] font-extrabold tracking-[-0.036em] leading-[1.06] text-[#111111]">
            You dream it.
            <br />
            We build it<span className="text-[#064EF5]">.</span>
          </h1>

          <p
            className="animate-hero-rise max-w-[330px] sm:max-w-[390px] text-[14.5px] sm:text-[15.5px] leading-[1.48] text-[#3A3835]"
            style={{ animationDelay: "70ms" }}
          >
            Creative websites, apps and intelligent software built around your
            vision.
          </p>

          <div
            className="animate-hero-rise pt-0.5"
            style={{ animationDelay: "120ms" }}
          >
            {external ? (
              <a
                href={bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-6 h-[46px] text-[14.5px] font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors duration-200"
              >
                <span>{bookingConfig.ctaLabel}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            ) : (
              <Link
                href={bookingHref}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-6 h-[46px] text-[14.5px] font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors duration-200"
              >
                <span>{bookingConfig.ctaLabel}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>

          <MobileHeroComposition className="pt-1 sm:pt-2" />
        </div>

        <div className="mx-auto mt-3.5 sm:mt-4 flex w-full max-w-[460px] justify-center">
          <a
            href="#work"
            className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#3A3835] hover:text-[#111111] transition-colors duration-200 min-h-[38px] px-3"
          >
            <span>{bookingConfig.secondaryCtaLabel}</span>
            <ArrowDown
              className="w-3.5 h-3.5 text-[#064EF5] transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </section>

      {/* Desktop Editorial Hero (>= lg, unchanged) */}
      <section className="relative hidden lg:flex min-h-[calc(100svh-72px)] flex-col justify-between bg-[#F7F1E7]">
      <div className="mx-auto flex w-full max-w-[1320px] flex-1 items-center px-5 sm:px-8 lg:px-10 py-5 sm:py-7 lg:py-8">
        <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Editorial Copy & Immediate Actions */}
          <div className="lg:col-span-6 space-y-6 lg:space-y-7">
            <div className="animate-hero-rise inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#635F59]">
              <span>Creative technology studio</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#064EF5]">
                ·
              </span>
              <a
                href={siteConfig.parentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#111111] hover:text-[#064EF5] transition-colors duration-200 whitespace-nowrap"
              >
                By CreatorsBlueprint
              </a>
            </div>

            <h1 className="animate-hero-rise font-display text-[44px] sm:text-[62px] lg:text-[74px] font-extrabold tracking-[-0.038em] leading-[0.98] text-[#111111]">
              You dream it.
              <br />
              We build it<span className="text-[#064EF5]">.</span>
            </h1>

            <p
              className="animate-hero-rise max-w-[520px] text-base sm:text-[19px] leading-[1.6] text-[#3A3835]"
              style={{ animationDelay: "90ms" }}
            >
              We design and build websites, apps and intelligent software that
              look exceptional and deliver their purpose.
            </p>

            <div
              className="animate-hero-rise flex flex-wrap items-center gap-3.5 pt-1"
              style={{ animationDelay: "150ms" }}
            >
              {external ? (
                <a
                  href={bookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-[15px] font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors duration-200 min-h-[50px]"
                >
                  <span>{bookingConfig.ctaLabel}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <Link
                  href={bookingHref}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-[15px] font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors duration-200 min-h-[50px]"
                >
                  <span>{bookingConfig.ctaLabel}</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              )}

              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full border border-[#E2D5C4] bg-[#FAF6F0] px-7 py-3.5 text-[15px] font-semibold text-[#111111] hover:border-[#111111] transition-colors duration-200 min-h-[50px]"
              >
                <span>{bookingConfig.secondaryCtaLabel}</span>
                <ArrowDown
                  className="w-4 h-4 text-[#064EF5] transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Expressive Asymmetric Studio Composition */}
          <div className="lg:col-span-6">
            <HeroComposition />
          </div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <div className="mx-auto flex w-full max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-10 pb-6 pt-2">
        <a
          href="#work"
          className="group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#635F59] hover:text-[#111111] transition-colors duration-200"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E2D5C4] bg-[#FAF6F0] group-hover:border-[#111111] transition-colors duration-200">
            <ArrowDown
              className="w-3.5 h-3.5 text-[#064EF5] transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </span>
          <span>Scroll to explore</span>
        </a>

        <span className="hidden sm:inline-block text-xs font-medium text-[#635F59]">
          Beautiful by design · Intelligent by engineering · Purposeful by default
        </span>
      </div>
    </section>
    </>
  );
}
