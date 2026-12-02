import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { bookingConfig, getBookingHref, isExternalBookingConfigured } from "@/config/booking";
import { DoubleDMark } from "@/components/branding/DaydreamLogo";

export function FinalCta() {
  const bookingHref = getBookingHref();
  const external = isExternalBookingConfigured();

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-16 lg:py-24"
    >
      <div className="relative overflow-hidden rounded-3xl bg-[#111111] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-[#F7F1E7]">
        {/* Architectural Daydream geometric accent */}
        <svg
          viewBox="0 0 220 220"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-10 w-56 h-56 sm:w-72 sm:h-72 opacity-95"
        >
          <path d="M220 220H60C60 131.634 131.634 60 220 60V220Z" fill="#064EF5" />
          <path
            d="M220 220H140C140 175.817 175.817 140 220 140V220Z"
            fill="#1D1D1D"
          />
        </svg>

        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#B8B0A6]">
            <DoubleDMark size={24} strokeColor="#F7F1E7" />
            <span>Start a conversation</span>
          </div>

          <h2
            id="final-cta-heading"
            className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.05] text-[#FFFFFF]"
          >
            What&apos;s your daydream?
          </h2>

          <p className="max-w-lg text-base sm:text-lg leading-relaxed text-[#D8D0C5]">
            Tell us what you have in mind. We&apos;ll help you bring it to
            life—from brand and product design to engineering and launch.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            {external ? (
              <a
                href={bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#064EF5] px-7 py-3.5 text-[15px] font-semibold text-[#FFFFFF] hover:bg-[#043ED1] transition-colors min-h-[48px]"
              >
                <span>{bookingConfig.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href={bookingHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#064EF5] px-7 py-3.5 text-[15px] font-semibold text-[#FFFFFF] hover:bg-[#043ED1] transition-colors min-h-[48px]"
              >
                <span>{bookingConfig.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}

            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-[#3A3835] px-6 py-3.5 text-[15px] font-semibold text-[#F7F1E7] hover:border-[#F7F1E7] transition-colors min-h-[48px]"
            >
              <span>Browse all projects</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
