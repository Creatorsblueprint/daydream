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

  const surfaceStyle = isTech
    ? {
        backgroundColor: "#091314",
        backgroundImage:
          "radial-gradient(100% 90% at 85% 0%, rgba(15, 157, 122, 0.25) 0%, rgba(15, 157, 122, 0.08) 38%, rgba(9, 19, 20, 0) 75%)",
      }
    : isLabs
      ? {
          backgroundColor: "#0C0A18",
          backgroundImage:
            "radial-gradient(100% 90% at 85% 0%, rgba(124, 92, 250, 0.26) 0%, rgba(124, 92, 250, 0.08) 38%, rgba(12, 10, 24, 0) 75%)",
        }
      : {
          backgroundColor: "#0B1020",
          backgroundImage:
            "radial-gradient(100% 90% at 85% 0%, rgba(6, 78, 245, 0.28) 0%, rgba(37, 99, 235, 0.1) 38%, rgba(11, 16, 32, 0) 75%)",
        };

  const borderCls = isTech
    ? "border-[#0F9D7A]/40"
    : isLabs
      ? "border-[#7C5CFA]/40"
      : "border-[#1E3A8A]/45";

  const labelColor = isTech
    ? "text-[#34D399]"
    : isLabs
      ? "text-[#C4B5FD]"
      : "text-[#60A5FA]";

  const btnColor = isTech
    ? "bg-[#0F9D7A] hover:bg-[#0B7F62]"
    : isLabs
      ? "bg-[#7C5CFA] hover:bg-[#6B47F5]"
      : "bg-[#064EF5] hover:bg-[#2563EB]";

  const sectionBg = isLabs ? "bg-[#07080E]" : isTech ? "bg-[#070A12]" : "bg-[#060911]";

  return (
    <section
      data-track-section="final_cta"
      data-track-label="Final CTA"
      aria-labelledby="final-cta-heading"
      className={`relative overflow-hidden border-t border-white/10 py-12 sm:py-16 lg:py-24 ${sectionBg}`}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10">
        <div
          style={surfaceStyle}
          className={`relative overflow-hidden rounded-[24px] lg:rounded-[32px] border px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-20 text-white ${borderCls}`}
        >
          <div className="relative z-10 mx-auto max-w-2xl text-center space-y-5">
            <p
              className={`text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] ${labelColor}`}
            >
              Start a conversation
            </p>
            <h2
              id="final-cta-heading"
              className="font-display text-[32px] sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.035em] leading-[1.04] text-white"
            >
              What&apos;s your daydream?
            </h2>
            <p className="mx-auto max-w-lg text-[15px] sm:text-lg leading-relaxed text-white/75">
              Tell us what you&apos;re building across websites, apps, SaaS, or
              intelligent systems. We&apos;ll bring it to life.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/contact"
                className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-[15px] font-semibold text-white transition-colors min-h-[50px] ${btnColor}`}
              >
                <span>Start a Project</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <InstagramDmLink
                placement="final_cta"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-[15px] font-semibold text-white hover:border-white/40 transition-colors min-h-[50px]"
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
