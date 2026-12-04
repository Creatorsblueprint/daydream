"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Smartphone,
  BookOpen,
  CalendarClock,
  Mail,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { LaptopMockup, PhoneMockup } from "@/components/ui/DeviceMockups";

type StudioTab = "minisites" | "products" | "bookings" | "email";

const MINISITE_STYLES = [
  {
    id: "hajira",
    label: "Hajira",
    creator: "Hajira Khan",
    handle: "cbstudio.me/hajrakhaaann",
    src: "/projects/cb-studio/mini-sites/hajira-mobile.webp",
    alt: "Live CB Studio creator Mini Site for Hajira Khan",
  },
  {
    id: "soniya",
    label: "Soniya",
    creator: "Soniya Rajpurohit",
    handle: "cbstudio.me/soniya",
    src: "/projects/cb-studio/mini-sites/soniya-mobile.webp",
    alt: "Live CB Studio creator Mini Site for Soniya Rajpurohit",
  },
  {
    id: "rena",
    label: "Rena",
    creator: "Rena Sibaei",
    handle: "cbstudio.me/rena_sibaei",
    src: "/projects/cb-studio/mini-sites/rena-mobile.webp",
    alt: "Live CB Studio creator Mini Site for Rena Sibaei",
  },
  {
    id: "caroline",
    label: "Caroline",
    creator: "Caroline Labouchere",
    handle: "cbstudio.me/carolinelabouchere",
    src: "/projects/cb-studio/mini-sites/caroline-mobile.webp",
    alt: "Live CB Studio creator Mini Site for Caroline Labouchere",
  },
  {
    id: "bylebo",
    label: "Lebo",
    creator: "Lebohang Khasipe",
    handle: "cbstudio.me/bylebo",
    src: "/projects/cb-studio/mini-sites/bylebo-mobile.webp",
    alt: "Live CB Studio creator Mini Site for Lebohang Khasipe",
  },
] as const;

export function CbStudioShowcase({
  project,
  hideCaseStudyLink = false,
}: {
  project: Project;
  hideCaseStudyLink?: boolean;
}) {
  const [activeTab, setActiveTab] = useState<StudioTab>("minisites");
  const [activePhoneIdx, setActivePhoneIdx] = useState<number>(2);
  const [productView, setProductView] = useState<"studio" | "blueprint">(
    "studio"
  );
  const [bookingView, setBookingView] = useState<"sessions" | "appointments">(
    "sessions"
  );
  const [emailView, setEmailView] = useState<"review" | "dashboard">("review");

  const tabs: { id: StudioTab; label: string; icon: React.ReactNode }[] = [
    {
      id: "minisites",
      label: "Mini-Site Styles",
      icon: <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />,
    },
    {
      id: "products",
      label: "Digital Product Studio",
      icon: <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />,
    },
    {
      id: "bookings",
      label: "1-on-1 Bookings",
      icon: <CalendarClock className="w-3.5 h-3.5" aria-hidden="true" />,
    },
    {
      id: "email",
      label: "Email Marketing",
      icon: <Mail className="w-3.5 h-3.5" aria-hidden="true" />,
    },
  ];

  const activeCreator = MINISITE_STYLES[activePhoneIdx];
  const prevPhoneIdx =
    (activePhoneIdx - 1 + MINISITE_STYLES.length) % MINISITE_STYLES.length;
  const nextPhoneIdx = (activePhoneIdx + 1) % MINISITE_STYLES.length;

  const mobileTrio = [
    { item: MINISITE_STYLES[prevPhoneIdx], idx: prevPhoneIdx, pos: "left" as const },
    { item: MINISITE_STYLES[activePhoneIdx], idx: activePhoneIdx, pos: "center" as const },
    { item: MINISITE_STYLES[nextPhoneIdx], idx: nextPhoneIdx, pos: "right" as const },
  ];

  return (
    <>
      {!hideCaseStudyLink && (
        <article className="lg:hidden relative overflow-hidden rounded-[24px] bg-[#0F1B3D] text-[#FFFFFF] p-4 sm:p-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[#1D4ED8]/25"
          />

          <div className="relative z-10 space-y-3.5">
            {/* Header row */}
            <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.16em]">
              <span className="text-[#FFFFFF]">CB Studio</span>
              <span className="text-[#94A3B8]">01 / SaaS</span>
            </div>

            {/* Compact Interactive 3-Phone Fanned Mini-Site Preview */}
            <div className="space-y-2.5">
              <div className="relative flex h-[196px] items-center justify-center overflow-hidden rounded-2xl bg-[#0A132C]/80 border border-[#1E3066]/80 px-2">
                <div className="relative flex items-center justify-center w-full max-w-[300px]">
                  {mobileTrio.map(({ item, idx, pos }) => {
                    const isCenter = pos === "center";
                    const offsetClass =
                      pos === "left"
                        ? "-translate-x-[68px] translate-y-2.5 -rotate-8 scale-[0.84] z-10 opacity-90"
                        : pos === "right"
                          ? "translate-x-[68px] translate-y-2.5 rotate-8 scale-[0.84] z-10 opacity-90"
                          : "relative z-20 scale-100";
                    return (
                      <button
                        key={`${item.id}-${pos}`}
                        type="button"
                        onClick={() => setActivePhoneIdx(idx)}
                        aria-label={`Preview ${item.creator} mini-site (${item.handle})`}
                        aria-pressed={isCenter}
                        className={`${
                          isCenter ? "relative" : "absolute"
                        } w-[96px] transition-all duration-200 cursor-pointer focus-visible:outline-none ${offsetClass}`}
                      >
                        <PhoneMockup
                          tone="dark"
                          className={
                            isCenter
                              ? "ring-2 ring-[#FF4D00] shadow-[0_14px_30px_rgba(0,0,0,0.65)]"
                              : "shadow-[0_10px_22px_rgba(0,0,0,0.45)]"
                          }
                        >
                          <div className="relative aspect-[390/760] w-full bg-[#111111]">
                            <Image
                              src={item.src}
                              alt={item.alt}
                              fill
                              quality={95}
                              sizes="140px"
                              className="object-cover object-top"
                            />
                          </div>
                        </PhoneMockup>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 5-Creator Mini-Site Selector Pills */}
              <div className="flex items-center justify-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {MINISITE_STYLES.map((item, idx) => {
                  const active = idx === activePhoneIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActivePhoneIdx(idx)}
                      aria-pressed={active}
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer min-h-[30px] ${
                        active
                          ? "bg-[#FF4D00] text-[#FFFFFF]"
                          : "bg-[#16244C] text-[#CBD5E1] hover:text-[#FFFFFF]"
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Title & concise copy */}
            <div className="space-y-1.5">
              <h3 className="font-display text-[24px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#FFFFFF]">
                {project.name}
              </h3>
              <p className="text-[14px] leading-[1.48] text-[#E2E8F0]">
                An all-in-one digital business platform for creators to build
                their presence, sell products and monetise their audience.
              </p>
            </div>

            {/* Capability tags */}
            <div className="flex flex-wrap gap-1.5">
              {["SaaS", "E-commerce", "Creator economy"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#24376E] bg-[#14234E] px-2.5 py-0.5 text-[11px] font-medium text-[#CBD5E1]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Single primary action */}
            <div className="border-t border-[#1E3066] pt-2.5">
              <Link
                href={`/work/${project.slug}`}
                className="flex w-full items-center justify-between text-[14px] font-semibold text-[#FFFFFF] hover:text-[#93C5FD] transition-colors min-h-[44px]"
              >
                <span>Explore CB Studio</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      )}

      <article
        className={`${
          hideCaseStudyLink ? "block" : "hidden lg:block"
        } relative overflow-hidden rounded-[24px] sm:rounded-[28px] bg-[#0F1B3D] text-[#FFFFFF] p-4 sm:p-8 lg:p-12`}
      >
      {/* Flat CB Studio geometric brand accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#1D4ED8]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-[18%] h-40 w-40 rounded-full bg-[#FF4D00]/20"
      />

      <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Copy & Actions (~32% on desktop) */}
        <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#1D4ED8] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]">
                Flagship Platform
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
                SaaS · Creator Economy
              </span>
            </div>

            {project.media.brandLogo ? (
              <div className="pt-1">
                <Image
                  src={project.media.brandLogo.src}
                  alt={project.media.brandLogo.alt}
                  width={156}
                  height={50}
                  className="h-9 w-auto"
                />
              </div>
            ) : (
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em]">
                {project.name}
              </h3>
            )}
            <h3 className="sr-only">{project.name}</h3>
          </div>

          <p className="text-base sm:text-[17px] leading-relaxed text-[#E2E8F0]">
            {project.summary}
          </p>

          {project.metrics && project.metrics.length > 0 && (
            <dl className="grid grid-cols-3 gap-4 border-y border-[#1E3066] py-4">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="space-y-0.5">
                  <dt className="text-[11px] font-medium text-[#94A3B8]">
                    {metric.label}
                  </dt>
                  <dd className="font-display text-xl sm:text-2xl font-extrabold text-[#FFFFFF]">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-1">
            {!hideCaseStudyLink && (
              <Link
                href={`/work/${project.slug}`}
                className="group/btn inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#0F1B3D] hover:bg-[#FF4D00] hover:text-[#FFFFFF] transition-colors duration-200 min-h-[44px]"
              >
                <span>Explore case study</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  hideCaseStudyLink
                    ? "group/btn inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#0F1B3D] hover:bg-[#FF4D00] hover:text-[#FFFFFF] transition-colors duration-200 min-h-[44px]"
                    : "inline-flex items-center gap-1.5 text-sm font-semibold text-[#CBD5E1] hover:text-[#FFFFFF] transition-colors duration-200"
                }
              >
                <span>Visit {project.liveDomainLabel}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Dominant Interactive Product Stage (~68% on desktop) */}
        <div className="lg:col-span-8 order-1 lg:order-2 space-y-5">
          {/* Feature Pillar Tabs */}
          <div
            role="group"
            aria-label="CB Studio platform capabilities"
            className="flex sm:inline-flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap rounded-full border border-[#24376E] bg-[#14234E] p-1.5 max-w-full"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={active}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 sm:px-3.5 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer min-h-[36px] ${
                    active
                      ? "bg-[#FFFFFF] text-[#0F1B3D]"
                      : "text-[#CBD5E1] hover:text-[#FFFFFF]"
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab 1 — Live Creator 5-Phone Fanned Mini-Site Deck */}
          {activeTab === "minisites" && (
            <div className="space-y-4">
              <div className="relative flex items-center justify-center py-2 sm:py-6 h-[270px] sm:h-[370px] lg:h-[430px] overflow-hidden">
                <div className="relative flex items-center justify-center w-[620px] shrink-0 scale-[0.54] sm:scale-[0.82] md:scale-[0.92] lg:scale-100 origin-center">
                  {MINISITE_STYLES.map((item, idx) => {
                    const offset = idx - activePhoneIdx;
                    const isFocused = offset === 0;
                    const angle = offset * 7;
                    const translateX = offset * 88;
                    const translateY = Math.abs(offset) * 14;
                    const scale = isFocused
                      ? 1.04
                      : Math.max(0.84, 0.94 - Math.abs(offset) * 0.04);
                    const zIndex = 30 - Math.abs(offset) * 5;

                    return (
                      <motion.button
                        key={item.id}
                        type="button"
                        onClick={() => setActivePhoneIdx(idx)}
                        aria-label={`Preview ${item.creator} mini-site (${item.handle})`}
                        aria-pressed={isFocused}
                        initial={false}
                        animate={{
                          x: translateX,
                          y: translateY,
                          rotate: angle,
                          scale,
                          opacity: 1,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 210,
                          damping: 26,
                        }}
                        style={{ zIndex }}
                        className={`cursor-pointer focus-visible:outline-none ${
                          idx === 2 ? "relative" : "absolute"
                        } w-[184px]`}
                      >
                        <PhoneMockup
                          tone="dark"
                          className={
                            isFocused
                              ? "ring-2 ring-[#FF4D00] shadow-[0_26px_54px_rgba(0,0,0,0.65)]"
                              : "shadow-[0_18px_36px_rgba(0,0,0,0.45)] opacity-95 hover:opacity-100"
                          }
                        >
                          <div className="relative aspect-[390/844] w-full bg-[#111111]">
                            <Image
                              src={item.src}
                              alt={item.alt}
                              fill
                              quality={95}
                              sizes="(max-width: 640px) 180px, 340px"
                              className="object-cover object-top"
                            />
                          </div>
                        </PhoneMockup>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Creator Mini-Site Selector Pills + Live Creator Handle Caption */}
              <div className="flex flex-col items-center gap-2.5">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {MINISITE_STYLES.map((item, idx) => {
                    const active = idx === activePhoneIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActivePhoneIdx(idx)}
                        aria-pressed={active}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                          active
                            ? "bg-[#FF4D00] text-[#FFFFFF]"
                            : "bg-[#16244C] text-[#CBD5E1] hover:text-[#FFFFFF]"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#94A3B8]">
                  Live Mini Site:{" "}
                  <span className="font-semibold text-[#FFFFFF]">
                    {activeCreator.creator}
                  </span>{" "}
                  ·{" "}
                  <a
                    href={`https://${activeCreator.handle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#93C5FD] hover:underline"
                  >
                    {activeCreator.handle}
                  </a>
                </p>
              </div>
            </div>
          )}

          {/* Tab 2 — Digital Product Creation Studio & Blueprint Editor */}
          {activeTab === "products" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1 rounded-full bg-[#16244C] p-1 border border-[#24376E]">
                  <button
                    type="button"
                    onClick={() => setProductView("studio")}
                    aria-pressed={productView === "studio"}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                      productView === "studio"
                        ? "bg-[#1D4ED8] text-[#FFFFFF]"
                        : "text-[#CBD5E1] hover:text-[#FFFFFF]"
                    }`}
                  >
                    Creation Studio
                  </button>
                  <button
                    type="button"
                    onClick={() => setProductView("blueprint")}
                    aria-pressed={productView === "blueprint"}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                      productView === "blueprint"
                        ? "bg-[#1D4ED8] text-[#FFFFFF]"
                        : "text-[#CBD5E1] hover:text-[#FFFFFF]"
                    }`}
                  >
                    Multi-Page Editor
                  </button>
                </div>
                <span className="text-xs text-[#CBD5E1]">
                  12 niche templates · Freeform canvas · PDF export
                </span>
              </div>

              <div className="relative pb-2">
                <LaptopMockup tone="dark" className="w-full sm:w-[92%]">
                  <div className="relative aspect-[16/10] w-full bg-[#FAF8F5]">
                    <Image
                      src={
                        productView === "studio"
                          ? "/projects/creati-ai/creati-studio-create-desktop.png"
                          : "/projects/creati-ai/creati-template-fullpage-desktop.png"
                      }
                      alt="CB Studio digital product creation studio and multi-page editor"
                      fill
                      quality={95}
                      sizes="(max-width: 1024px) 100vw, 960px"
                      className="object-cover object-top"
                    />
                  </div>
                </LaptopMockup>

                <div className="hidden sm:block absolute -bottom-1 right-0 w-[118px] overflow-hidden rounded-xl border-2 border-[#FFFFFF] bg-[#FAF8F5] shadow-2xl -rotate-2">
                  <div className="relative aspect-[1024/1536] w-full">
                    <Image
                      src="/projects/cb-studio/guide-launch-strategy.png"
                      alt="7-Day Creator Launch Strategy digital product"
                      fill
                      quality={95}
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3 — Genuine 1:1 Bookings & Scheduling Captures */}
          {activeTab === "bookings" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1 rounded-full bg-[#16244C] p-1 border border-[#24376E]">
                  <button
                    type="button"
                    onClick={() => setBookingView("sessions")}
                    aria-pressed={bookingView === "sessions"}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                      bookingView === "sessions"
                        ? "bg-[#1D4ED8] text-[#FFFFFF]"
                        : "text-[#CBD5E1] hover:text-[#FFFFFF]"
                    }`}
                  >
                    1:1 Sessions (4)
                  </button>
                  <button
                    type="button"
                    onClick={() => setBookingView("appointments")}
                    aria-pressed={bookingView === "appointments"}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                      bookingView === "appointments"
                        ? "bg-[#1D4ED8] text-[#FFFFFF]"
                        : "text-[#CBD5E1] hover:text-[#FFFFFF]"
                    }`}
                  >
                    Booked Appointments
                  </button>
                </div>
                <span className="text-xs text-[#94A3B8]">
                  Example workspace · Demonstration data
                </span>
              </div>

              <LaptopMockup tone="dark">
                <div className="relative aspect-[16/10] w-full bg-[#FAF8F5]">
                  <Image
                    src={
                      bookingView === "sessions"
                        ? "/projects/cb-studio/bookings/sessions-dashboard.webp"
                        : "/projects/cb-studio/bookings/appointments.webp"
                    }
                    alt={
                      bookingView === "sessions"
                        ? "CB Studio 1:1 Bookings & Scheduling session catalog"
                        : "CB Studio Booked Appointments schedule table"
                    }
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 1080px"
                    className="object-cover object-top"
                  />
                </div>
              </LaptopMockup>
            </div>
          )}

          {/* Tab 4 — Genuine Email Marketing Captures */}
          {activeTab === "email" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1 rounded-full bg-[#16244C] p-1 border border-[#24376E]">
                  <button
                    type="button"
                    onClick={() => setEmailView("review")}
                    aria-pressed={emailView === "review"}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                      emailView === "review"
                        ? "bg-[#1D4ED8] text-[#FFFFFF]"
                        : "text-[#CBD5E1] hover:text-[#FFFFFF]"
                    }`}
                  >
                    Campaign Review
                  </button>
                  <button
                    type="button"
                    onClick={() => setEmailView("dashboard")}
                    aria-pressed={emailView === "dashboard"}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                      emailView === "dashboard"
                        ? "bg-[#1D4ED8] text-[#FFFFFF]"
                        : "text-[#CBD5E1] hover:text-[#FFFFFF]"
                    }`}
                  >
                    Campaign Dashboard
                  </button>
                </div>
                <span className="text-xs text-[#94A3B8]">
                  Example workspace · Demonstration data
                </span>
              </div>

              <LaptopMockup tone="dark">
                <div className="relative aspect-[16/10] w-full bg-[#FAF8F5]">
                  <Image
                    src={
                      emailView === "review"
                        ? "/projects/cb-studio/email-marketing/campaign-review.webp"
                        : "/projects/cb-studio/email-marketing/campaign-dashboard.webp"
                    }
                    alt={
                      emailView === "review"
                        ? "CB Studio Review Campaign interface with pre-flight checklist and newsletter preview"
                        : "CB Studio Email Marketing campaigns and subscriber dashboard"
                    }
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 1080px"
                    className="object-cover object-top"
                  />
                </div>
              </LaptopMockup>
            </div>
          )}
        </div>
      </div>
      </article>
    </>
  );
}
