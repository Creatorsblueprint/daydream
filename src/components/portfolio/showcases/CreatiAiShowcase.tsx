"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Layers, PenTool } from "lucide-react";
import type { Project } from "@/data/projects";
import { LaptopMockup, PhoneMockup } from "@/components/ui/DeviceMockups";
import {
  CreatiCharacter,
  CREATI_STATES,
  type CreatiStateId,
} from "@/components/branding/CreatiCharacter";

type WorkflowStage = "ideate" | "outputs" | "editor";

const REACTION_CHIPS: {
  id: CreatiStateId;
  label: string;
  stage: WorkflowStage;
}[] = [
  { id: "idle", label: "Idle", stage: "ideate" },
  { id: "thinking", label: "Thinking", stage: "ideate" },
  { id: "creating", label: "Creating", stage: "ideate" },
  { id: "writing", label: "Writing", stage: "outputs" },
  { id: "designing", label: "Designing", stage: "outputs" },
  { id: "generating_images", label: "Generating", stage: "outputs" },
  { id: "building", label: "Building", stage: "editor" },
  { id: "reviewing", label: "Reviewing", stage: "editor" },
  { id: "success", label: "Success", stage: "editor" },
];

export function CreatiAiShowcase({ project }: { project: Project }) {
  const [stage, setStage] = useState<WorkflowStage>("ideate");
  const [reaction, setReaction] = useState<CreatiStateId>("creating");
  const [autoCycle, setAutoCycle] = useState(true);

  const assistantImg = project.media.heroDesktop;
  const assistantMobile = project.media.heroMobile;
  const studioImg = project.media.secondaryScreens?.[0];
  const blueprintImg = project.media.secondaryScreens?.[1];
  const covers = project.media.generatedCovers ?? [];

  useEffect(() => {
    if (!autoCycle) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const cycleStates: CreatiStateId[] = [
      "idle",
      "thinking",
      "creating",
      "designing",
      "generating_images",
      "building",
      "success",
    ];
    const timer = setInterval(() => {
      setReaction((prev) => {
        const idx = cycleStates.indexOf(prev);
        return cycleStates[(idx + 1) % cycleStates.length];
      });
    }, 3200);
    return () => clearInterval(timer);
  }, [autoCycle]);

  const handleSelectStage = (nextStage: WorkflowStage) => {
    setStage(nextStage);
    setAutoCycle(false);
    if (nextStage === "ideate") setReaction("thinking");
    if (nextStage === "outputs") setReaction("generating_images");
    if (nextStage === "editor") setReaction("designing");
  };

  const handleSelectReaction = (id: CreatiStateId) => {
    setAutoCycle(false);
    setReaction(id);
  };

  const reactionMeta =
    CREATI_STATES.find((s) => s.id === reaction) ?? CREATI_STATES[0];

  const stages: {
    id: WorkflowStage;
    label: string;
    caption: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: "ideate",
      label: "1. AI Ideation",
      caption:
        "Creati turns a creator's topic and audience into a structured product brief.",
      icon: <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />,
    },
    {
      id: "outputs",
      label: "2. Generated Products",
      caption:
        "Custom editorial covers and niche guides crafted from creator context.",
      icon: <Layers className="w-3.5 h-3.5" aria-hidden="true" />,
    },
    {
      id: "editor",
      label: "3. Product Studio",
      caption:
        "Multi-page product blueprints ready to customise across 12 creator niches.",
      icon: <PenTool className="w-3.5 h-3.5" aria-hidden="true" />,
    },
  ];

  const activeStageMeta = stages.find((s) => s.id === stage) ?? stages[0];
  const heroCover = covers[0];

  return (
    <>
      {/* Dedicated Compact Mobile Card (< lg) */}
      <article className="lg:hidden relative overflow-hidden rounded-[24px] border border-[#D8E2F3] bg-[#EEF3FC] text-[#101828] p-4 sm:p-5">
        <div className="space-y-3.5">
          {/* Header row */}
          <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.16em]">
            <span className="text-[#064EF5]">Creati AI</span>
            <span className="text-[#475569]">02 / AI · Beta</span>
          </div>

          {/* Focused Visual Stage: AI Companion + Studio Workspace + Generated Product Cover */}
          <div className="relative flex items-end justify-center pt-1 pb-2">
            {/* Primary Studio Interface Laptop */}
            <div className="relative z-10 w-[82%] max-w-[300px]">
              <LaptopMockup>
                <div className="relative aspect-[16/10] w-full bg-[#FAF8F5]">
                  <Image
                    src="/projects/creati-ai/creati-studio-create-desktop.png"
                    alt="Creati AI digital product creation workspace"
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 85vw, 480px"
                    className="object-cover object-top"
                  />
                </div>
              </LaptopMockup>
            </div>

            {/* Generated Product Cover */}
            {heroCover && (
              <div className="absolute right-0.5 bottom-1 z-20 w-[23%] max-w-[78px] overflow-hidden rounded-lg border-2 border-[#FFFFFF] bg-[#FFFFFF] shadow-[0_12px_26px_rgba(16,24,40,0.22)] rotate-3">
                <div className="relative aspect-[1024/1536] w-full">
                  <Image
                    src={heroCover.src}
                    alt={heroCover.alt}
                    fill
                    quality={95}
                    sizes="120px"
                    className="object-cover"
                  />
                </div>
              </div>
            )}

            {/* Standalone Living Creati Avatar (tap to cycle reactions) */}
            <button
              type="button"
              onClick={() => {
                const idx = REACTION_CHIPS.findIndex((c) => c.id === reaction);
                const next = REACTION_CHIPS[(idx + 1) % REACTION_CHIPS.length];
                handleSelectReaction(next.id);
              }}
              aria-label={`Tap to cycle Creati AI reaction (${reactionMeta.label})`}
              className="absolute left-0.5 bottom-1 z-30 flex flex-col items-center cursor-pointer transition-transform duration-150 active:scale-95"
            >
              <span className="flex h-[54px] w-[54px] items-center justify-center rounded-[16px] bg-[#FFFFFF] shadow-[0_10px_24px_rgba(6,78,245,0.18),0_2px_6px_rgba(16,24,40,0.08)] ring-1 ring-[#064EF5]/15">
                <CreatiCharacter
                  state={reaction}
                  size={44}
                  fillFace={true}
                  ariaLabel={`Animated Creati AI mascot in ${reaction} state`}
                />
              </span>
              <span className="-mt-1.5 rounded-full bg-[#1560F6] px-2 py-[1px] text-[9px] font-bold tracking-[0.04em] text-[#FFFFFF] shadow-sm">
                {reactionMeta.label}
              </span>
            </button>
          </div>

          {/* Title & concise copy */}
          <div className="space-y-1.5">
            <h3 className="font-display text-[24px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#101828]">
              {project.name}
            </h3>
            <p className="text-[14px] leading-[1.48] text-[#334155]">
              An AI-powered creative workspace turning ideas and knowledge into
              editable digital products.
            </p>
          </div>

          {/* Capability tags */}
          <div className="flex flex-wrap gap-1.5">
            {["AI", "Product design", "Software"].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#D8E2F3] bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-medium text-[#334155]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Single primary action */}
          <div className="border-t border-[#D8E2F3] pt-2.5">
            <Link
              href={`/work/${project.slug}`}
              className="flex w-full items-center justify-between text-[14px] font-semibold text-[#101828] hover:text-[#064EF5] transition-colors min-h-[44px]"
            >
              <span>Explore Creati</span>
              <ArrowUpRightIcon />
            </Link>
          </div>
        </div>
      </article>

      {/* Desktop Showcase (>= lg, unchanged) */}
      <article className="hidden lg:block relative overflow-hidden rounded-[28px] bg-[#EEF3FC] text-[#101828] p-6 sm:p-8 lg:p-12">
      {/* Subtle geometric accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#064EF5]/8"
      />

      <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Dominant Interactive Product Stage (~68% on desktop) */}
        <div className="lg:col-span-8 space-y-5">
          {/* Interactive Workflow Stage Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="group"
              aria-label="Creati AI workflow stages"
              className="inline-flex flex-wrap items-center gap-1.5 rounded-full bg-[#FFFFFF] p-1.5 border border-[#D8E2F3]"
            >
              {stages.map((item) => {
                const active = stage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectStage(item.id)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer min-h-[36px] ${
                      active
                        ? "bg-[#064EF5] text-[#FFFFFF]"
                        : "text-[#334155] hover:text-[#101828]"
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-medium text-[#475569]">
              {activeStageMeta.caption}
            </span>
          </div>

          {/* Stage 1 — AI Ideation Workspace */}
          {stage === "ideate" && assistantImg && (
            <div className="relative pb-4 sm:pb-6">
              <div className="w-full sm:w-[90%]">
                <LaptopMockup>
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={assistantImg.src}
                      alt={assistantImg.alt}
                      fill
                      quality={95}
                      sizes="(max-width: 1024px) 100vw, 1080px"
                      className="object-cover object-top"
                    />
                  </div>
                </LaptopMockup>
              </div>

              {assistantMobile && (
                <div className="hidden sm:block absolute -bottom-1 right-1 w-[24%] min-w-[132px] max-w-[172px]">
                  <PhoneMockup>
                    <div className="relative aspect-[390/800] w-full">
                      <Image
                        src={assistantMobile.src}
                        alt={assistantMobile.alt}
                        fill
                        quality={95}
                        sizes="260px"
                        className="object-cover object-top"
                      />
                    </div>
                  </PhoneMockup>
                </div>
              )}
            </div>
          )}

          {/* Stage 2 — Generated Product Covers */}
          {stage === "outputs" && (
            <div className="rounded-2xl border border-[#D8E2F3] bg-[#FFFFFF] p-5 sm:p-7 shadow-[0_20px_50px_rgba(16,24,40,0.06)]">
              <div className="grid grid-cols-3 gap-4 sm:gap-6 items-end">
                {covers.map((cover, idx) => (
                  <figure
                    key={cover.src}
                    className={`group/cover space-y-2 ${
                      idx === 1 ? "sm:-translate-y-2" : ""
                    }`}
                  >
                    <div className="relative aspect-[1024/1536] w-full overflow-hidden rounded-xl border border-[#E2E8F0] shadow-md transition-transform duration-300 ease-out group-hover/cover:-translate-y-1">
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        quality={95}
                        sizes="(max-width: 768px) 33vw, 380px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="text-[11px] font-medium text-[#475569] leading-snug hidden sm:block">
                      {cover.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          {/* Stage 3 — Product Studio & Multi-Page Blueprints */}
          {stage === "editor" && (
            <div className="relative pb-4 sm:pb-6">
              {studioImg && (
                <div className="hidden md:block ml-auto w-[54%] -mb-14 mr-2">
                  <LaptopMockup>
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={studioImg.src}
                        alt={studioImg.alt}
                        fill
                        quality={95}
                        sizes="640px"
                        className="object-cover object-top"
                      />
                    </div>
                  </LaptopMockup>
                </div>
              )}
              {blueprintImg && (
                <div className="relative z-10 w-full sm:w-[88%]">
                  <LaptopMockup>
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={blueprintImg.src}
                        alt={blueprintImg.alt}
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
          )}

          {/* Live Animated Creati Companion Reaction Bar */}
          <div className="rounded-2xl border border-[#D8E2F3] bg-[#FFFFFF] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-5 shadow-[0_10px_28px_rgba(16,24,40,0.05)]">
            <div className="flex items-center gap-4 shrink-0">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#FAF8F5] border border-[#E2DCD5]">
                <CreatiCharacter
                  state={reaction}
                  size={74}
                  trackCursor
                  onClick={() => {
                    const idx = REACTION_CHIPS.findIndex(
                      (c) => c.id === reaction
                    );
                    const next =
                      REACTION_CHIPS[(idx + 1) % REACTION_CHIPS.length];
                    handleSelectReaction(next.id);
                  }}
                />
              </div>
              <div className="space-y-0.5 min-w-[140px]">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#064EF5]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F78C0B]" />
                  {reactionMeta.label}
                </span>
                <p className="text-xs font-medium text-[#334155] leading-snug max-w-[200px]">
                  {reactionMeta.caption}
                </p>
              </div>
            </div>

            <div
              role="group"
              aria-label="Test Creati AI character reactions"
              className="flex flex-wrap gap-1.5"
            >
              {REACTION_CHIPS.map((chip) => {
                const active = reaction === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => handleSelectReaction(chip.id)}
                    aria-pressed={active}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors duration-150 cursor-pointer min-h-[30px] ${
                      active
                        ? "bg-[#1560F6] text-[#FFFFFF]"
                        : "bg-[#F3F6FC] text-[#334155] hover:bg-[#DCEAFF] hover:text-[#0D1B4C]"
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copy & Actions (~32% on desktop) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.productBadge && (
                <span className="rounded-full bg-[#064EF5] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFFFFF]">
                  {project.productBadge}
                </span>
              )}
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#475569]">
                AI · Product Design
              </span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#101828]">
              {project.name}
            </h3>
          </div>

          <p className="text-base sm:text-[17px] leading-relaxed text-[#334155]">
            {project.summary}
          </p>

          <ul className="space-y-2 border-l-2 border-[#064EF5] pl-4 text-sm text-[#334155]">
            <li>Expressive interactive AI companion</li>
            <li>Prompt-to-draft product creation across 12 niches</li>
            <li>Freeform multi-page blueprint studio</li>
          </ul>

          <div className="pt-1">
            <Link
              href={`/work/${project.slug}`}
              className="group/btn inline-flex items-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#064EF5] transition-colors duration-200 min-h-[44px]"
            >
              <span>Explore case study</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
      </article>
    </>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg
      className="w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}
