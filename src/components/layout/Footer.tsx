import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DaydreamLogo } from "@/components/branding/DaydreamLogo";
import { siteConfig } from "@/config/site";
import { bookingConfig, getBookingHref, isExternalBookingConfigured } from "@/config/booking";

export function Footer() {
  const bookingHref = getBookingHref();
  const external = isExternalBookingConfigured();

  return (
    <footer className="border-t border-[#E2D5C4] bg-[#F7F1E7] text-[#111111]">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <DaydreamLogo variant="endorsed" size="md" />
            </Link>
            <p className="max-w-sm text-[15px] leading-relaxed text-[#3A3835]">
              {siteConfig.tagline} Creative technology studio building websites,
              apps, custom software, AI workflows, and digital growth systems.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#635F59]">
              Navigation
            </p>
            <ul className="space-y-2.5 text-[15px] font-medium">
              <li>
                <Link href="/#work" className="hover:text-[#064EF5] transition-colors">
                  Selected work
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-[#064EF5] transition-colors">
                  All case studies
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-[#064EF5] transition-colors">
                  What we build
                </Link>
              </li>
              <li>
                {external ? (
                  <a
                    href={bookingHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#064EF5] transition-colors"
                  >
                    <span>{bookingConfig.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    href={bookingHref}
                    className="inline-flex items-center gap-1 hover:text-[#064EF5] transition-colors"
                  >
                    <span>{bookingConfig.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                )}
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#635F59]">
              Studio & Legal
            </p>
            <ul className="space-y-2.5 text-[15px] text-[#3A3835]">
              <li>
                <a
                  href={siteConfig.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#111111] hover:text-[#064EF5] transition-colors"
                >
                  <span>CreatorsBlueprint</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              {siteConfig.contactEmail && (
                <li>
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="hover:text-[#064EF5] transition-colors"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </li>
              )}
              {siteConfig.instagramUrl && (
                <li>
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#064EF5] transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              )}
              <li className="flex flex-wrap gap-x-5 gap-y-1 pt-1 text-sm text-[#635F59]">
                <a
                  href={siteConfig.legal.privacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#111111] transition-colors"
                >
                  Privacy Policy
                </a>
                <a
                  href={siteConfig.legal.termsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#111111] transition-colors"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E2D5C4] pt-6 text-xs text-[#635F59] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Daydream by CreatorsBlueprint. All
            rights reserved.
          </p>
          <p className="font-medium text-[#3A3835]">
            Beautiful by design. Intelligent by engineering. Purposeful by default.
          </p>
        </div>
      </div>
    </footer>
  );
}
