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
  const isAbout = normalizedPath === "/about";
  const isDark = isLabs || isTech || isAbout;

  const hoverAccent = isDark
    ? isLabs
      ? "hover:text-[#C4B5FD]"
      : isTech
        ? "hover:text-[#34D399]"
        : "hover:text-[#60A5FA]"
    : isLabs
      ? "hover:text-[#7C5CFA]"
      : isTech
        ? "hover:text-[#0F9D7A]"
        : "hover:text-[#064EF5]";

  const footerBg = isDark
    ? isLabs
      ? "border-white/10 bg-[#07080E] text-white"
      : isTech
        ? "border-white/10 bg-[#070A12] text-white"
        : "border-white/10 bg-[#060911] text-white"
    : "border-[#E2D5C4] bg-[#F7F1E7] text-[#111111]";

  return (
    <footer
      data-track-section="footer"
      data-track-label="Footer"
      className={`border-t transition-colors duration-300 ${footerBg}`}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-10 py-11 lg:py-16">
        <div className="grid grid-cols-1 gap-9 md:grid-cols-12 md:items-start">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <DaydreamLogo
                variant="endorsed"
                tone={isDark ? "light" : "dark"}
                size="md"
              />
            </Link>
            <p
              className={`max-w-sm text-[14.5px] leading-relaxed ${
                isDark ? "text-white/70" : "text-[#3A3835]"
              }`}
            >
              {siteConfig.supportingStatement} A technology and innovation company
              operating across commercial engineering, proprietary software, and
              emerging technology research.
            </p>
            <p
              className={`text-[12px] font-semibold tracking-[0.04em] ${
                isDark ? "text-white/50" : "text-[#635F59]"
              }`}
            >
              {siteConfig.divisionMotto}
            </p>
          </div>

          {/* Divisions */}
          <div className="md:col-span-2 space-y-3">
            <p
              className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                isDark ? "text-white/50" : "text-[#635F59]"
              }`}
            >
              Divisions
            </p>
            <ul className="space-y-2.5 text-[14.5px] font-medium">
              {divisions.map((div) => (
                <li key={div.id}>
                  <Link
                    href={div.href}
                    className={`inline-flex items-center gap-2 transition-colors ${
                      isDark
                        ? "text-white/80 hover:text-white"
                        : "hover:text-[#111111]"
                    }`}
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
            <p
              className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                isDark ? "text-white/50" : "text-[#635F59]"
              }`}
            >
              Company
            </p>
            <ul className="space-y-2.5 text-[14.5px] font-medium">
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
                  className={`${hoverAccent} transition-colors ${
                    isDark ? "text-white/60" : "text-[#635F59]"
                  }`}
                >
                  Capabilities
                </Link>
              </li>
            </ul>
          </div>

          {/* Ecosystem & Legal */}
          <div className="md:col-span-3 space-y-3">
            <p
              className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                isDark ? "text-white/50" : "text-[#635F59]"
              }`}
            >
              Ecosystem &amp; Legal
            </p>
            <ul
              className={`space-y-2.5 text-[14.5px] ${
                isDark ? "text-white/75" : "text-[#3A3835]"
              }`}
            >
              <li>
                <a
                  href={siteConfig.parentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 font-medium transition-colors ${
                    isDark ? "text-white" : "text-[#111111]"
                  } ${hoverAccent}`}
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
                  className={`inline-flex items-center gap-1 font-medium transition-colors ${
                    isDark ? "text-white" : "text-[#111111]"
                  } hover:text-[#34D399]`}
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
              <li
                className={`flex flex-wrap gap-x-5 gap-y-1 pt-1 text-xs ${
                  isDark ? "text-white/50" : "text-[#635F59]"
                }`}
              >
                <a
                  href={siteConfig.legal.privacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors ${
                    isDark ? "hover:text-white" : "hover:text-[#111111]"
                  }`}
                >
                  Privacy Policy
                </a>
                <a
                  href={siteConfig.legal.termsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`transition-colors ${
                    isDark ? "hover:text-white" : "hover:text-[#111111]"
                  }`}
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className={`mt-10 flex flex-col gap-2.5 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between ${
            isDark
              ? "border-white/10 text-white/50"
              : "border-[#E2D5C4] text-[#635F59]"
          }`}
        >
          <p>
            © {new Date().getFullYear()} Daydream by CreatorsBlueprint. Dubai, UAE.
          </p>
          <p className={`font-medium ${isDark ? "text-white/75" : "text-[#3A3835]"}`}>
            Beautiful by design. Intelligent by engineering. Purposeful by default.
          </p>
        </div>
      </div>
    </footer>
  );
}
