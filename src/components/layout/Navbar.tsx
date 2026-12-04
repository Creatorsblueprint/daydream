"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { DaydreamLogo } from "@/components/branding/DaydreamLogo";
import { bookingConfig, getBookingHref, isExternalBookingConfigured } from "@/config/booking";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [pastHeroCta, setPastHeroCta] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const bookingHref = getBookingHref();
  const external = isExternalBookingConfigured();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setPastHeroCta(y > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-[#F7F1E7]/95 backdrop-blur-sm border-b border-[#E2D5C4]"
          : "bg-[#F7F1E7] border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 md:h-[72px] max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          aria-label="Daydream by CreatorsBlueprint — Home"
          className="inline-flex items-center rounded-md py-1"
        >
          <span className="inline-flex md:hidden">
            <DaydreamLogo variant="primary" size="sm" />
          </span>
          <span className="hidden md:inline-flex">
            <DaydreamLogo variant="primary" size="md" />
          </span>
        </Link>

        {/* Desktop navigation — strictly Work, Services, Book a meeting */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          <Link
            href="/#work"
            className="text-[15px] font-medium text-[#111111] hover:text-[#064EF5] transition-colors py-2"
          >
            Work
          </Link>
          <Link
            href="/#services"
            className="text-[15px] font-medium text-[#111111] hover:text-[#064EF5] transition-colors py-2"
          >
            Services
          </Link>
          {external ? (
            <a
              href={bookingHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-5 py-2.5 text-[14px] font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors"
            >
              <span>{bookingConfig.ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <Link
              href={bookingHref}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-5 py-2.5 text-[14px] font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors"
            >
              <span>{bookingConfig.ctaLabel}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </nav>

        {/* Mobile controls — hamburger only initially; compact Book appears once scrolled past hero CTA */}
        <div className="flex md:hidden items-center gap-2">
          {pastHeroCta &&
            (external ? (
              <a
                href={bookingHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3.5 py-2 text-[13px] font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors min-h-[40px]"
              >
                <span>Book</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href={bookingHref}
                className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3.5 py-2 text-[13px] font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors min-h-[40px]"
              >
                <span>Book</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            ))}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#E2D5C4] bg-[#FAF6F0] text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-[#E2D5C4] bg-[#F7F1E7] px-5 py-6"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            <Link
              href="/#work"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between py-3 px-2 text-lg font-display font-bold text-[#111111] border-b border-[#E2D5C4]"
            >
              <span>Work</span>
              <span className="text-xs font-sans font-medium uppercase tracking-widest text-[#635F59]">
                Case studies
              </span>
            </Link>
            <Link
              href="/work"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between py-3 px-2 text-lg font-display font-bold text-[#111111] border-b border-[#E2D5C4]"
            >
              <span>All projects</span>
              <span className="text-xs font-sans font-medium uppercase tracking-widest text-[#635F59]">
                Archive
              </span>
            </Link>
            <Link
              href="/#services"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between py-3 px-2 text-lg font-display font-bold text-[#111111] border-b border-[#E2D5C4]"
            >
              <span>Services</span>
              <span className="text-xs font-sans font-medium uppercase tracking-widest text-[#635F59]">
                What we build
              </span>
            </Link>
            <div className="pt-4">
              {external ? (
                <a
                  href={bookingHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-[15px] font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors min-h-[48px]"
                >
                  <span>{bookingConfig.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={bookingHref}
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-[15px] font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors min-h-[48px]"
                >
                  <span>{bookingConfig.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
