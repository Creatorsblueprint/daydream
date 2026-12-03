import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  bookingConfig,
  getBookingHref,
  isExternalBookingConfigured,
} from "@/config/booking";
import { DoubleDMark } from "@/components/branding/DaydreamLogo";

export function FinalCta() {
  const bookingHref = getBookingHref();
  const external = isExternalBookingConfigured();

  return (
    <section
      aria-labelledby="final-cta-heading"
      className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-16 lg:py-24"
    >
      <div className="relative overflow-hidden rounded-[32px] bg-[#111111] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-[#F7F1E7]">
        {/* Handcrafted Daydream geometric brand elements */}
        <svg
          viewBox="0 0 360 280"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 -bottom-8 w-64 h-52 sm:w-[340px] sm:h-[260px] opacity-95"
        >
          {/* Blueprint Spark */}
          <path
            d="M276 28C277.6 41 284 47.4 297 49C284 50.6 277.6 57 276 70C274.4 57 268 50.6 255 49C268 47.4 274.4 41 276 28Z"
            fill="#064EF5"
          />
          {/* Warm outline block */}
          <rect
            x="84"
            y="88"
            width="110"
            height="110"
            rx="22"
            stroke="#2A2824"
            strokeWidth="2.5"
          />
          {/* Interlocking Blueprint & Dark Quarter-Arches */}
          <path
            d="M240 280H92C92 198.262 158.262 132 240 132V280Z"
            fill="#064EF5"
          />
          <path
            d="M360 280H216C216 200.471 280.471 136 360 136V280Z"
            fill="#1E1D1B"
          />
          <path
            d="M286 198H220C220 161.549 249.549 132 286 132V198Z"
            fill="#F7F1E7"
          />
        </svg>

        <div className="relative z-10 max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#B8B0A6]">
            <DoubleDMark size={24} strokeColor="#F7F1E7" />
            <span>Start a conversation</span>
          </div>

          <h2
            id="final-cta-heading"
            className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.03em] leading-[1.03] text-[#FFFFFF]"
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
                className="group inline-flex items-center gap-2 rounded-full bg-[#064EF5] px-7 py-3.5 text-[15px] font-semibold text-[#FFFFFF] hover:bg-[#043ED1] transition-colors duration-200 min-h-[50px]"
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
                className="group inline-flex items-center gap-2 rounded-full bg-[#064EF5] px-7 py-3.5 text-[15px] font-semibold text-[#FFFFFF] hover:bg-[#043ED1] transition-colors duration-200 min-h-[50px]"
              >
                <span>{bookingConfig.ctaLabel}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            )}

            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-full border border-[#3A3835] px-6 py-3.5 text-[15px] font-semibold text-[#F7F1E7] hover:border-[#F7F1E7] transition-colors duration-200 min-h-[50px]"
            >
              <span>Explore our work</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
