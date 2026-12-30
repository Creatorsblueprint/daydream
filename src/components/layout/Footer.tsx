"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { DaydreamLogo } from "@/components/branding/DaydreamLogo";
import { siteConfig } from "@/config/site";
import { divisions } from "@/config/divisions";

export function Footer() {
  const pathname = usePathname() || "/";
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const isLabs = normalizedPath === "/labs";
  const isTech = normalizedPath === "/technologies";

  const accentHex = isLabs ? "#A78BFA" : isTech ? "#34D399" : "#60A5FA";
  const topGlow = isLabs
    ? "radial-gradient(65% 45% at 50% 0%, rgba(124, 92, 250, 0.22) 0%, rgba(7, 8, 14, 0) 75%)"
    : isTech
      ? "radial-gradient(65% 45% at 50% 0%, rgba(15, 157, 122, 0.2) 0%, rgba(7, 10, 18, 0) 75%)"
      : "radial-gradient(65% 45% at 50% 0%, rgba(6, 78, 245, 0.22) 0%, rgba(6, 9, 17, 0) 75%)";

  const surfaceBg = isLabs
    ? "bg-[#07080E]"
    : isTech
      ? "bg-[#070A12]"
      : "bg-[#060911]";

  const hoverAccent = isLabs
    ? "hover:text-[#C4B5FD]"
    : isTech
      ? "hover:text-[#34D399]"
      : "hover:text-[#60A5FA]";

  return (
    <footer
      data-track-section="footer"
      data-track-label="Footer"
      style={{ backgroundImage: topGlow }}
      className={`relative lg:sticky lg:bottom-0 lg:z-0 overflow-hidden border-t border-white/10 text-white ${surfaceBg}`}
    >
      {/* Subtle luminous hairline along the top reveal edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${accentHex}66 50%, transparent 100%)`,
        }}
      />

      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 pt-12 pb-6 lg:pt-16 lg:pb-6">
        <div className="grid grid-cols-1 gap-9 md:grid-cols-12 md:items-start">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <DaydreamLogo variant="endorsed" tone="light" size="md" />
            </Link>
            <p className="max-w-sm text-[14.5px] leading-relaxed text-white/70">
              {siteConfig.supportingStatement} A technology and innovation company
              operating across commercial engineering, original software, and
              emerging technology research.
            </p>
          </div>

          {/* Divisions */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
              Divisions
            </p>
            <ul className="space-y-2.5 text-[14.5px] font-medium">
              {divisions.map((div) => (
                <li key={div.id}>
                  <Link
                    href={div.href}
                    className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: div.accent }}
                    />
                    <span>{div.shortName}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
              Company
            </p>
            <ul className="space-y-2.5 text-[14.5px] font-medium text-white/80">
              <li>
                <Link href="/work" className={`${hoverAccent} transition-colors`}>
                  Our Work
                </Link>
              </li>
              <li>
                <Link href="/about" className={`${hoverAccent} transition-colors`}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className={`${hoverAccent} transition-colors`}>
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className={`${hoverAccent} text-white/60 transition-colors`}
                >
                  Capabilities
                </Link>
              </li>
            </ul>
          </div>

          {/* Ecosystem & Legal */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/45">
              Ecosystem &amp; Legal
            </p>
            <ul className="space-y-2.5 text-[14.5px] text-white/75">
              <li>
                <a
                  href={siteConfig.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 font-medium text-white ${hoverAccent} transition-colors`}
                >
                  <span>CreatorsBlueprint</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://cbstudio.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-white hover:text-[#34D399] transition-colors"
                >
                  <span>CB Studio</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              {siteConfig.instagramUrl && (
                <li>
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 ${hoverAccent} transition-colors`}
                  >
                    <span>@{siteConfig.instagramHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              )}
              <li className="flex flex-wrap gap-x-5 gap-y-1 pt-1 text-xs text-white/45">
                <a
                  href={siteConfig.legal.privacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
                <a
                  href={siteConfig.legal.termsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-9 flex flex-col gap-2 border-t border-white/10 pt-5 text-xs sm:flex-row sm:items-center sm:justify-between text-white/50">
          <p>
            © {new Date().getFullYear()} Daydream by CreatorsBlueprint. Dubai, UAE.
          </p>
          <p className="font-medium text-white/70">
            Beautiful by design. Intelligent by engineering. Purposeful by default.
          </p>
        </div>
      </div>

      {/* Oversized Cropped Brand Wordmark Anchoring the Curtain Reveal */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none mx-auto max-w-[1440px] px-2 sm:px-6 overflow-hidden pb-20 lg:pb-0"
      >
        <p className="font-display font-extrabold lowercase tracking-[-0.055em] leading-[0.78] text-center whitespace-nowrap text-[20vw] sm:text-[18.5vw] lg:text-[15.5vw] xl:text-[218px] translate-y-[12%] bg-gradient-to-b from-white/24 via-white/12 to-white/[0.02] bg-clip-text text-transparent">
          daydream
          <span style={{ color: accentHex }} className="opacity-70">
            .
          </span>
        </p>
      </div>
    </footer>
  );
}
