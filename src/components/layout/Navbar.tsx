"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Plus, X } from "lucide-react";
import { DaydreamLogo } from "@/components/branding/DaydreamLogo";

const NAV_LINKS = [
  { href: "/", label: "Home", accent: "#111111" },
  { href: "/studio", label: "Studio", accent: "#064EF5" },
  { href: "/technologies", label: "Technologies", accent: "#0F9D7A" },
  { href: "/labs", label: "Labs", accent: "#7C5CFA" },
  { href: "/work", label: "Our Work", accent: "#111111" },
  { href: "/about", label: "About", accent: "#111111" },
  { href: "/contact", label: "Contact", accent: "#111111" },
] as const;

export function Navbar() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const isHome = normalizedPath === "/";
  const isLabs = normalizedPath === "/labs";
  const isTech = normalizedPath === "/technologies";
  const isAbout = normalizedPath === "/about";
  const isDarkPage = isLabs || isTech || isAbout;

  // Dark chrome while over dark Obsidian hero or on dark division/about pages; light Warm Cream elsewhere
  const overDarkHero = (isHome && !pastHero) || isDarkPage;

  const currentNavItem =
    NAV_LINKS.find((item) =>
      item.href === "/"
        ? normalizedPath === "/"
        : normalizedPath === item.href || normalizedPath.startsWith(`${item.href}/`)
    ) ?? NAV_LINKS[0];

  const ctaColor = isLabs
    ? "bg-[#7C5CFA] hover:bg-[#6B47F5] text-white"
    : isTech
      ? "bg-[#0F9D7A] hover:bg-[#0B7F62] text-white"
      : overDarkHero
        ? "bg-[#064EF5] hover:bg-[#2563EB] text-white"
        : "bg-[#111111] hover:bg-[#064EF5] text-white";

  const pillSurface = isLabs
    ? "bg-[#0D0E1B]/82 border-[#7C5CFA]/35 shadow-[0_16px_40px_-14px_rgba(7,8,14,0.75),0_0_24px_-8px_rgba(124,92,250,0.42)]"
    : isTech
      ? "bg-[#0A1120]/82 border-[#34D399]/30 shadow-[0_16px_40px_-14px_rgba(7,10,18,0.75),0_0_24px_-8px_rgba(15,157,122,0.38)]"
      : overDarkHero
        ? "bg-[#0A1022]/82 border-white/15 shadow-[0_16px_40px_-14px_rgba(6,9,17,0.78),0_0_24px_-8px_rgba(6,78,245,0.38)]"
        : "bg-[#FAF6F0]/86 border-[#D8C9B5] shadow-[0_14px_34px_-14px_rgba(17,17,17,0.16)]";

  useEffect(() => {
    let rafId = 0;
    const syncScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setScrolled((prev) => (prev !== (y > 24) ? y > 24 : prev));
      const threshold = Math.max(360, window.innerHeight * 0.72);
      setPastHero((prev) => (prev !== (y > threshold) ? y > threshold : prev));
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(syncScroll);
    };
    syncScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return normalizedPath === "/";
    return normalizedPath === href || normalizedPath.startsWith(`${href}/`);
  };

  return (
    <>
      {/* ================================================================
          FIXED OVERLAY HEADER: Zero beige bleed + GPU-smooth detach into floating pill
          ================================================================ */}
      <header
        data-track-section="navbar"
        className="fixed top-0 inset-x-0 z-50 pointer-events-none px-3 sm:px-6 lg:px-8 pt-2 sm:pt-2.5"
      >
        <div
          className={`pointer-events-auto relative mx-auto flex h-[56px] items-center justify-between gap-4 rounded-full px-4 sm:px-5 will-change-transform transition-[max-width,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? "max-w-[960px] translate-y-1.5"
              : "max-w-[1320px] translate-y-0"
          } ${overDarkHero ? "text-white" : "text-[#111111]"}`}
        >
          {/* Dedicated GPU-composited glass pill backdrop (fades cleanly via opacity only — zero backdrop-filter stutter) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-full border backdrop-blur-md transition-[opacity,background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${pillSurface} ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
          />

          <Link
            href="/"
            aria-label="Daydream by CreatorsBlueprint Home"
            className="relative z-10 inline-flex items-center rounded-md py-1 shrink-0"
          >
            <DaydreamLogo
              variant="primary"
              tone={overDarkHero ? "light" : "dark"}
              size="sm"
            />
          </Link>

          {/* Desktop Primary Navigation (constant sizing -> zero reflow jank during detach) */}
          <nav
            aria-label="Primary"
            className="relative z-10 hidden lg:flex items-center gap-1.5"
          >
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3 py-1.5 text-[13.5px] transition-colors duration-200 ${
                    overDarkHero
                      ? active
                        ? "bg-white/14 text-white font-semibold"
                        : "text-white/75 hover:text-white hover:bg-white/[0.06] font-medium"
                      : active
                        ? "bg-[#111111] text-white font-semibold"
                        : "text-[#3A3835] hover:text-[#111111] hover:bg-[#111111]/[0.06] font-medium"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="relative z-10 hidden lg:flex items-center shrink-0">
            <Link
              href="/contact"
              className={`group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold transition-colors duration-200 ${ctaColor}`}
            >
              <span>Start a Project</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Mobile & Tablet Top Controls */}
          <div className="relative z-10 flex lg:hidden items-center gap-2">
            <Link
              href="/contact"
              className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-colors min-h-[38px] ${ctaColor}`}
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              data-track-action="mobile_menu_toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-sheet"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors cursor-pointer ${
                overDarkHero
                  ? "border-white/20 bg-white/10 text-white hover:border-white/40"
                  : "border-[#E2D5C4] bg-[#FFFFFF] text-[#111111] hover:border-[#111111]/35"
              }`}
            >
              {menuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================
          MOBILE MORPHING FLOATING BOTTOM PILL & EXPANDING SHEET (< lg)
          ================================================================ */}
      {menuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-50 bg-[#060911]/55 backdrop-blur-sm lg:hidden"
        />
      )}

      <div
        className={`fixed left-1/2 bottom-4 z-[60] w-[calc(100vw-28px)] max-w-[360px] -translate-x-1/2 lg:hidden will-change-transform transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled || menuOpen
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-16 opacity-0 pointer-events-none"
        }`}
      >
        <div
          id="mobile-nav-sheet"
          className={`overflow-hidden rounded-[26px] border backdrop-blur-2xl transition-colors duration-200 ${
            overDarkHero
              ? "border-white/15 bg-[#0A1020]/94 text-white shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
              : "border-[#D8C9B5] bg-[#FAF6F0]/95 text-[#111111] shadow-[0_24px_60px_rgba(17,17,17,0.22)]"
          }`}
        >
          {menuOpen && (
            <nav
              aria-label="Mobile navigation"
              className="px-4 pt-4 pb-2 space-y-1"
            >
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-[15.5px] font-display font-bold transition-colors ${
                      overDarkHero
                        ? active
                          ? "bg-white/14 text-white"
                          : "text-white/80 hover:bg-white/[0.06]"
                        : active
                          ? "bg-[#111111] text-white"
                          : "text-[#111111] hover:bg-[#111111]/[0.06]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      {item.accent !== "#111111" && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: item.accent }}
                        />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 opacity-55" aria-hidden="true" />
                  </Link>
                );
              })}
              <div className="pt-2 pb-1">
                <Link
                  href="/contact"
                  onClick={() => setMenuOpen(false)}
                  className={`flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold ${ctaColor}`}
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          )}

          {/* Compact Büro-inspired Morphing Trigger Pill */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-sheet"
            className="flex w-full items-center justify-between gap-3 px-4 py-3 cursor-pointer"
          >
            <span className="text-[12.5px] font-semibold opacity-75">
              {menuOpen ? "Close menu" : "Menu"}
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 text-[12px] font-display font-bold ${
                  overDarkHero
                    ? "bg-white text-[#060911]"
                    : "bg-[#111111] text-white"
                }`}
              >
                {currentNavItem.label}
              </span>
              <span
                aria-hidden="true"
                className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition-transform duration-300 ${
                  overDarkHero
                    ? "border-white/20 text-white"
                    : "border-[#111111]/20 text-[#111111]"
                } ${menuOpen ? "rotate-45" : ""}`}
              >
                <Plus className="h-3.5 w-3.5" />
              </span>
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
