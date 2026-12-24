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
  const headerSurface = isLabs
    ? scrolled
      ? "bg-[#07080E]/92 backdrop-blur-md border-b border-white/10"
      : "bg-[#07080E] border-b border-white/5"
    : isTech
      ? scrolled
        ? "bg-[#070A12]/92 backdrop-blur-md border-b border-white/10"
        : "bg-[#070A12] border-b border-white/5"
      : scrolled
        ? "bg-[#060911]/92 backdrop-blur-md border-b border-white/10"
        : "bg-[#060911] border-b border-white/5";

  const drawerSurface = isLabs
    ? "bg-[#07080E]"
    : isTech
      ? "bg-[#070A12]"
      : "bg-[#060911]";

  const ctaColor = isLabs
    ? "bg-[#7C5CFA] hover:bg-[#6B47F5]"
    : isTech
      ? "bg-[#0F9D7A] hover:bg-[#0B7F62]"
      : "bg-[#064EF5] hover:bg-[#2563EB]";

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
      className={`sticky top-0 z-50 w-full text-white transition-colors duration-300 ${headerSurface}`}
    >
      <div className="mx-auto flex h-16 md:h-[72px] max-w-[1320px] items-center justify-between px-4 sm:px-8 lg:px-10 gap-4">
        <Link
          href="/"
          aria-label="Daydream by CreatorsBlueprint Home"
          className="inline-flex items-center rounded-md py-1 shrink-0"
        >
          <span className="inline-flex md:hidden">
            <DaydreamLogo variant="primary" tone="light" size="sm" />
          </span>
          <span className="hidden md:inline-flex">
            <DaydreamLogo variant="primary" tone="light" size="md" />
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
                    ? item.accent === "#111111"
                      ? "#FFFFFF"
                      : item.accent
                    : "transparent",
                }}
                className={`border-b-2 py-1 text-[14px] transition-colors duration-200 ${
                  active
                    ? "text-white font-semibold"
                    : "text-white/75 hover:text-white font-medium"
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
            className={`group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-200 ${ctaColor}`}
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
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-[12.5px] font-semibold text-white transition-colors min-h-[40px] ${ctaColor}`}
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
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 bg-white/10 text-white transition-colors cursor-pointer hover:border-white/40"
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
          className={`lg:hidden border-t border-white/10 px-5 py-5 text-white ${drawerSurface}`}
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between py-3 px-2 text-[17px] font-display font-bold border-b border-white/10 text-white min-h-[48px]"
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
                    <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.16em] text-white/60">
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
                className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold text-white transition-colors min-h-[48px] ${ctaColor}`}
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
