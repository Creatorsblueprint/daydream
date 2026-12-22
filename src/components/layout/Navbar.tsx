"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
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
  const [menuOpen, setMenuOpen] = useState(false);

  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const isLabs = normalizedPath === "/labs";
  const isTech = normalizedPath === "/technologies";
  const isDarkPage = isLabs || isTech;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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

  const isActive = (href: string) => {
    if (href === "/") return normalizedPath === "/";
    return normalizedPath === href || normalizedPath.startsWith(`${href}/`);
  };

  return (
    <header
      data-track-section="navbar"
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        isDarkPage
          ? scrolled
            ? `${isTech ? "bg-[#070A12]/92" : "bg-[#07080E]/92"} backdrop-blur-md border-b border-white/10 text-white`
            : `${isTech ? "bg-[#070A12]" : "bg-[#07080E]"} border-b border-white/5 text-white`
          : scrolled
            ? "bg-[#F7F1E7]/95 backdrop-blur-md border-b border-[#E2D5C4] text-[#111111]"
            : "bg-[#F7F1E7] border-b border-transparent text-[#111111]"
      }`}
    >
      <div className="mx-auto flex h-16 md:h-[72px] max-w-[1320px] items-center justify-between px-4 sm:px-8 lg:px-10 gap-4">
        <Link
          href="/"
          aria-label="Daydream by CreatorsBlueprint Home"
          className="inline-flex items-center rounded-md py-1 shrink-0"
        >
          <span className="inline-flex md:hidden">
            <DaydreamLogo variant="primary" tone={isDarkPage ? "light" : "dark"} size="sm" />
          </span>
          <span className="hidden md:inline-flex">
            <DaydreamLogo variant="primary" tone={isDarkPage ? "light" : "dark"} size="md" />
          </span>
        </Link>

        {/* Desktop Primary Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                style={{
                  borderBottomColor: active
                    ? isDarkPage && item.accent === "#111111"
                      ? "#FFFFFF"
                      : item.accent
                    : "transparent",
                }}
                className={`border-b-2 py-1 text-[14px] transition-colors duration-200 ${
                  isDarkPage
                    ? active
                      ? "text-white font-semibold"
                      : "text-white/75 hover:text-white font-medium"
                    : active
                      ? "text-[#111111] font-semibold"
                      : "text-[#3A3835] hover:text-[#111111] font-medium"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center shrink-0">
          <Link
            href="/contact"
            className={`group inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13.5px] font-semibold transition-colors duration-200 ${
              isLabs
                ? "bg-[#7C5CFA] text-white hover:bg-[#6B47F5]"
                : isTech
                  ? "bg-[#0F9D7A] text-white hover:bg-[#0B7F62]"
                  : "bg-[#111111] text-white hover:bg-[#064EF5]"
            }`}
          >
            <span>Start a Project</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Mobile & Tablet Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            href="/contact"
            className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-colors min-h-[40px] ${
              isLabs
                ? "bg-[#7C5CFA] text-white"
                : isTech
                  ? "bg-[#0F9D7A] text-white"
                  : "bg-[#111111] text-white hover:bg-[#064EF5]"
            }`}
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            data-track-action="mobile_menu_toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`inline-flex items-center justify-center w-11 h-11 rounded-full border transition-colors cursor-pointer ${
              isDarkPage
                ? "border-white/20 bg-white/10 text-white"
                : "border-[#E2D5C4] bg-[#FAF6F0] text-[#111111] hover:border-[#111111]"
            }`}
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className={`lg:hidden border-t px-5 py-5 ${
            isDarkPage
              ? `border-white/10 ${isTech ? "bg-[#070A12]" : "bg-[#07080E]"} text-white`
              : "border-[#E2D5C4] bg-[#F7F1E7] text-[#111111]"
          }`}
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between py-3 px-2 text-[17px] font-display font-bold border-b min-h-[48px] ${
                    isDarkPage
                      ? "border-white/10 text-white"
                      : "border-[#E2D5C4] text-[#111111]"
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
                  {active && (
                    <span
                      className={`text-[11px] font-sans font-semibold uppercase tracking-[0.16em] ${
                        isDarkPage ? "text-white/60" : "text-[#635F59]"
                      }`}
                    >
                      Active
                    </span>
                  )}
                </Link>
              );
            })}
            <div className="pt-4">
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#064EF5] transition-colors min-h-[48px]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
