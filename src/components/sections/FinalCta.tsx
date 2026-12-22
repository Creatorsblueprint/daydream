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

  return (
    <section
      data-track-section="final_cta"
      data-track-label="Final CTA"
      aria-labelledby="final-cta-heading"
      className={`relative overflow-hidden border-t py-12 sm:py-16 lg:py-24 ${
        isTech
          ? "border-white/10 bg-[#070A12]"
          : "border-[#E2D5C4] bg-[#F7F1E7]"
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div
          style={
            isTech
              ? {
                  backgroundColor: "#0B1020",
                  backgroundImage:
                    "radial-gradient(100% 90% at 85% 0%, rgba(29, 78, 216, 0.25) 0%, rgba(29, 78, 216, 0.08) 38%, rgba(11, 16, 32, 0) 75%)",
                }
              : undefined
          }
          className={`relative overflow-hidden rounded-[24px] lg:rounded-[32px] border px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-20 ${
            isTech
              ? "border-[#1E3A8A]/45 text-white"
              : "border-[#E2D5C4] bg-[#FFFFFF]"
          }`}
        >
          <div className="relative z-10 mx-auto max-w-2xl text-center space-y-5">
            <p
              className={`text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] ${
                isTech ? "text-[#34D399]" : "text-[#064EF5]"
              }`}
            >
              Start a conversation
            </p>
            <h2
              id="final-cta-heading"
              className={`font-display text-[32px] sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] leading-[1.04] ${
                isTech ? "text-white" : "text-[#111111]"
              }`}
            >
              What&apos;s your daydream?
            </h2>
            <p
              className={`mx-auto max-w-lg text-[15px] sm:text-lg leading-relaxed ${
                isTech ? "text-white/75" : "text-[#3A3835]"
              }`}
            >
              Tell us what you&apos;re building across websites, apps, SaaS, or
              intelligent systems. We&apos;ll bring it to life.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/contact"
                className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-[15px] font-semibold text-white transition-colors min-h-[50px] ${
                  isTech
                    ? "bg-[#0F9D7A] hover:bg-[#0B7F62]"
                    : "bg-[#111111] hover:bg-[#064EF5]"
                }`}
              >
                <span>Start a Project</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <InstagramDmLink
                placement="final_cta"
                className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border px-7 py-3.5 text-[15px] font-semibold transition-colors min-h-[50px] ${
                  isTech
                    ? "border-white/20 bg-white/5 text-white hover:border-white/40"
                    : "border-[#E2D5C4] bg-[#FAF6F0] text-[#111111] hover:border-[#111111]"
                }`}
              >
                <span>{bookingConfig.ctaLabel}</span>
                <ArrowUpRight
                  className={`w-4 h-4 ${isTech ? "text-[#34D399]" : "text-[#064EF5]"}`}
                  aria-hidden="true"
                />
              </InstagramDmLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
