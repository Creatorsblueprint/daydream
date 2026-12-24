"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, ChevronDown, Clock, Sparkles } from "lucide-react";
import { SmartVideo } from "@/components/media/SmartVideo";

interface StoryChapter {
  id: string;
  step: string;
  title: string;
  status: "live" | "beta" | "development";
  statusText: string;
  summary: string;
  detail: string;
  mediaType: "video" | "image" | "roadmap";
  videoSrc?: string;
  videoMobileSrc?: string;
  poster?: string;
  imageSrc?: string;
  alt: string;
  caption: string;
}

const CHAPTERS: readonly StoryChapter[] = [
  {
    id: "mini-sites",
    step: "01",
    title: "Mini-Site Tools",
    status: "live",
    statusText: "Live",
    summary: "Personalised creator storefronts with custom handles and visual themes.",
    detail:
      "Every creator claims a cbstudio.me handle and launches a mobile-first mini-site that unifies links, digital products, and booking flows under their own palette and typography.",
    mediaType: "video",
    videoSrc: "/videos/cb-studio-desktop.mp4",
    videoMobileSrc: "/videos/cb-studio-mobile.mp4",
    poster: "/videos/posters/cb-studio.webp",
    alt: "CB Studio personalised creator mini-sites and platform overview",
    caption: "Live creator mini-sites & storefront customisation on cbstudio.me.",
  },
  {
    id: "creati-ai",
    step: "02",
    title: "Creati AI System",
    status: "live",
    statusText: "In Production",
    summary: "Guided AI workspace turning creator expertise into structured product drafts.",
    detail:
      "Integrated directly inside CB Studio, Creati AI understands niche and audience context, generates multi-page outlines and editorial covers, and moves drafts straight into editing.",
    mediaType: "video",
    videoSrc: "/videos/creati-ai-desktop.mp4",
    videoMobileSrc: "/videos/creati-ai-mobile.mp4",
    poster: "/videos/posters/creati-ai.webp",
    alt: "Creati AI guided digital product creation workspace",
    caption: "Creati AI ideation and structured product blueprint generation.",
  },
  {
    id: "product-studio",
    step: "03",
    title: "Product Studio",
    status: "beta",
    statusText: "Beta",
    summary: "Built-in manual digital product builder and visual multi-page editor.",
    detail:
      "Creators can start from scratch or refine AI drafts inside a tactile page editor with full typography, layout, and print-ready PDF export controls.",
    mediaType: "image",
    imageSrc: "/projects/creati-ai/creati-template-fullpage-desktop.png",
    alt: "Product Studio multi-page visual digital product editor",
    caption: "Product Studio multi-page canvas editor (Beta).",
  },
  {
    id: "bookings",
    step: "04",
    title: "1:1 Bookings & Scheduling",
    status: "live",
    statusText: "Live",
    summary: "Paid consultation catalogs, session durations, and appointment management.",
    detail:
      "Supports free discovery calls and paid strategy sessions with Stripe Connect payouts, clear booking states, and an organised appointments dashboard.",
    mediaType: "image",
    imageSrc: "/projects/cb-studio/bookings/sessions-dashboard.webp",
    alt: "CB Studio 1:1 Bookings and scheduling session catalog",
    caption: "1:1 Bookings & Scheduling studio (Example workspace · Demo data).",
  },
  {
    id: "email-marketing",
    step: "05",
    title: "Email Marketing",
    status: "live",
    statusText: "Live",
    summary: "Editorial broadcasts, pre-flight campaign checks, and subscriber tools.",
    detail:
      "Lets creators compose branded newsletters, verify deliverability in a pre-flight checklist, and broadcast directly to their audience without third-party subscriptions.",
    mediaType: "image",
    imageSrc: "/projects/cb-studio/email-marketing/campaign-review.webp",
    alt: "CB Studio Email Marketing campaign review and preview workspace",
    caption: "Email Marketing campaign review & live preview (Example workspace · Demo data).",
  },
  {
    id: "goals",
    step: "06",
    title: "Goals",
    status: "development",
    statusText: "In Development",
    summary: "Creator goal-setting and milestone tracking workspace.",
    detail:
      "An upcoming module inside CB Studio designed to help creators structure launch targets, revenue milestones, and consistent weekly output directly alongside their live analytics.",
    mediaType: "roadmap",
    alt: "Goals workspace architecture preview",
    caption: "Goals module currently in active development.",
  },
];

function StagePreview({ chapter }: { chapter: StoryChapter }) {
  if (chapter.mediaType === "video" && chapter.videoSrc && chapter.poster) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-white/14 bg-[#0B1020]">
        <SmartVideo
          key={chapter.id}
          src={chapter.videoSrc}
          mobileSrc={chapter.videoMobileSrc}
          poster={chapter.poster}
          alt={chapter.alt}
          projectSlug={chapter.id}
          priority
          className="h-full w-full"
        />
      </div>
    );
  }

  if (chapter.mediaType === "image" && chapter.imageSrc) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[20px] border border-white/14 bg-[#0B1020]">
        <Image
          key={chapter.id}
          src={chapter.imageSrc}
          alt={chapter.alt}
          fill
          sizes="(max-width: 1024px) 95vw, 680px"
          className="object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#1E3A8A]/50 bg-[#0B1020] p-6 sm:p-8"
      style={{
        backgroundImage:
          "radial-gradient(90% 80% at 85% 10%, rgba(15, 157, 122, 0.22) 0%, rgba(29, 78, 216, 0.12) 45%, rgba(11, 16, 32, 0) 78%)",
      }}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#FBBF24]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>In Development · CB Studio Roadmap</span>
        </span>
        <span className="text-xs font-semibold text-white/45">Module 06</span>
      </div>

      <div className="space-y-4">
        <h4 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-white">
          Goals &amp; Milestone Tracking
        </h4>
        <p className="max-w-lg text-sm leading-relaxed text-white/70">
          Connecting creator launch schedules, digital product milestones, and
          business targets into one focused weekly workspace inside CB Studio.
        </p>
        <div className="grid grid-cols-3 gap-3 pt-2">
          {[
            { label: "Launch Tracks", note: "Planned milestones" },
            { label: "Revenue Targets", note: "Connected to sales" },
            { label: "Weekly Focus", note: "Guided next actions" },
          ].map((tile) => (
            <div
              key={tile.label}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
            >
              <p className="text-xs font-bold text-white">{tile.label}</p>
              <p className="mt-1 text-[11px] text-white/55">{tile.note}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TechnologiesStoryStage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = CHAPTERS[activeIdx];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
      {/* Desktop Sticky Preview Stage (Left 7 cols, Zipline / Figma pattern) */}
      <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-24 space-y-3">
        <StagePreview chapter={active} />
        <div className="flex items-center justify-between gap-4 px-1 text-xs">
          <p className="text-white/65">{active.caption}</p>
          <span
            className={`shrink-0 font-bold uppercase tracking-[0.14em] ${
              active.status === "live"
                ? "text-[#34D399]"
                : active.status === "beta"
                  ? "text-[#C4B5FD]"
                  : "text-[#FBBF24]"
            }`}
          >
            {active.statusText}
          </span>
        </div>
      </div>

      {/* Ruled Chapter List (Right 5 cols on desktop; full inline accordion on mobile) */}
      <div className="lg:col-span-5 divide-y divide-white/12 border-y border-white/12">
        {CHAPTERS.map((chapter, idx) => {
          const isOpen = idx === activeIdx;
          const statusColor =
            chapter.status === "live"
              ? "text-[#34D399]"
              : chapter.status === "beta"
                ? "text-[#C4B5FD]"
                : "text-[#FBBF24]";
          const ruleColor =
            chapter.status === "live"
              ? "#0F9D7A"
              : chapter.status === "beta"
                ? "#7C5CFA"
                : "#FBBF24";

          return (
            <div key={chapter.id} className="relative">
              {/* Top active progress line (Zipline pattern) */}
              {isOpen && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px]"
                  style={{ backgroundColor: ruleColor }}
                />
              )}

              <button
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {chapter.status === "live" ? (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#34D399]"
                      aria-hidden="true"
                    />
                  ) : (
                    <Clock
                      className={`h-4 w-4 shrink-0 ${statusColor}`}
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0">
                    <span className="font-display text-lg font-bold text-white group-hover:text-[#34D399] transition-colors">
                      {chapter.title}
                    </span>
                    <span
                      className={`ml-2.5 text-[10.5px] font-bold uppercase tracking-[0.14em] ${statusColor}`}
                    >
                      {chapter.statusText}
                    </span>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-white/50 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-white" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="pb-6 space-y-4">
                  <p className="text-[14.5px] leading-relaxed text-white/75">
                    {chapter.detail}
                  </p>
                  {/* Inline mobile preview */}
                  <div className="lg:hidden space-y-2">
                    <StagePreview chapter={chapter} />
                    <p className="text-xs text-white/55">{chapter.caption}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
