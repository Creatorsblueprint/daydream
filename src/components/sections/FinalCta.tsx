"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { bookingConfig } from "@/config/booking";
import { InstagramDmLink } from "@/components/interactive/InstagramDmLink";

export function FinalCta() {
  const pathname = usePathname() || "/";
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const isTech = normalizedPath === "/technologies";
  const isLabs = normalizedPath === "/labs";
  const isAbout = normalizedPath === "/about";
  const isDark = isTech || isLabs || isAbout;

  if (isDark) {
    const darkBg = isTech
      ? "bg-[#070A12]"
      : isLabs
        ? "bg-[#07080E]"
        : "bg-[#060911]";

    const cardSurface = isTech
      ? {
          backgroundColor: "#091314",
          backgroundImage:
            "radial-gradient(90% 85% at 88% 0%, rgba(15, 157, 122, 0.24) 0%, rgba(15, 157, 122, 0.08) 44%, rgba(9, 19, 20, 0) 78%)",
        }
      : isLabs
        ? {
            backgroundColor: "#0C0A18",
            backgroundImage:
              "radial-gradient(90% 85% at 88% 0%, rgba(124, 92, 250, 0.24) 0%, rgba(124, 92, 250, 0.08) 44%, rgba(12, 10, 24, 0) 78%)",
          }
        : {
            backgroundColor: "#0B1020",
            backgroundImage:
              "radial-gradient(90% 85% at 88% 0%, rgba(6, 78, 245, 0.24) 0%, rgba(6, 78, 245, 0.08) 44%, rgba(11, 16, 32, 0) 78%)",
          };

    const borderCls = isTech
      ? "border-[#34D399]/25"
      : isLabs
        ? "border-[#7C5CFA]/25"
        : "border-white/14";

    const labelColor = isTech
      ? "text-[#34D399]"
      : isLabs
        ? "text-[#C4B5FD]"
        : "text-[#60A5FA]";

    const btnColor = isTech
      ? "bg-[#0F9D7A] hover:bg-[#34D399] hover:text-[#070A12] text-white"
      : isLabs
        ? "bg-[#7C5CFA] hover:bg-[#6B47F5] text-white"
        : "bg-[#064EF5] hover:bg-[#2563EB] text-white";

    return (
      <section
        data-track-section="final_cta"
        data-track-label="Final CTA"
        aria-labelledby="final-cta-heading"
        className={`relative overflow-hidden border-t border-white/10 ${darkBg} py-12 sm:py-16 lg:py-24`}
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
          <div
            style={cardSurface}
            className={`relative overflow-hidden rounded-[24px] lg:rounded-[32px] border px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-20 text-white shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)] ${borderCls}`}
          >
            <div className="relative z-10 mx-auto max-w-2xl text-center space-y-5">
              <p
                className={`text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] ${labelColor}`}
              >
                Start a conversation
              </p>
              <h2
                id="final-cta-heading"
                className="font-display text-[32px] sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] leading-[1.04] text-white"
              >
                What&apos;s your daydream?
              </h2>
              <p className="mx-auto max-w-lg text-[15px] sm:text-lg leading-relaxed text-[#B6BAC2]">
                Tell us what you&apos;re building across websites, apps, SaaS, or
                intelligent systems. We&apos;ll bring it to life.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/contact"
                  className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-[15px] font-semibold transition-colors min-h-[50px] ${btnColor}`}
                >
                  <span>Start a Project</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <InstagramDmLink
                  placement="final_cta"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/18 bg-white/[0.04] px-7 py-3.5 text-[15px] font-semibold text-white hover:border-white/35 hover:bg-white/[0.08] transition-colors min-h-[50px]"
                >
                  <span>{bookingConfig.ctaLabel}</span>
                  <ArrowUpRight className={`w-4 h-4 ${labelColor}`} aria-hidden="true" />
                </InstagramDmLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const surfaceStyle = {
    backgroundColor: "#FFFFFF",
    backgroundImage:
      "radial-gradient(90% 85% at 88% 0%, rgba(6, 78, 245, 0.12) 0%, rgba(6, 78, 245, 0.04) 42%, rgba(255, 255, 255, 0) 76%)",
  };

  return (
    <section
      data-track-section="final_cta"
      data-track-label="Final CTA"
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden border-t border-[#E2D5C4] bg-[#FAF6F0] py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div
          style={surfaceStyle}
          className="relative overflow-hidden rounded-[24px] lg:rounded-[32px] border border-[#E2D5C4] px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-20 text-[#111111] shadow-[0_20px_50px_-30px_rgba(17,17,17,0.14)]"
        >
          <div className="relative z-10 mx-auto max-w-2xl text-center space-y-5">
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#064EF5]">
              Start a conversation
            </p>
            <h2
              id="final-cta-heading"
              className="font-display text-[32px] sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] leading-[1.04] text-[#111111]"
            >
              What&apos;s your daydream?
            </h2>
            <p className="mx-auto max-w-lg text-[15px] sm:text-lg leading-relaxed text-[#3A3835]">
              Tell us what you&apos;re building across websites, apps, SaaS, or
              intelligent systems. We&apos;ll bring it to life.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-[15px] font-semibold text-white transition-colors min-h-[50px] bg-[#111111] hover:bg-[#064EF5]"
              >
                <span>Start a Project</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <InstagramDmLink
                placement="final_cta"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#E2D5C4] bg-[#FAF6F0] px-7 py-3.5 text-[15px] font-semibold text-[#111111] hover:border-[#111111]/40 hover:bg-[#FFFFFF] transition-colors min-h-[50px]"
              >
                <span>{bookingConfig.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 text-[#064EF5]" aria-hidden="true" />
              </InstagramDmLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
